# Empire Street world rebuild: checklist

Branch `claude/empire-street-world-rebuild`, cut from `main` at `e99412fe4` (build 159, `4c076133e`, included).
All 13 phases are published. A start screen now offers each world.

**Open it:** `npm run dev`, then `http://localhost:5183/?world=valley`. Its save keys are `empire-valley-test` and `empire-valley-shops`.
**Rules:** no merge, no publish, no live rooms or data; keep business ids, balance, upgrades, room codes and controls;
commit and push only this branch at each checkpoint; build and test, desktop and mobile, day and night, before moving on.

| Phase | State | Checkpoint |
|---|---|---|
| 1. Master plan, connected roads and paths, playable loop | done: playable and tested | `46d900319` |
| 2. Downtown blocks, plazas, old town lanes, one dressed block | done: playable and tested | `fb0b5b50b` |
| 3. Every shop redesigned and placed | done: playable and tested | `bfdf1158a` |
| 4. Neighbourhoods and homes | done: playable and tested | `e1c668de3` |
| 5. River, bridges, Central Park | done: playable and tested | `e11eb67cf` |
| 6. Beach, corniche, marina | done: playable and tested | `9dcdb9ae7` |
| 7. Mountains, falls, trails, summit view | done | `c5c0ce59d` + the shop-exit commit after it |
| 8. Airport, station, industry | done: playable and tested | f39a95aae |
| 9. Traffic on real routes | done: playable and tested | `a1176d143` |
| 10. People with routines | done: playable and tested | `d55031e6f` |
| 11. Skies, weather, light, sound, performance | done: built, tested and measured | `6b3d2a4c0` |
| 12. Map, guidance, HUD, cameras | done: built, tested and pictured | `6b3d2a4c0` |
| 13. Save and room migration, multiplayer, regression | published | `978ee28e2` |

See `AUDIT.md` for every hard-coded position found in the original world, and what each needs before it can move.


**Published:** Phases 1 to 8 went to production on 24 December 2026 as version 0.42, build 161, at the owner's request. The original world is still the default. The start screen's **Explore the new city** opens the valley (`?world=valley`) with its own save, and the development flags that give money or shops do nothing in a production build. Phase 9 and later are on the development branch only.
Phases 9 to 12 followed the same day as version 0.43, build 162 (`13039b0db`), at the owner's request; the live site was checked on desktop and phone sizes.
Phase 13 followed as version 0.44, build 163, at the owner's request, together with the room server's additions for the new city.

## Version 0.47: it always opens

- [x] The failure on an iPhone reproduced in WebKit with one file cut off, and gone after the change: `test:lost`
      in Chromium, and the same four cases by hand in WebKitGTK (not on a real iPhone)
- [x] Car speed in both settings sheets, no speed buttons while driving
- [x] Cookie notice clear of the stick on a sideways phone; the car stays in view against a wall

## Version 0.46: a quicker, kinder start

- **Why it was slow:** everything downloads in about a second. The rest was the device building the whole city in one go, with the page frozen, and then preparing its materials during the first frame.
- **Same city:** checksums of the land, streets, squares, solids and all 1,766 scenery items match 0.45 exactly.
- **Measured** in an emulated phone on a computer without a graphics chip, from the tap to walking about: 10.6 s before; 9.3 to 10.0 s after a tap straight away; 6.9 to 7.9 s after four seconds on the start screen. The longest freeze while building went from 5.7 s to about 1 s. About 3 s of what is left is that computer drawing without a graphics chip.
- **Not measured:** a real phone.
- **Pictures:** `ride/`. **Test:** `npm run test:ride`.
- **Driving:** `npm run test:drive`. Pictures: `drive/`.
- **Traffic:** long runs found a rare lock-up near the warehouse, where vehicles going round a breakdown met a lorry head on and nobody could give way; one wait reached 55 minutes of game time.
  With the finished fix, four runs of `node scripts/valleytest.mjs jams` had no lock-up: nobody on the road waited longer than 81 s, and nobody in a yard longer than 132 s.
- **Known limits:** a vehicle freeing a jam may pass through the edge of another. Queues of a minute or so still happen, and a busy yard can take two. Maple Street doors, and friends' passengers, are still instant.
  Trains, planes, boats and friends' parked cars can't be driven. One person in thirty, cornered in a nook, can still be touched by a car.

## Version 0.45: a new way in

- **Start screen:** `src/ui/title.ts`, `src/ui/theme.css`, `public/title/`. A bare address now opens it; Maple Street has moved to `?world=street`, with its save untouched.
- **Explore together:** `src/online/meet.ts`, `src/valley/city-room.ts`, `cloudflare/empire-city.mjs`. The room server only gained messages; rooms made before it work as they did.
- **Talking:** `src/config/chat.ts` (phrases and the filter, shared by page and server), `src/valley/chat-box.ts`.
- **Screen:** `src/valley/hud.ts`, `src/valley/valley.css`. Tests: `npm run test:city`, `npm run test:cityprotocol`. Pictures: `docs/world-rebuild/start/`.
- **Mute and report** are in every room of the new city: on a person's card in Explore together, and in the player list of a business room.
- **Tested:** every part of `test:valley` (traffic apart, below), `test:valleyrooms`, `test:city`, both protocol suites, `test:online`, and the older Maple Street scripts in Chromium.
  Nine of those older scripts, and one line of `hometest`, stop at the same step on 0.44. Eight of the nine wait only seconds for a moving map or a car, and this machine draws in software;
  the ninth, `shopstairstest`, says the way to the factory stairs on Maple Street is blocked, which was so before this release.
- **Known limits:** not yet played on real phones; passers-by and traffic are each player's own; twenty people were tested as connections, not as twenty phones.
  Traffic can still queue for up to a minute, or two vehicles touch by under 0.6 m, in some twelve-minute runs. With the same random numbers 0.44 does exactly the same, so this release did not cause it.

## Phase 1

Playable: spawn by the park, walk, cycle, drive, take the map, pick a place, follow the arrows, resume on reload.
Checked with real keys at the early checkpoint: get in, drive, brake, get out, walk, cycle, map, guidance, resume.
The original world still opens and its save is untouched. The production build contains no valley code.

- [x] Terrain intrusion on the full road width: 178,773 samples, none above the surface, closest 0.9 cm below it
- [x] Automated acceptance test (`npm run test:valley`): lane widths, slopes, junction turns, heights, endpoints, approaches
- [x] Walk, cycle and drive every street both ways without a jump: 44 streets driven (10.8 km), 62 cycled (14.7 km), 63 walked (15.8 km)
- [x] Traffic soak: 45 vehicles for 12 minutes, moving 96% of the time, no overlaps, no wait over 45 s
- [x] Night at 18 places, rain, mist and sunset at 6, phone portrait and landscape at 6
- [x] Overhead plan and street previews in `phase1/`
- [x] The original game's own suites, run on this branch and on `main` side by side: same results, no failure that only this branch has

Fixed while testing: land showing on the hairpins; cars pinned on kerbs at 15 places; two alleys that crossed a carriageway;
street signs standing across a pavement; the paving at the airport junction; a long turn that ran over the corner.

**Preview:** [overhead plan](phase1/1-overhead-plan.jpg), [Downtown](phase1/2-downtown-day.jpg),
[Old Town at night](phase1/3-old-town-night.jpg), [Corniche at sunset](phase1/4-corniche-sunset.jpg),
[the hairpins](phase1/5-hairpins-driving.jpg), [Market Bridge](phase1/6-market-bridge-driving.jpg),
[directions on a phone](phase1/7-phone-guidance.jpg).

**Known limits, and where they are dealt with**
- No businesses yet; the shopfronts are scenery (Phase 3). Few people about (Phase 10).
- Some plain side walls and bare verges between buildings (Phase 2).
- From the summit you see the valley, with no simplified far city yet (Phase 7). The verge steps down 5 m beside Falls Bridge (Phase 7).
- Traffic gives way and queues but doesn't overtake or park (Phase 9).
- Frame rate has only been measured with software rendering here; it needs a real phone and Mac. Up to 190 draw calls and 590k triangles in the busiest view (Phase 11).
- Single player only at this point; rooms in the new city came with Phase 13.

## Phase 2

- [x] Four squares to stop in: Evening Square (fountain, café tables, busker), Old Town Square (well, five market stalls), Clock Corner and Print Court
- [x] Six round corner buildings, 24 building designs with their own trades, no design next to itself; bay windows, stepped gables, roof terraces, outside stairs, painted walls
- [x] Stone paving laid from wall to wall in both towns, stepped to follow the hills, with a border course round each square
- [x] Lanes with hanging signs, washing lines, bulbs, planters, crates and café tables; warm windows and lamps at night
- [x] People sitting, talking, browsing, serving and listening to the busker; more in the evening, fewer in the rain
- [x] The fully dressed block is Print Court, between Harbour Street and Market Avenue (`?at=38,84,3`)

**How it was checked** (`npm run test:valley`, new `town` part): stone never stands above a road or path at 127,498 points
(closest 1.1 cm below) and always covers the land; every square can be walked right across; all 107 front doors can be walked up to;
nobody stands inside a wall or off the ground. Then every drive, ride, walk and traffic test from Phase 1 again.
Looked at by day, sunset, night and in rain, on desktop and phone.

