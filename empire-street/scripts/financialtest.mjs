// Checks for the Financial District: the sixth district gate, and the shopping mall with its
// department store, the shop units it leases out (shoppers drop in after the checkout and leave
// rent), and the food court.
// Usage: node scripts/financialtest.mjs [shotDir]   (dev or preview server must be running)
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
/** Buys the listed pads in the mall, in order. */
const unlock = (ids) => page.evaluate((ids) => {
  const s = window.__es.sites.find((x) => x.def.id === 'mall');
  for (const p of ids) s.unlock(p);
}, ids);
/** Puts the player at a spot inside the mall, in site-local coordinates. */
const standAt = (x, z) => page.evaluate(([x, z]) => {
  const g = window.__es;
  const s = g.sites.find((v) => v.def.id === 'mall');
  g.player.x = s.x0 + x; g.player.z = z; g.stage.snapTo(g.player.x, z);
}, [x, z]);
const mall = (fn, arg) => page.evaluate(([src, arg]) => {
  const s = window.__es.sites.find((x) => x.def.id === 'mall');
  return new Function('s', 'g', 'arg', src)(s, window.__es, arg);
}, [fn, arg]);

// ---- 1. the Financial District is closed until $3T has been earned ----------------------
await page.goto(new URL('?world=street', url).href);
await page.waitForFunction(() => window.__es);
await page.evaluate(() => { window.__es.persist = () => {}; localStorage.clear(); });
await start();
await watchToasts();
await page.evaluate(() => {
  const g = window.__es;
  g.eventTimer = 1e9;
  for (const k of ['carry', 'stock', 'serve', 'cash', 'beans', 'dough', 'bread', 'produce', 'soap', 'fuel', 'tee', 'parts', 'phone', 'ticket', 'pass', 'fruit', 'timber', 'plank', 'keycard', 'coil', 'freight']) g.save.flags['@' + k] = true;
  g.save.lifetime = 2_500_000_000_000;
  g.save.cash = 60_000_000_000_000;
  g.save.level = 30;
  g.save.settings.music = false; g.save.settings.sfx = false;
  g.save.weather = { kind: 'sunny', t: 90000 };
  g.timeScale = 3;
});
for (const id of ['burger', 'coffee', 'pizza', 'bakery', 'supermarket', 'icecream', 'carwash', 'petrol', 'fashion', 'electronics', 'cinema', 'gym', 'furniture', 'hotel', 'factory']) await buildOut(id);
await page.evaluate(() => { const g = window.__es; g.sites.find((x) => x.def.id === 'warehouse').unlock('@buy'); g.travel('warehouse'); });
await gameWait(1);
const closed = await page.evaluate(() => {
  const g = window.__es;
  const shop = g.sites.find((x) => x.def.id === 'mall');
  return { open: g.districtOpen('financial'), wall: g.street.obstacles.some((o) => o.x0 === 417 && o.z1 === 6), label: g.gateLabels()[5], buy: shop.buyAvailable(), owned: shop.owned, gates: g.street.gateMesh.length };
});
check('the Financial District is closed at first, behind a sixth gate', !closed.open && closed.gates === 7 && /\$3(\.00)?T/.test(closed.label) && !closed.buy && !closed.owned, JSON.stringify(closed));
const stopped = await walkEast(411, 5);
check('the pavement runs on past the closed gate on foot; only the shops there stay shut', stopped > 420, `x=${stopped.toFixed(1)}`);

// ---- 2. it opens at $3T -----------------------------------------------------------------
await page.evaluate(() => { window.__es.save.lifetime = 3_000_000_000_000; });
await gameWait(1);
const opened = await page.evaluate(() => {
  const g = window.__es;
  return { open: g.districtOpen('financial'), wall: g.street.obstacles.some((o) => o.x0 === 471 && o.z1 === 6), buy: g.sites.find((x) => x.def.id === 'mall').buyAvailable() };
});
check('earning $3T opens the Financial District and the street runs on to the mall', opened.open && await seenToast(/Financial District is open/), JSON.stringify(opened));
check('the mall is not for sale until the warehouse has its second forklift', !opened.buy);
const through = await walkEast(413, 5);
check('the player can now walk through the gate', through > 424, `x=${through.toFixed(1)}`);
await shot('f-gate');
const far = await walkEast(462, 8);
check('the pavement runs on past the mall and the International Hub gate; only the shops there stay shut', far > 474, `x=${far.toFixed(1)}`);
await buildOut('warehouse');
await gameWait(1);
check('the mall is for sale once the warehouse is fitted out', await page.evaluate(() => window.__es.sites.find((x) => x.def.id === 'mall').buyAvailable()));

