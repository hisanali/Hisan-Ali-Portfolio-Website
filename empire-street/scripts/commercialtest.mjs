// Checks for Commercial Street: the district gate, the supermarket's checkout lanes, the
// ice cream shop, the car wash, weather, supply contracts, weekly challenges and power cuts.
// Usage: node scripts/commercialtest.mjs [shotDir]   (dev or preview server must be running)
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
  await page.waitForFunction(([s, n]) => window.__es.save.stats.playTime - s >= n, [start, seconds], { timeout: 240_000, polling: 250 });
};
const start = async (query = '') => {
  await page.goto(new URL(query || '?world=street', url).href);
  await page.waitForFunction(() => window.__es && !document.querySelector('.boot-play')?.disabled);
  await page.click('.boot-play');
  await page.waitForTimeout(400);
};
const toasts = [];
const watchToasts = () => page.evaluate(() => {
  window.__toasts = [];
  new MutationObserver((list) => {
    for (const m of list) for (const n of m.addedNodes) if (n.nodeType === 1 && /toast/.test(n.className)) window.__toasts.push(n.textContent);
  }).observe(document.body, { childList: true, subtree: true });
});
// A note may wait its turn behind others.
const seenToast = (re) => page.waitForFunction((src) => window.__toasts.some((t) => new RegExp(src, 'i').test(t)), re.source, { timeout: 30_000, polling: 200 }).then(() => true, () => false);

// ---- 1. the district is closed on a new game --------------------------------
await page.goto(new URL('?world=street', url).href);
await page.waitForFunction(() => window.__es);
await page.evaluate(() => { window.__es.persist = () => {}; localStorage.clear(); });
await start();
await watchToasts();
await page.evaluate(() => {
  const g = window.__es;
  g.eventTimer = 1e9;
  for (const k of ['@carry', '@stock', '@serve', '@cash', '@beans', '@dough', '@bread', '@produce', '@soap']) g.save.flags[k] = true;
  // Own and finish the first street, so only the district itself is in the way.
  for (const site of g.sites) {
    if (site.def.district) continue;
    if (!site.owned) site.unlock('@buy');
    for (let pass = 0; pass < 60 && site.pads.length > 0; pass++) for (const p of [...site.pads]) site.unlock(p.id);
  }
  g.save.lifetime = 1000;
  g.save.weather = { kind: 'rain', t: 500 };
});
const walkEast = async (from, seconds) => {
  await page.evaluate((x) => { const g = window.__es; g.player.x = x; g.player.z = 0.66; g.stage.snapTo(x, 0.66); }, from);
  await page.evaluate(() => { const g = window.__es; g.bot = () => { const c = Math.cos(g.stage.yaw), s = Math.sin(g.stage.yaw); g.input.x = c; g.input.y = -s; }; });
  await gameWait(seconds * 1.6);   // a walk is a walk, since 0.73
  const x = await page.evaluate(() => { const g = window.__es; g.bot = null; g.input.x = 0; g.input.y = 0; return g.player.x; });
  return x;
};
const closed = await page.evaluate(() => {
  const g = window.__es;
  const sm = g.sites.find((s) => s.def.id === 'supermarket');
  const before = g.player.x;
  g.travel('supermarket');
  return { open: g.districtOpen('commercial'), pads: sm.pads.length, buy: sm.buyAvailable(), moved: g.player.x !== before, weather: g.weather };
});
check('Commercial Street is closed on a new game', !closed.open && closed.pads === 0 && !closed.buy, JSON.stringify(closed));
check('travelling to a closed district does nothing', !closed.moved);
check('there is no weather before the district opens', closed.weather === 'sunny');
const stopped = await walkEast(74, 4);
check('the pavement runs on past the closed gate on foot; only the shops there stay shut', stopped > 80, `x ${stopped.toFixed(2)}`);
await shot('c-gate-closed');
await page.click('[data-open="map"]');
await page.waitForTimeout(450);
const lockedMap = await page.evaluate(() => {
  const d = [...document.querySelectorAll('.district')].find((e) => /Commercial Street/.test(e.textContent));
  return { locked: d.classList.contains('locked'), text: d.textContent.replace(/\s+/g, ' '), go: [...d.querySelectorAll('[data-act="travel"]')].map((b) => b.disabled) };
});
check('the map shows the district and its shops as locked', lockedMap.locked && /Fresh Basket/.test(lockedMap.text) && /opens with Commercial Street/.test(lockedMap.text) && lockedMap.go.length === 3 && lockedMap.go.every(Boolean), JSON.stringify(lockedMap.go));
await shot('c-map-locked');
await page.click('.sheet-close');
await page.waitForTimeout(300);

