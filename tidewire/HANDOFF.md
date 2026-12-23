# Tidewire realistic rebuild — handoff

Branch: `claude/ecstatic-curie-g9evdk`. Everything is inside `tidewire/`. Nothing merged or deployed.
**Magnific rule (owner's instruction):** do not create anything new on Magnific (no generations, retries, rigging,
animation, texture or map jobs). Downloading and using what was already created there is allowed. New 3D assets come from Blender.

## State at handoff (work in progress — the rebuild does NOT run yet)

| Part | Status |
| --- | --- |
| `assets/src/*.glb` | Done. 31 decimated source meshes (8 vehicles, 8 characters, 15 buildings). |
| `tools/blender/*.py` | Done, all run clean in headless Blender 5.x (`bpy`). |
| `assets/models/*.glb` | Done. 68 runtime GLBs (meshopt + WebP), ~17 MB. |
| `assets/textures/` | Done. asphalt, sidewalk, sand, grass (`.webp`), `frond.png` (alpha). |
| `src/world.js` | **Rewritten, never executed.** New signature `buildWorld(scene, A, opts)`. Expect bugs. |
| `src/game.js` | **Still the old low-poly version.** Calls `buildWorld(scene)` — incompatible with the new world.js. |
| `src/assets.js` | **Missing — not written.** |
| `tidewire.bundle.js` | Old v1 build. `index.html` still plays the old low-poly game from it. Do not rebuild until game.js is ported. |
| `index.html`, `tidewire.css`, `src/audio.js`, `tests/play.cjs`, `README.md` | Unchanged from v1. |

## Remaining tasks

1. **`src/assets.js`** — load every `assets/models/*.glb` with `GLTFLoader` + `MeshoptDecoder`
   (`three/examples/jsm/libs/meshopt_decoder.module.js`) and the textures; return
   `A = { models: { name: gltf }, tex: { asphalt, sidewalk, sand, grass, frond } }`.
   Textures need `colorSpace = SRGBColorSpace`, `RepeatWrapping`, anisotropy. Show progress on the title card.
2. **Port `src/game.js`** to the new world (wrap startup in `async main()`, esbuild output is an IIFE):
   - `buildWorld(scene, A, { low, noShadow })` now owns sun, hemisphere light, fog, sky, water, env map.
     Remove the old lights/fog. Call `world.update(dt, camera, renderer, {x, z}, timeRate)` each frame and
     apply `world.st.exposure` / `world.st.bloom`. `world.setTime(hour, renderer)` sets time of day.
     Enable `renderer.shadowMap` (PCFSoft). New helpers: `world.groundY(x,z)`, `world.surface(x,z)` (0 road, 1 pavement, 2 sand/grass).
   - Vehicles: use `car_*.glb` (nodes `body`, `under`, `wheel_fl/fr/rl/rr`, wheel origin on the axle, front = +Z,
     wheel radius in `extras.radius`) and `car_*_lod.glb` (single mesh, no textures: reuse the body material).
     Spin/steer wheels, add body roll/pitch/heave, slip-based grip, headlights/taillights at night.
   - Characters: `ch_*.glb` are skinned (22 bones) with clips `idle, walk, run, sit, enter, handsup, cower`.
     Clone with `SkeletonUtils.clone`, one `AnimationMixer` each. Player = `ch_juno`. Entry/exit: play `enter`
     (reverse for exit) while lerping between door and seat; `sit` while driving. Pedestrians: walk loops,
     flee (`run`) from fast cars, `cower` near crashes/sirens.
   - Keep the mission, police, traffic, HUD and `window.__tw` test hooks from the current game.js.
3. HUD: shrink minimap/objective/dash in `tidewire.css`; keep touch controls in the bottom corners.
4. Audio: gear-based engine note, tyre squeal on slip (`src/audio.js`).
5. Update `tests/play.cjs` (wait for async load), run it, capture desktop + mobile, day + night, on foot + driving.
6. Rebuild the bundle, update `README.md`.

## Known issues / unverified

- `world.js` has never run: check building placement, palm frond material (matched by material name `frond`,
  trunk by `bark`), Ferris wheel orientation, lamp arm directions, day/night values.
- Fused cars: wheels are cut out by a cylinder test in `build_vehicles.py`; inspect wheel arches up close.
  Only `car_marlin` came pre-split into parts. No car has opening doors.
- `car_wagon` is wide (2.4 m); reduce its length in `VEHICLES` if it clips lanes.
- `ch_sundress` is heavier (38k triangles) than the others (14k).
- Character skinning is automatic bone-heat weighting; no manual weight painting, no fingers/face bones.
- Meshy rigging/animation was never obtained (both rig jobs failed); all animation is authored in `build_characters.py`.
- Not in the repo: the full-resolution Magnific downloads (~0.9 GB). They remain in the Magnific account
  (Personal project) and may be re-downloaded there if higher detail is wanted (e.g. 4096 px textures, denser
  meshes); `tools/decimate-source.mjs` turns them into `assets/src` files. `assets/src` already holds the
  decimated versions the pipeline needs. Existing creations: 8 vehicles (plus a part-split Marlin), 8 characters,
  15 buildings, 4 ground textures, 1 palm frond image.

## Rebuilding assets on the Mac

From the repository root:

```bash
/Applications/Blender.app/Contents/MacOS/Blender --background --python tidewire/tools/blender/build_all.py
```

One group, or single assets (names after `--`):

```bash
/Applications/Blender.app/Contents/MacOS/Blender --background --python tidewire/tools/blender/build_characters.py -- ch_juno
```

Scripts: `tools/blender/common.py`, `build_buildings.py`, `build_vehicles.py`, `build_characters.py`,
`build_props.py`, `build_all.py`. They write editable `.blend` files to `tidewire/assets/blend/` and GLBs to
`tidewire/assets/stage/` (both git-ignored). Then compress into `assets/models/`:

```bash
npm i --no-save @gltf-transform/core @gltf-transform/extensions @gltf-transform/functions meshoptimizer sharp
```

```bash
node tidewire/tools/compress.mjs
```

`tools/decimate-source.mjs` is the script that produced `assets/src` from the raw downloads (reference only).
Blender's glTF importer cannot read meshopt files, so always import from `assets/src`, never `assets/models`.

## Game build / test

```bash
npm i --no-save three@0.180.0 esbuild playwright
```

```bash
sh tidewire/build.sh
```

```bash
node tidewire/tests/play.cjs /tmp/tidewire-shots
```

## Asset provenance

Vehicle, character and building meshes and the four ground textures plus the palm frond were generated for this
project with Magnific (Tripo / Meshy / image models) from original text prompts: fictional designs, no brands,
logos or text. Props, rigs and animations are procedural Blender Python in this repo. City layout, story, names,
UI and audio are original.
