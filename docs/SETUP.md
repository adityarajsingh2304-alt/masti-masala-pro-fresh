# Masti Masala Pro: setup

## 1. Supabase
1. Apply migrations in `supabase/migrations/` in filename order (`supabase db push`).
   Note: base tables (profiles, wallets, calls) are not in this repo's migrations. They exist in the live project, so run migrations against that project, not an empty one.
2. Set function secrets (see `.env.example`): `supabase secrets set RAZORPAY_KEY_ID=... ` etc.
3. Deploy functions: `supabase functions deploy razorpay-create-order razorpay-webhook google-play-verify-purchase live-call-token`.
4. Razorpay webhook URL: `https://<project>.supabase.co/functions/v1/razorpay-webhook`. The function verifies the `x-razorpay-signature` HMAC before crediting gems. (The owner prefers UPI/QR; that flow is not built yet.)
5. `supabase-config.js` holds only the project URL and the publishable/anon key. Never put a service-role/secret key there.

## 2. Revenue model
The final model is fixed: 60% host / 40% platform, with hosts choosing their private-call rate (1,800 to 25,000 Gems/min in 100-Gem steps). It is enforced by the ledger CHECK constraints in `20261218120000_host_owner_revenue_split.sql`.
`20261218100000_owner_pricing_settings.sql` (owner-editable pricing settings) was superseded by that migration and is now a comment-only file.

## 3. Cloudflare Pages
- Framework preset: None. Build command: `bash scripts/build-pages.sh`. Output directory: `dist`.
- `_headers` sets security headers and no-cache for the service worker.
- Add a custom domain if wanted. After the first deploy, update `canonical` and `og:image` URLs in `home.html`.

## 4. Tests
`tests/pricing_settings_test.sql` holds focused regression tests for the 60/40 split and the host rate steps. Run it against a throwaway Postgres database that has the live schema.
