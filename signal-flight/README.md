# Signal Flight: Neon Harbour

A precision air race: three laps through sixteen gates over a harbour city at blue hour. This is the Phase 02 build: the Neon Harbour art (SF-01 Peregrine, glass towers, marina, bridge, spire, sea and gates at blue hour), scenery built in sectors, and the 20-second opening. Everything on screen is made in code; no models or textures are downloaded.

Static files only: no build step, and nothing is fetched from outside this folder. The page is marked `noindex` and nothing on the site links to it yet. The older Signal Flight in the games hub is untouched.

## Preview

ES modules need a web server. From the repository root:

```bash
python3 -m http.server 8917
```

Then open http://localhost:8917/signal-flight/. To try it on a phone on the same Wi-Fi, use the computer's address in place of `localhost`.

## Controls

| | Keyboard | Touch |
|---|---|---|
| Climb, dive | W, S (or up, down arrows) | Left stick up, down |
| Turn | A, D (or left, right arrows) | Left stick |
| Boost | Hold Shift | Boost button |
| Brake | Hold Space | Brake button |
| Camera: chase, close, cockpit | C | Cam button |
| Back to the last gate (+5 s) | R | |
| Pause, options | P or Esc | Pause button |
| Sound on or off | M | Pause menu |

`?q=low|medium|high` forces a picture quality. Automatic lowers resolution when frames run slow. `?demo` starts with the demo pilot flying. `?perf` shows measurements: frame rate, worst frame, draw calls, triangles, picture scale, time to first picture and to all sectors, and bytes transferred.

## The opening

The first Start race plays six shots in twenty seconds: in from the ocean, under the bridge, a climb over the marina, a bank between the towers, and the blue signal ahead. The last shot eases into the chase camera and control passes to the player with no cut, about 400 m before gate 06. Any key, a tap or Skip ends it early. It is off when the device asks for reduced motion, and can be turned off in the pause menu.

## Rules (Arcade)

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

With the preview server running, the browser play-through (sector streaming, the opening and hand-over, keyboard, touch on two phone sizes, pause, crash, finish):

```bash
node signal-flight/tests/playtest.cjs
```

## Not in this build

Classic and Expert modes, the alternate-route timing, bloom and other screen effects, day, sunset and night looks, music, and the other worlds. See the roadmap board in the plan.