// ---- 3. a new mall: handbags on the display, one checkout --------------------------------
await page.evaluate(() => { const g = window.__es; g.sites.find((x) => x.def.id === 'mall').unlock('@buy'); g.travel('mall'); });
await standAt(18, -1.4);
await gameWait(1);
const fresh = await mall(`return { owned: s.owned, open: s.def.stations.filter((d) => s.stationOpen(d)).map((d) => d.id), goal: s.def.goals[0][0], draw: s.unitDraw() };`);
check('a new mall has a handbag delivery, one display, one checkout and an empty food counter', fresh.owned && fresh.open.join() === 'bagPallet,bagDisplay1,till1,foodCounter' && fresh.goal === '@handbag' && fresh.draw === 1, JSON.stringify(fresh));
await shot('f-mall-new');
await mall(`const p = s.producers.find((x) => x.def.id === 'bagPallet'); p.out.setCount(4);`);
const pallet = await mall(`const p = s.producers.find((x) => x.def.id === 'bagPallet'); return { x: p.zone.x - s.x0, z: p.zone.z };`);
await standAt(pallet.x, pallet.z);
await gameWait(2);
const display = await mall(`const sh = s.shelves.find((x) => x.def.id === 'bagDisplay1'); return { x: sh.def.restock[0], z: sh.def.restock[1] };`);
await standAt(display.x, display.z);
await gameWait(2);
const carried = await mall(`return { flag: !!g.save.flags['@handbag'], shelf: s.shelves.find((x) => x.def.id === 'bagDisplay1').pile.count, kind: s.shelves[0].pile.kind };`);
check('the player carries handbags from the delivery to the display', carried.flag && carried.shelf > 0 && carried.kind === 'handbag', JSON.stringify(carried));

// Shoppers pick handbags off the display and pay at the checkout the player is minding.
await mall(`s.save.rating = 5; s.shelves.find((x) => x.def.id === 'bagDisplay1').pile.setCount(8);`);
await standAt(10.3, -3.0);
const sold0 = await mall(`return s.services.find((v) => v.def.id === 'till1').sales;`);
await page.waitForFunction((n) => window.__es.sites.find((x) => x.def.id === 'mall').services.find((v) => v.def.id === 'till1').sales > n, sold0, { timeout: 180_000, polling: 250 }).catch(() => {});
const sold = await mall(`const t = s.services.find((v) => v.def.id === 'till1'); return { sales: t.sales, cash: t.cash.amount };`);
check('shoppers take handbags off the display and pay at the checkout', sold.sales > sold0 && sold.cash > 300_000_000, JSON.stringify(sold));

// ---- 4. a shop unit: shoppers drop in, and the tenant leaves rent -------------------------
await unlock(['cashier1', 'unit1']);
await gameWait(1);
const leased = await mall(`
  const t = s.tables.find((x) => x.def.id === 'unit1');
  return { open: s.stationOpen(t.def), draw: s.unitDraw(), mesh: !!t.mesh, sign: t.def.unit.sign, est: s.estimateProfit(),
    keeper: s.keepers.has('unit1'), seats: t.seats.length, rent: s.rentOf(t) };`);
check('leasing a unit puts a shop with its tenant against the back wall', leased.open && leased.mesh && leased.keeper && leased.seats === 2 && leased.sign === 'BLOOM & STEM', JSON.stringify(leased));
check('every open unit draws more shoppers; with nobody stocking the display, nobody reaches it while the player is away', leased.draw > 1.05 && leased.est === 0, JSON.stringify(leased));
await mall(`for (const sh of s.shelves) sh.pile.setCount(8);`);
await standAt(18, -6);
const v0 = await page.evaluate(() => window.__es.save.stats.visits);
await page.waitForFunction((n) => window.__es.save.stats.visits > n, v0, { timeout: 240_000, polling: 250 }).catch(() => {});
const visit = await mall(`
  const t = s.tables.find((x) => x.def.id === 'unit1');
  return { visits: g.save.stats.visits, rent: t.tip.amount, trash: t.trash.count, one: s.rentOf(t) };`);
check('a shopper who has paid drops in at the unit and leaves rent on its counter', visit.visits > v0 && visit.rent >= visit.one * 0.9 && visit.trash === 0, JSON.stringify(visit));
await shot('f-unit');
const unit = await mall(`const t = s.tables.find((x) => x.def.id === 'unit1'); return { x: t.zone.x - s.x0, z: t.zone.z };`);
const cash0 = await page.evaluate(() => window.__es.save.cash);
await standAt(unit.x, unit.z);
await gameWait(2);
const collected = await mall(`const t = s.tables.find((x) => x.def.id === 'unit1'); return { left: t.tip.amount, flag: !!g.save.flags['@rent'], cash: g.save.cash };`);
check('the player collects the rent from the unit', collected.left < visit.rent && collected.flag && collected.cash > cash0, JSON.stringify(collected));

