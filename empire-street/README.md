# Empire Street

A mobile-first 3D arcade idle tycoon. You walk around a real 3D street, cook, carry, serve,
collect cash and reinvest it: first into one burger grill, then staff, a drive-through, a bigger
restaurant, a manager who runs it without you, and then three more businesses along the street,
each with its own workflow: a coffee shop, a pizzeria with scooter deliveries and a bakery whose
stock goes stale. Across the road from them stand three more: a noodle bar, an amusement arcade
with a claw machine you play yourself, and a bubble tea bar that serves through a window onto the
pavement. Past the gate at the end of the street is Commercial Street: a supermarket with
checkout lanes, an ice cream shop that lives and dies by the weather, and a car wash where the
customers are cars. Past a second gate is Downtown: a petrol station with a kiosk, a fashion
store whose customers follow the trend of the day, and an electronics store that builds what it
sells. Past a third is the Beachfront: a cinema that fills up every time the doors open, and a
gym whose members pay every morning. Past a fourth is the Luxury District: a furniture store that
saws its own timber and sends delivery vans out, and a hotel that can only take a guest when a
clean room is waiting. Past a fifth is the Industrial Zone: a factory whose machines are linked
by conveyors and jam when nobody looks after them, and a logistics warehouse with forklifts,
lorries and express couriers who pay double if they leave on time. Past a sixth is the Financial
District: a shopping mall with a department store, a row of shop units it leases out (every
shopper who drops in leaves the mall its rent) and a food court. Past the seventh and last is the
International Hub: an airport where passengers check in and drop a suitcase, wait at the gate,
and pay their fare when the plane leaves on time, less if their bag was not loaded into the hold.
Once the whole street is yours, ring the bell at the **Stock Exchange** and take the company
public: you sell every business and start again from one burger grill, but keep shares that make
everything you earn from then on worth more, for good.

Built with TypeScript, Vite and Three.js. Every model, texture, sound and piece of music is
generated in code, so there are no asset files to license or load.

## Play it

Empire Street is live at https://hisanali.com/empire-street/ and listed in the site's Game
Center (`/games/`). The game saves in the browser as you play (every five seconds, after every
purchase and whenever the page is hidden or closed), so a player who closes the tab and comes
back later carries on with the same game. The site's Cloudflare build
(`scripts/build-cloudflare-production.sh`) runs `npm ci` and `npm run build` here and serves
`dist/` at `/empire-street/` as an installable app with offline support; nothing built is
committed.

## The start screen

Four ways in, with your name and look kept for all of them:

The road-trip picture is taken at the real mountain lookout by `node scripts/title-photo.mjs <folder>` while `npm run dev` runs; the finished pictures are in `public/title/`.

| Way in | What it is | Address |
| --- | --- | --- |
| **Explore together** | A shared city with no business to run. Type a name, pick a look and walk in. Every shop is open, staffed and fully fitted; food is on the house; bicycles, cars, buses, taxis, trains, boats and flights all run. Up to 20 people to a city; when one is full the next opens. | `?world=valley&meet` Friends can ride on the back of a bicycle. |
| **Play with friends** | A room of up to six with one shared business and a six-character code. | `?world=valley&online`, `?room=CODE` |
| **Play alone** | Your own row of shops in the new city. | `?world=valley` |
| **Maple Street** | The original game, with its own save and rooms. | `?world=street` |

Exploring never reads or writes a business save. **Friends only? Make a private city** opens a city with a code instead.

**Talking.** In the shared city people talk with ready-made phrases and emoji only. In rooms with a code they can type. Tap somebody's name
to walk to them, go straight there, wave, mute or report them. Muting lasts on that device. Names and typed words go through a filter, and
somebody reported by several people within the hour loses their name and voice for a while. In a business room, mute and report are in the list of players.

**On a phone.** The game is laid out for a phone held sideways: walk with the left thumb, act with the right, and open everything else from the one
menu button. Buttons fade while you move. Held upright it still works, and suggests turning the phone once.

## Play online

On the start screen choose **Play with friends**, enter a name, pick a look and press **Create and enter**, or **I have a code** to join one. Tap the six-character room code and choose **Copy** to invite a friend. Up to six people can build, stock and serve together with one shared balance. The colored diamond beside each online name matches the one above their avatar.

Tap a nearby friend or their name to pass the food or drink on top of your stack. They need space to carry it. Tap your own avatar to react, or tap a nearby friend's wave or heart to reply. Matching waves and hearts briefly appear between the two players for everyone in the room.

The room stores its business progress on the server. Anyone with the code can return, including after every player has closed the game. The same browser recognises its player and restores their position and carried goods. A fresh browser joins the existing street as a new player. Solo progress uses its own save.

For local multiplayer, run `npm run dev:rooms` and `npm run dev` from this directory in separate terminals. Vite forwards the room API and WebSocket to the local Cloudflare Worker. Room checkpoints persist in Wrangler's local SQLite storage across restarts. With both servers running, `npm run test:online` exercises two browsers working the same counter and reopening the room. Like the existing UI tests, it uses a locally available Playwright installation.

## Run it

```bash
cd empire-street
npm install
npm run dev
```

Open http://localhost:5183 (the dev server also listens on your LAN address, so a phone on the
same Wi-Fi can open `http://<your-computer-ip>:5183`).

