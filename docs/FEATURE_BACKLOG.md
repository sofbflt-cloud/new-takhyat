# Feature backlog

This file tracks the 27 feature groups selected for Tekhyat and the ten suggested vehicle types. Status values are deliberately conservative: **planned** does not mean implemented.

Priority:
- **P0**: foundation / blocks other work.
- **P1**: core gameplay expansion.
- **P2**: progression and secondary systems.
- **P3**: polish / services that depend on a stable base.

## Selected game features

| # | Feature | Priority | Dependencies | Acceptance test |
|---:|---|---|---|---|
| 1 | Constantine 3D map | P0 | map schema, route graph | spawn, drive, save and reload without broken geometry |
| 2 | Béjaïa and Jijel maps | P0 | map schema, streaming | both areas load and link to route network |
| 3 | Tizi Ouzou mountain roads | P0 | terrain and road surface | slope, turns and barriers behave correctly |
| 4 | Desert routes | P0 | terrain, streaming, heat/performance | long-distance route streams without memory growth |
| 5 | Inter-wilaya travel | P0 | route graph, map streaming, GPS | valid route transitions and persistent destination |
| 6 | Pedestrians and road crossings | P1 | navigation, collision, traffic | pedestrians use safe crossing logic and do not spawn in vehicles |
| 7 | Emergency vehicles | P1 | traffic AI, sirens/audio | traffic yields and emergency vehicle reaches destination |
| 8 | Improved traffic AI | P0 | traffic manager, route graph | lane/path choices remain stable under congestion |
| 9 | Dynamic roadworks and detours | P1 | route graph, traffic AI | blocked road produces a valid detour |
| 10 | Random traffic incidents | P1 | traffic event manager | incidents are bounded, resolved and do not trap the player |
| 11 | Engine temperature and cooling | P1 | vehicle simulation, save schema | heat rises under load and cooling responds to state |
| 12 | Tire wear and punctures | P1 | vehicle simulation, road surface | grip changes predictably and repair restores condition |
| 13 | More realistic brakes | P1 | physics step, vehicle specs | braking distance changes consistently with speed/load |
| 14 | Suspension and payload | P1 | mass/center of gravity, physics | load affects handling and suspension response |
| 15 | Different road grip | P0 | road material metadata | asphalt, gravel, dirt and wet road produce distinct grip |
| 16 | Rim and tire customization | P1 | vehicle nodes, garage/save | selected parts persist and render on all supported cars |
| 17 | Body kits | P2 | compatible model attachment points | compatible kits attach without clipping or physics corruption |
| 18 | Ride-height adjustment | P2 | suspension geometry, collision | visual and physical ride height remain coherent |
| 19 | Engine performance upgrades | P1 | vehicle specs, economy/save | upgrades affect torque/power and are persisted |
| 20 | Repair workshops | P1 | vehicle condition, economy | repair/service transactions are atomic and restore condition |
| 21 | Used-car marketplace | P2 | garage ownership, economy | listing/purchase changes ownership exactly once |
| 22 | Vehicle rental and test drives | P2 | garage, timer, economy | rental expires correctly and ownership is unaffected |
| 23 | Weekly challenges/contracts | P2 | progression, event system, time source | rewards issue once per valid completion period |
| 24 | Advanced GPS and navigation | P1 | route graph, maps | route recalculates after detour and follows actual road connectivity |
| 25 | Customizable mobile controls | P0 for Android | touch input abstraction, settings | layout can be moved/resized and persists after restart |
| 26 | Cloud save | P3 | stable local save schema, identity/conflict policy | conflict resolution never silently loses newer progress |
| 27 | Performance profiles | P0 for Android QA | renderer profiling, device tiers | presets map to tested quality budgets; do not duplicate existing presets |

## Vehicle suggestions: check existing assets before adding

| # | Suggested vehicle | Baseline observation | Work needed |
|---:|---|---|---|
| 1 | Renault Clio 4 | Already present as a player-car model | verify current garage entry and mobile LOD |
| 2 | Peugeot 208 | Already present as Peugeot 208 GT-Line | verify player availability and performance |
| 3 | Volkswagen Golf 7 | Already present | verify player availability and variants |
| 4 | SEAT Ibiza FR | Already present | verify player availability and asset license |
| 5 | Dacia Logan | Renault Symbol (Logan-related) exists; not identical | add true Logan only if rights-cleared model is supplied |
| 6 | Peugeot 301 | Not seen in inspected player-car catalog | acquire a licensed model, integrate and tune |
| 7 | Dacia Duster | Not seen in inspected player-car catalog | acquire a licensed model, integrate and tune |
| 8 | Toyota Hilux | Traffic model exists | promote/rebuild as a driveable garage vehicle if compatible |
| 9 | Renault Kangoo | Generic compact van traffic model exists | decide whether to use generic van or add accurate licensed Kangoo |
| 10 | Mercedes-Benz 190E | Not seen in inspected catalog | acquire a licensed classic-car model |

Do not count an item as added merely because a GLB file exists. A driveable vehicle must have a valid manifest entry, dimensions, wheel pivots, materials, physics values, optimized/low-detail variant as needed, garage integration, save compatibility and license metadata.

## Initial implementation order

1. P0 Android foundation and source/build recovery.
2. Map schema, route graph and Constantine.
3. Road-surface grip and vehicle physics groundwork.
4. Traffic AI improvements.
5. Béjaïa/Jijel, Tizi Ouzou and desert routes.
6. Tires, brakes, suspension, engine cooling.
7. Driveable vehicle catalog and upgrades.
8. Emergency traffic, pedestrians, incidents and roadworks.
9. Workshops, market, rentals and contracts.
10. GPS, cloud save and final mobile controls/performance polish.

The exact order may change after profiling reveals hard dependencies, but a feature must not bypass its prerequisites.


## Implemented in the Android foundation

| Feature | Implementation | Validation |
|---|---|---|
| #25 Customizable mobile controls | Added `mobile/extensions/mobile-runtime.js`, CSS and a settings model. Supports wheel/button position drag, scale, opacity and local persistence without editing the upstream bundle. | Asset audit, seven settings tests, Capacitor sync and APK build passed; physical-device interaction/restart tests remain pending. |

All other feature rows remain planned until their code and acceptance tests are implemented. Existing vehicle assets are not counted as new driveable cars without player-garage integration.
