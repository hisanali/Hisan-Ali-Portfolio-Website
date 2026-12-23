# Tidewire — Chapter One: Dead Air

An original 1980s coastal open-world browser game. Halcyon Reach, summer 1986: the Harbor
Commission owns the docks and the dial, and one pirate station, Tidewire 99.1, still talks
back. You play Juno Vale, the station's courier.

Open `tidewire/index.html` from any static server (for example `npx http-server .` from the
repository root, then visit `/tidewire/`).

## What is in the chapter

- Third-person walking and running, entering and leaving any car, arcade driving with a handbrake.
- Halcyon Reach: a generated city of four districts, a neon waterfront strip, three piers with a
  Ferris wheel, a marina, a causeway and a lighthouse island.
- Traffic that follows the road grid, parked cars, pedestrians, and Harbor Patrol pursuit with
  three heat levels, line-of-sight evasion and a busted meter.
- The radio courier mission: take the Marlin GT, collect the master tape from Wax Lagoon Records,
  outrun the patrol to Beacon Causeway before the timer runs out, and carry the tape to the
  lighthouse. Checkpoint retry, fail states (busted, out of time, in the water), win screen and
  free roam.
- Minimap, objective marker, speedometer and damage, two original synthesised radio stations.
- Keyboard and mouse, or touch (virtual stick and buttons) in portrait and landscape.

## Originality

Everything is generated in code at load time: the city layout, buildings, vehicles, characters,
neon signs, sky, ocean, sound effects and both radio stations' music. No models, textures, audio
files or map data from any other game or source are used. The only dependency is three.js (MIT).

## Controls

| Action | Keyboard | Touch |
| --- | --- | --- |
| Walk / steer | W A S D or arrows | left stick |
| Run | Shift | RUN, or push the stick fully |
| Accelerate / brake | W / S | GAS / BRAKE (or stick up / down) |
| Handbrake | Space | DRIFT |
| Enter / exit car | E or F | ENTER / EXIT |
| Radio | R | Radio |
| Look | drag | drag on the view |
| Pause / mute | P or Esc / M | II |

## Build and test

Source lives in `src/`; `tidewire.bundle.js` is the committed build.

    npm install                 # repository root: provides three and esbuild
    sh tidewire/build.sh        # rebuild the bundle
    node tidewire/tests/play.cjs  # end-to-end gameplay test (needs Playwright + Chromium)

The test plays the chapter through the real simulation with an autopilot (walking, entering the
car, driving the road grid, the pickup, being busted, checkpoint retry, the chase, the finish,
free roam, pause and restart, timer failure), then repeats the touch controls on phone-sized
portrait and landscape viewports. Add `?fx=0` to the URL to turn bloom off, `?fx=1` to force it on.
