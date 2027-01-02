# Table Tennis

Realistic 3D table tennis, separate from Mini Pong. Phase 01: the Training Hall, the ball, your paddle and a feeding machine. Live at https://hisanali.com/table-tennis/

- `src/physics.js` ball flight and contact, 240 steps a second. `src/shots.js` paddle contact, aiming and help levels. `src/game.js` free hit practice. These three have no drawing code.
- `src/scene.js` hall, net, balls, paddle. `src/input.js`, `src/sound.js`, `src/words.js` (English and Arabic), `src/main.js`.
- `node tools/build.mjs` bundles to `build/main.js` and fails above 4 MB.
- `node --test tests/*.test.mjs` physics and play. `node tests/browser.cjs <url>` plays the real page with mouse, touch and keyboard.
- `tools/build-hall.py` (Blender's bpy 5.3) makes geometry, baked light and the paddle; `tools/pack-assets.py` turns that into web files.

Saved values start with `tt.`. Minimum devices: iPhone 12, Galaxy A54, iPad 9th generation, MacBook Air M1 or a laptop with Intel Iris Xe graphics.

## Where things come from

| Item | Source | Licence |
| --- | --- | --- |
| Hall, table, net, paddle, machine, surfaces, sounds | Made here by the scripts and code in this folder | Own work |
| Hand and forearm | Microsoft Rocketbox, from `lantern-quarter/assets/milo.glb` | MIT, `LICENSE-rocketbox.txt` |
| three.js 0.180 | npm | MIT, `LICENSE-three.txt` |
| meshoptimizer decoder | three.js examples | MIT, `LICENSE-meshoptimizer.txt` |

No generative image, sound or model tool was used. Magnific was not used.
