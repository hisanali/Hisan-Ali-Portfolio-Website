// Checks for Downtown: the second district gate, the petrol station's pumps and kiosk, the
// fashion store's daily trend, the electronics store's workbenches, and branches.
// Usage: node scripts/downtowntest.mjs [shotDir]   (dev or preview server must be running)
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
  s.unlock('@buy');
  for (let pass = 0; pass < 60 && s.pads.length > 0; pass++) for (const p of [...s.pads]) s.unlock(p.id);
  g.travel(id);
}, id);
const stand = (id, dz = -3.2) => page.evaluate(([id, dz]) => {
  const g = window.__es;
  const s = g.sites.find((x) => x.def.id === id);
  const door = s.def.shell.door;
  g.player.x = s.x0 + (door[0] + door[1]) / 2; g.player.z = dz; g.stage.snapTo(g.player.x, dz);
}, [id, dz]);

// ---- 1. Downtown is closed until $100M has been earned -----------------------
await page.goto(new URL('?world=street', url).href);
await page.waitForFunction(() => window.__es);
await page.evaluate(() => { window.__es.persist = () => {}; localStorage.clear(); });
await start();
await watchToasts();
await page.evaluate(() => {
  const g = window.__es;
  g.eventTimer = 1e9;
  for (const k of ['carry', 'stock', 'serve', 'cash', 'beans', 'dough', 'bread', 'produce', 'soap', 'fuel', 'tee', 'parts', 'phone']) g.save.flags['@' + k] = true;
  g.save.lifetime = 50_000_000;
  g.save.cash = 5_000_000_000;
  g.save.level = 16;
  g.save.settings.music = false; g.save.settings.sfx = false;
});
await page.waitForTimeout(500);
await page.evaluate(() => {
  const g = window.__es;
  // Own and finish everything before Downtown, so only the district itself is in the way.
  for (const site of g.sites) {
    // (The Luxury District is left alone: its income would open the Beachfront during the test.)
    if (site.def.district === 'downtown' || site.def.district === 'luxury' || site.def.district === 'industrial' || site.def.district === 'financial' || site.def.district === 'international') continue;
    if (!site.owned) site.unlock('@buy');
    for (let pass = 0; pass < 60 && site.pads.length > 0; pass++) for (const p of [...site.pads]) site.unlock(p.id);
  }
  g.save.lifetime = 50_000_000;
  g.setWeather('sunny', 50_000);
});
const closed = await page.evaluate(() => {
  const g = window.__es;
  const p = g.sites.find((s) => s.def.id === 'petrol');
  const before = g.player.x;
  g.travel('petrol');
  return { commercial: g.districtOpen('commercial'), open: g.districtOpen('downtown'), pads: p.pads.length, buy: p.buyAvailable(), moved: g.player.x !== before };
});
check('Downtown is closed while Commercial Street is open', closed.commercial && !closed.open && closed.pads === 0 && !closed.buy && !closed.moved, JSON.stringify(closed));
const stopped = await walkEast(147, 4);
check('the pavement runs on past the closed gate on foot; only the shops there stay shut', stopped > 153, `x ${stopped.toFixed(2)}`);
await shot('d-gate-closed');
await page.click('[data-open="map"]');
await page.waitForTimeout(450);
const lockedMap = await page.evaluate(() => {
  const d = [...document.querySelectorAll('.district')].find((e) => /Downtown/.test(e.querySelector('b').textContent));
  return { locked: d.classList.contains('locked'), text: d.textContent.replace(/\s+/g, ' '), go: [...d.querySelectorAll('[data-act="travel"]')].map((b) => b.disabled), chips: d.querySelectorAll('.chips span').length };
});
check('the map shows Downtown and its three shops as locked', lockedMap.locked && /Turbo Fuel/.test(lockedMap.text) && /Thread & Co/.test(lockedMap.text) && /Volt House/.test(lockedMap.text) && /\$100M/.test(lockedMap.text) && lockedMap.go.length === 3 && lockedMap.go.every(Boolean) && lockedMap.chips === 0, JSON.stringify(lockedMap));
await page.click('.sheet-close');
await page.waitForTimeout(300);