| Command | What it does |
| --- | --- |
| `npm run dev` | Dev server with hot reload |
| `npm run build` | Type-check and build to `dist/` |
| `npm run preview` | Serve the production build |
| `npm run build:single` | Also write `dist/empire-street.html`, one self-contained file that runs from disk |
| `npm run test:ui` | Drive touch, keyboard, HUD, save and offline earnings in headless Chromium (dev server must be running) |
| `npm run test:sharp` | Check that a phone draws sharply from the start and is never blurred by a stumble (dev server must be running) |
| `npm run test:phase3` | Check the pizzeria, bakery, events, styles, daily challenges, achievements and save migration (dev server must be running) |
| `npm run test:commercial` | Check Commercial Street: the gate, supermarket lanes, ice cream shop, car wash, weather, supply contracts, weekly challenges and power cuts (dev server must be running) |
| `npm run test:downtown` | Check Downtown: the second gate, the petrol station's pumps and kiosk, fashion trends, the electronics workbenches, the Downtown contracts and branches (dev server must be running) |
| `npm run test:beach` | Check the Beachfront: the third gate, cinema tickets, showtimes and seats, gym machines and members, regional managers (dev server must be running) |
| `npm run test:luxury` | Check the Luxury District: the fourth gate, the furniture store's sawmill, workshops and delivery vans, hotel rooms and housekeeping, reputation tiers (dev server must be running) |
| `npm run test:industrial` | Check the Industrial Zone: the fifth gate, the factory's press, assembly line, conveyors, jams and mechanic, lorries, the warehouse's sorters, forklifts and express couriers (dev server must be running) |
| `npm run test:financial` | Check the Financial District: the sixth gate, the mall's handbag displays and checkouts, the leased shop units and their rent, the food court, and the mall's contracts (dev server must be running) |
| `npm run test:international` | Check the International Hub: the seventh gate, the airport's check-in desks, the bag belt and the hold, the gate lounge, departures and fares, the duty-free shop, and the airport's contracts (dev server must be running) |
| `npm run test:public` | Check going public: the Stock Exchange and its offer, the listing and what it keeps and sells, the share bonus on every price, a second listing, waste bins, shops that keep running while the player is elsewhere, the steady shadows, a gate billboard that nothing stands in front of, and the night lights (dev server must be running) |
| `npm run test:home` | Check the player's home: the plot and its fence, buying and building each piece, the walls and the cutaway view, the stairs and the first floor, collision on each floor, upstairs pads, the comfort bonus on prices, the bedroom's offline hours, garden lights at night, the map entry and reloading inside the house (dev server must be running) |
| `npm run test:winter` | Check the snow season: winter on days 7 and 8 of every eight, the snow settling and staying out of the shops, the house and the sea, winter weather and trade, the ploughs clearing both lanes with the traffic queueing behind, the pavement sweeper waiting for people, a reload in winter and the thaw (dev server must be running) |
| `npm run test:night` | Check the living night and the graphics setting: opening hours, the nightfall and morning messages, neon signs fading in at dusk, a tune per district, fewer passers-by at night, and Auto, Low and High graphics (dev server must be running) |
| `npm run test:flicker` | Build the shops and home, then measure overlapping surfaces and check the wall tops and door frames for flicker (dev server must be running) |
| `npm run test:cityflicker` | Every model in the new city: no two surfaces of different colours may lie in one plane, day or night (dev server) |
| `npm run test:shop-stairs` | Walk both flights of stairs in every shop, check the aisles, doors and visitors, check that each kind of business has its own upstairs room and seating, and that fronts and roofs vary: open and closed storeys, and no two neighbours alike (dev server must be running; set `ES_BROWSER=chromium` where WebKit is not installed) |
| `npm run test:drive` | Check driving in the new city (`friends` and `pillion` also need `npm run dev:rooms`), hills and fences crossed on foot and by bicycle: every kind of vehicle and a parked bicycle taken, driven and left, the doors, 400 knocks driven away from, people skipping aside, the driving buttons on five screens, and what a friend sees (dev server and `npm run dev:rooms`) |
| `npm run test:panels` | Check every page of Settings and Missions and the trips in Ride, and that the menu, sheets, map, chat and people list open and close in one place: button, Escape, swipe and a press beside them, on three shapes of screen; the map's arrangement and held messages (add side, up, desk or talk for one part; talk needs the room server) |
| `npm run test:lost` | Check that the city opens when game files go missing on the way: a chunk, a shared part and a style sheet, and a file that never comes. Runs on the built game (`npm run build` first) |
| `npm run test:seats` | Compare the height everybody sits at with the seat under them: shops, outdoors and home (dev server must be running) |
| `npm run test:shake` | Follow every joint of the player and the townspeople picture by picture, and check that nobody trembles or dithers (dev server must be running) |
| `npm run test:carslide` | Follow the back wheels of every car in town and fail if any slides sideways; `stand` puts the player in front of one (dev server must be running) |
| `npm run test:wheels` | Every vehicle: each wheel turns on its own hub at full lock and the lamps sit on the vehicle, on the right side (dev server) |
| `npm run test:hands` | Follow every hand in town for a minute and name what its owner was doing when it jumped (dev server must be running) |
| `npm run test:gait` | Check the walk, jog and run: planted feet stay put, knees fold and never snap, a walk never leaves the ground |
| `npm run test:people` | Measure the people of the running city: blinking, eyes, faces, idle hands, starting at a horn, and planted feet (dev server must be running) |
| `npm run test:crowd` | Watch 14 busy places of the new city: nobody inside anybody else, no step aside into a wall, no jitter (dev server must be running) |
| `npm run test:stairs` | Walk every shop from the door up the stairs to the roof and back down, and measure the room on the way (dev server must be running) |
| `npm run test:flight` | Check holiday flights: the prompt at the gate, paying the fare and boarding, the take-off and landing, the passport stamp and first-visit bonus, walking on the island and its shoreline, flying home, the map from the island, and reopening a game closed on holiday (dev server must be running) |
| `npm run test:float` | Check that nothing hangs in the air: every piece of every shop, inside, outside, upstairs and on the roof, touches something that stands on the ground. `1/2` and `2/2` run it in halves |
| `npm run test:across` | Check the shops across the road: crossing over, buying Lucky Noodle on its pad, carrying noodles and serving customers who come along the far pavement, staff in all three, travel from the map, the shop the camera follows switching with the side of the road, the claw machine and the plush collection, the map tags, the shops never hiding the player from the camera, and a reload (dev server must be running) |
| `npm run test:valley` | Check the valley: every road and path joins up, no land shows through, every turn is drivable, then drive, cycle and walk all of it both ways, watch the traffic for 12 minutes, ride the buses and a taxi, park in every car park, send out the rescue service, follow the residents through a whole day, open a shop from nothing, watch every business serve, climb every stair, live in the home, walk every garden, sit on every park seat, swim from the beach, dive from the pontoons, climb the mountain, fly away on holiday and back, ride the train, watch the port load its lorries, reload, and come back safely from anywhere on the map (dev server must be running; add parts after `--`, such as `plan land`). Add part names to run only those; `floors 1of3`, `2of3` and `3of3` share the shops between three runs |
| `npm run test:valleyrooms` | Play in the new city with two browsers in one room: walking, cycling, giving a lift, sitting, the host's shops and customers, passing food, waving, meeting on the first floor, coming back with the same code, the host leaving, and codes from the other city (`npm run dev` and `npm run dev:rooms` must be running) |
| `npm run test:city` | Explore together as people see it: the start screen and room form at five sizes, the cookie card only when asked for, phones asked to turn sideways, every shop open with something to order, two people meeting, talking, muting and coming back, a private city, and no button over another on seven screens (`npm run dev` and `npm run dev:rooms` must be running; parts: `start shops people private screen`) |
| `npm run test:voice` | Friends talking: what the room passes on, then two browsers that hear each other, mute, reload and leave (`npm run dev:rooms` must be running) |
| `npm run test:cityprotocol` | The shared city's messages, with 20 people in one city and the 21st in the next (`npm run dev:rooms` must be running) |
| `npm run test:recovery` | Check recovery codes (back up, restore on another device, bad codes), tester codes, the camera switch and zoom (dev server must be running) |
| `npm run test:ride` | Check the way in: the bus ride, its line filling in as the city is built, a clean hand-over to the game, and still pictures for reduced motion |
| `node scripts/ride-art.mjs` | Paint the pictures for the bus ride again from the game's own houses, trees and bus (dev server must be running) |
| `npm run test:lens` | Walk through shops and the house with the view turning: the camera is never in a wall or the stairs, no wall is cut away, and the picture never jumps (dev server must be running) |
| `npm run test:version` | Check the version line in Settings and the "newer version is out" notice (dev server must be running) |
| `npm run test:save` | Check nothing is lost on leaving and reopening, on a lost or damaged local save, with storage blocked, and that the account save is never replaced by a different game (dev server must be running) |
| `npm run test:play` | Let the built-in AI player run the whole game and print the unlock timeline |
| `npm run icons` | Re-render the PNG app icons from `public/icon.svg` |

### The new city

The start screen opens it with **Play alone**, or add `?world=valley` to the address. It saves apart from the main game. On the live site only `at`, `view`, `day`, `sunset`, `night`, `weather` and `quiet` work; the flags that give money, shops or a fresh start are for development.

A new, connected world is being built beside the original one. In the dev server, open http://localhost:5183/?world=valley. All 20 shops and the airport trade there, each on its own plot, and your home, a timber lodge with a great room open to the rafters, stands by Central Park among streets of houses with gardens. The park has a pond, a playground and a bandstand, and the river has jetties and tables over the water. By the sea there is a beach to swim from, a pier, a marina and a lighthouse. A mountain road climbs through the forest, past a village and a waterfall, to a lookout over the whole city. In the east are an airport you can fly away from, a small railway you can ride, and a port with a working crane. Two bus lines and taxis take you round, drivers use the car parks, and Valley Rescue answers calls. 348 residents live by the clock, from the first walk to work to the last light out. Weather comes in layers, with morning mist, wind in the leaves, wet pavements and snow. The map shows the real streets; tap a place for directions, or keep the small map on screen. It keeps its own test save, and the original street,
its saves and its online rooms are untouched. The plan, flags, keys and progress are in
[docs/world-rebuild/CHECKLIST.md](docs/world-rebuild/CHECKLIST.md).

Up to six friends can share the new city. Choose **Play with friends** on the start screen or in the menu, or add `&online` to the address, and pass the
room code round. The host's shops, money and home belong to the whole room, and the room keeps them for next time. The city
you play alone stays as it was. A code leads to the city it was made in, so a Maple Street code still opens Maple Street.
Friends see each other walk, cycle, drive, sit down and climb the stairs; stand beside a friend's parked car to ride along.

Anything on wheels can be driven, alone or online. Stand beside it and press **Drive**, or **Flag down** if it is moving. Pull back to brake, and keep pulling to reverse. The top speed (Slow, Medium or Fast) is in the settings, on the start screen and in the game; the − and = keys change it too. Get in from either side: from the passenger's side you sit down there, shut the door and move across to the wheel.

The cars come in different shapes, and each drives its own way: a nippy bubble car, a timber-panelled estate, a fast sports car, a 4×4, a stately limousine, a camper with a surfboard on the roof, the plain saloon, and beach buggies on people's drives. The garage at home has a sports car and a 4×4 (`src/gfx/car-styles.ts`). Press **Get out** to leave it where it is.
Each player has their own traffic and passers-by. For local rooms run `npm run dev:rooms` beside `npm run dev`.

