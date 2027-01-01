// Checks for the Beachfront: the third district gate, the cinema's tickets, showtimes and
// seats, the gym's machines and members, and regional managers.
// Usage: node scripts/beachtest.mjs [shotDir]   (dev or preview server must be running)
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
const stand = (id, dz = -3.2) => page.evaluate(([id, dz]) => {
  const g = window.__es;
  const s = g.sites.find((x) => x.def.id === id);
  const door = s.def.shell.door;
  g.player.x = s.x0 + (door[0] + door[1]) / 2; g.player.z = dz; g.stage.snapTo(g.player.x, dz);
}, [id, dz]);
/** Fills every counter, shelf and machine tray so that nothing runs out during a check. */
const stockUp = (id) => page.evaluate((id) => {
  const s = window.__es.sites.find((x) => x.def.id === id);
  for (const v of s.services) for (const pile of v.stock.values()) pile.setCount(v.cap);
  for (const v of s.shelves) v.pile.setCount(v.def.cap);
}, id);

// ---- 1. the Beachfront is closed until $1.5B has been earned ------------------
await page.goto(new URL('?world=street', url).href);
await page.waitForFunction(() => window.__es);
await page.evaluate(() => { window.__es.persist = () => {}; localStorage.clear(); });
await start();
await watchToasts();
await page.evaluate(() => {
  const g = window.__es;
  g.eventTimer = 1e9;
  for (const k of ['carry', 'stock', 'serve', 'cash', 'beans', 'dough', 'bread', 'produce', 'soap', 'fuel', 'tee', 'parts', 'phone']) g.save.flags['@' + k] = true;
  g.save.lifetime = 1_200_000_000;
  g.save.cash = 50_000_000_000;
  g.save.level = 18;
  g.save.settings.music = false; g.save.settings.sfx = false;
  g.save.weather = { kind: 'sunny', t: 90000 };
  g.timeScale = 3;
});
for (const id of ['coffee', 'pizza', 'bakery', 'supermarket', 'icecream', 'carwash', 'petrol', 'fashion']) await buildOut(id);
await page.evaluate(() => { const g = window.__es; const s = g.sites.find((x) => x.def.id === 'burger'); for (let pass = 0; pass < 60 && s.pads.length > 0; pass++) for (const p of [...s.pads]) s.unlock(p.id); });
await page.evaluate(() => { const g = window.__es; g.sites.find((x) => x.def.id === 'electronics').unlock('@buy'); g.travel('electronics'); });
await gameWait(1);
const closed = await page.evaluate(() => {
  const g = window.__es;
  const cinema = g.sites.find((x) => x.def.id === 'cinema');
  return { open: g.districtOpen('beach'), wall: g.street.obstacles.some((o) => o.x0 === 233 && o.z1 === 6), label: g.gateLabels()[2], buy: cinema.buyAvailable(), owned: cinema.owned };
});
check('the Beachfront is closed at first, behind a third gate', !closed.open && /1\.50?B/.test(closed.label) && !closed.buy && !closed.owned, JSON.stringify(closed));
const stopped = await walkEast(228, 5);
check('the pavement runs on past the closed gate on foot; only the shops there stay shut', stopped > 236, `x=${stopped.toFixed(1)}`);

// ---- 2. it opens at $1.5B ------------------------------------------------------
await page.evaluate(() => { window.__es.save.lifetime = 1_500_000_000; });
await gameWait(1);
const opened = await page.evaluate(() => {
  const g = window.__es;
  const cinema = g.sites.find((x) => x.def.id === 'cinema');
  return { open: g.districtOpen('beach'), wall: g.street.obstacles.some((o) => o.x0 === 290 && o.z1 === 6), buy: cinema.buyAvailable() };
});
check('earning $1.5B opens the Beachfront', opened.open && await seenToast(/Beachfront is open/), JSON.stringify(opened));
check('the cinema is not for sale until the electronics store has a laptop table', !opened.buy);
const through = await walkEast(230, 5);
check('the player can now walk through the gate', through > 238, `x=${through.toFixed(1)}`);
await shot('b-gate');
await buildOut('electronics');
await gameWait(1);

