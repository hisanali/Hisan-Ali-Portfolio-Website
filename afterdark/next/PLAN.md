# Afterdark master plan

Saved 24 December 2026. This file replaces the phase list. It is the first Afterdark master plan in the repository: an earlier one was looked for and not found (`docs/redesign/plan.md` is about the website and only mentions Afterdark).

## The rule now

**The map is frozen.** Nothing is added to the footprint: no road, plot, room, district or metre of ground. Work goes into making what exists look and behave like a finished place.

- Limit of the walkable and drivable world: **x −908 to 960, z −61.5 to 880** (metres; x runs east, z runs inland from the sea).
- `tests/freeze.test.mjs` compares the whole footprint with `tests/freeze.json` and names anything added, moved or removed. It also walks 720 lines to the edge. The snapshot can only be rewritten by setting `FREEZE_APPROVED` to the reason, and that needs the owner's approval first.
- No Magnific, directly or indirectly. No merge. No production deployment. No paid services.

![Labelled map](docs/map.png)

`docs/map.svg` is the same map, sharp at any size. `node --experimental-default-type=module tools/map.mjs` draws it from the game's own numbers. Everything dashed purple is an idea, not a thing in the game.

## Which game is which

| | Where | State |
|---|---|---|
| Public Afterdark | `/afterdark/` | Live, a separate driving game. Not touched. |
| This rebuild | `/afterdark/next/` | Private branch only. Not linked from the site. |

## What had already been expanded before the freeze

The brief was a 500 m waterfront. Before the freeze it had grown by: Old Town, The Villas, Shati Beach, the Industrial Port, The Marina, Downtown, the Airport, Mountain Road with its lookout, and Sultan Road joining them. In total 25 junctions, 35 roads and 442 plots outside the original street. All of it is kept.

## Coverage checklist

**Works** means driven and walked by a test. **Looks** is judged from pictures at walking and driving distance: *done*, *part* or *to do*.

| Area | Works | Looks | What is still wrong |
|---|---|---|---|
| Harbour road, kerbs, parking bays | yes | done | none noted |
| Promenade, sea wall, rail | yes | done | oil-like stains near the trees are a little dark |
| Harbour beach | yes | part | gulls look like plain V shapes from some angles; umbrella undersides plain |
| Terrace, steps, ramp, kiosk | yes | done | terrace walls are plain stone up close |
| Street fronts | yes | part | shops near you now open onto real furnished rooms (17 trades); further away and upstairs they are still a painted illusion; pane edges are jagged on phones and tablets |
| Flat (interior and front door) | yes | done | large bare wall and floor in the living room |
| Café | yes | part | one chair leg clips; umbrella undersides plain |
| Market | yes | done | none noted |
| Fuel station and shop | yes | done | none noted |
| Mosque, hotel, town gate | yes, outside only | done | shells, no interiors |
| Hero | yes | part | shoulder fold in the robe |
| Pedestrians | yes | part | now jog, sit on the beach, keep shops and work; eighteen faces, eight outfits, two kinds of headwear and differing build, skin and cloth, mixed so a double close by is rare (8 of 459 pairs within 12 m in the test); the scarf and sleeves can still crease oddly |
| SUV and cockpit | yes | part | badges and plates now sit on the body. The two door mirrors and the centre mirror now show the street behind. Still wrong: small glitch at one thumb |
| Opening | yes | part | whole car and player in frame from the first picture, no blank flashes or zoom drift. Still wrong: slower to the first moving frame than before, see README |
| Traffic vehicles | yes | part | number plates; see-through windows, seats, wheel and a driver in every car, often passengers; the steering wheel turns with the front wheels. Their door mirrors show sky, houses and road, drawn rather than the real street behind |
| Traffic signals | yes | part | plain heads, checked at the kerb by day only |
| Old Town | yes | part | lanes, market roof, fort stone and lanterns done in round 18; three rooms to enter since round 19, the other houses are shells; heaviest area to draw |
| The Villas | yes | part | gardens now planted; seen by day and dusk only |
| Shati Beach | yes | part | seen by day only since the change |
| Industrial Port | yes | part | shed sides now have ribs, doors, louvres, gutters and replaced sheets. Still wrong: red hull shows a little above the water |
| The Marina | yes | done | none noted |
| Downtown | yes | part | lobbies now show lifts, art, seats and plants, still a painted illusion with nobody inside |
| Airport | yes | part | terminal ends now have cladding, windows and doors, and the building no longer turns into its far-away stand-in while you stand beside it. Still wrong: the hall behind the glass is an illusion; runway edge jagged from high up |
| Mountain Road and lookout | yes | part | ground now has gravel and worn boulders; slopes now have ledges, layers, cracks and gullies, for the eye only. the road edge is now uneven graded gravel, with rockfalls, thorn and dry grass in clumps. Still wrong: the steepest slopes stay smooth from close up, slight shimmer on far cliffs |
| Sultan Road | yes | part | open ground is now stony pan, sand and wheel ruts, with plants, stones and litter in clumps. Still wrong: the kerb itself is ruler-straight and clean in long stretches |

Rows moved from "done" back to "part" were marked too generously before.

"Done" means it holds up in still pictures by day and by night at walking and driving distance on the software renderer. It has not been judged on a real screen by the owner.

## Rooms, mirrors and rock (24 December 2026)
Footprint unchanged; no new places.
- Black cabin: far slivers of ground divided nought by nought in the bump shading, and one bad dot in the reflections could turn the whole cabin black until the next reflection. Found in about 1 of 25 reflections; none in 158 after the fix.
- Long buildings are now loaded by the distance to their walls, not to the map square of their middle.
- Drawing cost of the mirrors, cockpit view only: about 0.53 million triangles, 268 draws every second frame on desktop; about 0.41 million, 239 draws every fourth frame on phones and tablets. Not timed on a real graphics chip.
- First controllable frame, three runs each, same machine: 5.05 to 5.43 s, against 4.83 to 5.34 s for the build before.
- Not tested on a real phone or tablet.

## Full audit, second round (24 December 2026)

Asked for after the owner found floating badges, unconvincing boats and lifeless places on an iPad.

| Found | Done |
|---|---|
| Badges and number plates stood off the car | measured to the body on the player's car and all seven traffic bodies |
| Driver door had no paint seen from behind | door skin closed |
| Corner trims floated in alleys | missing faces drawn |
| Boats looked like boards | rebuilt: dhow, skiffs, sailing boats, container ship |
| Empty beach, pavements and quays | joggers, people on loungers, shopkeepers, work crews, gulls, goods outside shops |
| Tailor showed a row of identical dolls | dressed figures in robes, cloaks and dresses, with bolts of cloth |
| Bookshop books were blocks | real spines, labels, a cover facing out now and then |
| Every tower lobby repeated one sign | lifts, art, seating and planting vary |
| Mountain roadside was smooth mud, boulders were cut like gems | gravel, worn boulders |
| Balconies hung on plain blocks | sawn timber brackets |
| Port forklifts were stacked boxes | rounded body, gas bottle, mast with rams and chains, tapered forks |
| Cabin black at night | roof lamp with the door open, a dim glow with someone inside |
| People and traffic arrived last | they load right after the car, before the far districts |
| Traffic could queue for good behind someone near the centre line | drivers hoot, wait, then ease past if there is room |