// ---- 2. it opens ---------------------------------------------------------------
await page.evaluate(() => { window.__es.save.lifetime = 100_000_000; });
await page.waitForTimeout(600);
const opened = await page.evaluate(() => {
  const g = window.__es;
  const site = (id) => g.sites.find((s) => s.def.id === id);
  return { open: g.districtOpen('downtown'), buy: site('petrol').buyAvailable(), pads: site('petrol').pads.map((p) => p.id), fashion: site('fashion').pads.length, weather: g.weather };
});
check('earning $100M opens Downtown and puts the petrol station up for sale', opened.open && opened.buy && opened.pads.join() === '@buy' && opened.fashion === 0, JSON.stringify(opened));
check('the opening is announced', await seenToast(/Downtown is open/));
const through = await walkEast(149, 5);
check('the player can now walk through the Downtown gate', through > 153, `x ${through.toFixed(2)}`);
await page.evaluate(() => { const g = window.__es; g.player.x = 152; g.stage.snapTo(152, 1.7); });
await page.waitForTimeout(600);
await shot('d-gate-open');

// ---- 3. petrol station: pumps and kiosk ---------------------------------------
await page.evaluate(() => { window.__es.sites.find((s) => s.def.id === 'petrol').unlock('@buy'); });
const first = await page.evaluate(() => {
  const g = window.__es;
  const p = g.sites.find((s) => s.def.id === 'petrol');
  return { owned: p.owned, open: p.services.filter((s) => p.stationOpen(s.def)).map((s) => s.def.id), pads: p.pads.map((x) => x.id), goal: p.def.goals[0][0] };
});
check('a new petrol station has one pump and the first hire on offer', first.owned && first.open.join() === 'pump1' && first.pads.includes('attendant1') && !first.pads.includes('till'), JSON.stringify(first));
await buildOut('petrol');
await page.evaluate(() => {
  const g = window.__es;
  const p = g.sites.find((s) => s.def.id === 'petrol');
  window.__fills = g.save.stats.fills; window.__washes = g.save.stats.washes;
  window.__lane = { min: 0 };
  const seen = setInterval(() => { for (const c of p.cars) window.__lane.min = Math.min(window.__lane.min, c.z); }, 100);
  const shelf = p.shelves.find(s => s.def.id === 'kioskShelf');
  const savedStock = shelf.pile.count;
  shelf.pile.setCount(8);
  const stocked = shelf.pile.sample?.count === 8;
  shelf.pile.take();
  window.__snacksMatch = stocked && shelf.pile.sample.count === 7;
  shelf.pile.setCount(savedStock);
  window.__stopLane = () => clearInterval(seen);
  g.timeScale = 3;
});
await stand('petrol');
const remotePump = await page.evaluate(() => {
  const g = window.__es, p = g.sites.find(s => s.def.id === 'petrol');
  const first = p.services[0].dispenser, second = p.services[1].dispenser;
  p.applyPumpScene([{ pump: { id: 'pump1', dispensing: 'fuel', units: 6 } }, { pump: { id: 'pump2', dispensing: 'oil', units: 0 } }]);
  p.drawEquipment(g.time + 1, 0, true);
  const filled = first.extension > 0.9 && first.digits[6].visible && first.amberLens.visible;
  const oil = second.extension < 0.1 && second.digits[0].visible && second.amberLens.visible;
  p.applyPumpScene([{}]);
  p.drawEquipment(g.time + 2, 0, true);
  return filled && oil && first.extension < 0.1 && first.greenLens.visible && first.digits[0].visible;
});
check('guest dispensers show real bulk units, holster for oil, and clear on legacy scenes', remotePump);
await gameWait(200);
await page.evaluate(() => { const g = window.__es; g.timeScale = 1; const p = g.sites.find((s) => s.def.id === 'petrol'); g.player.x = p.x0 - 5; g.player.z = -4.4; g.stage.snapTo(g.player.x, -4.4); });
await page.waitForTimeout(900);
await shot('d-petrol');
const petrol = await page.evaluate(() => {
  const g = window.__es;
  const p = g.sites.find((s) => s.def.id === 'petrol');
  window.__stopLane();
  const till = p.services.find((s) => s.def.id === 'till');
  return { pads: p.pads.length, manager: p.hasManager, fills: g.save.stats.fills - window.__fills, washes: g.save.stats.washes - window.__washes,
    snackStock: window.__snacksMatch, pumps: p.services.filter((s) => s.def.model === 'pump').map((s) => s.sales), kiosk: till.sales, served: p.save.stats.served,
    est: Math.round(p.estimateProfit() * 60), wash: Math.round(g.sites.find((s) => s.def.id === 'carwash').estimateProfit() * 60),
    angry: p.save.stats.angry, rating: +p.save.rating.toFixed(2), lane: window.__lane.min, depth: p.def.shell.d, active: g.activeSite.def.id };
});
check('the petrol station can be fully built', petrol.pads === 0 && petrol.manager, JSON.stringify(petrol));
check('all three pumps fill cars, and fill-ups are counted apart from washes', petrol.pumps.length === 3 && petrol.pumps.every((n) => n >= 3) && petrol.fills === petrol.pumps.reduce((a, b) => a + b, 0) && petrol.washes === 0, JSON.stringify({ pumps: petrol.pumps, fills: petrol.fills, washes: petrol.washes }));
check('the road snack display tracks the shelf inventory', petrol.snackStock);
check('people on foot shop at the kiosk', petrol.kiosk >= 5 && petrol.served === petrol.fills + petrol.kiosk, JSON.stringify({ kiosk: petrol.kiosk, served: petrol.served }));
check('filled cars leave by the lane behind the building', petrol.lane < -petrol.depth - 1, `min z ${petrol.lane.toFixed(1)}`);
check('the forecourt counts as part of the petrol station', petrol.active === 'petrol', petrol.active);
check('the petrol station out-earns the car wash', petrol.est > petrol.wash * 1.5, `$${petrol.est}/min vs $${petrol.wash}/min`);
check('petrol customers are not left waiting', petrol.angry <= 2 && petrol.rating >= 4, JSON.stringify({ angry: petrol.angry, rating: petrol.rating }));

