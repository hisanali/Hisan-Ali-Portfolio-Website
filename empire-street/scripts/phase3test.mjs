// Checks for the Phase 3 features: pizzeria, bakery, street events, shop styles, daily
// challenges, achievements and the v1 -> v2 save migration.
// Usage: node scripts/phase3test.mjs [shotDir]   (dev or preview server must be running)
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
  await page.waitForFunction(([s, n]) => window.__es.save.stats.playTime - s >= n, [start, seconds], { timeout: 180_000, polling: 250 });
};
const start = async (query = '') => {
  await page.goto(new URL(query || '?world=street', url).href);
  await page.waitForFunction(() => window.__es && !document.querySelector('.boot-play')?.disabled);
  await page.click('.boot-play');
  await page.waitForTimeout(400);
};

// ---- 1. a v1 save from the previous build still loads ----------------------
await page.goto(new URL('?world=street', url).href);
await page.waitForFunction(() => window.__es);
await page.evaluate(() => {
  window.__es.persist = () => {}; // keep the running game from overwriting the planted save
  localStorage.setItem('empire-street-save', JSON.stringify({
    v: 1, cash: 4321, lifetime: 9000, level: 3, xp: 2, day: 2, clock: 0.4, lastSeen: Date.now(), pos: { x: 6, z: 2 },
    playerUp: { playerSpeed: 1 }, flags: { '@carry': true, '@stock': true, '@serve': true, '@cash': true },
    settings: { music: false, sfx: false, haptics: false },
    missions: { active: [], done: 4, nextId: 9 },
    stats: { served: 55, collected: 9000, carried: 30, cleaned: 2, vip: 0, playTime: 600, upgrades: 3 },
    sites: {
      burger: { owned: true, unlocked: { grill1: true, table1: true }, paid: {}, upgrades: {}, staff: {}, rating: 4.1, cashPiles: {}, stock: {}, accrued: 0,
        stats: { revenue: 9000, costs: 100, served: 55, angry: 1, dayRevenue: 0, dayCosts: 0, lastDayProfit: 0 } },
      coffee: { owned: false, unlocked: {}, paid: {}, upgrades: {}, staff: {}, rating: 3.6, cashPiles: {}, stock: {}, accrued: 0,
        stats: { revenue: 0, costs: 0, served: 0, angry: 0, dayRevenue: 0, dayCosts: 0, lastDayProfit: 0 } },
    },
  }));
});
await start();
const mig = await page.evaluate(() => {
  const s = window.__es.save;
  return { v: s.v, cash: s.cash, served: s.stats.served, grill: !!s.sites.burger.unlocked.grill1, pizza: !!s.sites.pizza, bakery: !!s.sites.bakery,
    style: s.sites.burger.style, daily: s.daily.tasks.length, ach: Object.keys(s.achievements).length, wasted: s.sites.burger.stats.wasted, deliveries: s.stats.deliveries };
});
check('v1 save migrates to v2 and keeps progress', mig.v === 2 && mig.cash === 4321 && mig.served === 55 && mig.grill, JSON.stringify(mig));
check('migrated save gains the new businesses and fields', mig.pizza && mig.bakery && mig.style === 0 && mig.daily === 3 && mig.wasted === 0 && mig.deliveries === 0);
check('achievements already earned are granted quietly on load', mig.ach >= 1, `${mig.ach} earned`);

// ---- 2. build everything on a fresh save -----------------------------------
await page.evaluate(() => { window.__es.persist = () => {}; localStorage.clear(); });
await start();
await page.evaluate(() => {
  const g = window.__es;
  g.dateOverride = '2031-03-10';
  g.save.daily.date = '';
  g.refreshDaily();
  for (const k of ['@carry', '@stock', '@serve', '@cash', '@beans', '@dough', '@bread']) g.save.flags[k] = true;
  for (const site of g.sites) {
    if (site.def.district) continue; // Commercial Street has its own test (commercialtest.mjs)
    if (!site.owned) site.unlock('@buy');
    for (let pass = 0; pass < 60 && site.pads.length > 0; pass++) for (const p of [...site.pads]) site.unlock(p.id);
  }
  g.timeScale = 6;
  g.eventTimer = 1e9; // events are started by hand below
});
const built = await page.evaluate(() => window.__es.sites.filter((s) => !s.def.district).map((s) => ({ id: s.def.id, owned: s.owned, pads: s.pads.length, manager: s.hasManager })));
check('all seven businesses on Maple Street, both sides of the road, can be bought and fully built', built.length === 7 && built.every((s) => s.owned && s.pads === 0 && s.manager), JSON.stringify(built));

