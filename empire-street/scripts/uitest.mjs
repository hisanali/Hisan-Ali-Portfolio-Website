// Drives the real input paths (touch joystick, keyboard, HUD sheets) and checks the save
// survives a reload. Usage: node scripts/uitest.mjs [shotDir]   (env ES_URL to override)
import { createRequire } from 'node:module';

const { chromium } = createRequire(import.meta.url)('playwright');
const [shotDir = ''] = process.argv.slice(2);
const url = process.env.ES_URL ?? 'http://localhost:5183/';
const browser = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const errors = [];
const results = [];
const check = (name, ok, detail = '') => { results.push(ok); console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? '  — ' + detail : ''}`); };
const watch = (page) => {
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', (e) => errors.push('pageerror: ' + e.message));
};
const state = (page) => page.evaluate(() => {
  const g = window.__es;
  return { x: g.player.x, z: g.player.z, cash: g.save.cash, carry: g.player.stack.count, unlocked: Object.keys(g.save.sites.burger.unlocked), t: g.save.stats.playTime, settings: { ...g.save.settings } };
});
const shot = async (page, name) => { if (shotDir) await page.screenshot({ path: `${shotDir}/ui-${name}.png` }); };

// ---------- Portrait phone, touch ----------
const phone = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, hasTouch: true, isMobile: true });
const page = await phone.newPage();
watch(page);
await page.goto(new URL('?world=street', url).href);
await page.waitForFunction(() => window.__es && !document.querySelector('.boot-play')?.disabled);
await shot(page, 'boot');
await page.tap('.boot-play');
await page.waitForTimeout(900);
const cdp = await phone.newCDPSession(page);
const touch = (type, x, y) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y, id: 1 }] });
const drag = async (x0, y0, dx, dy, ms) => {
  await touch('touchStart', x0, y0);
  for (let i = 1; i <= 6; i++) { await touch('touchMove', x0 + (dx * i) / 6, y0 + (dy * i) / 6); await page.waitForTimeout(16); }
  await page.waitForTimeout(ms);
  if (shotDir && !drag.shot) { drag.shot = true; await shot(page, 'joystick'); }
  await touch('touchEnd', 0, 0);
  await page.waitForTimeout(250);
};

let a = await state(page);
await drag(200, 640, 0, -70, 900);
let b = await state(page);
check('touch joystick moves the player north', b.z < a.z - 1.5, `z ${a.z.toFixed(2)} → ${b.z.toFixed(2)}`);
await drag(120, 500, 70, 0, 600);
let c = await state(page);
check('touch joystick moves the player east', c.x > b.x + 1, `x ${b.x.toFixed(2)} → ${c.x.toFixed(2)}`);
await page.waitForTimeout(400);
const still = await state(page);
check('player stops when the thumb lifts', Math.hypot(still.x - c.x, still.z - c.z) < 0.5);

// Walk onto the first pad by steering toward the goal marker, then check the purchase lands in the world.
const steer = async (pred, maxMs = 20000) => {
  const t0 = Date.now();
  await touch('touchStart', 195, 600);
  while (Date.now() - t0 < maxMs) {
    const d = await page.evaluate(() => {
      const g = window.__es;
      const goal = g.goal;
      if (!goal) return null;
      // turn the world direction into a screen direction for the stick
      const wx = goal.x - g.player.x;
      const wz = goal.z - g.player.z;
      const cos = Math.cos(g.stage.yaw);
      const sin = Math.sin(g.stage.yaw);
      return { dx: wx * cos - wz * sin, dz: wx * sin + wz * cos };
    });
    if (await page.evaluate(pred)) break;
    if (d) {
      const len = Math.hypot(d.dx, d.dz) || 1;
      // ease off near the goal, so the player stops on it instead of circling round it
      const k = len < 0.25 ? 0 : Math.min(60, 22 + len * 18);
      await touch('touchMove', 195 + (d.dx / len) * k, 600 + (d.dz / len) * k);
    }
    await page.waitForTimeout(60);
  }
  await touch('touchEnd', 0, 0);
};
await steer(() => !!window.__es.save.sites.burger.unlocked.grill1);
let s = await state(page);
check('standing on a pad buys the burger station', s.unlocked.includes('grill1'), `cash now $${Math.floor(s.cash)}`);
await page.waitForTimeout(600);
await shot(page, 'grill');
await page.evaluate(() => { window.__maxCarry = 0; setInterval(() => { window.__maxCarry = Math.max(window.__maxCarry, window.__es.player.stack.count); }, 50); });
await steer(() => window.__maxCarry >= 1, 25000);
const maxCarry = await page.evaluate(() => window.__maxCarry);
check('player auto-collects burgers into a carried stack', maxCarry >= 1, `carried ${maxCarry}`);
await steer(() => window.__es.save.stats.served >= 1, 40000);
const served = await page.evaluate(() => window.__es.save.stats.served);
check('carrying burgers to the counter serves a customer', served >= 1, `served ${served}`);
await steer(() => window.__es.save.cash > 55 || window.__es.save.stats.collected > 0, 30000);
const collected = await page.evaluate(() => window.__es.save.stats.collected);
check('cash is collected from the tray', collected > 0, `collected $${Math.floor(collected)}`);
await shot(page, 'loop');

// HUD sheets
for (const name of ['upgrades', 'staff', 'missions', 'map', 'settings']) {
  await page.tap(`.side-btn[data-open="${name}"]`);
  await page.waitForTimeout(450);
  const info = await page.evaluate(() => {
    const sh = document.querySelector('.sheet');
    const r = sh.getBoundingClientRect();
    return { open: !sh.hidden, title: sh.querySelector('h2').textContent, rows: sh.querySelectorAll('.row, .district, .card, .empty').length, top: r.top, bottom: r.bottom, w: r.width, overflowX: document.documentElement.scrollWidth > window.innerWidth };
  });
  check(`${name} sheet opens`, info.open && info.rows > 0 && info.bottom <= 845 && !info.overflowX, `"${info.title}", ${info.rows} rows`);
  await shot(page, 'sheet-' + name);
  if (name === 'missions') {
    const goal = page.locator('.mission-goal .row-title');
    check('the phone keeps the current objective in Missions', await goal.isVisible() && await goal.textContent() === await page.locator('.goal-text').textContent());
    check('the phone clears secondary readouts above the street', await page.locator('.hud .lvl:visible, .hud .stars:visible, .hud .clock:visible, .hud .goal:visible, .hud .away:visible').count() === 0);
  }
  if (name === 'settings') {
    const before = (await state(page)).settings.music;
    await page.tap('[data-act="toggle"][data-id="music"]');
    await page.waitForTimeout(150);
    check('music toggle changes the setting', (await state(page)).settings.music !== before);
    await page.tap('[data-act="toggle"][data-id="music"]');
  }
  // Joystick must not move the player while a sheet is open.
  const p0 = await state(page);
  await drag(195, 200, 0, -50, 250);
  const p1 = await state(page);
  if (name === 'upgrades') check('movement is locked while a sheet is open', Math.hypot(p1.x - p0.x, p1.z - p0.z) < 0.3);
  await page.evaluate(() => document.querySelector('.sheet-close').click());
  await page.waitForTimeout(350);
}

// Buy an upgrade through the sheet with granted cash.
await page.evaluate(() => { window.__es.save.cash += 500; });
await page.tap('.side-btn[data-open="upgrades"]');
await page.waitForTimeout(400);
const lvBefore = await page.evaluate(() => JSON.stringify([window.__es.save.playerUp, window.__es.save.sites.burger.upgrades]));
await page.tap('.sheet .buy[data-act="upgrade"]:not([disabled])');
await page.waitForTimeout(300);
const lvAfter = await page.evaluate(() => JSON.stringify([window.__es.save.playerUp, window.__es.save.sites.burger.upgrades]));
check('buying an upgrade from the sheet works', lvBefore !== lvAfter, `${lvBefore} → ${lvAfter}`);
await page.evaluate(() => document.querySelector('.sheet-close').click());

// Persistence across reload
await page.waitForTimeout(600);
const pre = await state(page);
await page.evaluate(() => window.__es.persist());
await page.reload();
await page.waitForFunction(() => window.__es && !document.querySelector('.boot-play')?.disabled);
const label = await page.textContent('.boot-play');
const post = await state(page);
check('progress survives a refresh', post.unlocked.includes('grill1') && Math.abs(post.cash - pre.cash) < 60 && post.t >= pre.t - 6, `cash $${Math.floor(pre.cash)} → $${Math.floor(post.cash)}, button "${label}"`);

// Offline earnings: pretend the last session ended two hours ago with a manager on staff.
await page.evaluate(() => {
  const raw = JSON.parse(localStorage.getItem('empire-street-save'));
  for (const id of ['grill1', 'table1', 'cashier', 'table2', 'chef', 'table3', 'cleaner', 'grill2', 'takeaway', 'takeawayClerk', 'drive', 'driveClerk', 'expand', 'manager']) raw.sites.burger.unlocked[id] = true;
  raw.lastSeen = Date.now() - 2 * 3600 * 1000;
  window.__es.persist = () => {};
  localStorage.setItem('empire-street-save', JSON.stringify(raw));
});
await page.evaluate(() => { window.onpagehide = null; });
await page.reload();
await page.waitForFunction(() => window.__es && !document.querySelector('.boot-play')?.disabled);
const off = await page.evaluate(() => {
  const raw = JSON.parse(localStorage.getItem('empire-street-save'));
  return { offline: window.__es.offline, unlocked: Object.keys(raw.sites.burger.unlocked).length };
});
await page.tap('.boot-play');
await page.waitForTimeout(900);
const modal = await page.evaluate(() => { const m = document.querySelector('.modal'); return { shown: !m.hidden, text: m.textContent.replace(/\s+/g, ' ').trim().slice(0, 120) }; });
check('offline earnings are offered after time away', !!off.offline && off.offline.amount > 0 && modal.shown, `${JSON.stringify(off.offline)} | ${modal.text}`);
await shot(page, 'offline');
if (modal.shown) {
  const cash0 = (await state(page)).cash;
  await page.tap('.modal button');
  await page.waitForTimeout(400);
  check('collecting offline earnings banks the cash', (await state(page)).cash > cash0);
}
await page.waitForTimeout(1500);
await shot(page, 'managed');
await phone.close();

// ---------- Desktop, keyboard ----------
const desk = await browser.newContext({ viewport: { width: 1366, height: 768 }, deviceScaleFactor: 1 });
const dp = await desk.newPage();
watch(dp);
await dp.goto(new URL('?world=street', url).href);
await dp.waitForFunction(() => window.__es && !document.querySelector('.boot-play')?.disabled);
await dp.click('.boot-play');
await dp.waitForTimeout(800);
// Directions are judged the way the player sees them: "up" walks into the screen, whichever
// way the camera is turned. The walk starts on the open pavement so nothing is in the way.
const yaw = await dp.evaluate(() => { const g = window.__es; g.player.x = 8; g.player.z = 3; return g.stage.yaw; });
await dp.waitForTimeout(300);
const into = [-Math.sin(yaw), -Math.cos(yaw)];
const across = [Math.cos(yaw), -Math.sin(yaw)];
const moved = (from, to, dir) => (to.x - from.x) * dir[0] + (to.z - from.z) * dir[1];
const fmt = (from, to) => `moved ${(to.x - from.x).toFixed(2)}, ${(to.z - from.z).toFixed(2)}`;
/** Back to the middle of the pavement before each short walk: it is only two metres deep, between the shop front and the kerb. */
const home = async () => { await dp.evaluate(() => { const g = window.__es; g.player.x = 6; g.player.z = 1.4; }); await dp.waitForTimeout(250); return state(dp); };
// Held until the steps have been taken, not for a set time: a machine without a graphics card plays the street slower than a clock.
const walk = async (key, from) => { await dp.keyboard.down(key); await dp.waitForFunction(({ x, z }) => { const p = window.__es.player; return Math.hypot(p.x - x, p.z - z) > 0.5; }, from, { timeout: 8000 }).catch(() => {}); await dp.keyboard.up(key); };
a = await home();
await walk('w', a);
await dp.waitForTimeout(250);
b = await state(dp);
check('W walks into the screen on desktop', moved(a, b, into) > 0.4 && Math.abs(moved(a, b, across)) < 0.25, fmt(a, b));
b = await home();
await walk('ArrowRight', b);
await dp.waitForTimeout(250);
c = await state(dp);
check('arrow keys walk to the right on desktop', moved(b, c, across) > 0.4 && Math.abs(moved(b, c, into)) < 0.25, fmt(b, c));
c = await home();
await dp.keyboard.down('s'); await dp.keyboard.down('a'); await dp.waitForTimeout(300); await dp.keyboard.up('s'); await dp.keyboard.up('a');
await dp.waitForTimeout(250);
let d = await state(dp);
check('diagonal S+A works', moved(c, d, across) < -0.25 && moved(c, d, into) < -0.25, fmt(c, d));
d = await home();
await dp.mouse.move(600, 500); await dp.mouse.down(); await dp.mouse.move(600, 420, { steps: 5 }); await dp.waitForTimeout(250); await dp.mouse.up();
await dp.waitForTimeout(250);
const e = await state(dp);
check('mouse drag also steers', moved(d, e, into) > 0.4, fmt(d, e));
await shot(dp, 'desktop');
await dp.click('.side-btn[data-open="map"]');
await dp.waitForTimeout(450);
await shot(dp, 'desktop-map');
await desk.close();

// ---------- Landscape phone ----------
const land = await browser.newContext({ viewport: { width: 844, height: 390 }, deviceScaleFactor: 1, hasTouch: true, isMobile: true });
const lp = await land.newPage();
watch(lp);
await lp.goto(new URL('?world=street', url).href);
await lp.waitForFunction(() => window.__es && !document.querySelector('.boot-play')?.disabled);
await lp.tap('.boot-play');
await lp.waitForTimeout(900);
const fit = await lp.evaluate(() => [...document.querySelectorAll('.side-btn, .pill')].every((n) => { const r = n.getBoundingClientRect(); return r.left >= 0 && r.right <= innerWidth && r.top >= 0 && r.bottom <= innerHeight; }));
check('HUD fits a landscape phone', fit);
await shot(lp, 'landscape');
await land.close();

// A home-screen launch can report a shorter layout viewport after room entry.
const app = await browser.newContext({
  viewport: { width: 390, height: 788 }, screen: { width: 390, height: 844 }, isMobile: true, hasTouch: true,
});
await app.addInitScript(() => Object.defineProperty(navigator, 'standalone', { value: true }));
const installed = await app.newPage();
watch(installed);
await installed.goto(new URL('?world=street', url).href);
await installed.locator('.boot-play').click();
const edges = await installed.evaluate(() => ({
  screen: screen.height, layout: innerHeight, stage: window.__es.stage.height,
  canvas: document.querySelector('#game canvas').getBoundingClientRect().bottom,
  hud: document.querySelector('#ui').getBoundingClientRect().bottom,
}));
check('installed game fills the display when the layout viewport is shorter',
  edges.layout < edges.screen && edges.stage === edges.screen && edges.canvas === edges.screen && edges.hud === edges.screen,
  JSON.stringify(edges));
await app.close();

console.log(errors.length ? 'CONSOLE ERRORS:\n' + [...new Set(errors)].slice(0, 10).join('\n') : 'No console errors.');
console.log(`${results.filter(Boolean).length}/${results.length} checks passed`);
await browser.close();
process.exit(results.every(Boolean) && !errors.length ? 0 : 1);
