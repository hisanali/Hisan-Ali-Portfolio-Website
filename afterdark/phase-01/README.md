# Afterdark on foot, phase 01

A private preview of one playable character in a small waterfront test area. It is a separate page: nothing in the Afterdark game, its saves or its routes is changed, and no page on the site links here.

## Preview

ES modules need a web server. From the repository root:

```bash
python3 -m http.server 8123
```

Then open http://localhost:8123/afterdark/phase-01/.

## Controls

| | Keyboard and mouse | Touch |
|---|---|---|
| Move | W A S D or arrows | Left thumb: push gently to walk, fully to jog |
| Sprint | Hold Shift | Sprint button |
| Walk or jog | C, or the buttons | How far the stick is pushed |
| Look | Drag, or Q and E | Right thumb |
| Distance | Wheel | Pinch |
| Back to the start | R | Restart button |

`Figures` shows start time, download size, speed, triangles and drawing size on the device in your hand.

Address options: `?q=low` or `?q=high` fixes the picture quality, `?stats` opens the figures, `?light` skips the larger textures.

## How it is put together

| File | What it does |
|---|---|
| `src/main.js` | Start, input, camera, quality |
| `src/motion.js` | Movement, blending, foot placement |
| `src/ground.js` | The shape of the ground, footholds, what blocks the way |
| `src/hero.js` | The character's mesh, skin and cloth shading, fingers, blinking |
| `src/world.js` | Light, water, ground and scenery |
| `src/unpack.js` | Opens the compressed model and movement files |
| `app.js` | The built page script. Rebuild with `npm ci && node afterdark/phase-01/build.mjs` |

The player is in control once `app.js`, `hero.bin`, `motion.bin` and three small textures have arrived. Town front, palms, mountains, a smoother body and the larger textures follow while the game is already running.

The browser keeps two settings under `afterdark:p1:`. Keys used by the Afterdark game are never written.

`index.html` has no body tags and closes its head in capitals, so the site build leaves the page full screen without the site header and footer.

## Tests

```bash
node --experimental-default-type=module --test afterdark/phase-01/tests/motion.test.mjs
```

```bash
node afterdark/phase-01/tests/browser.cjs http://localhost:8123
```

`tests/bench.cjs` times this page and Lantern Quarter one after the other under the same conditions.

## Measurements

Three cold loads of each game: same machine, browser and server, cache off, one game at a time. The machine has no graphics card, so every frame is drawn by the processor. That slows both games and inflates Lantern Quarter's start. Real phone and graphics card figures have not been taken.

| | Afterdark on foot | Lantern Quarter |
|---|---|---|
| Downloaded before control | 425 KB, 8 requests | 9,618 KB, 98 requests |
| Time to control, 1280x720 | 1.29, 1.17, 1.18 s | 23.62, 23.31, 23.15 s |
| Time to control, 390x844 on 4G | 1.74, 1.67, 1.70 s | 22.81, 20.10, 21.00 s |
| One frame while moving, 480x270 | 108, 115, 106 ms | 1,050, 1,155, 907 ms |
| Triangles and draw calls | 79,800 and 23 | 3.4 million and about 940 |

Lantern Quarter draws a whole district, and this page a short stretch of waterfront, so the frame times compare the two pages as they are and not the two engines.

## Assets

`tools/` holds the Python scripts that made the files in `assets/`, kept for reference. They need the Rocketbox library, Blender's `bpy`, numpy, scipy and Pillow, and expect the working folders they were written in. Sources and licences are in `CREDITS.txt`.
