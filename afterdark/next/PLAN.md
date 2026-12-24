# Afterdark master plan

Saved 24 December 2026. This file replaces the phase list. It is the first Afterdark master plan in the repository: an earlier one was looked for and not found (`docs/redesign/plan.md` is about the website and only mentions Afterdark).

## The rule now

**The map is frozen.** Nothing is added to the footprint: no road, plot, room, district or metre of ground. Work goes into making what exists look and behave like a finished place.

- Limit of the walkable and drivable world: **x −908 to 960, z −61.5 to 880** (metres; x runs east, z runs inland from the sea).
- `tests/freeze.test.mjs` compares the whole footprint with `tests/freeze.json` and names anything added, moved or removed. It also walks 720 lines to the edge. The snapshot can only be rewritten by setting `FREEZE_APPROVED` to the reason, and that needs the owner's approval first.
- No Magnific, directly or indirectly. No merge. No production deployment. No paid services.

![Labelled map](docs/map.png)

`docs/map.svg` is the same map, sharp at any size. `node --experimental-default-type=module tools/map.mjs` draws it from the game's own numbers. Everything dashed purple is an idea, not a thing in the game.

## Which game is which

| | Where | State |
|---|---|---|
| Public Afterdark | `/afterdark/` | Live, a separate driving game. Not touched. |
| This rebuild | `/afterdark/next/` | Private branch only. Not linked from the site. |

## What had already been expanded before the freeze

The brief was a 500 m waterfront. Before the freeze it had grown by: Old Town, The Villas, Shati Beach, the Industrial Port, The Marina, Downtown, the Airport, Mountain Road with its lookout, and Sultan Road joining them. In total 25 junctions, 35 roads and 442 plots outside the original street. All of it is kept. None of it is finished to the standard asked for.

## Coverage checklist

**Works** means driven and walked by a test. **Looks** is judged from pictures at walking and driving distance: *done*, *part* or *to do*.

| Area | Works | Looks | What is still wrong |
|---|---|---|---|
| Harbour road, kerbs, parking bays | yes | to do | even tarmac, no gutters, drains, covers or repairs |
| Promenade, sea wall, rail | yes | to do | plain wall and rail feet, blurred water beside it |
| Harbour beach | yes | to do | flat sand, no wet edge |
| Terrace, steps, ramp, kiosk | yes | to do | plain blocks |
| Street fronts | yes | to do | flat dark windows, blank panels between shops |
| Flat (interior and front door) | yes | to do | plain door and hardware, slat curtains, brown ceiling |
| Café | yes | to do | sterile walls, chair legs clip a little |
| Mart | yes | to do | back of the cooler shows in the window |
| Fuel station and shop | yes | to do | blank price sign, plain forecourt |
| Mosque, hotel, town gate | yes, outside only | to do | flat windows, plain walls |
| Hero | yes | part | shoulder fold in the robe |
| Pedestrians | yes | part | clothes and feet not yet checked in every district |
| SUV and cockpit | yes | part | wheel facets, plain switches |
| Traffic vehicles | yes | part | mirror-like paint, plain white bus, faceted wheels |
| Traffic signals | yes | part | heads not checked close up |
| Old Town | yes | to do | shells only, no interiors |
| The Villas | yes | to do | shells only |
| Shati Beach | yes | to do | plain sand, few objects |
| Industrial Port | yes | to do | plain sheds, tanks and containers |
| The Marina | yes | to do | simple boats and flats |
| Downtown | yes | to do | plain blue panels, coarse night windows |
| Airport | yes | to do | simple terminal and aircraft |
| Mountain Road and lookout | yes | to do | plain rock, bare roadside |
| Sultan Road | yes | to do | plain verge and barrier |

## Actual drives (24 December 2026)

- Every road both ways: 35 roads, 20.9 km, 99.9% of 1,422 lane marks reached, no knocks. All of Sultan Road was covered.
- One continuous route through every district: 7.5 km, 10.7 minutes, no knocks.
- Lookout: top at 60.0 m, steepest body pitch 8.1°, no frame off the ground. The road stays within a 12.5% grade.
- These limits had been loosened at one point to let the tests pass. They are strict again, and the road itself was fixed.

## Other outstanding issues

- No frame rate or loading time has been measured on a real phone or a real graphics card. All figures so far come from software drawing.
- Only four interiors exist. Every other building is a shell.

## Commit

The freeze is commit `529cfb23`. `git log -- afterdark/next` gives the latest.

## Order of work

1. Original waterfront and the flat, car, café route.
2. People, clothing, vehicles, cockpit and traffic, wherever they appear on that route.
3. The other areas, one at a time: Old Town, Marina, Shati Beach, Villas, Downtown, Port, Airport, Mountain Road, Sultan Road.
4. Only after approval: anything in the next two sections.

## Deferred

Phone, directions, money and jobs. Missions, properties, customisation, more vehicles. Private two-player. None of these is started, except the small set of things already in the save (money, food, fuel, clothes, time, weather, place).

## Future extensions: ideas only

| | Idea | Would join at |
|---|---|---|
| P1 | West coast | C1, H2 |
| P2 | East bay | C7, H7 |
| P3 | Wadi and date farms | H3, south |
| P4 | Desert edge | airport side, no junction yet |
| P5 | Mountain village | beyond the lookout |
| P6 | Island by dhow | marina piers |

Nothing has been built for any of them.