// ---- 3. cinema: tickets --------------------------------------------------------
const forSale = await page.evaluate(() => {
  const g = window.__es;
  const cinema = g.sites.find((x) => x.def.id === 'cinema');
  const gym = g.sites.find((x) => x.def.id === 'gym');
  return { cinema: cinema.buyAvailable(), gym: gym.buyAvailable() };
});
check('the cinema is for sale next, and the gym only after it', forSale.cinema && !forSale.gym, JSON.stringify(forSale));
await page.evaluate(() => { const g = window.__es; g.sites.find((x) => x.def.id === 'cinema').unlock('@buy'); g.travel('cinema'); });
await gameWait(1);
const fresh = await page.evaluate(() => {
  const g = window.__es;
  const s = g.sites.find((x) => x.def.id === 'cinema');
  const box = s.services.find((v) => v.def.id === 'boxoffice');
  const lines = new Set();
  let tickets = 0;
  for (let i = 0; i < 300; i++) { const o = s.makeOrder(box).order; for (const l of o) lines.add(l.product); if (o.some((l) => l.product === 'ticket' && l.need >= 1)) tickets++; }
  return {
    owned: s.owned, open: s.def.stations.filter((d) => s.stationOpen(d)).map((d) => d.id), lines: [...lines], tickets,
    seats: s.tables[0].seats.length, facing: s.tables[0].seats.every((x) => Math.abs(x.rot - Math.PI) < 1e-6), screen: s.extras.has('screen'),
  };
});
check('a new cinema has a ticket printer, a box office, one row of seats and a screen', fresh.owned && fresh.open.join() === 'printer,boxoffice,rowA1' && fresh.seats === 3 && fresh.facing && fresh.screen, JSON.stringify(fresh));
check('every customer buys a ticket, and nobody asks for snacks the cinema cannot make yet', fresh.tickets === 300 && fresh.lines.join() === 'ticket', JSON.stringify(fresh.lines));
await buildOut('cinema');
await gameWait(1);
const menu = await page.evaluate(() => {
  const g = window.__es;
  const s = g.sites.find((x) => x.def.id === 'cinema');
  const box = s.services.find((v) => v.def.id === 'boxoffice');
  const seen = { ticket: 0, popcorn: 0, soda: 0 };
  let tickets = 0;
  for (let i = 0; i < 400; i++) { const o = s.makeOrder(box).order; for (const l of o) seen[l.product] += l.need; if (o.some((l) => l.product === 'ticket')) tickets++; }
  return { seen, tickets, rows: s.tables.filter((t) => s.stationOpen(t.def)).length, staff: s.staff.length, manager: s.hasManager };
});
check('with the machines in, customers add popcorn and soda to their ticket', menu.tickets === 400 && menu.seen.popcorn > 100 && menu.seen.soda > 80 && menu.rows === 6 && menu.manager, JSON.stringify(menu));

const programme = await page.evaluate(() => {
  const g = window.__es, s = g.sites.find(site => site.def.id === 'cinema'), board = s.shell.cinemaProgramme;
  return [0, 24, 80, 160, 184, 240].map(seconds => {
    s.drawEquipment(g.time, seconds, false);
    const visible = name => board.getObjectByName(name).visible;
    return [s.film.feature, visible('title-coast'), visible('title-express'), visible('doors-open'), visible('in-session')];
  });
});
const coastOpen = ['coast', true, false, true, false], expressOpen = ['express', false, true, true, false];
check('the lobby and screen agree for both matinees, the evening feature and the next day',
  JSON.stringify(programme) === JSON.stringify([coastOpen, ['coast', true, false, false, true], coastOpen, expressOpen, ['express', false, true, false, true], coastOpen]), JSON.stringify(programme));

