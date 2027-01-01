# TEKHYAT N11 — Android target

This is a Capacitor Android shell around the authorized local web-game runtime.

## Requirements

- Node.js 24
- Android Studio 2026.1.4 or newer
- Android SDK Platform 37.0
- JDK 21

## Local build

From this directory:

    npm install
    npx cap add android
    node scripts/prepare-android.mjs
    npx cap sync android
    cd android
    ./gradlew assembleDebug

The web runtime is loaded from ../upstream/Tekhyat/game. Keep the game local to the APK; do not switch to a remote hosted URL for production packaging.

The generated android/ directory is ignored because it is reproducible from this configuration. CI generates it, builds the debug APK, and publishes the APK as a workflow artifact.

## Important

This first Android target is a packaging/compatibility baseline, not proof that all gameplay works on every Android device. WebGL, audio unlock, Draco decoding, background/resume behavior, controls and save persistence must pass the physical-device checklist before release.
