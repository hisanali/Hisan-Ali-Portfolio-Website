// Checks for the Industrial Zone: the fifth district gate, the factory's production line with its
// conveyors, jams and mechanic, lorries at the loading bays, and the warehouse's forklifts, sorters
// and express couriers.
// Usage: node scripts/industrialtest.mjs [shotDir]   (dev or preview server must be running)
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
/** Buys the listed pads in a business, in order. */
const unlock = (id, ids) => page.evaluate(([id, ids]) => {
  const s = window.__es.sites.find((x) => x.def.id === id);
  for (const p of ids) s.unlock(p);
}, [id, ids]);
const stand = (id, dz = -3.2, dx = 0) => page.evaluate(([id, dz, dx]) => {
  const g = window.__es;
  const s = g.sites.find((x) => x.def.id === id);
  const door = s.def.shell.door;
  g.player.x = s.x0 + (door[0] + door[1]) / 2 + dx; g.player.z = dz; g.stage.snapTo(g.player.x, dz);
}, [id, dz, dx]);
/** Puts the player in a machine's zone. */
const standAtMachine = (id, machine) => page.evaluate(([id, machine]) => {
  const g = window.__es;
  const s = g.sites.find((v) => v.def.id === id);
  const p = s.producers.find((v) => v.def.id === machine);
  g.player.x = p.zone.x; g.player.z = p.zone.z; g.stage.snapTo(g.player.x, g.player.z);
}, [id, machine]);
/** Fills every counter so that nothing runs out during a check. */
const stockUp = (id) => page.evaluate((id) => {
  const s = window.__es.sites.find((x) => x.def.id === id);
  for (const v of s.services) for (const pile of v.stock.values()) pile.setCount(v.cap);
}, id);
/** Empties every machine in a business. */
const clearLine = (id) => page.evaluate((id) => {
  const s = window.__es.sites.find((x) => x.def.id === id);
  for (const p of s.producers) { p.out.setCount(0); p.inp?.setCount(0); p.buffer = 0; p.timer = 0; p.jammed = false; p.made = 0; p.jamAt = 1e9; p.beltT = p.beltT.map(() => 0); }
}, id);

// ---- 1. the Industrial Zone is closed until $150B has been earned ---------------------
await page.goto(new URL('?world=street', url).href);
await page.waitForFunction(() => window.__es);
await page.evaluate(() => { window.__es.persist = () => {}; localStorage.clear(); });
await start();
await watchToasts();
await page.evaluate(() => {
  const g = window.__es;
  g.eventTimer = 1e9;
  for (const k of ['carry', 'stock', 'serve', 'cash', 'beans', 'dough', 'bread', 'produce', 'soap', 'fuel', 'tee', 'parts', 'phone', 'ticket', 'pass', 'fruit', 'timber', 'plank', 'keycard']) g.save.flags['@' + k] = true;
  g.save.lifetime = 120_000_000_000;
  g.save.cash = 4_000_000_000_000;
  g.save.level = 30;
  g.save.settings.music = false; g.save.settings.sfx = false;
  g.save.weather = { kind: 'sunny', t: 90000 };
  g.timeScale = 3;
});
for (const id of ['burger', 'coffee', 'pizza', 'bakery', 'supermarket', 'icecream', 'carwash', 'petrol', 'fashion', 'electronics', 'cinema', 'gym', 'furniture']) await buildOut(id);
await page.evaluate(() => { const g = window.__es; g.sites.find((x) => x.def.id === 'hotel').unlock('@buy'); g.travel('hotel'); });
await gameWait(1);
const closed = await page.evaluate(() => {
  const g = window.__es;
  const shop = g.sites.find((x) => x.def.id === 'factory');
  return { open: g.districtOpen('industrial'), wall: g.street.obstacles.some((o) => o.x0 === 351 && o.z1 === 6), label: g.gateLabels()[4], buy: shop.buyAvailable(), owned: shop.owned };
});
check('the Industrial Zone is closed at first, behind a fifth gate', !closed.open && /\$150(\.0)?B/.test(closed.label) && !closed.buy && !closed.owned, JSON.stringify(closed));
const stopped = await walkEast(345, 5);
check('the pavement runs on past the closed gate on foot; only the shops there stay shut', stopped > 354, `x=${stopped.toFixed(1)}`);

