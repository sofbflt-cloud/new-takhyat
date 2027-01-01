# Baseline audit

## Repositories checked

### Destination workspace
- Repository: `sofbflt-cloud/new-takhyat`
- At inspection time it was empty.
- The connected GitHub session reports admin/push access.
- Initial project workspace has been created on `main`.
- Development branch: `work/mobile-foundation`.

### Source candidate
- Repository: `ayoublaub120-cpu/Tekhyat`
- Default branch: `main`
- Inspected revision: `2ae2d09eaf50fd12038c9603f47560912f8853f2`
- Public repository size reported by GitHub: approximately 45,724 KB.
- This is a separate repository and the connected session has read-only access to it.

## Observed structure

- `game/index.html`: web game entry point.
- `game/assets/index-BKADp_PW.js`: bundled game JavaScript (about 2.07 MB).
- `game/assets/index-DsxnDef8.css`: bundled stylesheet.
- `game/map/algiers.json`, `game/map/algiers.bin`.
- `game/map/oran.json`, `game/map/oran.bin`.
- `game/models/cars/`: player-car GLB models and a manifest.
- `game/models/traffic/`: traffic vehicle models and a manifest.
- `game/models/baked/`, `game/models/slim/`: optimized model indexes/assets.
- `game/audio/`: FLAC effects and engine sounds.
- `main.cjs`, `preload.cjs`, `activation.cjs`, `licence.cjs`: Electron/desktop shell and activation code.
- `shell/`: desktop shell views and fonts.

The available game entry point loads one bundled ES module. The repository does not expose a conventional, clearly separated game source tree. Editing the minified bundle directly is high risk; first recover/identify the source pipeline or isolate new systems behind stable integration points.

## Build baseline

The inspected root `package.json` contains metadata and `main.cjs`, but no dependencies or scripts. It does not currently describe a reproducible Electron build, and it is not an Android project. A build pipeline must be established and verified before producing release artifacts.

## Existing vehicle assets (avoid duplicate additions)

The player-car catalog already includes models such as:
- Renault Clio 4 GT-Line
- Volkswagen Golf 7
- SEAT Ibiza FR
- Peugeot 208 GT-Line
- Audi A3 / Audi RS3
- Cupra / Leon FR
- Volkswagen Polo
- MG5
- Kia Picanto GT-Line
- Geely Coolray
- Renault Symbol
- Doblo 2025 and Renault Master

Traffic assets also include a Toyota Hilux pickup, compact van (Kangoo-like), taxi, bus, minibuses, trucks, motorcycles and scooters. A traffic asset is not automatically a driveable garage vehicle; it must be integrated and tested as a player vehicle before being counted as one.

## Map baseline

The visible map data includes Algiers and Oran. Do not claim other wilayas already exist unless their map data is found and validated.

## Licensing and provenance blocker

- GitHub does not identify the source repository with a recognized SPDX license; its API reports `Other` / `NOASSERTION`.
- The README displays an MIT badge, but a corresponding root `LICENSE` file was not present in the inspected tree.
- Desktop and game source files contain a copyright notice stating that all rights are reserved.
- Individual model manifests list separate licenses and attribution requirements. Some entries are CC-BY-4.0; others use Sketchfab Free Standard, with restrictions on standalone model redistribution.

Therefore, the source archive and third-party assets must not be copied into a distributable build until the user supplies or confirms the right to modify and redistribute the relevant game code and each asset. Keep attribution and license notices intact. This audit is not a legal determination.

## Verification limitations

This audit used GitHub repository metadata, tree listings, README, package metadata, the web entry point, Electron shell files and model manifests. A full local clone, dependency installation, runtime test and Android build have not yet been performed. No APK has been produced.