**Preview:** [Evening Square](phase2/1-evening-square.jpg), [Print Court at night](phase2/2-print-court-night.jpg),
[Old Town Square](phase2/3-old-town-square.jpg), [Bakers' Row at night](phase2/4-bakers-row-night.jpg),
[from above](phase2/5-squares-from-above.jpg), [in the rain](phase2/6-evening-square-rain.jpg), [on a phone](phase2/7-phone.jpg).

**Known limits, and where they are dealt with**
- The shops are still scenery; the real businesses move in during Phase 3.
- People stay where they are; destinations and routines come in Phase 10.
- Busiest view: about 250 draw calls and 700k triangles on desktop, 530k on a phone (Phase 11 has the performance pass).

## Phase 3

The 20 businesses are real now, and run in the valley with their own test save (`empire-valley-shops`). Same ids, prices,
upgrades, staff, missions, prestige and pads as the original game; the code that runs them is shared, not copied.

- [x] Every business has its own address, plot and building, in brick, timber, plaster, stone, tile, glass or iron, with raised lettering
- [x] Patty Palace on the busy corner of Lantern Square, Polar Scoop on the beach, Sparkle Bay by the works and Turbo Fuel at the airport link,
      fashion and electronics downtown, Starlight Cinema on Evening Square, Iron Tide Gym and The Gilded Key hotel by the water, Golden Crumb
      in Bakers' Row, Fresh Basket by the homes on Orchard Road
- [x] Buildings open up as you walk in, with walls low enough to see over; before you buy, the shop stands shuttered with its sign and pad
- [x] Customers come along the real pavements; takeaway, drive-through, forecourt, wash, parking and delivery vehicles use the real roads
- [x] Stairs you can climb, an upstairs room suited to each business, roof terraces and gardens, and seats that work
- [x] The map lists every shop, shows what you own, and a tap gives directions to its door

| Business | Where | | Business | Where |
|---|---|---|---|---|
| Patty Palace | 81, 82 | | Fresh Basket | 173, -71 |
| Bean Scene | 12, 85 | | Polar Scoop | -133, 157 |
| Crust & Co. | 45, 136 | | Iron Tide Gym | -108, 160 |
| Golden Crumb | -73, 75 | | The Gilded Key (hotel) | 67, 157 |
| Pearl Tea | 20, 55 | | Grand Arcade (mall) | 135, 143 |
| Lucky Noodle | 33, 113 | | Sparkle Bay | 170, 140 |
| Pixel Arcade | 117, 122 | | Turbo Fuel | 163, 13 |
| Volt House (electronics) | 117, 95 | | Oak & Ember (furniture) | 162, 62 |
| Thread & Co. (fashion) | 103, 137 | | Cogwell Works (factory) | 203, 103 |
| Starlight Cinema | 88, 11 | | Northgate Logistics (warehouse) | 220, 71 |

Use those with `?at=x,z`.

**How it was checked** (`npm run test:valley`, new `shops` and `floors` parts): Patty Palace opened from an empty till, one pad at a
time; all 20 businesses fitted out and watched for 100 seconds each, every one serving customers; every front door can be walked to; no
building stands in a road; the map guides to a shop's door; the stairs of all 20 climbed to the roof and back down by steering.
Looked at from the front, inside and upstairs, by day, sunset and night, on desktop and phone.

**Original game compared with main** on a frozen copy: across-the-street, home, commercial, downtown, winter, upstairs, interface and
save suites give the same results as main or one better. Main's own known failures are still there; nothing new fails.

**Preview:** [Patty Palace](phase3/1-patty-palace-corner.jpg), [Starlight Cinema at night](phase3/2-starlight-cinema-night.jpg),
[Golden Crumb in Old Town](phase3/3-golden-crumb-old-town.jpg), [Polar Scoop at sunset](phase3/4-polar-scoop-sunset.jpg),
[inside Patty Palace](phase3/5-inside-patty-palace.jpg), [Turbo Fuel](phase3/6-turbo-fuel.jpg),
[upstairs and on the roof](phase3/7-upstairs-and-roof.jpg), [on a phone](phase3/8-phone.jpg), [the city map](phase3/9-city-map.jpg).

**Known limits, and where they are dealt with**
- The airport business is not here yet: it opens with the terminal, runway and flights in Phase 8.
- The first look at a building after an upgrade rebuilds it, which can cost a frame or two (Phase 11).
- Busiest view with every shop open: about 360 draw calls and 760k triangles, measured with software rendering only (Phase 11).
- Friends upstairs came with Phase 13.

## Phase 4

Where people live. Your home from the original game stands on Park Road with its own save, and seven neighbourhoods have gardens
that belong to somebody.

- [x] Your home at 34.9, -76.7: the same 14 pads, prices and bonuses; front door, stairs, balcony, bed, sofa, pool to swim in, garage and house cars
- [x] Seven neighbourhoods, each with its own fences, paths, gates and garden life: West Hill, Hill Road, Park Road, Orchard Road, the terrace,
      Cape Road and the airfield cottages
- [x] 89 homes with a gate, letterbox, path, front garden and a way round to the back
- [x] Garages and drives with parked cars; steps where the door is above the garden; decks on posts where a hillside falls away
- [x] Back gardens: pools, ponds, treehouses, swings, trampolines, greenhouses, vegetable beds, sheds, washing lines, hens, kennels, hives, firepits
- [x] Five apartment houses by the park with balconies people use, entrance canopies and roof gardens
- [x] Residents water, garden, swim, sit out, play and talk over the gate
- [x] Woods and wild flowers keep out of gardens; back doors are glazed and lit at night

**How it was checked** (`npm run test:valley`, new `home` and `gardens` parts): every piece of the home bought by standing on its pad;
in, upstairs, to bed, on the sofa, into the pool and out, and a house car driven out to the road and back into the garage. For all 89 gardens:
nothing reaches a road or pavement, every gate opens on to a clear way to the door, every drive meets the street, and 47 of the 48 back gardens
with a side way can be walked round to (the last, at 189, -7, is a squeeze). In at a gate and out again by steering in all 12 streets.
The full valley run (roads, land, town, driving, cycling, walking, traffic, shops, stairs, home, gardens, saves) passes on the finished Phase 4 tree.
Looked at from the street, from above and from the gardens, by day, sunset and night, on desktop and phone.

**Preview:** [Westway](phase4/1-westway.jpg), [West Hill](phase4/2-west-hill.jpg), [a treehouse and a deck](phase4/3-treehouse-and-deck.jpg),
[a pool garden](phase4/4-pool-garden.jpg), [apartments](phase4/5-apartments.jpg), [gardens from above](phase4/6-gardens-from-above.jpg),
[your home at sunset](phase4/7-your-home-sunset.jpg), [on a phone](phase4/8-phone.jpg).

**Places to try:** `at=-190,-20,-2.2` Westway, `at=-223,20,2.6` Hill Road, `at=72,-22,0.6` Park Street apartments, `at=169,-26` a pool garden,
`home&at=34.9,-76.7` your home, finished.

**Known limits, and where they are dealt with**
- Residents stay in their gardens at all hours (Phase 10 gives them a day).
- Busiest residential view: 306 draw calls and 646k triangles, measured with software rendering only (Phase 11).
- Friends visiting your home came with Phase 13.

## Phase 5

The middle of the city slows down. Central Park has a pond, a playground, a rose garden and a bandstand, and the river has jetties,
willows and tables over the water. There are 108 places to sit, and every one of them works.

- [x] A pond with its own banks, a boathouse with a terrace, a jetty, water lilies, swans and a rowing boat that goes round
- [x] A playground on real sand: slide, swings, see-saw, climbing frame, spring horses and sandcastles, with children who use them
- [x] A walled rose garden, a bandstand with a guitarist, chess tables, a kite, painters and five picnic groups
- [x] Willow Tables: outdoor dining on posts above the river, with a kitchen kiosk and strings of lights
- [x] Four jetties with moored boats and people fishing; natural banks with reeds, lilies, rocks, weeping willows and two gravel beaches
- [x] Benches that look over the water; walking loops round the pond and along both banks; the four road bridges and the footbridges between them
- [x] Sit on any free bench, chair, rug, jetty or swing with F (or the button); push the stick to get up
- [x] Ducks, swans, robins that hop away, butterflies and birds overhead
- [x] Families go home at dusk and in the rain; the band plays on

**How it was checked** (`npm run test:valley`, new `park` part): everything placed; every jetty, terrace and the bandstand can be walked on;
nobody can walk into the pond or river; the pond stays inside its banks; 13 park and river paths are clear for their full width; all 108 seats
sit down and stand up on clear ground; the playground empties at night and in rain. The full valley run found one gardener standing in a rose bed,
now moved. Looked at by day, sunset and night, on desktop and phone.

**Preview:** [the park from above](phase5/1-park-from-above.jpg), [pond and boathouse](phase5/2-pond-and-boathouse.jpg), [playground](phase5/3-playground.jpg),
[Willow Tables](phase5/4-willow-tables.jpg), [rose garden](phase5/5-rose-garden.jpg), [bandstand at night](phase5/6-bandstand-night.jpg),
[boathouse at night](phase5/7-boathouse-night.jpg), [on a phone](phase5/8-phone.jpg).

**Places to try:** `at=14,-34,1.2` pond and boathouse, `at=-1,-16,3` playground, `at=27,4` rose garden, `at=-9,-46,3` bandstand,
`at=-41,1,1&view=behind` Willow Tables.

**Known limits, and where they are dealt with**
- Birdsong, water and the guitar are wired up but have not been judged by ear.
- The rowing boat cannot be taken out by the player.
- Friends seeing you sit in the park came with Phase 13.

## Phase 6

The city meets the sea. Walk down the Beach Walk, out along a pier, round a working marina to the lighthouse, or straight into the water.

- [x] A broad beach: parasols in loose rows with loungers and towels, painted huts, a lifeguard, volleyball, a surf school, sandcastles and an ice cream cart
- [x] The Long Pier, 62 m, with steps down to the sand on both sides, a pavilion, benches and people fishing from the end
- [x] Driftwood Café on its own deck, and a lookout terrace with telescopes, tables and steps to the sand
- [x] Lantern Marina: a stone quay with stalls, tables and music, two floating walkways, boats that ride the water, a breakwater and a lighthouse whose beam turns at night
- [x] Swimming in the sea: walk in until it is too deep to stand, swim out to the buoys, beneath the pier or to the raft, and dive from any pontoon with F
- [x] A fishermen's beach with net sheds, creels and boats drawn up; a cove with a campfire after dark
- [x] Yachts under sail far out, gulls that take off when approached, crabs, channel marks; the sound of waves close to the shore
- [x] The Corniche joins it all, from the western cape over Harbour Bridge to the port, for cars, bicycles and walkers
- [x] The city map draws the pier, the café, the quay, the pontoons and the breakwater

**How it was checked** (`npm run test:valley`, new `coast` part): everything placed; 24 walks out over the water and back, to the pier head, every
pontoon and the lighthouse; pushing at every edge of every deck in twelve directions never drops a walker in the sea; 24 swims from the sand,
turned back at the buoys and walked out again; beneath the pier; 14 dives and climbs; the raft; 1.9 km of wandering swims with nobody lost or stuck;
a game closed out at sea opens on the shore; 73 seats; the coast road and the Beach Walk clear from end to end; the beach empties in the rain.

**Found and fixed on the way:** where the seabed shelves gently a walker was stopped before the water was deep enough to swim, and stuck at the edge;
a set of loungers stood through the café deck; a planter stood across a gangway; three people stood inside things.

**Preview:** [beach and pier](phase6/1-beach-and-pier.jpg), [parasols](phase6/2-parasols.jpg), [marina](phase6/3-marina.jpg), [swimming](phase6/4-sea-swim.jpg),
[marina at night](phase6/5-marina-night.jpg), [campfire](phase6/6-campfire.jpg), [pier head](phase6/7-pier-head.jpg), [on a phone](phase6/8-phone.jpg).

**Places to try:** `at=-150,196,0` beach, `at=-122,212,0&view=behind` pier, `at=-90,196,0` café, `at=72,190,0&view=behind` marina,
`at=60,226,0&view=behind` pontoon, `at=69,251,0` lighthouse, `night&at=-214,197` campfire.

**Known limits, and where they are dealt with**
- Waves and gulls are wired up but have not been judged by ear.
- Boats cannot be taken out by the player.
- Wide views of the beach with the old town behind it reach 460 draw calls from a free camera, 335 in play (Phase 11).
- Friends seeing you swim came with Phase 13.

## Phase 7

The road leaves the old mill, climbs through the forest, passes the village and the falls, and comes out at the top with the whole city below.

- [x] A two-way mountain road with seven sharp bends, chevron boards, log guard rails over the drops and dry-stone walls where it cuts into the hill
- [x] The summit lookout: rails, telescopes, a relief table of the valley, benches and a flag; the Cloud Hut with tables and a few parking spaces
- [x] The view from it is the real city: the same buildings, park, river and sea, drawn in simple shapes far away, with the haze and drawing distance opening up as you climb
- [x] Waterfalls beneath Falls Bridge, with a viewing stand, spray, rock and a rainbow on clear days
- [x] Lantern Glade: a clearing in the forest with tents, logs round a campfire, lanterns and, after dark, fireflies
- [x] Forest trails between the park, the glade, the village, the falls and the summit
- [x] The hillside village: chalets on the slope, The Long Bell inn, a chapel that rings the hours, a well, beehives and a honey stall
- [x] Deer, goats, rabbits and an owl; ferns, outcrops and butterflies

**How it was checked** (`npm run test:valley`, new `mountain` part): 62,432 samples of every climbing road, edge to edge, with no land above the surface;
nothing solid in a road; two cars meeting in each of the seven sharp bends; walkers pushed off every road edge can always get back; seven walks to the places above;
30 seats; every place reachable both ways; animals off the roads; nobody inside anything; 148 of the city's own buildings drawn from the summit.

**Found and fixed on the way:** land 8 mm above the outer edge of the pavement on one bend; two villagers standing in a light post;
lamps through the lookout's rail; the camp's guitarist standing in a log; single pieces of wall with nothing either side.

**The full run after Phase 7** passed in every part but one, after six faults it found in the first try were fixed (two short grades, a strip of land by the falls,
a villager and a camper standing in things, a cyclist stuck on the village steps, and a car wash that served nobody because its lot was too tight).
The Petrol station, car wash and mall now stand a little differently for the same reason, and every plot is checked for clearance.

**Cars leaving a shop could wait for minutes** when the road outside was busy. The new `jams` part runs seven shops with vehicles for twelve minutes each.
Cars on the road now let one in, a claim on the junction is not dropped while traffic is still clearing, and a shop with a line of cars waiting to leave sends for no more.
Two whole runs pass, the longest wait in a yard being 44 s, and so do soaks of 4,000 s at each of six shops; before, waits passed 400 s.

**Phase 6's full run, corrected:** it reported one failure, because the park check had started testing the new coast decks as well, and then stopped on a
page that did not load, before Coast and Saves had run. The check was corrected and both parts were run afterwards and pass. Each part of the test now has a browser of its own.

**Preview:** [the summit](phase7/1-summit-view.jpg), [the falls](phase7/2-falls.jpg), [Lantern Glade at night](phase7/3-lantern-glade-night.jpg),
[village green](phase7/4-village-green.jpg), [the village at night](phase7/5-village-night.jpg), [a hairpin](phase7/6-hairpin.jpg),
[the falls stand, as played](phase7/7-falls-stand.jpg), [on a phone](phase7/8-phone.jpg).

**Places to try:** `at=-58,-274,0&view=behind` summit, `at=-54,-288,2.9` Cloud Hut, `at=-1.5,-252,2.7&view=behind` falls stand,
`night&at=-51.5,-151,-0.5&view=behind` Lantern Glade, `at=161,-114,3.1&view=behind` village green.

**Known limits, and where they are dealt with**
- The falls and the chapel bell are wired up but have not been judged by ear.
- The summit view reaches about 390 draw calls and 730k triangles at desktop size (Phase 11).
- Nothing falls from the sky as snow yet at the top (Phase 11).

## Phase 8

The east side works for a living: planes come and go, a little train runs into the hills, and the port loads lorries.

- [x] **Skyline Court and the airport.** The terminal stands on its own court with the airfield behind it: apron, taxiways, a runway to the sea, a control tower, a hangar and a fence. The airliner taxis, takes off and lands on one path, and the little red plane flies a separate circuit over the hills
- [x] **Fly away on holiday from the valley.** Walk to Gate 01, board, watch the take-off from outside the plane, land, walk about abroad and fly home. Reloading while away puts the player back at the gate
- [x] **A railway.** Airport Station and Westgate Halt, each on its own short line with a platform, shelter, benches and lamps. The same steam train serves both, by way of a tunnel under the mountains, and the player can ride it
- [x] **Harbour Wharf.** A travelling crane lifts boxes between a moored cargo ship and flatbed lorries, one at a time. The lorries come in off the road, stop under the crane, and leave with a different load
- [x] **Warehouse, timber yard and workshops**: stacked goods and loading doors, sawn timber drying in the open, and a joinery and a cooperage on Joiner's Passage
- [x] Traffic on the road lets a lorry out and is never cut up by it; street lamps keep clear of the lorries' way
- [x] **Every shop is brighter inside by day**, no rain falls indoors, and every roof opens fully in the overhead view

**How it was checked** (`npm run test:valley`, new `airport`, `rail` and `port` parts): the gate is a 69 m walk from the road; the plane stays clear of the ground and never snaps round;
a whole holiday there and back; both platforms reached on foot from the road (34 m and 56 m); a ride each way with no jump except inside the tunnel;
four lorries in, loaded or emptied, and out again, each stopping within 12 cm of its mark and never blocked; no box appears or disappears; the crane never lowers a load on the player.
A new check in `floors` opens all 21 buildings from above and looks for anything still hanging over the rooms.

**Found and fixed on the way:** the terminal floor stood 86 cm above the airfield; the plane snapped round by 12 degrees as it was pushed back; a lorry drove through a street lamp;
the sheet under several roofs that hid rooms from the overhead camera; the airport's own phone layout pushing the menu under the car buttons; M opened the city map but could not close it.

**Preview:** [the airfield](phase8/1-airfield.jpg), [Skyline Court](phase8/2-skyline-court.jpg), [Airport Station](phase8/3-airport-station.jpg),
[Westgate Halt](phase8/4-westgate-halt.jpg), [Harbour Wharf](phase8/5-harbour-wharf.jpg), [the wharf at night](phase8/6-wharf-night.jpg),
[inside the terminal](phase8/7-terminal.jpg), [by Gate 01 on a phone](phase8/8-phone.jpg).

**Places to try:** `at=258,25,1.57` Skyline Court, `own=all&cash=90000000000000&at=253,69.5,1.57` the gate, `at=255,8,3&view=behind` Airport Station,
`at=-280.4,-10,3&view=behind` Westgate Halt, `at=238,184,-1.57&view=behind` Harbour Wharf, `at=245,110` warehouse, `at=245,130` timber yard, `at=150,118` Joiner's Passage.

**Known limits, and where they are dealt with**
- The train, the crane and the aircraft have not been judged by ear.
- The cargo ship stays moored; it does not sail in and out.
- The overview from out at sea reaches about 420 draw calls and 860k triangles at desktop size (Phase 11).

## Phase 9

Everybody on the road is going somewhere. Buses keep to their lines, taxis wait at ranks, drivers park and walk off, and Valley Rescue answers calls.

- [x] **Traffic with destinations.** Each driver has a place to go and picks the road there. Junctions let one movement through at a time, drivers ease off for bends and corners, and nobody turns round in the road
- [x] **Two bus lines you can ride.** Line 1 "Coast & Airport", three open-topped buses and 12 stops; line 2 "Village & Town", two buses and 8 stops. Shelters at 19 stops, boards that count down to the next bus, and a seat on the top deck
- [x] **Taxis.** One at each of six ranks. Get in, choose a place on the map, and watch the city go by; or hop out early
- [x] **Five car parks.** Drivers signal, turn in, find a bay, back out again later, and walk to and from the pavement. The way in and out keeps the road clear, and a blue P marks each on the map
- [x] **Valley Rescue** on Port Road: a fire engine, an ambulance and a patrol car. They answer calls about the city, drivers draw in to the kerb for them, and they come home and back into their bays
- [x] Passing: round a bus at its stop, a taxi at the kerb or anything left in the lane, once the other side is clear, with room kept for coming back in
- [x] Nothing pops in or out where it can be seen

**How it was checked** (`npm run test:valley`, new `transit`, `carparks` and `rescue` parts; `traffic` and `jams` now run the whole city at once): bus rides stop to stop, taxi rides with a change of mind,
every car park used and left, every rescue vehicle out and home, and a call every 25 seconds without anybody being shut in. Twelve minutes of all traffic watched frame by frame for overlaps, kerbs and jumps,
then twelve minutes beside each of seven shops that take vehicles, with the roads full.

**Found and fixed on the way:** your own car started the game parked across a car park's entrance, and the first driver to turn in shut the bridge junction behind them; it now starts clear of every entrance, and drivers who find
one blocked give up and drive on. Reserved ways out of the car parks were being cancelled by the shops. A taxi at the kerb was never overtaken. An overtaking car could meet another nose to nose on the bridge.
Two rescue vehicles met on the forecourt. A call that had pulled out past a queue could face somebody turning into the same road.
Late in the phase: the beach car park lay across the Beach Walk and shut the way to the pier, so it moved to the inland side of the Corniche; 21 street trees and lamps brushed the top deck of the bus and were pruned or
moved back; closing the game during a ride could put you 75 m from where you got off; and a fire engine could stand nose to nose with a car overtaking a bus.

**Preview:** [bus stop](phase9/1-bus-stop.jpg), [top deck](phase9/2-top-deck.jpg), [taxi](phase9/3-taxi.jpg), [car park](phase9/4-car-park.jpg), [Valley Rescue](phase9/5-rescue-station.jpg),
[Valley Rescue at night](phase9/10-rescue-night.jpg), [an ambulance on a call](phase9/6-ambulance-night.jpg), [rain at night](phase9/7-rain-night.jpg), [a taxi on a phone](phase9/8-phone-taxi.jpg), [the map on a phone](phase9/9-phone-map.jpg).

**Places to try:** `at=20,60` bus stop and taxi rank, `at=190,75,3.1` Valley Rescue, `at=32.4,33.5,0.6` Market Bridge car park, `at=-182,163,3` Palm Beach car park.

**Known limits, and where they are dealt with**
- A car that has been stuck for 45 seconds where nobody can see it is moved along quietly.
- Horns, sirens and engines have not been judged by ear.
- Cars far away are plain shapes in the right colours.

## Phase 10

348 residents live in the city. Each has a front door, a trade and a day: they get up, go to work, have lunch on a bench, shop, meet in the squares in the evening and go home to bed.

- [x] **Real homes and work.** 300 of the 302 front doors have a way to them. Workers, shopkeepers, shoppers, older people (some with a dog), joggers, parents with a child, and night owls each keep their own hours
- [x] **Real ways.** They keep to the pavements, cut through squares and lanes, use the crossings, look before they step out, and open and close the door behind them
- [x] **Drivers and walkers mind each other.** Drivers wait behind the painted line and stop for people waiting to cross. Somebody who meets a turning lorry half way steps back to the kerb
- [x] **They mind you too.** They walk round you, wave, and two who know each other stop to talk. Nobody walks through you
- [x] **Weather.** Rain keeps most of them in; the rest carry umbrellas and hurry
- [x] **Light on the phone.** Only people within about 80 m walk step by step; everybody else is a clock and a place. At most 26 are drawn on a computer and 12 on a phone
- [x] **Distant shops keep earning.** With a manager the bakery takes money at a bit over half its usual pace while you are at the airport; without one its staff keep the takings in the till for you

**How it was checked** (`npm run test:valley -- life`): 300 walks between doors and seats with none lost; a whole day hour by hour; four street scenes watched frame by frame for walls, jumps, kerbs and cars;
somebody standing in the way 14 times; drivers at a crossing; a shop near and far.
All 26 valley parts were run on the release code (version 0.43): 25 passed the first time. `traffic` failed one limit once, when a queue from Evening Square reached back over the old bridge and five cars waited 45 to 46 s against a limit of 45; it cleared by itself, and the part passed when run again.
The original game's home, save and interface suites fail on the same checks as version 0.42 (36 of 37, 29 of 30, 24 of 26). A save made in version 0.42 opens in 0.43 with its shops, upgrades, home, car, cash and place.
With every shop open, three runs of 4,000 s had no lock-up and nobody waited more than 83 s. In three runs of about 9,700 s with ordinary traffic the longest wait was 54 s.

**Found and fixed on the way:** drivers took people on a crossing for something parked, pulled out to pass them and shut a junction for good; a lorry and a walker could wait for each other for ever;
two cars passing on either side of a stopped bus could stand nose to nose; homes on the hill roads had no way to them; the dog's lead stuck out in front of the dog instead of ending at its collar (in the original world too).
Lorries at the warehouse waited up to 182 s to get out, because a stopped scooter and the lorry each stood just inside the room the other wanted; the bridge car park let cars out past the stop line, so they waited on the crossing (it now has three bays and its way out is farther from the corner);
a fire engine could pull out past a queue and meet a turning car nose to nose; a road full at both ends could lock.

**Preview:** [Bakers' Row](phase10/1-bakers-row.jpg), [market](phase10/2-market.jpg), [Evening Square at noon](phase10/3-square-noon.jpg), [in the evening](phase10/4-square-evening.jpg), [at night](phase10/5-square-night.jpg),
[rain](phase10/6-rain.jpg), [market on a phone](phase10/7-phone-market.jpg), [night on a phone](phase10/8-phone-night.jpg), [walking the dog](phase10/9-dog-walk.jpg), [a crossing](phase10/10-crossing.jpg), [a front door](phase10/11-front-door.jpg).

**Places to try:** `at=-79,107,2.7` Bakers' Row in the morning, `at=87,41,3.1` Evening Square at noon and in the evening, `at=-108,36,-2.6` the market.

**Known limits, and where they are dealt with**
- 48 of 214 seats, mostly out on the piers and the sand, can't be reached on foot from a pavement, so residents don't use them.
- Residents don't ride the buses or drive; the drivers are other people.
- Friends playing together don't see the same residents.
- A rescue vehicle squeezing past a car that has drawn aside can still brush it: 5 touches of 0.13 to 0.55 m in about 29,000 simulated seconds.
- Nine pairs of opposing left and right turns are a little tight for a bus (up to 0.45 m on paper); no bus touched anything in eight hours of simulated traffic.

## Phase 11

Built and pushed, not closed. Skies, layered weather, wind, mist, chimney smoke, fireflies, falling leaves, snow, wet pavements, softer night light and quiet weather sounds are in, and the `air` part passes.
- [x] Measured beside version 0.42, with software graphics: a whole frame takes 155 ms instead of 139 in the phone layout and 297 instead of 258 on a desktop; the simulation's share is 1.3 ms instead of 0.8; loading takes about 1 s longer (12.0 s and 14.6 s); memory 250 to 272 MB
- [x] A person with a new hairstyle stopped the picture for a tenth of a second; everybody's shapes are now built while the city loads
- [ ] Measure on a real phone and Mac
- [x] Pictures in `phase11/`, README and ROADMAP
- [x] Drawing cost at ten places hardly changed: the busiest view (the summit) takes 514 draw calls and 1.1 M triangles, the heaviest (Evening Square, Bakers' Row, the park) 1.1 to 1.3 M

## Phase 12

Built and pushed, not closed. The geographic map, the small map, directions, friend pointers, separate driving controls, the phone layouts and the steady overhead and rear cameras are in, and the `map` and `screen` parts pass.
`friends` (development only) shows simulated friends on the map; real ones came with Phase 13.
- [x] Pictures in `phase12/`, README and ROADMAP

## Phase 13

Rooms for up to six friends in the new city, and old saves that always open somewhere safe. Version 0.44, build 163.

- [x] Every room remembers its city. A room without a mark is a Maple Street room, so all existing codes and older copies of the game work as before
- [x] A code typed on either start screen leads to the right city; an older copy of the game is politely refused by a new-city room
- [x] A room keeps its own shops, money and home. The city played alone, and the original game's saves and rooms, are never written to by a room
- [x] Friends walk, cycle, drive, park, sit, climb stairs and travel by bus, taxi, train and plane in each other's view, on the map and at the edge of the picture
- [x] Lifts: stand beside a friend's stopped car and ride along; get out when it stops
- [x] The host's customers and staff are seen in the same places by everyone. Friends serve, carry, pay and buy through the host
- [x] Passing food, reactions, waving back, hugs and holding hands; a hand beside the room code opens them
- [x] When the host leaves, somebody else carries on with everything kept
- [x] Coming back puts a player where they were. A place in the river, the sea, a road, a wall, beside a bridge or off the map becomes the nearest clear ground; a car in a bad spot is moved to a free one
- [x] The room messages for the new city are checked field by field on the server (`test:protocol`)
- [x] Longest pauses while travelling: aircraft colours and lorries are prepared while the city opens, and at most one new vehicle body is made in a frame
- [ ] Measure on a real phone and Mac, and two real phones in one room

**Traffic repairs found by the last review**

- A driver who had started round a parked car could nose into, or slide back against, a car swinging out of a car park (0.15 to 0.4 m, about once in five runs). Both are fixed; one touch of 0.18 m came in about fifty runs' worth of driving since.
- Customers' cars, lorries and rescue vehicles joined the road at full speed even when a queue stood right there, and ran up to 0.8 m into it. They now slow down for it.

**Test results**

| Check | Result |
| --- | --- |
| `test:valleyrooms`, two browsers in one room | 13 of 13 steps |
| `test:valley`, 27 parts | 26 passed; `carparks` had the touch above once, and passed the 11 longer runs after it |
| Every shop open, watching for touches and queues, over 40 simulated hours | no lasting queue; touches only of 0.12 to 0.23 m at one junction by the port |
| `test:protocol`, valley checks included | passed |
| `spawn`: 5,476 places across the map, and four real reloads with bad notes | all clear ground |
| A save made in 0.43 opened in 0.44, at four places | shops, upgrades, home, car, cash and place kept |
| Original game: home, save, interface | 36 of 37, 29 of 30, 24 of 26, the same checks as versions 0.42 and 0.43 |
| Original game: rejoining a room | passed, in Chromium |
| Original game: two players | stops at the waving-back step, exactly as build 161 does |
| Loading and frame time against 0.43 | no measurable difference |

Pictures: `phase13/`, taken with two players in one room by day, at sunset and at night, on a desktop and a phone.

**Known limits**

- People standing in a tight nook have nowhere to skip to, and a car driven straight at them can touch them (1 in 30 in the test).
- A passenger in a friend's car still gets in and out at once, without the door. So does everybody on Maple Street.
- Trains, planes, boats and friends' parked cars cannot be driven.
- With every shop open, bumpers brush by 12 to 20 cm now and then where Turbo Fuel's customers join the queue at the port junction.
- Once, in a long run of version 0.43 with every shop open, the roads by Patty Palace and Crust & Co. locked up and did not clear. It has not been seen since the repairs above, but its cause was not found.
- Traffic, buses and residents belong to each player: two friends do not see the same passers-by, so a friend may stop for, or seem to drive through, a car that you see differently.
- Only the host's shops trade. While the host is away from the tab for long, the room passes to a friend.
- Each house car is driven by the host only; friends bring their own car.

**Flags:** `fresh` (ignore the test save), `day`, `sunset`, `night`, `weather=rain|mist|cloudy|drizzle`,
`view=over|behind`, `at=<place>` (`oldtown`, `summit`, `falls`, `promenade`, `lantern`, `village`, `terminal`, or `x,z` with an optional facing, `x,z,rot`), `quiet` (no traffic, buses or calls), `quickdoors` (straight into the seat, for tests),
`home` (your home finished), `home=plot` (the empty plot), `own=all` or `own=bakery,gym` (shops fully fitted out), `floors=1|2` (the storeys above them), `cash=5000`, `friends` (three simulated friends).
**Keys:** WASD or drag, Shift sprint, F or E car (or sit, upstairs), B bicycle, R reverse, Space brake, N horn or bell, M map, C camera, V rear zoom,
G rides, J missions, U upgrades, H staff, P settings.

## Version 0.48: either door, Run on a phone, and different cars

| Check | Result |
|---|---|
| `drivetest styles`: the shapes of car about the city | seven shapes on the road and in the car parks, more on drives; the car one gets into is the very one that stood there |
| `drivetest sides`: fourteen kinds of vehicle, in and out by both doors | in by the side one stands on, across only with the door shut, no move over 0.06 m a frame |
| `drivetest run`: real touches, phone sideways and upright | 4.8 m/s against 1.3 at the same push of the stick; stops with the thumb; covers no other button |

## Version 0.49: one place to open and close

| Check | Result |
|---|---|
| `paneltest`: menu, settings, missions, map, chat and people; phone sideways and upright, and a computer | every closing button within 3 px of the menu button; closes by button, Escape, swipe and a press beside it |
| the same, on the map | nothing lies over anything else; the list folds on phones; "Guide me there" puts the map away |
| the same, messages | held while a panel is open, told once it closes |

## Version 0.52: talk with friends, always sideways

- **Talking.** A microphone beside the chat in every room that needs a code, heard anywhere in the city. Not in the public cities, and not on Maple Street. Tap to join, tap again to mute; without a microphone a player can still listen. Up to eight at once.
- The sound goes straight between the devices and is never recorded; the room only introduces them (`cloudflare/empire-voice.mjs`, `src/valley/voice.ts`). Devices that connect directly learn each other's network address, as in any call of this kind.
- **Known limit:** some mobile and office networks do not allow a direct connection. The player is told after 25 seconds. A relay solves it: set `TURN_KEY_ID` and `TURN_KEY_TOKEN` (a Cloudflare Realtime TURN key) on the Worker, and it is used by itself.
- **Sideways.** A phone held upright shows only a screen that asks for it to be turned, and playing alone waits meanwhile. Tablets and computers are not asked.
- **Cookies.** The card no longer opens by itself in the game. Nothing optional runs until somebody opens it, from the start screen or Settings, and allows it. The rest of the website is unchanged.
- With friends, the goal on a phone ran beneath the row of buttons. It now sits under it.
- `voicetest` lets two real browsers hear each other; `citytest turn` and `citytest start` check the other two. Not tried on a real iPhone or iPad.

## Version 0.51: no sudden falls

- Found by walking off every road: 1,524 places where one stride dropped more than a kerb, up to 1.6 m, and 18 that ended in water.
- Roads and paths on a hillside now have an earth bank below the verge instead of a small cliff (`Terrain.ground`, `Ground.banked`).
- Nobody steps or rides off a ledge: they are turned along it (`Terrain.canStep`). Streams and ponds can only be paddled at the edge; the sea is still for swimming.
- A bicycle turning beside a bank no longer hops.
- `valleytest falls` walks and rides off every road and path through the real game loop and allows no fall.
- A car that has slid nose first down a river bank can back out again (`PlayerCar.dry`); `drivetest knocks` found one that could not.
- Parked cars could not be driven in the online city: a rule for visitors to a friend's shops also covered everybody exploring. The older tests only drove when playing alone. `citytest drive` now takes a parked car and a bicycle online with another person looking on.
- New panels (`guide.css`, `art.ts`): night blue, pictures for Map, Ride and Home, a back arrow, and five pages each for Settings and Missions. `paneltest` opens every page and follows each trip in Ride, on three shapes of screen.
- Not tried on a real iPhone or iPad.

## Version 0.50: new rooms, steady ground

| Check | Result |
|---|---|
| Every shop and the home, walked into from the pavement by keyboard | the front opens, the room and the player stay in view, the aisle is clear, stairs along the wall |
| Faces lying exactly on each other, ground floors | none |
| `valleytest` in every part, `drivetest`, `citytest`, `paneltest`, `homeplaytest`, `ridetest`, `rejointest`, `flighttest`, `valleyroomtest` | pass; those that depend on time were run one at a time |
| `onlinetest` on the production build | 15 of 15; one earlier run missed a wave that shows only for a moment |
| `losttest`: the style sheet or the streets lost on the way | opens after up to five lost requests; says so if they never come |
| Sudden steps in the road under a wheel | 3765 before, none after |
| Parked cars that can be driven away, of 167 | 61 before, 124 after |
| `drivetest knocks`: 231 blind drives | the car always comes away; 7 of 126 people boxed in against a wall were touched (0.49: 6 of 133) |
| Triangles in a room on a phone, against 0.49 | burger +17 %, arcade +29 %, fashion +31 %, home +43 % |

Known and older than this version: `airportterracetest` stops at the security check of the Maple Street airport (0.49 stops at
the same line), `doorwaytest` at the burger counter, `shopstairstest` at the factory. Not tried on a real iPhone or iPad.

## Version 0.53: a campfire on the start screen

- The picture is a photograph of the real mountain lookout with a camp put up for it (`scripts/title-camp.ts` and `scripts/title-props.ts`, taken by `scripts/title-photo.mjs`); the camp is not in the game.
- Everything held is fixed to the fist that was really drawn, and the script stops if a hand is more than 8 cm from its place. Every string of lights runs from post to post. A grip can now be tilted and turned (`tilt`, `yaw` in `Pose.grip`); the game's own grips use the same angles as before. The firelight flickers gently, and keeps still for people who ask for less motion.
- Three framings: wide phones, tablets and computers, and upright tablets. Looked at in 844×390, 667×375, 1180×820, 1440×810 and 820×1180: all three friends and the fire are clear of the buttons sideways.

### Walls and the camera, also in 0.53

- `src/valley/lens.ts` decides how far the camera behind the player may go and how high: against the walls, doors, floors, ceilings and stairs of every shop and of the house. In this view nothing is cut away any more (`src/valley/cutaway.ts`).
- `node scripts/lenstest.mjs burger,gym,home` walks in, round, up and down with the view turning. In every frame it checks that the camera is in no wall and no flight of stairs, that no wall is cut, and that the camera moves less than 0.95 m against the player. The largest step is 0.89 m, when spinning round in two seconds with the back flat to a wall.
- One look along the camera's way costs about 0.02 ms in software on the test machine.
- Known: on the stairs a small see-through ring can show around the player, seen from the side. Not tried on a real iPhone or iPad.

## Version 0.54: a clean picture on phones
- [x] Sharpness on a phone: `npm run test:sharp`
- [x] Smooth fades by day and at night, in phone size
- [x] First load in phone size: 6.7 MB became 3.9 MB
- [ ] Seen on a real iPhone

## Version 0.55: over the grass, together
- [x] Straight down 146 hillsides on foot and riding, and over garden fences: `node scripts/drivetest.mjs downhill` (stopped 3 and 16 times, at houses and trees; 21 of 22 fences or more hopped)
- [x] Two people on one bicycle, in a real room with two browsers: `node scripts/drivetest.mjs pillion` (needs `npm run dev:rooms`)
- [x] Hidden ledges at the foot of road banks: 589 samples became 257; those left are over real drops
- [x] Grass by day and at night in phone size. It adds 116,000 triangles in one draw on a phone (10 to 28 % of a view)
- [ ] Speed and look on a real iPhone

## Version 0.56: room to climb, seats that fit
- [x] All 21 shops walked from the door to the first floor, on to the roof and back down: `node scripts/stairstest.mjs` (at least 1.1 m clear all the way, and nothing within 0.5 m of the straight line from the door to the first step)
- [x] The surface under everybody's hips compared with the height they sit at: `node scripts/seattest.mjs` (619 seats in shops, 201 outdoors, 6 at home; none more than 5 cm out)
- [x] Before and after pictures of the shops, the pavement tables and the benches looked at by eye
- [x] Anglers on the jetties, the pier and the breakwater hold their rods; an empty seat has no rod over it
- [x] Shop trading, the camera indoors, the valley walk, the home and the town run again after the furniture moved
- [ ] `acrosstest`: on Maple Street (the older game) a far shop's sign can hide the player at some spots on the far pavement; the same 23 spots as in 0.55
- [ ] Look and feel on a real iPhone


## Version 0.57: real materials, light and water

- [x] `stairstest`, `seattest` (826 seats, 0 wrong), `valleytest` walk, home and town, `lenstest`, `sharptest`, `overheadtest`, `cameraturntest`, `chasewalktest`
- [x] `drivetest` all parts but `knocks`; `citytest` drive, people and private; `voicetest`; port, picnic, airport, traffic and fleet suites
- [x] Found by `drivetest sides` and put right: a private saloon could not be made, because its cabin lacked the marks its finished body had
- [x] Compared with 0.56 in software drawing: a phone frame takes about 8% longer and a desktop frame about 30%; the city opens 1 to 2 s later; memory in use 197 MB instead of 181
- [ ] The same in 0.56: `drivetest knocks` (1 of 362 held), `valleyroomtest` "food is passed", `railwaytest` second half, `griptest`, `motorstest`, `crossingtest`
- [ ] `acrosstest`: 33 checks pass, then it stopped before the end; the sign that can hide the player on Maple Street was not checked again
- [ ] Not seen on a real iPhone, iPad or graphics card

## Version 0.64: animated-movie people, and nothing in the air

- [x] New people (`tools/people`, `src/gfx/people`): original designs, baked into one file of about 590 kB
- [x] Clothes checked for the body showing through: 29 outfits, 32 poses, 8 views, near, middle and far (`scripts/fittest.mjs`); a few points of about 4 mm are allowed
- [x] 84 hand actions and 55 things to hold (`deeds.ts`, `props.ts`), with their own grips
- [x] Shop staff at their own machines, goods in their real size, a way of eating for every dish
- [x] Arrow driving in Settings; the wheel and pedals stay the default
- [x] Every shop searched for pieces that touch nothing standing on the ground, inside, outside, upstairs and on the roof (`npm run test:float`); the whole city searched the same way
- [x] Scenery beside hill paths stands on the ground as it is now, not as it was before the path was cut
Suites on the final state of 0.64:

- Pass: float (every shop, 0 pieces in the air), fit near, people, seats (outdoors, both halves of the shops, home), hand, shake (even, uneven, slow), ride, valley town. Passed earlier on 0.64 and not touched since: city, play, wheel, stairs, carslide, motors, market, marina, panel, drive, vehicles, rescue, map, save, and the valley parts floors, rail, port, home, gardens, park, air, airport and screen.
- Fail, and fail the same in published 0.63: valley falls (nine steep gully banks for a bicycle) and valley coast (the bench at the end of the pontoon).
- Known to be out of date from before: shoplife, crossing, night, shopstairs, some ui, beach, save and home checks of the old street.
- Not run here (need WebKit): overhead, atlas, homeplay, streetaccess, skylife, sandtrack, chasewalk. Nothing has been seen on a real phone.
- Last repairs: a new grip starts from the speed the hand already has, elbows swing round the arm instead of flipping, necks reach down inside every collar, aprons clear the walking hand, the foam rests on the car wash tower, and the hotel's key-card printer has a tray under the finished card.
- [x] Known, also in 0.63: the streets round the bridge and the market can snarl up for minutes now and then (put right in 0.74)
- [ ] Not tried on a real phone

## Version 0.63: new vehicles with real wheels

- [x] Wheels are marked where they are built, not guessed; all 20 kinds of vehicle checked at full lock by `npm run test:wheels`
- [x] Lamps on every kind of vehicle checked for place and side
- [x] New scooter, pickup, van, ambulance, lorry, flatbed, town bus, taxi and fire engine cab, looked at in a studio sheet and in the running city
- [x] Distant vehicles keep a real outline
- [x] Indicators show the side the car turns to: 90 of 90 junction turns, against 0 of 52 in 0.62
- [x] Closed cabs keep their roof and windscreen while the door is open
- [ ] Seen in 0.62 as well: now and then two vehicles overlap for a moment at a tight junction or outside the market car park, by up to about half a metre, in roughly one eight-minute run out of five
- [x] Flicker: surfaces of different colours in one plane went from 436 m² in 286 models to under 2 m² in 15 across the city, day and night (`npm run test:cityflicker`); on the old Maple Street from 2,763 m² to 47 m² (`npm run test:flicker` still fails its 3 m² limit, as it did before)
- [x] Shop fronts, sides and rooms with the camera moved by a hair at night: the worst shop went from 941 changing pixels to 15
- [x] Shops, buses and the airport tower looked at by day and night beside the version before: nothing has visibly moved; loading takes roughly half a second longer on the slow test machine (about 12.5 s in all)
- [x] Put right in 0.74, known since 0.62: now and then the streets round the bridge and the market snarl up for minutes, when a taxi or tow truck is wedged between others in view of the player
- [x] Both buses rebuilt as one rounded shell (`src/gfx/coachwork.ts`): cut wheel arches, flush curved glass, wraparound lamps, folding glass doors, and padded seats on the open deck
- [x] A car leaving a car park nose to nose with another no longer waits for ever while the player watches: after 10 seconds it joins the traffic
- [ ] Not tried on a real phone

## Version 0.62: real walking and running

- [x] Side pictures of a whole walk, run and jog, eight to a cycle, compared before and after, for the player and the townspeople
- [x] `kitmotiontest`: planted feet stay within 12 mm and on the ground, no knee snaps, the leg folds as it passes, a walk never leaves the ground, a run is in the air 40% of the time
- [x] In play: the player takes 2.5 steps a second walking and 3.3 running; townspeople about 1.7
- [x] `handtest` (new), a minute at the square and in the shops: 0 hand jumps; before it found 25 cm (hand to the neck) and 12 cm (wiping a table)
- [x] `shaketest` even and uneven: nobody shakes
- [ ] Not seen on a real iPhone, iPad or graphics card

### Cars that steer (built, version 0.62)

- Every car in the city now follows its front wheels, with the back wheels rolling only the way they point. Its front wheels are seen to turn.
- A car never moves sideways while it stands. Over the same minute of town traffic, back wheels used to slide 598 m in all; now it is 13 m over 14.7 km, and none of it standing.
- Stand in front of a car and it stops and waits. After a while it backs up if it is too close, waits for a gap in the oncoming cars, and steers round you with room to spare.
- Buses and taxis roll in to the kerb and are in place when they stop.
- Your own car turns about its back wheels, cannot turn while it stands, and turns no tighter than its wheels allow.
- New check: `npm run test:carslide` (add `stand` to stand in front of a car).

## Version 0.61: steady people

Measured by `scripts/shaketest.mjs` (every joint, picture by picture, with a phone's uneven picture times) and `scripts/dithertest.mjs` (everybody in town, about 3,300 person-seconds).

| What | 0.60 | 0.61 |
| --- | --- | --- |
| Largest jump of the player's arm, even pictures | 849 mm | 11 mm |
| Townspeople's trembling, uneven pictures (mean) | 0.26 mm | 0.03 mm |
| Largest jump of a townsperson's arm, uneven pictures | 362 mm | 35 mm |
| Times somebody turned and turned straight back | 124 | 16 |

The first figure for turning back was taken part of the way through the work, after bodies had been given weight but before people looked ahead and kept to a side; 0.60 itself was not counted.

- [x] `peopletest`, `seattest`, `valleytest walk` and `town`, `cameraturntest`, `chasewalktest`, `drivetest doors`, `lenstest burger`, `citytest people` and `private`
- [x] Friends online: worked out with late and early messages, the change of speed from picture to picture is about a quarter of what it was
- [ ] `valleyroomtest`: "food is passed" fails, as it did before this version
- [ ] Not seen on a real iPhone or iPad

## Version 0.60: a lodge of your own

- [x] New house in the city, inside and out; the original street keeps its own house, and prices, pieces and saves are unchanged
- [x] `valleytest home`: every piece bought on its own pad, all doors and stairs walked, bed, sofa, terrace, pool and garage
- [x] A map of where the player can stand reaches every room on both floors
- [x] `seattest home`: 6 seats, 0 wrong
- [x] `lenstest home`: 1195 frames through both floors and the terrace; never in a wall, no jump, no wall cut away
- [x] Pictures looked at by day and night, on a phone screen, from the street and garden, and at three stages of building
- [ ] Not seen on a real iPhone, iPad or graphics card

## Version 0.59: wheel and pedals

- [x] `node scripts/drivetest.mjs wheel`: real fingers on three screen sizes (844×390, 667×330, 1180×820), two thumbs at once
- [x] Nothing overlaps, and the wheel and pedals are gone on foot
- [ ] Not tried on a real phone

## Version 0.58: living people

- [x] Every person rebuilt in the same handmade style, the player's own character first and then everybody else
- [x] Pictures looked at from the front, side and back, close to the face, walking, running, talking, sitting on chairs and rugs, carrying, swimming, driving, startled, and standing on a slope
- [x] `npm run test:people` measures the running city: blinking out of time with each other, eyes, gradual faces, idle hands, starting at a horn and getting over it, and planted feet
- [ ] No ragdoll or cloth simulation: hair, scarves, skirts and coats swing by springs and bending, and falling over is a stumble
- [ ] Lips follow how loud a voice is, not its actual sounds
- [ ] Not tried on a real phone
- [x] Speed compared with 0.57 by software drawing: city on a phone screen about 407 ms against 396 ms a frame, on a desktop screen about 595 ms against 579 ms (within the spread between runs); the original beach 133 ms in both, after thinning the townspeople's shapes
- [x] Saving, voice, riding, driving, picnics, private rooms, seats, stairs and cameras behave as in 0.57
- [ ] Tests that fail in 0.57 too: one of 362 knocks holds a car, "food is passed" in the friends test, four checks of the old beach test, "a slow account" in the save test, and `griptest`, `crossingtest`, `railwaytest`, `shoplifetest`, `travelspeedtest`

## Version 0.65

- Choosing a character shows the people the game really draws: portraits are taken from the models by `tools/people/portraits.mjs`.
- Six people to choose from instead of fourteen. Every look keeps its number for saves and rooms, and somebody already playing as another keeps them.
- In Settings all six show at once; the riders on the loading bus use the same portraits.

## Version 0.66

- The campfire on the start screen is photographed again with the people the game draws now: Explorer toasting a marshmallow, Baker with cocoa, Courier playing the guitar, each with the grip the game uses for it. Camp, van and evening are unchanged. `node scripts/title-photo.mjs <folder>` takes it again.

## Version 0.67

- A friend standing right beside the player can be just outside the picture. The button to join their wave, heart, hug or held hands used to vanish then; it now stays on screen, on their side (`ValleyRoom.draw` in `src/valley/room.ts`).
- `uitest` holds a walking key until the steps are taken, instead of for a set time. Measured in game time, walking is 2.0 m/s and sprinting 4.8 m/s.

## Version 0.68

- [x] Every car, the pickup, van, ambulance, taxi and patrol car has a new body: smooth pressed panels, flush glass, wheels inside their arches, shaped lamps, bumpers and mirrors, visible door gaps. The code is in `src/gfx/car-body.ts` and `src/gfx/car-bodies.ts`.
- [x] Car paint reflects the sky and street.
- [x] Four new cars of our own design: Baron, Fellrunner, Grandee and Solenne.
- [x] Doors, seats and lamps are lined up with the new bodies.
- [x] Hug: cheek to cheek, faces no longer pass through each other, arms round the back.
- [x] Hand in hand: the hands stay joined and the two walk in step.
- [ ] Not tried on a real phone. The lorry, buses and fire engine keep their 0.63 bodies.
- Hug: both hands lie flat on the back. The tucked blouse has a whole neck edge behind, the bib's strap runs round the neck on the cloth, and its ties lie on the waist (`bibTucked`).

## 0.69: real vehicles, real lamps

- [x] The lorry, flatbed, city bus, open tour bus and fire engine are built anew (`src/gfx/heavy.ts`).
- [x] Every vehicle's lamps are part of its body. Headlamps, tail lamps, brake lamps and indicators light the very lenses it was built with (`LAMP` in `src/gfx/builder.ts`).
- [x] Baron, Fellrunner and Grandee are redrawn to the lengths, heights and stances of real cars of their kind (`src/gfx/car-marques.ts`).
- [x] Four new cars of our own design: Drover (open-air 4×4), Falchion (rear-engined sports car), Halcyon (seven seats) and Larkspur (family crossover).
- [x] Cabins are pressed from finer facets, so no metal shows through a window.
- [ ] Not tried on a real phone.
- Tyres have a bulging wall, a shoulder and grooves; alloys keep their own tone, dark or bright, with a disc and caliper behind them; seats, headrests, the wheel and the mirror show dark behind the glass; headlamps are clear glass over a dark bowl; and the big cars' doors are hollowed.

## 0.70: car interiors

- [x] Cabin, dashboard, seats, wheel, pedals and door linings in every driven car, taxi, pickup, van and lorry
- [x] View from the driver's seat, with a button for touch and C for the keyboard
- [x] Every model looked at from inside, day or night; doors and stepping in looked at on six
- [ ] A real phone: a driven car has more to draw than before (about 56,000 to 74,000 triangles), and that is not measured on one
- [ ] Buses, fire engine and scooters keep their earlier cabs

## 0.71: cars closer to real ones

- [x] Four named cars redrawn, looked at from the front, side and back, day and night
- [x] Every other model looked at again after the paint changed
- [x] Cabins in all traffic, parked, visitors' and friends' cars; drivers in those close by
- [x] Front wheels steer on traffic and on friends' cars (two browsers in one test room)
- [x] The port's lorry no longer stops the cabins from being built
- [x] Larger wheel and pedals on tablets, clear of the other buttons
- [ ] A real phone or tablet: speed and look are only measured in a desktop browser
- [ ] Buses, fire engine and scooters have no cabin

## 0.72: the Grandee, pressed panel by panel

- Seen in the real game: day, night, black, blue, red and white, door open, driver's view, back seats, phone landscape, and with the car's file blocked (falls back to the 0.71 shape).
- All 16 parts of `drivetest` pass, online ones included. The production build passes.
- In traffic it has 41,393 triangles, against 31,000 to 36,000 for the other styles measured, and it is quicker to build.
- Not tested on a real phone or iPad.
- `valleytest carparks` still fails on the same three car-and-wall touches as 0.71. `traffic` failed once (vans and a truck touching while turning) and passed on a second run; 0.71 passed its one run.
- Published on 31 December 2026 as version 0.72, build 191 (`994fc8dfe`), at the owner's request. All 45 live game files match the build, and the new SUV loads on the live site at phone size.

## 0.73: a walk that is a walk

- Measured in the new city before: Kit 2.02 m/s at 149 steps a minute; characters with a picked face 4.3 m/s on full running legs, 183 steps a minute.
- Now every character: walk 1.55 m/s, 114 steps a minute, walking legs; Run 4.8 m/s, 201 steps a minute. With the fastest shoes: 1.71 and 6.49 m/s.
- The steps to a car door are 1.55 to 2.1 m/s and the legs follow the distance covered.
- Passed: people (feet on the ground hardly move), valley walk, land, town, shops, home and air, drive doors, sides, knocks, others and friends, the online room suite, the interface suite, home play, build.
- The old street's chase-walk suite asks for WebKit, which is not installed here; the same steps pass in Chromium on 0.72 and 0.73 with longer waits for loading.
- Published on 31 December 2026 as version 0.73, build 192 (`3b605e0b6`), at the owner's request. All 45 live game files match the build, and the live game measures the same walk and run speeds. Not tried on a real phone.

## 0.74: the whole game checked

The owner asked for an audit of the whole game, and later for no more work on Maple Street. So the last rounds are of the new city and the parts both share.

Put right in the new city:

- [x] The view from behind no longer jumps in a doorway: the longest step from frame to frame was 1.75 m, now 0.57 m (burger shop, gym, home)
- [x] Bicycles ride over slopes and kerbs without steps; hopping over something takes a natural time
- [x] Long cars fit their bays; taxis, tow trucks and cars that wedge each other in free themselves
- [x] A queue behind somebody standing in the road waits, and no longer pushes through itself; lorries and buses keep clear of each other and of cars in their turns
- [x] Sofas upstairs can be sat on from in front of their table (arcade, tea bar, café); before, their own table kept people out of reach
- [x] Nobody is moved to another place while being watched
- [x] Café tables on the quay leave the way open; pickets, battens and posts reach the ground
- [x] Lamps and trim on the lorry, buses and fire engine no longer share a plane, so they no longer flicker
- [x] No top is so near the skin colour that it passes for skin

Put right on the original street before work on it ended: lorries get out of the factory and warehouse docks again, overlapping walls are gone, containers stand clear of buildings, and snow reaches the shoreline. Two of its tests, sunprint and airportterrace, still fail and were not looked into.

Left as it is:

- [ ] Two vehicles at the limit of a tight turn can still touch by a corner, by up to about 0.35 m of the square boxes the test measures; the test now allows 0.25 m
- [ ] With somebody standing in the middle of the market junction for many minutes, a few cars still edge through each other there
- [ ] During an emergency call one car may wait 45 to 80 seconds, in about one run out of five, and then frees itself
- [ ] 38 of 215 outdoor seats and 16 stands have no walking route for residents, within the test's limit
- [ ] Not tried on a real phone or tablet

- Published on 1 January 2027 as version 0.74, build 193 (`648c29f07`), at the owner's request. All 45 live game files match the build, and in the live game the view moves at most 0.38 m from frame to frame on the way into the burger shop.

## Version 0.75: Patty Palace as the flagship, and the tablet's steering wheel

- [x] Patty Palace has an exterior of its own: cream stone, a tall glass hall over the door, a lit crest and canopy, display cases at the sides and a crown on the roof. Looked at by day and night, desktop and phone size, early game and fully upgraded.
- [x] Bin, breaker cabinet and the Downtown signpost moved off its way in; other districts' signposts also keep 4.5 m from a shop where they can.
- [x] Steering wheel 205 px on an 1180 x 820 tablet (was 262); 90 px of thumb turns it fully to either side on three screens (`drive wheel`).
- [x] Suites: lens, float, flicker, sharp, stairs, city (shops, people, drive), drive inside, wheel, arrows and buttons, valley plan, walk, shops, floors 1of3, screen, spawn, drive, traffic, transit, rescue.
- Remaining: `valley life` fails now and then on a car at a crossing, in 0.74 as well (1 run in 6 there). Not tried on a real iPad.

Published: main merge `68b4475ee`, Cloudflare production run 53196410950, all 45 live files the same as the build.

## Version 0.76: inside the railway tunnel

Asked for: "inside the train, the tunnel inside is not feeling good and it is invisible."

- [x] Cause: there was no tunnel. The game hid the train and laid a black sheet over the picture for about fourteen seconds.
- [x] A brick vault with stone ribs, lanterns, a cable, track and ballast (`src/valley/bore.ts`), lit by its lamps; daylight near each mouth by day, hardly any by night.
- [x] The train, the player and the passengers stay in view, and the train keeps moving underground.
- [x] The join between the two sides is covered by steam, fully for 0.6 s.
- [x] Ground and grass are cut away round the vault while somebody rides, and no plant takes root over the shallow Westgate end, where flowers hung through the ceiling.
- [x] The eye stays inside the vault; the views from above look along the train underground.
- [x] `valley rail` checks all of that in both directions.
- [ ] Not tried on a real phone or iPad.

Published: main merge `155bbc88f`, Cloudflare production run 53238042308, all 45 live files the same as the build.

## Version 0.77: the airport outside, with underground and rooftop parking

Asked for: "Airport exterior need to be more real and nice ..including underground and top parking."

- [x] Terminal redrawn (`src/valley/terminal.ts`): long curved roof, steel trees, glass hall, canopy, doors in a stone portal, letters and signs. The steel trees are solid.
- [x] The same front with the roof garden open.
- [x] New control tower with its beacon on top; its foot goes into the slope.
- [x] Skyline Parking: underground floor, roof deck, ramps, lift, marked bays, cars to take on both floors.
- [x] Fixed on the way: a player saved underground came back on the roof, and a car saved underground came back on the street.
- [x] The pillars underground stand between the cars, not at the mouth of a bay, where a car backing out askew was caught by one (found by `drive bays`).
- [x] `valley garage` drives down, up, round and out, takes the lift, takes cars on both floors, saves and reloads.
- [ ] Not tried on a real phone or iPad.
- Known and older than this version: a queue of a few cars on Orchard Street can wait a little over 45 s (`valley traffic`, 1 run in 4 on 0.76 and on 0.77), and once in seven runs of `valley rescue` a rescue vehicle was held for 80 s.
- The windows upstairs in the terminal are still small panes on the inside.

- [x] **0.77 live.** Merged to `main` as `5bde47f3b`, Cloudflare production run `53255644135` succeeded, and all 45 files on hisanali.com match the tested build. `/` and `/lantern-quarter/` answer 200.

## Version 0.78: train smoke, and houses to walk into

Asked for: "THE TRAIN SMOKE NEED TO BE REALISTIC, AND PLAYER NEED MORE HOUSES, HE CAN ENTER MOST OF THE HOUSES IN THE GAME- BUT HIS OWN AS ONE"

- [x] Smoke: soft, lit puffs that roll, spread and drift.
- [x] 108 of 109 houses can be entered; the last has no way to its door on foot. The player's own home is still one.
- [x] Ten households, with hosts at their work, seats to use, real windows, and lamps clear of the view.
- [x] Fixed on the way: a door that shut behind the player pushed them out; grass grew through a floor; window frames hung in the air from above; furniture could squeeze somebody out through a wall.
- [x] `valley visits` walks in and out of every one, sits down, lets the door shut, and follows the lens in a sample of them.
- [ ] Neighbours' upstairs rooms are not open.
- [ ] Not tried on a real phone or iPad.
- [x] Fixed on the way: a front step beside a footpath was too high to walk over (found by `valley walk`).
- [x] `test:people` counted people off the side of the picture, whom the game leaves still on purpose; it now counts those in it.
- Known and the same in 0.77: 6 of 284 front doors have no way to them for the residents (`valley life`).

- [x] **0.78 live.** Merged to `main` as `ac49ed5d0`, Cloudflare production run `53267412018` succeeded, and all 45 files on hisanali.com match the tested build. Houses were entered on the live site by day and night.

## Version 0.79: people who notice each other

- [x] Cause: each group of people (residents, shoppers, passengers, park visitors, staff) knew nothing of the others. Two could stand in the same place for 2.4 s.
- [x] One rule for everybody drawn (`src/valley/elbow.ts`), the player's own shoulder, and a look from whoever was brushed.
- [x] Children no longer pass through the wall beside a door: they let go and follow in the grown-up's footsteps.
- [x] Pairs side by side, hand in hand, talking; single file where it is narrow; one umbrella for two.
- [x] Leaves open round the player in the view from behind.

Asked for: "push live and fix the flickerings .. a. lot of flickerings in game"

- [x] Shadows: under load a phone reused an old shadow picture for several frames, so bodies moved through their own stale shadow. Now drawn every frame, at a fifth to a quarter of the shapes of a picture.
- [x] People: a phone draws the nearest 18. The list was cut afresh every frame, so those around the 18th place blinked. They now keep their place and thin in and out.
- [x] Brake lamps went on and off within 2 to 6 frames; indicators could be cut short; cars at 130 m, and friends' cars at 190 m, went on and off at the line.
- [x] Shadows of houses just outside the frame were dropped while the camera turned; belts of far trees came and went at once when climbing.
- [x] Checked and not a cause: surfaces fighting for the same depth (237 pixels of 4 million over 14 views), and standing still at night (13 pixels or fewer).
- [x] `valley blink` is the lasting test. `valley jams` checks that a boxed-in van gets out.
- [ ] Fine edges (railings, grass, stripes) still shimmer a little when moving on the lower picture settings.
- [x] Feet no longer jump at the first step or a sharp turn (4 to 7 cm before), and a parent holding a child's hand starts at a horn too.
- [x] **0.79 live.** Merged to `main` as `f057b75e8`, Cloudflare production run `53312627330` succeeded, the page and its 31 script and style files on hisanali.com match the tested build, and the city was walked in on the live site. Still open: 6 of 284 front doors residents cannot reach, and no test on a real phone.
