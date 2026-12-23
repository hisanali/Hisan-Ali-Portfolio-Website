# Empire Street world rebuild: checklist

Branch `claude/empire-street-world-rebuild`, cut from `main` at `e99412fe4` (build 159, `4c076133e`, included).
Nothing here is merged, published or connected to live rooms. The original world stays the default.

**Open it:** `npm run dev`, then `http://localhost:5183/?world=valley`. Its save key is `empire-valley-test`.
**Rules:** no merge, no publish, no live rooms or data; keep business ids, balance, upgrades, room codes and controls;
commit and push only this branch at each checkpoint; build and test, desktop and mobile, day and night, before moving on.

| Phase | State | Checkpoint |
|---|---|---|
| 1. Master plan, connected roads and paths, playable loop | done: playable and tested | `phase 1` commit |
| 2. Downtown blocks, plazas, old town lanes, one dressed block | not started | |
| 3. Every shop redesigned and placed | not started | |
| 4. Neighbourhoods and homes | not started | |
| 5. River, bridges, Central Park | not started | |
| 6. Beach, corniche, marina | not started | |
| 7. Mountains, falls, trails, summit view | not started | |
| 8. Airport, station, industry | not started | |
| 9. Traffic on real routes | not started | |
| 10. People with routines | not started | |
| 11. Skies, weather, light, sound, performance | not started | |
| 12. Map, guidance, HUD, cameras | not started | |
| 13. Save and room migration, multiplayer, regression | not started | |

See `AUDIT.md` for every hard-coded position found in the original world, and what each needs before it can move.

## Phase 1

Playable: spawn by the park, walk, cycle, drive, take the map, pick a place, follow the arrows, resume on reload.
Checked with real keys at the early checkpoint: get in, drive, brake, get out, walk, cycle, map, guidance, resume.
The original world still opens and its save is untouched. The production build contains no valley code.

- [x] Terrain intrusion on the full road width: 178,773 samples, none above the surface, closest 0.9 cm below it
- [x] Automated acceptance test (`npm run test:valley`): lane widths, slopes, junction turns, heights, endpoints, approaches
- [x] Walk, cycle and drive every street both ways without a jump: 44 streets driven (10.8 km), 62 cycled (14.7 km), 63 walked (15.8 km)
- [x] Traffic soak: 45 vehicles for 12 minutes, moving 96% of the time, no overlaps, no wait over 45 s
- [x] Night at 18 places, rain, mist and sunset at 6, phone portrait and landscape at 6
- [x] Overhead plan and street previews in `phase1/`

Fixed while testing: land showing on the hairpins; cars pinned on kerbs at 15 places; two alleys that crossed a carriageway;
street signs standing across a pavement; the paving at the airport junction; a long turn that ran over the corner.

**Preview:** [overhead plan](phase1/1-overhead-plan.jpg), [Downtown](phase1/2-downtown-day.jpg),
[Old Town at night](phase1/3-old-town-night.jpg), [Corniche at sunset](phase1/4-corniche-sunset.jpg),
[the hairpins](phase1/5-hairpins-driving.jpg), [Market Bridge](phase1/6-market-bridge-driving.jpg),
[directions on a phone](phase1/7-phone-guidance.jpg).

**Known limits, and where they are dealt with**
- No businesses yet; the shopfronts are scenery (Phase 3). Few people about (Phase 10).
- Some plain side walls and bare verges between buildings (Phase 2).
- From the summit you see the valley, with no simplified far city yet (Phase 7). The verge steps down 5 m beside Falls Bridge (Phase 7).
- Traffic gives way and queues but doesn't overtake or park (Phase 9).
- Frame rate has only been measured with software rendering here; it needs a real phone and Mac. Up to 190 draw calls and 590k triangles in the busiest view (Phase 11).
- Single player only; online rooms still use the original world (Phase 13).

**Flags:** `fresh` (ignore the test save), `day`, `sunset`, `night`, `weather=rain|mist|cloudy|drizzle`,
`view=over|behind`, `at=<place>` (`oldtown`, `summit`, `falls`, `promenade`, `lantern`, `village`, `terminal`, or `x,z`), `quiet` (no traffic).
**Keys:** WASD or drag, Shift sprint, F car, B bicycle, R reverse, Space brake, M map, C camera.
