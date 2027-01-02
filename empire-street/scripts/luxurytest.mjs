// Checks for the Luxury District: the fourth district gate, the furniture store's supply
// chain and delivery vans, the hotel's rooms, and reputation tiers.
// Usage: node scripts/luxurytest.mjs [shotDir]   (dev or preview server must be running)
import { createRequire } from 'node:module';

const { chromium } = createRequire(import.meta.url)('playwright');
const [shotDir = ''] = process.argv.slice(2);
const url = process.env.ES_URL ?? 'http://localhost:5183/';
const browser = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const page = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 });
const errors = [];
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
page.on('pageerror', (e) => errors.push('pageerror: ' + e.message + '\n' + (e.stack ?? '').split('\n').slice(0, 4).join('\n')));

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
/** Buys a business and builds everything in it. */
const buildOut = (id) => page.evaluate((id) => {
  const g = window.__es;
  const s = g.sites.find((x) => x.def.id === id);
  if (!s.owned) s.unlock('@buy');
  for (let pass = 0; pass < 60 && s.pads.length > 0; pass++) for (const p of [...s.pads]) s.unlock(p.id);
  g.travel(id);
}, id);
const stand = (id, dz = -3.2, dx = 0) => page.evaluate(([id, dz, dx]) => {
  const g = window.__es;
  const s = g.sites.find((x) => x.def.id === id);
  const door = s.def.shell.door;
  g.player.x = s.x0 + (door[0] + door[1]) / 2 + dx; g.player.z = dz; g.stage.snapTo(g.player.x, dz);
}, [id, dz, dx]);
/** Puts the player on a spot given in the shop's own coordinates. */
const standAt = (id, x, z) => page.evaluate(([id, x, z]) => {
  const g = window.__es;
  const s = g.sites.find((v) => v.def.id === id);
  g.player.x = s.x0 + x; g.player.z = z; g.stage.snapTo(g.player.x, z);
}, [id, x, z]);
/** Fills every counter, shelf and machine tray so that nothing runs out during a check. */
const stockUp = (id) => page.evaluate((id) => {
  const s = window.__es.sites.find((x) => x.def.id === id);
  for (const v of s.services) for (const pile of v.stock.values()) pile.setCount(v.cap);
  for (const v of s.shelves) v.pile.setCount(v.def.cap);
}, id);

// ---- 1. the Luxury District is closed until $20B has been earned ---------------
await page.goto(new URL('?world=street', url).href);
await page.waitForFunction(() => window.__es);
await page.evaluate(() => { window.__es.persist = () => {}; localStorage.clear(); });
await start();
await watchToasts();
await page.evaluate(() => {
  const g = window.__es;
  g.eventTimer = 1e9;
  for (const k of ['carry', 'stock', 'serve', 'cash', 'beans', 'dough', 'bread', 'produce', 'soap', 'fuel', 'tee', 'parts', 'phone', 'ticket', 'pass', 'fruit']) g.save.flags['@' + k] = true;
  g.save.lifetime = 15_000_000_000;
  g.save.cash = 900_000_000_000;
  g.save.level = 18;
  g.save.settings.music = false; g.save.settings.sfx = false;
  g.save.weather = { kind: 'sunny', t: 90000 };
  g.timeScale = 3;
});
for (const id of ['coffee', 'pizza', 'bakery', 'supermarket', 'icecream', 'carwash', 'petrol', 'fashion', 'electronics', 'cinema']) await buildOut(id);
await page.evaluate(() => { const g = window.__es; const s = g.sites.find((x) => x.def.id === 'burger'); for (let pass = 0; pass < 60 && s.pads.length > 0; pass++) for (const p of [...s.pads]) s.unlock(p.id); });
await page.evaluate(() => { const g = window.__es; g.sites.find((x) => x.def.id === 'gym').unlock('@buy'); g.travel('gym'); });
await gameWait(1);
const closed = await page.evaluate(() => {
  const g = window.__es;
  const shop = g.sites.find((x) => x.def.id === 'furniture');
  return { open: g.districtOpen('luxury'), wall: g.street.obstacles.some((o) => o.x0 === 290 && o.z1 === 6), label: g.gateLabels()[3], buy: shop.buyAvailable(), owned: shop.owned };
});
check('the Luxury District is closed at first, behind a fourth gate', !closed.open && /20\.0?B/.test(closed.label) && !closed.buy && !closed.owned, JSON.stringify(closed));
const stopped = await walkEast(285, 5);
check('the pavement runs on past the closed gate on foot; only the shops there stay shut', stopped > 293, `x=${stopped.toFixed(1)}`);