// ---- 5. the food court --------------------------------------------------------------------
await unlock(['stocker1', 'unit2', 'wok', 'cook', 'ftable1', 'server']);
await standAt(18, -1.4);
await gameWait(1);
const court = await mall(`
  const c = s.services.find((v) => v.def.id === 'foodCounter');
  const w = s.producers.find((p) => p.def.id === 'wok');
  return { counter: s.stationOpen(c.def), wok: s.stationOpen(w.def), kind: w.out.kind, cook: s.staff.some((e) => e.def.id === 'cook'), server: !!c.server };`);
check('the food court opens with a noodle wok, a cook and a server', court.counter && court.wok && court.kind === 'noodles' && court.cook && court.server, JSON.stringify(court));
const food0 = await mall(`return s.services.find((v) => v.def.id === 'foodCounter').sales;`);
await page.waitForFunction((n) => window.__es.sites.find((x) => x.def.id === 'mall').services.find((v) => v.def.id === 'foodCounter').sales > n, food0, { timeout: 240_000, polling: 250 }).catch(() => {});
check('the cook carries noodles to the counter and the server sells them', await mall(`return s.services.find((v) => v.def.id === 'foodCounter').sales;`) > food0);
// Diners sit at the food court's tables; shoppers from the checkouts go to the units instead.
let wrong = 0;
let diners = 0;
let browsers = 0;
for (let i = 0; i < 60 && (diners === 0 || browsers === 0); i++) {
  await gameWait(2);
  const seen = await mall(`
    let wrong = 0, diners = 0, browsers = 0;
    for (const c of s.customers) {
      if (!c.table) continue;
      const food = c.service.def.id === 'foodCounter';
      if (food !== !c.table.def.unit) wrong++;
      if (food) diners++; else browsers++;
    }
    return { wrong, diners, browsers };`);
  wrong += seen.wrong;
  diners += seen.diners;
  browsers += seen.browsers;
}
check('diners sit at the food court tables and shoppers go to the shop units, never the other way round', wrong === 0 && diners > 0 && browsers > 0, JSON.stringify({ wrong, diners, browsers }));
await shot('f-food');

// ---- 6. the whole mall --------------------------------------------------------------------
await buildOut('mall');
await standAt(18, -1.4);
await gameWait(1);
const full = await mall(`
  return { units: s.tables.filter((t) => t.def.unit && s.stationOpen(t.def)).length, tables: s.tables.filter((t) => !t.def.unit && s.stationOpen(t.def)).length,
    tills: s.services.filter((v) => v.def.lane === 'checkout' && s.stationOpen(v.def)).length, staff: s.staff.length, manager: s.hasManager,
    draw: s.unitDraw(), perMin: Math.round(s.estimateProfit() * 60), signs: s.tables.filter((t) => t.def.unit).map((t) => t.def.unit.sign) };`);
check('fully fitted the mall has five shop units, four tables, two checkouts and eight staff', full.units === 5 && full.tables === 4 && full.tills === 2 && full.staff === 8 && full.manager && Math.abs(full.draw - 1.3) < 1e-9, JSON.stringify(full));
const wh = await page.evaluate(() => Math.round(window.__es.sites.find((x) => x.def.id === 'warehouse').estimateProfit() * 60));
check('a fully staffed mall is estimated to earn more than the warehouse', full.perMin > wh, `$${full.perMin}/min vs $${wh}/min`);
// The manager banks the rent left in the units.
await mall(`for (const t of s.tables) if (t.def.unit) t.tip.add(1_000_000_000);`);
await standAt(2, -1.4);
await page.waitForFunction(() => window.__es.sites.find((x) => x.def.id === 'mall').tables.filter((t) => t.def.unit).every((t) => t.tip.amount < 1_000_000_000), null, { timeout: 240_000, polling: 250 }).catch(() => {});
check('the mall manager banks the rent left in the units', await mall(`return s.tables.filter((t) => t.def.unit).every((t) => t.tip.amount < 1_000_000_000);`));
await gameWait(40);
const run = await mall(`return { revenue: s.save.stats.revenue, angry: s.save.stats.angry, visits: g.save.stats.visits };`);
check('left to itself the mall sells, feeds and lets its units', run.revenue > 20_000_000_000 && run.visits > visit.visits, JSON.stringify(run));
await standAt(18, -6);
await gameWait(3);
await shot('f-mall');
// Rent from the units is part of what a managed mall earns while the player is elsewhere.
const away = await mall(`
  const keep = s.tables.map((t) => t.def.unit);
  const with_ = s.estimateProfit();
  for (const t of s.tables) if (t.def.unit) t.def.unit = { ...t.def.unit, rent: 0 };
  const without = s.estimateProfit();
  s.tables.forEach((t, i) => { t.def.unit = keep[i]; });
  return { with_, without };`);
