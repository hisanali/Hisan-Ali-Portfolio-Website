# Signal Flight rebuild: Phase 00 master plan (source)

Plan only. Nothing here is game code and nothing here is linked from the site.

- `src/world.mjs`: Neon Harbour as data (terrain, gates, alternates, roads, buildings). Edit this first; everything else is drawn from it.
- `src/build-art.mjs`: draws `art/map-overlay.svg`, `art/profile.svg`, `art/cockpit.svg`.
- `src/scene.js` + `src/render.cjs`: procedural blockout that renders the concept stills in `art/*.jpg` (lighting looks, storyboard frames, map base, six jet views).
- `src/build-canvas.mjs`: writes the ten plan boards and `canvas.json` into `project/` (the private canvas files). `src/measure.cjs` measures board heights into `src/heights.json`.
- `src/assets.json`: where each image lives on the private canvas.

Rebuild (three, esbuild, sharp and playwright must be resolvable through `NODE_PATH`):

    node src/build-art.mjs
    node src/render.cjs            # optional name filter and scale: node src/render.cjs story 2
    node src/build-canvas.mjs && node src/measure.cjs && node src/build-canvas.mjs

Re-rendered images must be uploaded to the canvas again and `src/assets.json` updated.

Note: every directory in this repository is served by the production site once merged to `main`. Keep this folder off `main`, or exclude it from the build, if the plan should stay private.