// ---- 2. it opens at $20B --------------------------------------------------------
await page.evaluate(() => { window.__es.save.lifetime = 20_000_000_000; });
await gameWait(1);
const opened = await page.evaluate(() => {
  const g = window.__es;
  const shop = g.sites.find((x) => x.def.id === 'furniture');
  return { open: g.districtOpen('luxury'), wall: g.street.obstacles.some((o) => o.x0 === 351 && o.z1 === 6), buy: shop.buyAvailable() };
});
check('earning $20B opens the Luxury District', opened.open && await seenToast(/Luxury District is open/), JSON.stringify(opened));
check('the furniture store is not for sale until the gym has its juice window', !opened.buy);
const through = await walkEast(287, 5);
check('the player can now walk through the gate', through > 295, `x=${through.toFixed(1)}`);
await shot('l-gate');
await buildOut('gym');
await gameWait(1);

// ---- 3. furniture store: timber to planks to chairs -------------------------------
const forSale = await page.evaluate(() => {
  const g = window.__es;
  return { furniture: g.sites.find((x) => x.def.id === 'furniture').buyAvailable(), hotel: g.sites.find((x) => x.def.id === 'hotel').buyAvailable() };
});
check('the furniture store is for sale next, and the hotel only after it', forSale.furniture && !forSale.hotel, JSON.stringify(forSale));
await page.evaluate(() => { const g = window.__es; g.sites.find((x) => x.def.id === 'furniture').unlock('@buy'); g.travel('furniture'); });
await stand('furniture', -1.4, 3);
await gameWait(1);
const fresh = await page.evaluate(() => {
  const s = window.__es.sites.find((x) => x.def.id === 'furniture');
  return { owned: s.owned, open: s.def.stations.filter((d) => s.stationOpen(d)).map((d) => d.id), items: s.def.products.map((p) => p.item) };
});
check('a new furniture store has a timber stack, a sawmill, a chair workshop, one display and one sales desk',
  fresh.owned && fresh.open.join() === 'timberStack,sawmill,chairShop,chairFloor1,till1', JSON.stringify(fresh.open));
// One log through the saw, with nothing else in the building.
await page.evaluate(() => {
  const s = window.__es.sites.find((x) => x.def.id === 'furniture');
  for (const p of s.producers) { p.out.setCount(0); p.inp?.setCount(0); p.buffer = 0; p.timer = 0; }
  s.producers.find((p) => p.def.id === 'timberStack').out.setCount(8);
  s.producers.find((p) => p.def.id === 'sawmill').inp.setCount(1);
});
await gameWait(7);
const sawn = await page.evaluate(() => {
  const s = window.__es.sites.find((x) => x.def.id === 'furniture');
  const saw = s.producers.find((p) => p.def.id === 'sawmill');
  const chair = s.producers.find((p) => p.def.id === 'chairShop');
  return { planks: saw.out.count, logs: saw.inp.count, chairs: chair.out.count, kind: saw.out.kind };
});
check('one log goes through the sawmill and comes out as three planks', sawn.planks === 3 && sawn.logs === 0 && sawn.kind === 'plank' && sawn.chairs === 0, JSON.stringify(sawn));
await page.evaluate(() => {
  const s = window.__es.sites.find((x) => x.def.id === 'furniture');
  s.producers.find((p) => p.def.id === 'chairShop').inp.setCount(2);
});
await gameWait(12);
const built = await page.evaluate(() => {
  const s = window.__es.sites.find((x) => x.def.id === 'furniture');
  const chair = s.producers.find((p) => p.def.id === 'chairShop');
  return { chairs: chair.out.count, planks: chair.inp.count, kind: chair.out.kind };
});
check('the chair workshop turns each plank into a chair', built.chairs === 2 && built.planks === 0 && built.kind === 'chair', JSON.stringify(built));