// ---- 2. it opens once enough has been earned -------------------------------
await page.evaluate(() => { window.__es.save.lifetime = 250_000; });
await page.waitForTimeout(600);
const opened = await page.evaluate(() => {
  const g = window.__es;
  const sm = g.sites.find((s) => s.def.id === 'supermarket');
  const ice = g.sites.find((s) => s.def.id === 'icecream');
  return { open: g.districtOpen('commercial'), buy: sm.buyAvailable(), pads: sm.pads.map((p) => p.id), icePads: ice.pads.length, weather: g.weather };
});
check('earning enough opens the district and puts the supermarket up for sale', opened.open && opened.buy && opened.pads.join() === '@buy' && opened.icePads === 0, JSON.stringify(opened));
check('the opening is announced', await seenToast(/Commercial Street is open/));
const through = await walkEast(76, 5);
check('the player can now walk through the gate', through > 80, `x ${through.toFixed(2)}`);
await page.evaluate(() => { const g = window.__es; g.player.x = 80; g.stage.snapTo(80, 1.7); });
await page.waitForTimeout(500);
await shot('c-gate-open');

// ---- 3. supermarket: one staffed lane -------------------------------------
await page.evaluate(() => {
  const g = window.__es;
  const sm = g.sites.find((s) => s.def.id === 'supermarket');
  sm.unlock('@buy');
  for (const id of ['cashier1', 'stocker1', 'till2']) sm.unlock(id);
  g.travel('supermarket');
  g.timeScale = 6;
  window.__lane2 = 0;
  window.__laneWatch = setInterval(() => { window.__lane2 = Math.max(window.__lane2, sm.services[1].queue.length); }, 100);
});
await gameWait(100);
const oneLane = await page.evaluate(() => {
  clearInterval(window.__laneWatch);
  const sm = window.__es.sites.find((s) => s.def.id === 'supermarket');
  return { served: sm.save.stats.served, lane2: window.__lane2, cash: sm.services.map((s) => s.sales), staffed: sm.services.map((s) => sm.staffed(s)), angry: sm.save.stats.angry };
});
check('shoppers fill baskets and pay at the staffed checkout', oneLane.served >= 4 && oneLane.cash[0] > 0, JSON.stringify(oneLane));
check('nobody queues at a checkout with no cashier', oneLane.lane2 === 0 && oneLane.cash[1] === 0 && oneLane.staffed.join() === 'true,false,false', JSON.stringify(oneLane));