// ---- 4. cinema: showtimes ------------------------------------------------------
const shows = await page.evaluate(() => {
  const g = window.__es;
  const s = g.sites.find((x) => x.def.id === 'cinema');
  const sh = s.def.shows;
  g.save.clock = 2 / 240;
  const doors = { left: s.showCountdown(), rate: s.trafficRate() };
  g.save.clock = 50 / 240;
  const lull = { left: s.showCountdown(), rate: s.trafficRate() };
  return { doors, lull, ratio: doors.rate / lull.rate, want: sh.boost / sh.lull };
});
check('customers arrive much faster while the doors are open than between shows', shows.doors.left === 0 && Math.abs(shows.lull.left - 30) < 0.01 && Math.abs(shows.ratio - shows.want) < 0.01, JSON.stringify(shows));
await stand('cinema');
await page.evaluate(() => { window.__es.save.clock = 76 / 240; window.__toasts.length = 0; });
await gameWait(6);
check('a toast announces that the doors have opened', await seenToast(/Doors are open at Starlight Cinema/));

// ---- 5. cinema: watching the film ----------------------------------------------
await stockUp('cinema');
await page.evaluate(() => { const g = window.__es; g.save.clock = 0; g.sites.find((x) => x.def.id === 'cinema').save.rating = 5; });
await page.waitForFunction(() => {
  const s = window.__es.sites.find((x) => x.def.id === 'cinema');
  return s.customers.some((c) => c.state === 'eat' && c.sitting && c.table?.def.model === 'seats');
}, null, { timeout: 180_000, polling: 100 });
const watching = await page.evaluate(() => {
  const s = window.__es.sites.find((x) => x.def.id === 'cinema');
  const c = s.customers.find((x) => x.state === 'eat');
  return { rot: c.rot, sitting: c.sitting, seat: c.seatHigh, holding: c.stack.count, left: c.eatT };
});
check('filmgoers sit in a row facing the screen with their snacks', Math.abs(watching.rot - Math.PI) < 0.01 && watching.sitting && watching.seat > 0.3 && watching.holding >= 1 && watching.left > 5, JSON.stringify(watching));
await shot('b-cinema');
await stockUp('cinema');
await page.waitForFunction(() => window.__es.save.stats.films >= 3, null, { timeout: 240_000, polling: 250 });
await gameWait(8);
const after = await page.evaluate(() => {
  const g = window.__es;
  const s = g.sites.find((x) => x.def.id === 'cinema');
  return { films: g.save.stats.films, cleaned: g.save.stats.cleaned, tips: s.tables.reduce((n, t) => n + t.tip.amount, 0) + s.save.stats.revenue, served: s.save.stats.served, est: Math.round(s.estimateProfit() * 60) };
});
check('they leave a tip and rubbish behind, and the usher clears up', after.films >= 3 && after.cleaned >= 1 && after.tips > 0, JSON.stringify(after));
check('a fully staffed cinema is estimated to earn millions a minute', after.est > 4_000_000, `$${after.est}/min`);

