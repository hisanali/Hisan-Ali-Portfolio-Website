// Checks for Commercial Street: the district gate, the supermarket's checkout lanes, the
// ice cream shop, and weather.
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
  await page.goto(url + query);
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
const seenToast = (re) => page.evaluate((src) => window.__toasts.some((t) => new RegExp(src, 'i').test(t)), re.source);

// ---- 1. the district is closed on a new game --------------------------------
await page.goto(url);
await page.waitForFunction(() => window.__es);
await page.evaluate(() => { window.__es.persist = () => {}; localStorage.clear(); });
await start();
await watchToasts();
await page.evaluate(() => {
  const g = window.__es;
  g.eventTimer = 1e9;
  for (const k of ['@carry', '@stock', '@serve', '@cash', '@beans', '@dough', '@bread', '@produce']) g.save.flags[k] = true;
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
  await page.evaluate((x) => { const g = window.__es; g.player.x = x; g.player.z = 1.7; g.stage.snapTo(x, 1.7); }, from);
  await page.evaluate(() => { const g = window.__es; g.bot = () => { const c = Math.cos(g.stage.yaw), s = Math.sin(g.stage.yaw); g.input.x = c; g.input.y = -s; }; });
  await gameWait(seconds);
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
check('the barrier stops the player at the end of the first street', stopped < 77.05 && stopped > 75, `x ${stopped.toFixed(2)}`);
await shot('c-gate-closed');
await page.click('[data-open="map"]');
await page.waitForTimeout(450);
const lockedMap = await page.evaluate(() => {
  const d = [...document.querySelectorAll('.district')].find((e) => /Commercial Street/.test(e.textContent));
  return { locked: d.classList.contains('locked'), text: d.textContent.replace(/\s+/g, ' '), go: [...d.querySelectorAll('[data-act="travel"]')].map((b) => b.disabled) };
});
check('the map shows the district and its shops as locked', lockedMap.locked && /Fresh Basket/.test(lockedMap.text) && /opens with Commercial Street/.test(lockedMap.text) && lockedMap.go.length === 2 && lockedMap.go.every(Boolean), JSON.stringify(lockedMap.go));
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

// ---- 6. weather ---------------------------------------------------------------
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

// ---- 7. map and persistence -------------------------------------------------
await page.click('[data-open="map"]');
await page.waitForTimeout(450);
const map = await page.evaluate(() => {
  const d = [...document.querySelectorAll('.district')].find((e) => /Commercial Street/.test(e.textContent));
  return { all: document.querySelectorAll('.district .row .row-title').length, here: [...d.querySelectorAll('.row-title')].map((e) => e.textContent.trim().replace(/\s+\d\.\d$/, '')),
    locked: d.classList.contains('locked'), chips: [...d.querySelectorAll('.chips span')].map((e) => e.textContent) };
});
check('the map lists both new shops under Commercial Street', map.all === 6 && !map.locked && map.here.join() === 'Fresh Basket,Polar Scoop' && map.chips.includes('Car Wash'), JSON.stringify(map));
await page.evaluate(() => document.querySelector('.sheet-body').scrollTo(0, 9999));
await page.waitForTimeout(200);
await shot('c-map');
await page.click('.sheet-close');
await page.evaluate(() => { const g = window.__es; delete g.persist; g.persist(); });
await start();
const re = await page.evaluate(() => {
  const g = window.__es;
  return { owned: g.sites.filter((s) => s.owned).length, weather: g.weather, open: g.districtOpen('commercial'), x: Math.round(g.player.x),
    wall: g.street.obstacles.some((o) => o.x0 === 150 && o.z1 === 6) };
});
check('the district, both shops and the weather survive a reload', re.owned === 6 && re.weather === 'heat' && re.open && re.wall && re.x > 100, JSON.stringify(re));

check('no console errors', errors.length === 0, errors.slice(0, 5).join(' | '));
console.log(`\n${count - failed}/${count} checks passed`);
await browser.close();
process.exit(failed ? 1 : 0);
