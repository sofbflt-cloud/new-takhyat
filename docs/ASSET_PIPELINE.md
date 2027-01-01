# Game asset intake and validation

## Supported incoming files

- Player/traffic vehicle models: GLB 2.0, with stable origin, wheel pivots, sensible scale and named materials.
- New map package: a `map/<name>.json` plus matching `map/<name>.bin`; both files are required by the current map loader.
- Textures: PNG/JPEG/KTX2 only after confirming the renderer's texture pipeline.
- Audio: OGG/FLAC/MP3 only after confirming licensing and runtime support.

## Current map loader contract

The current game loads map data from matching JSON and binary files. The JSON contains map dimensions (`nx`, `ny`), road geometry, landmarks and route metadata. The binary companion contains the terrain payload and additional binary building data. A new JSON file without its matching binary file is not a complete map.

## Automated checks

Run from the repository root:

```bash
node mobile/scripts/validate-upstream.mjs upstream/Tekhyat/game
node mobile/scripts/audit-game-assets.mjs upstream/Tekhyat/game
```

The audit checks:
- required game entry and bundled JS/CSS;
- valid map JSON structure and matching binary companions;
- minimum binary terrain payload size;
- GLB magic, version 2 and declared file length.

These checks verify file structure, not visual correctness. Every added car still needs a driveable vehicle specification, wheel alignment, collision dimensions, garage entry, physics tuning, mobile LOD and license record. Every map needs route connectivity, spawn points, terrain alignment and in-game driving QA.

## Asset provenance

Record for every external asset: source URL, creator, license/SPDX identifier, attribution text, modifications, file checksum and intended distribution rights. Preserve all existing upstream notices. Do not assume source-repository permission covers third-party assets.
