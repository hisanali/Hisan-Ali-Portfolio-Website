# Tidewire — Chapter One: "Dead Air"

An original open-world driving game set in Halcyon Reach, a fictional coastal city in the summer of 1986.
You are Juno Vale, courier for the pirate station Tidewire 99.1: fetch the master tape from Wax Lagoon Records,
outrun Harbor Patrol to Beacon Causeway and carry the tape up to the lighthouse. Free roam afterwards.

Open `tidewire/index.html` from any static web server (the page fetches models, so `file://` will not work).

## Controls

| | Keyboard / mouse | Touch |
| --- | --- | --- |
| Walk / drive | W A S D or arrows | left stick |
| Run | Shift | push the stick fully, or RUN |
| Enter / exit car | E | ENTER / EXIT |
| Handbrake | Space | DRIFT |
| Look around | drag | drag |
| Radio, time of day, pause, mute | R, T, P, M | Radio / II buttons |

URL options: `?time=day|dusk|night|dawn|<hour>` fixes the clock, `?rate=<hours per second>` sets its speed,
`?low=1` forces the mobile quality tier, `?fx=0` disables bloom, `?shadow=0` disables shadows.

## What is in the build

- City: 326 placed buildings from 15 textured models (storefronts, hotels, towers, cannery sheds, bungalows),
  each with a simplified far model; asphalt, pavement, sand and grass textures; lane markings and crossings.
- Natural terrain: a noise heightfield of hills around the bay, beach that slopes into the sea, an island.
- Sky and light: physically based sky, moving sun, shadow-mapped daylight, sunset, night with stars, street
  lamps, lit signs, headlights and a reflective animated sea.
- Vehicles: eight textured models with interiors and four separate wheels that spin and steer; body roll,
  pitch and ride height from a spring model; grip that drops on sand and grass and breaks away under the
  handbrake; car-to-car and car-to-building collisions with damage; gearbox engine note, tyre squeal.
- People: eight skinned characters (22 bones) with idle, walk, run, sit, enter, hands-up and cower clips.
  Juno walks, runs, walks to the door and climbs in; pedestrians stroll, stop, run from speeding cars and
  cower at crashes and sirens.
- Traffic on the road grid, Harbor Patrol pursuit with a heat level you can lose, the courier mission with
  checkpoint retry, minimap, radio stations (synthesised in WebAudio) and touch controls.

## Layout

```
index.html, tidewire.css, tidewire.bundle.js   the game (bundle is built from src/)
src/game.js      vehicles, people, traffic, patrol, mission, cameras, HUD
src/world.js     city layout, terrain, roads, sky, water, lighting, collisions, minimap
src/assets.js    model and texture loading
src/audio.js     radio, engine, siren and effects (all synthesised)
assets/models    runtime GLB models (meshopt + WebP)
assets/textures  ground textures and the palm frond
assets/src       source meshes the Blender scripts start from
tools/blender    Blender Python scripts that build every model
tools/compress.mjs   Blender output -> assets/models
tests/play.cjs   Playwright end-to-end test and screenshots
```

## Build and test

```bash
npm i --no-save three@0.180.0 esbuild playwright
```

```bash
sh tidewire/build.sh
```

```bash
node tidewire/tests/play.cjs /tmp/tidewire-shots
```

The test drives the real simulation (walks to the car, drives the route, gets busted, retries, finishes the
mission) on desktop and two phone layouts. It runs on software WebGL, so its frame rate says nothing about
real hardware.

## Rebuilding the 3D assets (Blender 4.2+)

```bash
/Applications/Blender.app/Contents/MacOS/Blender --background --python tidewire/tools/blender/build_all.py
```

One group, or single assets (names after `--`):

```bash
/Applications/Blender.app/Contents/MacOS/Blender --background --python tidewire/tools/blender/build_characters.py -- ch_juno
```

The scripts write editable `.blend` files to `assets/blend/` and GLB exports to `assets/stage/` (both
git-ignored). Then compress them into `assets/models/`:

```bash
npm i --no-save @gltf-transform/core @gltf-transform/extensions @gltf-transform/functions meshoptimizer sharp
```

```bash
node tidewire/tools/compress.mjs
```

| Script | Builds |
| --- | --- |
| `build_buildings.py` | orients and scales the 15 buildings |
| `build_vehicles.py` | orients cars, finds the axles, cuts out four wheels, adds an underbody, makes far models |
| `build_characters.py` | fits a 22-bone skeleton, skins it, authors the seven animation clips |
| `build_props.py` | palms, street lamp, traffic signal, bench, hydrant, bin, meter, umbrellas, Ferris wheel, boats (fully procedural) |

## Asset provenance

Vehicle, character and building meshes, the four ground textures and the palm frond image were generated for
this project with Magnific from original text prompts describing fictional designs with no brands, logos or
lettering. Props, skeletons, skinning and every animation are procedural Blender Python in this repository.
City layout, story, characters, names, interface and audio are original. No assets, maps or code from any
existing game are used.

## Known gaps

- Car doors do not open: Juno walks to the door and climbs in through the closed model.
- Skinning is automatic; there are no finger or face bones and no cloth or hair motion.
- Generated meshes are soft when the camera is very close (shop windows, wheel arches).
- No pedestrian ragdolls or vehicle deformation; damage is a number, not a dent.
- One mission chapter; the rest of the city is free roam.