// ---- 6. gym: day passes and machines -------------------------------------------
const gymSale = await page.evaluate(() => window.__es.sites.find((x) => x.def.id === 'gym').buyAvailable());
check('the gym is for sale once the cinema has its street window', gymSale);
await page.evaluate(() => { const g = window.__es; g.sites.find((x) => x.def.id === 'gym').unlock('@buy'); g.travel('gym'); });
await gameWait(1);
const gymFresh = await page.evaluate(() => {
  const g = window.__es;
  const s = g.sites.find((x) => x.def.id === 'gym');
  const desk = s.services.find((v) => v.def.id === 'desk');
  const lines = new Set();
  for (let i = 0; i < 200; i++) for (const l of s.makeOrder(desk).order) lines.add(l.product);
  return { open: s.def.stations.filter((d) => s.stationOpen(d)).map((d) => d.id), lines: [...lines], cap: s.memberCap(), members: s.members, towels: s.tables[0].trash.kind };
});
check('a new gym has a laundry, a front desk and one treadmill, with room for ten members', gymFresh.open.join() === 'washer,desk,tread1' && gymFresh.lines.join() === 'pass' && gymFresh.cap === 10 && gymFresh.members === 0, JSON.stringify(gymFresh));
await buildOut('gym');
await gameWait(1);
const gymFull = await page.evaluate(() => {
  const g = window.__es;
  const s = g.sites.find((x) => x.def.id === 'gym');
  const desk = s.services.find((v) => v.def.id === 'desk');
  const bar = s.services.find((v) => v.def.id === 'juicebar');
  const d = new Set();
  const b = new Set();
  let passes = 0;
  for (let i = 0; i < 300; i++) { const o = s.makeOrder(desk).order; for (const l of o) d.add(l.product); if (o.some((l) => l.product === 'pass')) passes++; }
  for (let i = 0; i < 100; i++) for (const l of s.makeOrder(bar).order) b.add(l.product);
  return { desk: [...d].sort(), bar: [...b], passes, cap: s.memberCap(), machines: s.tables.map((t) => t.def.model) };
});
check('the desk sells a pass to everyone and smoothies to some; the juice window sells only smoothies',
  gymFull.passes === 300 && gymFull.desk.join() === 'pass,smoothie' && gymFull.bar.join() === 'smoothie', JSON.stringify(gymFull));
check('seven machines make room for seventy members', gymFull.cap === 70 && gymFull.machines.filter((m) => m === 'treadmill').length === 3 && gymFull.machines.filter((m) => m === 'weights').length === 4);

await stand('gym');
await stockUp('gym');
await page.evaluate(() => { window.__es.sites.find((x) => x.def.id === 'gym').save.rating = 5; });
await page.waitForFunction(() => {
  const s = window.__es.sites.find((x) => x.def.id === 'gym');
  return s.customers.some((c) => c.state === 'eat' && c.jog && c.table?.def.model === 'treadmill');
}, null, { timeout: 240_000, polling: 100 });
const runner = await page.evaluate(() => {
  const s = window.__es.sites.find((x) => x.def.id === 'gym');
  const c = s.customers.find((x) => x.state === 'eat' && x.jog);
  return { sitting: c.sitting, stride: c.stride, holding: c.stack.count, rot: c.rot };
});
check('a visitor runs on the treadmill, hands free', !runner.sitting && runner.stride > 0.5 && runner.holding === 0, JSON.stringify(runner));
await shot('b-gym');
await stockUp('gym');
await page.waitForFunction(() => {
  const s = window.__es.sites.find((x) => x.def.id === 'gym');
  return s.customers.some((c) => c.state === 'eat' && c.curling && c.sitting && c.table?.def.model === 'weights' && !c.table.workout.moving.visible);
}, null, { timeout: 240_000, polling: 100 });
check('a seated lifter takes the dumbbells off the rack while curling', true);