// ---- 2. it opens at $150B --------------------------------------------------------------
await page.evaluate(() => { window.__es.save.lifetime = 150_000_000_000; });
await gameWait(1);
const opened = await page.evaluate(() => {
  const g = window.__es;
  return { open: g.districtOpen('industrial'), wall: g.street.obstacles.some((o) => o.x0 === 417 && o.z1 === 6), buy: g.sites.find((x) => x.def.id === 'factory').buyAvailable() };
});
check('earning $150B opens the Industrial Zone', opened.open && await seenToast(/Industrial Zone is open/), JSON.stringify(opened));
check('the factory is not for sale until the hotel has six rooms', !opened.buy);
const through = await walkEast(347, 5);
check('the player can now walk through the gate', through > 357, `x=${through.toFixed(1)}`);
await shot('i-gate');
await buildOut('hotel');
await gameWait(1);
const forSale = await page.evaluate(() => {
  const g = window.__es;
  return { factory: g.sites.find((x) => x.def.id === 'factory').buyAvailable(), warehouse: g.sites.find((x) => x.def.id === 'warehouse').buyAvailable() };
});
check('the factory is for sale next, and the warehouse only after it', forSale.factory && !forSale.warehouse, JSON.stringify(forSale));

// ---- 3. factory: coil to panel to washing machine ------------------------------------
await page.evaluate(() => { const g = window.__es; g.sites.find((x) => x.def.id === 'factory').unlock('@buy'); g.travel('factory'); });
await stand('factory', -1.4);
await gameWait(1);
const fresh = await page.evaluate(() => {
  const s = window.__es.sites.find((x) => x.def.id === 'factory');
  return { owned: s.owned, open: s.def.stations.filter((d) => s.stationOpen(d)).map((d) => d.id), belts: s.beltMeshes.size };
});
check('a new factory has a steel delivery, a press, an appliance line and a trade counter, and no conveyors',
  fresh.owned && fresh.open.join() === 'coilRack,press,applianceLine,tradeCounter' && fresh.belts === 0, JSON.stringify(fresh));
await clearLine('factory');
await page.evaluate(() => {
  const s = window.__es.sites.find((x) => x.def.id === 'factory');
  s.producers.find((p) => p.def.id === 'coilRack').out.setCount(8);
});
// The player carries coils from the delivery pallet to the press.
await standAtMachine('factory', 'coilRack');
await gameWait(2);
await standAtMachine('factory', 'press');
await gameWait(9);
const pressed = await page.evaluate(() => {
  const g = window.__es;
  const s = g.sites.find((x) => x.def.id === 'factory');
  const press = s.producers.find((p) => p.def.id === 'press');
  return { panels: press.out.count + press.buffer, kind: press.out.kind, coil: !!g.save.flags['@coil'], carried: g.player.stack.count };
});
check('the player carries coils to the press and it stamps out panels, three to a coil', pressed.coil && pressed.panels >= 3 && pressed.kind === 'panel', JSON.stringify(pressed));
await page.evaluate(() => { window.__es.player.stack.clear(); });
await clearLine('factory');
await page.evaluate(() => {
  const s = window.__es.sites.find((x) => x.def.id === 'factory');
  s.producers.find((p) => p.def.id === 'applianceLine').inp.setCount(2);
});
await stand('factory', -1.4);
await gameWait(10);
const assembled = await page.evaluate(() => {
  const s = window.__es.sites.find((x) => x.def.id === 'factory');
  const line = s.producers.find((p) => p.def.id === 'applianceLine');
  return { machines: line.out.count, panels: line.inp.count, kind: line.out.kind };
});
check('the appliance line turns each panel into a washing machine', assembled.machines === 2 && assembled.panels === 0 && assembled.kind === 'appliance', JSON.stringify(assembled));

