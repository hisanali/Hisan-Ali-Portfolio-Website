// Checks for holiday flights: boarding the airliner at the gate during a boarding call, riding the
// take-off, landing on the holiday island, the passport stamp and first-visit bonus, walking on the
// island, flying home, and that a game closed on holiday reopens at the gate.
// Usage: node scripts/flighttest.mjs [shotDir]   (dev or preview server must be running)
import { createRequire } from 'node:module';

const { chromium } = createRequire(import.meta.url)('playwright');
const [shotDir = ''] = process.argv.slice(2);
const url = process.env.ES_URL ?? 'http://localhost:5183/';
const browser = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const page = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 });
const errors = [];
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
page.on('pageerror', (e) => { const m = 'pageerror: ' + e.message; errors.push(m); console.log(m); });

let failed = 0;
let count = 0;
const check = (name, ok, detail = '') => {
  count++;
  if (!ok) failed++;
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? '  ' + detail : ''}`);
};
const shot = async (name) => { if (shotDir) await page.screenshot({ path: `${shotDir}/${name}.png` }); };
const start = async () => {
  await page.goto(url);
  await page.waitForFunction(() => window.__es && !document.querySelector('.boot-play')?.disabled);
  // On the public site a cookie notice sits over the bottom of the screen until it is answered.
  const essential = page.getByRole('button', { name: 'Essential only', exact: true });
  if (await essential.isVisible()) await essential.click();
  await page.click('.boot-play');
  await page.waitForTimeout(400);
};
const state = () => page.evaluate(() => {
  const g = window.__es, f = g.flight, p = g.player, s = g.sites.find((x) => x.def.id === 'airport'), d = s.def.departures;
  const panel = document.querySelector('.flight-view'), button = panel.querySelector('button');
  return {
    phase: f.phase, riding: f.riding, x: p.x, z: p.z, aboard: p.aboard, cash: g.save.cash, fare: f.fare(), open: s.boardingOpen(),
    gateX: s.x0 + d.door[0], gateZ: d.door[1] + 1.25, shown: !panel.hidden, label: button.hidden ? '' : button.textContent, disabled: button.disabled,
    note: panel.querySelector('span').hidden ? '' : panel.querySelector('span').textContent, dest: f.destination,
    stamps: Object.keys(g.save.flags).filter((k) => k.startsWith('@stamp:')).length, hud: getComputedStyle(document.querySelector('.hud')).visibility,
    isle: !!f.isle?.visible, focusY: f.focus.y,
  };
});
const toGate = () => page.evaluate(() => {
  const g = window.__es, s = g.sites.find((x) => x.def.id === 'airport'), d = s.def.departures;
  g.player.x = s.x0 + d.door[0]; g.player.z = d.door[1] + 1.25; g.player.y = 0;
  g.stage.snapTo(g.player.x, g.player.z);
});
const speed = (n) => page.evaluate((n) => { window.__es.timeScale = n; }, n);
const until = (fn, arg, timeout = 180_000) => page.waitForFunction(fn, arg, { timeout, polling: 50 }).then(() => true, () => false);
const boardingCall = async (open) => {
  await speed(4);
  await until((open) => { const s = window.__es.sites.find((x) => x.def.id === 'airport'), c = s.departureCountdown(); return open ? s.boardingOpen() && c > 5 : !s.boardingOpen() && c > 20; }, open);
  await speed(1);
};

// ---- 1. the gate ------------------------------------------------------------------------------
await page.goto(url);
await page.waitForFunction(() => window.__es);
await page.evaluate(() => { localStorage.clear(); });
await start();
await page.evaluate(() => {
  const g = window.__es;
  g.eventTimer = 1e9;
  g.save.lifetime = 30_000_000_000_000;
  g.save.cash = 500_000_000_000;
  g.save.level = 30;
  g.save.settings.music = false; g.save.settings.sfx = false;
  g.save.weather = { kind: 'sunny', t: 90000 };
  g.save.clock = 0.4;
  g.sites.find((x) => x.def.id === 'airport').unlock('@buy');
  g.travel('airport');
});
await page.waitForTimeout(600);
let s = await state();
check('away from the gate there is no flight prompt', !s.shown && s.phase === 'none', JSON.stringify({ shown: s.shown, phase: s.phase }));
await boardingCall(false);
await toGate();
await page.waitForTimeout(400);
s = await state();
check('at the gate between flights the prompt says when boarding opens and cannot be pressed', s.shown && /^Boarding opens in \d+s$/.test(s.label) && s.disabled, s.label);
await page.evaluate(() => document.querySelector('.flight-view button').click());
await page.waitForTimeout(200);
s = await state();
check('pressing it early does nothing', s.phase === 'none' && !s.aboard);

// ---- 2. boarding ------------------------------------------------------------------------------
await boardingCall(true);
await page.waitForTimeout(300);
s = await state();
const cash0 = s.cash, fare = s.fare;
check('during the boarding call the prompt names the destination and the fare', /^Board flight to (Seabrook Bay|Juniper Isle|Cedar Harbour) · \$/.test(s.label) && !s.disabled && fare > 0, s.label);
await shot('flight-1-gate');
await page.evaluate(() => { window.__es.save.cash = 1; });
await page.locator('.flight-view button').click();
await page.waitForTimeout(200);
s = await state();
check('without the fare you stay at the gate', s.phase === 'none' && !s.aboard && s.cash === 1);
await page.evaluate((c) => { window.__es.save.cash = c; }, cash0);
await page.locator('.flight-view button').click();
await page.waitForTimeout(400);
s = await state();
const dest = s.dest;
check('boarding takes the fare and seats the player', s.phase === 'seated' && s.aboard && s.riding && Math.abs(cash0 - s.cash - fare) < 1 && !!dest, JSON.stringify({ phase: s.phase, paid: cash0 - s.cash, fare }));
check('in a seat the game screen clears and the flight is announced', s.hud === 'hidden' && s.note.includes(dest) && /doors close/.test(s.note), s.note);
const drawn = await page.evaluate(() => { const g = window.__es; g.input.x = 1; g.input.y = 0; return g.player.x; });
await page.waitForTimeout(500);
check('the player cannot walk about while seated', Math.abs((await state()).x - drawn) < 0.01);
await page.evaluate(() => { window.__es.input.x = 0; window.__es.travel('burger'); });
await page.waitForTimeout(200);
s = await state();
check('the map will not pull you off a moving aircraft', s.phase === 'seated' && Math.abs(s.x - s.gateX) < 0.1);

// ---- 3. take-off and landing ------------------------------------------------------------------
check('the doors close and the aircraft sets off with the player aboard', await until(() => window.__es.flight.phase === 'out'));
check('the camera rides up with the aircraft at take-off', await until(() => window.__es.flight.phase === 'out' && window.__es.flight.focus.y > 5));
await shot('flight-2-takeoff');
check('the flight comes in to land at the holiday island', await until(() => window.__es.flight.phase === 'landing'));
await page.waitForTimeout(1500);
s = await state();
check('the island is drawn and the player is still aboard on the approach', s.isle && s.aboard && s.riding && s.note === 'Landing at ' + dest, s.note);
await shot('flight-3-landing');
check('the aircraft stops at the steps and the player gets off', await until(() => window.__es.flight.phase === 'there'));
await page.waitForTimeout(600);
s = await state();
check('arriving stamps the passport and pays the first-visit bonus', s.stamps === 1 && !s.aboard && Math.abs(s.cash - (cash0 - fare + fare * 12)) < 1 && s.hud === 'visible', JSON.stringify({ stamps: s.stamps, gain: s.cash - cash0 }));
check('at the foot of the steps the prompt offers the flight home', s.label === 'Fly home' && !s.disabled, s.label);
await shot('flight-4-island');

// ---- 4. on the island -------------------------------------------------------------------------
const walked = await page.evaluate(async () => {
  const g = window.__es, p = g.player, x0 = p.x, z0 = p.z;
  g.bot = () => { g.input.x = 0; g.input.y = -1; };
  await new Promise((r) => setTimeout(r, 2500));
  const a = { dx: p.x - x0, dz: p.z - z0 };
  // Then keep walking for the sea: the shore must stop the player.
  p.x = 200; p.z = 315;
  await new Promise((r) => setTimeout(r, 6000));
  g.bot = null; g.input.x = 0; g.input.y = 0;
  return { ...a, edge: Math.hypot((p.x - 200) / 46, (p.z - 300.5) / 21.5), z: p.z };
});
check('the player walks about the island on foot', Math.hypot(walked.dx, walked.dz) > 3, JSON.stringify(walked));
check('the water\'s edge keeps the player on the sand', walked.edge <= 1.001 && walked.z > 315, JSON.stringify(walked));
s = await state();
check('away from the steps the prompt is put away', !s.shown && s.phase === 'there');
await shot('flight-5-beach');
const saved = await page.evaluate(() => { const g = window.__es; g.persist(true); return { x: g.save.pos.x, z: g.save.pos.z }; });
check('a game saved on holiday remembers the gate at home, not the island', Math.abs(saved.x - s.gateX) < 0.1 && Math.abs(saved.z - s.gateZ) < 0.1, JSON.stringify(saved));

// ---- 5. closing the game on holiday -----------------------------------------------------------
await start();
await page.waitForTimeout(600);
s = await state();
check('reopened, the player is back at the airport with the stamp kept', s.phase === 'none' && !s.aboard && Math.abs(s.x - s.gateX) < 1.5 && s.z < 60 && s.stamps === 1 && !s.isle, JSON.stringify({ x: s.x, z: s.z, stamps: s.stamps }));

// ---- 6. a second trip, and the flight home ----------------------------------------------------
await page.evaluate(() => { const g = window.__es; g.eventTimer = 1e9; g.save.settings.music = false; g.save.settings.sfx = false; g.save.clock = 0.4; });
await toGate();
await boardingCall(true);
await page.waitForTimeout(300);
// Fly to the same place again if it is on the board; any destination will do for the trip home.
const cash1 = (await state()).cash;
await page.locator('.flight-view button').click();
await speed(3);
check('a second flight lands too', await until(() => window.__es.flight.phase === 'there'));
await speed(1);
await page.waitForTimeout(500);
s = await state();
const again = s.dest === dest;
check('the bonus is paid once per destination', again ? Math.abs(s.cash - (cash1 - s.fare)) < 1 && s.stamps === 1 : s.stamps === 2 && Math.abs(s.cash - (cash1 - s.fare + s.fare * 12)) < 1, JSON.stringify({ again, stamps: s.stamps, change: s.cash - cash1 }));
await page.locator('.flight-view button').click();
await page.waitForTimeout(500);
s = await state();
check('"Fly home" seats the player for the flight back, free of charge', s.phase === 'leaving' && s.aboard && s.hud === 'hidden' && s.note === 'Flying home', JSON.stringify({ phase: s.phase, note: s.note }));
const cash2 = s.cash;
await shot('flight-6-leaving');
check('the flight home ends back in the terminal', await until(() => window.__es.flight.phase === 'none'));
await page.waitForTimeout(800);
s = await state();
check('the player steps out at the gate, the island is put away and nothing more was charged', !s.aboard && Math.abs(s.x - s.gateX) < 0.2 && Math.abs(s.z - s.gateZ) < 0.2 && !s.isle && s.cash === cash2 && s.hud === 'visible', JSON.stringify({ x: s.x, z: s.z, isle: s.isle }));
await shot('flight-7-home');

// ---- 7. the map from the island ---------------------------------------------------------------
await boardingCall(true);
await page.waitForTimeout(300);
await page.locator('.flight-view button').click();
await speed(3);
await until(() => window.__es.flight.phase === 'there');
await speed(1);
await page.evaluate(() => window.__es.travel('burger'));
await page.waitForTimeout(600);
s = await state();
check('the map takes the player home from the island', s.phase === 'none' && !s.aboard && s.z < 60 && s.x < 60 && !s.isle, JSON.stringify({ phase: s.phase, x: s.x, z: s.z }));

check('no console errors', errors.length === 0, errors.slice(0, 5).join(' | '));
console.log(`\n${count - failed}/${count} checks passed`);
await browser.close();
process.exit(failed ? 1 : 0);