// ---- 4. supermarket: fully built -------------------------------------------
await page.evaluate(() => {
  const sm = window.__es.sites.find((s) => s.def.id === 'supermarket');
  for (let pass = 0; pass < 60 && sm.pads.length > 0; pass++) for (const p of [...sm.pads]) sm.unlock(p.id);
  window.__before = { served: sm.save.stats.served, revenue: sm.save.stats.revenue };
  for (const s of sm.services) s.sales = 0;
});
const facings = await page.evaluate(() => {
  const market = window.__es.sites.find(s => s.def.id === 'supermarket');
  market.animateProps(0.06); // Include the purchase animation in the stock-to-world transform.
  return market.shelves.every(s => {
    const display = s.mesh?.getObjectByName('shelf-stock-' + s.def.product);
    if (!display?.isInstancedMesh) return false;
    const old = s.pile.count;
    display.updateWorldMatrix(true, false);
    try {
      for (let n = 0; n <= s.def.cap; n++) {
        s.pile.setCount(n);
        if (display.count !== n || display.visible !== (n > 0)) return false;
        if (n === 0) continue;
        const matrix = display.matrix.clone();
        display.getMatrixAt(n - 1, matrix);
        const facing = display.position.clone().setFromMatrixPosition(matrix).applyMatrix4(display.matrixWorld);
        if (s.pile.topPos(facing.clone()).distanceTo(facing) > 0.005) return false;
      }
      return true;
    } finally {
      s.pile.setCount(old);
    }
  });
});
check('each grocery shelf shows its real inventory and pickups start at the displayed product', facings);
await gameWait(120);
await shot('c-supermarket');
const full = await page.evaluate(() => {
  const g = window.__es;
  const sm = g.sites.find((s) => s.def.id === 'supermarket');
  const served = sm.save.stats.served - window.__before.served;
  const revenue = sm.save.stats.revenue - window.__before.revenue;
  return { pads: sm.pads.length, manager: sm.hasManager, served, perSale: Math.round(revenue / Math.max(1, served)), tills: sm.services.map((s) => s.sales),
    est: Math.round(sm.estimateProfit() * 60), shelves: sm.shelves.map((s) => s.pile.count), angry: sm.save.stats.angry, rating: +sm.save.rating.toFixed(2) };
});
check('the supermarket can be fully built', full.pads === 0 && full.manager, JSON.stringify(full));
check('all three checkout lanes ring up sales', full.tills.every((c) => c >= 3), JSON.stringify(full.tills));
check('baskets hold goods from several aisles', full.served >= 12 && full.perSale > 1600, `${full.served} sales, $${full.perSale} each`);
check('the supermarket has a positive automation estimate', full.est > 20_000, `$${full.est}/min`);
check('shoppers are not left waiting until they give up', full.angry <= 1 && full.rating >= 4, JSON.stringify({ angry: full.angry, rating: full.rating }));
const laneChoice = await page.evaluate(() => {
  // A shopper done browsing joins the shortest staffed lane, wherever they were heading.
  const sm = window.__es.sites.find((s) => s.def.id === 'supermarket');
  const c = sm.customers.find((x) => x.state === 'walk' || x.state === 'browse');
  if (!c) return null;
  const fake = {};
  const lens = sm.services.map((s) => s.queue.length);
  sm.services[0].queue.push(fake, fake, fake, fake);
  sm.services[1].queue.push(fake, fake, fake, fake);
  c.service = sm.services[0];
  sm.joinQueue(c);
  const picked = sm.services.indexOf(c.service);
  sm.services[0].queue = sm.services[0].queue.filter((x) => x !== fake);
  sm.services[1].queue = sm.services[1].queue.filter((x) => x !== fake);
  return { picked, lens };
});
check('a shopper joins the shortest lane', !!laneChoice && (laneChoice.picked === 2 || laneChoice.lens[2] >= Math.min(laneChoice.lens[0], laneChoice.lens[1]) + 4), JSON.stringify(laneChoice));