## Pattern and symmetry, third round (24 December 2026)

Reported: everything looks symmetrical, repeated and lined up. Nothing was added to the map; what stands on it was made less regular.

- Buildings: uneven window spacing, sizes and gaps, doors off centre, different storey heights, some blank or altered bays, shutters half open, a repainted floor, roof rooms, tanks and washing. Neighbours differ in roofline.
- Villas: one or two storeys with a lower wing, three kinds of roof, windows on the back and sides.
- Trees: palms differ in height, age, bend and lean, stand singly or in pairs with gaps, and are mixed with broad shade trees. Benches, road trees and parked cars are no longer on a fixed step. Lamps stay evenly spaced, as real ones are.
- Paving: every slab has its own tone, with some replaced ones, and some owners have their own strip outside the door.
- Far copies match the near ones in height, colour, roof rooms and wings; their windows are no longer a grid. They are still painted boxes.
- Triangles on the touch setting, against commit c466312c, in thousands: harbour 483 (was 485), beach 342 (353), old town 961 (992), old lane 1198 (1232), villas 985 (990), port 1010 (1022), downtown 343 (366), 537 (542) on the inland road. Draw calls are 1 to 63 higher per view, most among the villas (585, was 522).

## Hands, clothes and small flaws, fourth round (24 December 2026)

No map change. Fixed in what already exists:

- Steering wheel: the top of its rim belonged to the dashboard and stayed behind when steering, and the wheel turned about a point 4 cm too low. One whole rim now turns about its true centre, with the hands on it. Sun visors and pillar trim cover the torn corners of the roof lining.
- People: rounder fingers and thumb, closed gaps at the back of two heads, collarless robes with a clean hem, cuffs and shirts that match, varied heights and cloth.
- Car: plates bolted on. Traffic cars have shaped seats with bolsters and headrest posts.
- Flat: the rug shows whole (most of it was under the floor), a dining table laid for coffee, a hanging lamp, shoes, coat pegs, a basket, books.
- Cafe: tables, chairs and parasols outside; no balcony across the sign. Air-conditioning units no longer sit on window glass.
- Desert and mountain: bent grass tussocks that grow in drifts, finer tree leaves that cast shadows (full setting), clearer gravel. Runway shoulders. Gull wings.

Both faults listed here at the time, the console slits and the heavy bellies, are corrected in the eighth round below.

## Shops, fifth round (24 December 2026)

No map change. Every trade was photographed close up in at least two shops, by day or at night, and corrected:

- What a shop sells used to depend on the order in which buildings loaded, so it could change when you came back. It now depends on where the shop stands, and no two shops side by side in a building are the same (tested).
- Goods on the pavement belong to the shop behind them, and stay clear of its door where there is room.
- Rooms: half are fitted the other way round; woods, counters, shelves and gaps on them differ; side walls carry pictures, licences, clocks, calendars, meters, panelling, water coolers, cartons, crates and plants. Fruit, bread and sweets are in uneven heaps of different sizes.
- Street paving no longer shows through shop floors.
- Doors: round pulls on studs with a lock; an hours card or OPEN board on some.
- Shops at the foot of the downtown towers were a shallow shelf against a blank board, often with the wrong sign. They are now the same fitted shops as in the souq.

Still to do: you can look into the shops but not walk in.

## Tower entrances and the last regular shops, sixth round (24 December 2026)

No map change. Buildings keep their places and sizes.

- Towers had no front doors: columns ran down across a flat painted hall that was the same everywhere. Each now has a glazed entrance (sliding, swing or timber door), stone piers, an entry panel, and a real hall behind it, fitted as you come near like the shops.
- Halls differ by building: colours, the wall behind the desk (stone, slats, lattice, pictures, metal discs), desk and its place, one to three lifts, gates at offices and banks, seats, columns, lights, post boxes, tenants' boards, plants and odds and ends. Somebody is usually at the desk (tested: every tower has a door and a desk that fits).
- The rest of a tower's foot is stone slabs with plant-room doors and louvres. Canopies come in four kinds and different widths.
- Books: shelves of different widths and heights, piles on tables and floor, printed covers. Phones: uneven pegboards with gaps, loose piles of boxes, different sides. Carpets: rolls leaning in groups, rugs hung at different heights and overlapping, skewed piles.
- Fixed on the way: anything placed after a rug was lifted off the floor by the rug's own height.

Still to do: you can look into the halls and shops but not walk in; the five kinds of wall and three kinds of door do come round again among 36 towers.

## Bedroom, barbers, mirrors and cliffs, seventh round (24 December 2026)

No map change.

- Bedroom: a slept-in bed with a thrown-back quilt, throw and pillows; bedside table, wardrobe left ajar with clothes in it, chair with clothes over it, basket, rug, slippers, wall hanging, pictures and a dishdasha on its peg.
- Barbers: every one of the eleven is fitted differently. Four styles of mirror, chairs at different angles and heights, one leant back or with a cape over it, hair on the floor, a bench, odd chairs or a settee to wait on, and in wide shops a basin, a trolley and a table or mirror stand in the middle.
- Traffic: the door mirrors of all seven kinds reflect a street.
- Cliffs: fine detail fades out before it is smaller than a pixel. Flicker from a moving camera fell by about a quarter to two fifths in five views.
- Found on the way: boulders beside the mountain road hung off the steep slopes. They now follow the rock that is drawn.

Still to do: traffic mirrors do not show the actual cars behind; cliffs still flicker a little. In test pictures a faint row of dots can cross walls at exact eye height: far, edge-on coast drawn with a wrong depth. It is probably the software renderer used for testing, but has not been checked on a real device.

## Paint, cabin roof and build, eighth round (24 December 2026)

No map change. Fixed in what already exists:

- Traffic: the blurred dark patch painted behind each door handle is gone; the real hollow there is shaded by its depth. The off-roader's side strip is one colour.
- Car: a whole overhead console with reading lamps, a switch and a glasses lid closes the slits that showed the sky. Windscreen pillars have a moulded cover in the lining's cloth, in place of a black lump and a torn edge.
- People: a full figure is fullest at the navel, about 5 cm at most instead of 8.5, and cloth hangs from there to its hem. The shading follows the shape. Few men are near the full figure, and age counts. The speckled light line along sleeves was the inside of the cloth lit from the wrong side.

The plate bolts and the traffic seats listed here at the time are corrected in the ninth round below.

## Traffic cabins, plates and cliffs, ninth round (25 December 2026)

