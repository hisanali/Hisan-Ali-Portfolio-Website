// Checks for the player's home: the plot at the west end of the street, building the house from
// pads, walking in through the front door and up the stairs to the first floor, the rooms on both
// floors, the balcony, the comfort bonus on every price, the longer offline earnings from the
// bedroom, the map entry, the night windows, and the home surviving a reload.
// Usage: node scripts/hometest.mjs [shotDir]   (dev or preview server must be running)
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
const gameWait = async (seconds) => {
  const start = await page.evaluate(() => window.__es.save.stats.playTime);
  await page.waitForFunction(([s, n]) => window.__es.save.stats.playTime - s >= n, [start, seconds], { timeout: 300_000, polling: 100 });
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
const put = (x, z) => page.evaluate(([x, z]) => { const g = window.__es; g.player.x = x; g.player.z = z; g.player.vx = 0; g.player.vz = 0; g.stage.snapTo(x, z); }, [x, z]);
/**
 * Walks the player towards a point with the real controls (as if the stick were pushed that way),
 * until they get there or `seconds` of game time pass. Returns where they ended up.
 */
const walkTo = async (x, z, seconds = 8) => {
  await page.evaluate(([x, z]) => {
    const g = window.__es;
    g.__arrived = false;
    g.__trace = [];
    g.bot = () => {
      const p = g.player;
      g.__trace.push(p.y);
      const dx = x - p.x, dz = z - p.z;
      const d = Math.hypot(dx, dz);
      if (d < 0.12) { g.input.x = 0; g.input.y = 0; g.__arrived = true; return; }
      const k = Math.min(1, d / 0.5) / d;
      const c = Math.cos(g.stage.yaw), s = Math.sin(g.stage.yaw);
      g.input.x = (dx * c - dz * s) * k;
      g.input.y = (-dx * s - dz * c) * k;
    };
  }, [x, z]);
  const t0 = await page.evaluate(() => window.__es.save.stats.playTime);
  await page.waitForFunction(([t0, n]) => window.__es.__arrived || window.__es.save.stats.playTime - t0 > n * 1.6, [t0, seconds], { timeout: 300_000, polling: 50 });
  return page.evaluate(() => {
    const g = window.__es;
    g.bot = null; g.input.x = 0; g.input.y = 0;
    const tr = g.__trace;
    return { x: g.player.x, z: g.player.z, y: g.player.y, level: g.home.level, arrived: g.__arrived, maxY: Math.max(0, ...tr), midway: tr.some((y) => y > 0.4 && y < 2.6) };
  });
};
const home = (fn) => page.evaluate((src) => new Function('g', 'h', src)(window.__es, window.__es.home), fn);
const state = () => home(`return { built: Object.keys(g.save.home.built).filter((k) => g.save.home.built[k]), pads: h.padList().map((p) => p.id), comfort: h.comfort(),
  level: h.level, y: g.player.y, inside: h.inside(), view: h.view, cash: g.save.cash, price: g.sites[0].priceMult, offline: g.offlineCapHours(), theme: g.audio.nextThemeId };`);

// ---- 1. a plot for sale at the west end of the street -----------------------------------------
await page.goto(new URL('?world=street', url).href);
await page.waitForFunction(() => window.__es);
await page.evaluate(() => { window.__es.persist = () => {}; localStorage.clear(); });
await start();
await watchToasts();
await page.evaluate(() => {
  const g = window.__es;
  g.eventTimer = 1e9;
  for (const k of ['carry', 'stock', 'serve', 'cash']) g.save.flags['@' + k] = true;
  g.save.cash = 0;
  g.save.settings.music = false; g.save.settings.sfx = false;
  g.save.weather = { kind: 'sunny', t: 90000 };
  g.save.clock = 0.4;
  g.setView('straight');
  g.timeScale = 2;
});
const fresh = await state();
const plotPad = await home(`return h.padList().find((p) => p.id === 'plot');`);
check('a fresh game has an empty plot for sale beside the burger shop, its pad on the pavement',
  fresh.built.length === 0 && fresh.pads.join() === 'plot' && plotPad.x === -20 && plotPad.z === 1.5 && fresh.comfort === 0, JSON.stringify({ fresh, plotPad }));
await put(-20, 1.6);
const fenced = await walkTo(-20, -3, 4);
check('without the money the plot stays shut: the fence stops the player', fenced.z > -0.5 && !(await state()).built.length, JSON.stringify(fenced));
await put(-6, 1.7);
const west = await walkTo(-60, 1.7, 14);
check('the street now runs on west past the burger shop, to the end of the plot', west.x < -38 && west.x > -41.5, JSON.stringify(west));
await page.evaluate(() => { window.__es.save.lifetime = 9_000; });
await gameWait(2);
check('once the first shop is doing well, a message points the player to the plot', await seenToast(/plot is for sale at the west end/));
await shot('h1-plot');

// ---- 2. buying the plot and building the house from pads --------------------------------------
await page.evaluate(() => { window.__es.save.cash = 30_000; });
await put(-20, 1.5);
await gameWait(3);
const bought = await state();
check('standing on the pad buys the plot: the gate opens and the next pads come up',
  bought.built.join() === 'plot' && bought.cash === 10_000 && bought.pads.includes('ground') && bought.pads.includes('garden') && await seenToast(/plot is yours/), JSON.stringify(bought));
await page.evaluate(() => { window.__es.save.cash = 0; });
const inGate = await walkTo(-20, -2.6, 6);
check('the player walks in through the gate onto the garden path', inGate.arrived && inGate.z < -2.3, JSON.stringify(inGate));
const priceBefore = bought.price;
await page.evaluate(() => { window.__es.save.cash = 1e12; });
await walkTo(-20, -1.9, 4);
await gameWait(2.5);
const ground = await state();
check('the pad on the path builds the ground floor, and home comfort raises every price by 2%',
  ground.built.includes('ground') && ground.comfort === 2 && Math.abs(ground.price / priceBefore - 1.02) < 1e-6 && ground.pads.includes('kitchen') && ground.pads.includes('stairs'),
  JSON.stringify({ ground, priceBefore }));
await put(-24.5, -2.6);
const wallHit = await walkTo(-24.5, -7, 4);
check('the house has real walls: the player cannot walk through the front wall', !wallHit.arrived && wallHit.z > -4.05, JSON.stringify(wallHit));
await put(-20, -2.6);
await walkTo(-20, -6.2, 6);
const inside = await state();
check('through the front door: inside, the roof and the walls between the player and the camera are hidden', inside.inside && inside.view === 'down', JSON.stringify(inside));
const openDoor = await home(`const p = g.player, start = p.z;
  p.z = -3; for (let i = 0; i < 30; i++) h.update(1/60, i/60, true);
  const opened = h.entry.rotation.y;
  p.z = 1.6; for (let i = 0; i < 40; i++) h.update(1/60, i/60, true);
  const closed = h.entry.rotation.y; p.z = start; h.update(1/60,1,true);
  return {opened, closed, cut: !h.entry.parent.visible};`);
check('the front door swings as someone approaches, closes when they leave and cuts away indoors',
  openDoor.opened > 1.45 && openDoor.closed < 0.02 && openDoor.cut, JSON.stringify(openDoor));
await shot('h2-inside');
check('at home the music changes to its own quiet tune', inside.theme === 'home', inside.theme);

// ---- 3. furnishing the ground floor --------------------------------------------------------------
await walkTo(-15.2, -7.0, 6);
await gameWait(2.5);
const kit = await state();
check('a pad indoors fits the kitchen', kit.built.includes('kitchen') && kit.comfort === 3, JSON.stringify(kit.built));
const counter = await walkTo(-13.2, -7.0, 3);
check('the kitchen units stand in the way, like any furniture', counter.x < -13.75, JSON.stringify(counter));
await walkTo(-20.2, -11.0, 6);
await gameWait(2.5);
await put(-19.8, -12.15);
const roped = await walkTo(-14.0, -12.15, 4);
check('the stairs are built but roped off until there is an upper floor', (await state()).built.includes('stairs') && roped.level === 'ground' && roped.x < -18.9 && roped.maxY === 0, JSON.stringify(roped));
await walkTo(-21.4, -11.0, 6);
await gameWait(3);
const upper = await state();
check('the first floor is built from a pad beside the stairs', upper.built.includes('upper') && upper.comfort === 5 && upper.pads.includes('bedroom') && upper.pads.includes('balcony'), JSON.stringify(upper));
await home(`h.build('living');`); // the living room's pad is right under the bedroom's
const below = await home(`return g.save.home.paid.bedroom ?? 0;`);
await put(-24.2, -8.2);
await gameWait(1.5);
const below2 = await home(`return { paid: g.save.home.paid.bedroom ?? 0, built: !!g.save.home.built.bedroom };`);
check('a pad upstairs is not paid from the room underneath it', below === 0 && below2.paid === 0 && !below2.built, JSON.stringify(below2));

// ---- 4. up the stairs --------------------------------------------------------------------------
await put(-20.0, -11.0);
await walkTo(-19.7, -12.15, 4);
const climb = await walkTo(-13.7, -12.15, 10);
const up = await state();
check('walking up the stairs climbs smoothly to the first floor', climb.midway && up.level === 'upper' && up.y === 3 && climb.x > -14.6, JSON.stringify({ climb, up }));
check('upstairs the roof and the near walls are hidden, and the floor below stays in view', up.view === 'up' && up.inside);
const cam = await page.evaluate(() => window.__es.stage.focusY);
check('the camera rises with the player', cam > 2, String(cam));
await shot('h3-upstairs');
await walkTo(-13.7, -10.6, 4);
const hole = await walkTo(-16.5, -10.4, 6);
const intoHole = await walkTo(-16.5, -12.4, 3);
check('a rail round the stairwell: the player cannot fall through it', hole.level === 'upper' && intoHole.z > -11.6 && intoHole.level === 'upper' && intoHole.y === 3, JSON.stringify(intoHole));
const front = await walkTo(-24.5, -2, 5);
check('the upper floor has walls too: no stepping off the front of the house', front.z < -4.2 && front.y === 3, JSON.stringify(front));
await walkTo(-24.2, -8.2, 6);
await gameWait(3);
const bed = await state();
check('upstairs pads furnish the bedroom, and a bed means two more hours of offline earnings',
  bed.built.includes('bedroom') && bed.offline === 5 && bed.comfort === 8 && await seenToast(/2 more hours/), JSON.stringify(bed));
const cashNow = await page.evaluate(() => window.__es.save.cash);
await page.evaluate(() => { window.__es.save.cash = 0; }); // so as not to buy the balcony on the way past its pad
await walkTo(-20.6, -6.0, 6);
const shut = await walkTo(-20, -3.0, 3);
await page.evaluate((c) => { window.__es.save.cash = c; }, cashNow);
check('without a balcony the glass door upstairs stays shut', shut.z < -4.2, JSON.stringify(shut));
await walkTo(-20.6, -5.1, 4);
await gameWait(3);
const out = await walkTo(-20, -3.0, 4);
const rail = await walkTo(-20, -0.5, 3);
check('the balcony opens: the player steps out over the front door, and its rail holds them',
  (await state()).built.includes('balcony') && out.arrived && out.y === 3 && rail.z < -2.6 && rail.z > -3.1 && rail.y === 3 && (await state()).inside, JSON.stringify({ out, rail }));
const sideView = await walkTo(-21.15, -3.12, 5);
const slider = await home('return h.slider.position.x + 20;');
check('the glass door opens and a player can turn to use the balcony', sideView.arrived && sideView.y === 3 && slider > 1.15, JSON.stringify({sideView, slider}));
await walkTo(-20, -3.15, 5);
await shot('h4-balcony');

// ---- 5. back down and out --------------------------------------------------------------------
await walkTo(-20.0, -6.0, 6);
await walkTo(-13.8, -12.15, 8);
const down = await walkTo(-20.4, -12.15, 10);
check('the stairs lead back down to the ground floor', down.level === 'ground' && down.y === 0 && down.midway, JSON.stringify(down));
await walkTo(-20, -6.0, 8);
await walkTo(-20, -2.6, 6);
const outside = await state();
check('out of the front door everything is shown again', !outside.inside && outside.view === 'out' && outside.level === 'ground');
check('and outside the street tune comes back', outside.theme === 'neighborhood', outside.theme);

// ---- 6. the rest of the home --------------------------------------------------------------------
await home(`for (const id of ['garden', 'living', 'dining', 'bathroom', 'study', 'garage', 'car', 'pool', 'lights']) h.build(id);`);
await gameWait(2);
const all = await state();
const ach = await page.evaluate(() => ({ one: !!window.__es.save.achievements.home1, all: !!window.__es.save.achievements.homeAll }));
check('a finished home: sixteen pieces, +21% on every price, and both home achievements',
  all.built.length === 16 && all.pads.length === 0 && all.comfort === 21 && Math.abs(all.price / priceBefore - 1.21) < 1e-6 && ach.one && ach.all, JSON.stringify({ all, ach }));
await put(-29.8, -5.0);
const pool = await walkTo(-31.5, -9.0, 4);
check('stepping over the coping jumps into the pool and swims below the waterline',
  pool.arrived && pool.y < -.35 && pool.maxY > .15 && await home("return g.player.waterPose === 'swim'"), JSON.stringify(pool));
const climbOut = await walkTo(-28.8,-9,5);
check('swimming into the wall climbs onto dry decking', climbOut.arrived && climbOut.y === 0 && await home('return !g.player.waterPose'), JSON.stringify(climbOut));
await page.evaluate(() => { window.__es.save.clock = 0.04; });
await gameWait(1.5);
const windowLights = () => home(`
  const lit = group => {
    const pane = group.getObjectByName('home-window-glow');
    return !!(group.visible && pane?.visible && pane.material.visible && pane.material.opacity > 0);
  };
  return { ground: lit(h.groups.always), upper: lit(h.groups.upper) };
`);
const lit = await windowLights();
check('after dark the windows of the house are lit', lit.ground && lit.upper, JSON.stringify(lit));
await page.evaluate(() => { window.__es.setView('right'); window.__es.stage.setZoom(1.8, true); });
await put(-20, 1.5);
await gameWait(1);
await shot('h5-night');
await page.evaluate(() => { window.__es.save.clock = 0.45; });
await gameWait(0.3);
const daylight = await windowLights();
check('the same windows stop glowing in daylight', !daylight.ground && !daylight.upper, JSON.stringify(daylight));

// ---- 7. the map and a reload ---------------------------------------------------------------------
await put(200, 1.7);
await page.evaluate(() => document.querySelector('.side-btn[data-open="map"]').click());
await page.waitForTimeout(400);
const map = await page.evaluate(() => ({ text: document.querySelector('.sheet')?.textContent ?? '', go: !!document.querySelector('[data-act="travel"][data-id="home"]') }));
check('the map lists the home with its comfort bonus', /Your home/.test(map.text) && /16 of 16 built/.test(map.text) && /\+21%/.test(map.text) && map.go, map.text.slice(0, 160));
await page.evaluate(() => document.querySelector('[data-act="travel"][data-id="home"]').click());
await page.waitForTimeout(1200);
const went = await page.evaluate(() => ({ x: window.__es.player.x, z: window.__es.player.z }));
check('and takes the player there', Math.abs(went.x + 20) < 0.01 && Math.abs(went.z - 1.7) < 0.01, JSON.stringify(went));
// upstairs when the game is saved: it reopens at the foot of the stairs
await put(-20.0, -11.0);
await walkTo(-19.7, -12.15, 4);
await walkTo(-13.7, -12.15, 10);
await page.evaluate(() => { const g = window.__es; delete g.persist; g.persist(true); });
await page.waitForTimeout(500);
await start();
const back = await page.evaluate(() => { const g = window.__es; return { built: Object.keys(g.save.home.built).length, x: g.player.x, z: g.player.z, y: g.player.y, level: g.home.level, comfort: g.home.comfort() }; });
check('the home survives a reload, and a game saved upstairs reopens at the foot of the stairs',
  back.built === 16 && back.comfort === 21 && back.level === 'ground' && back.y === 0 && back.x < -19 && back.z < -11.5, JSON.stringify(back));

check('no console errors', errors.length === 0, errors.slice(0, 5).join(' | '));
console.log(`\n${count - failed}/${count} checks passed`);
await browser.close();
process.exit(failed ? 1 : 0);