## Controls

The camera looks at the street from an angle (a three-quarter view from the right). "Up" on the
stick always walks into the screen. **Camera angle** in Settings switches between the view from
the right, from the left, and straight on. **Zoom** in Settings picks Close, Medium or Far; pinching
with two fingers or turning the mouse wheel zooms while playing. **Graphics** picks Auto (as
sharp as the screen allows, softened by itself when the game slows down), Low (no shadows, a
softer picture and fewer passers-by, for older phones and a longer battery) or High (the
sharpest picture and finest shadows, never softened). All three choices are saved.

- **Cars by touch, in the city:** a steering wheel on the left, brake and accelerator on the right. The horn is the middle of the wheel. Settings can change this to arrow buttons.
  Held on after the car has stopped, the brake backs up. Settings → Driving → Car controls brings back the thumb drag.
- **Touch:** press anywhere and drag; a floating joystick appears under your thumb. Tap **Run** to go faster, and
  again to stroll.
- **Desktop:** WASD or arrow keys and Shift to run (click-and-drag also works).
- Everything else is automatic: stand in a zone to pick up, drop off, serve, collect or pay.
- Every business you own has a **waste bin** just inside the door. Walk past it with your hands
  full and everything you carry goes in, so you never have to wait for a counter to free up
  before going on to the next shop.

## How the game plays

1. Stand on the glowing pad to build a grill. It cooks burgers onto a tray.
2. Walk to the tray to stack burgers in your hands, carry them to the counter.
3. Stand behind the counter to serve the queue. Cash lands on the green mat; walk over it.
4. Spend on more pads: tables (dine-in tips, but they need cleaning), a cashier, a chef who
   hauls burgers, a cleaner, a takeaway window, a drive-through with real cars, a bigger dining
   room, and finally a manager who banks the cash for you. Takeaway and drive-through clerks
   fetch food from a working machine when their window runs out, then return to serve.
5. With a manager the restaurant keeps earning while you are down the street, or away from the
   game entirely (offline earnings are capped at 3 hours). A managed business next to the one
   you are in carries on in full on screen; further off it earns 60% of its estimate straight to
   you. A business with no manager but staff at the till stays open too: it takes 30% of its
   estimate, which waits in the till (up to fifteen minutes of takings) until you come back.
6. Buy **Bean Scene**, the coffee shop. It works differently: beans go from crates into espresso
   machines, coffee goes to the bar, and a pastry case is self-service.
7. Buy **Crust & Co.**, the pizzeria. The mixer makes dough, dough goes into the ovens, pizzas
   come out. Its delivery hatch faces the street: scooter riders pull into the kerbside bay and
   collect large orders at a premium.
8. Buy **Golden Crumb**, the bakery. Ovens finish whole trays at once, customers fill a basket
   from several racks and only pay at the till, and anything left on a rack too long goes stale
   and is thrown away at cost. Overstocking is a real mistake here.
9. **Across the road.** Three businesses stand on the far side of Maple Street, facing the
   shops you already have. Walk over the zebra crossing (or across the road anywhere) to reach
   them; the camera stays where it is and looks into them over their low back walls. A message
   tells you when each one goes on sale. **Lucky Noodle** (once Bean Scene has its espresso
   machine) cooks noodles on wok ranges in the shop window; bowls go over the counter and most
   people sit down to eat. **Pixel Arcade** (once Crust & Co. has its oven) sells tokens over the
   counter, and players stand at the cabinets until their tokens run out. At the back is a **claw
   machine you play yourself**: stand at it and tap *Play the claw* ($500). It always wins one of
   eight plush toys, the rare ones less often; each new one goes on the prize shelf, and winning
   all eight is an achievement. **Pearl Tea** (once Golden Crumb has its bread oven) starts as a
   window onto the pavement where the queue forms along the shopfront; a counter and tables
   inside open later. The map tags these three *across the road*. They are optional: Maple
   Street's regional manager counts them only once you own them.
10. Earn $250,000 in total and the gate past the bakery opens onto **Commercial Street**. Buy
   **Fresh Basket**, the supermarket: pallets in the stock room, aisles and chillers on the
   floor, and up to three checkout lanes. Shoppers join the shortest lane that has a cashier.
11. Buy **Polar Scoop**, the ice cream shop. Soft-serve machines, blenders that turn milk into
    shakes, a counter and a walk-up window on the pavement. A heat wave nearly doubles its
    customers and rain halves them.
12. Buy **Sparkle Bay**, the car wash. Cars pull onto the forecourt, queue for a bay, are washed
    with soap and wax carried from the tanks, and drive out by the lane behind the building.
13. Earn $100,000,000 in total and the gate past the car wash opens onto **Downtown**. Buy
    **Turbo Fuel**, the petrol station: three pumps on the forecourt, filled from cans of fuel and
    oil carried out of the store room, and a snack kiosk inside for people on foot.
14. Buy **Thread & Co.**, the fashion store. T-shirts, jeans and sneakers go from the stock room
    to the rails. Each game day one line is **in fashion** (a star floats over its rail): nearly
    every shopper picks it up and pays 60% more for it, so that is the rail to keep full.
15. Buy **Volt House**, the electronics store. Nothing arrives ready to sell: crates of parts
    are carried to the workbenches, which turn them into phones and laptops for the display
    tables. Few sales, big tickets.
16. Earn $1,500,000,000 in total and the gate past the electronics store opens onto the
    **Beachfront**. Buy **Starlight Cinema**. Everybody buys a ticket, most add popcorn or a
    soda, and then they sit through the film in rows facing the screen and leave their rubbish
    for the usher. The crowd comes in waves: a show starts three times a day, and while the
    doors are open customers arrive more than four times as fast as between shows. Stock the
    counter during the lull.
17. Buy **Iron Tide Gym**. A day pass comes with a fresh towel from the laundry. Visitors run
    on the treadmills or lift on the benches and leave the towel behind, and some of them enjoy
    it enough to **join**. Members pay a fee every morning whether they turn up or not, every
    machine on the floor makes room for ten more of them, and a rating below three stars
    drives a tenth of them away each day. A juice window sells smoothies to the pavement.
18. Earn $20,000,000,000 in total and the gate past the gym opens onto the **Luxury District**,
    across a marble square with a fountain. Buy **Oak & Ember**, the furniture store. It is the
    longest supply chain so far: logs go to the sawmill, each log is sawn into three planks, and
    the planks go to the workshops that build chairs, side tables and sofas for the showroom.
    Shoppers pick one piece and pay at a sales desk, and delivery **vans** pull up at the loading
    dock for larger orders at a premium.
19. Buy **The Gilded Key**, the hotel. Every guest checks in at reception for a key card, goes to
    a room and sleeps, then leaves a tip on the bedside table and towels on the floor. A guest is
    only sent when a clean room is free, so the rooms and the housekeepers set the pace, not the
    queue. Breakfast trays are sold at reception and champagne at the lobby bar.
20. Earn $150,000,000,000 in total and the gate past the hotel opens onto the **Industrial
    Zone**, across a works yard with a water tower. Buy **Cogwell Works**, the factory. Steel
    coils go to the press, which stamps three panels out of each; panels become washing machines
    on the assembly line and robot arms in the robot cell, and coils become gearboxes in the CNC
    mill. Machines **jam** after a run of work: stand next to a jammed machine for a moment to
    fix it, or hire a **mechanic** to do it. Overhead **conveyors** move goods from one machine
    to the next by themselves. Trade customers buy at the counter, and **lorries** back up to
    the loading bay for big orders.
21. Buy **Northgate Logistics**, the warehouse. Lorries drop whole pallets at the inbound doors,
    **forklift** drivers carry them eight at a time, and the sorters break each pallet into six
    parcels. Parcels go to the collection point and to couriers on scooters. Some couriers are
    on an **express** run with a timer over their head: loaded before it runs out, they pay
    double. Outbound lorries buy whole pallets.
22. Earn $3,000,000,000,000 in total and the gate past the warehouse opens onto the **Financial
    District**, a granite square with a bronze bull and glass towers behind. Once the warehouse
    has its second forklift, buy **Grand Arcade**, the shopping mall. Carry handbags and perfume
    from the stock room to the displays; shoppers help themselves and pay at the checkouts. Along
    the back wall are five **shop units** to lease: a florist, a games shop, a watchmaker, a
    sweet shop and a bookshop. Shoppers who have paid wander into one, and each visit leaves the
    mall its **rent** on the unit's counter, to collect by hand or by the manager. Every unit
    that opens also brings more people into the mall. The **food court** cooks noodles and
    bubble tea for diners at its tables.
