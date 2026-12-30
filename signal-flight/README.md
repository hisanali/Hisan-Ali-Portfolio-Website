# Signal Flight: Neon Harbour

A precision air race: three laps through sixteen gates over a harbour city at blue hour. This is the Phase 04 build. It adds medals, split times, ghosts, and sound and music to the three modes and the Neon Harbour art: the Neon Harbour art (SF-01 Peregrine, glass towers, marina, bridge, spire, sea and gates at blue hour), scenery built in sectors, and the 20-second opening. Everything on screen is made in code; no models or textures are downloaded.

Static files only: no build step, and nothing is fetched from outside this folder. The page is marked `noindex`. It is listed on the Play hub (`app/play-catalog.ts`) in place of the older tap-to-lift Signal Flight, and old `/games/#flight` links are sent here. The older game's code is still in `games/games.js` and `games/arcade3d.entry.js`, unused.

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
| Arcade climb, dive, turn | W, S, A, D (or arrows) | Left stick: slide down to climb, up to dive |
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

## Medals, splits and ghosts

| Mode | Bronze | Silver | Gold |
|---|---|---|---|
| Arcade (three laps, with penalties) | 8:30 | 7:45 | 7:15 |
| Expert (three laps, with penalties) | 9:00 | 8:10 | 7:30 |
| Classic (gates in one run) | 16 | 32 | 64 |

The demo pilot, flying the racing line with no boost, finishes Arcade in about 7:37, so Silver is a clean lap without boost and Gold needs boost used well. Medals and best scores are kept only at 100% game speed.

In Arcade and Expert the best run of each mode is saved in the browser as a ghost (five poses a second, about 37 KB) and flown beside you as a see-through jet. Each gate shows the gap to it. Until there is a best run, a pace jet flown by the demo pilot stands in. The ghost can be turned off in the pause menu.

## Sound and music

Both are made in the browser with Web Audio; nothing is downloaded. Sound: engine and wind that follow speed, gate chimes that climb with the streak, miss, impact, lap and medal cues. Music: a four-bar loop at 96 beats a minute whose arpeggio and drums build with the multiplier and the lap. Sound and music have separate switches in the pause menu; M turns both off or on.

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
| `src/main.js` | Screens, the opening, flight display, medals, ghosts, measurements and the frame loop. |
| `src/audio.js` | Sound effects and the music loop. |
| `vendor/` | three.js, unmodified, with its licence. |

## Tests

```bash
node --test signal-flight/tests/sim.test.mjs
```

With the preview server running, the browser play-through (sector streaming, the opening and hand-over, all three modes, medals, ghost saving and playback, options, keyboard, touch on two phone sizes, pause, crash, finish):

```bash
node signal-flight/tests/playtest.cjs
```

## Not in this build

The alternate-route timing, online leaderboards, bloom and other screen effects, day, sunset and night looks, music, and the other worlds. See the roadmap board in the plan.