// ---- 4. jams ------------------------------------------------------------------------------
await clearLine('factory');
await page.evaluate(() => {
  const s = window.__es.sites.find((x) => x.def.id === 'factory');
  const press = s.producers.find((p) => p.def.id === 'press');
  press.inp.setCount(4);
  press.made = 0; press.jamAt = 2.5;
  window.__toasts.length = 0;
});
await gameWait(7);
const jam = await page.evaluate(() => {
  const s = window.__es.sites.find((x) => x.def.id === 'factory');
  const press = s.producers.find((p) => p.def.id === 'press');
  return { jammed: press.jammed, out: press.out.count, inp: press.inp.count, targets: s.debugTargets().jams.length, goal: s.goalTarget?.('@repair') ?? null };
});
check('after a run of panels the press jams', jam.jammed && jam.targets === 1, JSON.stringify(jam));
check('the first jam says how to fix it', await seenToast(/Steel Press has jammed/));
await gameWait(5);
const stuck = await page.evaluate(() => {
  const s = window.__es.sites.find((x) => x.def.id === 'factory');
  const press = s.producers.find((p) => p.def.id === 'press');
  return { jammed: press.jammed, out: press.out.count, inp: press.inp.count };
});
check('a jammed press makes nothing', stuck.jammed && stuck.out === jam.out && stuck.inp === jam.inp, JSON.stringify({ before: jam, after: stuck }));
await shot('i-jam');
await standAtMachine('factory', 'press');
await gameWait(2.5);
const fixed = await page.evaluate(() => {
  const g = window.__es;
  const s = g.sites.find((x) => x.def.id === 'factory');
  const press = s.producers.find((p) => p.def.id === 'press');
  return { jammed: press.jammed, repairs: g.save.stats.repairs, flag: !!g.save.flags['@repair'] };
});
check('standing at the jammed press for a moment fixes it', !fixed.jammed && fixed.repairs === 1 && fixed.flag, JSON.stringify(fixed));
await gameWait(4);
const again = await page.evaluate(() => {
  const s = window.__es.sites.find((x) => x.def.id === 'factory');
  return s.producers.find((p) => p.def.id === 'press').out.count;
});
check('once fixed the press runs again', again > stuck.out, `${stuck.out} → ${again}`);

// ---- 5. the mechanic -------------------------------------------------------------------
await unlock('factory', ['clerk', 'mechanic']);
await stand('factory', -1.4, -10);
await gameWait(2);
await page.evaluate(() => {
  const s = window.__es.sites.find((x) => x.def.id === 'factory');
  for (const p of s.producers) p.out.setCount(0);
  const line = s.producers.find((p) => p.def.id === 'applianceLine');
  line.jammed = true;
});
const t0 = await page.evaluate(() => window.__es.save.stats.playTime);
await page.waitForFunction(() => !window.__es.sites.find((x) => x.def.id === 'factory').producers.find((p) => p.def.id === 'applianceLine').jammed, null, { timeout: 120_000, polling: 100 });
const mech = await page.evaluate((t0) => {
  const g = window.__es;
  const s = g.sites.find((x) => x.def.id === 'factory');
  const e = s.staff.find((x) => x.def.role === 'mechanic');
  return { took: g.save.stats.playTime - t0, repairs: g.save.stats.repairs, mechanic: !!e, x: e.x - s.x0, has: s.debugTargets().hasMechanic };
}, t0);
check('a mechanic walks over and fixes a jammed machine with nobody else near it', mech.mechanic && mech.has && mech.repairs === 2 && mech.took < 20, JSON.stringify(mech));

