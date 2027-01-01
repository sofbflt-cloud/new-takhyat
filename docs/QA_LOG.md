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



## 2027-01-01 — Android build with mobile control customization

**Source / commit**
- Source snapshot: `2ae2d09eaf50fd12038c9603f47560912f8853f2`
- Build commit: `52ca41b1e97cbcdcf50d16ccb2e6b58ac36cc90c`
- Workflow run: https://github.com/sofbflt-cloud/new-takhyat/actions/runs/53194076585
- Artifact ID: `18423441401`
- Artifact: `tekhyat-android-debug`

**Additional CI checks**
- Map JSON / BIN pair and terrain payload audit: PASS
- GLB 2.0 header and declared file length audit: PASS
- Mobile runtime/settings JavaScript syntax checks: PASS
- Control settings unit tests: PASS (7 tests)
- Isolated web bundle preparation: PASS
- Capacitor sync: PASS
- Gradle Debug APK build: PASS
- Artifact upload and ZIP integrity: PASS
- APK ZIP integrity: PASS
- Presence of `mobile-runtime.js`, `mobile-runtime.css` and `control-settings.mjs` inside APK: PASS
- Physical Android installation and gameplay: NOT TESTED

**APK**
- Local file: `TEKHYAT-Mobile-final-debug.apk`
- Size: 51,597,260 bytes
- SHA-256: `40c4633e1a54ddc0a803f08f4f2d9b48f7d742ed5f2fd5d9ee066ea223cbe804`

**Implemented mobile control layer**
- Settings are normalized and bounded before use.
- Player can scale and change opacity of the wheel, accelerator, brake, horn, lights, handbrake and turn controls.
- Player can drag supported controls and persist positions in WebView local storage.
- The upstream minified game files remain unchanged; the extension is injected only into the generated Android web bundle.

**Acceptance boundary**
- This remains a debug build. Device-level rendering, touch response, audio, local saves after process restart, background/resume and frame pacing still need manual verification on target Android hardware.