No map change. Fixed in what already exists:

- Traffic cabins: a flat sheet at window height closed off every car and hid the people from the chest down, with a second crude wheel, dials and seats behind it. Nearby cars now open up to shaped seats, a one-piece rear bench, a full dashboard, door linings and a floor. The van has its two rear rows. Beyond 42 m (26 m on touch) the old simple cabin stays.
- Drivers: hands rest on the wheel. They floated beside it, because the wheel was just out of reach and turning the head swung the shoulders.
- Number plates: bolts sit in blank yellow at the ends, clear of letters and border. The rear plate leans with the boot lid.
- Cliffs: small stones and the edges of dark streaks fade by their size on screen. Rock that visibly flickers fell by 57 to 73% in five views. Far pebbles are fainter as a result.

Still to do: traffic mirrors show a drawn street, not the cars behind; the skyline and larger stones still flicker slightly; drivers' fingers lie on the rim and do not close round it; the row of dots noted in the seventh round is not checked on a real device.

## Roadsides, tenth round (25 December 2026)

No new land, roads or buildings. Only ground that was already there was dressed (`src/verge.js`, `src/surface.js`).

- Sultan Road and the open sand: the yellow is gone. Pale sand and darker stony ground now meet in uneven patches, with pebbles close up and faint wheel ruts along the road. Sand lies over parts of the kerb. The strip beside the kerb, which was empty, has weeds, stones and a little litter.
- Mountain Road: the hard ribbon beside the tarmac is now a gravel edge of varying width with a low broken ridge. Loose rock lies in falls that spread downhill, and thorn grows in groups.
- Grass blades are thinner and bend. Stones have broken faces and no two are turned alike.
- None of the new pieces blocks a car or a walker.
- Cost in the software renderer, against the ninth round: about 10% more time per frame on open sand (about 20% at touch quality) and 12% more on Mountain Road. The waterfront street is within the measuring noise. Start-up is unchanged at about 4 seconds, and the program file is about 4.5 KB larger when compressed.
- Cliff flicker is 4 to 9% higher than in the ninth round.

## Gathering places, billboards and flex, eleventh round (25 December 2026)

Owner's direction: leave clean things clean; more places, billboards, flex banners and things that make the world feel real. All of it stands on sand that was empty inside the frozen outline. No road, junction, plot, district or edge changed.

- [x] Six places: night market with seven stalls, tables and a food trailer; sand football pitch with floodlights; karak stop with parked cars; roadside melon stall; tyre yard; building site behind printed hoarding.
- [x] Football: two sides chase a ball that rolls, bounces and scores. The player can kick it on foot. Open early morning and late afternoon to late evening. Players have no kicking animation of their own yet.
- [x] Twelve billboards with invented brands, lit at night, one torn. Flex banners and bunting over the corniche, pennants on lampposts, banners on some warehouses. Cloth moves in the wind.
- [x] Trodden sand and tyre tracks fade out with no hard edge.
- [x] Food and drink can be bought at seven sellers: juice, mishkak, fruit, dates, the food trailer, the karak stop and the melon stall. Prices match the painted signs. Somebody has to be there: stalls shut from midnight to 9. Each thing is modelled in the hand and gets smaller as it is eaten.
- [x] Counters of the juice stall, the grill, the trailer and the karak stop dressed with real things in place of plain blocks (jugs, trays of skewers, kettles, sauce, tins).
- [ ] Buying ends at food and drink. Robes, toys and lamps are for looking at.
- [ ] Frame time in the market is 35 to 40 per cent above the same ground when it was empty (software renderer, desktop and touch). The street is unchanged. Real phones not measured.

A test in `tests/freeze.test.mjs` keeps the places and hoardings inside the map and off roads and buildings.

## Hands, joints and the handover, twelfth round (25 December 2026)

Owner's report: hands, folds and joints look bad, and the shoulder breaks. All people share the fix, the player included.

- [x] Shoulders: the collarbone now moves with the arm, and extra helper bones carry the cloth and skin round the shoulder, elbow and wrist. Before, one bone turned and the mesh folded over it.
- [x] Fingers: every finger has its own three joints and closes round what it holds. Men and women have their own skeleton proportions.
- [x] Sleeves: loose sleeves hung to one side of the arm and showed as a hump at the elbow. They now sit round the arm.
- [x] The thumb goes round cups, bottles and fruit. It used to stick up beside them.
- [x] Palm: the dark patch at the base of the player's thumb was a fault in the skin pictures (`tools/palm.py`).
- [x] The seller brings the food up, holds it out, and the player reaches over and takes it. It works at all seven stalls and at the café, mart and fuel shop tills. Gifts go straight into the bag.
- [x] Food reaches the mouth instead of stopping below it.
- [x] The player was drawn at the far corner of the map for one frame when an action ended. Fixed.
- [x] Raised arm: the dark crumple in the player's armpit was shade painted into the shirt pictures for a hanging arm, which opened into stripes when the arm went up. The cloth under both arms is evened out in the colour and crease pictures (`tools/armpit.py`), and the shoulder's bend is spread over more of the shirt.
- [ ] Finger joints and helper bones run only for people near the camera. Fingertips of passers-by are blocky at very close range. A raised arm no longer shows a dark, crumpled armpit (see below), but the cloth does not yet pull into new creases as the arm lifts.

Cost against the round before, software renderer: frame time within 3% on the street and in the market, at both quality levels; start-up about 4.0 s in both (three runs each). People files grew by 26 KB in total.

`tests/handover.cjs` buys at every counter in a browser and checks that the hands meet and nothing jumps.

## Livelier streets, thirteenth round (25 December 2026)

Owner's direction: more places, shops, billboards and flex inside the map as it stands. No road, junction, plot, district or edge changed.

- [x] Shops in the ground floors of most blocks of flats in the marina, harbour and downtown, where the street wall used to be blank. Which bays, how wide and which trade differ from block to block; some blocks have none and some bays stay windows. Goods stand outside some of them.
- [x] A second sheet of drawn prints (`src/prints.js`), all invented brands: four tall building cloths, two wide boards, eight projecting shop signs, four posters, eight balcony strips.
- [x] `src/adverts.js`: 31 big adverts on towers, blank gables, back walls and roofs, placed so the same picture is never close to itself; small signs over shop doors; cloths tied to balconies; bills pasted on side walls. Boards, tower cloths and shop signs are lit at night.
- [x] Five more places (`src/places.js`): kiosk with tables and swings behind Marina Drive; food trucks, a screen and a bill pillar between the downtown towers; car hire by the airport road; plant seller behind Harbour Street; tea under the palms in the old town. Four of their counters sell food and drink.
- [x] 97 cars left at the kerb in the districts, clear of the walking line, crossings, lamps and trees.
- [x] Traffic: a turning bus could brush the nose of a car waiting at the junction (up to 9 cm, in about a third of random runs, there before this round). Cars now wait 2.5 m further back. A driver turning a corner also missed a crossing just past the bend and could pass 25 cm from someone on it; drivers now look round the corner. In 36 random runs cars never came closer than 18 cm to each other or 1 m to anyone crossing.
- [x] Cost, against the last build on the same machine with software drawing: download 435.8 to 452.2 KB compressed (+16 KB); first control 3.8 s then, 3.9 s now (middle of three); frame time level on the first street, the market, Marina Drive and the towers, 14% higher in the food-truck square, 20% higher at the courtyard kiosk.
- [x] Hand-over tried at every stall and truck, the four new ones included: all pass. Sofa-to-cafe trip passes, 158 s.
- [ ] The kiosk swings and slide have no children on them and cannot be used. Hire cars cannot be hired. The plant seller sells nothing.
- [x] The big paved courts behind the blocks: see the fourteenth round.