// ---- 7. gym: members -----------------------------------------------------------
await stockUp('gym');
await page.waitForFunction(() => window.__es.sites.find((x) => x.def.id === 'gym').members >= 2, null, { timeout: 300_000, polling: 250 });
await gameWait(6);
const joined = await page.evaluate(() => {
  const g = window.__es;
  const s = g.sites.find((x) => x.def.id === 'gym');
  return { members: s.members, towels: s.tables.reduce((n, t) => n + t.trash.count, 0), cleaned: g.save.stats.cleaned };
});
check('visitors who enjoyed their workout join as members', joined.members >= 2, JSON.stringify(joined));
const fees = await page.evaluate(() => {
  const g = window.__es;
  const s = g.sites.find((x) => x.def.id === 'gym');
  window.__toasts.length = 0;
  s.save.members = 40; s.save.rating = 4.5;
  const without = (() => { s.save.members = 0; const e = s.estimateProfit(); s.save.members = 40; return e; })();
  const withThem = s.estimateProfit();
  const cash = g.save.cash;
  g.newDay();
  const paid = g.save.cash - cash;
  // a poor rating costs members
  s.save.rating = 2;
  g.newDay();
  const churned = s.members;
  s.save.rating = 4.5;
  return { fee: s.memberFee(), paid, want: 40 * s.memberFee(), churned, perSec: withThem - without, wantPerSec: (40 * s.memberFee()) / 240 };
});
check('every member pays the fee each morning', Math.abs(fees.paid - fees.want) < 2 && fees.fee >= 500_000 && await seenToast(/40 members paid/), JSON.stringify(fees));
check('a badly rated gym loses a tenth of its members overnight', fees.churned === 36, `members=${fees.churned}`);
check('member fees count towards what the gym is estimated to earn', Math.abs(fees.perSec - fees.wantPerSec) < 1, JSON.stringify({ perSec: fees.perSec, want: fees.wantPerSec }));
const drift = await page.evaluate(() => {
  const g = window.__es;
  const s = g.sites.find((x) => x.def.id === 'gym');
  g.travel('burger');
  s.save.members = 36;
  g.newDay();
  return { active: s.active, members: s.members };
});
check('a managed gym keeps signing people up while the player is elsewhere', !drift.active && drift.members === 43, JSON.stringify(drift));

// ---- 8. regional managers ------------------------------------------------------
const region = await page.evaluate(() => {
  const g = window.__es;
  const beach = { district: 'beach', title: 'x', cost: 0 };
  const gym = g.sites.find((x) => x.def.id === 'gym');
  const before = { st: g.regionalState(beach), away: g.awayEfficiency(gym.def), off: g.offlineEfficiency(gym.def), income: g.awayIncome() };
  // Without a manager at the gym the district is not ready for one.
  const mgr = gym.def.staff.find((x) => x.role === 'manager').id;
  gym.save.unlocked[mgr] = false;
  const blocked = g.regionalState(beach).ready;
  gym.save.unlocked[mgr] = true;
  const cash = g.save.cash;
  g.hireRegional('beach');
  const after = { st: g.regionalState(beach), away: g.awayEfficiency(gym.def), off: g.offlineEfficiency(gym.def), income: g.awayIncome(), spent: cash - g.save.cash };
  const burger = g.sites.find((x) => x.def.id === 'burger');
  return { before, blocked, after, other: g.awayEfficiency(burger.def) };
});
check('a district is ready for a regional manager once every business in it has its own manager', region.before.st.ready && !region.before.st.hired && region.before.st.total === 2 && !region.blocked, JSON.stringify(region.before.st) + ' blocked=' + region.blocked);
check('hiring one raises what that district earns while the player is away', region.after.st.hired && region.after.spent === 900_000_000 && region.before.away === 0.6 && region.after.away === 0.9 && region.before.off === 0.45 && region.after.off === 0.7 && region.after.income > region.before.income && region.other === 0.6,
  JSON.stringify({ spent: region.after.spent, away: [region.before.away, region.after.away], income: [Math.round(region.before.income), Math.round(region.after.income)], other: region.other }));
