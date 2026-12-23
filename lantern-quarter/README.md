# Lantern Quarter

A third-person courier errand through a lamplit market at dusk. Static files only: no build step, no network requests beyond this folder.

## Preview

ES modules need a web server. From the repository root:

```bash
python3 -m http.server 8917
```

Then open http://localhost:8917/lantern-quarter/. To try it on a phone on the same Wi-Fi, use the computer's address in place of `localhost`.

## Controls

| | Keyboard and mouse | Touch |
|---|---|---|
| Walk | W A S D or arrows | Left thumb |
| Run | Hold Shift | Run button |
| Look | Mouse (wheel for distance) | Right thumb |
| Speak | E, Space, or click through | Speak button, then tap |
| Pause, quality, sound | Esc or P | Pause button |

`?q=low|medium|high` forces a picture quality. Automatic lowers resolution first, then quality, if frames run slow.

## The errand

Marrow (Tallow Row), Warden Quill (Slackwater Quay), Ilya Venn (Needle Lane), Oona (top of the Bellstair). The clock stops during conversation; best time is kept in the browser. Afterwards, run it again or stay and wander.

## How it is made

Everything on screen is generated at load: city, people, textures, lettering and sound. There are no downloaded models or images. The only third-party code is three.js 0.188 (MIT, `vendor/`).

| File | Does |
|---|---|
| `src/layout.js` | District plan, collision, camera ray, building frontages. Change the plan here |
| `src/city.js`, `src/geo.js` | Buildings, stalls, quay, tower, wires, merged into chunked meshes |
| `src/gfx.js` | Baked light volume, wet paving, sky, fog, bloom and grade |
| `src/textures.js` | Procedural surfaces, windows, signs |
| `src/person.js`, `src/crowd.js` | Skinned characters, walk and run, pedestrian routes |
| `src/main.js` | Player, camera, errand, quality, loop |

About 390 lamps light the street at a fixed cost: their light and direction are baked into two small 3D textures that every surface, person and wisp of steam samples.

## Tests

With the server above running and Playwright available:

```bash
node lantern-quarter/tests/playtest.cjs
```

It plays the whole errand twice with real key presses, random-walks all six areas checking that neither player nor camera enters a wall, watches the crowd for a minute, and exercises touch.
