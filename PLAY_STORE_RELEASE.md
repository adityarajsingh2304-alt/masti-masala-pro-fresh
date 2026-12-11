# Masti Masala Pro — Google Play release readiness

Last audited: 10 December 2026

## Android build status
- Application ID: `com.mastimasala.pro`
- App name: `Masti Masala Pro`
- Android target SDK: 36 (Android 16)
- Latest CI run: successful; debug APK and signed release Android App Bundle (AAB) were built and uploaded as a workflow artifact.
- Latest verified run: https://github.com/adityarajsingh2304-alt/masti-masala-pro-fresh/actions/runs/48594417999
- Build success confirms compilation/signing only. It does not establish Play policy compliance or real-device feature correctness.

## Implemented / verified from code and backend
- Google Play Billing native bridge is included in the Android build; Android Gems checkout routes through Google Play Billing.
- Razorpay checkout is not offered from the Android Gems purchase UI.
- Supabase Edge Function `google-play-verify-purchase` is ACTIVE and requires an authenticated user JWT. It verifies purchase state and INR price with the Google Play Developer API before calling the idempotent Gems-credit database function.
- In-app Settings exposes Privacy Policy and Delete account.
- External privacy policy and account deletion request pages are present in the repository and published through GitHub Pages workflow.
- In-app report and block flows exist; backend report/block RPCs are deployed.
- New account creation now requires a valid date of birth proving the user is at least 18, enforced in both signup UI and an Auth database trigger. Host access remains subject to separate verification and approval.
- Android build workflow includes camera, microphone, internet, notifications and Play Billing permissions, and builds a signed AAB when upload-key secrets are configured.

## Release blockers / required owner actions
1. **Play Console configuration:** The developer account registration and app setup must be completed. Configure the app's age/content declarations and use the Play Console age-restriction tools for spontaneous/random communication features. Complete Data safety and account-deletion declarations accurately.
2. **Google Play product catalogue:** Create and activate every Gems product in Play Console with product IDs exactly matching the active database package IDs, and prices matching the INR package prices. Link the Google Play Developer API service account to Play Console and ensure the Supabase secret `GOOGLE_PLAY_SERVICE_ACCOUNT_JSON` is set correctly. A live test purchase and refund/revocation test are still required.
3. **Account deletion:** Test both in-app and external request paths with a real test account. Confirm the support workflow actually deletes the account and associated data, and document any legally retained transaction/safety records.
4. **User safety / UGC:** Test report, block, unblock, moderation review and escalation with two test accounts. Publish and link Community Standards, harassment rules and child-safety reporting process. Confirm response handling before launch.
5. **Privacy and Data safety:** Confirm the published policy matches every shipped SDK and data flow, including Supabase, real-time video provider, camera/microphone, messages, user media, diagnostics and purchases. Complete the Play Console Data safety form to match.
6. **Physical-device QA:** Test login/signup age gate, password reset, account deletion, profile/gallery, push notifications, live host/viewer, 1:1 private video calls, audio routing, background/foreground, call settlement, AI system DMs, reports/blocks and all navigation on supported Android devices.
7. **Release track:** Upload the signed AAB to Internal testing first. Complete the required testing track for the account type and country, collect tester feedback, fix issues, then request production access/review as applicable.
8. **Store listing:** Finalize icon, feature graphic, screenshots, short/full descriptions, support contact, content rating, target audience and app access instructions for reviewers.

## Useful public pages
- Privacy policy: `https://adityarajsingh2304-alt.github.io/masti-masala-pro-fresh/privacy-policy.html`
- Account deletion: `https://adityarajsingh2304-alt.github.io/masti-masala-pro-fresh/delete-account.html`
- Support: `mastimasalapro001@gmail.com`

## Build
Push to `main` or run the Android workflow manually. It validates JavaScript, builds a debug APK, and builds a signed release AAB when the four Android upload-key secrets are configured. Keep the upload keystore and passwords private and maintain an offline backup.
