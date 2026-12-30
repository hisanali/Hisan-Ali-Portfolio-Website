# Signal Flight: Neon Harbour

A precision air race: three laps through sixteen gates over a harbour city at blue hour. This is the Phase 01 build, a flyable greybox. The course, gates, heights and clearances are final proportions; scenery and the jet are plain shapes that later phases replace.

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

`?q=low|medium|high` forces a picture quality. Automatic lowers resolution when frames run slow. `?demo` starts with the demo pilot flying.

## Rules (Arcade)

- Fly through the lit gate; the next one is shown paler. An arrow points to it when it is off screen.
- A gate scores 100 plus up to 100 for flying through its centre, times a multiplier that grows by one every four gates in a row (up to ×5).
- Flying past a gate outside its opening adds 3 seconds and resets the multiplier.
- Touching water, ground, a building, the bridge or the spire costs one of three shields and puts the jet back on course. Losing the third returns it to the last gate and adds 5 seconds.
- The race is three laps. Time plus penalties is the result; the best is kept in the browser.

## Files

| File | What it holds |
|---|---|
| `src/world.js` | Course data in metres: terrain, coast, landmarks, gates, roads, buildings. Kept in step with the plan in `design/signal-flight/phase-00/`. |
| `src/sim.js` | Flight, gates, scoring, collisions and the demo pilot. No drawing, so it runs under Node. |
| `src/view.js` | The three.js scene and cameras. |
| `src/input.js` | Keyboard and touch. |
| `src/main.js` | Screens, flight display, sound and the frame loop. |
| `vendor/` | three.js, unmodified, with its licence. |

## Tests

```bash
node --test signal-flight/tests/sim.test.mjs
```

With the preview server running, the browser play-through (keyboard, touch on two phone sizes, pause, crash, finish):

```bash
node signal-flight/tests/playtest.cjs
```

## Not in this build

Classic and Expert modes, the alternate-route timing, the finished jet and city art, music, and the other worlds. See the roadmap board in the plan.
