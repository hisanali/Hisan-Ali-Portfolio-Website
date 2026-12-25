# Deskride

A 1:24 radio-controlled rock crawler, about 17 cm long, and a garage with a buggy, a monster truck, a rally car, a drift car and a baja truck, on a full-sized wooden desk in the study around it and on the balcony outside. Everything is made in code: there are no model, picture or sound files.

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
| Back up to the desk, or to the last gate of a trail | hold R | hold recover |
| Put everything back | T | tidy button |
| Trails and challenges | G | flag button | 8 |
| Garage | V | car button |
| Sound on, off | M | speaker button |

Drag to look round, pinch or scroll to move closer.

Things that respond: the keyboard types on the monitor, the foot switch works the lamp, the clipboard tips as you cross it, and the keycaps, blocks, dice, pencils, pen, eraser, ball and mug can be pushed about. Anything knocked off the desk comes back, or use T.

The room, about 4 by 4 metres: drive down the plank to the stool and the stacked books, or down the boards laid over three open drawers, or just drive off the edge. A fall lands you on the floor and you carry on. The floorboards are slippery, the space under the desk is dark enough to need the lights, and the rug drags on the tyres.

Further out:

- the bookcase: a ramp climbs to a cleared shelf 41 cm up, past a stack and a row of paperbacks that topple, and down again
- the washing: a heap of clothes that swallows the tyres, a laundry basket on its side, trainers, a shoebox and a door mat
- the balcony: the glass door slides open once it has loaded. Tiles, a puddle, gravel, boulders to crawl over, a brick step with a board up to it, flower pots, a hose and loose pebbles

## Trails and challenges

Eight trails between cones: two on the desk, one down to the floor, one in the dark under it, the washing, the shelf, the balcony rocks, and one back up. The clock starts at the first gate. Three stars each: finish, clean (no cones knocked, no recovery) and quick (under the time shown). Eight challenges can be done at any time while driving freely. Stars and best times stay in the browser that earned them (`localStorage`), nowhere else.

## The garage

| | Crawler | Buggy | Monster truck | Rally car | Drift car | Baja truck |
| --- | --- | --- | --- | --- | --- | --- |
| Suspension | solid axles on links | long, soft, each wheel on its own | solid axles, long travel | short, each wheel on its own | short, each wheel on its own, most of the drive to the back | solid axles on links, as the crawler |
| Top speed, low / high | 24 / 65 cm/s | 50 / 120 | 29 / 86 | 60 / 124 | 58 / 145 | 28 / 85 |
| Trails a scripted driver finishes | 8 | 6 | 8 | 3 | 4 | 8 |

Not finished by that driver: washing and rocks in the buggy; night, washing, shelf, rocks and the climb in the rally car; those but night in the drift car, which is low and belongs on the open floor. The drift car is shaped after a widebody air-cooled rear-engined coupe of the nineties: arches bolted on, a splitter, a big rear wing, wire mesh intakes and thin forked wheels, with the game's own lettering. In high gear at full throttle and full steering the drift car settles into a slide of about 45 degrees at 120 cm/s; half steering keeps it straight, and letting go brings it back in about half a second. In high gear the rally car's tail is loose: hold the steering under power and it slides, let go and it straightens. The baja truck is shaped after an open-windowed desert racer with a long flat roof: slanted grey blocks running into red, race number 2069, six light bars in the grille, a tube frame at the back with two spares strapped into it, and the game's own lettering. It is 22 cm long, and its wheels are 11.2 cm apart so that both ends do not meet the two steps at the desk's edge at once. Each RC keeps its own stars and times, and the last one driven is there next time.

The garage shows a picture of each RC, cut out of the game's own renders and kept as one sheet, `garage.webp` (50 KB, fetched when the garage first opens, along with the other RCs so changing over is quick). The ratings beside it come from the table above; how readily each one slides is from full steering in high gear. An orange dot marks one that has been customised.

**Customise** (in the garage) changes any of the six: eleven paints, three tyres, three heights, three springs, a light bar and a loaded roof rack. Each RC keeps its own set-up in `localStorage`, and "Back to standard" undoes it all. Everything but the paint changes the physics:

| | Crawler | Buggy | Monster truck | Rally car | Drift car | Baja truck |
| --- | --- | --- | --- | --- | --- | --- |
| Stopping distance, soft / standard / hard tyres (cm) | 1.9 / 2.6 / 4.1 | 2.5 / 3.1 / 4.5 | 1.2 / 2.4 / 3.9 | 3.6 / 4.5 / 6.4 | 4.0 / 5.0 / 7.1 | 1.9 / 2.6 / 4.1 |
| Height, low / high against normal (mm) | -2.6 / +2.5 | -3.1 / +2.5 | -2.3 / +2.0 | -2.9 / +3.5 | -2.1 / +3.2 | -3.0 / +2.9 |
| Nose dive under braking, soft / firm springs (degrees) | 7.6 / 3.9 | 8.2 / 4.3 | 7.3 / 4.6 | 2.5 / 1.0 | 2.3 / 0.9 | 7.5 / 3.6 |
| Balance point raised by the loaded rack (mm) | 3.7 | 5.6 | 7.5 | 6.7 | 6.1 | 6.7 |

Parts on the roof are as solid as they look: they count in a rollover and under low things.