// ---- 6. conveyors -----------------------------------------------------------------------
// The conveyor is bought before anyone who carries steel is hired, so only the belt can move coils.
await page.evaluate(() => { const g = window.__es; g.player.stack.clear(); });
await stand('factory', -1.4);
await unlock('factory', ['beltPress']);
await gameWait(1);
const beltBuilt = await page.evaluate(() => {
  const s = window.__es.sites.find((x) => x.def.id === 'factory');
  const m = s.beltMeshes.get('beltPress');
  m.geometry.computeBoundingBox();
  const box = m.geometry.boundingBox;
  return { belts: s.beltMeshes.size, top: box.max.y, length: box.max.x - box.min.x };
});
check('buying the conveyor builds an overhead belt from the steel delivery to the press', beltBuilt.belts === 1 && beltBuilt.top > 2.4 && beltBuilt.length > 1.8, JSON.stringify(beltBuilt));
await clearLine('factory');
await page.evaluate(() => {
  const s = window.__es.sites.find((x) => x.def.id === 'factory');
  s.producers.find((p) => p.def.id === 'coilRack').out.setCount(8);
});
await gameWait(6);
const belted = await page.evaluate(() => {
  const g = window.__es;
  const s = g.sites.find((x) => x.def.id === 'factory');
  const press = s.producers.find((p) => p.def.id === 'press');
  const rack = s.producers.find((p) => p.def.id === 'coilRack');
  return { pressIn: press.inp.count + press.inp.incoming, made: press.out.count + press.buffer, rack: rack.out.count, carried: g.player.stack.count, haulers: s.staff.filter((e) => e.def.role === 'hauler').length };
});
// The steel pallet keeps refilling itself, so count what reached the press: coils waiting, and three panels for every coil pressed.
check('the conveyor carries coils to the press on its own', belted.haulers === 0 && belted.carried === 0 && belted.pressIn + belted.made / 3 >= 3, JSON.stringify(belted));

// ---- 7. fully built: the loading bay and lorries --------------------------------------
await buildOut('factory');
await gameWait(1);
const full = await page.evaluate(() => {
  const g = window.__es;
  const s = g.sites.find((x) => x.def.id === 'factory');
  const bay = s.services.find((v) => v.def.id === 'truckBay');
  const lines = new Set();
  for (let i = 0; i < 200; i++) for (const l of s.makeOrder(bay).order) lines.add(l.product);
  return {
    machines: s.producers.filter((p) => s.stationOpen(p.def)).length, belts: s.beltMeshes.size, staff: s.staff.length, manager: s.hasManager,
    lines: [...lines].sort(), est: Math.round(s.estimateProfit() * 60),
  };
});
check('fully fitted the factory has five machines, three conveyors and seven staff', full.machines === 5 && full.belts === 3 && full.staff === 7 && full.manager, JSON.stringify(full));
check('lorries at the loading bay order washing machines, gearboxes and robot arms', full.lines.join() === 'appliance,gearbox,robot', JSON.stringify(full.lines));
check('a fully staffed factory is estimated to earn hundreds of millions a minute', full.est > 300_000_000, `$${full.est}/min`);
const downtime = await page.evaluate(() => {
  const s = window.__es.sites.find((x) => x.def.id === 'factory');
  const withMech = s.estimateProfit();
  const keep = s.staff;
  s.staff = keep.filter((e) => e.def.role !== 'mechanic');
  const without = s.estimateProfit();
  s.staff = keep;
  return { withMech: Math.round(withMech * 60), without: Math.round(without * 60) };
});
check('the estimates count the time jammed machines stand idle, and a mechanic cuts it', downtime.withMech > downtime.without * 1.1, JSON.stringify(downtime));
await stand('factory', 2.2, -12);
await stockUp('factory');
await page.evaluate(() => { window.__es.sites.find((x) => x.def.id === 'factory').save.rating = 5; });
await page.waitForFunction(() => {
  const s = window.__es.sites.find((x) => x.def.id === 'factory');
  return s.cars.some((c) => c.service.def.id === 'truckBay' && c.atSlot);
}, null, { timeout: 240_000, polling: 100 });
const lorry = await page.evaluate(() => {
  const s = window.__es.sites.find((x) => x.def.id === 'factory');
  const c = s.cars.find((x) => x.service.def.id === 'truckBay');
  c.mesh.geometry.computeBoundingBox();
  const box = c.mesh.geometry.boundingBox;
  return { rider: c.rider, length: box.max.z - box.min.z, height: box.max.y };
});
check('a lorry, bigger than a van, pulls up at the loading bay', lorry.rider === null && lorry.length > 6 && lorry.height > 2.8, JSON.stringify(lorry));
await shot('i-lorry');
const sales0 = await page.evaluate(() => window.__es.sites.find((x) => x.def.id === 'factory').services.find((v) => v.def.id === 'truckBay').sales);
await stockUp('factory');
await page.waitForFunction((n) => window.__es.sites.find((x) => x.def.id === 'factory').services.find((v) => v.def.id === 'truckBay').sales > n, sales0, { timeout: 240_000, polling: 250 });
check('the dispatcher loads the lorry and it pays', true);
await stand('factory', -2);
await gameWait(30);
const running = await page.evaluate(() => {
  const g = window.__es;
  const s = g.sites.find((x) => x.def.id === 'factory');
  return { revenue: s.save.stats.revenue, angry: s.save.stats.angry, repairs: g.save.stats.repairs };
});
check('left to itself, the fitted factory keeps making and selling', running.revenue > 1_000_000_000, JSON.stringify(running));
await shot('i-factory');

