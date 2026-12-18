# Masti Masala Pro: setup

## 1. Supabase
1. Apply migrations in `supabase/migrations/` in filename order (`supabase db push`).
   Note: base tables (profiles, wallets, calls) are not in this repo's migrations. They exist in the live project, so run migrations against that project, not an empty one.
2. Set function secrets (see `.env.example`): `supabase secrets set RAZORPAY_KEY_ID=... ` etc.
3. Deploy functions: `supabase functions deploy razorpay-create-order razorpay-webhook google-play-verify-purchase live-call-token`.
4. Razorpay webhook URL: `https://<project>.supabase.co/functions/v1/razorpay-webhook`. The function verifies the `x-razorpay-signature` HMAC before crediting gems.
5. `supabase-config.js` holds only the project URL and the publishable/anon key. Never put a service-role/secret key there.

## 2. Owner pricing settings (migration 20261218100000)
- `platform_pricing_settings` is a single row the owner edits through `owner_update_pricing_settings(...)`; direct table writes are blocked.
- Effective host share = verified reference share + extra points. Until the owner enters a reference share **and** marks it verified, the fallback share (default 27%) is used.
- Call-rate surcharge (default INR 2.30) is added to every verified reference rate in `masti_call_rate_effective`.
- Every change is stored in `owner_audit_log`, readable by the owner only.
- Existing HiiClub-derived rows from screenshots are flagged `is_verified = false`.
- Not yet wired: the billing functions (`bill_private_call_minute`, `send_live_gift`, `send_party_room_gift`) and the 27% ledger CHECK constraints still use a fixed 27%. See "Next steps".

## 3. Cloudflare Pages
- Framework preset: None. Build command: `bash scripts/build-pages.sh`. Output directory: `dist`.
- `_headers` sets security headers and no-cache for the service worker.
- Add a custom domain if wanted. After the first deploy, update `canonical` and `og:image` URLs in `home.html`.

## 4. Tests
`tests/pricing_settings_test.sql` runs against any Postgres 14+ with stubbed Supabase roles:
`psql -f tests/pricing_settings_test.sql` from the repo root (it drops and recreates the `public` and `auth` schemas, so use a throwaway database).

## Next steps (not built yet)
1. Make billing and ledger constraints read `get_effective_host_share_percent()` and the effective call rates.
2. Owner admin UI for the pricing settings and audit log.
3. Remove agency code paths (`owner_host_agency_register`) once the owner confirms.
4. Host dashboard / support ticket improvements as listed in the audit.