23. Earn $20,000,000,000,000 in total and the last gate, past the mall, opens onto the
    **International Hub**: a square with a globe and the flags of the world, and an apron and a
    runway behind. Once the mall has leased its fifth unit, buy **Skyline International**, the
    airport. Carry boarding passes from the printer to the check-in desk. Each passenger takes a
    pass and drops a **suitcase** on the bag belt, then waits in the **gate lounge**. A plane
    leaves on a timetable, with a countdown over the boarding door, whether the lounge is full
    or not. Boarding is called twelve seconds before it leaves: the seated passengers walk out
    through the door and onto the plane while it is still at the bridge, each paying the
    **fare**, but only half of it if their suitcase is still on the belt. The door closes when
    the plane pushes back; anyone who has not made it waits for the next flight. Carry the bags
    to the **plane's hold** in time, or hire baggage handlers. The airliner, with its swept
    wings, engines under them and blinking navigation lights, taxis off and takes off, and the
    next one lands at the stand. More rows
    of seats fill more of each flight, and a **duty-free** shop sells souvenirs and chocolates
    on the way to the desks.
24. Once the Financial District is open, the square at its gate holds the **Stock Exchange**.
    Stand on the gilt bell in front of it to see the offer: the exchange lists a company that has
    earned $3 trillion since its last listing, and pays for it in **shares**, the square root of
    those earnings in billions ($9T earns 94 shares, $100T earns 316). Each share adds 1% to
    every sale, fee, fare and rent for good. **Going public** sells every business with its
    upgrades, staff, cash, contracts, branches and regional managers, and you start again in the
    burger shop with $50. You keep your home, level, reputation, achievements, stats, shop styles and
    shares, and every gate closes again until the new company earns its way through. A second
    listing adds to the shares you already hold. The ticker over the exchange shows them.
25. **Your home**: after a few minutes a message points to the plot for sale at the west end of
    the street, past the burger shop. Buy it for $20,000 and build a house on it pad by pad, the
    same way as a shop: the ground floor, a garden, a kitchen, a living room and a dining table;
    then a staircase and a whole **first floor** with a bedroom, a bathroom, a study and a
    balcony over the front door; then a garage, a sports car, garden lights and a swimming pool.
    Sixteen pieces in all. Walk in through the front door and up the stairs: the roof and the
    walls nearest the camera lift away so you can see inside, and upstairs pads can only be
    built from upstairs. Every piece adds **comfort**, and each point of comfort adds 1% to
    every price on the street, up to 21% for a finished home. The bedroom lets offline earnings
    run for 2 more hours. The map has a **Your home** entry to walk straight there, and the home
    is kept when the company goes public.

Around the shops:

- **Weather** (once Commercial Street is open): sun, cloud, rain and heat waves come and go, and
  each business reacts in its own way. Rain is good for coffee and bad for ice cream and car
  washes.
- **Winter** (days 7 and 8 of every eight-day year, once Commercial Street is open): the snow
  comes. It falls for real, settles over about half a minute and covers the whole city: roofs,
  pavements, the road, tree tops, hedges, café tables and the roofs of parked and passing cars.
  It stays out of the shops, the house and off the sea. Winter weather is snow, cloud or clear
  frosty sun, never rain or a heat wave. Snow is good for the coffee shop (+45%), the cinema, the
  hotel, the mall, the pizzeria and warm coats at the fashion store, and bad for ice cream (a
  third of the trade) and the car wash. The council's vehicles come out:
  - two snowploughs, one each way. Their angled blades throw the snow to the side and push it
    into a ridge, they spread salt from a spinner at the back, and they flash amber beacons. The
    lane behind them turns to dark, wet road, and slowly fills in again while it keeps snowing.
    The westbound plough holds up the traffic, which queues behind it. Both wait for a customer's
    car turning in or out of a shop.
  - a little pavement sweeper with a spinning brush. It clears a strip of the near pavement, and
    stops for anyone in its way.

  Snowmen in scarves and hats stand along the far pavement. In spring (day 9) the snow melts
  within a minute.
- **Supply contracts** (on the map): one of your businesses supplies another, and the one being
  supplied gets cheaper goods, better prices or more customers for good. The bakery can bake the
  burger buns and the ice cream cones; the supermarket can supply the pizzeria and the ice cream
  shop and hand out car wash vouchers. Downtown adds three more: wash coupons with every full
  tank, company vans for the fashion store, and pay-at-the-pump terminals from the electronics
  store. The Beachfront adds four: movie snacks and smoothie fruit from the supermarket, lobby
  screens from the electronics store and club kit from the fashion store. The Luxury District
  adds four more: smart home sets from the electronics store and fabrics from the fashion store
  for the furniture store, breakfast pastries from the bakery and furnished suites from the
  furniture store for the hotel. The Industrial Zone adds five: components for the electronics
  store and steel frames for the furniture store from the factory, and overnight restocking for
  the supermarket, next-day delivery for the fashion store and just-in-time steel for the
  factory from the warehouse. The Financial District adds three, all for the mall: a flagship
  store from the fashion store, a gadget kiosk from the electronics store and deliveries straight
  from the warehouse. The International Hub adds three for the airport: a shuttle bus from the
  hotel, a duty-free range from the mall and air freight from the warehouse. The supplier needs a
  manager.
- **Reputation** (on the map): every district has its own reputation with its customers. Each
  customer served adds a point, a VIP adds three, and one who walks out angry takes two away.
  At 150, 600, 2,000 and 6,000 points the district becomes Well Known, Popular, Famous and
  Legendary: prices there rise by 3%, 6%, 10% and 15%, and VIPs turn up 1.25 to 2.5 times as
  often. A tier once reached is never lost. Managed businesses keep earning a little reputation
  each day while you are elsewhere, and more with a regional manager.
- **Regional managers** (on the map): once every business in a district has a manager of its
  own, a director can be hired for the whole district. Its businesses then earn 90% instead of
  60% of their estimated profit while you are somewhere else, and 70% instead of 45% while the
  game is closed.
- **Branches** (on the map): any business that has a manager can be opened again in another
  town, up to five times. A branch is never visited; it simply pays half of what the original
  earns, all day, wherever you are. The first costs half the price of that business's manager
  and each one after costs twice the last.
- **Power cuts**: machines stop and the tills crawl. Run to the breaker cabinet by the shop door
  to bring the power back and earn a bonus. A manager gets to it eventually; without one the
  wait is longer.
- **Weekly challenges** run Monday to Sunday: three bigger jobs whose rewards grow with your
  business, and a bonus chest for finishing all three.

- **Upstairs rooms**: the *Second floor* upgrade opens a room you walk up to by the stairs
  inside the shop, and what it is depends on the business: a dining hall for restaurants and
  cafés, a market hall of shelving for the supermarket, a boutique gallery for the clothes shop
  and the mall, showrooms for electronics and furniture, a private screening room with
  recliners for the cinema, a training floor for the gym, a neon games floor for the arcade, a
  sky lounge for the hotel, a workshop gallery for the car wash, petrol station and factory, a
  dispatch floor with pallet racking for the warehouse, and a departure lounge for the airport.
  Each has its own floor and fittings, and offers a seat only where it has seating.
- **No two neighbours alike**: the second floor is built twelve different ways, so shops next
  to each other never share a front. Five are open to the street: the arched loggia, a timber
  terrace under a pergola, a balcony under striped awnings, an industrial bay with a steel
  beam, and a bulb-lit marquee. Seven are closed in with real walls and windows: a white
  conservatory with a pediment, a glass curtain wall, a masonry front with shutters and juliet
  balconies or shop windows, the cinema's dark deco front with lit posters, a corrugated shed
  with a gable, a brick works with sawtooth roof-lights and a chimney, and the airport's
  glazed terminal. Every front but the loggia names its room on a plate.
- **Roofs**: eleven kinds, again never the same next door: a garden, a greenhouse, a pool, an
  open-air cinema, a ball court, a works deck with a water tank, a helipad, a viewing deck
  with a radar mast, solar panels, a neon deck and a sun deck with parasols. The *Third floor*
  upgrade names the roof it opens and lets you walk out onto it, with a centrepiece to match.
