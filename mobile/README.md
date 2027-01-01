# TEKHYAT N11 — Android target

This directory builds the Android application around a locally bundled copy of the authorized web game.

## Requirements

- Node.js 24
- JDK 21
- Android SDK Platform 37.0 and Build Tools 37.0.0
- Capacitor 9.x

## Build locally

From this directory:

```bash
npm install
npm run mobile:prepare
npx cap add android
node scripts/prepare-android.mjs
npx cap sync android
cd android
./gradlew assembleDebug
```

The `mobile:prepare` script copies `../upstream/Tekhyat/game` into the ignored `www/` build directory and injects the maintained Android extension from `extensions/`. The imported source tree remains unchanged.

## Mobile extension

On Android touch devices, the game adds an Arabic control-customization panel. The player can resize and adjust the opacity of the accelerator, brake, horn, light, handbrake and turn controls; controls can be dragged into a preferred position. The values persist in WebView local storage.

The original steering and game input handlers are reused. The extension does not create a second driving-input or physics loop.

## QA boundary

A successful Gradle build confirms packaging only. WebGL rendering, actual touch interaction, audio, local saves and lifecycle behavior still require physical-device validation before production release.