// ---- 3. pizzeria: dough -> oven chain and scooter deliveries ---------------
await page.evaluate(() => window.__es.travel('pizza'));
await gameWait(90);
await shot('p3-pizza');
const pizza = await page.evaluate(() => {
  const g = window.__es;
  const s = g.sites.find((x) => x.def.id === 'pizza');
  return { served: s.save.stats.served, deliveries: g.save.stats.deliveries, revenue: Math.round(s.save.stats.revenue), est: Math.round(s.estimateProfit() * 60),
    doughUsed: s.producers.filter((p) => p.def.input).some((p) => p.out.count > 0 || p.buffer > 0 || p.inp.count > 0), scooters: s.cars.length, rating: s.save.rating };
});
check('pizzeria serves customers from the dough -> oven chain', pizza.served >= 5 && pizza.doughUsed, JSON.stringify(pizza));
check('scooter riders collect delivery orders at the hatch', pizza.deliveries >= 1, `${pizza.deliveries} deliveries`);
check('pizzeria has a positive automation estimate', pizza.est > 0, `$${pizza.est}/min`);

// ---- 4. bakery: batches, multi-rack shopping, checkout-only till, stale stock
await page.evaluate(() => window.__es.travel('bakery'));
await gameWait(90);
await shot('p3-bakery');
const bakery = await page.evaluate(() => {
  const g = window.__es;
  const s = g.sites.find((x) => x.def.id === 'bakery');
  const st = s.save.stats;
  return { served: st.served, revenue: Math.round(st.revenue), perSale: Math.round(st.revenue / Math.max(1, st.served)), est: Math.round(s.estimateProfit() * 60),
    shelves: s.shelves.map((x) => x.pile.count), wasted: st.wasted, angry: st.angry };
});
check('bakery sells from self-service racks through the till', bakery.served >= 5 && bakery.revenue > 0, JSON.stringify(bakery));
check('bakery baskets hold several items (average sale above one loaf)', bakery.perSale > 420, `$${bakery.perSale} per sale`);
const stale = await page.evaluate(async () => {
  const g = window.__es;
  const s = g.sites.find((x) => x.def.id === 'bakery');
  const sh = s.shelves.find((x) => x.pile.count > 0);
  if (!sh) return null;
  const before = { wasted: s.save.stats.wasted, count: sh.pile.count, costs: s.save.stats.costs };
  while (sh.ages.length < sh.pile.count) sh.ages.push(0);
  sh.ages[0] = 1e6;
  await new Promise((r) => setTimeout(r, 600));
  return { before, wasted: s.save.stats.wasted, costs: s.save.stats.costs };
});
check('stock left on a rack too long goes stale and is charged as waste', !!stale && stale.wasted === stale.before.wasted + 1 && stale.costs > stale.before.costs, JSON.stringify(stale));

