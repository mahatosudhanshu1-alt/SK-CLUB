# Android app wrapper (Capacitor)

The same web app and backend are shared by the website and Android wrapper.

1. Install Node.js 20+ and Android Studio.
2. From the project root run:
   ```bash
   npm install
   npm install @capacitor/core @capacitor/cli @capacitor/android
   npx cap init "9K Club" "com.example.nkclub" --web-dir public
   npx cap add android
   ```
3. For a packaged offline preview, copy `public` into the Capacitor web directory as configured by your Capacitor version, then run `npx cap sync android`.
4. Open the Android project with `npx cap open android`.

For production, deploy the Express API to HTTPS hosting and configure the app to use that API. Do not put secrets in the app. This starter intentionally has no payments, deposits, withdrawals, cash prizes, or real-money wagering.
