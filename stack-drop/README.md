# Stack Drop

One-tap tower building under a crane, at `/stack-drop/`. It is listed on the Play hub (`app/play-catalog.ts`) in place of the older Stack Drop, and old `/games/#stack` links are sent here. The older game's code is still in `games/games.js` and `games/arcade3d.entry.js`, unused.

Static files only: no build step, and nothing is fetched from outside this folder.

| File | What it holds |
|---|---|
| `rules.js` | Swing, timing, scoring, wind. Pure functions of time; no drawing |
| `main.js` | States, input, camera, cards |
| `site.js`, `geo.js` | Tower, crane, climbing platform |
| `city.js`, `light.js` | City, traffic, trees, sky, sun, materials |
| `crew.js`, `fx.js`, `sound.js` | People, dust and debris, synthesised audio |
| `data/`, `people/` | Baked light and textures, packed geometry (`gzip` or `glb` as base64 in JSON) |

A tap is judged at its own time stamp, not at a drawn frame. The best score is kept in `localStorage` under `stackdrop.site01`. Slow devices lower their own quality.

Tests: `node stack-drop/tests/run.mjs 60 mix`, `60 all`, `2 end`.

Characters: Microsoft Rocketbox (MIT, `people/LICENSE-rocketbox.txt`). three.js (MIT). Overpass (OFL).