// ---- 4. fashion store: what is in fashion today ---------------------------------
const fashionSale = await page.evaluate(() => { const f = window.__es.sites.find((s) => s.def.id === 'fashion'); return { buy: f.buyAvailable(), pads: f.pads.map((p) => p.id) }; });
check('the fashion store goes up for sale once the kiosk is fitted out', fashionSale.buy && fashionSale.pads.join() === '@buy', JSON.stringify(fashionSale));
await page.evaluate(() => { window.__es.sites.find((s) => s.def.id === 'fashion').unlock('@buy'); });
const oneLine = await page.evaluate(() => window.__es.sites.find((s) => s.def.id === 'fashion').trending);
check('with one clothing line there is nothing to be in fashion', oneLine === null, String(oneLine));
await buildOut('fashion');
await stand('fashion');
const trend = await page.evaluate(() => {
  const g = window.__es;
  const f = g.sites.find((s) => s.def.id === 'fashion');
  const till = f.services[0].def;
  const day0 = g.save.day;
  const seen = [];
  const windowPicks = [];
  const price = {};
  for (let d = 0; d < 6; d++) {
    g.save.day = day0 + d;
    const t = f.trending;
    seen.push(t);
    f.drawEquipment(g.time, 0, false);
    const samples = f.shell.fashionDisplay.children.filter(m => m.name.startsWith('window-') && m.visible);
    windowPicks.push(samples.map(m => m.name.slice(7)).join());
    for (const p of f.def.products) (price[p.id] ??= new Set()).add(Math.round(f.priceOf(p.id, till) / p.price * 100) / 100);
  }
  g.save.day = day0;
  const now = f.trending;
  const base = f.estimateProfit();
  const def = f.def.trend;
  f.def.trend = undefined;
  const flat = f.estimateProfit();
  f.def.trend = def;
  return { seen, windowPicks, lines: [...new Set(seen)].length, price: Object.fromEntries(Object.entries(price).map(([k, v]) => [k, [...v].sort()])), now, lift: base / flat,
    chance: f.browseChance({ chance: 0.5 }, now), other: f.browseChance({ chance: 0.5 }, f.def.products.find((p) => p.id !== now).id) };
});
check('a different line is in fashion on different days', trend.lines === 3 && trend.seen.every((t, i) => i === 0 || t !== trend.seen[i - 1]), trend.seen.join(' '));
check('the physical window shows only the line featured that day', trend.seen.every((id, i) => trend.windowPicks[i] === id), trend.windowPicks.join(' '));
check('the line in fashion sells for 60% more, the others at list price', Object.values(trend.price).every((v) => v.join() === '1,1.6'), JSON.stringify(trend.price));
check('nearly every shopper picks up what is in fashion', trend.chance >= 0.95 && trend.other === 0.5, JSON.stringify({ chance: trend.chance, other: trend.other }));
check('the trend lifts what the store is expected to earn', trend.lift > 1.1, `×${trend.lift.toFixed(2)}`);
await page.evaluate(() => { const g = window.__es; g.timeScale = 3; window.__toasts.length = 0; });
await stand('fashion');
await gameWait(150);
await page.evaluate(() => { window.__es.timeScale = 1; });
await page.waitForTimeout(700);
await shot('d-fashion');
const fashion = await page.evaluate(() => {
  const g = window.__es;
  const f = g.sites.find((s) => s.def.id === 'fashion');
  return { pads: f.pads.length, manager: f.hasManager, tills: f.services.map((s) => s.sales), served: f.save.stats.served, revenue: Math.round(f.save.stats.revenue),
    est: Math.round(f.estimateProfit() * 60), angry: f.save.stats.angry, rating: +f.save.rating.toFixed(2), trending: f.trending };
});
check('the fashion store can be fully built and sells clothes', fashion.pads === 0 && fashion.manager && fashion.served >= 10 && fashion.revenue > 300_000, JSON.stringify(fashion));
check('both tills take customers', fashion.tills.length === 2 && fashion.tills.every((n) => n >= 3), JSON.stringify(fashion.tills));
check('fashion shoppers are not left waiting', fashion.angry <= 2 && fashion.rating >= 4, JSON.stringify({ angry: fashion.angry, rating: fashion.rating }));
// a new day announces the new trend
await page.evaluate(() => { const g = window.__es; g.save.clock = 0.9995; });
await gameWait(3);
check('each morning the game says what is in fashion', await seenToast(/are in fashion today at Thread & Co/));