check('away income counts the rent from the shop units', away.with_ > away.without * 1.1, JSON.stringify(away));

// ---- 7. map, contracts, achievements and persistence -------------------------------------
await page.click('[data-open="map"]');
await page.waitForTimeout(450);
const map = await page.evaluate(() => {
  const d = [...document.querySelectorAll('.district')].find((e) => /Financial/.test(e.querySelector('b').textContent));
  const rows = [...document.querySelectorAll('[data-act="regional"]')].map((b) => b.dataset.id);
  return {
    here: [...d.querySelectorAll('.row-title')].map((e) => e.textContent.trim().replace(/\s+\d\.\d$/, '')), all: [...document.querySelectorAll('.district .row .row-title')].filter((e) => !/Beach entrance|Picnic for two/.test(e.textContent)).length,
    locked: d.classList.contains('locked'), soon: d.querySelector('.chips') !== null, rows, icon: !!d.querySelector('.row-ico svg'),
  };
});
check('the map lists the mall in the Financial District, and nothing there is "coming soon"', map.all === 21 && !map.locked && !map.soon && map.here.join() === 'Grand Arcade' && map.icon, JSON.stringify(map));
check('there are seven regional managers, one for the Financial District', map.rows.length === 7 && map.rows.includes('financial'), JSON.stringify(map.rows));
await page.click('.sheet-close');
const deals = await page.evaluate(() => {
  const g = window.__es;
  const s = g.sites.find((x) => x.def.id === 'mall');
  const before = { traffic: s.trafficMult, price: s.priceMult, cost: s.costMult };
  const ids = ['flagship', 'gadgets', 'storefront'];
  for (const id of ids) g.signContract(id);
  const after = { traffic: s.trafficMult, price: s.priceMult, cost: s.costMult };
  return { before, after, signed: ids.every((id) => g.save.contracts[id]) };
});
check('three new supply contracts make the mall busier, dearer and cheaper to stock',
  deals.signed && deals.after.traffic > deals.before.traffic && deals.after.price > deals.before.price && deals.after.cost < deals.before.cost, JSON.stringify(deals));
await page.evaluate(() => { const g = window.__es; g.save.stats.visits = Math.max(500, g.save.stats.visits); g.save.lifetime = Math.max(g.save.lifetime, 10_000_000_000_000); });
await page.waitForFunction(() => { const a = window.__es.save.achievements; return a.own17 && a.visits500 && a.earn10t; }, null, { timeout: 120_000, polling: 250 }).catch(() => {});
const ach = await page.evaluate(() => { const a = window.__es.save.achievements; return { own17: !!a.own17, visits500: !!a.visits500, earn10t: !!a.earn10t }; });
check('owning seventeen businesses, 500 unit visits and $10T earned are achievements', ach.own17 && ach.visits500 && ach.earn10t, JSON.stringify(ach));

// Rent waiting in a unit, and the unit visits, are still there after loading the save.
await page.evaluate(() => {
  const g = window.__es;
  g.travel('mall');
  const s = g.sites.find((x) => x.def.id === 'mall');
  s.updateStaff = () => {};
  s.tables.find((t) => t.def.id === 'unit3').tip.set(7_000_000_000);
  delete g.persist; g.persist();
});
await start();
const re = await page.evaluate(() => {
  const g = window.__es;
  const s = g.sites.find((x) => x.def.id === 'mall');
  return { owned: g.sites.filter((v) => v.owned).length, open: g.districtOpen('financial'), wall: g.street.obstacles.some((o) => o.x0 === 471 && o.z1 === 6),
    active: g.activeSite.def.id, units: s.tables.filter((t) => t.def.unit && t.mesh).length, rent: Math.round(s.tables.find((t) => t.def.id === 'unit3').tip.amount), visits: g.save.stats.visits };
});
check('the Financial District, the leased units and the rent in them survive a reload', re.owned === 17 && re.open && re.active === 'mall' && re.units === 5 && re.rent === 7_000_000_000 && re.visits >= 500, JSON.stringify(re));

check('no console errors', errors.length === 0, errors.slice(0, 5).join(' | '));
console.log(`\n${count - failed}/${count} checks passed`);
await browser.close();
process.exit(failed ? 1 : 0);