// ---- 5. street events -------------------------------------------------------
const fest = await page.evaluate(() => { const g = window.__es; const ok = g.startEvent('festival'); return { ok, kind: g.event?.kind, t: g.event?.t }; });
await page.waitForTimeout(500);
const chip = await page.evaluate(() => { const e = document.querySelector('.chip.event'); return { hidden: e.hidden, text: e.textContent }; });
check('festival event starts and shows a countdown chip', fest.ok && fest.kind === 'festival' && !chip.hidden && /festival/i.test(chip.text) && /\d+s/.test(chip.text), JSON.stringify(chip));
await shot('p3-event');
await page.evaluate(() => { window.__es.event.t = 0.05; });
await page.waitForTimeout(500);
check('event ends when its timer runs out', await page.evaluate(() => window.__es.event === null && document.querySelector('.chip.event').hidden));
// Baskets differ too much in size for takings per customer to show the rise reliably in a
// short sample, so this reads the multiplier every sale is charged with.
const pay = await page.evaluate(async () => {
  const g = window.__es;
  const s = g.sites.find((x) => x.def.id === 'bakery');
  const before = s.ctx.eventPrice();
  g.startEvent('payday');
  const during = s.ctx.eventPrice();
  g.event.t = 0.05;
  for (let i = 0; i < 40 && g.event; i++) await new Promise((r) => setTimeout(r, 100));
  return { before, during, after: s.ctx.eventPrice() };
});
check('payday raises what customers pay', pay.before === 1 && pay.during > 1.2 && pay.after === 1, JSON.stringify(pay));
await page.waitForTimeout(400);
const critic = await page.evaluate(async () => {
  const g = window.__es;
  const s = g.activeSite;
  const before = { rating: s.save.rating, critics: g.save.stats.critics };
  let ok = false;
  for (let i = 0; i < 40 && !ok; i++) { ok = g.startEvent('critic'); if (!ok) await new Promise((r) => setTimeout(r, 300)); }
  if (!ok) return { ok };
  const spawned = s.customers.some((c) => c.critic);
  const t0 = performance.now();
  while (g.event && performance.now() - t0 < 60_000) await new Promise((r) => setTimeout(r, 200));
  return { ok, spawned, ended: g.event === null, ratingBefore: before.rating, rating: s.save.rating, critics: g.save.stats.critics - before.critics };
});
check('a food critic visits and leaves a verdict', critic.ok && critic.spawned && critic.ended && critic.rating !== critic.ratingBefore, JSON.stringify(critic));

// ---- 6. shop styles ---------------------------------------------------------
const style = await page.evaluate(() => {
  const g = window.__es;
  const s = g.sites.find((x) => x.def.id === 'bakery');
  g.save.level = 3;
  g.setStyle('bakery', 1);
  const lockedStays = s.save.style === 0;
  g.save.level = 12;
  g.setStyle('bakery', 3);
  return { lockedStays, style: s.save.style, trim: s.theme.wallTrim, base: s.def.theme.wallTrim, wall: s.theme.wall === s.def.theme.wall };
});
check('styles are level-gated and repaint the shop', style.lockedStays && style.style === 3 && style.trim !== style.base && style.wall, JSON.stringify(style));
await page.waitForTimeout(700);
await shot('p3-style');
await page.click('[data-open="upgrades"]');
await page.waitForTimeout(450);
const sw = await page.evaluate(() => ({ n: document.querySelectorAll('.swatch').length, on: document.querySelector('.swatch.on span')?.textContent, locked: document.querySelectorAll('.swatch:disabled').length }));
check('upgrades sheet lists the styles with the active one marked', sw.n === 6 && sw.on === 'Bubblegum' && sw.locked === 2, JSON.stringify(sw));
await page.evaluate(() => document.querySelector('.sheet-body').scrollTo(0, 9999));
await page.waitForTimeout(200);
await shot('p3-styles-sheet');
await page.click('.swatch[data-id="2"]');
await page.waitForTimeout(300);
check('tapping a swatch applies that style', await page.evaluate(() => window.__es.sites.find((x) => x.def.id === 'bakery').save.style) === 2);
await page.click('.sheet-close');
await page.waitForTimeout(350);