await page.click('[data-open="map"]');
await page.waitForTimeout(450);
const mapRows = await page.evaluate(() => {
  const rows = [...document.querySelectorAll('[data-act="regional"]')].map((b) => ({ id: b.dataset.id, text: b.textContent.trim(), off: b.disabled }));
  const d = [...document.querySelectorAll('.district')].find((e) => /Beachfront/.test(e.querySelector('b').textContent));
  return { rows, all: [...document.querySelectorAll('.district .row .row-title')].filter((e) => !/Beach entrance|Picnic for two/.test(e.textContent)).length, here: [...d.querySelectorAll('.row-title')].map((e) => e.textContent.trim().replace(/\s+\d\.\d$/, '')).filter((n) => !/Beach entrance|Picnic for two/.test(n)), locked: d.classList.contains('locked'), members: /43 of 70 members/.test(d.textContent), doors: /Doors (are open|open in)/.test(d.textContent) };
});
check('the map lists four regional managers, the Beachfront one hired', mapRows.rows.length === 4 && /Hired/.test(mapRows.rows.find((r) => r.id === 'beach').text) && /Hire/.test(mapRows.rows[0].text) && !mapRows.rows[0].off, JSON.stringify(mapRows.rows));
check('the map lists the cinema and the gym, with showtimes and members', mapRows.all === 21 && !mapRows.locked && mapRows.here.join() === 'Starlight Cinema,Iron Tide Gym' && mapRows.members && mapRows.doors, JSON.stringify({ all: mapRows.all, here: mapRows.here, members: mapRows.members, doors: mapRows.doors }));
await page.evaluate(() => { const b = document.querySelector('.sheet-body'); const sec = [...b.querySelectorAll('.section')].find((x) => x.textContent.includes('Regional')); if (sec) b.scrollTop = sec.offsetTop - 60; });
await shot('b-map');
await page.evaluate(() => document.querySelector('[data-act="regional"][data-id="downtown"]').click());
await page.waitForTimeout(300);
const tapped = await page.evaluate(() => ({ hired: !!window.__es.save.regional.downtown, toast: window.__toasts.some((t) => /Downtown Director hired/.test(t)) }));
check('tapping Hire on the map hires that district\'s manager', tapped.hired && tapped.toast, JSON.stringify(tapped));
await page.click('.sheet-close');

// ---- 9. contracts, achievements and persistence --------------------------------
const deals = await page.evaluate(() => {
  const g = window.__es;
  const cinema = g.sites.find((x) => x.def.id === 'cinema');
  const gym = g.sites.find((x) => x.def.id === 'gym');
  const before = { cost: cinema.costMult, traffic: gym.trafficMult };
  for (const id of ['moviesnack', 'trailers', 'fruitrun', 'clubkit']) g.signContract(id);
  return { before, after: { cost: cinema.costMult, traffic: gym.trafficMult }, signed: ['moviesnack', 'trailers', 'fruitrun', 'clubkit'].every((id) => g.save.contracts[id]) };
});
check('four new supply contracts reach the cinema and the gym', deals.signed && deals.after.cost < deals.before.cost && deals.after.traffic > deals.before.traffic, JSON.stringify(deals));
await page.evaluate(() => { window.__es.save.stats.films = 300; window.__es.sites.find((x) => x.def.id === 'gym').save.members = 50; });
await page.waitForFunction(() => { const a = window.__es.save.achievements; return a.own12 && a.films300 && a.members50; }, null, { timeout: 120_000, polling: 250 }).catch(() => {});
const ach = await page.evaluate(() => { const a = window.__es.save.achievements; return { own12: !!a.own12, films300: !!a.films300, members50: !!a.members50 }; });
check('owning twelve businesses, seating 300 filmgoers and signing 50 members are achievements', ach.own12 && ach.films300 && ach.members50, JSON.stringify(ach));

await page.evaluate(() => { const g = window.__es; g.travel('gym'); delete g.persist; g.persist(); });
await start();
const re = await page.evaluate(() => {
  const g = window.__es;
  const gym = g.sites.find((x) => x.def.id === 'gym');
  return { owned: g.sites.filter((s) => s.owned).length, open: g.districtOpen('beach'), x: Math.round(g.player.x), members: gym.members, regional: g.save.regional,
    wall: g.street.obstacles.some((o) => o.x0 === 290 && o.z1 === 6), films: g.save.stats.films, active: g.activeSite.def.id, away: g.awayEfficiency(gym.def) };
});
check('the Beachfront, its members and its regional manager survive a reload', re.owned === 12 && re.open && re.x > 260 && re.members === 50 && re.regional.beach && re.regional.downtown && re.films >= 300 && re.active === 'gym' && re.away === 0.9, JSON.stringify(re));

check('no console errors', errors.length === 0, errors.slice(0, 5).join(' | '));
console.log(`\n${count - failed}/${count} checks passed`);
await browser.close();
process.exit(failed ? 1 : 0);
