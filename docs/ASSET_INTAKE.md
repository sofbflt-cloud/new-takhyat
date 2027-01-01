# Asset intake and licensing checklist

## Accepted asset types

- Vehicles / environment models: `.glb` or `.gltf` (include external textures if used).
- Map geometry: documented JSON schema plus GLB/GLTF terrain/buildings where appropriate.
- Textures: PNG, JPG, WebP, KTX2 if the pipeline supports it.
- Sound: OGG or MP3 for mobile-friendly delivery; WAV/FLAC only when justified by source quality and converted during build.
- Reference documents: JSON, CSV, PDF or source links.

## Required metadata for each asset

Every submission must include:
- asset ID and intended in-game role;
- original download/source URL;
- creator/author;
- license name and license URL;
- proof that the license permits the intended game use and distribution;
- required attribution text;
- file format, dimensions, triangle count and file size;
- texture dimensions and total texture memory;
- model forward/up axes, scale/units and ground plane;
- wheel pivots and named nodes for vehicles;
- SHA-256 checksum;
- whether the asset may be redistributed as a standalone file.

## Intake procedure

1. Keep the original upload unchanged in an intake folder.
2. Compute checksum and inspect archive contents before extraction.
3. Reject path traversal, executable payloads unrelated to the asset and unexpected oversized files.
4. Inspect the model in a viewer and check scale, orientation, textures, materials and missing references.
5. Validate polygon count and texture memory for target device tiers.
6. Normalize naming and coordinate conventions.
7. Add a license/attribution record.
8. Create optimized variants only from assets that permit modification.
9. Test loading in a scene before adding it to the official catalog.
10. Record the final in-game use and attribution in the project.

## Vehicle-specific validation

For a driveable car, require:
- body, glass, wheel and light nodes or a documented equivalent;
- four wheel pivots and correct orientation;
- realistic dimensions in meters;
- tire radius and wheelbase;
- paint/glass/light material identifiers;
- collision representation;
- physics profile;
- player garage catalog entry;
- low-memory variant or measured budget;
- save compatibility.

Traffic-only vehicles must be explicitly marked as traffic-only until all player-vehicle requirements are met.

## Map-specific validation

For each map:
- coordinate reference and units;
- road graph and lane connectivity;
- legal spawn points;
- elevation and slope data;
- collision boundaries;
- bridges, tunnels, junctions and service areas;
- chunk/streaming boundaries;
- navigation graph;
- traffic spawn/despawn zones;
- reference screenshots and provenance.

## Licensing rules

Do not assume that a model visible in a public repository may be re-uploaded or redistributed. Keep CC-BY attribution when required. Some marketplace licenses permit use inside a game but prohibit distributing the raw model separately. Never remove upstream copyright or license notices.
