# Masti Masala Pro — HiiClub feature integration

This branch combines the existing Masti Masala Pro Capacitor Android app and its Supabase/LiveKit backend with selected HiiClub social-video-chat flows.

## Architecture decision

- Keep Masti Masala Pro as the Android application identity and Capacitor shell (`com.mastimasala.pro`).
- Keep the existing Supabase project as the system of record for authentication, profiles, host verification, gems, call billing, gifts, earnings and reports.
- Keep the existing LiveKit token service for public live and private video calls.
- Do not deploy the HiiClub sample MongoDB/Express backend or its demo users. It uses a separate database and Agora credentials, and would create a second source of truth beside the production Supabase backend.
- The HiiClub Kotlin/Compose project is a separate native sample, not a drop-in module for this Capacitor app. Its sample users and placeholder API/Agora settings must not ship as production data or credentials.

## Ported HiiClub-style flow

The For You > Match tab now offers Random Video Match:
1. It requests the current live-room list from the authenticated Supabase Edge Function.
2. It chooses one available live room belonging to another user.
3. It opens that host's existing public Live screen.
4. The viewer can request a private video call using the existing secure call workflow. The verified host must accept; the existing LiveKit token and per-minute Gems billing remain authoritative.

This intentionally reuses the existing verified-host, blocklist, call-request, acceptance, wallet and settlement checks instead of bypassing them with a new socket/MongoDB backend.

## Existing Masti Masala Pro features retained

Authentication and 18+ gate, female verified-host application flow, public Live, private calls, LiveKit rooms, Gems wallet and billing, gifts, host earnings, owner reporting, moderation/blocklist, Supabase RLS and existing Edge Functions remain in place.

## Build

GitHub Actions builds this branch on push. It runs JavaScript syntax checks, generates the Capacitor Android project, builds a debug APK and builds a signed release AAB/APK only when the four Android upload-key GitHub secrets are configured.

- versionCode: 4
- versionName: 1.0.3

A successful workflow run is required before treating the APK/AAB as tested. The release signing key is not generated or replaced by this integration.