// ---- 4. furniture store: showroom and delivery vans --------------------------------
await buildOut('furniture');
await gameWait(1);
const full = await page.evaluate(() => {
  const g = window.__es;
  const s = g.sites.find((x) => x.def.id === 'furniture');
  const dock = s.services.find((v) => v.def.id === 'dock');
  const lines = new Set();
  for (let i = 0; i < 200; i++) for (const l of s.makeOrder(dock).order) lines.add(l.product);
  return {
    displays: s.shelves.filter((v) => s.stationOpen(v.def)).length, staff: s.staff.length, manager: s.hasManager,
    lines: [...lines].sort(), est: Math.round(s.estimateProfit() * 60),
    hauled: ['timber', 'plank', 'chair', 'table', 'sofa'].every((p) => s.staff.some((e) => (e.def.routes ?? []).some((r) => r.product === p))),
  };
});
check('fully fitted it has six displays, three workshops and seven staff who carry every step of the chain',
  full.displays === 6 && full.staff === 7 && full.manager && full.hauled, JSON.stringify(full));
check('vehicles at the dock order sofas, tables and chairs', full.lines.join() === 'chair,sofa,table', JSON.stringify(full.lines));
check('a fully staffed furniture store is estimated to earn tens of millions a minute', full.est > 30_000_000, `$${full.est}/min`);
await stand('furniture');
await stockUp('furniture');
await page.evaluate(() => { window.__es.sites.find((x) => x.def.id === 'furniture').save.rating = 5; });
await page.waitForFunction(() => {
  const s = window.__es.sites.find((x) => x.def.id === 'furniture');
  return s.cars.some((c) => c.service.def.id === 'dock' && c.atSlot);
}, null, { timeout: 240_000, polling: 100 });
const van = await page.evaluate(() => {
  const s = window.__es.sites.find((x) => x.def.id === 'furniture');
  const c = s.cars.find((x) => x.service.def.id === 'dock');
  c.mesh.geometry.computeBoundingBox();
  const box = c.mesh.geometry.boundingBox;
  return { pickup: !!c.loader, rider: c.rider, length: box.max.z - box.min.z, height: box.max.y, order: c.order.map((o) => o.product + 'x' + o.need) };
});
check('a pickup or delivery van pulls up at the dock', van.rider === null && van.length > 4 && van.height > (van.pickup ? 1.6 : 1.8), JSON.stringify(van));
await shot('l-furniture');
const before = await page.evaluate(() => {
  const g = window.__es;
  const s = g.sites.find((x) => x.def.id === 'furniture');
  return { deliveries: g.save.stats.deliveries, served: s.save.stats.served, rep: g.save.reputation.luxury ?? 0 };
});
await stockUp('furniture');
await page.waitForFunction((n) => {
  const g = window.__es;
  const s = g.sites.find((x) => x.def.id === 'furniture');
  return g.save.stats.deliveries > n && s.services.filter((v) => v.def.lane).reduce((a, v) => a + v.sales, 0) >= 2;
}, before.deliveries, { timeout: 300_000, polling: 250 });
const sold = await page.evaluate(() => {
  const g = window.__es;
  const s = g.sites.find((x) => x.def.id === 'furniture');
  return { deliveries: g.save.stats.deliveries, served: s.save.stats.served, revenue: s.save.stats.revenue, rep: g.save.reputation.luxury ?? 0 };
});
check('the dispatcher fills dock orders and shoppers pay for furniture at the sales desks', sold.deliveries > before.deliveries && sold.revenue > 5_000_000, JSON.stringify(sold));
check('every customer served adds to the district\'s reputation', sold.rep - before.rep >= sold.served - before.served && sold.rep > before.rep, JSON.stringify({ before: before.rep, after: sold.rep }));

