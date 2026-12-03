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
  street to walk yet. Two empty lots on the first street are fenced and marked.

## Phase 3: a wider street (planned)

- Pizza Restaurant and Bakery on the two reserved lots. Pizza adds a two-step recipe (dough,
  then oven) and delivery scooters; the bakery adds timed batches that go stale.
- Commercial Street as a second walkable district, loaded on demand like the east end of the
  first street: Supermarket (many shelves, restocking from a stock room, checkout lanes),
  Ice Cream Shop (weather-driven demand), Car Wash (customers are cars moving through bays).
- Supply contracts: a business can buy inputs from one you own instead of from crates.
- Daily and weekly challenges on a real-world calendar, with streaks.
- Achievements built on the statistics already being recorded.
- Timed street events: festival crowds, food critics, power cuts.
- Shop customization: floor, wall, awning and uniform colours (the theme is already data).

## Phase 4: empire (planned)

- Remaining industries: Petrol Station, Fashion Store, Electronics Store, Cinema, Gym,
  Furniture Store, Hotel, Manufacturing Factory, Logistics Warehouse, Shopping Mall, Airport.
- Remaining districts: Downtown, Beachfront, Luxury District, Industrial Zone, Financial
  District, International Hub.
- Franchising: open further locations of a business you have completed, run entirely by
  managers and shown on the map as passive income.
- Regional managers who raise the away and offline efficiency of every business in a district.
- Prestige ("go public"): an explicit, confirmed choice that trades current businesses for a
  permanent income multiplier. Progress is never reset any other way.
- Reputation tiers per district that unlock premium customers and prices.

## Platform and polish backlog

- Capacitor wrapper for iOS and Android, native haptics and status-bar handling
- Cloud save export/import (a copyable code first, accounts only if there is demand)
- Localization: all player-facing text already lives in config and `ui/hud.ts`
- Quality toggle in Settings (shadow resolution, crowd density)
- Richer character animation (sitting, eating, waving) and more customer variety
- More music: one generative theme per district

## Monetization

None is implemented, and nothing in the game is balanced around it. If it is ever added, the
natural hooks already exist as single functions: opt-in rewarded boosts would call
`Game.addCash(..., bonus = true)` or set a timed multiplier, and cosmetic purchases would write
to the business theme. There will be no forced ads and no paywalled progression.

## Engineering rules for future phases

- A new industry should be a new `BusinessDef` plus models. If it needs a mechanic the four
  station types cannot express, add a station type rather than special-casing a business.
- Balance changes go in `src/config/economy.ts` and are checked with `npm run test:play`.
- Any change to the save shape bumps `SAVE_VERSION` and adds a migration.
- Keep a frame at a few dozen draw calls: merge static geometry, instance anything repeated.