## Courts behind the blocks, fourteenth round (25 December 2026)

Owner approved filling the empty courts inside the map as it stands. No road, junction, plot, district or edge changed; `tests/freeze.test.mjs` confirms it.

- [x] Nineteen laid-out places in the courts (`src/courts.js`), none a copy of another. Marina: residents' car park with shade sails, ball court, washing lines, small garden, bin store. Harbour: cricket strip, vegetable plots, card tables under the trees, joiner's yard, delivery riders' corner. Downtown: staff and visitor car parks, lawns, fountain garden, taxi rank, chillers and kitchen yard, exercise frames, maintenance corner. Port: small boats up for repair.
- [x] People in them by time of day, and cars parked in the bays.
- [x] Back walls of blocks of flats that face a court have kitchen balconies: walled or railed, with washing, boxes, tanks and blinds. Which column, and what is on each, differs by block.
- [x] 141 loose things along the walls and out on the paving (planters, bikes, drums, reels, bins, benches, cones, pallets), clear of doors, cars, trees, people and roads. The benches can be sat on. 350 marks on the paving: worn tracks, covers, drains, spills, weeds.
- [x] Looked at up close and fixed: lawns that read as green domes, washing cut as plain squares, thin hedges, an open-ended cloth on a covered car, a torn sail through a car, gaps in the screen by the chillers, black paving patches, and a black hole in the stern of the small boats (there since they were built).
- [x] New check: cars, trees, people and loose things in the courts keep clear of one another, of buildings and of roads.
- [x] Cost: against the last build on the same machine with software drawing: download 452 to 473 KB compressed (+21 KB, `gzip -9`); first control 3.9 s now, 4.0 s before (middle of three). Frame time, last build then now: Marina Drive 309 and 326 ms, Marina court 272 and 307, garden court 220 and 388 (bare paving before), fountain garden 424 and 526. Soft worn patches were first drawn with far more faces than they needed; cutting them halved the gardens' triangles.
- [x] Ball court and cricket: played since the fifteenth round.
- [ ] Exercise frames: people only stand by them. The taxis cannot be hired.
- [ ] Backs of the glass towers are still one repeated wall. Balconies are only on flats that face an open court.

## Games people play, fifteenth round (25 December 2026)

Owner approved making the ball court and cricket players play. Nothing on the map changed. All motion is drawn from numbers in `src/moves.js`; no outside motion, models or services.

- [x] Basketball, two against two at the east hoop, 15:30 to 23:00: dribbling, passing, guarding, set shots, lay-ups, rebounds, ball taken back out after a change of side. The ball meets the ring, board, post and fence.
- [x] Cricket on the Harbour strip, 15:00 to 19:36: run-up and bowling, a bounce, four strokes, fielders who chase, pick up and throw in, a keeper, and runs when the ball goes far. Three or four fielders by quality level.
- [x] Beach football: passes, shots and clearances are now kicked with a swing of the leg. Short touches on the run have no swing of their own.
- [x] Looked at in motion from close by, high and touch quality, day and evening; fixed: a kick that lifted the knee like a march, ragged seams on the basketball, an open end on the bat, players standing inside one another during a lay-up.
- [x] New check `tests/play.cjs <hoops|cricket> [minutes] [quality]`: play never stalls, the ball stays in, players stay at least 0.3 m apart, planted feet do not slide. Last build: 12 minutes of basketball and 4 of cricket, closest 0.60 m and 2.22 m.
- [x] Cost, against the last build, software drawing: download 473 to 492 KB compressed (+18 KB); first control 3.9 s in both (middle of three). Frame time old and new, high: ball court 508 and 469 ms, cricket 514 and 541, beach 432 and 437. Touch: 291 and 296, 330 and 325, 316 and 312.
- [ ] Players wear ordinary shirts and trousers, not sports kit. Nobody is ever out in cricket. No blocks or steals in basketball. You can walk among them and nudge the ball, but not join in.

## Light, colour and Oman, sixteenth round (25 December 2026)

Owner asked for "more Oman feel" and said the whole game had bad colour grading and ambience. The map and its bounds did not change. Everything is drawn in code.

- [x] One film curve and colour balance for the whole picture (`src/grade.js`): cool shade, warm light, bright things keep their colour. Haze is mixed in as light, warm towards the sun, instead of grey over the top.
- [x] New sky, sun, moon and evening colours, softer clouds, darker nights with a glow round each street lamp.
- [x] Driver's view: the windscreen no longer browns the street, and the cabin is lighter.
- [x] New inside the old bounds: hill fort with flag and lookouts, incense burner monument, four sea-front shelters people sit in, a drinking fountain, a coffee pot monument, and a palm garden with a water channel, cistern, plots, jars, drying dates and lanterns.
- [x] Eight goats (six on touch) that graze, walk and move away from you, a donkey and two camels.
- [x] More robes and abayas in the old quarter and by the souq. Incense smoke. Oud and goat sounds, made in code; nobody has listened to them yet.
- [x] Looked at from 06:00 to 21:00, in haze, dust and rain, on high and touch quality; the four interiors by day and night. Fixed: purple evening shade, dark garden, white bands on goats' legs, stray straps on the camels, blurred rugs.
- [x] Checks: drive, freeze, map, motion, traffic, game, content policy, six screen sizes, handover at every stall, the full trip, basketball and cricket all pass.
- [x] Cost against the last build, software drawing: download 492 to 510 KB compressed; first control 4.2 to 4.4 s (middle of three). Frame time old and new, high: ball court 409 and 419 ms, cricket 493 and 466, beach 451 and 480, waterfront 312 and 323, palm garden 545 and 572. Touch: 279 and 291, 321 and 318, 312 and 326, 188 and 201, palm garden 249 and 294.
- [ ] No call to prayer: it needs a real recording. The animals cannot be touched or ridden.

## Light and materials, seventeenth round (28 December 2026)

Owner asked for production-quality 3D: instancing, physically based materials, reflections, bloom, volumetric light, colour grading, and quality that adapts to the machine. The map and its bounds did not change. Everything is made in code.

