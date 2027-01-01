# Repository engineering instructions

Read these files before implementation:
- `docs/BASELINE_AUDIT.md`
- `docs/IMPLEMENTATION_ALGORITHM.md`
- `docs/FEATURE_BACKLOG.md`
- `docs/ANDROID_BUILD_PLAN.md`
- `docs/ASSET_INTAKE.md`
- `docs/AI_AGENT_BRIEF.md`

Rules:
1. Do not commit directly to `main`.
2. Do not import or redistribute upstream game code/assets until the corresponding rights are verified and documented.
3. Preserve attribution, license notices and original source revision details.
4. Do not hand-edit generated/minified bundles unless a documented source/build recovery attempt proves there is no maintainable alternative.
5. Maintain desktop/web behavior while building Android as a separate target.
6. Use small feature branches and focused commits.
7. Run checks and record exact commands/results in `docs/QA_LOG.md`.
8. Never claim an APK, test, deployment or runtime validation exists without evidence.
9. Never commit credentials, signing keys, tokens or keystores.
10. Keep save data backward-compatible; add explicit migrations for schema changes.