- **Holiday flights**: once you own the airport you can fly yourself. Stand at the gate desk
  in the departure hall; when boarding is called (the last twelve seconds before each
  departure) the prompt reads *Board flight to …* with the fare, which is the same fare a
  passenger pays. You ride the push-back, the taxi and the take-off from outside the cabin,
  then land on a holiday island: **Seabrook Bay** (palms and a terracotta beach hut),
  **Juniper Isle** (blossom trees and pale sand) or **Cedar Harbour** (pines and grey
  shingle), whichever the departures board shows. Each has a landing strip, an arrivals hut, a
  beach bar, loungers under parasols, a camp fire, a rowing boat and a jetty, and you walk
  about it freely as far as the water's edge. The first visit to each island stamps your
  passport and pays a holiday bonus of twelve fares. Walk back to the aircraft steps and
  press **Fly home** (free) to return to the gate; the map also takes you straight home. If
  you close the game on holiday it reopens at the gate.
- **The street**: every shop has upper floors above it, in a style for its district (painted
  stucco with flower boxes and shutters, red brick, glass and steel Downtown, white classical
  fronts in the Luxury District, corrugated sheds in the Industrial Zone), with water tanks,
  chimneys and air-conditioning units on the roofs. Inside there is panelling, a clock and
  windows in the side walls; outside, a striped canopy over the door, flower boxes along the
  shop front, planters, a chalkboard and, at the cafés and restaurants, tables on the pavement.
  The road has a parking lane in setts, a green cycle lane, zebra crossings, manholes and
  drains; the kerb has planters, bike racks, newspaper boxes and bollards; the far pavement has
  trees, lamps, benches, bus shelters and a hedge along the park.
- **Shop interiors**: every business has its own floor and back wall: black-and-white checks and
  tiles at the burger shop, planks and brick at the coffee shop and furniture store, terracotta
  and brick at the pizzeria, terrazzo and stripes in the fashion boutique, carpet and wood at the
  hotel, bare concrete at the factory and warehouse. The walls carry shelves of jars, bottles,
  plants or books, framed pictures, and plants in the corners.
- **Beachfront and skyline**: the beach shops have roof terraces with decking, sun loungers under
  parasols, potted palms and bunting. The city behind the street has shopfronts with awnings on
  its ground floors, pilasters, balconies or glass walls above, and water towers and aerials on
  top; its windows light up at night. The gate squares are strung with festoon lights.
- **Day and night**: the sun sets on every game day. After dark the street lamps throw warm
  light across the pavement, cars drive with headlights and red tail lights, every dining
  table has a glowing candle, machines show a pilot light (orange for anything hot, blue
  for the factory floor), and the businesses you own are lit from inside, so you can tell yours
  from the ones still for sale. Neon sign edges and nearby surfaces brighten gradually at dusk.
  Every bulb glows: the strings of bulbs over the shop fronts, the airport runway
  lights and the control tower beacon, the signal lamps on factory machines, the workbench
  lamp, hotel bedside lamps and showroom lamps.
- **Opening hours**: the burger shop, the pizzeria and the petrol station get a late-night rush;
  the coffee shop and the bakery a morning rush, and they go quiet after dark; the supermarket,
  fashion and electronics stores, the furniture store and the mall are busier by day and quiet
  at night. A message says so at nightfall and in the morning, naming your businesses. Fewer
  people stroll the pavements late at night.
- **Music**: a calm, cosy soundtrack made up as it plays. Every district has its own slow tune
  in its own key, on an electric piano, a soft felt piano or a harp, over a warm pad, a round
  bass and a little room reverb: lazy swung jazz chords for Downtown, a bright harp by the sea,
  a hushed felt piano in the Luxury District. Home has a quiet tune of its own. The melody wanders up and
  settles back, and rests every third time round. After dark the music slows a little, plays
  fewer notes and turns softer and darker; in winter music-box bells join in. It sits under the
  sound effects.
- **Street events** (from level 4): a festival brings a crowd, payday makes customers pay more,
  and a food critic's visit moves your rating up or down depending on how fast you serve them.
- **Daily challenges** follow the real calendar. Finish all three to build a streak that raises
  challenge rewards by 10% a day, up to double.
- **Achievements** pay a one-off bonus for milestones.
- **Shop styles** repaint any business you own. New colour schemes unlock as you level up.

The Upgrade, Staff, Missions and Map buttons on the right cover levelled upgrades with no cap,
shop styles, per-employee training, daily and weekly challenges, rotating missions,
achievements, lifetime stats, the rank ladder, supply contracts and travel between businesses.

## Project layout

```
src/
  config/      economy.ts    every balancing number and cost curve
               businesses.ts burger and coffee shops, the business list, styles, districts
               pizza.ts      the pizzeria
               bakery.ts     the bakery
               noodles.ts, arcade.ts, boba.ts           across the road on Maple Street
               supermarket.ts, icecream.ts, carwash.ts   Commercial Street
               petrol.ts, fashion.ts, electronics.ts     Downtown
               cinema.ts, gym.ts                         Beachfront
               furniture.ts, hotel.ts                    Luxury District
               factory.ts, warehouse.ts                  Industrial Zone
               mall.ts                                   Financial District
               airport.ts                                International Hub
               home.ts       the player's home: the plot, the house and its sixteen pieces
               version.ts    version name, build number and release date
               contracts.ts  supply contracts between businesses
               meta.ts       achievements, regional managers, the daily and weekly challenge pools
               types.ts      the schema a business definition must follow
  core/        game.ts       main loop, wallet, XP, missions, events, travel, offline earnings
               daily.ts      real-calendar daily and weekly challenges, streaks
               weather.ts    kinds of weather, how one follows another, and the winter calendar
               state.ts      save format, versioning and migrations
               release.ts    asks whether a newer release has been published
               input.ts      floating joystick + keyboard
               audio.ts      synthesized sound effects, haptics, volume
               music.ts      the generative soundtrack: tunes, instruments, reverb
               missions.ts   renewable mission templates
  world/       site.ts       one running business: stations, customers, staff AI, sales
               street.ts     road, sidewalks, traffic, scenery, district gates (built lazily going east)
               mirror.ts     turns a shop round to face the road from the far side
               shell.ts      building exterior and interior
               nav.ts        grid A* pathfinding and player collision
               actors.ts     shared walking/carrying behaviour
               walkers.ts    passers-by on the pavements
               winter.ts     snowploughs, the pavement sweeper and snowmen
               home.ts       the player's home: build pads, the two floors, stairs, cutaway view
               shop-building.ts  each shop's walk-up floors: shell, deck, stairs and fittings
               shop-upper.ts     the second floor and roof of each business: room, front and roof
               shop-floors.ts    walking the floors: cutaway rooms, stairs, collision and seats
               flight.ts         holiday flights: boarding at the gate, the trip, the island and the way home
  gfx/         stage.ts      renderer, camera, lighting, day/night, adaptive resolution
               snow.ts       snow settling on every surface that faces up, cleared lanes, falling flakes
               night.ts      night lights: pools of light and glowing halos, headlights
               builder.ts    merged vertex-colour geometry helper
               models.ts     procedural props (grills, counters, cars, trees ...)
               pixel-arcade.ts token machines, arcade cabinets, the claw machine, plushies and the prize shelf
               decor.ts      shop upper floors and interiors, roof terraces, street furniture, festoon lights
               items.ts      instanced item pool, stacks and flying items
               characters.ts jointed, instanced people: looks, haircuts, outfits, poses
               fx.ts, labels.ts
  ui/          hud.ts        HUD, sheets and modals
  debug/bot.ts               AI player used by the automated playtest (loaded only with ?bot=1)
```

### Adding a business

A business is data. Write a `BusinessDef` (see `src/config/pizza.ts` for a compact example) and
list it in `BUSINESSES` in `src/config/businesses.ts`. It is assembled from four station types, which is what makes each industry play
differently rather than being a recolour:

- `producer`: makes a product on a timer, optionally consuming an input product (supply chain)
  and optionally finishing a whole `batch` at once.
- `service`: a counter, walk-up window, drive-through lane, kerbside delivery hatch or wash bay
  where queued customers (or vehicles) are served. An empty `menu` makes it a checkout-only
  till, and services that share a `lane` name are parallel checkouts that shoppers choose
  between.
- `shelf`: self-service stock that customers take from and pay for at a service. A customer
  can visit several shelves. `staleAfter` gives the stock a shelf life.
