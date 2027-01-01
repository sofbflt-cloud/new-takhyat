# Android packaging and build strategy

## Current state

The inspected project is a browser game wrapped by Electron for desktop. The root package metadata does not define Electron dependencies or build scripts. There is no Android Gradle project, Capacitor project, Android manifest or APK workflow in the inspected source snapshot.

## Recommended direction

Preserve the existing web game and desktop shell. Build Android as a separate application target using a WebView wrapper such as Capacitor **only after** a compatibility proof confirms the game renderer, workers, Draco decoding, audio, file access and input work correctly inside Android WebView.

Do not replace Three.js or rewrite the game engine merely to obtain an APK.

## Platform boundary

Create a small platform-adapter contract for:
- persistent key/value storage and save files;
- app pause/resume and visibility;
- screen orientation and immersive mode;
- audio focus and audio unlock after user gesture;
- haptics (optional);
- back-button behavior;
- external links;
- error/crash logging.

The game should call the adapter rather than importing Electron APIs. Existing desktop integration must remain supported through a desktop adapter.

## Android requirements

- Landscape gameplay with safe-area handling for cutouts and navigation bars.
- Full-screen immersive mode without hiding essential controls.
- Android back action pauses or opens a controlled in-game menu; it must not unexpectedly exit during a save.
- Pause simulation when the app is backgrounded; resume without duplicating timers or traffic loops.
- Keep the display awake only while active gameplay requires it.
- Confirm WebGL 2 support/fallback behavior and handle context loss.
- Validate Draco decoder and worker asset paths in a packaged offline build.
- Start audio only after an allowed user gesture; recover audio after focus changes.
- Persist settings and game state atomically; test process termination during save.
- No mandatory network service for the offline core game.

## Proposed project layout

This is a target layout, not a claim that these files exist today.

```text
new-takhyat/
├── game/                       # authorized web-game assets/runtime
├── desktop/                    # Electron-only shell (retained if needed)
├── mobile/
│   ├── capacitor.config.ts
│   ├── package.json
│   └── android/                 # generated Android Studio project
├── src/
│   ├── platform/
│   │   ├── PlatformAdapter.ts
│   │   ├── WebAdapter.ts
│   │   ├── DesktopAdapter.ts
│   │   └── AndroidAdapter.ts
│   ├── maps/
│   ├── vehicles/
│   ├── traffic/
│   ├── physics/
│   ├── economy/
│   └── save/
├── docs/
└── .github/workflows/
```

## Build stages

### A. Local debug build
1. Install a supported Node.js LTS and Android Studio/JDK combination.
2. Install pinned mobile dependencies.
3. Copy the authorized game web assets into the configured Capacitor web directory.
4. Add/sync Android platform files.
5. Build debug APK using Gradle.
6. Install on a physical Android device and run the smoke-test checklist.

### B. GitHub Actions
- Trigger on pull requests and pushes to development/release branches.
- Run formatting, lint, unit and asset-manifest validation.
- Run web production build.
- Run Android Gradle debug build.
- Upload APK and mapping/build logs as workflow artifacts.
- Keep signing credentials in GitHub Actions secrets only; never commit keystores or passwords.
- Release builds must use explicit versioning and a controlled signing process.

### C. Release verification
- Verify artifact path, file size, SHA-256 checksum and package/application ID.
- Install and launch on a real device.
- Test first launch, gameplay, controls, audio, save, force-close/relaunch, app background/resume and low-memory behavior.
- Test at least one low-tier and one mid/high-tier Android device before public release.

## Required acceptance gate

An APK is not considered complete merely because Gradle produced a file. It must install, launch the game, render the scene, accept input, play sound, load required local assets and preserve a save after restart.

## Known unresolved items

- Exact game-source ownership and redistribution permission.
- Missing reproducible npm dependency/build configuration in the inspected source snapshot.
- Electron-specific activation/bridge calls that need a cross-platform compatibility adapter.
- WebGL memory and performance behavior on target Android devices.
- Android application identity, icon, signing owner and release channel.
