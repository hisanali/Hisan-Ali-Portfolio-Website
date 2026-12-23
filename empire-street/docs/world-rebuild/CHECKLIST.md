# Empire Street world rebuild: checklist

Branch `claude/empire-street-world-rebuild`, cut from `main` at `e99412fe4` (build 159, `4c076133e`, included).
Nothing here is merged, published or connected to live rooms. The original world stays the default.

**Open it:** `npm run dev`, then `http://localhost:5183/?world=valley`. Its save key is `empire-valley-test`.
**Rules:** no merge, no publish, no live rooms or data; keep business ids, balance, upgrades, room codes and controls;
commit and push only this branch at each checkpoint; build and test, desktop and mobile, day and night, before moving on.

| Phase | State | Checkpoint |
|---|---|---|
| 1. Master plan, connected roads and paths, playable loop | playable; acceptance tests and clearance fixes in progress | early checkpoint |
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

- [ ] Terrain intrusion on the full road width (4 of 98,793 samples, worst 0.17 m on the east hairpins)
- [ ] Automated acceptance test: lanes, junction turns, heights, endpoints, two approaches to each district
- [ ] Walk, cycle and drive the loop both ways without a jump in position
- [ ] Traffic soak: no overlaps, no stuck queues
- [ ] Night, rain and phone review of every district
- [ ] Overhead plan and street previews in the docs

**Flags:** `fresh` (ignore the test save), `day`, `sunset`, `night`, `weather=rain|mist|cloudy|drizzle`,
`view=over|behind`, `at=<place>` (`oldtown`, `summit`, `falls`, `promenade`, `lantern`, `village`, `terminal`, or `x,z`), `quiet` (no traffic).
**Keys:** WASD or drag, Shift sprint, F car, B bicycle, R reverse, Space brake, M map, C camera.