- `table`: seating that earns tips and needs cleaning. Its `model` can also be a row of
  cinema `seats`, a `treadmill` or a `weights` bench, and `stay` sets how long a customer uses it.

Staff are declared with a role (`server`, `hauler` with product routes, `cleaner`, `manager`),
and every station, hire and expansion carries an `unlock` with a cost and its prerequisites.
New station models go in `src/gfx/models.ts`.

A business can also name the `district` it stands in (it cannot be bought or travelled to until
that district opens), give a `weather` table that multiplies its customers by kind of weather,
and ask the shell for a `forecourt` with a side door and vehicle lanes. A supply contract is one
line in `src/config/contracts.ts`: who supplies whom, what it costs, and what the buyer gains.

`side: 'south'` puts a business across the road. It is written exactly like one on the near side
(door at z 0, the inside at negative z) and `Site` turns it round to face the road: a `Mirror`
(`src/world/mirror.ts`) maps its positions to and from the world, the shell is drawn with a low
back wall towards the camera and the shopfront and sign on the road side, and producers can take
`rot: 2` to face into the room from the shop window. Shops over there are walk-in only: no
expansion, forecourt, drive-through, deliveries or vehicles. Keep their lots (with 0.6 m either
side) clear of anything else on the far pavement.

Districts are separated by gates. `GATES` in `src/world/street.ts` lists them from west to east:
where the arch stands, where the pavement is closed until the district opens, and what the
billboard says. A district opens when the total earned reaches its `requires` in `DISTRICTS`.
A business with a `trend` has one shelf product "in fashion" each game day, and a service with
`model: 'pump'` is a bay that looks and counts as a fuel pump instead of a wash arch.
A menu entry marked `every` is bought once by every customer (a ticket, a day pass) on top of
whatever they choose by weight. `shows` gives a business showtimes: a cycle length, how long the
doors stay open, and how much faster or slower customers arrive in each part of it. `membership`
lets customers who have used a machine join: the fee, the chance, and how many members each
machine makes room for. Regional managers are listed in `REGIONAL` in `src/config/meta.ts`.
A producer's input can `yield` several outputs (one log, three planks). A delivery service with
`vehicle: 'van'` is visited by vans instead of scooters. A service marked `needsSeat` only draws
a customer when a clean table is free for them, and its estimated income is capped by how fast
the tables turn over; with the table model `room` the customer lies down to sleep and leaves
laundry instead of rubbish. Shelf models `plinth` and `bar` are a showroom stage and a lobby bar.
A producer's `belts` are conveyors, each bought like a pad, that move its output to another
machine's input on a timer with nobody carrying it. A producer with `jamEvery` jams after about
that many units and stands idle until the player or a staff member with the role `mechanic`
fixes it; how long it is expected to wait is in `ECON.jam`. A delivery service with
`vehicle: 'truck'` is visited by lorries, and one with `express` sends some couriers on a timer
who pay a bonus if they are loaded in time. A hauler with `vehicle: 'forklift'` drives one.
A table with the model `unit` is a shop unit leased to a tenant: `unit` gives its sign, colour
and kind of shop, the `rent` each visiting shopper leaves on its counter, and how much it `draw`s
more customers to the whole business. A table's `for` limits it to the customers of one service
or bank of checkout lanes, and a service's `dineChance` sets how many of its customers go on to
a table or a unit.
A business with `departures` has flights: a plane leaves every `every` seconds, and for the last
`Site.BOARDING` seconds before it does, everyone seated at a table marked `waitFor: 'flight'`
walks to the boarding door and pays `fee`, or half of it if no
suitcase of theirs is in the shelf named by `hold`. A service with `drops` leaves one item on a
producer's output for every customer it serves (a suitcase on the bag belt), and a producer
with `fed: true` makes nothing by itself.
Reputation tiers and what they are worth are in `ECON.reputation` in `src/config/economy.ts`.

### Tuning the economy

Change numbers in `src/config/economy.ts` and prices in `src/config/businesses.ts`, then run
`npm run test:play` to see how the unlock timeline moves. The current curve, measured with the
AI player from a fresh save:

| Milestone | Game time |
| --- | --- |
| First grill, table, cashier, second table | 0:11 to 1:30 |
| Chef, third table, cleaner, second grill | 2:00 to 5:15 |
| Takeaway window and clerk | about 8 min |
| Drive-through and clerk | about 15 to 17 min |
| Restaurant expansion and five more tables | about 24 to 31 min |
| Third grill, line cook, manager | about 29 to 38 min |
| Coffee shop bought, first coffee staff | about 47 to 56 min |
| Coffee shop manager | about 66 min |
| Pizzeria bought, kitchen staff, three tables | about 86 to 95 min |
| Delivery hatch, dispatcher, second oven | about 102 to 111 min |
| Pizzeria manager | about 2 h 03 min |
| Bakery bought, donut fryer and rack | about 2 h 35 to 2 h 41 min |
| Croissant oven and rack, bakers | about 2 h 46 to 2 h 54 min |
| Bakery manager (all four businesses run themselves) | about 3 h 10 min |
| Supermarket bought (Commercial Street opens well before, at $250,000 earned) | about 3 h 50 min |
| Aisles, chillers, second and third checkout lanes | about 3 h 51 to 3 h 58 min |
| Supermarket manager | about 4 h 15 min |
| Ice cream shop bought, shakes, walk-up window | about 4 h 32 to 4 h 43 min |
| Ice cream shop manager | about 4 h 53 min |
| Car wash bought, second bay, wax | about 5 h 27 to 5 h 41 min |
| Car wash manager (all seven businesses run themselves) | about 6 h 19 min |
| Petrol station bought (Downtown opens shortly before, at $100,000,000 earned) | about 6 h 39 min |
| Second pump, kiosk, third pump | about 6 h 43 to 6 h 52 min |
| Petrol station manager | about 7 h 02 min |
| Fashion store bought | about 7 h 54 min |
| Fashion store manager | about 8 h 30 min |
| Electronics store bought | about 9 h 03 min |
| Electronics store manager (all ten businesses run themselves) | about 9 h 38 min |

The AI player spends freely on upgrades between purchases, signs supply contracts and opens
branches as soon as they are comfortably affordable; a player who saves instead reaches each new
business sooner. By the end of that run it had earned about $1.4 billion in total, just short of
the $1.5 billion that opens the Beachfront.

The Beachfront was measured the same way, carrying on from a saved game in which the electronics
store had just hired its manager:

| Milestone | Time after the electronics store manager |
| --- | --- |
| Cinema bought | about 1 h 19 min |
| Cinema fully fitted out (six rows, both counters, all staff) | about 1 h 47 min |
| Cinema manager | about 2 h 19 min |
| Gym bought | about 2 h 54 min |
| Gym fully fitted out (seven machines, juice window, all staff) | about 3 h 12 min |
| Gym manager (all twelve businesses run themselves) | about 3 h 42 min |

In that stretch the AI player also hired three regional managers, signed three of the four new contracts
and opened fourteen more branches, which is where much of the waiting went. It finished with
about $15.6 billion earned in total and an income of about $87 million a minute.

The Luxury District was measured from that same point, the moment the gym hired its manager:

| Milestone | Time after the gym manager |
| --- | --- |
| Furniture store bought (the Luxury District opens shortly before, at $20 billion earned) | about 1 h 20 min |
| Furniture store fully fitted out (six displays, loading dock, all staff) | about 1 h 41 min |
| Furniture store manager | about 2 h 12 min |
| Hotel bought | about 2 h 48 min |
| Hotel fully fitted out (eight rooms, bar, all staff) | about 3 h 02 min |
| Hotel manager (all fourteen businesses run themselves) | about 3 h 27 min |

It finished with about $111 billion earned in total and an income of about $900 million a
minute. No customer left angry at either Luxury business during the run.

The Industrial Zone was measured from that same point, the moment the hotel hired its manager:

| Milestone | Time after the hotel manager |
| --- | --- |
| Industrial Zone opens (at $150 billion earned) | about 35 min |
| Factory bought | about 1 h 20 min |
| Factory fully fitted out (five machines, three conveyors, all staff) | about 1 h 40 min |
| Factory manager | about 1 h 53 min |
| Warehouse bought | about 3 h 44 min |
| Warehouse fully fitted out (two doors, two sorters, both bays, all staff) | about 3 h 55 min |
| Warehouse manager (all sixteen businesses run themselves) | about 4 h 17 min |