// ---- 5. hotel: nobody arrives unless a clean room is waiting -----------------------
const hotelSale = await page.evaluate(() => window.__es.sites.find((x) => x.def.id === 'hotel').buyAvailable());
check('the hotel is for sale once the furniture store shows a sofa', hotelSale);
await page.evaluate(() => { const g = window.__es; g.sites.find((x) => x.def.id === 'hotel').unlock('@buy'); g.travel('hotel'); });
await stand('hotel', -1.6);
await gameWait(1);
const hotelFresh = await page.evaluate(() => {
  const g = window.__es;
  const s = g.sites.find((x) => x.def.id === 'hotel');
  const desk = s.services.find((v) => v.def.id === 'reception');
  const lines = new Set();
  let keys = 0;
  for (let i = 0; i < 200; i++) { const o = s.makeOrder(desk).order; for (const l of o) lines.add(l.product); if (o.some((l) => l.product === 'room')) keys++; }
  return { open: s.def.stations.filter((d) => s.stationOpen(d)).map((d) => d.id), lines: [...lines], keys, ready: s.seatsReady(), laundry: s.tables[0].trash.kind, est: s.estimateProfit() };
});
check('a new hotel has a key card desk, reception and one room', hotelFresh.open.join() === 'keys,reception,room1' && hotelFresh.ready === 1 && hotelFresh.laundry === 'towel', JSON.stringify(hotelFresh));
check('every guest checks in for a room key', hotelFresh.keys === 200 && hotelFresh.lines.join() === 'room', JSON.stringify(hotelFresh.lines));
await stockUp('hotel');
// Nobody is hired yet, so the player works the reception desk.
await standAt('hotel', 5.5, -7.45);
await page.evaluate(() => { window.__es.sites.find((x) => x.def.id === 'hotel').save.rating = 5; });
await page.waitForFunction(() => {
  const s = window.__es.sites.find((x) => x.def.id === 'hotel');
  return s.customers.some((c) => c.state === 'eat' && c.lying);
}, null, { timeout: 240_000, polling: 100 });
const asleep = await page.evaluate(() => {
  const s = window.__es.sites.find((x) => x.def.id === 'hotel');
  const c = s.customers.find((x) => x.state === 'eat');
  const others = s.customers.filter((x) => x !== c && x.state !== 'leave').length;
  return { covered: s.tables[0].suite.getObjectByName('duvet-occupied').visible, lying: c.lying, y: c.y, holding: c.stack.count, left: c.eatT, onBed: Math.abs(c.x - s.tables[0].x) < 0.01, ready: s.seatsReady(), others };
});
check('a guest lies down on the bed and sleeps', asleep.covered && asleep.lying && asleep.y > 0.5 && asleep.holding === 0 && asleep.left > 5 && asleep.onBed, JSON.stringify(asleep));
check('while the only room is taken, nobody else is sent to reception', asleep.ready === 0 && asleep.others === 0, JSON.stringify({ ready: asleep.ready, others: asleep.others }));
await shot('l-asleep');
await page.waitForFunction(() => window.__es.save.stats.guests >= 1, null, { timeout: 240_000, polling: 100 });
await stockUp('hotel');
await gameWait(12);
const dirty = await page.evaluate(() => {
  const g = window.__es;
  const s = g.sites.find((x) => x.def.id === 'hotel');
  return { used: s.tables[0].suite.getObjectByName('duvet-used').visible, guests: g.save.stats.guests, laundry: s.tables[0].trash.count, tip: s.tables[0].tip.amount, ready: s.seatsReady(), coming: s.customers.filter((c) => c.state !== 'leave').length, sales: s.services[0].sales };
});
check('the guest leaves laundry on the floor and a tip on the bedside table', dirty.used && dirty.guests === 1 && dirty.laundry === 1 && dirty.tip > 0, JSON.stringify(dirty));
check('a room that has not been cleaned takes no guests', dirty.ready === 0 && dirty.coming === 0 && dirty.sales === 1, JSON.stringify(dirty));
await page.evaluate(() => { const s = window.__es.sites.find((x) => x.def.id === 'hotel'); s.cleanTable(s.tables[0], true); });
await page.waitForFunction(() => window.__es.sites.find((x) => x.def.id === 'hotel').services[0].sales >= 2, null, { timeout: 240_000, polling: 100 });
check('once it is cleaned the next guest checks in', true);

