# Empire Street roadmap

Status key: **Done** is playable now and covered by the automated tests. **Partial** works but is
deliberately small. **Planned** is designed for in the data model but has no gameplay yet.

## Phase 1: the burger restaurant (done)

- 3D movement with floating joystick, keyboard, collisions and a follow camera
- Grill production, visible stacks, carrying, counter service, physical cash
- Customer AI: enter, queue, order, wait, lose patience, pay, dine in, leave
- Dining tables with tips and trash, bulk orders, VIP customers, rush hours
- Staff with their own pathfinding and jobs: cashier, chef, line cook, cleaner, window clerks
- Staff training (speed, work rate, wage) and experience ranks earned on the job
- Uncapped upgrades for the player and for each business, with visible grill tiers
- Star rating that responds to service speed and drives customer traffic
- HUD, upgrade/staff/mission/map/settings sheets, guided first-run goals
- Autosave with versioned migrations, synthesized audio, haptics, day and night

## Phase 2: growth (done, except where noted)

- Takeaway window and a drive-through with cars that queue on the driveway
- Restaurant expansion: the building physically grows a second dining room
- Manager: banks cash, keeps the business earning while you are elsewhere
- Offline earnings (45% of estimated profit, capped at 3 hours)
- Second business, Bean Scene: bean crates feed espresso machines (a supply chain), a
  self-service pastry case, its own staff, upgrades and manager
- World map with eight districts, business status, and travel between owned businesses
- Renewable missions, lifetime statistics, seven-step rank ladder
- **Partial:** districts beyond Maple Neighborhood are listed with unlock thresholds but have no
  street to walk yet.

## Phase 3: a full first street (done, except where noted)

- Crust & Co., the pizzeria: a two-step kitchen (mixer makes dough, ovens turn it into pizza),
  dine-in tables, and a delivery hatch where scooter riders queue in a kerbside bay
- Golden Crumb, the bakery: batch ovens and a fryer, three self-service racks that customers
  shop from in one visit, a checkout-only till, and stock that goes stale and is charged as
  waste (with a "Glass Domes" upgrade that extends shelf life)
- Street events from level 4: festival (more customers), payday (higher prices), food critic
  (a rating swing and a cash bonus that depend on how they are served)
- Daily challenges on the real calendar, with a streak that raises rewards
- 27 achievements built on the recorded statistics, each with a one-off cash bonus
- Shop styles: six colour schemes per business, unlocked by player level
- Save format v2 with a migration from v1; `npm run test:phase3` covers all of the above
- **Partial:** styles recolour trim, awning, counters and sign as one scheme; choosing floor,
  wall and uniform colours separately is not built.

## Phase 3b: Commercial Street (done, except where noted)

- Commercial Street, a second walkable district behind a gate at the east end of the first
  street. It opens at $250,000 earned and is built on demand as the player walks towards it.
- Fresh Basket, the supermarket: stock-room pallets, aisles and chillers, and three checkout
  lanes that shoppers choose between by queue length.
- Polar Scoop, the ice cream shop: soft serve, shakes blended from milk, a counter and a
  walk-up window on the pavement.
- Sparkle Bay, the car wash: a forecourt, two wash bays that cars queue for and drive through,
  soap and wax tanks, and an exit lane behind the building.
- Weather: sun, cloud, rain and heat waves, shown in the sky and on the clock, with a different
  effect on each business.
- Supply contracts: six one-off deals in which one owned business supplies another (cheaper
  goods, better prices or more customers for the one supplied). The supplier needs a manager.
- Weekly challenges, Monday to Sunday, with rewards that follow the size of the business and a
  bonus chest for finishing all three.
- Power cut street event: machines stop and tills slow until the breaker by the shop door is
  reset, by the player for a bonus or by the manager after a wait.
- Six more achievements (33 in all); `npm run test:commercial` covers all of the above.
- **Partial:** a contract is a permanent bonus paid for once. Goods are not physically carried
  from the supplier to the buyer, and there is no running price to renegotiate.

## Phase 4a: Downtown (done)

- District gates are a list, so the street keeps growing east. Downtown opens at $100,000,000
  earned, behind a second gate and a square past the car wash. Later districts were re-priced to
  follow the real pace of the game (Beachfront $1.5B, Luxury $20B, Industrial $250B, Financial
  $3T, International $20T).
- Turbo Fuel, the petrol station: three pumps on a forecourt, fuel and oil carried from the
  store room, and a snack kiosk with its own till and staff.
- Thread & Co., the fashion store: three clothing lines, two tills, and a line that is in fashion
  each game day (sells for 60% more and nearly every shopper wants it).
- Volt House, the electronics store: parts are assembled into phones and laptops on workbenches
  before they reach the display tables.
- Branches: a managed business can be opened again in another town up to five times; each branch
  pays half of what the original earns.
- Three more supply contracts (nine in all) and four more achievements (37 in all).
- The version, build number and release date are shown in Settings and on the loading screen,
  with a check for a newer release.
- `npm run test:downtown` covers all of the above.

## Phase 4b, part one: the Beachfront (done)

- The Beachfront opens at $1,500,000,000 earned, behind a third gate and a promenade past the
  electronics store. Sand, palms and the sea replace the towers behind the shops.
- Starlight Cinema: a ticket for every customer plus popcorn and soda, six rows of seats facing
  a screen, an usher, a ticket window on the street, and showtimes: three shows a game day, with
  a rush while the doors are open and a lull in between.
- Iron Tide Gym: day passes with towels from the laundry, three treadmills and four weights
  benches, a smoothie bar with a juice window, and members who pay a fee every morning.
- Regional managers: one per district, hired from the map once every business there has its
  own manager. The district then earns 90% instead of 60% while the player is away and 70%
  instead of 45% while the game is closed.
