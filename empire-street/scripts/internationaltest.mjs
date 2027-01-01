// Checks for the International Hub: the seventh district gate, and the airport with its check-in
// desks, the bag belt and the plane's hold, the gate lounge where passengers wait for their
// flight, departures on a timetable with a fare per passenger, and the duty-free shop.
// Usage: node scripts/internationaltest.mjs [shotDir]   (dev or preview server must be running)
import { createRequire } from 'node:module';

const { chromium } = createRequire(import.meta.url)('playwright');
const [shotDir = ''] = process.argv.slice(2);
const url = process.env.ES_URL ?? 'http://localhost:5183/';
const browser = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const page = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 });
const errors = [];
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
page.on('pageerror', (e) => { const m = 'pageerror: ' + e.message + '\n' + (e.stack ?? '').split('\n').slice(0, 4).join('\n'); errors.push(m); console.log(m); });

let failed = 0;
let count = 0;
const check = (name, ok, detail = '') => {
  count++;
  if (!ok) failed++;
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? '  ' + detail : ''}`);
};
const shot = async (name) => { if (shotDir) await page.screenshot({ path: `${shotDir}/${name}.png` }); };
/** Waits for the given number of game seconds. */
const gameWait = async (seconds) => {
  const start = await page.evaluate(() => window.__es.save.stats.playTime);
  await page.waitForFunction(([s, n]) => window.__es.save.stats.playTime - s >= n, [start, seconds], { timeout: 300_000, polling: 250 });
};
const start = async () => {
  await page.goto(new URL('?world=street', url).href);
  await page.waitForFunction(() => window.__es && !document.querySelector('.boot-play')?.disabled);
  await page.click('.boot-play');
  await page.waitForTimeout(400);
};
const watchToasts = () => page.evaluate(() => {
  window.__toasts = [];
  new MutationObserver((list) => {
    for (const m of list) for (const n of m.addedNodes) if (n.nodeType === 1 && /toast/.test(n.className)) window.__toasts.push(n.textContent);
  }).observe(document.body, { childList: true, subtree: true });
});
const seenToast = (re) => page.evaluate((src) => window.__toasts.some((t) => new RegExp(src, 'i').test(t)), re.source);
const walkEast = async (from, seconds) => {
  await page.evaluate((x) => { const g = window.__es; g.player.x = x; g.player.z = 0.66; g.stage.snapTo(x, 0.66); }, from);
  await page.evaluate(() => { const g = window.__es; g.bot = () => { const c = Math.cos(g.stage.yaw), s = Math.sin(g.stage.yaw); g.input.x = c; g.input.y = -s; }; });
  await gameWait(seconds * 1.6);   // a walk is a walk, since 0.73
  return page.evaluate(() => { const g = window.__es; g.bot = null; g.input.x = 0; g.input.y = 0; return g.player.x; });
};
/** Buys a business and builds everything in it, except the listed pads. */
const buildOut = (id, skip = []) => page.evaluate(([id, skip]) => {
  const g = window.__es;
  const s = g.sites.find((x) => x.def.id === id);
  if (!s.owned) s.unlock('@buy');
  for (let pass = 0; pass < 60; pass++) {
    const left = s.pads.filter((p) => !skip.includes(p.id));
    if (left.length === 0) break;
    for (const p of left) s.unlock(p.id);
  }
  g.travel(id);
}, [id, skip]);
/** Buys the listed pads at the airport, in order. */
const unlock = (ids) => page.evaluate((ids) => {
  const s = window.__es.sites.find((x) => x.def.id === 'airport');
  for (const p of ids) s.unlock(p);
}, ids);
/** Puts the player at a spot inside the airport, in site-local coordinates. */
const standAt = (x, z) => page.evaluate(([x, z]) => {
  const g = window.__es;
  const s = g.sites.find((v) => v.def.id === 'airport');
  g.player.x = s.x0 + x; g.player.z = z; g.stage.snapTo(g.player.x, z);
}, [x, z]);
const air = (fn, arg) => page.evaluate(([src, arg]) => {
  const s = window.__es.sites.find((x) => x.def.id === 'airport');
  return new Function('s', 'g', 'arg', src)(s, window.__es, arg);
}, [fn, arg]);
/** Waits until somebody is sitting at the gate, waiting for a flight. */
const waitSeated = async (n = 1) => (await page.waitForFunction((n) => {
  const s = window.__es.sites.find((x) => x.def.id === 'airport');
  if (s.boardingOpen()) return false;
  const seated = s.customers.filter(c => c.state === 'eat' && c.table?.def.waitFor);
  return seated.length >= n && seated.map(c => ({ sitting: c.sitting, waiting: c.eatT === Infinity, table: c.table.def.id }));
}, n, { timeout: 240_000, polling: 120 })).jsonValue();

// ---- 1. the International Hub is closed until $20T has been earned -------------------------
await page.goto(new URL('?world=street', url).href);
await page.waitForFunction(() => window.__es);
await page.evaluate(() => { window.__es.persist = () => {}; localStorage.clear(); });
await start();
await watchToasts();
await page.evaluate(() => {
  const g = window.__es;
  g.eventTimer = 1e9;
  for (const k of ['carry', 'stock', 'serve', 'cash', 'beans', 'dough', 'bread', 'produce', 'soap', 'fuel', 'tee', 'parts', 'phone', 'ticket', 'pass', 'fruit', 'timber', 'plank', 'keycard', 'coil', 'freight', 'handbag', 'rent']) g.save.flags['@' + k] = true;
  g.save.lifetime = 15_000_000_000_000;
  g.save.cash = 500_000_000_000_000;
  g.save.level = 30;
  g.save.settings.music = false; g.save.settings.sfx = false;
  g.save.weather = { kind: 'sunny', t: 90000 };
  g.timeScale = 3;
});
for (const id of ['burger', 'coffee', 'pizza', 'bakery', 'noodles', 'arcade', 'boba', 'supermarket', 'icecream', 'carwash', 'petrol', 'fashion', 'electronics', 'cinema', 'gym', 'furniture', 'hotel', 'factory', 'warehouse']) await buildOut(id);
await buildOut('mall', ['unit5', 'manager']);
await gameWait(1);
const closed = await page.evaluate(() => {
  const g = window.__es;
  const shop = g.sites.find((x) => x.def.id === 'airport');
  return { open: g.districtOpen('international'), wall: g.street.obstacles.some((o) => o.x0 === 471 && o.z1 === 6), label: g.gateLabels()[6], buy: shop.buyAvailable(), owned: shop.owned, gates: g.street.gateMesh.length };
});
check('the International Hub is closed at first, behind a seventh gate', !closed.open && closed.gates === 7 && /\$20(\.0+)?T/.test(closed.label) && !closed.buy && !closed.owned, JSON.stringify(closed));
const stopped = await walkEast(464, 5);
check('the pavement runs on past the closed gate on foot; only the shops there stay shut', stopped > 474, `x=${stopped.toFixed(1)}`);

// ---- 2. it opens at $20T --------------------------------------------------------------------
await page.evaluate(() => { window.__es.save.lifetime = 20_000_000_000_000; });
await gameWait(1);
const opened = await page.evaluate(() => {
  const g = window.__es;
  return { open: g.districtOpen('international'), wall: g.street.obstacles.some((o) => o.x0 === 531 && o.z1 === 6), buy: g.sites.find((x) => x.def.id === 'airport').buyAvailable() };
});
check('earning $20T opens the International Hub and the street runs on to the airport', opened.open && await seenToast(/International Hub is open/), JSON.stringify(opened));
check('the airport is not for sale until the mall has leased its fifth unit', !opened.buy);
const through = await walkEast(467, 7);
check('the player can now walk through the gate', through > 478, `x=${through.toFixed(1)}`);
await shot('i-gate');
const far = await walkEast(522, 8);
check('the street continues past the airport car park toward East Bay', far > 535, `x=${far.toFixed(1)}`);
await buildOut('mall');
await gameWait(1);
check('the airport is for sale once the mall is fitted out', await page.evaluate(() => window.__es.sites.find((x) => x.def.id === 'airport').buyAvailable()));

// ---- 3. a new airport: one check-in desk, the bag belt, the hold and a row of gate seats -----
await page.evaluate(() => { const g = window.__es; g.sites.find((x) => x.def.id === 'airport').unlock('@buy'); g.travel('airport'); });
await standAt(20, -1.4);
await gameWait(1);
const fresh = await air(`return { owned: s.owned, open: s.def.stations.filter((d) => s.stationOpen(d)).map((d) => d.id), goal: s.def.goals[0][0],
  next: s.departureCountdown(), plane: !!s.plane && s.plane.visible !== undefined, fare: s.fareOf() };`);
check('a new airport has a pass printer, a bag belt, one check-in desk, the hold and one row of gate seats',
  fresh.owned && fresh.open.join() === 'printer,bagbelt,desk1,hold,row1' && fresh.goal === '@boarding' && fresh.next > 0 && fresh.next <= 50 && fresh.plane, JSON.stringify(fresh));
await shot('i-airport-new');
await air(`s.producers.find((x) => x.def.id === 'printer').out.setCount(4);`);
const printer = await air(`const p = s.producers.find((x) => x.def.id === 'printer'); return { x: p.zone.x - s.x0, z: p.zone.z };`);
await standAt(printer.x, printer.z);
await gameWait(2);
await standAt(3.4, -8.15);
await gameWait(2);
const carried = await air(`const d = s.services.find((v) => v.def.id === 'desk1'); return { flag: !!g.save.flags['@boarding'], stock: d.stock.get('boarding').count, kind: d.stock.get('boarding').kind };`);
check('the player carries boarding passes from the printer to the check-in desk', carried.flag && carried.stock > 0 && carried.kind === 'boardingpass', JSON.stringify(carried));

// ---- 4. check-in: a passenger takes a pass, leaves a suitcase on the belt and goes to the gate --
await air(`s.save.rating = 5; s.services.find((v) => v.def.id === 'desk1').stock.get('boarding').setCount(12);`);
await standAt(4.8, -8.15);
const sold0 = await air(`return s.services.find((v) => v.def.id === 'desk1').sales;`);
await page.waitForFunction((n) => window.__es.sites.find((x) => x.def.id === 'airport').services.find((v) => v.def.id === 'desk1').sales > n, sold0, { timeout: 240_000, polling: 250 }).catch(() => {});
await gameWait(1.5);
const checked = await air(`
  const d = s.services.find((v) => v.def.id === 'desk1');
  const belt = s.producers.find((p) => p.def.id === 'bagbelt');
  const gate = s.customers.filter((c) => c.table?.def.waitFor);
  return { sales: d.sales, cash: d.cash.amount, bags: belt.out.count + belt.out.incoming, kind: belt.out.kind, toGate: gate.length };`);
check('a passenger checks in, pays for the pass and leaves a suitcase on the bag belt', checked.sales > sold0 && checked.cash > 4_000_000_000 && checked.bags > 0 && checked.kind === 'suitcase', JSON.stringify(checked));
check('the passenger goes on to a seat at the gate', checked.toGate > 0, JSON.stringify(checked));
const screening = await (await page.waitForFunction(() => {
  const s = window.__es.sites.find(v => v.def.id === 'airport');
  const c = s.customers.find(c => c.state === 'security' && c.checkTime > 0);
  return c && { x: c.x - s.x0, z: c.z, seatHeld: !!c.seat, progress: s.screeningProgress };
}, null, { timeout: 90000, polling: 75 })).jsonValue();
check('a ticketed passenger stops at the staffed checkpoint before taking a gate seat',
  Math.abs(screening.x - 21.7) < 0.16 && Math.abs(screening.z + 7.95) < 0.16 && screening.seatHeld && screening.progress > 0, JSON.stringify(screening));
const [seated] = await waitSeated();
check('seated passengers wait at the gate until their flight leaves', seated.sitting && seated.waiting && seated.table === 'row1', JSON.stringify(seated));
const bagBelt = await air(`return s.producers.find((p) => p.def.id === 'bagbelt').out.count;`);
await gameWait(6);
check('the bag belt does not make suitcases by itself', await air(`return s.producers.find((p) => p.def.id === 'bagbelt').out.count;`) <= bagBelt + 2);

// ---- 5. the player carries suitcases to the plane's hold ------------------------------------
// (Just after a plane has left, so the next one does not take the bags before they are counted.)
await page.waitForFunction(() => window.__es.sites.find((x) => x.def.id === 'airport').departureCountdown() > 30, null, { timeout: 120_000, polling: 100 });
await air(`s.producers.find((p) => p.def.id === 'bagbelt').out.setCount(3);`);
const belt = await air(`const p = s.producers.find((x) => x.def.id === 'bagbelt'); return { x: p.zone.x - s.x0, z: p.zone.z };`);
await standAt(belt.x, belt.z);
await gameWait(2);
await standAt(23.0, -11.75);
await gameWait(2);
const loaded = await air(`return { flag: !!g.save.flags['@suitcase'], hold: s.shelves.find((x) => x.def.id === 'hold').pile.count };`);
check("the player carries suitcases from the bag belt to the plane's hold", loaded.flag && loaded.hold > 0, JSON.stringify(loaded));
await shot('i-hold');

// ---- 6. the flight leaves on time; every passenger with a bag on board pays the full fare ----
await air(`s.shelves.find((x) => x.def.id === 'hold').pile.setCount(18);`);
await standAt(4.8, -8.15);
await waitSeated();
const before = await page.evaluate(() => {
  const s = window.__es.sites.find((x) => x.def.id === 'airport');
  return { flights: window.__es.save.stats.flights, pax: window.__es.save.stats.passengers, tips: s.tables.reduce((a, t) => a + t.tip.amount, 0), countdown: s.departureCountdown() };
});
await page.waitForFunction((n) => window.__es.save.stats.flights > n, before.flights, { timeout: 240_000, polling: 100 }).catch(() => {});
const flown = await air(`
  return { flights: g.save.stats.flights, pax: g.save.stats.passengers, tips: s.tables.reduce((a, t) => a + t.tip.amount, 0), fare: s.fareOf(),
    seated: s.customers.filter((c) => c.state === 'eat' && c.table?.def.waitFor).length, boarding: s.customers.filter((c) => c.state === 'leave').length,
    hold: s.shelves.find((x) => x.def.id === 'hold').pile.count, flag: !!g.save.flags['@flight'] };`);
const flew = flown.pax - before.pax;
check('a plane leaves when the countdown runs out, with everybody at the gate on board', flown.flights === before.flights + 1 && flew >= 1 && flown.seated === 0 && flown.flag, JSON.stringify({ before, flown }));
check('each passenger with a suitcase in the hold pays the full fare at the gate', flown.tips - before.tips >= flown.fare * flew * 0.99 && flown.hold === 18 - flew, JSON.stringify({ flew, flown }));
await shot('i-departed');
// The plane taxis off, and the jet bridge pulls back to the wall first.
await gameWait(5);
const away = await air(`return { x: s.plane.position.x, stand: s.def.departures.stand[0], bridge: s.bridge.tunnel.scale.z };`);
check('the plane taxis away from the stand after it leaves, with the jet bridge pulled back', away.x > away.stand + 1 && away.bridge < 3, JSON.stringify(away));

// ---- 6b. boarding: passengers walk down the jet bridge before the door closes, never after ---
// The boarding call comes 12 s before a departure, while the plane is still at the stand.
await page.waitForFunction(() => { const s = window.__es.sites.find((x) => x.def.id === 'airport'); const c = s.departureCountdown(); return c > 20 && c < 30; }, null, { timeout: 240_000, polling: 100 });
await waitSeated();
const waiting = await air(`return { open: s.boardingOpen(), seated: s.customers.filter((c) => c.state === 'eat' && c.table?.def.waitFor).length, boarding: s.customers.filter((c) => c.state === 'board').length };`);
check('before the boarding call, passengers stay in their seats', !waiting.open && waiting.seated >= 1 && waiting.boarding === 0, JSON.stringify(waiting));
await page.waitForFunction(() => { const s = window.__es.sites.find((x) => x.def.id === 'airport'); return s.departureCountdown() < 10; }, null, { timeout: 120_000, polling: 100 });
const call = await air(`return { open: s.boardingOpen(), bridge: s.bridge.tunnel.scale.z, planeX: s.plane.position.x, stand: s.def.departures.stand[0],
  walking: s.customers.filter((c) => c.state === 'board').length, seated: s.customers.filter((c) => c.state === 'eat' && c.table?.def.waitFor).length };`);
check('at the boarding call the passengers get up and walk to the gate, with the plane docked at the jet bridge',
  call.open && call.seated === 0 && Math.abs(call.planeX - call.stand) < 0.01 && call.bridge > 3, JSON.stringify(call));
// From the moment the door closes until the next plane docks, nobody walks towards it.
const flightsNow = await page.evaluate(() => window.__es.save.stats.flights);
await page.waitForFunction((n) => window.__es.save.stats.flights > n, flightsNow, { timeout: 120_000, polling: 50 });
// Sample until just before the next boarding call (the countdown runs on the game clock).
const late = [];
for (let i = 0; i < 400; i++) {
  const l = await air(`return { t: s.departureCountdown(), walking: s.customers.filter((c) => c.state === 'board').length, open: s.boardingOpen() };`);
  if (l.t <= 13) break;
  late.push(l);
  await page.waitForTimeout(100);
}
check('once the plane\'s door closes nobody is left walking to it, and boarding stays shut until the next plane is in',
  late.length >= 10 && late.every((l) => l.walking === 0 && !l.open), late.length + ' samples ' + JSON.stringify(late.filter((l) => l.walking > 0 || l.open).slice(0, 3)));

const crossing = await (await page.waitForFunction(() => {
  const s = window.__es.sites.find(v => v.def.id === 'airport');
  const c = s.customers.find(c => c.state === 'jetbridge' && c.z < -17 && c.z > -24.9);
  return c && { z: c.z, y: c.y, open: s.boardingOpen(), bridge: s.bridge.tunnel.scale.z };
}, null, { timeout: 120000, polling: 75 })).jsonValue();
check('screened passengers walk up the docked glass jet bridge to the aircraft',
  crossing.y > 0.2 && crossing.open && crossing.bridge > 3, JSON.stringify(crossing));

// ---- 7. without a suitcase in the hold a passenger pays half --------------------------------
// Waits for someone at the gate while boarding is shut, then boards them in the same frame,
// so a boarding call cannot start in between.
// The desk was given twelve passes in step 4 and the flights since may have used them all.
await air(`s.services.find((v) => v.def.id === 'desk1').stock.get('boarding').setCount(12);`);
const half = await (await page.waitForFunction(() => {
  const g = window.__es;
  const s = g.sites.find((x) => x.def.id === 'airport');
  const pax = s.customers.filter((c) => c.state === 'eat' && c.table?.def.waitFor);
  if (!pax.length || s.boardingOpen()) return false;
  s.shelves.find((x) => x.def.id === 'hold').pile.setCount(0);
  for (const t of s.tables) t.tip.set(0);
  for (const c of pax) c.vip = false;
  const rating = s.save.rating;
  for (const c of pax) s.board(c);
  s.depart();
  return { pax: pax.length, paid: s.tables.reduce((a, t) => a + t.tip.amount, 0), fare: s.fareOf(), rating, after: s.save.rating };
}, null, { timeout: 240_000, polling: 100 })).jsonValue();
check('a passenger whose suitcase is not in the hold pays half the fare, and the rating drops', half.pax >= 1 && Math.abs(half.paid - half.fare * half.pax * 0.5) <= half.pax * 2 && half.after < half.rating, JSON.stringify(half));

// ---- 8. staff: check-in agent, baggage handler, duty-free ----------------------------------
await unlock(['agent1', 'row2', 'handler1']);
await standAt(20, -1.4);
await air(`const p = s.producers.find((x) => x.def.id === 'bagbelt'); p.out.setCount(6); s.shelves.find((x) => x.def.id === 'hold').pile.setCount(0);`);
await page.waitForFunction(() => window.__es.sites.find((x) => x.def.id === 'airport').shelves.find((x) => x.def.id === 'hold').pile.count >= 3, null, { timeout: 240_000, polling: 250 }).catch(() => {});
const handled = await air(`return { hold: s.shelves.find((x) => x.def.id === 'hold').pile.count, agent: !!s.services.find((v) => v.def.id === 'desk1').server, est: s.estimateProfit() };`);
check('the baggage handler carries suitcases from the belt to the hold, and the agent runs the desk', handled.hold >= 2 && handled.agent, JSON.stringify(handled));
await unlock(['row3', 'runner', 'souvenirPallet', 'souvenirShelf', 'stocker']);
await air(`s.shelves.find((x) => x.def.id === 'souvenirShelf').pile.setCount(8);`);
const df0 = await air(`return s.shelves.find((x) => x.def.id === 'souvenirShelf').pile.count + s.shelves.find((x) => x.def.id === 'souvenirShelf').pile.incoming;`);
let bought = false;
for (let i = 0; i < 60 && !bought; i++) {
  await gameWait(2);
  bought = await air(`return s.customers.some((c) => c.extras.some((e) => e.product === 'souvenir'));`);
}
check('passengers pick up souvenirs at the duty-free shop on their way to check in', bought, `shelf started at ${df0}`);

// ---- 9. the whole airport ---------------------------------------------------------------------
await buildOut('airport');
await standAt(20, -1.4);
await gameWait(1);
const full = await air(`
  return { rows: s.tables.filter((t) => t.def.waitFor && s.stationOpen(t.def)).length, seats: s.tables.reduce((a, t) => a + (s.stationOpen(t.def) ? t.seats.length : 0), 0),
    desks: s.services.filter((v) => v.def.lane === 'checkin' && s.stationOpen(v.def)).length, staff: s.staff.length, manager: s.hasManager,
    turnover: s.seatTurnover(), perMin: Math.round(s.estimateProfit() * 60), gate: !!s.extras.get('gate') };`);
check('fully fitted the airport has six rows of gate seats, two check-in desks and seven staff', full.rows === 6 && full.seats === 18 && full.desks === 2 && full.staff === 7 && full.manager && Math.abs(full.turnover - 18 / 50) < 1e-9 && full.gate, JSON.stringify(full));
const mallMin = await page.evaluate(() => Math.round(window.__es.sites.find((x) => x.def.id === 'mall').estimateProfit() * 60));
check('a fully staffed airport is estimated to earn several times what the mall does', full.perMin > mallMin * 3, `$${full.perMin}/min vs $${mallMin}/min`);
// Fares are part of what a managed airport earns while the player is elsewhere.
const fares = await air(`
  const dep = s.def.departures;
  const with_ = s.estimateProfit();
  s.def.departures = { ...dep, fee: 0 };
  const without = s.estimateProfit();
  s.def.departures = dep;
  return { with_, without };`);
check('away income counts the fares', fares.with_ > fares.without * 1.5, JSON.stringify(fares));
// The manager banks the fares left at the gate.
await air(`for (const t of s.tables) t.tip.add(20_000_000_000);`);
await standAt(4, -1.4);
await page.waitForFunction(() => window.__es.sites.find((x) => x.def.id === 'airport').tables.every((t) => t.tip.amount < 20_000_000_000), null, { timeout: 240_000, polling: 250 }).catch(() => {});
check('the airport manager banks the fares left at the gate', await air(`return s.tables.every((t) => t.tip.amount < 20_000_000_000);`));
const run0 = await air(`return { revenue: s.save.stats.revenue, flights: g.save.stats.flights };`);
await gameWait(110);
const run = await air(`return { revenue: s.save.stats.revenue, flights: g.save.stats.flights, pax: g.save.stats.passengers, hold: s.shelves.find((x) => x.def.id === 'hold').pile.count };`);
check('left to itself the airport checks in, loads the bags and flies', run.flights >= run0.flights + 2 && run.revenue > run0.revenue + 100_000_000_000, JSON.stringify({ run0, run }));
await standAt(31, -6);
await gameWait(2);
await shot('i-airport');

// ---- 10. map, contracts, achievements and persistence ---------------------------------------
await page.click('[data-open="map"]');
await page.waitForTimeout(450);
const map = await page.evaluate(() => {
  const d = [...document.querySelectorAll('.district')].find((e) => /International/.test(e.querySelector('b').textContent));
  const rows = [...document.querySelectorAll('[data-act="regional"]')].map((b) => b.dataset.id);
  const sub = [...document.querySelectorAll('.row-sub')].map((e) => e.textContent).find((t) => /Next flight/.test(t)) ?? '';
  return {
    here: [...d.querySelectorAll('.row-title')].map((e) => e.textContent.trim().replace(/\s+\d\.\d$/, '')), all: new Set([...document.querySelectorAll('.district .row [data-act="travel"]')]
      .map(b => b.dataset.id).filter(id => window.__es.sites.some(s => s.def.id === id))).size,
    locked: d.classList.contains('locked'), soon: d.querySelector('.chips') !== null, rows, icon: !!d.querySelector('.row-ico svg'), sub,
  };
});
check('the map lists the airport in the International Hub, and nothing anywhere is "coming soon"', map.all === 21 && !map.locked && !map.soon && map.here.join() === 'Skyline International' && map.icon, JSON.stringify(map));
check('the airport\'s row on the map shows when the next flight leaves', /Next flight in \d+ s/.test(map.sub), map.sub);
check('there are eight regional managers, one for the International Hub', map.rows.length === 8 && map.rows.includes('international'), JSON.stringify(map.rows));
await page.click('.sheet-close');
const deals = await page.evaluate(() => {
  const g = window.__es;
  const s = g.sites.find((x) => x.def.id === 'airport');
  const before = { traffic: s.trafficMult, price: s.priceMult, cost: s.costMult };
  const ids = ['shuttle', 'dutyfree', 'airfreight'];
  for (const id of ids) g.signContract(id);
  const after = { traffic: s.trafficMult, price: s.priceMult, cost: s.costMult };
  return { before, after, signed: ids.every((id) => g.save.contracts[id]) };
});
check('three new supply contracts make the airport busier, dearer and cheaper to run',
  deals.signed && deals.after.traffic > deals.before.traffic && deals.after.price > deals.before.price && deals.after.cost < deals.before.cost, JSON.stringify(deals));
await page.evaluate(() => { const g = window.__es; g.save.stats.passengers = Math.max(1000, g.save.stats.passengers); g.save.lifetime = Math.max(g.save.lifetime, 100_000_000_000_000); });
await page.waitForFunction(() => { const a = window.__es.save.achievements; return a.own18 && a.flyers1000 && a.earn100t; }, null, { timeout: 120_000, polling: 250 }).catch(() => {});
const ach = await page.evaluate(() => { const a = window.__es.save.achievements; return { own18: !!a.own18, flyers1000: !!a.flyers1000, earn100t: !!a.earn100t }; });
check('owning every business, 1,000 passengers and $100T earned are achievements', ach.own18 && ach.flyers1000 && ach.earn100t, JSON.stringify(ach));

// Fares waiting at the gate, the bags in the hold and the flight count survive a reload.
const flightsSaved = await page.evaluate(() => {
  const g = window.__es;
  g.travel('airport');
  g.running = false;
  const s = g.sites.find((x) => x.def.id === 'airport');
  s.tables.find((t) => t.def.id === 'row4').tip.set(9_000_000_000);
  s.shelves.find((x) => x.def.id === 'hold').pile.setCount(7);
  delete g.persist;
  g.persist(true);
  return g.save.stats.flights;
});
// Read the restored inventory before the next shift deposits another real suitcase.
await page.goto(new URL('?world=street', url).href);
await page.waitForFunction(() => window.__es && !document.querySelector('.boot-play')?.disabled);
const re = await page.evaluate(() => {
  const g = window.__es;
  const s = g.sites.find((x) => x.def.id === 'airport');
  return { owned: g.sites.filter((v) => v.owned).length, open: g.districtOpen('international'), wall: g.street.obstacles.some((o) => o.x0 === 531 && o.z1 === 6),
    active: g.activeSite.def.id, rows: s.tables.filter((t) => t.mesh).length, fare: Math.round(s.tables.find((t) => t.def.id === 'row4').tip.amount),
    hold: s.shelves.find((x) => x.def.id === 'hold').pile.count, flights: g.save.stats.flights, plane: !!s.plane };
});
check('the International Hub, the fares at the gate, the hold and the flight count survive a reload',
  re.owned === 21 && re.open && re.active === 'airport' && re.rows === 6 && re.fare === 9_000_000_000 && re.hold >= 7 && re.hold <= 9 && re.flights === flightsSaved && re.plane, JSON.stringify(re));

check('no console errors', errors.length === 0, errors.slice(0, 5).join(' | '));
console.log(`\n${count - failed}/${count} checks passed`);
await browser.close();
process.exit(failed ? 1 : 0);