// ---- 5. ice cream shop: menu follows the machines ---------------------------
await page.evaluate(() => {
  const g = window.__es;
  const ice = g.sites.find((s) => s.def.id === 'icecream');
  g.setWeather('sunny', 5000);
  ice.unlock('@buy');
  for (const id of ['softserve1', 'cashier', 'scooper']) ice.unlock(id);
  g.travel('icecream');
});
const menu = await page.evaluate(() => {
  const ice = window.__es.sites.find((s) => s.def.id === 'icecream');
  const seen = new Set();
  for (let i = 0; i < 300; i++) for (const o of ice.makeOrder(ice.services[0]).order) seen.add(o.product);
  return [...seen];
});
check('nobody orders a milkshake before the shake station is built', menu.join() === 'icecream', menu.join());
await page.evaluate(() => {
  const ice = window.__es.sites.find((s) => s.def.id === 'icecream');
  for (let pass = 0; pass < 60 && ice.pads.length > 0; pass++) for (const p of [...ice.pads]) ice.unlock(p.id);
});
await gameWait(110);
await shot('c-icecream');
const ice = await page.evaluate(() => {
  const g = window.__es;
  const s = g.sites.find((x) => x.def.id === 'icecream');
  const seen = new Set();
  for (let i = 0; i < 300; i++) for (const o of s.makeOrder(s.services[0]).order) seen.add(o.product);
  const blender = s.producers.find((p) => p.def.id === 'blender');
  return { pads: s.pads.length, manager: s.hasManager, served: s.save.stats.served, revenue: Math.round(s.save.stats.revenue), est: Math.round(s.estimateProfit() * 60),
    menu: [...seen].sort().join(), milk: blender.inp.count + blender.buffer + blender.out.count, hatch: s.services[1].sales, angry: s.save.stats.angry };
});
check('the ice cream shop can be fully built and serves customers', ice.pads === 0 && ice.manager && ice.served >= 8 && ice.revenue > 0, JSON.stringify(ice));
check('shakes are made from milk carried to the blenders', ice.menu === 'icecream,shake' && ice.milk > 0, JSON.stringify({ menu: ice.menu, milk: ice.milk }));
check('the walk-up window sells to people on the pavement', ice.hatch > 0, `${ice.hatch} sales`);
check('the ice cream shop has a positive automation estimate', ice.est > 20_000, `$${ice.est}/min`);

// ---- 6. car wash: cars through the bays ------------------------------------------
const forSale = await page.evaluate(() => {
  const w = window.__es.sites.find((s) => s.def.id === 'carwash');
  return { buy: w.buyAvailable(), pads: w.pads.map((p) => p.id) };
});
check('the car wash goes up for sale once the ice cream window is open', forSale.buy && forSale.pads.join() === '@buy', JSON.stringify(forSale));
await page.evaluate(() => {
  const g = window.__es;
  const w = g.sites.find((s) => s.def.id === 'carwash');
  g.setWeather('sunny', 5000);
  w.unlock('@buy');
  for (let pass = 0; pass < 60 && w.pads.length > 0; pass++) for (const p of [...w.pads]) w.unlock(p.id);
  g.travel('carwash');
  // Guests can join during a wash or reconnect to a host that omits wash phases.
  const [first, second] = w.services;
  const drawGuest = () => w.drawEquipment(g.time, 0, true);
  w.applyWashScene([{ wash: { bay: first.def.id, phase: 'soap' } }, { wash: { bay: second.def.id, phase: 'rinse' } }]);
  drawGuest();
  const inUse = first.wash.foam.visible && !first.wash.water.visible && second.wash.water.visible && !second.wash.ready.visible;
  w.applyWashScene([{}]);
  drawGuest();
  window.__washSync = inUse && w.services.every(s => s.wash.ready.visible && !s.wash.foam.visible && !s.wash.water.visible);
  window.__washed = g.save.stats.washes;
  window.__lane = { min: 0, east: 0 };
  // Watch where the cars go: in over the forecourt, out by the lane behind the building.
  const seen = setInterval(() => {
    for (const c of w.cars) { window.__lane.min = Math.min(window.__lane.min, c.z); if (c.z < -12) window.__lane.east = Math.max(window.__lane.east, c.x - w.x0); }
  }, 100);
  window.__stopLane = () => clearInterval(seen);
});
await gameWait(170);
await page.evaluate(() => { const g = window.__es; g.player.x = 134; g.player.z = -5; g.stage.snapTo(134, -5); });
await page.waitForTimeout(600);
await shot('c-carwash');
const wash = await page.evaluate(() => {
  const g = window.__es;
  const w = g.sites.find((s) => s.def.id === 'carwash');
  window.__stopLane();
  return { roomEquipment: window.__washSync, pads: w.pads.length, manager: w.hasManager, served: w.save.stats.served, washes: g.save.stats.washes - window.__washed, bays: w.services.map((s) => s.sales),
    est: Math.round(w.estimateProfit() * 60), angry: w.save.stats.angry, rating: +w.save.rating.toFixed(2), lane: window.__lane, depth: w.def.shell.d,
    active: g.activeSite.def.id, wide: w.left < w.x0 - 8 };
});
check('the car wash can be fully built and washes cars', wash.pads === 0 && wash.manager && wash.served >= 8 && wash.washes === wash.served, JSON.stringify(wash));
check('guests see each bay run its own wash and stop on a cleared scene', wash.roomEquipment);
check('both wash bays take cars', wash.bays.length === 2 && wash.bays.every((n) => n >= 3), JSON.stringify(wash.bays));
check('washed cars leave by the lane behind the building', wash.lane.min < -wash.depth - 1 && wash.lane.east > 8, JSON.stringify(wash.lane));
check('the forecourt counts as part of the car wash', wash.wide && wash.active === 'carwash', wash.active);
check('the car wash has a positive automation estimate', wash.est > 50_000, `$${wash.est}/min`);
check('drivers are not left waiting until they give up', wash.angry <= 1 && wash.rating >= 4, JSON.stringify({ angry: wash.angry, rating: wash.rating }));