// ---- 7. daily challenges ----------------------------------------------------
const d0 = await page.evaluate(() => { const d = window.__es.save.daily; return { date: d.date, n: d.tasks.length, types: d.tasks.map((t) => t.type), streak: d.streak }; });
check('three daily challenges are rolled for the day', d0.date === '2031-03-10' && d0.n === 3 && new Set(d0.types).size === 3, JSON.stringify(d0));
await page.evaluate(() => { const g = window.__es; for (const t of g.save.daily.tasks) t.progress = t.target; g.track('none', 0); });
await page.click('[data-open="missions"]');
await page.waitForTimeout(450);
await shot('p3-missions-sheet');
const cashBefore = await page.evaluate(() => window.__es.save.cash);
for (let i = 0; i < 3; i++) { await page.click('button[data-act="daily"]:not(:disabled)', { force: true }); await page.waitForTimeout(200); }
const d1 = await page.evaluate(() => { const g = window.__es; const d = g.save.daily; return { cash: g.save.cash, claimed: d.tasks.filter((t) => t.claimed).length, streak: d.streak, lastFull: d.lastFull, dailies: g.save.stats.dailies }; });
check('claiming all three pays out and starts a streak', d1.claimed === 3 && d1.streak === 1 && d1.lastFull === '2031-03-10' && d1.cash > cashBefore && d1.dailies === 3, JSON.stringify({ ...d1, cashBefore }));
const d2 = await page.evaluate(() => {
  const g = window.__es;
  g.dateOverride = '2031-03-11';
  g.refreshDaily();
  const next = { date: g.save.daily.date, streak: g.save.daily.streak, fresh: g.save.daily.tasks.every((t) => !t.claimed && t.progress === 0) };
  g.dateOverride = '2031-03-14';
  g.refreshDaily();
  return { next, afterGap: g.save.daily.streak };
});
check('a new day rolls new challenges; the streak survives one day and resets after a gap', d2.next.date === '2031-03-11' && d2.next.streak === 1 && d2.next.fresh && d2.afterGap === 0, JSON.stringify(d2));

// ---- 8. achievements --------------------------------------------------------
await page.evaluate(() => { const g = window.__es; g.save.stats.served = Math.max(g.save.stats.served, 100); });
await page.waitForTimeout(2500);
const ach = await page.evaluate(() => ({ earned: Object.keys(window.__es.save.achievements), rows: document.querySelectorAll('.ach').length, got: document.querySelectorAll('.ach.got').length }));
check('achievements unlock from play and are listed in the missions sheet', ach.earned.includes('served100') && ach.earned.includes('own4') && ach.rows >= 20 && ach.got === ach.earned.length, JSON.stringify({ earned: ach.earned.length, rows: ach.rows, got: ach.got }));
await page.evaluate(() => document.querySelector('.sheet-body').scrollTo(0, 9999));
await page.waitForTimeout(200);
await shot('p3-achievements');
await page.click('.sheet-close');
await page.waitForTimeout(350);

// ---- 9. map and persistence -------------------------------------------------
await page.click('[data-open="map"]');
await page.waitForTimeout(450);
const map = await page.evaluate(() => [...document.querySelectorAll('.district .row .row-title')].map((e) => e.textContent.trim().replace(/\s+\d\.\d$/, '')));
const shops = map.filter((n) => n !== 'Beach entrance' && n !== 'Picnic for two');
check('world map lists the businesses of the first street, the far side tagged "across the road"',
  ['Patty Palace', 'Bean Scene', 'Crust & Co.', 'Golden Crumb', 'Lucky Noodle across the road', 'Pixel Arcade across the road', 'Pearl Tea across the road'].every((n, i) => shops[i]?.startsWith(n))
  && shops.length === 21, JSON.stringify(map));
await shot('p3-map');
await page.click('.sheet-close');
await page.evaluate(() => window.__es.persist());
await start();
const re = await page.evaluate(() => {
  const g = window.__es;
  return { owned: g.sites.filter((s) => s.owned).length, style: g.sites.find((x) => x.def.id === 'bakery').save.style, ach: Object.keys(g.save.achievements).length, v: g.save.v };
});
check('everything survives a reload', re.owned === 7 && re.style === 2 && re.ach >= 5 && re.v === 2, JSON.stringify(re));

check('no console errors', errors.length === 0, errors.slice(0, 5).join(' | '));
console.log(`\n${count - failed}/${count} checks passed`);
await browser.close();
process.exit(failed ? 1 : 0);