// ---- 8. warehouse: pallets in, parcels out ----------------------------------------------
await page.evaluate(() => {
  const s = window.__es.sites.find((x) => x.def.id === 'warehouse');
  window.__whSale = s.buyAvailable();
  s.unlock('@buy');
  window.__es.travel('warehouse');
});
check('the warehouse is for sale once the factory has its loading bay', await page.evaluate(() => window.__whSale));
await stand('warehouse', -1.4);
await gameWait(1);
const wFresh = await page.evaluate(() => {
  const s = window.__es.sites.find((x) => x.def.id === 'warehouse');
  return { open: s.def.stations.filter((d) => s.stationOpen(d)).map((d) => d.id) };
});
check('a new warehouse has an inbound door, a sorter and a collection point', wFresh.open.join() === 'inbound1,sorter1,collection', JSON.stringify(wFresh));
await clearLine('warehouse');
await page.evaluate(() => { window.__es.sites.find((x) => x.def.id === 'warehouse').producers.find((p) => p.def.id === 'sorter1').inp.setCount(1); });
await gameWait(7);
const sorted = await page.evaluate(() => {
  const s = window.__es.sites.find((x) => x.def.id === 'warehouse');
  const sorter = s.producers.find((p) => p.def.id === 'sorter1');
  return { parcels: sorter.out.count, pallets: sorter.inp.count, kind: sorter.out.kind };
});
check('the sorter breaks one pallet into six parcels', sorted.parcels === 6 && sorted.pallets === 0 && sorted.kind === 'parcel', JSON.stringify(sorted));
await unlock('warehouse', ['clerk', 'forklift1']);
await gameWait(1);
const fork = await page.evaluate(() => {
  const s = window.__es.sites.find((x) => x.def.id === 'warehouse');
  const e = s.staff.find((x) => x.def.id === 'forklift1');
  const v = { x: 0, y: 0, z: 0, set(x, y, z) { this.x = x; this.y = y; this.z = z; return this; } };
  e.stackBase(v);
  return { rig: !!e.rig, inScene: !!e.rig?.parent, visible: e.rig?.visible, forks: v.y, carry: e.def.baseCarry };
});
check('the forklift driver drives a forklift and carries pallets on its forks', fork.rig && fork.inScene && fork.visible && fork.forks < 0.3 && fork.carry === 8, JSON.stringify(fork));
await clearLine('warehouse');
await page.evaluate(() => { window.__es.sites.find((x) => x.def.id === 'warehouse').producers.find((p) => p.def.id === 'inbound1').out.setCount(4); });
await page.waitForFunction(() => {
  const s = window.__es.sites.find((x) => x.def.id === 'warehouse');
  const sorter = s.producers.find((p) => p.def.id === 'sorter1');
  return sorter.inp.count + sorter.out.count > 0;
}, null, { timeout: 120_000, polling: 100 });
check('the forklift brings pallets from the inbound door to the sorter', true);
await shot('i-forklift');