// ---- 7. weather ---------------------------------------------------------------
const rates = await page.evaluate(() => {
  const g = window.__es;
  const site = (id) => g.sites.find((x) => x.def.id === id);
  const out = {};
  for (const kind of ['sunny', 'cloudy', 'rain', 'heat']) {
    g.setWeather(kind, 5000);
    out[kind] = { ice: site('icecream').trafficRate(), coffee: site('coffee').trafficRate(), burger: site('burger').trafficRate() };
  }
  return out;
});
check('a heat wave fills the ice cream shop and rain empties it', rates.heat.ice > rates.sunny.ice * 1.4 && rates.rain.ice < rates.sunny.ice * 0.5 && rates.cloudy.ice < rates.sunny.ice, JSON.stringify({ heat: +rates.heat.ice.toFixed(2), sunny: +rates.sunny.ice.toFixed(2), rain: +rates.rain.ice.toFixed(2) }));
check('rain sends people for coffee and leaves the burger shop alone', rates.rain.coffee > rates.sunny.coffee * 1.2 && rates.rain.burger === rates.sunny.burger);
await page.evaluate(() => { window.__toasts.length = 0; window.__es.timeScale = 1; window.__es.setWeather('rain', 5000); });
await page.waitForTimeout(4500);
const rain = await page.evaluate(() => {
  const g = window.__es;
  const chip = document.querySelector('.chip.clock');
  return { wet: g.stage.wet, drops: g.stage.rain.visible, title: chip.title, kind: g.save.weather.kind };
});
check('rain is announced, shown in the sky and on the clock', rain.wet > 0.6 && rain.drops && rain.title === 'Rain' && await seenToast(/raining/), JSON.stringify(rain));
await page.evaluate(() => { const g = window.__es; g.player.x = 118.5; g.player.z = 1.5; g.stage.snapTo(118.5, 1.5); });
await page.waitForTimeout(400);
await shot('c-rain');
await page.evaluate(() => { window.__es.save.weather.t = 0.05; });
await page.waitForTimeout(600);
const turned = await page.evaluate(() => ({ kind: window.__es.save.weather.kind, t: window.__es.save.weather.t }));
check('the weather changes by itself when a spell runs out', turned.kind !== 'rain' && turned.t > 60, JSON.stringify(turned));
await page.evaluate(() => window.__es.setWeather('heat', 5000));
await page.waitForTimeout(3000);
await shot('c-heat');