// ---- 6. hotel: eight rooms and housekeeping --------------------------------------
await buildOut('hotel');
await stand('hotel', -1.6);
await gameWait(1);
const rooms = await page.evaluate(() => {
  const g = window.__es;
  const s = g.sites.find((x) => x.def.id === 'hotel');
  const est8 = s.estimateProfit() * 60;
  const turn8 = s.seatTurnover();
  for (const id of ['room5', 'room6', 'room7', 'room8']) s.save.unlocked[id] = false;
  const est4 = s.estimateProfit() * 60;
  const turn4 = s.seatTurnover();
  for (const id of ['room5', 'room6', 'room7', 'room8']) s.save.unlocked[id] = true;
  return { rooms: s.tables.filter((t) => s.stationOpen(t.def)).length, cleaners: s.staff.filter((e) => e.def.role === 'cleaner').length, manager: s.hasManager, est8: Math.round(est8), est4: Math.round(est4), turn8, turn4 };
});
check('fully fitted the hotel has eight rooms and two housekeepers', rooms.rooms === 8 && rooms.cleaners === 2 && rooms.manager, JSON.stringify(rooms));
check('what the hotel is estimated to earn depends on how many rooms it has', rooms.est8 > 50_000_000 && Math.abs(rooms.turn4 * 2 - rooms.turn8) < 1e-9 && rooms.est4 < rooms.est8 * 0.6, JSON.stringify(rooms));
await stockUp('hotel');
let most = 0;
for (let i = 0; i < 24; i++) {
  await gameWait(4);
  await stockUp('hotel');
  const now = await page.evaluate(() => {
    const s = window.__es.sites.find((x) => x.def.id === 'hotel');
    return { promised: s.seatsPromised(), ready: s.seatsReady(), asleep: s.customers.filter((c) => c.lying).length };
  });
  most = Math.max(most, now.asleep);
  if (now.promised > now.ready + 1) { check('guests on the way never outnumber the clean rooms', false, JSON.stringify(now)); break; }
}
const busy = await page.evaluate(() => {
  const g = window.__es;
  const s = g.sites.find((x) => x.def.id === 'hotel');
  return { guests: g.save.stats.guests, cleaned: g.save.stats.cleaned, angry: s.save.stats.angry, bar: s.save.stats.served };
});
check('several guests sleep at once and housekeeping turns the rooms around', most >= 3 && busy.guests >= 6 && busy.cleaned >= 3, JSON.stringify({ most, ...busy }));
await shot('l-hotel');