Most of the wait for the warehouse went on factory branches and upgrades. The AI player
finished with about $2.2 trillion earned in total and an income of about $20 billion a minute.

The Financial District was measured on from there:

| Milestone | Time after the warehouse manager |
| --- | --- |
| Financial District opens (at $3 trillion earned) | about 20 min |
| Shopping mall bought | about 57 min |
| Mall fully fitted out (five shop units, food court, all staff) | about 1 h 36 min |
| Mall manager (all seventeen businesses run themselves) | about 2 h 32 min |

The AI player finished with about $12.5 trillion earned in total and an income of about $140
billion a minute; the fitted mall alone was estimated at about $78 billion a minute, rent from
the shop units included.

The International Hub was measured on from there:

| Milestone | Time after the mall manager |
| --- | --- |
| International Hub opens (at $20 trillion earned) | about 40 min |
| Airport bought | about 1 h 24 min |
| Airport fully fitted out (two desks, six rows of gate seats, duty-free, all staff) | about 1 h 47 min |
| Airport manager (all eighteen main-street businesses run themselves) | about 2 h 18 min |

The AI player finished with about $67 trillion earned in total and an income of about $980
billion a minute; the fitted airport alone was estimated at about $800 billion a minute, fares
included. No passenger left angry during the run.

Going public was measured from that end point: the AI player listed the company with about
$67.5 trillion earned (259 shares, so every price ×3.59) and started again in the burger shop.

| Milestone | Second company | First company |
| --- | --- | --- |
| Takeaway window and clerk | about 30 s | about 8 min |
| Drive-through and clerk | about 2 min 30 s | about 15 to 17 min |
| Burger restaurant manager | about 8 min | about 29 to 38 min |
| Coffee shop bought | about 10 min | about 47 to 56 min |
| Coffee shop manager | about 15 min | about 66 min |

The second climb runs four to five times faster, which is what a listing should buy: the same
street, played again with a head start, and a third listing (from $3 trillion more) worth
another hundred or so shares.

Shares and the listing threshold are `ECON.ipo` in `src/config/economy.ts`; `ipoShares()` and
`shareMult()` beside it turn earnings into shares and shares into the price multiplier, which
every business applies through `Site.priceMult`.

Wages and rent accrue through the day and are settled out of at most half of each sale, so a
business can never be driven into a state the player cannot recover from.

### Saves

Progress is stored in `localStorage` under `empire-street-save`, written every 5 seconds, after
every purchase, and whenever the page is hidden, closed or frozen. A second copy
(`empire-street-save-backup`) is refreshed once a minute and is used if the main one is missing
or cannot be read. `SAVE_VERSION` (currently 2) and the `MIGRATIONS` table in
`src/core/state.ts` upgrade old saves; new fields and new businesses get defaults automatically.
Reset lives in Settings and needs two taps.

**Cloud save** (`src/core/cloud.ts`). When the game runs as a claude.ai artifact published with
the `db` and `user` capabilities, the game is mirrored to a private document per signed-in
viewer (`data/users/<id>/game`): about every 20 seconds while playing, within a few seconds of a
purchase, and at once when the page is hidden or closed. Some embedded web views keep no local
data at all between visits, so there the account copy is the only save, and the rules around it
are strict:

- Every game carries an `id`, set when it is started. The account's game is only ever written
  over by a later moment of the same game. An untouched game is never uploaded.
- On start the game asks the account before anything is built: up to 5 seconds if this device
  has a save, up to 20 if it has none. An untouched or older local game gives way to the
  account's one. If the answer arrives after play has begun, the same decision is made then.
- If the device and the account hold different games that both have progress, nothing is
  uploaded and the player is asked which one to play. The other is kept in a second document
  (`previous`) and Settings can swap it back in. "Start over" and restoring a recovery code
  keep the replaced game there too.
- Before uploading, the game looks at the account again (at most once a minute), so a save made
  meanwhile by another device is noticed rather than overwritten.
- A game saved by a build from before ids (document `save`) is read once and carried over.

`judge()` in `cloud.ts` is the whole decision, and `npm run test:save` covers each case,
including a browser that stores nothing. Everywhere outside claude.ai there is no such store and
the feature stays off.

### Which version am I playing?

The top of **Settings** shows the version, the build number and the release date, and the
loading screen shows the version too. They come from `src/config/version.ts`; bump `VERSION`,
`BUILD` and `RELEASED` there with every release.

When the game runs as a claude.ai artifact, the artifact's database holds one shared document,
`meta/release` (`{ build, version }`), written after each publish. The game compares its own
build number with it on start, whenever Settings is opened and when **Check for update** is
pressed, and says either "Up to date" or that a newer version is out and the game should be
closed and opened again. Anywhere else there is nothing to compare with and only the version is
shown.

**Recovery codes** (`src/core/recovery.ts`). Settings can turn the whole save into a code:
the JSON, deflated, in URL-safe base64, with a checksum (`ES1.<data>.<check>`, roughly 1,100 to
2,400 characters). Pasting it on any device shows what it holds and, after a confirmation,
replaces that device's game. A code is a snapshot of the moment it was made.

**Tester codes.** Typing `ES`, an amount and `K` into the same box adds that many thousand
dollars on every tap of the button: `ES5K` adds $5,000, `ES250K` adds $250,000. `M` means
millions (`ES2M`, `ES1.5M`), `B` billions (`ES50B`) and `T` trillions (`ES1T`). They let a tester reach later businesses without playing up to
them. The pattern is `TEST_CODE` in `src/core/game.ts`; remove it before a public release.

### Performance notes

All static scenery is merged into a handful of meshes sharing one material; items and
characters are instanced; particles, flying items and floating text are pooled. One shadowed
light is used. The business you are standing in is fully simulated, and so is any managed
business within 16 m of you (it stays live until you are 22 m away, so walking along the
pavement never makes a neighbour flicker on and off). The rest are estimated: a managed one
pays `ECON.automation` of its estimate straight to the wallet, and one with staff but no
manager fills its till at `ECON.automation.unattended` of its estimate, up to `unattendedCap`
seconds of takings. Night lights are not real lights: `src/gfx/night.ts` fakes each one with a
soft additive disc on the floor and a glowing point sprite at the bulb, merged so that a whole
street of lamps is two draw calls, and switched off entirely by day. The shadow camera moves in whole texels of its shadow map, so shadow edges
do not shimmer as the player walks, and the pixel ratio follows the usual frame rather than the odd stumble, stops at 1.5 on fine screens, and waits longer before rising again each
time it has had to drop, so it does not see-saw. `Stage.setQuality()` applies the Graphics
setting; only Auto adapts. Opening hours are `ECON.hours` in `src/config/economy.ts`: when night
and the morning commute fall, three profiles (late, early, retail) and which business follows
which. The tunes are `THEMES` in `src/core/music.ts`: eight bars of chord names, a tempo, an
instrument, a broken-chord pattern and a seed each. `prepare()` voices the chords smoothly in the
middle of the keyboard (never two notes a semitone apart) and writes an eight-bar pentatonic
melody from the seed, landing on chord tones on the strong beats. The `Music` class schedules
eighth notes a little ahead on the audio clock; the tune is chosen by `Game.districtHere()` (or
`home` inside the house) and switched on a bar line. The renderer lowers its pixel ratio if frames get slow and pauses when the tab is
hidden. A late-game frame is about 60 draw calls.

### Characters

