# Masti Masala Pro — Google Play release readiness

## Android build
- Application ID: `com.mastimasala.pro`
- App name: `Masti Masala Pro`
- Android target: API 36 (Android 16)
- Build output for Play: signed Android App Bundle (`.aab`)
- Device testing output: debug APK (not for Play upload)

## Public support contact
- Support email for the app and Play Store listing: `adidriverentals@gmail.com`
- Google Play Console developer account email (provided by owner): `adityarajsingh.8.d.8.2020@gmail.com`

## Configure the upload key
Create or obtain the app's upload keystore and add these repository Actions secrets:
- `ANDROID_KEYSTORE_BASE64`: base64-encoded JKS/PKCS12 keystore file
- `ANDROID_KEYSTORE_PASSWORD`
- `ANDROID_KEY_ALIAS`
- `ANDROID_KEY_PASSWORD`

Never commit the keystore or passwords to the repository. Keep a secure offline backup. If Play App Signing is enabled, Google manages the app signing key while this upload key authenticates uploads.

## Important release blockers to resolve before production
1. **Google Play Billing:** Gems and memberships are digital goods/services. The current web checkout uses Razorpay. Do not ship the Razorpay checkout in a Play-distributed Android build unless the app and developer are eligible for, and enrolled in, a relevant Google alternative-billing/external-offers program. Otherwise implement Google Play Billing for those digital purchases and verify purchase tokens on the backend.
2. **Account deletion:** The current app screen says deletion is unavailable in this build. Implement and test full account/data deletion and publish an external deletion-request URL before submission.
3. **Privacy policy:** The current in-app text is only a placeholder. Publish a complete, publicly accessible privacy policy that accurately covers profile data, email/authentication, camera/microphone, messages, live streams, user-generated content, Supabase, payments, retention and deletion. Link it in-app and in Play Console.
4. **UGC safety:** Verify block/report flows, moderation response process, host safety controls, and published community standards. Test them with real accounts.
5. **Camera/microphone:** Test host and viewer permissions, live video, private calls, audio routing, denial/revocation and background/foreground behavior on physical Android devices.
6. **Payments and commission:** Test payment verification, refunds/chargebacks, gem ledger, call settlement and host/platform reports in a test environment. Do not treat debug checkout success as production approval.
7. **Store listing:** Prepare app icon, feature graphic, screenshots, short/full descriptions, support contact, content rating, target audience and Data safety declarations.

## Build
Push to `main` or run the Android workflow manually. It always builds a debug APK. It builds a signed release AAB only when all four upload-key secrets are configured. A successful debug build is not proof of Play policy compliance.