// ---- 7. reputation tiers -------------------------------------------------------
const rep = await page.evaluate(() => {
  const g = window.__es;
  const s = g.sites.find((x) => x.def.id === 'hotel');
  const burger = g.sites.find((x) => x.def.id === 'burger');
  window.__toasts.length = 0;
  g.save.reputation.luxury = 149;
  s.applyUpgrades();
  const before = { state: g.reputationState('luxury'), price: s.priceMult, fee: s.priceOf('room', s.services[0].def), other: burger.priceMult };
  g.addReputation('luxury', 1);
  const after = { state: g.reputationState('luxury'), price: s.priceMult, fee: s.priceOf('room', s.services[0].def), other: burger.priceMult };
  // An angry customer costs points but never a tier.
  g.addReputation('luxury', -2);
  const floor = g.save.reputation.luxury;
  g.save.reputation.luxury = 160;
  g.addReputation('luxury', -2);
  const lost = g.save.reputation.luxury;
  return { before, after, floor, lost };
});
check('a district starts as Local and becomes Well Known at 150 points', rep.before.state.name === 'Local' && rep.before.state.next.points === 150 && rep.after.state.name === 'Well Known' && rep.after.state.tier === 1 && await seenToast(/Luxury District is now Well Known/), JSON.stringify(rep.after.state));
check('the new tier raises prices by 3% across that district and nowhere else', Math.abs(rep.after.price / rep.before.price - 1.03) < 1e-9 && Math.abs(rep.after.fee / rep.before.fee - 1.03) < 1e-9 && rep.after.other === rep.before.other && rep.after.state.vip === 1.25, JSON.stringify({ before: rep.before.price, after: rep.after.price }));
check('an angry customer costs reputation but never a tier', rep.floor === 150 && rep.lost === 158, JSON.stringify({ floor: rep.floor, lost: rep.lost }));
const passive = await page.evaluate(() => {
  const g = window.__es;
  g.travel('burger');
  g.save.reputation.luxury = 200;
  g.save.reputation.neighborhood = 0;
  const away = g.sites.filter(s => s.owned && s.hasManager && !s.live && !s.def.district).length;
  g.newDay();
  const managed = g.save.reputation.luxury;
  const here = g.save.reputation.neighborhood;
  const cash = g.save.cash;
  g.hireRegional('luxury');
  const spent = cash - g.save.cash;
  g.save.reputation.luxury = 200;
  g.newDay();
  return { managed, here, away, spent, regional: g.save.reputation.luxury, active: g.activeSite.def.id };
});
check('managed businesses earn reputation each day while the player is elsewhere, more with a regional manager',
  passive.managed === 216 && passive.regional === 224 && passive.spent === 9_000_000_000 && passive.away >= 2 && passive.here === 8 * passive.away, JSON.stringify(passive));
await page.click('[data-open="map"]');
await page.waitForTimeout(450);
const map = await page.evaluate(() => {
  const d = [...document.querySelectorAll('.district')].find((e) => /Luxury/.test(e.querySelector('b').textContent));
  const rows = [...document.querySelectorAll('[data-act="regional"]')].map((b) => ({ id: b.dataset.id, text: b.textContent.trim() }));
  return {
    reps: document.querySelectorAll('.rep').length, tier: d.querySelector('.rep-tier')?.textContent.trim(), line: d.querySelector('.rep-line')?.textContent.replace(/\s+/g, ' ').trim(),
    here: [...d.querySelectorAll('.row-title')].map((e) => e.textContent.trim().replace(/\s+\d\.\d$/, '')), all: [...document.querySelectorAll('.district .row .row-title')].filter((e) => !/Beach entrance|Picnic for two/.test(e.textContent)).length,
    locked: d.classList.contains('locked'), soon: d.querySelector('.chips') !== null, rows,
  };
});
check('the map shows each district\'s reputation tier, its bonus and the way to the next one', map.reps === 5 && map.tier === 'Well Known' && /\+3% prices/.test(map.line) && /to Popular/.test(map.line), JSON.stringify({ reps: map.reps, line: map.line }));
check('the map lists the furniture store and the hotel, and nothing in the Luxury District is "coming soon"', map.all === 21 && !map.locked && !map.soon && map.here.join() === 'Oak & Ember,The Gilded Key', JSON.stringify({ all: map.all, here: map.here, soon: map.soon }));
check('there are five regional managers while the Industrial Zone is closed, the Luxury one hired', map.rows.length === 5 && /Hired/.test(map.rows.find((r) => r.id === 'luxury').text), JSON.stringify(map.rows));
await page.evaluate(() => { const b = document.querySelector('.sheet-body'); const d = [...b.querySelectorAll('.district')].find((e) => /Luxury/.test(e.querySelector('b').textContent)); b.scrollTop = d.offsetTop - 60; });
await shot('l-map');
await page.click('.sheet-close');