- [x] The picture is now drawn in high range with 4x smoothing and finished in one place (`src/lens.js`): eye adaptation, soft glow on real light sources only, contact shade in corners, reflections of what is on screen, haze lit by the sun with shafts through palms, then the film curve.
- [x] Reflections follow the angle and the roughness: wet ground and puddles, sea, polished floors, car paint and glass. Wet streets draw out the lamps. Shop glass on foot reflects the street around the player.
- [x] Shadows in three pictures (`src/cast.js`): moving things every frame, the still street kept and redrawn only when the player or the sun moves on. Sun shines through leaves and cloth.
- [x] Relief, stains, dust, scratches and smudges on walls, stone, roads, sand, metal and plain surfaces (`src/surface.js`).
- [x] Gravel, fallen leaves and tufts scattered round the player by instancing (`src/scatter.js`), tufts move in the wind; dust in the sunlight on desktop.
- [x] Quality adapts by itself: touch starts light, desktop starts full; effects go first, then sharpness, and they come back when there is room.
- [x] Fixed on the way: shops west of the map centre had colourless goods, all one shape (the random numbers failed on negative seeds). Packets have labels.
- [x] Looked at by day, dusk, night, rain, haze and dust, on both qualities, plus the rooms, car and cabin.
- [x] Toned down after comparing with the old build: plaster that looked blistered, and nights that had become darker.
- [x] Checks on the final build: drive 9, freeze 6, game 1, map 7, motion 18, traffic 10; both content policy runs; six screen layouts; food hand-over at the stalls, tills and odd spots; the whole trip from sofa to cafe chair with no cut; three-minute basketball and cricket runs.
- [x] Cost against the last build, software drawing: download 510 to 523 KB compressed; first control 4.7 to 5.2 s (middle of three), after the effects were moved to load behind play. Frame time old and new: ball court high 530 and 535 ms, touch 404 and 399. Waterfront, measured before the last shadow saving: high 312 and 307, touch 237 and 236.
- [ ] Not measured on a real graphics card or phone: 60 frames a second is a target, not a result. Relief on walls and ground is desktop only. Moving things more than about 12 m away on foot (24 m when driving) cast no sun shadow. Reflections only show what is on screen. Generated textures are not GPU-compressed. Seams show in the car seat from very close.

## The old quarter, eighteenth round (28 December 2026)

Old Town only. No new land, roads, plots or junctions; its footprint and lanes are where they were.

- [x] Stone floors with an off-centre drain in most lanes; some keep their worn concrete.
- [x] A covered stretch of market: poles, mats and cloth overhead, hanging baskets, pots, cloth and herbs, eight hanging lanterns.
- [x] Four rooms built across the lanes on beams, and six stone arches between houses.
- [x] Five stone seats by the walls, with robed people sitting on four of them from morning to midnight.
- [x] Iron lanterns at uneven spacing on the houses, instead of an even flood of light: pools of light with dark between them.
- [x] The fort: patches of field stone where the plaster has gone, beam holes, rust streaks, a less yellow colour, two lanterns.
- [x] Nothing hangs across a lane where something is now built over it; one seat moved off a doorway; the camera stops under the roof and rooms.
- [x] Looked at by day, dusk, night and in rain, on the desktop and touch settings.

- [x] Checks on the final build: drive 9, freeze 6, game 1, map 7, motion 18, traffic 10; both content policy runs; six screen layouts; food hand-over; the whole trip from sofa to cafe chair with no cut; three minutes each of basketball and cricket.
- [x] Cost against the last build, software drawing. Download 523 to 528 KB compressed. First control 6.6 and 6.4 s (middle of three, no real change). Frame time beside the fort: high 348 to 426 ms, touch 304 to 363 (about a fifth more); under the market roof about 12 to 17% more. Most of it is the stone floor and wall surface.
- [ ] Not measured on a real graphics card or phone. Houses here are still shells with no rooms to enter.

## Rooms in the old quarter, nineteenth round (28 December 2026)

Three houses that already stood in Old Town now have a room behind the door. No new land, roads, plots or junctions; the freeze test is unchanged and passes.

- [x] Halwa kitchen on the market lane: fire under copper pans, a cook stirring, soot on the wall, a counter that sells halwa, coffee, dates and bukhoor, a bench to sit on.
- [x] Family sitting room near the fort: mattresses and bolsters on low benches, rugs laid askew, coffee tray, dowry chest, wall niches, water jar. Three places to sit, a robed man already there.
- [x] Old silversmith: glass counter, khanjars, coffee pots, chests, a craftsman at his bench. Sells a ring, a bangle and a small coffee pot as gifts.
- [x] Thick walls with real openings: you see in from the lane and out from the room. Double doors swing in for the player, not for every passer-by, and never shut on the camera. From far off the houses show shut doors.
- [x] Also mended: people no longer fill the screen when the camera passes through them; gulls stay out of rooms; less yellow haze round indoor lamps at night, in every room.
- [x] New check, `tests/rooms.cjs`: from the lane through each door to a seat or counter and out again, on inputs alone.
- [x] Checks: drive 9, freeze 6, game 1, map 7, motion 18, traffic 10; both content policy runs; six screen layouts; hand-over at both new counters; hoops and cricket. The sofa-to-cafe trip failed once because guests held every chair it tried; it now tries more of the cafe's chairs and passed three times out of three.
- [x] Cost against the last build, software drawing. Download 528 to 542 KB compressed. First control 5.4 to 5.7 s (middle of three). Frame time in the lanes: no change (617 and 610 ms high, 625 and 614 touch). Each room is built the first time somebody comes within 72 m: 70 to 110 ms, once, spaced apart.
- [ ] Not measured on a real graphics card or phone. The cook's paddle does not move with his hands. The other houses are still shells.

## People at work, and Omani dress, twentieth round (29 December 2026)

Why the dress looked wrong: the long robe was a Gulf one (stand-up shirt collar, button strip), the caps were plain and too big, the turbans looked like rope, and the men wore black town shoes. No new land, roads or buildings; the map stays frozen.

