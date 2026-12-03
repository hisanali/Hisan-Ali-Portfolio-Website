# Empire Street

A mobile-first 3D arcade idle tycoon. You walk around a real 3D street, cook, carry, serve,
collect cash and reinvest it: first into one burger grill, then staff, a drive-through, a bigger
restaurant, a manager who runs it without you, and a second business with a different workflow.

Built with TypeScript, Vite and Three.js. Every model, texture, sound and piece of music is
generated in code, so there are no asset files to license or load.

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
| `npm run test:play` | Let the built-in AI player run the whole game and print the unlock timeline |
| `npm run icons` | Re-render the PNG app icons from `public/icon.svg` |

## Controls

- **Touch:** press anywhere and drag; a floating joystick appears under your thumb.
- **Desktop:** WASD or arrow keys (click-and-drag also works).
- Everything else is automatic: stand in a zone to pick up, drop off, serve, collect or pay.

## How the game plays

1. Stand on the glowing pad to build a grill. It cooks burgers onto a tray.
2. Walk to the tray to stack burgers in your hands, carry them to the counter.
3. Stand behind the counter to serve the queue. Cash lands on the green mat; walk over it.
4. Spend on more pads: tables (dine-in tips, but they need cleaning), a cashier, a chef who
   hauls burgers, a cleaner, a takeaway window, a drive-through with real cars, a bigger dining
   room, and finally a manager who banks the cash for you.
5. With a manager the restaurant keeps earning while you are down the street, or away from the
   game entirely (offline earnings are capped at 3 hours).
6. Buy **Bean Scene**, the coffee shop. It works differently: beans go from crates into espresso
   machines, coffee goes to the bar, and a pastry case is self-service.

The Upgrade, Staff, Missions and Map buttons on the right cover levelled upgrades with no cap,
per-employee training, rotating missions, lifetime stats, the rank ladder and travel between
businesses.

## Project layout

```
src/
  config/      economy.ts    every balancing number and cost curve
               businesses.ts the two playable businesses, upgrades, planned industries, districts
               types.ts      the schema a business definition must follow
  core/        game.ts       main loop, wallet, XP, missions, travel, offline earnings
               state.ts      save format, versioning and migrations
               input.ts      floating joystick + keyboard
               audio.ts      synthesized sound effects, music, haptics
               missions.ts   renewable mission templates
  world/       site.ts       one running business: stations, customers, staff AI, sales
               street.ts     road, sidewalks, traffic, scenery (east end built lazily)
               shell.ts      building exterior and interior
               nav.ts        grid A* pathfinding and player collision
               actors.ts     shared walking/carrying behaviour
  gfx/         stage.ts      renderer, camera, lighting, day/night, adaptive resolution
               builder.ts    merged vertex-colour geometry helper
               models.ts     procedural props (grills, counters, cars, trees ...)
               items.ts      instanced item pool, stacks and flying items
               characters.ts instanced character renderer
               fx.ts, labels.ts
  ui/          hud.ts        HUD, sheets and modals
  debug/bot.ts               AI player used by the automated playtest (loaded only with ?bot=1)
```

### Adding a business

A business is data. Add a `BusinessDef` to `src/config/businesses.ts` and list it in
`BUSINESSES`. It is assembled from four station types, which is what makes each industry play
differently rather than being a recolour:

- `producer`: makes a product on a timer, optionally consuming an input product (supply chain).
- `service`: a counter, walk-up window or drive-through lane where queued customers are served.
- `shelf`: self-service stock that customers take from and pay for at a service.
- `table`: seating that earns tips and needs cleaning.

Staff are declared with a role (`server`, `hauler` with product routes, `cleaner`, `manager`),
and every station, hire and expansion carries an `unlock` with a cost and its prerequisites.
New station models go in `src/gfx/models.ts`.

### Tuning the economy

Change numbers in `src/config/economy.ts` and prices in `src/config/businesses.ts`, then run
`npm run test:play` to see how the unlock timeline moves. The current curve, measured with the
AI player from a fresh save:

| Milestone | Game time |
| --- | --- |
| First grill, table, cashier, second table | 0:15 to 2:00 |
| Chef, third table, cleaner, second grill | 3:00 to 6:30 |
| Takeaway window and clerk | about 10 to 11 min |
| Drive-through and clerk | about 19 to 21 min |
| Restaurant expansion and five more tables | about 29 to 35 min |
| Third grill, line cook, manager | about 35 to 44 min |
| Coffee shop bought, first coffee staff | about 54 to 61 min |

Wages and rent accrue through the day and are settled out of at most half of each sale, so a
business can never be driven into a state the player cannot recover from.

### Saves

Progress is stored in `localStorage` under `empire-street-save`, written every 5 seconds and
when the tab is hidden. `SAVE_VERSION` and the `MIGRATIONS` table in `src/core/state.ts`
upgrade old saves; new fields get defaults automatically. Reset lives in Settings and needs
two taps.

### Performance notes

All static scenery is merged into a handful of meshes sharing one material; items and
characters are instanced; particles, flying items and floating text are pooled. One shadowed
light is used. Only the business you are standing in is fully simulated; the others are
estimated. The renderer lowers its pixel ratio if frames get slow and pauses when the tab is
hidden. A typical frame is about 25 draw calls.

### Packaging

`vite.config.ts` uses relative asset paths, so `dist/` can be dropped into any static host or
wrapped with Capacitor (`npx cap init`, `webDir: 'dist'`) without code changes. The web app
manifest and service worker in `public/` make it installable and playable offline when served
over HTTPS.

See [ROADMAP.md](./ROADMAP.md) for what is built and what comes next.
