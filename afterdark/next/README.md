# Afterdark Oman

Use **Play Oman** from the Afterdark menu to start at Bella in Al Ma'bela. The Places menu connects it with Muttrah. Both share one Oman save, separate from the original driving game and garage. Direct links are [Bella](https://hisanali.com/afterdark/next/mabela.html), [Halban Street](https://hisanali.com/afterdark/next/mabela.html?start=halban) and [Muttrah](https://hisanali.com/afterdark/next/).

## Local preview

ES modules need a web server. From the repository root:

```bash
python3 -m http.server 8123
```

Then open http://localhost:8123/afterdark/next/. Al Ma'bela opens directly at http://localhost:8123/afterdark/next/mabela.html, or from the Places button.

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
| `src/shopfit.js`, `src/trades.js` | Real rooms behind the shop windows near you |
| `src/mirrors.js` | The driver's three mirrors |
| `src/reflect.js` | The street mirrored in the car's paint and glass |
| `src/net.js`, `src/traffic.js`, `src/fleet.js`, `src/people.js`, `src/crowd.js` | Lanes, signals, traffic and pedestrians |
| `src/use.js`, `src/deeds.js`, `src/game.js` | Sitting, ordering, the save |
| `src/unpack.js` | Opens the compressed model and movement files |
| `app.js` | The built page script. Rebuild with `npm ci && node afterdark/next/build.mjs` |

The page opens on `first-l.webp` or `first-p.webp`, which is the game's own first frame, so the picture does not jump when play starts. Redo it with `tools/first.cjs` whenever the opening view changes. The player is in control once `app.js`, `hero.bin`, `motion.bin`, `suv-far.bin` and the small textures have arrived. Rooms, far hills and shop lettering appear next, one kind of surface per frame, then the detailed car, its reflections, the districts, a smoother body and the larger textures.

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

Cold loads on 24 December 2026: same machine, browser and server, cache off, one game at a time. The machine has no graphics card, so every frame is drawn by the processor. That slows both games and inflates every time below. One real iPad has been measured, below; no phone has.

| | Afterdark | Lantern Quarter |
|---|---|---|
| Downloaded before control | 798 to 814 KB, 10 requests | 9,618 KB, 98 requests |
| Time to control, 1280x720 | 4.60, 4.02 s | 21.36, 19.83 s |
| Time to control, 390x844 on 4G | 5.00, 4.69 s | 22.36, 19.20 s |
| Downloaded once detail is in | about 4.1 MB, measured on the version before | 9,618 KB |
| One frame while moving, 480x270 | 377, 290, 309 ms, before the second audit | 1,091 ms, one run |
| Triangles and draw calls | about 390,000 to 650,000 and 210 to 320 | 3.4 million and 944 |

A real iPad on commit `4a261600`, before the second audit: control after 3.59 s, 809 KB by then, 4,116 KB in full, 60 frames a second, 330,000 triangles in 116 draws at 2560x1782. This version draws 40 to 55% more triangles in matched views and has not been measured on it.

People and traffic now load straight after the car, before the far districts. On this slow machine they appear 31 s after opening instead of about 108 s. A device that draws 60 frames a second gets there much sooner; the time there has not been measured.

Time to control is when the first picture has been handed over and the controls listen. On this machine the first *moving* picture comes later, because the processor is still drawing the first one: 8.2 and 8.7 s at 480x270, against 5.6 and 5.3 s for the version before the car was rebuilt. After that the new version is steadier: one pause over 0.6 s in the first 30 s, against seven or more. The first moving picture was not timed for Lantern Quarter.

The car, the whole street and the player are now in the first picture, which costs about 2 s more here than the version before.

The two games draw different scenes, so the frame times compare the pages as they are and not the two engines.

## Assets

The car: `tools/car/classify.py` names the parts, then `tools/car/packcar.mjs` shades them. Run `node packcar.mjs src out near 0`, `1` and `2` side by side, then `node packcar.mjs src out` to join and write both files.

`tools/` holds the Python scripts that made the files in `assets/`, kept for reference. They need the Rocketbox library, Blender's `bpy`, numpy, scipy and Pillow, and expect the working folders they were written in. Sources and licences are in `CREDITS.txt`.