// ---- 9. express couriers ----------------------------------------------------------------
await unlock('warehouse', ['runner', 'courierLane', 'courierDispatcher']);
await stand('warehouse', 2.2, -7);
await page.evaluate(() => { window.__es.sites.find((x) => x.def.id === 'warehouse').save.rating = 5; });
const ex0 = await page.evaluate(() => window.__es.save.stats.express);
let sawExpress = false;
for (let i = 0; i < 40 && !sawExpress; i++) {
  await stockUp('warehouse');
  await gameWait(3);
  sawExpress = await page.evaluate(() => window.__es.sites.find((x) => x.def.id === 'warehouse').cars.some((c) => c.express && c.atSlot));
}
check('some couriers come on an express run', sawExpress);
await shot('i-express');
await page.waitForFunction((n) => window.__es.save.stats.express > n, ex0, { timeout: 240_000, polling: 250 }).catch(() => {});
const ex = await page.evaluate(() => {
  const g = window.__es;
  const s = g.sites.find((x) => x.def.id === 'warehouse');
  const lane = s.services.find((v) => v.def.id === 'courierLane');
  const plain = s.priceOf('parcel', lane.def);
  return { express: g.save.stats.express, flag: !!g.save.flags['@express'], plain };
});
check('an express courier loaded in time is counted and pays double', ex.express > ex0 && ex.flag, JSON.stringify(ex));
const late = await page.evaluate(() => {
  // A courier sent off after the deadline is paid the normal price.
  const s = window.__es.sites.find((x) => x.def.id === 'warehouse');
  const lane = s.services.find((v) => v.def.id === 'courierLane');
  const e = lane.def.express;
  const est = s.estimateProfit();
  const keep = lane.def.express;
  lane.def.express = undefined;
  const plain = s.estimateProfit();
  lane.def.express = keep;
  return { within: e.within, bonus: e.bonus, est, plain };
});
check('the estimates count the express bonus', late.est > late.plain && late.bonus === 2 && late.within === 28, JSON.stringify(late));

// ---- 10. the whole warehouse ----------------------------------------------------------
await buildOut('warehouse');
await stand('warehouse', -2);
await gameWait(1);
const wFull = await page.evaluate(() => {
  const s = window.__es.sites.find((x) => x.def.id === 'warehouse');
  return { doors: s.producers.filter((p) => p.def.model === 'inbound' && s.stationOpen(p.def)).length, sorters: s.producers.filter((p) => p.def.model === 'sorter' && s.stationOpen(p.def)).length,
    forklifts: s.staff.filter((e) => e.rig).length, staff: s.staff.length, manager: s.hasManager, est: Math.round(s.estimateProfit() * 60) };
});
check('fully fitted the warehouse has two doors, two sorters, two forklifts and seven staff', wFull.doors === 2 && wFull.sorters === 2 && wFull.forklifts === 2 && wFull.staff === 7 && wFull.manager, JSON.stringify(wFull));
check('a fully staffed warehouse is estimated to earn more than the factory', wFull.est > full.est, `$${wFull.est}/min vs $${full.est}/min`);
await gameWait(40);
const wRun = await page.evaluate(() => {
  const s = window.__es.sites.find((x) => x.def.id === 'warehouse');
  const bay = s.services.find((v) => v.def.id === 'truckBay');
  return { revenue: s.save.stats.revenue, lorries: bay.sales, angry: s.save.stats.angry };
});
check('left to itself the warehouse sends out parcels and pallets', wRun.revenue > 2_000_000_000, JSON.stringify(wRun));
await shot('i-warehouse');
// A managed warehouse next door keeps working on screen; once the player is far off, its forklifts are put away.
await page.evaluate(() => window.__es.travel('factory'));
await gameWait(0.5);
const nextDoor = await page.evaluate(() => {
  const s = window.__es.sites.find((x) => x.def.id === 'warehouse');
  return { live: s.live, shown: s.staff.filter((e) => e.rig).every((e) => e.rig.visible) };
});
await page.evaluate(() => window.__es.travel('burger'));
await gameWait(0.5);
const farOff = await page.evaluate(() => {
  const s = window.__es.sites.find((x) => x.def.id === 'warehouse');
  return { live: s.live, parked: s.staff.filter((e) => e.rig).every((e) => e.state === 'idle' && Math.abs(e.x - s.wx(e.def.home[0])) < 0.01 && Math.abs(e.z - e.def.home[1]) < 0.01 && e.stack.count === 0) };
});
check('forklifts keep working next door, and are parked at their posts while the player is far off', nextDoor.live && nextDoor.shown && !farOff.live && farOff.parked, JSON.stringify({ nextDoor, farOff }));

