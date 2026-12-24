# Ground Control · Phase 01 grey-box

A scale-true block model of Gate A01 at the fictional Al Noor International Airport. It proves the
play space, the loading path and the budgets before any art is made. Development build: `noindex`,
unlinked, and not released.

What is in: the crew room, crew door and crossing, service road, equipment bays, baggage dock with
three carts, Stand A01 with its markings, the Aster 360, boarding bridge, belt loader, catering truck,
masts and the lounge shell. Walking, driving tractor T-07, four camera views, touch controls, three
quality tiers with adaptive resolution, a split loader and a debug panel.

What is not in yet (Phase 02 onward): coupling and towing the carts, the parking score, the task
tablet, sound, people, final art.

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
airlock, `?debug=0` starts with the panel closed.

| Action | Keyboard | Touch |
| --- | --- | --- |
| Move, steer | W A S D or arrows | Left stick |
| Look | Mouse (click the view first) | Drag on the right |
| Run | Shift | Push the stick fully |
| Use: take the seat, step off | E | Use |
| Change camera | C | Cam |
| Brake | Space | Brake |
| Debug panel | ` or F3 | Debug |

## How it is put together

- `data/a01.json` is generated from `docs/ground-control/phase-00/src/data.mjs`. The grey-box and the
  Phase 00 drawings therefore share one set of coordinates: 1 unit = 1 m, +X east, +Z south, +Y up.
- `src/world.js` is the critical chunk. `src/stream-stand.js` and `src/stream-far.js` load after the
  player has control; the crew door stays shut until the stand has arrived.
- `src/physics.js` is the tractor handling and collision, with no rendering in it. It runs at a fixed
  120 steps per second, so behaviour does not change with frame rate.
- `src/batch.js` writes each chunk into one mesh, so a chunk costs one draw call.
- `dist/` is the built output that `index.html` loads. Rebuild after any change to `src/` or the plan.

## Checks

```bash
node --test ground-control/tests/physics.test.mjs
```

```bash
node ground-control/tests/play.cjs
```

The play test needs Playwright with Chromium. It writes `measurements/phase-01.json`. Its transfer
sizes and behaviour checks are valid anywhere; its frame rate comes from a software renderer and is
not a device measurement. Read real frame rate from the debug panel on the device itself.