People are built in `src/gfx/characters.ts` from about twenty kinds of part (body, head with a
face, upper and lower arms, hands, thighs, shins, shoes, a shared cap of hair plus six haircuts,
cap, chef's hat, apron, tie, skirt, backpack). Each kind is one instanced mesh, and a part's
vertex colours shade the colour its owner gives it, so one geometry serves every skin tone and
outfit. A `Look` says what a person wears; a `Pose` says what they are doing. `draw()` places
the parts from a small skeleton: knees bend through each stride, shoulders turn against the
legs, idle people breathe and look around, seated customers eat, scooter riders hold the bars,
and a happy hop throws both arms up. People too far along the street to be on screen are skipped.

### Packaging

`vite.config.ts` uses relative asset paths, so `dist/` can be dropped into any static host or
wrapped with Capacitor (`npx cap init`, `webDir: 'dist'`) without code changes. The web app
manifest and service worker in `public/` make it installable and playable offline when served
over HTTPS.

See [ROADMAP.md](./ROADMAP.md) for what is built and what comes next.

## Version 0.69

- New bodies for the lorry, flatbed, both buses and the fire engine (`src/gfx/heavy.ts`).
- Every vehicle's lamps are part of its body and light up themselves.
- Baron, Fellrunner and Grandee are redrawn, and Drover, Falchion, Halcyon and Larkspur are new (`src/gfx/car-marques.ts`).
- Tyres have a bulging wall, a shoulder and grooves; alloys keep their own tone, dark or bright, with a disc and caliper behind them; seats, headrests, the wheel and the mirror show dark behind the glass; headlamps are clear glass over a dark bowl; and the big cars' doors are hollowed.

## Version 0.70

The insides of the cars, build 189.

- Every car, taxi, pickup, van and lorry a player drives has a fitted cabin behind real openings: a dashboard with dials, vents, a radio or a lit screen, a steering wheel on its column, pedals, a gear lever, stitched seats with head restraints and belts, door linings with handles and speakers, a mirror and a roof lining. Older models have round cream dials and a wireless; newer ones have a screen.
- **Inside** / **Outside**, beside *Get out*, looks out of the driver's own eyes. On a keyboard C goes from behind to inside to above.
- An opened door shows its lining, lock and sill, and people step past it onto the seat.
- Buses, the fire engine and the scooters keep their earlier cabs.
- `node scripts/drivetest.mjs inside` tests the inside view by touch and by keyboard. The code is in `src/gfx/car-cabin.ts` and `src/gfx/car-interior.ts`.

## Version 0.71

Cars that look and behave more like real ones, build 190.

- **Bodies:** pressed lines along the flanks, tinted glass, slimmer headlamps with a deep bowl, crisper number plates, true wheel and tyre sizes and a contact shadow under every tyre. Paint keeps its own colour in the sun instead of washing out to white.
- **Grandee, Halcyon, Larkspur and Fellrunner** are redrawn most: new grilles, lamps, sills and proportions.
- **Insides:** every car, taxi, pickup, van and lorry in the city has a cabin that shows through the glass, with a driver when it is close by. `src/gfx/car-glance.ts` builds them a little at a time. Buses, the fire engine and the scooters have none.
- **Front wheels** steer on traffic, on friends' cars and on visitors' cars (`src/valley/rolling.ts`).
- **At the wheel:** the steering wheel stands on a real column, and doors carry their own window, frame and lining. Getting in passes nothing through the bodywork.
- **Tablets** get a larger steering wheel and pedals.
- Doors on a slope have stone steps under them.
- `node scripts/drivetest.mjs others` tests other people's cars.

## Version 0.79

- **Nobody walks through anybody else.** Residents, shoppers, passengers, park visitors and staff step aside for each other, wait behind
  somebody in front, and make room when they stand about. The player slips past people with a soft shoulder, seated ones included, and
  whoever gets brushed looks up at you (`src/valley/elbow.ts`).
- **Out in company:** friends and couples walk side by side, talk, and hold hands. They go one behind the other through a door, and share
  one umbrella in the rain. Children let go at a doorway and follow in the grown-up's footsteps (`src/valley/life.ts`).
- **Trees open up** round the player when a crown comes between you and the view from behind.
- **A steady picture.** Shadows are drawn afresh in every picture on every phone; before, a busy phone kept an old shadow for several
  pictures, and moving people and cars flickered in and out of it. People at the edge of the count thin in and out instead of blinking
  (`src/valley/roster.ts`), cars at the edge of sight stay put, brake lamps and indicators stay lit for a proper time, houses just out of
  view keep their shadows, and far trees come by degrees when you climb. `node scripts/valleytest.mjs blink` watches for all of it.
- A van that stops too close behind a parked car backs out, and the queue behind it makes room.
- `npm run test:crowd` watches 14 busy places and measures how long anybody overlaps anybody.

## Version 0.78

- The steam train leaves real-looking smoke: soft puffs that are lit by the sun, roll, spread and drift with the wind.
- 108 houses in the city can be walked into. The front door swings open as you come up to it and shuts behind you.
  Ten kinds of household live there (reader, painter, musician, gardener, sailor, baker, traveller, family, tailor,
  clockmaker), each with its own furniture, things and somebody at home. Seats can be used. From above, the roof and the
  near walls lift away. Your own home stays your one home; neighbours' upstairs rooms stay private.
- Code: `src/valley/visits.ts` (doors, walls, which house is furnished), `src/valley/rooms/cottage.ts` (the rooms),
  `src/valley/ajar.ts` (opens the house's outside), `src/valley/steam.ts` (smoke).
- `node scripts/valleytest.mjs visits` walks in and out of every one of them.

## Version 0.77

The airport of the new city has a new outside and a car park that works.

- **Terminal:** a glass hall two storeys high under one long roof that rises over the doors and reaches across the pavement on branching steel trees, with boards and lamps on its underside, standing letters, a canopy with Departures and Arrivals signs, planters and lit bollards. With the roof garden open, the front of the roof stays as a shelter (`src/valley/terminal.ts`).
- **Control tower:** taller and slimmer, in the same file. The original street keeps its own.
- **Skyline Parking:** ramps lead to a floor underground and a deck on the roof, both with marked bays and cars to take. A glass lift goes between them and the street (`src/valley/garage.ts`, plan in `garage-plan.ts`). Player and car stay on their floor when the game is opened again.
- `node scripts/valleytest.mjs garage` tests the car park.

## Version 0.76

The railway tunnel has an inside. Passengers used to see a black sheet; now the train runs through a brick vault with stone ribs, lanterns on the walls, track, ballast and daylight at the far mouth. The train, the player and the other passengers stay in view all the way. `src/valley/bore.ts` builds it. The lamplight is worked out once per corner, and it is only drawn for somebody on the train, so it costs a phone less than the meadow outside. The two stations are far apart on the map: the line joins them in the middle of the tunnel, behind about a second of the engine's steam.

## Version 0.75

Patty Palace, the first shop, looks like the main shop. It is a pavilion of pale stone with a tall glass hall over the way in, a red crest edged with bulbs, a canopy with lamps under it, flowers along the front, columns between the upper windows and lit cases with the day's dishes on its side. The burger sits in a gold crown on top, seen from far along the street. It looks like this from the first minute, with or without its upper floors. The bin, the breaker cabinet and the district's signpost no longer stand before its door.

On a tablet the steering wheel is smaller (190 to 216 px), and on every screen a thumb movement of about 85 px turns it all the way; before, a tablet asked for about twice that.

## Version 0.74

A check of the whole game, with the faults found put right. In the new city: the view turns smoothly in
a doorway instead of jumping, bicycles ride over slopes and kerbs without steps, long cars fit their
parking bays, cars, taxis and tow trucks that wedge each other in free themselves, nobody is moved to
another place while you look, tables at the quay café leave the way open, lamps and trim on the lorry,
buses and fire engine no longer flicker, pickets and posts reach the ground, and no top is so near the
skin colour that it looks like none. Sofas upstairs can be sat on from in front of their table, a queue
behind somebody standing in the road waits instead of pushing through itself, and lorries and buses keep
clear of others in their turns. On the original street the factory lorries can leave their dock
again, two pairs of overlapping walls are gone, and snow reaches the shoreline.

## Version 0.73

Walking is a walk again. Everybody in the new city strolls at about 1.55 m a second, whoever they chose
to be, taking about 114 steps a minute. Before, Kit went at 2 m a second and every other character at
4.3 m a second, on running legs. Run (the button, or Shift) is still a run, at 4.8 m a second. Faster
shoes mostly help the run. The few steps to a car door are walked too, with the legs following the ground.
The original street keeps its own speeds.

## Version 0.72

The big SUV (Grandee) built again the way a real one is, build 191.

- The body is pressed panel by panel from a script (`tools/cars/`, run with Blender's Python): doors, bonnet, wings and tailgate are separate sheets with folded edges and dark gaps, and the glass is set in.
- It has a mesh grille, a column of light blocks at the front, tall tail lamps, multi-spoke wheels, roof rails and running boards. The badge and details are our own.
- `python bake.py grandee ../../src/gfx/cars/grandee.bin` writes both versions of the car: about 95,000 triangles for the one you drive on a computer, 41,000 for traffic and for phones. The file is 226 KB.
- `src/gfx/cars/pack.ts` reads it while the city loads. If it can't be fetched, the 0.71 shape is drawn instead.
- The other cars are unchanged.
