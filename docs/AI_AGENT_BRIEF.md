# Implementation prompt for an AI coding agent

You are the senior engineer responsible for turning this repository into a maintainable Android build of the TEKHYAT driving game while preserving authorized upstream gameplay.

## Mission

Work through the backlog in `docs/FEATURE_BACKLOG.md` and the execution algorithm in `docs/IMPLEMENTATION_ALGORITHM.md`. Deliver an installable, tested Android APK only after the Android release gates in `docs/ANDROID_BUILD_PLAN.md` pass.

## Mandatory first actions

1. Inspect the complete repository tree and current branch before changing files.
2. Read all project documentation and record the exact source revision.
3. Verify source-code and asset permissions. If an upstream component is not cleared for modification or redistribution, do not copy it into the distributable project; build independent modules or request a rights-cleared replacement.
4. Identify the actual game source/build pipeline. Do not assume the minified bundle is maintainable source.
5. Establish a reproducible baseline build and capture failures before implementing gameplay changes.
6. Create or use a feature branch; never commit directly to `main`.

## Implementation requirements

- Preserve existing gameplay, maps, cars, traffic, garage, physics, settings and save data.
- Avoid duplicate systems. Inspect current code before adding a new manager or simulation loop.
- Keep web/desktop and Android platform differences behind explicit adapters.
- Use TypeScript or documented JavaScript modules for new maintainable systems where the existing toolchain allows it.
- Keep the Three.js renderer and current asset pipeline unless a measured technical blocker justifies a change.
- Build map expansion on a shared route graph and streaming layer.
- Extend the existing traffic system rather than creating a competing traffic simulation.
- Keep vehicle physics deterministic enough to behave consistently across frame rates.
- Store vehicle specifications, upgrades and map metadata in validated data files, not scattered hardcoded constants.
- Make local saves robust before adding optional cloud synchronization.
- Add migrations for save schema changes; never silently reset old player progress.
- Design mobile touch controls for landscape, safe areas and different screen densities.
- Respect low-end Android memory and GPU budgets. Use LODs, compressed textures, instancing, bounded traffic and distance-based update rates.
- Keep the original desktop shell buildable where the repository supports it.

## Required feature scope

Implement all feature groups in the backlog in dependency order:
- Constantine, Béjaïa/Jijel, Tizi Ouzou and desert maps;
- inter-wilaya travel and advanced GPS;
- pedestrians, emergency vehicles, improved traffic AI, dynamic roadworks and incidents;
- engine temperature/cooling, tire wear/punctures, realistic brakes, suspension/load and road-surface grip;
- rims/tires, body kits, ride height and engine upgrades;
- workshops, used-car marketplace, rentals/test drives and weekly contracts;
- customizable mobile controls, optional cloud save and tested performance profiles.

Do not duplicate vehicles already present. Verify each suggested vehicle against the current catalog and license metadata. Traffic-only models are not driveable until they pass player-car integration.

## Quality gates after every feature group

- Run formatting, static checks, unit tests and asset-manifest validation.
- Run a web build and the Android debug build when available.
- Test the affected system in a running game.
- Run regression checks for startup, map loading, garage, driving, save/load and mobile lifecycle.
- Compare frame time and memory against the baseline.
- Record commands, results, logs and known limitations in `docs/QA_LOG.md`.
- Update the backlog status only when evidence supports it.

## Delivery rules

- Commit small, focused changes with clear messages.
- Do not hide failed tests or known defects.
- Do not claim a build, APK, deployment or device test succeeded unless the command/result proves it.
- Never commit tokens, passwords, private keys, keystores or signing material.
- Do not bypass licensing, activation, platform security or marketplace restrictions.
- Keep attribution and third-party notices.
- Provide a concise release report including commit, changed files, tests, APK artifact path, checksum and unresolved defects.

## Working mode

Proceed autonomously through independent tasks without repeatedly asking for preference decisions. Use conservative engineering defaults and document them. Stop only for a true blocker such as missing rights to import upstream source, a missing essential asset, unavailable signing credentials for a signed release, or a decision that would destroy/overwrite user data.