// ---- 5. electronics store: parts become gadgets -----------------------------------
const elecSale = await page.evaluate(() => { const e = window.__es.sites.find((s) => s.def.id === 'electronics'); return { buy: e.buyAvailable(), pads: e.pads.map((p) => p.id) }; });
check('the electronics store goes up for sale once the sneaker wall is built', elecSale.buy && elecSale.pads.join() === '@buy', JSON.stringify(elecSale));
await page.evaluate(() => { window.__es.sites.find((s) => s.def.id === 'electronics').unlock('@buy'); });
await stand('electronics');
await gameWait(12);
const idle = await page.evaluate(() => {
  const e = window.__es.sites.find((s) => s.def.id === 'electronics');
  const bench = e.producers.find((p) => p.def.id === 'phoneBench1');
  const crate = e.producers.find((p) => p.def.id === 'partsCrate');
  return { phones: bench.out.count, parts: crate.out.count, goal: window.__es.goal?.key };
});
check('a workbench makes nothing until parts are carried to it', idle.phones === 0 && idle.parts > 0, JSON.stringify(idle));
await buildOut('electronics');
const equipment = await page.evaluate(() => {
  const g = window.__es, e = g.sites.find(s => s.def.id === 'electronics');
  const benches = e.producers.filter(p => p.def.model === 'bench');
  e.applyKitchenScene(new Set(['electronics:laptopBench']));
  e.drawEquipment(1, 0, true);
  const busy = benches.filter(p => p.mesh.getObjectByName('diagnostic-trace')?.visible).map(p => p.def.id);
  e.applyKitchenScene(new Set());
  e.drawEquipment(2, 0, true);
  const idle = benches.every(p => !p.mesh.getObjectByName('diagnostic-trace').visible);
  const tables = e.shelves.map(sh => {
    const stock = sh.mesh.getObjectByName('shelf-stock-' + sh.def.product), previous = sh.pile.count;
    sh.pile.setCount(3); sh.pile.take(); const count = stock?.count;
    sh.pile.setCount(previous); return count;
  });
  return { busy, idle, tables };
});
check('only the running remote bench shows a diagnostic trace and a quiet scene clears it', equipment.busy.join() === 'laptopBench' && equipment.idle, JSON.stringify(equipment.busy));
check('both phone docks and both notebook trays reflect a pickup', equipment.tables.length === 4 && equipment.tables.every(n => n === 2), JSON.stringify(equipment.tables));