- Four more supply contracts (13 in all) and five more achievements (42 in all).
- New engine pieces any later business can use: menu items every customer buys, seating with
  its own model and length of stay, showtime traffic cycles, and memberships.

## Phase 4b, part two: the Luxury District (done)

- The Luxury District opens at $20,000,000,000 earned, behind a fourth gate and a marble square
  with a fountain past the gym. Clipped trees and pale stone replace the sand.
- Oak & Ember, the furniture store: timber, a sawmill that cuts three planks from a log, three
  workshops, six showroom displays, two sales desks and a loading dock served by delivery vans.
- The Gilded Key, the hotel: key cards at reception, eight rooms where guests sleep, two
  housekeepers, breakfast from the kitchen and champagne at the lobby bar. Guests only arrive
  when a clean room is free.
- Reputation tiers per district (Local, Well Known, Popular, Famous, Legendary): earned by
  serving customers, never lost once reached, worth up to 15% on prices and 2.5 times the VIPs.
  Games saved before this start each district with a point for every customer already served.
- A fifth regional manager, four more supply contracts (17 in all) and five more achievements
  (47 in all).
- New engine pieces any later business can use: delivery vans, services that wait for a free
  table, and tables where the customer lies down.
- `npm run test:luxury` covers all of the above.

## Phase 4b, part three: the Industrial Zone (done)

- The Industrial Zone opens at $150,000,000,000 earned, behind a fifth gate and a works yard
  with a water tower past the hotel. Containers and chimneys stand behind the works.
- Cogwell Works, the factory: a steel delivery, a press that stamps three panels from a coil,
  an assembly line for washing machines, a CNC mill for gearboxes and a robot cell for robot
  arms. Three overhead conveyors move goods between machines by themselves. Machines jam after a
  run of work and stand idle until the player or a mechanic fixes them. Trade customers buy at
  the counter and lorries load at the bay.
- Northgate Logistics, the warehouse: two inbound doors where lorries drop pallets, two sorters
  that break each pallet into six parcels, forklift drivers, a collection point, a courier hatch
  where some couriers are on an express run and pay double if loaded in time, and an outbound
  bay for lorries.
- A sixth regional manager, five more supply contracts (22 in all) and four more achievements
  (51 in all).
- New engine pieces any later business can use: conveyors, machines that jam, mechanics,
  lorries, express orders with a deadline and forklift drivers.
- Tester codes take `B` and `T` as well as `K` and `M`.
- `npm run test:industrial` covers all of the above.

## Phase 4b, part four: the Financial District (done)

- The Financial District opens at $3,000,000,000,000 earned, behind a sixth gate past the
  warehouse: a granite square with a bronze bull and flags, glass towers behind, and a bank at
  the end of the street.
- Grand Arcade, the shopping mall: a department store with handbag displays, perfume counters
  and two checkout lanes; five shop units along the back wall, leased to a florist, a games
  shop, a watchmaker, a sweet shop and a bookshop, each with its tenant behind the counter; and
  a food court with a noodle wok, a bubble tea bar and four tables.
- Shoppers who have paid drop in at a unit, and each visit leaves the mall rent on that unit's
  counter. Every open unit draws more shoppers to the mall. Away income counts the rent, as far
  as the displays are stocked.
- A seventh regional manager, three more supply contracts (25 in all) and three more
  achievements (54 in all).
- New engine pieces: leased units, tables kept for the customers of one service, and a chance
  per service of going on to a table.
- `npm run test:financial` covers all of the above.

## Phase 4b, part five: the International Hub (done)

- The International Hub opens at $20,000,000,000,000 earned, behind a seventh and last gate past
  the mall: a square with a globe and seven flags, the airport's apron and runway behind it with
  a control tower and a hangar, and a multi-storey car park closing off the end of the street.
- Skyline International, the airport: a boarding pass printer, two check-in desks, a bag belt
  and the plane's hold, a duty-free shop with souvenirs and chocolates, and six rows of gate
  seats behind a window wall onto the apron.
- Passengers check in, drop a suitcase on the belt and wait at the gate. A plane leaves every 50
  seconds with everyone seated: each pays the fare, or half of it if their suitcase did not make
  it into the hold, and walks out through the boarding door. A countdown hangs over the door.
- The plane is a model of its own: the jet bridge pulls back, it taxis off and takes off, and
  the next one glides in over the rooftops, lands at the stand and the bridge goes out again.
- Away income counts the fares, as far as there are boarding passes and seats for everyone.
- An eighth regional manager, three more supply contracts (28 in all) and three more
  achievements (57 in all).
- New engine pieces: departures on a timetable, seats that hold their customers until the
  flight leaves, services that leave something behind on a producer, and producers fed only by
  customers.
- `npm run test:international` covers all of the above.

## Phase 5, part one: going public (done)

- The Stock Exchange stands in the Financial District's square, behind the bronze bull: steps,
  six columns, a stepped pediment, two flags and a green ticker board. Standing on the gilt bell
  in front of it opens the offer; walking across it does not.
- The exchange lists a company that has earned $3 trillion since its last listing, for
  floor(√(earnings in billions)) shares. Each share adds 1% to every sale, fee, fare, rent and
  estimate, for good. The offer shows the shares held, the shares on offer, the multiplier
  before and after, and exactly what is sold and what is kept. Listing needs a second tap.
- A listing sells every business with its upgrades, staff, cash, contracts, branches and
  regional managers, and closes every gate again. Level, XP, reputation, achievements, stats,
  daily and weekly challenges, shop styles, settings and the game's id are kept, so the account
  save treats it as the same game moving on. The new company opens with a "The bell rings!"
  welcome, shown once.
- Ranks and achievements count everything ever earned, across listings. Three new achievements
  (60 in all): Opening Bell, Serial Founder (three listings) and Blue Chip (1,000 shares). The
  map has a Stock market section, and the empire card shows the shares held.
