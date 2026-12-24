# Afterdark, private rebuild

A private preview: one character who walks, drives, sits, orders and drinks on an Oman-inspired waterfront and in the districts joined to it. The map is frozen; `PLAN.md` has the rule, the map and what is left to do. It is a separate page: nothing in the Afterdark game, its saves or its routes is changed, and no page on the site links here.

## Preview

ES modules need a web server. From the repository root:

```bash
python3 -m http.server 8123
```

Then open http://localhost:8123/afterdark/next/.

## Controls

| | Keyboard and mouse | Touch |
|---|---|---|
| Move | W A S D or arrows | Left thumb: push gently to walk, fully to jog |
| Sprint | Hold Shift | Sprint button |
| Walk or jog | C, or the buttons | How far the stick is pushed |
| Look | Drag, or the comma and full stop keys | Right thumb |
| Distance | Wheel | Pinch |
| Get in, sit, order, get up | E, or the button that names the action | The same button |
| Drive | W A S D, Space for the handbrake | On-screen pedals and steering |
| Drink or eat, fill up | X | The second button |
| Inside or outside view, lights, horn, sound | V, L, H, M | On-screen buttons |
| Back to the start | R | Restart button |

`Figures` shows start time, download size, speed, triangles and drawing size on the device in your hand.

Address options: `?q=low` or `?q=high` fixes the picture quality, `?stats` opens the figures, `?light` skips the larger textures and the detailed car.

## How it is put together

| File | What it does |
|---|---|
| `src/main.js` | Start, input, camera, quality |
| `src/motion.js` | Movement, blending, foot placement |
| `src/ground.js` | The shape of the ground, footholds, what blocks the way |
| `src/hero.js` | The character's mesh, skin and cloth shading, fingers, blinking |
| `src/world.js`, `src/surface.js`, `src/decals.js` | Light, water, materials, the rooms behind windows, marks on the ground |
| `src/street.js`, `src/facade.js`, `src/fittings.js`, `src/props.js` | The harbour street and what is fixed to it |
| `src/lots.js`, `src/roomfit.js`, `src/indoors.js`, `src/station.js` | The flat, café, market and fuel station |
| `src/map.js`, `src/districts.js`, `src/outer.js`, `src/yard.js` | The frozen map, and the look of its districts |
| `src/car.js`, `src/pilot.js`, `src/drive.js` | The SUV, getting in and out, handling |
| `src/net.js`, `src/traffic.js`, `src/fleet.js`, `src/people.js`, `src/crowd.js` | Lanes, signals, traffic and pedestrians |
| `src/use.js`, `src/deeds.js`, `src/game.js` | Sitting, ordering, the save |
| `src/unpack.js` | Opens the compressed model and movement files |
| `app.js` | The built page script. Rebuild with `npm ci && node afterdark/next/build.mjs` |

The player is in control once `app.js`, `hero.bin`, `motion.bin` and three small textures have arrived. Town front, palms, mountains, a smoother body and the larger textures follow while the game is already running.

The browser keeps two settings under `afterdark:p1:`. Keys used by the Afterdark game are never written.

`index.html` has no body tags and closes its head in capitals, so the site build leaves the page full screen without the site header and footer.

## Tests

```bash
node --experimental-default-type=module --test afterdark/next/tests/*.test.mjs
```

`freeze.test.mjs` fails if anything is added to the map. `map.test.mjs` drives every road both ways.

```bash
node afterdark/next/tests/browser.cjs http://localhost:8123
```

`tests/trip.cjs` plays one unbroken trip from the sofa to a café chair on inputs alone.

`tests/bench.cjs` times this page and Lantern Quarter one after the other under the same conditions.

## Measurements

Three cold loads of each game on 24 December 2026: same machine, browser and server, cache off, one game at a time. The machine has no graphics card, so every frame is drawn by the processor. That slows both games and inflates both start times. Real phone and graphics card figures have not been taken.

| | Afterdark | Lantern Quarter |
|---|---|---|
| Downloaded before control | 615 KB, 9 requests | 9,618 KB, 98 requests |
| Time to control, 1280x720 | 2.38, 2.21, 2.22 s | 21.48, 20.92, 21.89 s |
| Time to control, 390x844 on 4G | 2.34, 2.41, 2.35 s | 19.86, 20.93, 25.01 s |
| Downloaded once detail is in | 3,537 KB | 9,618 KB |
| One frame while moving, 480x270 | 262, 262, 278 ms | 890, 940, 1,202 ms |
| Triangles and draw calls | about 300,000 and 202 | 3.4 million and about 940 |

Afterdark was lighter before the street was built: 425 KB, 1.2 s to control and about 110 ms a frame in Phase 01. Most of the start is now the first picture, where the browser prepares the materials.

The two games draw different scenes, so the frame times compare the pages as they are and not the two engines.

## Assets

`tools/` holds the Python scripts that made the files in `assets/`, kept for reference. They need the Rocketbox library, Blender's `bpy`, numpy, scipy and Pillow, and expect the working folders they were written in. Sources and licences are in `CREDITS.txt`.