The game never waits for any of this: you start in control on the desk, and the trails arrive last.

## How it fits together

- `src/world.js`: the desk and its props as distance functions, with a grip value for each surface. The pictures and the physics read the same shapes. Units are centimetres, grams and seconds.
- `src/physics.js`: a chassis and two solid axles as separate bodies, held by eight link rods and four coilovers. Each tyre is 192 tread points with their own load, grip and slip. The motor drives both axles through differentials with lockers that ease off as you steer. Fixed steps, so frame rate does not change the drive.
- `src/body.js`, `src/loose.js`: rigid bodies for the loose things and the see-saw. They push back on the truck, and sleep in groups once still.
- `src/skin.js`: what keeps solid things out of each other. The truck, tyres and loose things carry dense surface points, and the points nearest something are tested every step. Contacts are springy, so expect about a millimetre of give, and between one and two centimetres for an instant when the truck lands on a corner after a fall to the floor.
- `src/shape.js`, `src/rig.js`: how the other RCs are made. One set of shapes gives both the drawn body and the body that is felt. `src/custom.js`: what each set-up does to the parts, the shape that is felt and the handling, fetched when it is first needed. `src/buggy.js`, `src/monster.js`, `src/rally.js`, `src/drift.js`, `src/baja.js` hold their measurements, handling and paint, and are fetched when picked. `src/garage.js` is the sheet you pick from.
- `src/truck.js`: the model of the crawler. Rods, coils, shafts and steering are placed from the physics every frame.
- `src/desk.js`, `src/gfx.js`, `src/kit.js`: desk, light, lens and shape helpers.
- `src/station.js`: the workstation, loaded once you can already drive. It is no obstacle until it has been drawn.
- `src/floor.js`: every solid thing in the room, its size and place. `src/beyond.js` does the same for the shelf, washing, shoes and balcony.
- `src/room.js`: draws the room from that list, loaded after the desk. Until it has been drawn, falling off the desk puts you back.
- `src/outside.js`: draws what `beyond.js` lists, loaded last. The balcony door stays shut until then.
- `src/trails.js`: where the gates are, and the rules: gates, clock, cones, stars, challenges. No drawing, so it is tested without a browser.
- `src/gates.js`: draws the cones and the light between them, the pointer, the readout and the panel. Loaded last. The cones are real loose things with weight; the light is only light.
- `src/sound.js`: motor, gears, tyres on each surface, springs, knocks, room and birds, all worked out from oscillators and noise. It starts with the first key or touch.
- `src/detail.js`: optional small parts, loaded once you can already drive.

## Checks

- `npm run test:deskride`: the trail checks below, and 44 driving scenarios without a browser, in four parallel parts. Nine of them measure how deep any two things ever sit inside each other.
- `node deskride/tests/rides.mjs`: stance, pulling away, braking, reversing, cornering, a 14 cm drop, a rollover and recovery for all four RCs. `RC=buggy node deskride/tests/trails.mjs` drives the trails with that RC. `node deskride/tests/rcs.cjs buggy` holds its drawn parts against its tyres and against the shape that is felt.
- `node --no-warnings deskride/tests/custom.mjs [rc]`: the table above, 16 mixed set-ups per RC driven and dropped, 144 hard landings that must not fold a suspension arm over, and that standard is exactly as it came. `SET='{"rack":true}' node deskride/tests/rcs.cjs buggy` checks a set-up for overlaps.
- `node deskride/tests/floor.mjs`: 30 more for the room: both ways down and up, falls, each surface, and overlaps.
- `node deskride/tests/beyond.mjs`: 34 more for the shelf, washing, shoes and balcony.
- `node deskride/tests/trails.mjs`: every trail driven from start to finish by a scripted driver without touching a cone, the rules, and each challenge done by driving. `TRAIL=desk` runs one, `TRAIL=rules` the rules.
- `node deskride/tests/sound.cjs`: renders the sound of scripted drives and measures it. Needs Playwright and the site on port 8917.
- `node deskride/tests/match.cjs [2 room | 3 shelf, washing, balcony]`: what is drawn and what is solid are the same shape, everywhere a truck can reach. Needs Playwright and the site on port 8917.
- `node deskride/tests/play.cjs desktop drive|garage|custom|kept|desk|trails`, or `phone|landscape drive|buttons|custom|kept`: real key presses and touches. Needs Playwright and the site served on port 8917.
- `node deskride/tests/camera.cjs [0 desk | 1, 2 room | 3 balcony | 4 shelf, washing, shoes]`: the lens never enters the truck or the scenery. Same needs.
- `node deskride/tests/film.cjs <folder> <scene>`: films a scripted drive frame by frame. `SOUND=x.wav` renders the sound of the same drive.
- `node deskride/tests/load.cjs deskride|lantern desktop|phone 10`: cold download and time to play.

`?dev` on the address exposes `window.DR` for the scripts above.

Surfaces made together share shaders: `surface()` in `gfx.js` gathers up to ten of the same sort into one, so 16 shaders are built before the crawler can be driven, where it used to be 27. On an RC, paint must go by `vN` (the way a panel faces on the car), never `vG` (the way it faces in the room), or panels change colour as it turns. The picture's sharpness gives way only on a device that is truly slow, and comes back; `node deskride/tests/sharp.mjs` checks both.