// ---- 8. supply contracts -------------------------------------------------------
const locked = await page.evaluate(() => {
  const g = window.__es;
  const sm = g.sites.find((s) => s.def.id === 'supermarket');
  const mgr = sm.def.staff.find((s) => s.role === 'manager').id;
  sm.save.unlocked[mgr] = false;
  const without = g.contractState({ id: 'dairy', from: 'supermarket', to: 'icecream', cost: 1 });
  sm.save.unlocked[mgr] = true;
  g.save.cash = 100;
  g.signContract('dairy');
  return { without, poor: !!g.save.contracts.dairy };
});
check('a contract needs a manager at the supplier', !locked.without.ready && /manager/.test(locked.without.reason), locked.without.reason);
check('a contract cannot be signed without the money', !locked.poor);
await page.evaluate(() => { window.__toasts.length = 0; window.__es.save.cash = 5_000_000; });
await page.click('[data-open="map"]');
await page.waitForTimeout(450);
const before = await page.evaluate(() => {
  const g = window.__es;
  const est = (id) => g.sites.find((s) => s.def.id === id).estimateProfit();
  const btn = document.querySelector('button[data-act="contract"][data-id="dairy"]');
  const out = { rows: document.querySelectorAll('button[data-act="contract"]').length, cost: Number(btn.dataset.cost), ice: est('icecream'), wash: est('carwash'), cash: g.save.cash, dot: !document.querySelector('[data-open="map"] .dot').hidden };
  btn.click();
  return out;
});
await page.waitForTimeout(300);
const after = await page.evaluate(() => {
  const g = window.__es;
  const est = (id) => g.sites.find((s) => s.def.id === id).estimateProfit();
  const row = document.querySelector('button[data-act="contract"][data-id="dairy"]').closest('.row');
  const ice = est('icecream');
  g.signContract('voucher');
  return { signed: !!g.save.contracts.dairy, done: row.classList.contains('done'), ice, wash: est('carwash'), cash: g.save.cash, voucher: !!g.save.contracts.voucher };
});
check('the map lists the supply contracts and flags one that can be signed', before.rows === 11 && before.dot, JSON.stringify({ rows: before.rows, dot: before.dot }));
check('signing a contract is paid for once and announced', after.signed && after.done && before.cost === 500_000 && before.cash - after.cash <= 2_310_000 && before.cash - after.cash > 2_200_000 && await seenToast(/Contract signed: Dairy Run/), JSON.stringify({ before: before.cash, after: after.cash }));
check('cheaper supplies lift what the ice cream shop earns', after.ice > before.ice * 1.05, `$${Math.round(before.ice * 60)} -> $${Math.round(after.ice * 60)}/min`);
check('a voucher deal brings the car wash more customers', after.voucher && after.wash > before.wash * 1.1, `$${Math.round(before.wash * 60)} -> $${Math.round(after.wash * 60)}/min`);
await page.evaluate(() => document.querySelector('.sheet-body').scrollTo(0, 9999));
await page.waitForTimeout(200);
await shot('c-contracts');
await page.click('.sheet-close');
await page.waitForTimeout(300);

