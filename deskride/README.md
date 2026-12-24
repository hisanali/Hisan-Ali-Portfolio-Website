# Deskride, phase 04

A 1:24 radio-controlled rock crawler, about 17 cm long, on a full-sized wooden desk in the study around it and on the balcony outside. Everything is made in code: there are no model, picture or sound files.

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
| Back up to the desk | hold R | hold recover |
| Put everything back | T | tidy button |

Drag to look round, pinch or scroll to move closer.

Things that respond: the keyboard types on the monitor, the foot switch works the lamp, the clipboard tips as you cross it, and the keycaps, blocks, dice, pencils, pen, eraser, ball and mug can be pushed about. Anything knocked off the desk comes back, or use T.

The room, about 4 by 4 metres: drive down the plank to the stool and the stacked books, or down the boards laid over three open drawers, or just drive off the edge. A fall lands you on the floor and you carry on. The floorboards are slippery, the space under the desk is dark enough to need the lights, and the rug drags on the tyres.

Further out:

- the bookcase: a ramp climbs to a cleared shelf 41 cm up, past a stack and a row of paperbacks that topple, and down again
- the washing: a heap of clothes that swallows the tyres, a laundry basket on its side, trainers, a shoebox and a door mat
- the balcony: the glass door slides open once it has loaded. Tiles, a puddle, gravel, boulders to crawl over, a brick step with a board up to it, flower pots, a hose and loose pebbles

## How it fits together

- `src/world.js`: the desk and its props as distance functions, with a grip value for each surface. The pictures and the physics read the same shapes. Units are centimetres, grams and seconds.
- `src/physics.js`: a chassis and two solid axles as separate bodies, held by eight link rods and four coilovers. Each tyre is 192 tread points with their own load, grip and slip. The motor drives both axles through differentials with lockers that ease off as you steer. Fixed steps, so frame rate does not change the drive.
- `src/body.js`, `src/loose.js`: rigid bodies for the loose things and the see-saw. They push back on the truck, and sleep in groups once still.
- `src/skin.js`: what keeps solid things out of each other. The truck, tyres and loose things carry dense surface points, and the points nearest something are tested every step. Contacts are springy, so expect about a millimetre of give, and between one and two centimetres for an instant when the truck lands on a corner after a fall to the floor.
- `src/truck.js`: the model. Rods, coils, shafts and steering are placed from the physics every frame.
- `src/desk.js`, `src/gfx.js`, `src/kit.js`: desk, light, lens and shape helpers.
- `src/station.js`: the workstation, loaded once you can already drive. It is no obstacle until it has been drawn.
- `src/floor.js`: every solid thing in the room, its size and place. `src/beyond.js` does the same for the shelf, washing, shoes and balcony.
- `src/room.js`: draws the room from that list, loaded after the desk. Until it has been drawn, falling off the desk puts you back.
- `src/outside.js`: draws what `beyond.js` lists, loaded last. The balcony door stays shut until then.
- `src/detail.js`: optional small parts, loaded once you can already drive.

## Checks

- `npm run test:deskride`: 44 driving scenarios without a browser, in four parallel parts. Nine of them measure how deep any two things ever sit inside each other.
- `node deskride/tests/floor.mjs`: 30 more for the room: both ways down and up, falls, each surface, and overlaps.
- `node deskride/tests/beyond.mjs`: 34 more for the shelf, washing, shoes and balcony.
- `node deskride/tests/match.cjs [2 room | 3 shelf, washing, balcony]`: what is drawn and what is solid are the same shape, everywhere a truck can reach. Needs Playwright and the site on port 8917.
- `node deskride/tests/play.cjs desktop drive|desk`, or `phone|landscape drive|buttons`: real key presses and touches. Needs Playwright and the site served on port 8917.
- `node deskride/tests/camera.cjs [0 desk | 1, 2 room | 3 balcony | 4 shelf, washing, shoes]`: the lens never enters the truck or the scenery. Same needs.
- `node deskride/tests/film.cjs <folder> <scene>`: films a scripted drive frame by frame.
- `node deskride/tests/load.cjs deskride|lantern desktop|phone 10`: cold download and time to play.

`?dev` on the address exposes `window.DR` for the scripts above.
