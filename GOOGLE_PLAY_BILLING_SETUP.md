# Google Play Billing setup — Masti Masala Pro

Package name: `com.mastimasala.pro`

The Android app uses Google Play **one-time products** for Gems. The product IDs below must match the active `public.gem_packages.id` values in Supabase exactly. Do not rename IDs after creating them.

| Product ID | Product title | Price (INR) | Gems |
|---|---|---:|---:|
| `gems_200` | 8,200 Gems | ₹200 | 8,200 |
| `gems_400` | 16,400 Gems | ₹400 | 16,400 |
| `gems_800` | 32,600 Gems | ₹800 | 32,600 |
| `gems_1599` | 68,000 Gems | ₹1,599 | 68,000 |
| `gems_4000` | 180,320 Gems | ₹4,000 | 180,320 |
| `gems_8000` | 325,000 Gems | ₹8,000 | 325,000 |

## 1. Create the products in Play Console

1. Open the Masti Masala Pro app in Google Play Console. Confirm the app's package name is `com.mastimasala.pro`.
2. Open **Monetize with Play → Products → One-time products**.
3. Create each of the six products above, using the exact Product ID, title, and INR price.
4. Configure each as a consumable/one-time virtual item (Gems). Do not create these as subscriptions.
5. Save and activate each product. A draft or inactive product will not be returned to the app's product query.
6. Ensure India is an available region and the displayed INR price matches the table. Google Play may apply tax/price localisation rules; verify the actual price returned to the app.

Official guide: https://support.google.com/googleplay/android-developer/answer/1153481

## 2. Link Google Play Developer API to Supabase

1. In Play Console, open **Setup → API access** and link the Google Cloud project used for the service account.
2. In Google Cloud Console, enable **Google Play Android Developer API**.
3. Create a dedicated service account and generate a JSON key. Keep the JSON private.
4. Back in Play Console → API access / Users and permissions, grant that service account the minimum app permissions needed to view app information and verify purchases.
5. In Supabase Dashboard for project `yajmnwjlqxwufgjjsike`, open **Edge Functions → Secrets**.
6. Add secret name `GOOGLE_PLAY_SERVICE_ACCOUNT_JSON` and paste the complete service-account JSON as its value. Do not put the JSON key in GitHub, app JavaScript, or this chat.

The deployed Edge Function `google-play-verify-purchase` checks the signed-in user's JWT, product ID, purchase token, Google Play purchase state and INR price before the database credits Gems. The database credit function is idempotent by purchase token.

## 3. Add billing test accounts and release a test build

1. In Play Console, open **Settings → License testing** and add the Google accounts that will make test purchases.
2. Upload the signed AAB to **Testing → Internal testing** and add the same tester accounts to the internal track.
3. Publish the internal test and install the app from its Play Store opt-in link. Purchases made from a sideloaded debug APK are not a substitute for a Play-distributed billing test.
4. Sign in to Masti Masala Pro with a test account, open **Me → Gems Center**, and verify that all six live product prices load from Google Play.
5. Make one test purchase. Confirm the transaction is verified, exactly the package's Gems are credited once, the purchase is consumed, and the wallet/history refreshes.
6. Test cancellation, network interruption/retry, duplicate token rejection, and refund/revocation handling before production.

Official testing guide: https://developer.android.com/google/play/billing/test

## Current implementation and remaining owner actions

- Capacitor native-purchases bridge is bundled into the Android build from `billing/play-billing.js`.
- Android Gems checkout uses Google Play Billing; the website checkout remains disabled.
- Gems product IDs are read from the active Supabase package rows. The six IDs and prices above were checked against the live database on 11 December 2026.
- Google Play verification Edge Function is deployed and active. It still needs the service-account secret and the six active Play Console products before a real purchase can pass.
- The app owner must complete the Play Console product creation, API access/service-account grant, license tester setup, and internal-test upload. ChatGPT cannot sign in to or make changes inside the owner's Play Console account from this repository connection.
- Do not enable real-money sales until an end-to-end Play-distributed test purchase and refund/revocation test pass.