// ---- 11. map, contracts, achievements and persistence -----------------------------------
await page.click('[data-open="map"]');
await page.waitForTimeout(450);
const map = await page.evaluate(() => {
  const d = [...document.querySelectorAll('.district')].find((e) => /Industrial/.test(e.querySelector('b').textContent));
  const rows = [...document.querySelectorAll('[data-act="regional"]')].map((b) => ({ id: b.dataset.id, text: b.textContent.trim() }));
  return {
    here: [...d.querySelectorAll('.row-title')].map((e) => e.textContent.trim().replace(/\s+\d\.\d$/, '')), all: [...document.querySelectorAll('.district .row .row-title')].filter((e) => !/Beach entrance|Picnic for two/.test(e.textContent)).length,
    locked: d.classList.contains('locked'), soon: d.querySelector('.chips') !== null, rows: rows.map((r) => r.id),
  };
});
check('the map lists the factory and the warehouse, and nothing in the Industrial Zone is "coming soon"', map.all === 21 && !map.locked && !map.soon && map.here.join() === 'Cogwell Works,Northgate Logistics', JSON.stringify(map));
check('there are six regional managers, one for the Industrial Zone', map.rows.length === 6 && map.rows.includes('industrial'), JSON.stringify(map.rows));
await page.click('.sheet-close');
const deals = await page.evaluate(() => {
  const g = window.__es;
  const site = (id) => g.sites.find((x) => x.def.id === id);
  const before = { electronics: site('electronics').costMult, furniture: site('furniture').priceMult, supermarket: site('supermarket').trafficMult, fashion: site('fashion').trafficMult, factory: site('factory').costMult };
  const ids = ['components', 'hardware', 'restock', 'nextday', 'justintime'];
  for (const id of ids) g.signContract(id);
  const after = { electronics: site('electronics').costMult, furniture: site('furniture').priceMult, supermarket: site('supermarket').trafficMult, fashion: site('fashion').trafficMult, factory: site('factory').costMult };
  return { before, after, signed: ids.every((id) => g.save.contracts[id]) };
});
check('five new supply contracts run from the factory and the warehouse',
  deals.signed && deals.after.electronics < deals.before.electronics && deals.after.furniture > deals.before.furniture && deals.after.supermarket > deals.before.supermarket
  && deals.after.fashion > deals.before.fashion && deals.after.factory < deals.before.factory, JSON.stringify(deals));
await page.evaluate(() => { const g = window.__es; g.save.stats.repairs = 100; g.save.stats.express = 100; });
await page.waitForFunction(() => { const a = window.__es.save.achievements; return a.own16 && a.repair100 && a.express100; }, null, { timeout: 120_000, polling: 250 }).catch(() => {});
const ach = await page.evaluate(() => { const a = window.__es.save.achievements; return { own16: !!a.own16, repair100: !!a.repair100, express100: !!a.express100 }; });
check('owning sixteen businesses, 100 repairs and 100 express couriers are achievements', ach.own16 && ach.repair100 && ach.express100, JSON.stringify(ach));

// A machine that was jammed when the game was saved is still jammed after loading it.
await page.evaluate(() => {
  const g = window.__es;
  g.travel('factory');
  const s = g.sites.find((x) => x.def.id === 'factory');
  s.producers.find((p) => p.def.id === 'cnc').jammed = true;
  // Keep the mechanic from fixing it before the save is written.
  s.updateStaff = () => {};
  delete g.persist; g.persist();
});
await start();
const re = await page.evaluate(() => {
  const g = window.__es;
  const s = g.sites.find((x) => x.def.id === 'factory');
  return { owned: g.sites.filter((v) => v.owned).length, open: g.districtOpen('industrial'), wall: g.street.obstacles.some((o) => o.x0 === 417 && o.z1 === 6),
    active: g.activeSite.def.id, cnc: s.producers.find((p) => p.def.id === 'cnc').jammed, belts: s.beltMeshes.size, repairs: g.save.stats.repairs };
});
check('the Industrial Zone, its conveyors and a jammed machine survive a reload', re.owned === 16 && re.open && re.active === 'factory' && re.cnc && re.belts === 3 && re.repairs >= 100, JSON.stringify(re));

check('no console errors', errors.length === 0, errors.slice(0, 5).join(' | '));
console.log(`\n${count - failed}/${count} checks passed`);
await browser.close();
process.exit(failed ? 1 : 0);