- [x] Dishdasha: round neck without a collar, embroidered edge at the neck, a short bound opening, the scented tassel (furakha), embroidered cuffs. Seven braids, chosen to suit the cloth.
- [x] Kumma: closer to the head, eight stitched patterns. Massar: flat overlapping wraps of paisley wool with a border and a loose end, eight colourways. People near each other avoid the same one.
- [x] Leather sandals for men in a dishdasha. Women's dresses have embroidered cuffs, hem and trouser ends; abayas have a worked cuff.
- [x] All patterns are drawn by our own code (`tools/people/omani.py`); nothing generated or bought.
- [x] The cook stirs with both hands and his back, the silversmith hammers a bangle and holds it up to look, one guest sips coffee and talks with a hand, one turns prayer beads, two sellers wipe a counter and polish silver (`src/craft.js`). They look up when you come near.
- [x] Mended on the way: the silversmith's right arm and hammer were not drawn at all; the cook's paddle went through his back; idle hands sank into laps.
- [x] Mended: on a walking woman the trouser legs came through the front of the long shirt. The shirt now hangs from the legs, and drapes over the knees when she sits.
- [x] Measured old against new, software drawing: touch 426 / 426 ms a frame; high 569 / 581 and 537 / 549 (one run of three gave 575 / 720). First control in three runs each 4.8 to 5.0 s / 4.7 to 5.6 s. Game download 542 / 547 KB. The people picture, which loads after control, 562 / 834 KB (small one 174 / 259 KB).
- [ ] The player still wears their own clothes, not a dishdasha. Nobody wears the khanjar, bisht or carries a cane yet.
- [ ] Patterns shimmer or blur into plain colour from across a street, as on a real cloth but sooner.

## Omani dress again, twenty-first round (30 December 2026)

The owner: "Still omani dresses in game are not perfect and real". No map change, no outside generator: every fold, thread and pattern is computed by `tools/people/omani.py` and `folds.py`.

- [x] Dishdasha: real folds (pulls at the armpit, creases at the elbow, bunching at the cuff, falls in the skirt), wider sleeves, a close round neckline, a narrow short slit, a smaller tassel, trims mostly white on white, cotton that is not pure white.
- [x] Kumma lower and softer with stitching in relief; massar lower, tighter and pleated. Every dishdasha in the old quarter now comes with one of them.
- [x] A silver khanjar on its belt for some elders, moving with the body when they walk and sit.
- [x] Women: the dress falls to mid shin over narrow trousers, with printed sprigs, a worked border, front and cuffs, in stronger colours; the head cloth has its own folds, print and a fringe in its own colour. Abaya: folds in the sleeves and skirt.
- [x] Mended on the way: the thread at a neck was chosen as if no robe were white; bright trims were too common.
- [x] Looked at standing, walking, strolling, sitting, talking, on the phone, at work and in the lane, on both quality levels.
- [x] Checks: 51 rule tests, six layouts, rooms, tills, whole trip, touch, page security.
- [x] Measured on a software renderer, old against new: old quarter 231 / 231 ms (high), 169 / 167 ms (touch); start-up to control 3.4-3.6 s for both. Added download after control: about 350 KB (desktop) or 120 KB (touch).
- [ ] Outstanding: no bisht or cane; abaya head cloth is still flat in front; the player does not wear Omani dress; not seen on a real phone or graphics card.

## Actual drives (24 December 2026)

- Every road both ways: 35 roads, 20.9 km, 99.9% of 1,422 lane marks reached, no knocks. All of Sultan Road was covered.
- One continuous route through every district: 7.5 km, 10.7 minutes, no knocks.
- Lookout: top at 60.0 m, steepest body pitch 8.1°, no frame off the ground. The road stays within a 12.5% grade.
- These limits had been loosened at one point to let the tests pass. They are strict again, and the road itself was fixed.

## Other outstanding issues

- One set of figures from a real iPad, on commit `4a261600`: control after 3.59 s, 809 KB by then, 4,116 KB in full, 60 frames a second, 330,000 triangles in 116 draws at 2560 x 1782. This version has not been measured there. No phone has been measured.
- Loading against Lantern Quarter, software drawing, two runs at each of two sizes: control after 4.0 to 5.0 s against 19 to 22 s, 798 to 814 KB against 9,618 KB. This is slower than the 2.2 to 2.4 s and 615 KB before the car was rebuilt, and the first moving picture comes later still (about 8.5 s against 5.4 s), so the start is the next thing to bring down.
- The full audit added people, boats, goods and planting, and that costs drawing time. In two matched views on the light setting, triangles went from 464,000 to 649,000 and from 253,000 to 391,000, shadows included. Whether the iPad still holds 60 needs its own Figures screen.
- Shops close to you are real rooms. Further off, and upstairs, windows are painted illusions.
- Only four interiors exist. Every other building is a shell.

## Commit

The freeze is commit `529cfb23`. `git log -- afterdark/next` gives the latest.

## Order of work

1. Original waterfront and the flat, car, café route. First pass finished.
2. People, clothing, vehicles, cockpit and traffic, wherever they appear on that route. In progress.
3. The other areas, one at a time: Old Town, Marina, Shati Beach, Villas, Downtown, Port, Airport, Mountain Road, Sultan Road. First pass finished; the "part" rows above come next.
4. Only after approval: anything in the next two sections.

## Deferred

Phone, directions, money and jobs. Missions, properties, customisation, more vehicles. Private two-player. None of these is started, except the small set of things already in the save (money, food, fuel, clothes, time, weather, place).

## Real Oman: Al Ma'bela, block 1

Approved and built as a second place; the Muttrah map stays frozen and unchanged. The plan is in [docs/oman-master-plan.md](docs/oman-master-plan.md), and [docs/mabela-checklist.md](docs/mabela-checklist.md) says building by building what is known and what is a guess.

- [x] 600 x 600 m on the real streets and 207 real building outlines, turned to follow Halban Street.
- [x] Bella Bathwares Mabellah outside from photographs; a showroom to walk into (inside approximate).
- [x] Hotel apartments, mosque, shop rows, workshops with open bays, sheds, homes with yards, planted roundabout.
- [x] Traffic and people on the real junctions: two minutes at three corners with no contact.
- [x] Places button: drive between Muttrah and Al Ma'bela. It takes 50 minutes of game time and 7 litres, and the save carries across both ways.
- [x] Fixed for both places: the picture was black until the first light effect had loaded.
- [ ] 178 of 207 buildings have approximate fronts, because no photographs of them were found. Twenty-one more are matched only where they were seen.
- [ ] Not measured on a real phone or graphics card.

Loading, software drawing, compressed, one run at each of two sizes: Ma'bela can be played after 3.8 and 4.6 s with 0.9 MB; Muttrah 4.8 and 5.4 s with 1.0 MB; Lantern Quarter 19.0 and 18.2 s with 7.1 MB. Without a graphics card the last details arrive after about two minutes in Ma'bela and longer in Muttrah, the same as the version before; frames there take about 0.4 s, so 60 frames a second is still unproven.

### Shops, boards and names, both places (30 December 2026)

No map change. Every name here is invented except Bella Bathwares and Water Studio.

