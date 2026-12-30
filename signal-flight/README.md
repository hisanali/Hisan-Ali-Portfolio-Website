# Signal Flight: Neon Harbour

A precision air race: three laps through sixteen gates over a harbour city at blue hour. This is the Phase 03 build. It adds Classic and Expert modes, a far camera, look back, a cockpit frame, touch options and accessibility settings to the Phase 02 art: the Neon Harbour art (SF-01 Peregrine, glass towers, marina, bridge, spire, sea and gates at blue hour), scenery built in sectors, and the 20-second opening. Everything on screen is made in code; no models or textures are downloaded.

Static files only: no build step, and nothing is fetched from outside this folder. The page is marked `noindex` and nothing on the site links to it yet. The older Signal Flight in the games hub is untouched.

## Preview

ES modules need a web server. From the repository root:

```bash
python3 -m http.server 8917
```

Then open http://localhost:8917/signal-flight/. To try it on a phone on the same Wi-Fi, use the computer's address in place of `localhost`.

## Modes

| Mode | What you control | Rules |
|---|---|---|
| Classic | Height only: Space, W, a click or a tap lifts | Endless. The jet follows the course by itself and speeds up with every gate. Gravity starts with the first lift. Missing a gate or touching anything ends the run. Score is gates passed. |
| Arcade (default) | Climb, dive, turn, boost, brake | Stabilised: the jet levels itself and banks into turns. Three laps, three shields, gates 25% larger than listed. |
| Expert | Pitch, roll, yaw, throttle | Nothing levels the jet, the throttle stays where it is left, there is no guide line, gates are their listed size and there is one shield. |

## Controls

| | Keyboard | Touch |
|---|---|---|
| Classic lift | Space, W or up arrow | Tap anywhere |
| Arcade climb, dive, turn | W, S, A, D (or arrows) | Left stick |
| Arcade boost, brake | Hold Shift, hold Space | Boost, Brake buttons |
| Expert pitch, roll, yaw | W S, A D, Q E | Stick: roll and pitch |
| Expert throttle up, down | Shift, Space | Boost, Brake buttons |
| Camera: chase, close, far, cockpit | C | Cam button |
| Look back | Hold V | |
| Back to the last gate (+5 s) | R | |
| Pause, options | P or Esc | Pause button |
| Sound on or off | M | Pause menu |

## Options (pause menu)

Camera, picture quality, guide line, sound, the opening, which pitch key climbs, which side the touch stick is on, game speed (100, 85 or 70 percent; best scores are kept only at 100), high-contrast gates (yellow next gate, white others, thicker frame) and larger display text. With reduced motion set on the device, camera shake, the chase camera's roll and the opening are off.

`?q=low|medium|high` forces a picture quality. Automatic lowers resolution when frames run slow. `?mode=classic|arcade|expert` picks a mode, `?demo` starts with the demo pilot flying, and `?perf` shows measurements: frame rate, worst frame, draw calls, triangles, picture scale, time to first picture and to all sectors, and bytes transferred.

## The opening

The first Start race plays six shots in twenty seconds: in from the ocean, under the bridge, a climb over the marina, a bank between the towers, and the blue signal ahead. The last shot eases into the chase camera and control passes to the player with no cut, about 400 m before gate 06. Any key, a tap or Skip ends it early. It is off when the device asks for reduced motion, and can be turned off in the pause menu.

## Scoring (Arcade and Expert)

- Fly through the lit gate; the next one is shown paler. An arrow points to it when it is off screen.
- A gate scores 100 plus up to 100 for flying through its centre, times a multiplier that grows by one every four gates in a row (up to ×5).
- Flying past a gate outside its opening adds 3 seconds and resets the multiplier.
- Touching water, ground, a building, the bridge or the spire costs one of three shields and puts the jet back on course. Losing the third returns it to the last gate and adds 5 seconds.
- The race has a rolling start before gate 06, so every race begins where the opening ends. A lap is sixteen gates from there, and the race is three laps. Time plus penalties is the result; the best is kept in the browser.

## Files

| File | What it holds |
|---|---|
| `src/world.js` | Course data in metres: terrain, coast, landmarks, gates, roads, buildings. Kept in step with the plan in `design/signal-flight/phase-00/`. |
| `src/sim.js` | Flight, gates, scoring, collisions and the demo pilot. No drawing, so it runs under Node. |
| `src/view.js` | The three.js scene: sky, sea, terrain, city, landmarks, gates, the jet and cameras. Scenery is queued as sectors and built a few milliseconds per frame. |
| `src/input.js` | Keyboard and touch. |
| `src/main.js` | Screens, the opening, flight display, sound, measurements and the frame loop. |
| `vendor/` | three.js, unmodified, with its licence. |

## Tests

```bash
node --test signal-flight/tests/sim.test.mjs
```

With the preview server running, the browser play-through (sector streaming, the opening and hand-over, all three modes, options, keyboard, touch on two phone sizes, pause, crash, finish):

```bash
node signal-flight/tests/playtest.cjs
```

## Not in this build

Medals, ghosts, the alternate-route timing, bloom and other screen effects, day, sunset and night looks, music, and the other worlds. See the roadmap board in the plan.
