# QA execution log

## 2027-01-01 — Android debug baseline

**Environment**
- CI: GitHub Actions / Ubuntu latest runner
- Node.js: 24
- JDK: 21
- Android SDK Platform: android-37.0
- Capacitor: 9.x
- Device: no physical device used for this build

**Source**
- Repository: https://github.com/ayoublaub120-cpu/Tekhyat
- Source commit: `2ae2d09eaf50fd12038c9603f47560912f8853f2`
- Target branch: `work/mobile-foundation`
- Build commit: `2e0beac1feedc363e8c8529e5df8bfafa63d4289`

**Commands / workflow**
- `node mobile/scripts/validate-upstream.mjs upstream/Tekhyat/game`
- `npm install --no-audit --no-fund`
- `npx cap add android`
- `node scripts/prepare-android.mjs`
- `npx cap sync android`
- `./gradlew --no-daemon --stacktrace assembleDebug`

**Results**
- Source/game entry validation: PASS
- Referenced entry assets: PASS
- Required map JSON parse: PASS
- Android SDK setup: PASS
- Capacitor dependency install: PASS
- Android project generation/sync: PASS
- Gradle debug APK build: PASS
- Artifact upload: PASS
- APK archive integrity (`unzip -t`): PASS
- Install / launch on physical Android: NOT TESTED
- WebGL rendering on physical Android: NOT TESTED
- Touch input on physical Android: NOT TESTED
- Audio on physical Android: NOT TESTED
- Local save / restart: NOT TESTED
- Background / resume: NOT TESTED
- Memory / frame pacing: NOT TESTED

**Artifact**
- GitHub Actions run: https://github.com/sofbflt-cloud/new-takhyat/actions/runs/53192606833
- Artifact: `tekhyat-android-debug`
- Artifact ID: `18422262585`
- APK file: `app-debug.apk`
- APK size: 51,592,340 bytes
- SHA-256: `3ef664b39f7f06d346f02e6756b67e24c7f7852f99bc8e0c9726a6ac7bf05992`
- Local copied file: `TEKHYAT-Mobile-debug.apk`

**Known limitations**
- Debug APK is not a signed production release.
- Physical-device compatibility has not been demonstrated.
- Existing minified bundle is still the main game runtime; maintainable extension points must be validated before adding gameplay systems.
- Third-party model/audio/font licenses and attributions must remain intact and be reviewed for the intended distribution scope.
- The 27 feature groups and additional player-car integrations remain backlog items unless a later QA entry records their implementation.

**Decision**
- [x] baseline Android build passes
- [ ] physical-device acceptance passes
- [ ] production release approved

