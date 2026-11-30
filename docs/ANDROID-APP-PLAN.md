# Safal with Sandeep Android App — Development Plan

## Confirmed product decisions
- Store/app name: Safal with Sandeep
- Audience: students; all learning and test features free
- Sign-in: existing Google sign-in flow
- Notifications: enabled, with explicit opt-in and user-controlled settings
- Existing production website and original PYQ HTML files must remain unchanged during app development.

## Repository audit (2026-11-30)
- Repository: SafalwithSandeep/MPTET-Maths-Preview
- Production site: https://mptet-maths-preview.varg2math.workers.dev/
- Main application is currently a static HTML/JavaScript site (large root index.html plus JSON data and PYQ-EXAM-TEST assets).
- Existing Supabase client and Google authentication are initialized in index.html.
- Existing resume.html wrapper is present for indexed PYQ HTML tests.
- wrangler.jsonc publishes the repository root as Cloudflare static assets.
- No root web app manifest, service worker, or .well-known/digital asset links directory was found in the root listing. This means installability/TWA verification and offline behavior need to be added and tested before generating the Android package.

## Recommended delivery approach
Use a Progressive Web App (PWA) foundation first, then package it as an Android Trusted Web Activity (TWA) with Bubblewrap, subject to Google Play policy review. TWA is a better fit than a bare WebView for this existing HTTPS website and allows the app to display the same maintained web experience. TWA requires verified site/app ownership using Digital Asset Links.

Do not add a production-only remote WebView wrapper or claim that a basic website shortcut is a Play-Store-ready app. The app must offer a reliable, useful experience and satisfy current Play policies.

## Phases

### Phase 1 — PWA foundation
- Add a web app manifest with the approved name, short name, theme colors, start URL, standalone display, and icon declarations.
- Add service-worker registration and a conservative offline fallback/cache strategy. Do not cache authenticated/private student responses or test submissions.
- Ensure the site remains usable in normal mobile Chrome and that all existing test routes keep working.
- Add a privacy-policy page and app support/contact details before store submission.

### Phase 2 — Android/TWA shell
- Generate the Android project from the validated manifest using Bubblewrap.
- Configure package/application ID, versioning, launcher icons, splash/theme, orientation, and Android back/navigation behavior.
- Add Digital Asset Links only after the final Play signing certificate fingerprint and package ID are known.
- Build a signed Android App Bundle (AAB) for Play Console; keep signing credentials under the account owner's control.

### Phase 3 — Google sign-in validation
- Test Google OAuth in Chrome/PWA/TWA on real Android devices.
- Verify Supabase redirect URLs, callback handling, session persistence, logout, and account switching.
- Do not place service-role keys or other private credentials in client-side files.

### Phase 4 — Push notifications
- Use Firebase Cloud Messaging (FCM) Web Push or an appropriate Android FCM implementation after the Firebase project and authorized credentials are configured.
- Request notification permission only after a clear user action; provide an in-app opt-out.
- Store device/subscription tokens securely and send notifications only from a trusted server environment. Never expose FCM server credentials in browser code.
- First notification use case: new test / important platform announcement. No unsolicited promotional notifications.

### Phase 5 — Quality and Play release
- Test login, PYQ shifts, website tests, resume behavior, test analysis, rank/leaderboard, external links, offline state, notifications, and small-screen layouts.
- Prepare store listing, screenshots, app icon, privacy policy, Data safety declarations, content rating, and app access instructions.
- Complete the Play Console testing track and any account-specific production-access requirements before public release.
- Publish only after policy checks and owner approval.

## Safety and release constraints
- Preserve the production website and original PYQ HTML files; develop on this feature branch and review via pull request.
- No paid tests, subscriptions, ads, or payment flows are planned.
- A Play Console account owner must meet Google's current age, identity, and account requirements. If the project owner is under 18, a parent/guardian or other eligible adult must own and manage the developer account legitimately; do not bypass verification.
- Never commit OAuth client secrets, Firebase service credentials, signing keystores, passwords, or private keys.

## Current status
- Branch created: feature/android-pwa-playstore
- Repository inspection completed.
- Initial PWA foundation added on this branch: manifest, app icon SVG, service worker registration, and an offline navigation fallback that deliberately does not cache private student data or test submissions.
- Changes are isolated on the feature branch; they have not been merged or deployed.
- TWA packaging, production icon assets, Digital Asset Links, Firebase push setup, privacy policy, and device testing are still pending.
- Firebase project details, VAPID/public web-push configuration, final package ID, and final signing certificate are not yet available; these are required before completing push delivery and Digital Asset Links.
