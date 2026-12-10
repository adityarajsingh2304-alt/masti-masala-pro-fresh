import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2";

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, apikey, content-type, x-client-info",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...cors, "Content-Type": "application/json" } });

function b64url(input: string | Uint8Array): string {
  const bytes = typeof input === "string" ? new TextEncoder().encode(input) : input;
  let binary = "";
  for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]);
  return btoa(binary).replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_");
}

async function getGoogleAccessToken(serviceAccount: { client_email: string; private_key: string }) {
  const now = Math.floor(Date.now() / 1000);
  const header = b64url(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const claim = b64url(JSON.stringify({
    iss: serviceAccount.client_email,
    scope: "https://www.googleapis.com/auth/androidpublisher",
    aud: "https://oauth2.googleapis.com/token",
    iat: now,
    exp: now + 3600,
  }));
  const unsigned = header + "." + claim;
  const pem = serviceAccount.private_key.replace(/\\n/g, "\n").replace(/-----BEGIN PRIVATE KEY-----|-----END PRIVATE KEY-----|\s/g, "");
  const keyBytes = Uint8Array.from(atob(pem), c => c.charCodeAt(0));
  const key = await crypto.subtle.importKey(
    "pkcs8", keyBytes, { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["sign"],
  );
  const signature = new Uint8Array(await crypto.subtle.sign("RSASSA-PKCS1-v1_5", key, new TextEncoder().encode(unsigned)));
  const assertion = unsigned + "." + b64url(signature);
  const response = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion,
    }),
  });
  const body = await response.json().catch(() => ({}));
  if (!response.ok || !body.access_token) throw new Error("Google service account authentication failed");
  return body.access_token as string;
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);

  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const anonKey = Deno.env.get("SUPABASE_ANON_KEY");
  const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  const serviceAccountRaw = Deno.env.get("GOOGLE_PLAY_SERVICE_ACCOUNT_JSON");
  if (!supabaseUrl || !anonKey || !serviceKey) return json({ error: "Supabase server configuration is incomplete." }, 503);
  if (!serviceAccountRaw) return json({ error: "Google Play verification is not configured yet. No Gems were credited." }, 503);

  const authHeader = req.headers.get("Authorization") || "";
  const jwt = authHeader.replace(/^Bearer\s+/i, "");
  if (!jwt || jwt === authHeader) return json({ error: "Sign in is required." }, 401);

  const userClient = createClient(supabaseUrl, anonKey, { auth: { persistSession: false } });
  const { data: userData, error: userError } = await userClient.auth.getUser(jwt);
  if (userError || !userData.user) return json({ error: "Invalid user session." }, 401);

  let body: { product_id?: string; purchase_token?: string };
  try { body = await req.json(); } catch { return json({ error: "Invalid JSON body." }, 400); }
  const productId = String(body.product_id || "").trim();
  const purchaseToken = String(body.purchase_token || "").trim();
  if (!productId || !purchaseToken || purchaseToken.length > 4096) return json({ error: "Product ID and purchase token are required." }, 400);

  const admin = createClient(supabaseUrl, serviceKey, { auth: { persistSession: false } });
  const { data: packageRow, error: packageError } = await admin
    .from("gem_packages").select("id,price_inr,gems,is_active").eq("id", productId).eq("is_active", true).maybeSingle();
  if (packageError || !packageRow) return json({ error: "This Google Play product is not mapped to an active Gems package." }, 404);

  const { data: existing, error: existingError } = await admin
    .from("gem_payment_orders").select("id,user_id,package_id")
    .eq("google_play_purchase_token", purchaseToken).maybeSingle();
  if (existingError) return json({ error: "Could not check purchase history." }, 500);
  if (existing) {
    if (existing.user_id !== userData.user.id || existing.package_id !== productId) {
      return json({ error: "This purchase token is already linked to another account or product." }, 409);
    }
    return json({ success: true, credited: false, already_processed: true });
  }

  let serviceAccount: { client_email: string; private_key: string };
  try { serviceAccount = JSON.parse(serviceAccountRaw); } catch { return json({ error: "Google service account secret is not valid JSON." }, 503); }
  if (!serviceAccount.client_email || !serviceAccount.private_key) return json({ error: "Google service account is missing required fields." }, 503);

  try {
    const accessToken = await getGoogleAccessToken(serviceAccount);
    const url = "https://androidpublisher.googleapis.com/androidpublisher/v3/applications/com.mastimasala.pro/purchases/products/"
      + encodeURIComponent(productId) + "/tokens/" + encodeURIComponent(purchaseToken);
    const verifyResponse = await fetch(url, { headers: { Authorization: "Bearer " + accessToken } });
    const purchase = await verifyResponse.json().catch(() => ({}));
    if (!verifyResponse.ok) return json({ error: "Google Play could not verify this purchase. No Gems were credited." }, 402);
    if (Number(purchase.purchaseState) !== 0) return json({ error: "Purchase is not in the purchased state. No Gems were credited." }, 402);
    if (purchase.priceCurrencyCode !== "INR" || String(purchase.priceAmountMicros || "") !== String(Number(packageRow.price_inr) * 1000000)) {
      return json({ error: "The verified Google Play price does not match this Gems package." }, 409);
    }
    if (Number(purchase.consumptionState) !== 0) return json({ error: "This Google Play purchase has already been consumed and is not in our credit ledger." }, 409);

    const { data: creditResult, error: creditError } = await admin.rpc("credit_google_play_gem_purchase", {
      p_user_id: userData.user.id,
      p_product_id: productId,
      p_purchase_token: purchaseToken,
      p_google_order_id: purchase.orderId || null,
    });
    if (creditError) {
      console.error("Google Play Gems credit failed:", creditError.message);
      return json({ error: "Purchase verified, but wallet credit needs retry. Do not purchase again." }, 500);
    }
    return json({ success: true, credited: !!creditResult?.credited, already_processed: !creditResult?.credited });
  } catch (error) {
    console.error("Google Play verification error:", error);
    return json({ error: "Google Play verification service is temporarily unavailable. No new Gems were credited." }, 503);
  }
});