- Measured with the AI player: the second company reaches the coffee shop manager in about 15
  minutes, against 66 the first time.
- `npm run test:public` covers all of the above.

Alongside it, from player reports:

- Shops no longer stop when the player walks away. Managed businesses within 16 m keep running
  in full on screen. A business with staff at the till but no manager stays open: 30% of its
  estimate waits in the till, up to fifteen minutes of takings. Managed ones still pay 60% (90%
  with a regional manager) straight to the wallet.
- Every owned business has a waste bin just inside the door. Walking past it with full hands
  tips everything in, so the player never waits for a counter to free up.
- Flicker: the shadow camera now moves in whole shadow-map texels, so shadow edges no longer
  shimmer while walking, and the adaptive resolution waits longer before rising again after each
  drop instead of see-sawing.
- Every station was checked against the walls of its building from all three camera angles.
  The only things that reach outside are the service windows built to: the drive-through, the
  takeaway, delivery, walk-up and juice windows, docks and truck bays.

## Night and the gates (done)

- The district gates were redesigned after a player could not read the Financial District's
  sign: the pole of the old arch stood in front of the billboard in every camera view. The
  billboard now stands between two pylons in the district's colour with pennants along the top,
  the pavement is marked by two low lantern pillars instead, and no street lamp stands in front
  of a gate. The Stock Exchange sign is larger and sits below the billboard, clear of the buttons.
  A test casts rays from the camera to the billboard in all three views.
- Nights are darker and lit for a cosy feel rather than flooded: small warm pools under the
  street lamps and the gate lanterns, headlights and tail lights on every car, van, lorry and
  scooter, a flickering candle on every dining table, pilot lights on machines, and warm
  downlights inside the businesses you own. All of it fades in at dusk and costs nothing by day.

## Living night and phone polish (done)

- Opening hours: a late-night rush at the burger shop, the pizzeria and the petrol station, a
  morning rush at the coffee shop and the bakery, and shops that are busier by day and quiet at
  night. Nightfall and the morning rush are announced, naming the player's own businesses.
- Neon signs: every owned business's sign has a neon tube round it that stutters on at dusk, in
  three groups so the street lights up one shop after another, with a glow above and a little
  colour on the floor below.
- Every lamp gives light: the bulb strings over the shop fronts, the runway lights and the tower
  beacon, machine signal lamps, the workbench lamp, hotel bedside lamps and showroom lamps all
  glow and light the ground around them, instead of showing as plain dots.
- Fewer passers-by late at night.
- Music: a tune for each of the eight districts, each in its own key, tempo and feel, changing
  on a bar line as the player walks through a gate. After dark it is quieter, lower and sparser.
- Graphics setting: Auto (adaptive, as before), Low (no shadows, pixel ratio at most 1.5, fewer
  passers-by) and High (pixel ratio up to 2.5, a 2048 shadow map, never lowered). Saved.
- `npm run test:night` covers all of the above.

## Your home, and a new airliner (done)

- The player's own home on a plot at the west end of the street, past the burger shop, where an
  empty laundromat used to stand: a fenced plot with a FOR SALE board, built pad by pad.
- Sixteen pieces from $20,000 to $500,000,000: the plot, the ground floor, a garden, a kitchen,
  a living room, a dining table, a staircase, the first floor, a bedroom, a bathroom, a study, a
  balcony, a garage, a sports car, garden lights and a swimming pool.
- Two real floors: the player walks in through the front door and up a fourteen-step staircase
  to the first floor, with collision on each floor, a rail round the stairwell and a door onto
  the balcony once it is built. The camera rises with the player.
- A cutaway view: from outside the house has its roof; inside the ground floor, the upper floor
  and the walls nearest the camera are hidden; upstairs, only the roof and the near walls go.
- Comfort: every piece adds 1 to 3 points, each worth 1% on every price on the street (21% for
  the finished home). The bedroom adds 2 hours of offline earnings.
- Windows glow at night; garden lights along the path and over the garden.
- A one-time message pointing to the plot, a Your home entry on the map with travel, two new
  achievements (Home Sweet Home and Dream Home), and the home is kept on going public.
- The airliner rebuilt: a rounded fuselage with a proper nose, windscreen and tail cone,
  swept wings joined to the body with flaps and winglets, engines on pylons under the wings, a
  tail fin and tailplanes, a belly fairing, landing gear, doors, and red, green and white
  navigation lights with a red beacon.
- Boarding fixed: passengers used to walk to the plane after it had pushed back. Boarding is now
  called twelve seconds before departure, while the plane is at the bridge; each passenger pays
  as they go through the door, and the door closes when the plane leaves.
- `npm run test:home` covers the home; `npm run test:international` checks that nobody boards
  after the door closes.

## Phase 5, part two: the wider empire (planned)

- A second city: a new street reached from the International Hub, with its own districts.
- Investors: a board that sets a goal for each listing and pays extra shares for meeting it.
- Progress is never reset except by a listing the player confirms.

## Flicker while walking (done)

- Separated overlapping faces on shop signs, door frames, planters, shelves, tills and home windows.
- Trimmed the last skyline building in each district to fit its lot.
- Shop floors, wall finishes and pavement use distance-filtered textures. The shadow camera covers the visible floor and walls through the supported zoom range.
- `npm run test:flicker` measures overlapping faces in the built city and checks shop wall tops and door frames. Its thresholds allow for small residual overlaps.

## Cosy music (done)

- A new soundtrack, made up as it plays from the chords of each tune: an electric piano, a felt
  piano or a harp over a warm pad and a round bass, with a soft room reverb.
- Nine tunes: one for each of the eight districts and a quiet one at home.
- Smooth chord voicings and a wandering eight-bar melody that rests every third time round.
- Slower, sparser, softer and darker at night; music-box bells in winter.
- Mixed under the sound effects.
- `npm run test:night` plays every tune offline (never silent, never clipping, quieter at night,
  bells in winter); `npm run test:home` checks the home tune.