// ---- 8. contracts, achievements and persistence --------------------------------
const deals = await page.evaluate(() => {
  const g = window.__es;
  const shop = g.sites.find((x) => x.def.id === 'furniture');
  const hotel = g.sites.find((x) => x.def.id === 'hotel');
  const before = { price: shop.priceMult, traffic: shop.trafficMult, cost: hotel.costMult, hotel: hotel.priceMult };
  for (const id of ['smarthome', 'fabrics', 'breakfast', 'suites']) g.signContract(id);
  return { before, after: { price: shop.priceMult, traffic: shop.trafficMult, cost: hotel.costMult, hotel: hotel.priceMult }, signed: ['smarthome', 'fabrics', 'breakfast', 'suites'].every((id) => g.save.contracts[id]) };
});
check('four new supply contracts reach the furniture store and the hotel',
  deals.signed && deals.after.price > deals.before.price && deals.after.traffic > deals.before.traffic && deals.after.cost < deals.before.cost && deals.after.hotel > deals.before.hotel, JSON.stringify(deals));
await page.evaluate(() => { const g = window.__es; g.save.stats.guests = 200; g.addReputation('luxury', 2000); });
await page.waitForFunction(() => { const a = window.__es.save.achievements; return a.own14 && a.guests200 && a.famous; }, null, { timeout: 120_000, polling: 250 }).catch(() => {});
const ach = await page.evaluate(() => { const a = window.__es.save.achievements; return { own14: !!a.own14, guests200: !!a.guests200, famous: !!a.famous, legend: !!a.legend }; });
check('owning fourteen businesses, 200 hotel guests and a Famous district are achievements', ach.own14 && ach.guests200 && ach.famous && !ach.legend, JSON.stringify(ach));

// A game saved before districts had a reputation is given a point for every customer already served there.
const served = await page.evaluate(() => {
  const g = window.__es;
  g.travel('hotel');
  const downtown = g.sites.filter((s) => s.def.district === 'downtown');
  downtown[0].save.stats.served = 420;
  const sum = downtown.reduce((n, s) => n + s.save.stats.served, 0);
  delete g.save.reputation.downtown;
  delete g.persist; g.persist();
  return { sum, luxury: g.save.reputation.luxury };
});
await start();
const re = await page.evaluate(() => {
  const g = window.__es;
  const hotel = g.sites.find((x) => x.def.id === 'hotel');
  return { owned: g.sites.filter((s) => s.owned).length, open: g.districtOpen('luxury'), x: Math.round(g.player.x), guests: g.save.stats.guests, regional: g.save.regional.luxury,
    wall: g.street.obstacles.some((o) => o.x0 === 351 && o.z1 === 6), active: g.activeSite.def.id, luxury: g.save.reputation.luxury, tier: g.reputationState('luxury').name,
    downtown: g.save.reputation.downtown, downtownTier: g.reputationState('downtown').name, price: hotel.priceMult, rooms: hotel.tables.filter((t) => hotel.stationOpen(t.def)).length };
});
check('the Luxury District, its rooms and its reputation survive a reload', re.owned === 14 && re.open && re.x > 320 && re.guests >= 200 && re.regional && re.active === 'hotel' && re.rooms === 8 && Math.abs(re.luxury - served.luxury) < 1e-6 && re.tier === 'Famous', JSON.stringify(re));
check('an older game starts each district with a point for every customer it has served there', re.downtown === served.sum && re.downtown >= 420 && re.downtownTier === 'Well Known', JSON.stringify({ want: served.sum, got: re.downtown, tier: re.downtownTier }));

check('no console errors', errors.length === 0, errors.slice(0, 5).join(' | '));
console.log(`\n${count - failed}/${count} checks passed`);
await browser.close();
process.exit(failed ? 1 : 0);
