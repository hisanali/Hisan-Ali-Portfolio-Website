# Deskride, phase 01

A 1:24 radio-controlled rock crawler, about 17 cm long, on a full-sized wooden desk. Everything is made in code: there are no model, picture or sound files.

Open `/deskride/`. `npm run build:deskride` rebuilds `build/` after a change in `src/`; the built files are committed because the page loads them directly.

| Input | Keyboard | Touch |
| --- | --- | --- |
| Throttle, reverse | W, S | right pad, proportional |
| Steer | A, D | left pad, proportional |
| Brake | Space | Brake |
| High gear | hold Shift | gear button |
| Camera: chase, tyre, orbit | C | camera button |
| Lights | L | lights button |
| Recover | R | recover button |

Drag to look round, pinch or scroll to move closer.

## How it fits together

- `src/world.js`: the desk and its props as distance functions, with a grip value for each surface. The pictures and the physics read the same shapes. Units are centimetres, grams and seconds.
- `src/physics.js`: a chassis and two solid axles as separate bodies, held by eight link rods and four coilovers. Each tyre is 192 tread points with their own load, grip and slip. The motor drives both axles through differentials with lockers that ease off as you steer. Fixed steps, so frame rate does not change the drive.
- `src/truck.js`: the model. Rods, coils, shafts and steering are placed from the physics every frame.
- `src/desk.js`, `src/gfx.js`, `src/kit.js`: desk, light, lens and shape helpers.
- `src/detail.js`: optional small parts, loaded once you can already drive.

## Checks

- `npm run test:deskride`: 18 driving scenarios without a browser.
- `node deskride/tests/play.cjs desktop`, or `phone` / `landscape` then `drive` / `buttons`: real key presses and touches. Needs Playwright and the site served on port 8917.
- `node deskride/tests/film.cjs <folder> <scene>`: films a scripted drive frame by frame.
- `node deskride/tests/load.cjs deskride|lantern desktop|phone 10`: cold download and time to play.

`?dev` on the address exposes `window.DR` for the scripts above.
