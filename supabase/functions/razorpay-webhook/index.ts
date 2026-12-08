import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "npm:@supabase/supabase-js@2";
function toHex(bytes:ArrayBuffer){return [...new Uint8Array(bytes)].map(b=>b.toString(16).padStart(2,"0")).join("");}
async function hmac(secret:string,body:string){const key=await crypto.subtle.importKey("raw",new TextEncoder().encode(secret),{name:"HMAC",hash:"SHA-256"},false,["sign"]);return toHex(await crypto.subtle.sign("HMAC",key,new TextEncoder().encode(body)));}
function safeEqual(a:string,b:string){if(a.length!==b.length)return false;let n=0;for(let i=0;i<a.length;i++)n|=a.charCodeAt(i)^b.charCodeAt(i);return n===0;}
const reply=(body:string,status=200)=>new Response(body,{status});
Deno.serve(async(req:Request)=>{
 if(req.method!=="POST")return reply("Method not allowed",405);
 const webhookSecret=Deno.env.get("RAZORPAY_WEBHOOK_SECRET"),keyId=Deno.env.get("RAZORPAY_KEY_ID"),keySecret=Deno.env.get("RAZORPAY_KEY_SECRET"),url=Deno.env.get("SUPABASE_URL");
 let keys:Record<string,string>={};try{keys=JSON.parse(Deno.env.get("SUPABASE_SECRET_KEYS")||"{}");}catch{}
 const serviceKey=keys.default||Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
 if(!webhookSecret||!keyId||!keySecret||!url||!serviceKey)return reply("Webhook is not configured",503);
 const raw=await req.text(),signature=req.headers.get("x-razorpay-signature")||"";
 if(!safeEqual(signature,await hmac(webhookSecret,raw)))return reply("Invalid signature",400);
 let event:any;try{event=JSON.parse(raw);}catch{return reply("Invalid JSON",400);}
 if(event.event!=="payment.captured"&&event.event!=="order.paid")return reply("Event ignored",200);
 const paymentEntity=event.payload?.payment?.entity||null,orderEntity=event.payload?.order?.entity||null;
 const rpOrderId=paymentEntity?.order_id||orderEntity?.id;if(!rpOrderId)return reply("Order ID missing",400);
 const admin=createClient(url,serviceKey,{auth:{persistSession:false}});
 const {data:membershipOrder,error:membershipLookupError}=await admin.from("membership_orders").select("id,amount_paise,status").eq("razorpay_order_id",rpOrderId).maybeSingle();
 if(membershipLookupError)return reply("Membership order lookup failed",500);
 const {data:gemOrder,error:gemLookupError}=membershipOrder?{data:null,error:null}:await admin.from("gem_payment_orders").select("id,amount_paise,status").eq("razorpay_order_id",rpOrderId).maybeSingle();
 if(gemLookupError)return reply("Gem order lookup failed",500);
 const order=membershipOrder||gemOrder,kind=membershipOrder?"membership":"gems";
 if(!order)return reply("Order not found",404);
 if(order.status==="paid")return reply("Already processed",200);
 let payment=paymentEntity;
 if(!payment||payment.status!=="captured"||!payment.id){
  const response=await fetch("https://api.razorpay.com/v1/orders/"+encodeURIComponent(rpOrderId)+"/payments",{headers:{Authorization:"Basic "+btoa(keyId+":"+keySecret)}});
  const result=await response.json().catch(()=>({}));if(!response.ok)return reply("Unable to verify captured payment",502);
  payment=(result.items||[]).find((p:any)=>p.status==="captured")||null;
 }
 if(!payment?.id||payment.status!=="captured")return reply("Captured payment not found",400);
 if(payment.order_id!==rpOrderId||payment.amount!==order.amount_paise||payment.currency!=="INR")return reply("Payment details do not match order",400);
 const result=kind==="membership"
  ?await admin.rpc("activate_paid_membership_order",{p_order_id:order.id,p_razorpay_payment_id:payment.id})
  :await admin.rpc("credit_paid_gem_order",{p_order_id:order.id,p_razorpay_payment_id:payment.id});
 if(result.error){console.error("Payment fulfilment failed:",result.error.message);return reply("Payment fulfilment failed",500);}
 return reply("OK",200);
});