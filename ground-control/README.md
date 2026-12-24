# Ground Control · Phase 03, art pass 5

Gate A01 at the fictional Al Noor International Airport, with Mission 01 playable and the first art
and light pass in place. Development build: `noindex`, unlinked, and not released. The working rules
and scoring are invented for the game and are not real airport procedure.

Scanned surfaces are in: the apron concrete, the road asphalt and the terminal walls use CC0 scans
from Poly Haven, logged in `assets/ASSETS.md`. They stream in after the player has control and are
laid out by world position at their true size. The low tier loads colour only, at half size.

Light and sky are photographed: each time of day uses a CC0 sky from Poly Haven, shown as the sky,
used to light the scene and fill reflections, with the sun light placed where the photograph's sun
is. A streamed finishing chunk adds a little glow, a film grade with vignette and grain, and on the
high tier soft contact shading. Tablets now start on the medium tier (physically based materials,
shadows) and phones keep the low tier, which now has shadows too. The game opens at midday.

Real people are in: the player and the three stand crew are scanned bodies with motion-captured
idle, walk, run and sit clips, adapted from the MIT-licensed Microsoft Rocketbox library by way of
Lantern Quarter. They stream in last and take over from the code-built figures, which stay if a
file fails. Feet are paced by distance covered, the seated driver's hands are placed on the
steering wheel by a two-bone reach, and the Noor uniform (navy trousers, orange vest with silver
bands) is painted in the shader, so the vest appears when the kit is taken. The crew is all male
for now: the one female body tried wore a skirt and heels, which is wrong for a ramp.

The aircraft, vehicles and buildings are still built in code, with no model files, but the tractor,
carts and aircraft have had a detail pass: moulded tractor panels, windscreen, mirrors, lamps,
wheel-arch flares, a proper seat and dashboard; tubular cart frames with rounded roofs and soft-edged
bags; rimmed wheels with bolts; and on the Aster 360, fan blades, gear struts and doors, flap-track
fairings, a wing-to-body fairing, aerials and pitot probes. It covers the Aster
360 (lofted fuselage, wings, engines, gear, glazing, livery and titles), tractor T-07, the baggage
carts, the ramp-agent uniform, the lounge facade, physically based materials with shader-made wear,
a sky with sun and stars, reflections from that sky, and four times of day: 06:10 dawn, 12:30
midday, 17:20 golden hour (the default) and 21:40 night with apron floodlights. It is a clear step
up from grey boxes and it is not yet photorealistic: the aircraft and vehicles are still simple
code-built shapes. A search of CC0 libraries on 24 December 2026 found no usable airliner or ramp
vehicle, so those need either more work in code or supplied models.

Mission 01, eight steps: take your kit in the crew room, cross to the bays, walk round tractor T-07
(four checks, unplug the charger), reverse on to the drawbar at the baggage dock and drop the pin,
tow three carts along the service road (25 km/h), up the equipment lane (5 km/h), round behind the
tail, and stop on the yellow line in the cart box (stop line ±0.30 m, side ±0.25 m, angle 4°).
Crossing the red wing line ends the attempt. Par is 4 min 30 s. The run is scored out of 100.

Motion in this pass: the player's ramp agent walks and runs on a cycle driven by distance covered
(measured foot drift 3 cm walking, 5 cm running), moves on to and off the tractor seat as a blend,
sits with hands on the wheel, leans in turns and braces under braking. Wheels roll and steer, the
tractor and each cart rock on their springs with the carts answering in turn, the beacon flashes,
bags ride the belt loader and the stand crew shift their weight.

Animation checks from the plan, as they stand:

| Check | State |
| --- | --- |
| Feet stay planted | Measured for straight walking and running. Turning on the spot is not animated. |
| Hands meet the wheel | Yes, within 12 cm. Door bar, hitch pin and charger plug: no reach animation yet. |
| Getting on and off without a pop | Blended over about half a second. It passes through the frame. |
| Driver leans and braces | Yes. |
| Carts follow with visible hitch play | Yes, as body rock. No sideways play in the coupling. |
| Curtains sway, bags settle | Not done. |
| Bridge, belt, lift and doors move | Belt only. The rest belongs with the Phase 04 turnaround. |
| Marshaller signals | Not done. |
| Lounge passengers | Not done. There are no passengers yet. |
| Holds at 30 frames per second | The walk tests the same at 30 and 60. Not judged by eye on a device. |

Not done: the side-by-side review against the design sheets (yours to make), Arabic lettering
(waits for a reviewer), sound, and the play-test with ten first-time players from Phase 02.


Art pass 6 dresses the first minute: the crew room has a ceiling grid, light panels, windows to the yard, a kit wall, lockers, a kitchen corner and seating; the terminal wall has panel joints, lamps, signs, dock shutters and bay numbers; the tractor bays have charging posts. The follow and chase cameras no longer sit inside the dock canopy, a ceiling or a parked vehicle.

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
airlock, `?time=dawn|day|gold|night` sets the time of day, `?post=0` turns the finishing passes off (the play test uses it, because the software renderer it runs on is too slow with them), `?debug=1` opens the debug panel, `?step=1..8` starts the mission at that step for testing.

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
- `assets/people/` holds the bodies and motion; `tools/people.py` copies and trims them from Lantern Quarter.
- `assets/sky/` holds the packed skies; `tools/skies.py` rebuilds them from the 4k HDR files.
- `assets/textures/` holds the packed scans; `tools/textures.py` rebuilds them from the source files.
- `dist/` is the built output that `index.html` loads. Rebuild after any change to `src/` or the plan.

## Checks

```bash
node --test ground-control/tests/physics.test.mjs ground-control/tests/mission.test.mjs ground-control/tests/animation.test.mjs
```

`tests/mission.test.mjs` includes a scripted crew member (`tests/autopilot.mjs`) who plays the whole
mission against the real colliders and rules.

```bash
node ground-control/tests/play.cjs
```

The play test needs Playwright with Chromium. It writes `measurements/phase-03.json`. Its transfer
sizes and behaviour checks are valid anywhere; its frame rate comes from a software renderer and is
not a device measurement. Read real frame rate from the debug panel on the device itself.