// ---- 9. weekly challenges ------------------------------------------------------
const week = await page.evaluate(() => {
  const g = window.__es;
  g.dateOverride = '2026-12-02'; // a Wednesday
  g.save.weekly = { week: '', tasks: [], chest: 0, lastFull: '' };
  g.refreshDaily();
  const w = g.save.weekly;
  const rolled = { week: w.week, types: w.tasks.map((t) => t.type) };
  g.dateOverride = '2026-12-06'; // the Sunday of the same week
  g.refreshDaily();
  const sunday = { week: g.save.weekly.week, types: g.save.weekly.tasks.map((t) => t.type) };
  for (const t of w.tasks) g.track(t.type, t.target);
  const expect = w.tasks.reduce((a, t, i) => a + g.weeklyReward(i), 0) + g.weeklyChest();
  const cash = g.save.cash;
  return { rolled, sunday, ready: w.tasks.every((t) => t.progress >= t.target), expect, cash, min: Math.min(...w.tasks.map((t, i) => g.weeklyReward(i))), lifetime: g.save.lifetime };
});
check('three weekly challenges are rolled for the week starting on Monday', week.rolled.week === '2026-11-30' && week.rolled.types.length === 3 && new Set(week.rolled.types).size === 3, JSON.stringify(week.rolled));
check('they stay put until the week is over', week.sunday.week === '2026-11-30' && week.sunday.types.join() === week.rolled.types.join());
check('weekly rewards are sized to the business', week.min >= week.lifetime * 0.02, `smallest $${week.min}`);
await page.evaluate(() => { window.__toasts.length = 0; });
await page.click('[data-open="missions"]');
await page.waitForTimeout(450);
const claimable = await page.evaluate(() => ({ n: document.querySelectorAll('button[data-act="weekly"]:not(:disabled)').length, left: /Ends tonight/.test(document.querySelector('.sheet-body').textContent) }));
// Finishing the tasks can also complete an achievement, so the cash is read again once that has been paid.
await page.waitForTimeout(1500);
week.cash = await page.evaluate(() => window.__es.save.cash);
for (let i = 0; i < 3; i++) { await page.evaluate((n) => document.querySelector(`button[data-act="weekly"][data-id="${n}"]`).click(), i); await page.waitForTimeout(200); }
await shot('c-weekly');
const claimed = await page.evaluate(() => {
  const g = window.__es;
  const out = { paid: g.save.cash, weeks: g.save.stats.weeks, all: g.save.weekly.tasks.every((t) => t.claimed), chest: g.save.weekly.chest };
  g.dateOverride = '2026-12-07'; // the next Monday
  g.refreshDaily();
  return { ...out, next: g.save.weekly.week, fresh: g.save.weekly.tasks.every((t) => !t.claimed && t.progress === 0) };
});
check('finished weekly challenges can be claimed from the missions sheet', week.ready && claimable.n === 3 && claimable.left && claimed.all, JSON.stringify(claimable));
check('claiming all three pays the rewards and a bonus chest', claimed.paid - week.cash >= week.expect && claimed.paid - week.cash < week.expect * 1.3 && claimed.chest > 0 && claimed.weeks === 1 && await seenToast(/Week complete/), `paid $${Math.round(claimed.paid - week.cash)}, expected about $${week.expect}`);
check('a new week brings new challenges', claimed.next === '2026-12-07' && claimed.fresh, claimed.next);
await page.click('.sheet-close');
await page.waitForTimeout(300);