- [x] Al Ma'bela: 120 different shop boards in Arabic and English, eight layouts, ten open typefaces, with worn and new ones. About 700 shop fronts; no board is used more than nine times, apart from "Shop for rent", and the nearest two of the same name are at least 30 m apart.
- [x] Muttrah: its 40 boards redrawn the same way, and the direction signs made into blue Omani-style road signs, Arabic and English.
- [x] Phone numbers on boards are one digit short on purpose, so nobody real can be called.
- [x] 18 new kinds of fitted shop: tiles, bathroom ware, building materials, electrical, paint, groceries, laundry, furniture, car parts, offices, toys, printing, optician, gym, butcher, flowers, aluminium, coffee. All 34 kinds were built at 26 sizes each without a fault.
- [x] Window cards, sticker strips and goods on the pavement suit the trade, and nothing stands across a door. Workshops differ between cars, metal and wood.
- [x] Fixed on the way: a missing fence post in the marina quarter that gave a drawing error.
- [x] Loading, software drawing, compressed, one run at each of two sizes: Ma'bela playable after 4.3 and 5.2 s with 1.1 MB; Muttrah 5.1 and 6.3 s with 1.2 MB; Lantern Quarter 21.5 and 18.0 s with 7.1 MB. A frame in Ma'bela takes 0.40 s, against 0.37 s before; still no measurement on a graphics card.
- [ ] Muttrah's shop names are still ours. Around Bella they are now the real ones, see below.
- [ ] Muscat's rules on board sizes and lighting were not found in full.

### Real neighbours around Bella (30 December 2026)