## The snow season (done)

- Winter on the last two days of every eight-day game year, once Commercial Street is open, with
  messages when it arrives and when spring comes.
- Snow settles on every surface that faces up, drawn by the shared street material, so the whole
  city turns white without building anything twice. Strips of texture along the street keep it
  out of every shop, the house and the pool, and off the sea, and record what has been cleared.
- Falling snowflakes, a paler winter sky and light bouncing up off the snow.
- Winter weather (snow, cloud or sun), a snow column in every business's weather table, and a
  snowflake on the clock.
- Two snowploughs with blades, salt spinners and amber beacons, one each way; the traffic queues
  behind the westbound one; ploughed lanes are dark and wet and fill in again while it snows.
- A pavement sweeper with a spinning brush that waits for people in its way.
- Snowmen on the far pavement, and in the little plaza by the coffee shop.
- `npm run test:winter` covers the calendar, the settling and thaw, where snow lies, the weather
  and trade, the ploughs, the traffic queue, the sweeper and a reload in winter.

## The city makeover, part one (done)

- Upper floors over every shop, in a style for each district, with windows, flower boxes or
  shutters, a cornice and roof clutter. Not at the Beachfront or the airport, where the view
  behind is the point.
- Shop dressing: a tiled border, panelling, a clock, side windows, flower boxes on the front
  wall, planters and a chalkboard by the door, a striped door canopy and café tables outside the
  burger shop, coffee shop, pizzeria, bakery, ice cream parlour, gym and hotel. All of it stands
  against the shop front, so the pavement stays clear to walk along.
- The street: a parking lane in setts, a green cycle lane, zebra crossings at the plaza and every
  gate, manholes, drains, kerb furniture (planters, bike racks, newspaper boxes, bollards), and a
  far pavement with trees in pits, lamps, benches, bus shelters and a hedge.
- The camera looks a little further into the shops, so less of the screen is road.
- The repeated ground detail is split into 40 m chunks so only what is on screen is drawn: the
  street draws fewer triangles than before the makeover.
- Part two followed straight after (below).

## The city makeover, part two (done)

- Interiors per business: a floor (checks, planks, tiles, terrazzo, concrete or carpet) with a
  darker border, a back wall finish (brick, tiles, wood, stripes or plain paint) above the
  panelling, and wall shelves of jars, bottles, plants or books, or framed pictures, in the
  corners. Corner plants stand where they block no station, pad or door.
- The Beachfront: each shop you own there gets a roof terrace with decking, a white rail, loungers
  under parasols, potted palms and a line of flags, instead of upper floors.
- The skyline: four kinds of backdrop building (plain, pilastered, with balconies, glass curtain
  wall), tall ones stepping back near the top, a ground floor of shops with an awning band, and
  water towers, aerials or air-conditioning units on the roof. Night windows line up with the new
  window grid.
- The gate squares: festoon lights strung from the gate posts to two poles at the back of each
  square, glowing after dark (not at the Financial District gate).

## Look and feel pass (done)

- Characters rebuilt as jointed figures: shaped bodies, faces, elbows and knees, hands, shoes,
  six haircuts, skirts, shorts, backpacks, aprons for staff, a shirt front and tie for managers.
- Walk, idle, carry, sit-and-eat, ride and cheer poses.
- Passers-by on both pavements; delivery scooters have a real rider.
- Camera zoom: three levels in Settings, pinch and mouse wheel, saved with the game. The default
  view stands further back than before, with a ring on the ground under the player.
- Chairs lowered to fit seated customers.

## Save safety (done)

A player lost their game: their app kept no local data between visits, the account was slow to
answer, a new game started, and once it had been open as long as the saved one it was uploaded
over it. Saves are now tied to a game id instead of compared by play time.

- The account's game is only replaced by a later moment of the same game.
- The start screen waits for the account when the device has no save.
- Two different games with progress are put to the player; the one not chosen is kept as the
  previous game and can be brought back from Settings.
- Settings shows when the account was last saved and has a Save now button.

## Across the street, part one (done)

- The far side of Maple Street gets shops of its own, facing the four the player starts with.
  The camera stays put: a shop across the road is drawn turned round, with a low back wall
  towards the camera and a shopfront, glazing and sign on the road side, so the camera looks
  straight into it. The shopfront is kept low enough that nobody on the far pavement is hidden.
- Under the hood a far shop simulates exactly like a near one and only its boundaries are
  turned: positions, paths, collision, piles, flying items, particles, bubbles, lamps and snow.
- **Lucky Noodle** (opposite Patty Palace): wok ranges in the shop window, a counter, four
  tables, a wok cook, a cashier, a cleaner and a manager.
- **Pixel Arcade** (opposite Bean Scene): token machines, a token counter and four arcade
  cabinets that customers play standing until their tokens run out. A **claw machine** the
  player plays: $500 a go, always a prize, eight plush toys of differing rarity, a prize shelf
  that fills up, and a collection kept in the save.
- **Pearl Tea** (opposite Crust & Co.): a tea bar in the window and a walk-up window with its
  queue on the far pavement, then a counter and tables inside.
- Each goes on sale once its neighbour has grown, with a message pointing across the road.
- New achievements: Both Sides of the Street, Grabby Hands and Claw Master. Global Empire now
  means owning every business. The map tags the three *across the road*. The regional manager
  counts them only once they are owned.
- `npm run test:across` covers them; `npm run test:flicker` now scans them too.

## A second floor for each kind of business (done)

- Every shop's second floor used to be the same dining hall behind the same arches. It now
  follows the business, inside and out; only restaurants and cafés keep the dining hall.
- Eleven kinds of room: dining hall, market hall, boutique gallery, showroom, screening room,
  training floor, games floor, sky lounge, workshop gallery, dispatch floor and departure
  lounge. Each has its own floor, mats and fittings (shelving, clothes rails, display islands,
  room sets, recliners, gym machines, arcade cabinets, tea tables, workbenches, pallet racks,
  gate seats).
