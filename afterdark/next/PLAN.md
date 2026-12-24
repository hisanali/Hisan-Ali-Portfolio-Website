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

The brief was a 500 m waterfront. Before the freeze it had grown by: Old Town, The Villas, Shati Beach, the Industrial Port, The Marina, Downtown, the Airport, Mountain Road with its lookout, and Sultan Road joining them. In total 25 junctions, 35 roads and 442 plots outside the original street. All of it is kept.

## Coverage checklist

**Works** means driven and walked by a test. **Looks** is judged from pictures at walking and driving distance: *done*, *part* or *to do*.

| Area | Works | Looks | What is still wrong |
|---|---|---|---|
| Harbour road, kerbs, parking bays | yes | done | none noted |
| Promenade, sea wall, rail | yes | done | oil-like stains near the trees are a little dark |
| Harbour beach | yes | done | none noted |
| Terrace, steps, ramp, kiosk | yes | done | terrace walls are plain stone up close |
| Street fronts | yes | done | rooms behind upper windows are a painted illusion |
| Flat (interior and front door) | yes | done | large bare wall and floor in the living room |
| Café | yes | part | one chair leg clips; underside of the umbrellas is flat brown |
| Market | yes | done | none noted |
| Fuel station and shop | yes | done | none noted |
| Mosque, hotel, town gate | yes, outside only | done | shells, no interiors |
| Hero | yes | part | shoulder fold in the robe |
| Pedestrians | yes | part | few faces and outfits, so the same person can appear twice in view |
| SUV and cockpit | yes | part | rebuilt from the full model: shaded seams and cabin, street reflected in the paint, red lamps, own badges and Omani plates. Still wrong: door and cabin mirrors do not reflect, low sun washes the lit side towards grey, cabin is very dark at night, wheel caps have no badge |
| Opening | yes | part | whole car and player in frame from the first picture, no blank flashes or zoom drift. Still wrong: slower to the first moving frame than before, see README |
| Traffic vehicles | yes | part | simple bodies, no driver to see |
| Traffic signals | yes | part | plain heads, checked at the kerb by day only |
| Old Town | yes | done | heaviest area to draw; shells, no interiors |
| The Villas | yes | done | gardens behind the walls are flat green lawn with little in them, seen only from above |
| Shati Beach | yes | done | sand is even away from the shades |
| Industrial Port | yes | done | one long shed side by the pavement is plain sheet steel |
| The Marina | yes | done | none noted |
| Downtown | yes | done | tower lobbies are a painted illusion, and every one shows the same hall as the airport |
| Airport | yes | part | terminal front rebuilt; the hall behind the glass is a painted illusion; runway edge is jagged seen from high up |
| Mountain Road and lookout | yes | part | rock is blotchy close to |
| Sultan Road | yes | part | open ground beside it is sparse |

"Done" means it holds up in still pictures by day and by night at walking and driving distance on the software renderer. It has not been judged on a real screen by the owner.

## Actual drives (24 December 2026)

- Every road both ways: 35 roads, 20.9 km, 99.9% of 1,422 lane marks reached, no knocks. All of Sultan Road was covered.
- One continuous route through every district: 7.5 km, 10.7 minutes, no knocks.
- Lookout: top at 60.0 m, steepest body pitch 8.1°, no frame off the ground. The road stays within a 12.5% grade.
- These limits had been loosened at one point to let the tests pass. They are strict again, and the road itself was fixed.

## Other outstanding issues

- No frame rate or loading time has been measured on a real phone or a real graphics card. All figures so far come from software drawing.
- Loading against Lantern Quarter, software drawing, three runs: control after 4.1 to 5.4 s against 22 to 25 s, 778 KB against 9,618 KB. This is slower than the 2.2 to 2.4 s and 615 KB before the car was rebuilt, and the first moving picture comes later still (about 8.5 s against 5.4 s), so the start is the next thing to bring down.
- The detail added since the freeze costs drawing time. Typical views are 180,000 to 540,000 triangles on the high setting; Old Town reaches about 780,000.
- Shop windows are painted illusions: they show what the sign sells (food, cloth, jars, groceries, books, a lit case), with nobody inside. Fish Market shares the grill's food counter.
- Only four interiors exist. Every other building is a shell.

## Commit

The freeze is commit `529cfb23`. `git log -- afterdark/next` gives the latest.

## Order of work

1. Original waterfront and the flat, car, café route. First pass finished.
2. People, clothing, vehicles, cockpit and traffic, wherever they appear on that route. In progress.
3. The other areas, one at a time: Old Town, Marina, Shati Beach, Villas, Downtown, Port, Airport, Mountain Road, Sultan Road. First pass finished; the "part" rows above come next.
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
