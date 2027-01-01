# Implementation algorithm and engineering plan

## Objective

Create a maintainable Algerian driving-game project and an Android release while preserving the upstream game experience, existing gameplay and desktop/web compatibility.

## Non-negotiable engineering rules

1. Never write directly to `main`; use feature branches and pull requests.
2. Keep the original game snapshot immutable and recoverable.
3. Preserve all existing game functions unless a replacement is proven equivalent.
4. Do not edit the minified game bundle as the first choice. Locate its source project, source maps, build process or stable extension points first.
5. Every added asset must have a recorded source, author, license, attribution text, dimensions and checksum.
6. Never claim a test, build or APK exists unless the exact command succeeded and the artifact was verified.
7. Keep desktop-only Electron code out of the Android runtime.
8. Treat performance, save integrity and touch interaction as release-blocking requirements.

## High-level algorithm

```text
START
  |
  v
Verify destination repo + branch permissions
  |
  v
Resolve source ownership, license and redistribution permission
  |-- not verified --> build independent scaffolding only; do not import restricted files
  |
  v
Import authorized source snapshot + preserve upstream attribution
  |
  v
Create reproducible baseline build
  |-- fails --> diagnose dependency/build gaps; no feature work on unstable baseline
  |
  v
Audit game runtime, input, save data, maps, vehicles and asset manifests
  |
  v
Create modular integration layer and regression tests
  |
  v
Build Android shell prototype
  |
  v
Test WebGL, audio, touch, lifecycle, storage and performance on devices
  |-- fails --> fix compatibility before expanding features
  |
  v
Implement features by dependency order
  |
  v
Run automated checks + gameplay smoke tests after each feature group
  |
  v
Generate signed/reproducible APK through CI
  |
  v
Verify APK install, launch, save persistence and crash-free test session
  |
  v
Tag release + publish notes and checksums
  |
  v
END
```

## Phased execution

### Phase 0 — Repository and rights gate
- Confirm the destination branch and repository permissions.
- Obtain evidence that the source game code may be modified and included in this project.
- Build an asset inventory with license records.
- Preserve source revision, checksums and attribution.

Exit criteria: authorized source and asset scope is known; no ambiguous asset is included in a distributable package.

### Phase 1 — Reproducible baseline
- Import only authorized files.
- Reconstruct package dependencies and scripts from verified project data.
- Identify the real source of the bundled game module.
- Establish lint/type checks where practical.
- Build and run the existing web game without behavioral changes.
- Capture baseline screenshots, console output, load time and memory profile.

Exit criteria: a clean baseline build and a repeatable smoke-test checklist.

### Phase 2 — Modularization and compatibility layer
- Separate platform APIs from game logic.
- Define interfaces for storage, audio, haptics, app lifecycle, screen orientation and external links.
- Add a web/desktop/mobile adapter without breaking existing callers.
- Extract map, vehicle, traffic, garage and save data behind stable modules where source permits.
- Add structured logging and feature flags.

Exit criteria: desktop/web behavior remains intact; platform-specific features can be disabled safely.

### Phase 3 — Android foundation
- Create a separate Android application shell around the web game.
- Keep Electron packaging isolated for desktop.
- Configure landscape gameplay, immersive mode, safe areas, Android back handling and lifecycle pause/resume.
- Validate WebGL/Three.js renderer, Draco assets, audio playback, touch input and persistent storage.
- Add debug and release build variants.
- Establish GitHub Actions for checks and APK artifacts.

Exit criteria: installable debug APK launches the original gameplay, receives touch input, plays audio and preserves saves through restart.

### Phase 4 — World and route expansion
Implement the map network before adding many isolated map scenes:
1. Map data schema and route graph.
2. Constantine.
3. Béjaïa and Jijel.
4. Tizi Ouzou mountain roads.
5. Desert routes.
6. Inter-wilaya travel, navigation and streaming.

Use coordinate systems and map chunks consistently. Stream adjacent areas; do not load every high-detail asset at once.

Exit criteria: continuous route transitions, no broken route links, bounded memory use and validated spawn points.

### Phase 5 — Vehicle physics and ownership
Implement systems in dependency order:
1. Road-surface grip.
2. Tire wear and punctures.
3. Brake temperature/response and braking curves.
4. Suspension, load and center-of-mass effects.
5. Engine temperature and cooling.
6. Upgrade data and garage integration.
7. Rim/tire, body-kit and ride-height visual customization.
8. Workshop repair and service workflow.

Reuse the existing vehicle simulation; do not create a competing physics loop. Separate simulation state from rendering state.

Exit criteria: predictable handling, stable physics across frame rates, save/load of vehicle state and no regression in existing vehicles.

### Phase 6 — Traffic and world simulation
Extend existing traffic systems:
1. Improve vehicle AI and lane/path decisions.
2. Emergency vehicles and yielding behavior.
3. Pedestrian navigation and safe crossings.
4. Dynamic roadworks and detours.
5. Random incidents and congestion management.

Use a bounded entity budget, spatial partitioning and lower-frequency AI updates for distant entities.

Exit criteria: no uncontrolled entity growth, no persistent traffic deadlocks and acceptable frame-time on target devices.

### Phase 7 — Economy and progression
1. Used-car market.
2. Rental and test-drive flow.
3. Weekly challenges/contracts.
4. Workshop pricing and repair history.
5. GPS and route planner integration.
6. Cloud-save adapter only after local save migration is stable.

Cloud sync must be optional, conflict-aware and never overwrite a newer local save silently. Do not introduce a backend requirement for the offline core game.

Exit criteria: transactions are atomic, progression survives app restart and local mode works without a network connection.

### Phase 8 — Performance, QA and release
- Test low, medium and high device profiles.
- Verify texture/model budgets, draw calls, memory, load time and frame pacing.
- Test background/foreground transitions, incoming calls, audio focus, low storage and interrupted saves.
- Run install/update/uninstall checks.
- Produce signed APK and checksum; retain build logs and CI artifacts.

Exit criteria: QA report passes, APK installs and launches, no known data-loss or startup blocker remains.

## Dependency and prioritization rules

- Maps precede long-distance GPS and inter-wilaya travel.
- Road surface precedes tire/brake tuning.
- Player vehicle integration precedes garage upgrades and used-car sales.
- Vehicle AI foundations precede emergency behavior and incident orchestration.
- Local save schema and migration precede cloud sync.
- Android rendering/input compatibility precedes content expansion.
- Graphics presets already present in the source should be audited and tuned, not duplicated as a second settings system.

## Definition of done for every feature

A feature is done only when:
- its data contract and owning module are clear;
- it has validation and error handling;
- it preserves existing saves or includes a migration;
- it has a reproducible test or manual test procedure;
- it respects asset licensing;
- it passes regression tests on the target platform;
- its status and limitations are documented.