- Five fronts at first: the arched loggia for restaurants, a glazed shopfront with awnings,
  an industrial bay with a steel beam, a marquee band, and a glass terminal, with the room's
  name on a plate on the balcony rail. (The next section replaces these with twelve.)
- You can sit only where the room has seats; guests stand and browse elsewhere. The upgrade's
  name and description say what the room is.
- `npm run test:shop-stairs` checks the room, front and seating of every shop.

## Fronts, roofs and holiday flights (done)

- The second floors still read as one building repeated: every one was an open balcony under
  a roof garden. There are now twelve fronts and eleven roofs, and no two neighbours on the
  same side of the road share either.
- Seven of the fronts are closed in with real walls and windows (conservatory, curtain wall,
  masonry, deco, shed, brick works, terminal); five stay open (loggia, terrace, awning
  balcony, industrial bay, marquee). Closed rooms lose the balcony rail.
- Roof-line pieces that stand above the roof (the cinema's stepped parapet and blade sign, the
  factory's sawtooth roof-lights and chimney, the warehouse gable, flags, the radar mast) are
  left off the far-side shops, where they would hide the pavement from the camera.
- The third-floor upgrade names the roof it opens (pool, helipad, ball court and so on), and
  the walkable roof takes that roof's colours, edging and centrepiece.
- The player can board the airliner: pay the fare at the gate during the boarding call, ride
  the take-off, land on one of three holiday islands, collect a passport stamp and a
  first-visit bonus, walk the island, and fly home from the aircraft steps. The island is
  built when the flight lands and put away on the way home; a game closed on holiday reopens
  at the gate.
- `npm run test:flight` covers the whole trip; `npm run test:shop-stairs` checks the variety.
- Next for flights: something to do on each island (a souvenir stall, a boat trip), a page in
  the HUD for the passport, and friends seeing each other on holiday in online rooms.

## Across the street, later parts (planned)

- Shops across the road in Commercial Street, Downtown and the districts beyond.
- More things to do yourself, like the claw machine: a photo booth, a shooting gallery.

## The world rebuild (in progress)

A compact river valley to explore, built phase by phase behind `?world=valley` in the dev server.

- Phase 1 (done): the master plan, 44 connected roads and 19 paths, four road bridges, traffic,
  walking, cycling, driving, the map and directions.
- Phase 2 (done): Downtown and Old Town with four squares, lanes, round corner buildings, stone
  paving, shop signs, night life and people about.
- Phase 3 (done): the 20 businesses, each with its own building, address, customers, vehicles,
  staff, stairs, upstairs room and roof.
- Phase 4 (done): your home, seven neighbourhoods, gardens, garages, pools and apartment houses.
- Phase 5 (done): Central Park with its pond, playground, rose garden and bandstand; river banks,
  jetties, outdoor dining and 108 seats that work.
- Phase 6 (done): the broad beach, the Long Pier, Lantern Marina and its lighthouse, the coast road, and swimming in the sea.
- Phase 7 (done): the mountain road, waterfalls, forest trails, Lantern Glade, the hillside village and the summit view over the real city.
- Phase 8 (done): the airport and its holidays, a railway with two stations, Harbour Wharf with its crane and lorries, a warehouse, a timber yard and workshops.
- Phase 9 (done): traffic with destinations, two bus lines and six taxi ranks you can ride from, five car parks, and Valley Rescue with its fire engine, ambulance and patrol car.
- Phase 10 (done): 348 residents with homes, work and a day of their own, who cross at the crossings and mind the traffic, and distant shops that keep earning.
- Phase 11 (built): layered skies and weather, mist, wind, chimney smoke, leaves, fireflies, snow, softer night light and quiet weather sounds.
- Phase 12 (built): the geographic map, an optional small map, directions, separate driving controls, phone layouts, and steady overhead and rear cameras.
- Phase 13 (built): rooms for up to six friends in the new city, with lifts, shared shops and home, room codes that lead to the right city, and a safe place to stand for every old position. Measurements on real phones and the open notes on 10 to 12 are tracked in `docs/world-rebuild/CHECKLIST.md`.

## A quicker, kinder start (built, version 0.46)

- The city is put up in small pieces (`src/valley/groundwork.ts`), beginning quietly while the start screen is showing, so the page no longer stands still for the whole build. The sums behind the streets, squares and woods are faster and give exactly the same city.
- Materials are prepared before the first picture instead of during it.
- While that happens a night bus drives through the city with the player on the top deck (`src/ui/ride.ts`). Its line fills in with what has really been done. The music starts with the tap and carries on into the game.

## Drive anything (built, version 0.46)

- Everything on wheels in the new city can be driven: the traffic, taxis, buses, lorries, vans, scooters, parked cars, cars in driveways, customers' cars, the fire engine, the ambulance and the patrol car. A moving one is flagged down first. Parked bicycles can be ridden off and left anywhere (`src/valley/borrow.ts`).
- Getting in is acted out: round the car, the door, the step in, sitting down, the door again (`src/valley/boarding.ts`). The driver gets out first, waves and walks off.
- Cars drive over pavements, squares and grass as well as the road, reach 70 km/h, and a knock never holds them. Pull the stick back to brake and then reverse; there is no reverse button. A speed control sets the top speed.
- People skip out of the way.
- Traffic can no longer lock up for good. A lorry shut in half way out of a yard backs up and tries again, and when a queue has stood for 80 seconds the vehicle at its front edges past the others (`src/valley/traffic.ts`).
- On Maple Street the cars are faster, reverse sooner and slide off what they hit. Getting in is still instant there.
- Next: doors on Maple Street, friends' passengers using the doors, and driving trains, boats and planes.

## A new way in (built, version 0.45)

- A new start screen, logo, lettering, buttons, menu and settings, laid out for a phone held sideways first.
- Explore together: a shared city with no business, 20 people to a city, and private cities with a code.
- Talking: phrases and emoji for everyone, typing in rooms with a code, with mute, report and a filter.

## Platform and polish backlog

- Capacitor wrapper for iOS and Android, native haptics and status-bar handling
- Localization: all player-facing text already lives in config and `ui/hud.ts`

## Monetization

None is implemented, and nothing in the game is balanced around it. If it is ever added, the
natural hooks already exist as single functions: opt-in rewarded boosts would call
`Game.addCash(..., bonus = true)` or set a timed multiplier, and cosmetic purchases would write
to the business theme. There will be no forced ads and no paywalled progression.

## Engineering rules for future phases

- A new industry should be a new `BusinessDef` plus models. If it needs a mechanic the four
  station types cannot express, add an option or a station type rather than special-casing a
  business (delivery hatches, batches and shelf life were all added this way).
- Balance changes go in `src/config/economy.ts` and are checked with `npm run test:play`.
- A change to the save shape that is not just a new field with a default bumps `SAVE_VERSION`
  and adds a migration (new fields are filled in by `migrate()`).
- Keep a frame at a few dozen draw calls: merge static geometry, instance anything repeated.

## It always opens (built, version 0.47)

- A game file that is lost on the way is fetched again, several times and once the phone is back online. Safari
  keeps a failed file in mind, so the page starts itself again if it must, twice at most. Before, one lost
  file ended in "The city could not start here"
- If a file really cannot be had, the start says so with a "Try again" button and the reason in small print
- Car speed is chosen in the settings only; the driving screen keeps a small km/h reading
- Reversing against a building opens a wider view of the car, and on a sideways phone the cookie notice sits
  at the top instead of over the driving stick

## In by either door, and running by thumb (done, version 0.48)

- Whoever stands at the passenger's side gets in there: door, seat, door shut, then across to the wheel, one leg
  after the other. If the driver's side is blocked on the way out, it goes the other way about. Friends see it too
- A Run button on touch screens, in the city and on Maple Street. Tap it to run, tap again to stroll; it also
  swims faster, and steps aside at the wheel, on a bicycle and on a seat
- Seven new shapes of car, on the road, in the car parks, on people's drives and at the shops: bubble car, estate,
  sports car, 4×4, limousine, camper and beach buggy. Each has its own size, speed, doors and lamps

## One place to open and close (built, version 0.49)

- The menu, settings, missions, map, chat, orders and people all open from the menu's corner, and the round button
  that closes them is always where the menu button was: open and close with the thumb in one place
- They also close by swiping the heading to the right (touch), pressing the city beside them, or Escape
- The map fills the screen and grows out of the small map. On phones the list of places is folded away until a tab
  is pressed; the route, the card of a place and the zoom buttons no longer lie over each other
- Messages come one at a time in one place, wait while a panel is open, and are told once it closes
- Settings, missions and the other sheets are the same cream paper as the menu

## Talk with friends (built, version 0.52)

Friends in a room with a code can talk to each other anywhere in the city: a microphone beside the chat, green while it is on, with the names of those speaking. Phones play sideways only and ask to be turned when held upright. The cookie card opens only when somebody asks for it.

Planned: a relay for the few networks that do not let two devices connect directly.

## No sudden falls (built, version 0.51)

Hillside roads and paths have sloping banks instead of small cliffs, nobody walks or rides off a ledge or into a stream, and a bicycle no longer hops beside a bank. `node scripts/valleytest.mjs falls` checks it.

The same version has new menus, in night blue with paper-cut pictures: the menu, Ride, map, chat, people, and Settings and Missions kept in five short pages each. Ride also shows the way to the nearest bus stop, train and plane. And parked cars can be driven in the online city too, which only worked when playing alone.

## New rooms, steady ground (built, version 0.50)

- Every shop is furnished afresh in the new city: timber posts and beams, plaster with patches of old brick, plank,
  tile and herringbone floors, shelves, pictures, plants, string lights and warm lamps. Each business has its own
  colours, floor and things to look at
- The stairs climb along the side wall, with a screen and a rail, and leave clear aisles from the door to the counter
- The upper floors have sofas, tables, workbenches, displays or gym machines to suit the business, on both sides of an aisle
- The home has a new hall and stairs, a sitting room with a brick fireplace, a country kitchen, a farmhouse table, a
  four-poster bedroom, a bathroom with a clawfoot bath, a study and a reading corner. Bought furniture still shows
- Walls and floors melt away gradually and evenly instead of flickering, and their shadows go with them
- Wheels follow the ground without steps, on roads, pavements, drives and forest slopes; plots meet the pavement level
- Many more of the parked cars can be driven away, with a longer reach
- Trees, houses and people fade in further away instead of appearing close by
- The city no longer opens without its style sheet when a file is lost on the way: it asks again first
- A button in an open panel is never replaced under the finger, so a tap no longer goes missing
- A car that has waited too long for a parking space no longer blocks the car park for good
- A car caught with a corner in a bank or wall can always be driven off again
- Maple Street, the first version of the game, keeps its own rooms

## A campfire to start from (built, version 0.53)

The start screen shows three friends on a road trip, in place of the square outside the cinema: a camper van with its door open and its roof piled with luggage, tents, strings of lights and a campfire, at the mountain lookout above the city and the sea. One toasts a marshmallow, one has a mug, one plays the guitar.

The same version stops walls from showing their insides and from coming and going:

- Behind the player, walls, floors and roofs stay whole. The camera keeps inside the room, looks through a door only while someone stands at it, and follows up and down the stairs
- With its back to a wall it rises and looks over the player's head; it draws in evenly before a corner comes round
- From overhead a roof opens in the doorway, no longer for everyone who walks past

## A clean picture on phones (built, version 0.54)
- Phones start at a pixel ratio of 2 instead of 1.5. Auto judges the usual frame, not the average, so a stumble while
  something loads no longer blurs the picture; it stops at 1.5 (1.05 only under twenty frames a second) and recovers sooner.
- Scenery and walls fade by parts of a dot instead of a pattern of dots, and rich shapes reach further on phones.
- The three large pictures are WebP: 3.5 MB became 0.6 MB.

## Over the grass, together (built, version 0.55)
- Grass and gardens have real blades of grass round the player (`src/valley/grass.ts`): one draw, thinning out with distance, parted by feet and wheels.
- Low fences, hedges, holding walls and banks are hopped over by walking or cycling on into them (`src/valley/vault.ts`); trunks and posts are slid past. Tall walls, houses and real drops still stop you.
- An unseen wall over open ground near bridges is gone, and the banks beside roads run out onto the land instead of ending in a hidden ledge.
- In a room or the shared city, a friend can hop on the back of a bicycle.

## Room to climb, seats that fit (built, version 0.56)
- In every shop you can walk in a straight line from the door to the stairs: tables, tills, racks and counters that stood in the way have moved, and nothing is placed on that line, in front of the first step, on the landing or at the top of the roof stairs.
- Everybody sits on their seat with their feet on the ground. Each kind of seat has its own height: café and dining chairs, stools, sofas, booths, benches, loungers, cinema and airport rows, buses, trains and boats.
- Pavement tables stand clear of the flower boxes and the menu board, which picks a free stretch of the shop front.
- Stairs are only entered by walking towards them, and can be stepped off sideways at either end.
- Steam and smoke are soft wisps instead of small white cubes.
- Anglers hold their rods in both hands, the line runs down to the water, and the rod goes home with them.


## Real materials, light and water (built, version 0.57)

- Everything in the shops is made of something: wood has grain, metal shines, stone and tile catch the light. Counters and machines have doors, drawers, handles and vents. Lamps light the wall and floor around them, and things rest in soft shadow.
- Glass is clear and reflects the sky. Walls are weathered. Wet roads and water mirror the street, water has layered waves and depth, and trees have leaves that move.
- Wheels turn and steer, and car bodies nod, dip and lean on springs.
- The picture has edge smoothing, contact shadows, restrained glow around lamps and soft sun rays. There is no film grain. Phones keep the materials, leaves, water and lamplight, and leave out the mirror search, contact shadows and sun rays.

## Animated-movie people, and nothing in the air (built, version 0.64)

- Everybody is modelled again as an original animated-movie character: a large head, big lively eyes with lids and brows, a soft face, shaped hair and real hands with fingers.
- Clothes are made round the body that wears them: dresses, coats, aprons, hoods and uniforms in twenty-nine outfits, each checked for skin showing through in every kind of pose.
- Every action has its own grip and motion. A burger is held in both hands, a dumpling between chopsticks, a pizza slice by its crust, a cup by its handle; there are eighty-four hand actions with fifty-five things to hold.
- Shop staff work at the machine that belongs to the job, with the right movement. Goods have their size in life, guests eat each dish its own way, and upper floors have guests of their own.
- Children walk hand in hand with a parent, and passengers hold on.
- Settings has a second way to drive: arrow buttons. The steering wheel stays the default.
- Nothing hangs in the air: rails, signs, lamps, plants, roof ornaments, tools and hillside scenery all meet what carries them. `npm run test:float` keeps it so in every shop.

## New vehicles with real wheels (built, version 0.63)

- Every wheel turns on its own hub. Before, the game guessed which parts were wheels, so on some cars the wheels sat at window height, turned bodywork with them, or swung into the car when steering.
- Buses, taxis, scooters, customers' cars and friends' cars turn and steer their wheels too.
- Brake lights and indicators sit on the vehicle they belong to, and the indicator is on the side it turns to.
- A new scooter: curved shield, round cowls, whitewall tyres, mirrors, leather saddle and a delivery box on a rack.
- The pickup, van, ambulance, lorry, flatbed, buses, taxi and fire engine cab are built again with curved panels and tinted glass instead of solid blocks.
- Vehicles far down the road keep their real outline instead of turning into plain boxes.
- Both buses have rounded bodies, flush glass, folding doors and padded seats on the open deck.
- No more flicker where two surfaces lay in one plane: windows, frames, shop fronts, signs and trims now each stand a few millimetres clear of what is behind them. This is done once while the city loads, for every model.
- New checks: `npm run test:wheels` and `npm run test:cityflicker`.

## Real walking and running (built, version 0.62)

The walk and the run were made again after how people really move.

- Walking: the heel lands first, the foot rolls over the toes, the knee folds and the foot swings low under the body. One foot is always on the ground.
- Running: the heel folds up behind, the knee comes through bent and the foot is already coming back when it lands. The body leans about 6 degrees instead of 11, so a run no longer looks like a row of leaps to the front.
- Joggers take short, quick steps for their speed instead of slow sprint strides.
- Both of the player's arms swing; the hand goes back to the bag strap when standing. Shoulders and hips turn against each other.
- A hand that goes to the neck swings out in front instead of through the shoulder, and people bend down to wipe a table and straighten up again.

## Cars that steer (built, version 0.62)

- Every car in the city now follows its front wheels, with the back wheels rolling only the way they point. Its front wheels are seen to turn.
- A car never moves sideways while it stands. Over the same minute of town traffic, back wheels used to slide 598 m in all; now it is 13 m over 14.7 km, and none of it standing.
- Stand in front of a car and it stops and waits. After a while it backs up if it is too close, waits for a gap in the oncoming cars, and steers round you with room to spare.
- Buses and taxis roll in to the kerb and are in place when they stop.
- Your own car turns about its back wheels, cannot turn while it stands, and turns no tighter than its wheels allow.
- New check: `npm run test:carslide` (add `stand` to stand in front of a car).

## Steady people (built, version 0.61)

People no longer tremble or jerk, the player and the townspeople alike.

- Breathing, leaning and turning are measured with the game's own steps, not the wall clock, so a late picture no longer looks like a stumble.
- An arm glides from what it was doing to what it does next: starting to walk, waving, taking hold of a rail and letting go.
- Bodies gather speed into a turn and settle out of it, instead of swinging up to 40 degrees in one picture.
- Townspeople look where they are heading and keep to the side they chose to pass on.
- Friends online follow a smooth line between messages.
- A thumb resting near the edge of running no longer switches it on and off.

## A lodge of your own (built, version 0.60)

Your house in the city is a new building. The house on the original street stays as it was.

- **Outside.** A gabled timber lodge with a shingle roof, a stone chimney, a balcony on braced posts, a deep porch and a matching gable over the garage.
- **Space.** The house reaches 4.4 m further back and its rooms are open to the rafters. The great room is two storeys high, with the gallery looking down into it. The stairs climb along the west wall, out of the way.
- **Rooms.** A stone fireplace with a deep sofa, a ladder library, a kitchen with an island, a long dining table, a study and piano in the gallery, a bedroom with a window seat and a bathroom with a tub and shower. The bedroom and bathroom doors slide.
- **Garden.** Glass doors open on a paved terrace with a pergola, a fire ring, a greenhouse and vegetable beds.
- Prices, pieces, comfort, seats and saved houses are the same. A house already built appears in the new form.

## Wheel and pedals (built, version 0.59)

- Cars in the city are driven by touch with a steering wheel, an accelerator and a brake. This is the usual way now.
- The wheel turns with the thumb and comes back by itself. Its middle is the horn. The driver's own steering wheel follows it.
- The brake stops the car and, still held, backs it up: there is no reverse button. Off both pedals the car rolls on.
- The view keeps behind the car. A drag anywhere on the picture looks round, and comes back.
- The thumb drag is a choice in Settings. Keys, bicycles and Maple Street, the original game, are as they were.

## Living people (built, version 0.58)

- People keep who they are and the handmade film look, with better making: shaped faces with lids, lips, ears, brows and lashes, separate locks of hair, hands with fingers, bending limbs, seams and folds in their clothes (`src/gfx/face.ts`, `flex.ts`, `tailoring.ts`, `market-cast.ts`).
- They walk on planted feet with weight in the hips, start and stop over a few steps, and set each foot to the slope or kerb under it.
- Twenty feelings show in the face, the shoulders, the breathing and the pace, and fade by themselves (`src/gfx/mood.ts`). Eyes blink, dart and meet yours, and the head follows.
- Mates take turns talking and listening. A horn or a crash makes people start and look, waiting makes them bored, rain makes them hunch, and somebody you bump into remembers it for a minute.
- Sitting people rest their hands on their thighs, sit cross-legged on rugs, and hold what they are eating.
- In a room, lips move for whoever is speaking, and friends look at them.
- Footsteps sound like what is under them, for you and for people close by. You are out of breath after a long sprint.
- Near people have everything; from 26 m off the small movements are worked out less often or left out.

## Real vehicles (built, version 0.69)

- The lorry, flatbed, buses and fire engine have new bodies, and the lamps of every vehicle are part of its body.
- Three cars are redrawn and four are new: Drover, Falchion, Halcyon and Larkspur. All are original designs under their own names.
- Tyres have a bulging wall, a shoulder and grooves; alloys keep their own tone, dark or bright, with a disc and caliper behind them; seats, headrests, the wheel and the mirror show dark behind the glass; headlamps are clear glass over a dark bowl; and the big cars' doors are hollowed.

## Car interiors (built, version 0.70)

Fitted cabins in every driven car, taxi, pickup, van and lorry, a view from the driver's seat, and lined doors. Buses and the fire engine could follow.

## Cars closer to real ones (built, version 0.71)

Redrawn bodies and paint, cabins and drivers in every car, front wheels that steer on everybody's cars, a real steering column, and larger driving controls on tablets. Cabins for buses, the fire engine and the scooters could follow.

## People who notice each other (built, version 0.79)

- Everybody drawn steps aside for everybody else, and the player brushes past instead of through.
- Friends and couples out together, one umbrella between them, children in single file at a doorway.
- A steady picture: no more flickering shadows, lamps, people or cars.
- Next: a keepsake trail through the neighbours' houses with fireworks at the end, a photo button, and the six front doors residents cannot reach.

## Neighbours' houses and train smoke (built, version 0.78)

108 houses open their doors, each furnished for one of ten households. The train's smoke is soft, lit and carried by the
wind. Not done: neighbours' upstairs rooms, and one house whose door cannot be reached on foot.

## A new airport front and car park (built, version 0.77)

- A glass terminal under a sweeping roof, a new control tower, and a forecourt with bollards and planters.
- Skyline Parking: one floor underground and one on the roof, with ramps and a lift.

## Inside the railway tunnel (built, version 0.76)

- A real tunnel for passengers in place of the black sheet: brick vault, stone ribs, lanterns, track and daylight at each end, by day and by night.
- Every view looks along the train while it is underground, and goes back to the player's own choice outside.

## Patty Palace as the flagship (built, version 0.75)

A new front, sides and roof for the first shop, by day and by night.

## The whole game checked (built, version 0.74)

- Every test of the new city run, the faults found put right, and the tests brought up to today's looks and pace
- The original street is left as it is from here on, at the owner's request

## A walk that is a walk (built, version 0.73)

- One calm walking pace for every character in the new city, with walking legs; Run is a clear step up
- The walk to a car door follows the ground too

## A big SUV built like a real one (built, version 0.72)

The Grandee is pressed panel by panel in Blender and packed into one small file. If the owner likes it, the other cars follow the same way, one at a time.