await page.evaluate(() => { window.__es.timeScale = 3; });
await stand('electronics');
await gameWait(200);
await page.evaluate(() => { window.__es.timeScale = 1; });
await page.waitForTimeout(700);
await shot('d-electronics');
const elec = await page.evaluate(() => {
  const g = window.__es;
  const e = g.sites.find((s) => s.def.id === 'electronics');
  const sold = {};
  for (const sh of e.shelves) sold[sh.def.product] = (sold[sh.def.product] ?? 0) + sh.pile.count;
  return { pads: e.pads.length, manager: e.hasManager, tills: e.services.map((s) => s.sales), served: e.save.stats.served, revenue: Math.round(e.save.stats.revenue),
    est: Math.round(e.estimateProfit() * 60), fashion: Math.round(g.sites.find((s) => s.def.id === 'fashion').estimateProfit() * 60),
    angry: e.save.stats.angry, rating: +e.save.rating.toFixed(2), onShow: sold, perSale: Math.round(e.save.stats.revenue / Math.max(1, e.save.stats.served)) };
});
check('the electronics store can be fully built and sells gadgets', elec.pads === 0 && elec.manager && elec.served >= 10 && elec.perSale > 100_000, JSON.stringify(elec));
check('both sales desks take customers', elec.tills.length === 2 && elec.tills.every((n) => n >= 3), JSON.stringify(elec.tills));
check('the electronics store is the biggest earner Downtown', elec.est > elec.fashion, `$${elec.est}/min vs $${elec.fashion}/min`);
check('electronics shoppers are not left waiting', elec.angry <= 2 && elec.rating >= 4, JSON.stringify({ angry: elec.angry, rating: elec.rating }));

// ---- 6. Downtown supply contracts ---------------------------------------------------
const deals = await page.evaluate(() => {
  const g = window.__es;
  const est = (id) => g.sites.find((s) => s.def.id === id).estimateProfit();
  const before = { carwash: est('carwash'), fashion: est('fashion'), petrol: est('petrol') };
  for (const id of ['fillshine', 'fleet', 'paypump']) g.signContract(id);
  return { signed: ['fillshine', 'fleet', 'paypump'].map((id) => !!g.save.contracts[id]), carwash: est('carwash') / before.carwash, fashion: est('fashion') / before.fashion, petrol: est('petrol') / before.petrol };
});
check('the three Downtown contracts can be signed and each lifts its business', deals.signed.every(Boolean) && deals.carwash > 1.05 && deals.fashion > 1.03 && deals.petrol > 1.05, JSON.stringify(deals));