// ---- 10. power cut ---------------------------------------------------------------
await page.evaluate(() => { const g = window.__es; g.travel('icecream'); g.timeScale = 4; window.__toasts.length = 0; });
await gameWait(6);
const cut = await page.evaluate(() => {
  const g = window.__es;
  const ok = g.startEvent('powercut');
  return { ok, t: g.event?.t, site: g.powerSite?.def.id };
});
await gameWait(5);
const dark = await page.evaluate(() => {
  const g = window.__es;
  const s = g.activeSite;
  return { machines: s.producers.filter((p) => p.def.model === 'softserve' || p.def.model === 'blender').map((p) => p.working), goal: g.goal?.key, chip: document.querySelector('.chip.event')?.textContent ?? '',
    dim: g.stage.dim, box: g.powerSite.meter };
});
check('a power cut can strike the shop the player is in', cut.ok && cut.site === 'icecream' && cut.t === 18 && await seenToast(/Power cut! Reset the breaker/), JSON.stringify(cut));
check('machines stop and the street dims while the power is out', dark.machines.length >= 3 && dark.machines.every((x) => !x) && dark.dim > 0.5, JSON.stringify(dark.machines));
check('the arrow and the event chip point at the breaker', dark.goal === '@power' && /Power cut/.test(dark.chip), dark.chip);
await page.evaluate(() => { const g = window.__es; const b = g.powerSite.meter; g.stage.snapTo(b.x, 1); });
await page.waitForTimeout(400);
await shot('c-powercut');
await gameWait(15);
const managed = await page.evaluate(() => ({ event: window.__es.event?.kind ?? '', breakers: window.__es.save.stats.breakers }));
check('a manager resets the breaker after a while', managed.event === '' && managed.breakers === 0 && await seenToast(/manager reset the breaker/), JSON.stringify(managed));
const byHand = await page.evaluate(() => {
  const g = window.__es;
  window.__toasts.length = 0;
  g.startEvent('powercut');
  const b = g.powerSite.meter;
  g.player.x = b.x; g.player.z = b.z + 0.8;
  return { cash: g.save.cash };
});
await gameWait(4);
const fixed = await page.evaluate(() => {
  const g = window.__es;
  return { event: g.event?.kind ?? '', breakers: g.save.stats.breakers, cash: g.save.cash, machines: g.activeSite.producers.some((p) => p.working), goal: g.goal?.key ?? '' };
});
check('standing at the breaker restores the power and pays a bonus', fixed.event === '' && fixed.breakers === 1 && fixed.cash > byHand.cash && fixed.goal !== '@power' && await seenToast(/Power restored/), JSON.stringify(fixed));
await page.evaluate(() => { const g = window.__es; g.timeScale = 1; g.dateOverride = null; });

// ---- 11. map and persistence -------------------------------------------------
await page.click('[data-open="map"]');
await page.waitForTimeout(450);
const map = await page.evaluate(() => {
  const d = [...document.querySelectorAll('.district')].find((e) => /Commercial Street/.test(e.textContent));
  return { all: [...document.querySelectorAll('.district .row .row-title')].filter((e) => !/Beach entrance|Picnic for two/.test(e.textContent)).length, here: [...d.querySelectorAll('.row-title')].map((e) => e.textContent.trim().replace(/\s+\d\.\d$/, '')),
    locked: d.classList.contains('locked'), chips: [...d.querySelectorAll('.chips span')].map((e) => e.textContent) };
});
check('the map lists the three shops of Commercial Street', map.all === 21 && !map.locked && map.here.join() === 'Fresh Basket,Polar Scoop,Sparkle Bay' && map.chips.length === 0, JSON.stringify(map));
await page.evaluate(() => document.querySelector('.sheet-body').scrollTo(0, 9999));
await page.waitForTimeout(200);
await shot('c-map');
await page.click('.sheet-close');
await page.evaluate(() => { const g = window.__es; delete g.persist; g.persist(); });
await start();
const re = await page.evaluate(() => {
  const g = window.__es;
  const ice = g.sites.find((s) => s.def.id === 'icecream');
  return { owned: g.sites.filter((s) => s.owned).length, weather: g.weather, open: g.districtOpen('commercial'), x: Math.round(g.player.x),
    wall: g.street.obstacles.some((o) => o.x0 === 150 && o.z1 === 6), contracts: Object.keys(g.save.contracts).sort().join(), cut: ice.costMult,
    weekly: g.save.weekly.tasks.length, weeks: g.save.stats.weeks, breakers: g.save.stats.breakers };
});
check('the district, its shops and the weather survive a reload', re.owned === 10 && re.weather === 'heat' && re.open && re.x > 100, JSON.stringify(re));
check('contracts, weekly challenges and their records survive a reload', re.contracts === 'dairy,voucher' && Math.abs(re.cut - 0.6) < 1e-9 && re.weekly === 3 && re.weeks === 1 && re.breakers === 1, JSON.stringify(re));

check('no console errors', errors.length === 0, errors.slice(0, 5).join(' | '));
console.log(`\n${count - failed}/${count} checks passed`);
await browser.close();
process.exit(failed ? 1 : 0);
