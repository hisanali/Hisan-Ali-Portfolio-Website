// Checks the recovery code (back up on one device, restore on another), tester codes, and the camera angle and zoom.
// Usage: node scripts/recoverytest.mjs [shotDir]   (dev or preview server must be running)
// ES_LOAD=<save.json> plants a real save first, to see how long its code comes out.
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';

const { chromium } = createRequire(import.meta.url)('playwright');
const [shotDir = ''] = process.argv.slice(2);
const url = process.env.ES_URL ?? 'http://localhost:5183/';
const origin = new URL(url).origin;
const browser = await chromium.launch({ channel: process.env.ES_BROWSER, args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const errors = [];

let failed = 0;
let count = 0;
const check = (name, ok, detail = '') => {
  count++;
  if (!ok) failed++;
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? '  ' + detail : ''}`);
};

/** A separate browser profile stands in for a separate device. */
const device = async (permissions = []) => {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, permissions });
  const page = await context.newPage();
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', (e) => errors.push('pageerror: ' + e.message));
  return page;
};
const boot = async (page) => {
  await page.goto(new URL('?world=street', url).href);
  await page.waitForFunction(() => window.__es && !document.querySelector('.boot-play')?.disabled);
  await page.click('.boot-play');
  await page.waitForTimeout(400);
  await page.evaluate(() => document.querySelector('.modal button')?.click());
};
const openSettings = async (page) => {
  await page.click('[data-open="settings"]');
  await page.waitForSelector('.sheet.on [data-act="code"], .sheet.on textarea[data-code]');
};
const state = (page) => page.evaluate(() => {
  const g = window.__es;
  return {
    x: g.player.x, z: g.player.z, level: g.save.level, cash: Math.round(g.save.cash), lifetime: Math.round(g.save.lifetime),
    owned: Object.keys(g.save.sites).filter((id) => g.save.sites[id].owned), unlocked: Object.keys(g.save.sites.burger.unlocked).length,
    view: g.save.settings.view, yaw: g.stage.yaw,
  };
});

const near = (got, want) => got >= want && got - want <= Math.max(500, want * 0.02);

// ---- 1. the first device makes a code ---------------------------------------
const a = await device(['clipboard-read', 'clipboard-write']);
await a.goto(new URL('?world=street', url).href);
await a.waitForFunction(() => window.__es);
if (process.env.ES_LOAD) {
  await a.evaluate((text) => { window.__es.persist = () => {}; localStorage.setItem('empire-street-save', text); }, readFileSync(process.env.ES_LOAD, 'utf8'));
}
await boot(a);
if (!process.env.ES_LOAD) {
  await a.evaluate(() => {
    const g = window.__es;
    g.save.cash = 54_321;
    g.save.level = 9;
    g.save.lifetime = 87_654;
    for (let i = 0; i < 3; i++) { const pad = g.sites[0].pads[0]; if (pad) g.sites[0].unlock(pad.id); }
  });
}
const before = await state(a);
await openSettings(a);
if (shotDir) await a.screenshot({ path: `${shotDir}/settings.png` });
await a.click('[data-act="code"]', { force: true });
await a.waitForSelector('textarea[data-code]');
const code = await a.inputValue('textarea[data-code]');
check('settings makes a recovery code', /^ES[01]\.[A-Za-z0-9_-]+\.[a-z0-9]{7}$/.test(code), `${code.length} characters, starts ${code.slice(0, 14)}…`);
await a.click('[data-act="copycode"]', { force: true });
await a.waitForTimeout(300);
const clip = await a.evaluate(() => navigator.clipboard.readText());
check('Copy code puts it on the clipboard', clip === code, await a.textContent('[data-code-note]'));
if (shotDir) { await a.evaluate(() => document.querySelector('.sheet-body').scrollTo(0, 250)); await a.screenshot({ path: `${shotDir}/settings-code.png` }); }

// ---- 2. bad codes are refused with a reason ---------------------------------
const b = await device();
await boot(b);
const fresh = await state(b);
check('the second device starts empty', fresh.level === 1 && fresh.unlocked === 0, JSON.stringify({ level: fresh.level, cash: fresh.cash }));
await openSettings(b);
const tryCode = async (text) => {
  await b.fill('textarea[data-paste]', text);
  await b.click('[data-act="checkcode"]', { force: true });
  await b.waitForSelector('.recovery .bad, .recovery [data-act="restore"]');
  return (await b.textContent('.recovery .bad, .recovery .good:not([data-code-note])')) ?? '';
};
const clipped = await tryCode(code.slice(0, code.length - 40) + code.slice(-8));
check('a clipped code is refused', /missing or changed/.test(clipped), clipped);
const junk = await tryCode('hello world');
check('text that is not a code is refused', /does not look like/.test(junk), junk);
const afterBad = await state(b);
check('refused codes leave progress alone', afterBad.level === 1 && afterBad.cash === fresh.cash);


// ---- 2b. tester codes pay out on every tap ----------------------------------
// Crossing an earning milestone can pay an achievement reward on top, hence the ranges.
const cash0 = (await state(b)).cash;
await b.fill('textarea[data-paste]', ' es5k ');
await b.click('[data-act="checkcode"]', { force: true });
await b.waitForSelector('[data-gift]');
await b.click('[data-act="checkcode"]', { force: true });
await b.waitForTimeout(150);
const cash2 = (await state(b)).cash;
check('the ES5K tester code adds $5,000 on every tap', cash2 - cash0 >= 10_000 && cash2 - cash0 < 11_000 && (await b.inputValue('textarea[data-paste]')).trim() === 'es5k', `${cash0} → ${cash2}`);
await b.fill('textarea[data-paste]', 'ES1M');
await b.click('[data-act="checkcode"]', { force: true });
await b.waitForTimeout(150);
const cash3 = (await state(b)).cash;
check('the ES1M tester code adds $1,000,000', cash3 - cash2 >= 1_000_000 && cash3 - cash2 < 1_100_000, `${cash2} → ${cash3}`);
if (shotDir) { await b.evaluate(() => document.querySelector('.sheet-body').scrollTo(0, 400)); await b.screenshot({ path: `${shotDir}/settings-gift.png` }); }
// Any amount can go between ES and K.
const pay = async (text) => {
  const from = (await state(b)).cash;
  await b.fill('textarea[data-paste]', text);
  await b.click('[data-act="checkcode"]', { force: true });
  await b.waitForTimeout(150);
  return (await state(b)).cash - from;
};
const p250 = await pay('ES250K');
check('ES250K adds $250,000', p250 >= 250_000 && p250 < 300_000, `+${p250}`);
const p75 = await pay('es 7.5 k');
check('ES7.5K adds $7,500', p75 >= 7_500 && p75 < 9_000, `+${p75}`);
const p3m = await pay('ES3M');
check('ES3M adds $3,000,000', p3m >= 3_000_000 && p3m < 3_300_000, `+${p3m}`);
const none = await pay('ESK');
check('ES and K with no amount between them pays nothing', none === 0, `+${none}`);
// Last, because money on this scale sets off achievement payouts of its own.
const p2b = await pay('ES2B');
check('ES2B adds $2,000,000,000', p2b >= 2e9 && p2b < 2.2e9, `+${p2b}`);
const p1t = await pay('es1.5t');
check('One recovery entry with neutral confirmation', !(await b.locator('[data-cash-code]').count()) && (await b.innerText('[data-gift]')) === 'Code applied.');
check('ES1.5T adds $1,500,000,000,000', p1t >= 1.5e12 && p1t < 1.65e12, `+${p1t}`);
await b.evaluate(() => { const g = window.__es; g.save.cash = 50; g.persist(); });

// ---- 3. typing in the box does not walk the player --------------------------
await b.click('textarea[data-paste]');
const p0 = await state(b);
await b.keyboard.down('w'); await b.waitForTimeout(500); await b.keyboard.up('w');
await b.keyboard.down('d'); await b.waitForTimeout(300); await b.keyboard.up('d');
const p1 = await state(b);
check('typing in the code box does not move the player', Math.hypot(p1.x - p0.x, p1.z - p0.z) < 0.05, `moved ${Math.hypot(p1.x - p0.x, p1.z - p0.z).toFixed(2)} m`);

// ---- 4. the real code restores everything, even with spaces and line breaks --
const messy = '  "' + code.replace(/(.{60})/g, '$1\n') + '"  ';
const found = await tryCode(messy);
check('a good code is recognised before anything is replaced', /Code found: level/.test(found), found);
if (shotDir) { await b.evaluate(() => document.querySelector('.sheet-body').scrollTo(0, 400)); await b.screenshot({ path: `${shotDir}/settings-restore.png` }); }
await Promise.all([b.waitForNavigation(), b.click('[data-act="restore"]', { force: true })]);
await b.waitForFunction(() => window.__es && !document.querySelector('.boot-play')?.disabled);
await b.click('.boot-play');
await b.waitForTimeout(400);
const after = await state(b);
check('restoring brings back level, money, businesses and unlocks',
  // The first device kept trading for a moment between the reading above and making its code.
  after.level === before.level && near(after.lifetime, before.lifetime) && near(after.cash, before.cash)
  && after.owned.join() === before.owned.join() && after.unlocked === before.unlocked,
  JSON.stringify({ level: after.level, cash: after.cash, owned: after.owned, unlocked: after.unlocked }));
const offline = await b.evaluate(() => !!document.querySelector('.modal .modal-amount'));
check('an old code does not pay out offline earnings', !offline);

// ---- 5. angled camera --------------------------------------------------------
check('the camera looks from the right by default', before.view === 'right' && before.yaw > 0.2, `yaw ${before.yaw}`);
await a.evaluate(() => document.querySelector('.sheet-close').click());
await a.waitForTimeout(350);
const walk = async (page, key, ms) => {
  const s0 = await state(page);
  // By the game's own clock, so that a slow machine walks just as far.
  const t0 = await page.evaluate(() => window.__es.save.stats.playTime);
  await page.keyboard.down(key);
  await page.waitForFunction(([t, s]) => window.__es.save.stats.playTime - t >= s, [t0, ms / 1000], { timeout: 60_000, polling: 30 });
  await page.keyboard.up(key);
  await page.waitForTimeout(200);
  const s1 = await state(page);
  return { dx: s1.x - s0.x, dz: s1.z - s0.z };
};
await a.evaluate(() => { window.__es.travel('burger'); });
await a.waitForTimeout(300);
const up = await walk(a, 'w', 900);
check('W walks into the screen in the angled view', up.dz < -0.8 && Math.abs(Math.atan2(up.dx, -up.dz) - (-before.yaw)) < 0.2, `moved ${up.dx.toFixed(2)}, ${up.dz.toFixed(2)}`);
const entered = await state(a);
check('walking forward from map arrival enters Patty Palace', entered.z < 0 && Math.abs(entered.x-8)<1, JSON.stringify({x:entered.x,z:entered.z}));
// Measure horizontal input on clear pavement, away from the doorway jamb.
await a.evaluate(() => { const g=window.__es; g.travel('burger'); g.player.z=2.1; });
await a.waitForTimeout(300);
const right = await walk(a, 'd', 700);
check('D walks to the right of the screen', right.dx > 0.5 && Math.abs(right.dx * up.dx + right.dz * up.dz) < 0.25 * Math.hypot(right.dx, right.dz) * Math.hypot(up.dx, up.dz), `moved ${right.dx.toFixed(2)}, ${right.dz.toFixed(2)}`);
await a.click('[data-open="settings"]');
await a.waitForSelector('.sheet.on [data-act="view"]');
await a.click('[data-act="view"][data-id="left"]', { force: true });
await a.waitForTimeout(200);
const mirrored = await state(a);
check('Settings can move the camera to the left', mirrored.view === 'left' && Math.abs(mirrored.yaw + before.yaw) < 1e-6, `yaw ${mirrored.yaw}`);
if (shotDir) await a.screenshot({ path: `${shotDir}/settings-camera.png` });
await a.click('[data-act="view"][data-id="straight"]', { force: true });
await a.waitForTimeout(200);
const classic = await state(a);
check('Settings can set the camera straight', classic.view === 'straight' && classic.yaw === 0);
await a.evaluate(() => document.querySelector('.sheet-close').click());
await a.waitForTimeout(350);
if (shotDir) await a.screenshot({ path: `${shotDir}/classic.png` });
await a.evaluate(() => { const g = window.__es; g.player.x = 7; g.player.z = 2.6; });
await a.waitForTimeout(300);
const north = await walk(a, 'w', 900);
check('W walks straight north in the straight view', north.dz < -0.8 && Math.abs(north.dx) < 0.1, `moved ${north.dx.toFixed(2)}, ${north.dz.toFixed(2)}`);
await a.evaluate(() => window.__es.persist());
await boot(a);
const kept = await state(a);
check('the camera choice survives a reload', kept.view === 'straight' && kept.yaw === 0);

// ---- 6. zoom -------------------------------------------------------------------
const zoom = () => a.evaluate(() => ({ saved: window.__es.save.settings.zoom, target: window.__es.stage.zoom, height: window.__es.stage.camera.position.y }));
const z0 = await zoom();
check('the camera starts further out than the closest view', z0.saved > 1.2 && z0.saved === z0.target, `zoom ${z0.saved}`);
await a.mouse.move(195, 520);
await a.mouse.wheel(0, 240);
await a.waitForTimeout(700);
const z1 = await zoom();
check('the mouse wheel zooms out and the camera eases there', z1.saved > z0.saved && z1.height > z0.height * 1.03, `zoom ${z0.saved} → ${z1.saved.toFixed(3)}, camera height ${z0.height.toFixed(1)} → ${z1.height.toFixed(1)}`);
// Two fingers moving apart: the pinch zooms in and must not steer the player.
const spot = await state(a);
await a.evaluate(async () => {
  const area = document.querySelector('#game');
  const fire = (target, type, id, x, y) => target.dispatchEvent(new PointerEvent(type, { pointerId: id, pointerType: 'touch', clientX: x, clientY: y, bubbles: true, cancelable: true }));
  fire(area, 'pointerdown', 21, 150, 500);
  fire(area, 'pointerdown', 22, 240, 500);
  for (let i = 1; i <= 10; i++) {
    fire(window, 'pointermove', 21, 150 - i * 6, 500);
    fire(window, 'pointermove', 22, 240 + i * 6, 500);
    await new Promise((r) => setTimeout(r, 16));
  }
  fire(window, 'pointerup', 21, 90, 500);
  fire(window, 'pointerup', 22, 300, 500);
});
await a.waitForTimeout(700);
const z2 = await zoom();
const after2 = await state(a);
check('pinching with two fingers zooms in', z2.saved < z1.saved * 0.75 && z2.height < z1.height, `zoom ${z1.saved.toFixed(3)} → ${z2.saved.toFixed(3)}`);
check('a pinch does not walk the player', Math.hypot(after2.x - spot.x, after2.z - spot.z) < 0.05, `moved ${Math.hypot(after2.x - spot.x, after2.z - spot.z).toFixed(2)} m`);
await a.click('[data-open="settings"]');
await a.waitForSelector('.sheet.on [data-act="zoom"]');
await a.click('.sheet.on [data-act="zoom"]:last-child', { force: true });
await a.waitForTimeout(200);
const z3 = await zoom();
check('Settings can set the zoom to Far', z3.saved === 1.6 && (await a.getAttribute('.sheet.on [data-act="zoom"]:last-child', 'aria-pressed')) === 'true', `zoom ${z3.saved}`);
if (shotDir) { await a.evaluate(() => document.querySelector('.sheet-body').scrollTo(0, 120)); await a.screenshot({ path: `${shotDir}/settings-zoom.png` }); }
await a.evaluate(() => document.querySelector('.sheet-close').click());
await a.waitForTimeout(600);
if (shotDir) await a.screenshot({ path: `${shotDir}/far.png` });
await boot(a);
check('the zoom survives a reload', (await zoom()).saved === 1.6);

console.log(errors.length ? `\nConsole errors:\n${errors.join('\n')}` : '\nNo console errors.');
if (errors.length) failed++;
console.log(`${count - failed}/${count} checks passed`);
await browser.close();
process.exit(failed ? 1 : 0);
