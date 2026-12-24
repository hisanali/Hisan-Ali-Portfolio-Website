# Ground Control · Phase 03, art pass 1

Gate A01 at the fictional Al Noor International Airport, with Mission 01 playable and the first art
and light pass in place. Development build: `noindex`, unlinked, and not released. The working rules
and scoring are invented for the game and are not real airport procedure.

Art pass 1 is built entirely in code: there are no model or texture files yet. It covers the Aster
360 (lofted fuselage, wings, engines, gear, glazing, livery and titles), tractor T-07, the baggage
carts, the ramp-agent uniform, the lounge facade, physically based materials with shader-made wear,
a sky with sun and stars, reflections from that sky, and four times of day: 06:10 dawn, 12:30
midday, 17:20 golden hour (the default) and 21:40 night with apron floodlights. It is a clear step
up from grey boxes and it is not yet photorealistic: scanned surfaces, hand-built models and
animated people are the next pass, and they need the art pipeline decision (open decision 1).

Mission 01, eight steps: take your kit in the crew room, cross to the bays, walk round tractor T-07
(four checks, unplug the charger), reverse on to the drawbar at the baggage dock and drop the pin,
tow three carts along the service road (25 km/h), up the equipment lane (5 km/h), round behind the
tail, and stop on the yellow line in the cart box (stop line ±0.30 m, side ±0.25 m, angle 4°).
Crossing the red wing line ends the attempt. Par is 4 min 30 s. The run is scored out of 100.

Not done: the side-by-side review against the design sheets (yours to make), animation checks
(nothing is animated yet), Arabic lettering (waits for a reviewer), sound, and the play-test with
ten first-time players from Phase 02.

## Run

```bash
npm install
```

```bash
node ground-control/tools/build.mjs
```

```bash
node ground-control/tools/serve.mjs
```

Then open http://127.0.0.1:4319/. Useful switches: `?q=low|medium|high` fixes the quality tier,
`?stream=3000` holds the stand back for three seconds to show the crew room acting as the loading
airlock, `?time=dawn|day|gold|night` sets the time of day, `?debug=1` opens the debug panel, `?step=1..8` starts the mission at that step for testing.

| Action | Keyboard | Touch |
| --- | --- | --- |
| Move, steer | W A S D or arrows | Left stick |
| Look | Mouse (click the view first) | Drag on the right |
| Run | Shift | Push the stick fully |
| Use: checks, seat, hitch pin, park | E | Use |
| Task tablet | T or Tab | Tablet |
| Time of day | L | Light |
| Change camera | C | Cam |
| Brake | Space | Brake |
| Debug panel | ` or F3 | Debug |

## How it is put together

- `data/a01.json` is generated from `docs/ground-control/phase-00/src/data.mjs`. The grey-box and the
  Phase 00 drawings therefore share one set of coordinates: 1 unit = 1 m, +X east, +Z south, +Y up.
- `src/world.js` is the critical chunk. `src/stream-stand.js` and `src/stream-far.js` load after the
  player has control; the crew door stays shut until the stand has arrived.
- `src/physics.js` is the tractor and cart-train handling and collision, and `src/mission.js` is the
  rules and scoring. Neither has any rendering in it, so both run in the tests as well as the game.
  The physics runs at a fixed
  120 steps per second, so behaviour does not change with frame rate.
- `src/batch.js` writes geometry into one mesh per material, so a chunk costs at most six draw calls.
- `src/materials.js` holds the six materials and the lettering, `src/sky.js` the sky and the times of
  day, `src/aster.js` the aircraft and `src/art.js` the vehicles and people. The low tier swaps the
  physically based materials for simple diffuse ones with no reflections.
- `dist/` is the built output that `index.html` loads. Rebuild after any change to `src/` or the plan.

## Checks

```bash
node --test ground-control/tests/physics.test.mjs ground-control/tests/mission.test.mjs
```

`tests/mission.test.mjs` includes a scripted crew member (`tests/autopilot.mjs`) who plays the whole
mission against the real colliders and rules.

```bash
node ground-control/tests/play.cjs
```

The play test needs Playwright with Chromium. It writes `measurements/phase-03.json`. Its transfer
sizes and behaviour checks are valid anywhere; its frame rate comes from a software renderer and is
not a device measurement. Read real frame rate from the debug panel on the device itself.