// ---- 7. branches -----------------------------------------------------------------------
await page.evaluate(() => { const g = window.__es; g.travel('burger'); g.save.cash = 100_000; });
await page.waitForTimeout(400);
await page.click('[data-open="map"]');
await page.waitForTimeout(450);
const br = await page.evaluate(() => {
  const g = window.__es;
  const burger = g.sites[0];
  const rows = [...document.querySelectorAll('button[data-act="branch"]')];
  const st = g.branchState(burger);
  const away0 = g.awayIncome();
  const cash0 = g.save.cash;
  const btn = rows.find((b) => b.dataset.id === 'burger');
  btn.click();
  const st1 = g.branchState(burger);
  return { rows: rows.length, cost: st.cost, manager: burger.def.staff.find((s) => s.role === 'manager').unlock.cost, count: g.save.branches.burger, paid: cash0 - g.save.cash,
    next: st1.cost, gain: g.awayIncome() - away0, each: st.each, tooDear: rows.find((b) => b.dataset.id === 'electronics').classList.contains('poor') };
});
check('every managed business can open a branch from the map', br.rows === 15 && br.tooDear, JSON.stringify({ rows: br.rows, tooDear: br.tooDear }));
check('the first branch costs half a manager, the next twice that', br.cost === br.manager / 2 && br.paid === br.cost && br.count === 1 && br.next === br.cost * 2, JSON.stringify(br));
check('a branch pays half of what the business earns, even while the player is in it', Math.abs(br.gain - br.each) < 1e-6 && br.each > 0, JSON.stringify({ gain: br.gain, each: br.each }));
check('opening a branch is announced', await seenToast(/Patty Palace opened branch 1/));
await page.evaluate(() => document.querySelector('.sheet-body').scrollTo(0, 620));
await page.waitForTimeout(300);
await shot('d-branches');
await page.click('.sheet-close');
const paying = await page.evaluate(async () => {
  const g = window.__es;
  g.save.cash = 1e12;
  for (let i = 0; i < 8; i++) g.openBranch('burger');
  const full = g.branchState(g.sites[0]);
  // Stand in the burger shop with nobody to serve: only the branches can be paying in.
  g.save.cash = 0;
  return { count: g.save.branches.burger, max: full.max, cost: full.cost, ready: full.ready };
});
check('a business has at most five branches', paying.count === 5 && paying.max === 5 && paying.cost === 0 && !paying.ready, JSON.stringify(paying));

// ---- 8. achievements, map and persistence ---------------------------------------------
await page.click('[data-open="map"]');
await page.waitForTimeout(450);
const map = await page.evaluate(() => {
  const d = [...document.querySelectorAll('.district')].find((e) => /Downtown/.test(e.querySelector('b').textContent));
  return { all: [...document.querySelectorAll('.district .row .row-title')].filter((e) => !/Beach entrance|Picnic for two/.test(e.textContent)).length, here: [...d.querySelectorAll('.row-title')].map((e) => e.textContent.trim().replace(/\s+\d\.\d$/, '')), locked: d.classList.contains('locked') };
});
check('the map lists the three shops of Downtown', map.all === 21 && !map.locked && map.here.join() === 'Turbo Fuel,Thread & Co.,Volt House', JSON.stringify(map));
await shot('d-map');
await page.click('.sheet-close');
await page.evaluate(() => { const g = window.__es; g.travel('electronics'); delete g.persist; g.persist(); });
await start();
const re = await page.evaluate(() => {
  const g = window.__es;
  return { owned: g.sites.filter((s) => s.owned).length, open: g.districtOpen('downtown'), x: Math.round(g.player.x), branches: g.save.branches.burger,
    wall: g.street.obstacles.some((o) => o.x0 === 233 && o.z1 === 6), contracts: ['fillshine', 'fleet', 'paypump'].every((id) => g.save.contracts[id]), fills: g.save.stats.fills,
    active: g.activeSite.def.id };
});
check('Downtown, its shops, contracts and branches survive a reload', re.owned === 15 && re.open && re.x > 200 && re.branches === 5 && re.contracts && re.fills > 0 && re.active === 'electronics', JSON.stringify(re));

check('no console errors', errors.length === 0, errors.slice(0, 5).join(' | '));
console.log(`\n${count - failed}/${count} checks passed`);
await browser.close();
process.exit(failed ? 1 : 0);