- [x] 102 real shops stand on the front nearest their own map pin; no invented shop name is left in Al Ma'bela. The hotel board is the hotel's own.
- [x] 15 buildings that our open map lacked but the shops' pins proved. Their outlines are approximate.
- [x] Boards fill the whole panel over a front, as in the photographs, and are drawn by us in plain letters. Dust, water streaks, blown sand and blank panels in place of new ones.
- [x] A front nobody could be found for has a shutter or dusty glass and no words.
- [x] 59 node tests, all browser, room, till and trip tests pass. Load 4.3 s open and 5.3 s on 4G for 1.2 MB, as before. Frame time with software drawing went from about 395 to 432 ms. Not measured on a real phone or graphics card.
- [ ] Google Street View pictures could not be opened from here. Public shop photographs and map pins were used instead.
- [ ] Shops marked `n` in `src/mabela/names.js` have a real name and place, but their front was not seen.
- [ ] Which bay of a building a shop has is the nearest one to its pin, not surveyed. A few shops share crowded walls and sit some metres off.
- [x] The owner confirmed on 30 December 2026: the neighbours' real names stay on the public preview.
- [x] Outside the shops, from customers' photographs (`src/mabela/fore.js`, `outside.js`): Darbar's grass carpet, lit gate and tables; Mezza's orange umbrellas, ivy fence and leafy gate; Bani Gala's dish pictures, bulbs and railing; the Syrian grill's green steps, picket fence and awning; Hassan's brick arch and old machines; the stacked coolers at Used AC; the raised walk at Al Rokn; steps at Glass Solutions, City Lock and Al Rahi. Fences, tables and steps are solid; cars keep off. Depths are fitted to our street and are approximate.
- [x] Traffic: with other random runs cars could overlap at junctions, which the single tested run had hidden. Fixed: buses swing clear, cars stopped inside a junction are seen, short links are entered slowly. Four runs are tested now, twenty were checked.
- [x] After this step: 63 node tests, all browser, room, till and trip tests pass. Load 4.2 s open and 5.3 s on 4G for 1.2 MB; a frame with software drawing 386 ms. Not measured on a real phone or graphics card.
- [ ] No full-length bus in Al Ma'bela for now: it cannot get round the split roads at the roundabout without crossing the other lane.
- [ ] Left out: Darbar's flag stickers (the Omani flag carries the state emblem).
- [x] Mosque near Bella rebuilt from two photographs (December 2024) and the open map: turned to its true angle, tiled bay, minaret, women's prayer room, stone-faced block, planted beds, STOP sign. The earlier guessed court wall, palms, rubble and lamp are gone.
- [x] Bella's grey side, grey front, stair tower and roof room rebuilt from two photographs: true panel seams, deep white-framed windows, vent, roller shutter, side entrance, turrets. Back and north walls still approximate.
- [x] The hotel's west and north sides follow the same photographs. The shop row beside the mosque added.
- [x] Measured after the mosque: Ma'bela opens in 4.27 s (5.05 s on slow 4G), 1.2 MB; 358 ms a frame in software drawing, no graphics card (386 before). 64 logic tests, six screen sizes, rooms, tills and trip pass.
- [x] Shop row across the road from Bella rebuilt from photographs: steel, Core Lighting, tiles, East Royal, Aksu, Al Omda, City Lock, with raised letters, goods outside and City Lock's fitted shop.
- [x] Next shops along the street rebuilt from photographs: Al Rokn, Glass Solutions, Golden Lights, Pearl and Coral, Jazeera Paints, Sanad and the marble shop, and the block beyond Al Rokn.
- [x] The road from the mosque down to the roundabout: ten more buildings rebuilt from photographs (Mamlkah, Dynamic and its neighbours, the bakery, the butcher, the fish shop, Ghazal, the electronics repairer, Dr Volt, UltraTech, Al Itifaq). Parts nobody photographed stay shut and unnamed.
- [x] Beyond the roundabout: Iron Dune, the used-parts yard, Abu Muhannad Spare Parts, Irfan and the gear shop rebuilt from photographs. Workshops are lit inside after dark.
- [x] Capital Marble, AFAQ, Murjan and NAMAL rebuilt from public photographs (`src/mabela/row5.js`); neighbours without a picture are named and marked approximate
- [x] Measured for that row, headless on a software renderer: ready to move in 5.09 s against 5.10 s before (open line, two and two runs) and 6.11 s against 6.08 s (4G), 1,271 KB against 1,247 KB; one frame at Capital Marble 355 to 360 ms against 342 to 359 ms. Shop lettering in this and three earlier rows is now painted after the player can move; before that change the new row cost about half a second. Not measured on a real phone or graphics card
- [x] AR Auto Service with its neighbour Al Arkan, the American Centre and Al Awami rebuilt from public photographs (`src/mabela/row6.js`), compared side by side with them; AR's picture is from January 2020. What no picture shows is marked approximate
- [x] Measured for these, headless on a software renderer: ready to move in 4.9 to 5.3 s, before and after alike (open line, three runs each), about 6 s on 4G, 1,280 KB against 1,271 KB; one frame in front of AR Auto 338 to 353 ms before, 341 and 347 ms after (two runs each). 64 logic tests, six screen sizes, rooms, tills and trip pass. Not measured on a real phone or graphics card
- [x] Beautiful Touch and Khalid Al Sawafi rebuilt from public photographs (`src/mabela/row7.js`), compared side by side with them by day and by night. Al Sawafi has no outline on the open map: its place is the map pin, its size and the house beside it are approximate
- [x] Shop signs that stayed dark after sunset now light up: Capital Marble, Murjan, AR Auto and Abu Muhannad among them
- [x] Measured for these, headless on a software renderer: ready to move in 5.6 to 5.9 s against 5.5 to 5.9 s before (open line, three runs each), 6.6 to 6.9 s against 6.5 to 6.8 s on 4G, 1,290 KB against 1,280 KB; one frame in front of Beautiful Touch 383 and 419 ms against 384 and 410 ms (two runs each). 64 logic tests, six screen sizes, rooms and tills pass. The Muttrah trip failed once and then passed three times in a row; the test drive had taken 196 s instead of about a minute, cause not found, and Muttrah's code was not changed. Not measured on a real phone or graphics card
- [x] Measured after these shops: Ma'bela opens in 5.0 s (5.7 s on slow 4G), 1.2 MB; 392 ms a frame in software drawing against 416 before at the same spot, two runs each. 64 logic tests, six screen sizes, rooms, tills and trip pass.
- [x] Existing fronts put beside their photographs again and corrected; daytime glass no longer glows. From now on exteriors only. Measured against the version before: start-up 7.8–8.8 s (6.9–8.8 before), slow 4G 8.6–9.7 s (7.8–9.3 before), 1,358 KB (1,333 before); 418–445 ms a frame in software drawing (414–526 before). 64 logic tests, six screen sizes, rooms, tills and trip pass. Next: Road 10, outsides only.
- [x] Fourth stretch: both sides of Road 10 (`src/mabela/row10.js`), outsides only, drawn beside public photographs; 52 more real building outlines. Measured against the version before, headless on a software renderer, three runs each: start-up 7.6–9.5 s (7.1–7.8 before), slow 4G 9.0–9.1 s (8.4–9.3 before), 1,370 KB (1,358 before); 461–462 ms a frame near Bella (423–438 before, two runs each). 64 logic tests, six screen sizes, rooms, tills, trip and the west, south and `tests/road10.cjs` walks pass. Not measured on a real phone or graphics card
- [x] Fifth stretch: Road 10 inland to the big junction (`src/mabela/row11.js`, `inland.js`), outsides only, measured in one public drone photograph and drawn from the same camera to compare. Against the version before, headless on a software renderer, three runs each: start-up 7.4–8.1 s (6.8–7.8 before), slow 4G 8.0–8.6 s (8.4–8.9 before), 1,383 KB (1,370 before); near Bella 387–442 ms a frame (402 before, one run read), in the new stretch 208–217 ms. 64 logic tests, six screen sizes, rooms, tills, trip and the west, south, road10 and `tests/inland.cjs` walks pass. Not measured on a real phone or graphics card
- [x] Sixth stretch: across the big junction (`src/mabela/row12.js`), outsides only, measured in the same drone photograph and drawn from the same camera to compare; the flats before the warehouse corrected with it. Against the version before, headless on a software renderer, three runs each: start-up 4.6–4.7 s (4.5–4.7 before), slow 4G 5.7–5.8 s (5.6–5.7 before), 1,393 KB (1,383 before); inland on Road 10 149 ms a frame (147 before, one run each), in the new block 131–137 ms. 64 logic tests, six screen sizes, rooms, tills, trip and the west, south, road10 and inland walks pass. Not measured on a real phone or graphics card
- [x] Seventh stretch: Road 10 on to the second cross road (`src/mabela/row13.js`), outsides only, from the same drone photograph with its camera worked out again; the cream row, hoarding, fence and cars the sixth stretch had misplaced are corrected. Against the version before, headless on a software renderer, three runs each: start-up 4.8–5.0 s (4.7–5.1 before), slow 4G 5.8–6.1 s (5.8–6.0 before), 1,402 KB (1,393 before); across the junction 141 ms a frame (141 before, one run each), in the new stretch 170 ms. 64 logic tests, six screen sizes, rooms, tills, trip and the west, south, road10 and inland walks pass. Not measured on a real phone or graphics card
- [x] Second stretch, about 245 m further south along Halban Street: 75 more real building outlines and 39 more road pieces. Abu Myra, Protail, Kingdom Doors, the fire and safety shop, the Flooring Studio, Al Maha's petrol station, Acme, Nokhetha Tea and the barber, Ibn Saqer and Kingdom Home drawn from public photographs (`src/mabela/row8.js`), compared side by side with them by day and by night. What no picture shows is listed in [docs/mabela-checklist.md](docs/mabela-checklist.md)
- [x] The Flooring Studio can be walked into, with a chair to sit on; a car can be filled at Al Maha. `tests/south.cjs` checks both
- [x] Measured for this stretch, headless on a software renderer: ready to move in 5.8 to 6.4 s against 5.9 to 6.0 s before (open line, three runs each), 7.1 to 7.2 s against 6.7 to 7.1 s on 4G, 1,305 KB against 1,290 KB; one frame at Bella's end of the street 433 and 410 ms against 410 and 399 ms, and 386 ms in front of the new row (two runs each). 64 logic tests, four traffic runs, six screen sizes, rooms, tills and trip pass. Not measured on a real phone or graphics card
- [ ] Second stretch: Total Tools, Kingdom Home's front and the buildings nobody photographed are approximate; five buildings are missing from the open map, so their place comes from the map pin
- [x] Third stretch, from Brilliant Homes to the south-west: 47 more building outlines, 32 more near road pieces, and 15 shopfronts and yards rebuilt beside photographs (`src/mabela/row9.js`): boards, window bays, columns, gates and three kinds of paving
- [x] Brilliant Homes can be walked into, with a sofa to sit on; `tests/west.cjs` checks it
- [x] Measured for this stretch, headless on a software renderer and on a slower machine than before, so only the comparison counts: ready to move in 9.2 to 11.1 s against 8.5 to 10.0 s for the last version (open line, three runs each), 10.7 to 11.6 s against 10.9 to 11.5 s on 4G, 1,333 KB against 1,305 KB; one frame at Bella's end of the street 418 and 445 ms against 526 and 414 ms, and 378 and 397 ms in the new stretch (two runs each). 64 logic tests, four traffic runs, six screen sizes, rooms, tills, trip, the southern and this stretch's walk pass; with three suites at once some screen sizes ran out of time and passed when repeated. Not measured on a real phone or graphics card
- [ ] Third stretch: Royal Windows, Segtools, King Tools and the unnamed buildings have no picture of their front and are approximate
- [ ] Pattern, Batra, Al Sawafi and Zerah: name and place are real, fronts not seen. The board beside Pearl and Coral could not be read and stays blank.
- [ ] One board between Al Omda and City Lock could not be read, so it stays blank.
- [ ] Mosque entrance side (north) and east side: no photograph yet, approximate.

## Future extensions: ideas only

| | Idea | Would join at |
|---|---|---|
| P1 | West coast | C1, H2 |
| P2 | East bay | C7, H7 |
| P3 | Wadi and date farms | H3, south |
| P4 | Desert edge | airport side, no junction yet |
| P5 | Mountain village | beyond the lookout |
| P6 | Island by dhow | marina piers |

Nothing has been built for any of them.
