// Checks that progress is not lost: leaving and reopening, a damaged or missing local save,
// and the cloud save used when the game runs as a claude.ai artifact (a stand-in store here).
// Usage: node scripts/savetest.mjs   (dev or preview server must be running)
import { createRequire } from 'node:module';

const { chromium } = createRequire(import.meta.url)('playwright');
const url = process.env.ES_URL ?? 'http://localhost:5183/';
const browser = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const errors = [];

let failed = 0;
let count = 0;
const check = (name, ok, detail = '') => {
  count++;
  if (!ok) failed++;
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? '  ' + detail : ''}`);
};

/** The account store the artifact host would provide, kept on this side so it outlives the page. */
const account = new Map();

/** A browser profile. `cloud`: milliseconds the stand-in account store takes to answer, or null for none. */
const device = async (cloud = null) => {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 });
  if (cloud !== null) {
    await context.exposeFunction('__cloudGet', (path) => account.get(path) ?? null);
    await context.exposeFunction('__cloudSet', (path, text) => { if (text === null) account.delete(path); else account.set(path, text); });
    await context.addInitScript((delay) => {
      const wait = (ms) => new Promise((r) => setTimeout(r, ms));
      window.claude = {
        use: async (name) => {
          await wait(delay);
          if (name === 'user') return { id: async () => 'viewer-1' };
          if (name !== 'db') return null;
          return {
            doc: (path) => ({
              get: async () => { const text = await window.__cloudGet(path); return { exists: text !== null, data: () => (text === null ? undefined : JSON.parse(text)) }; },
              set: async (data) => { await window.__cloudSet(path, JSON.stringify(data)); },
              delete: async () => { await window.__cloudSet(path, null); },
            }),
          };
        },
      };
    }, cloud);
  }
  const page = await context.newPage();
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', (e) => errors.push('pageerror: ' + e.message));
  return page;
};
const boot = async (page) => {
  await page.goto(url);
  await page.waitForFunction(() => window.__es && !document.querySelector('.boot-play')?.disabled, null, { timeout: 30_000 });
  await page.click('.boot-play');
  await page.waitForTimeout(400);
  await page.evaluate(() => document.querySelector('.modal button')?.click());
};
const state = (page) => page.evaluate(() => {
  const g = window.__es;
  return { level: g.save.level, cash: Math.round(g.save.cash), unlocked: Object.keys(g.save.sites.burger.unlocked).length, playTime: g.save.stats.playTime, cloud: g.cloud?.state ?? 'none' };
});
/** Jumps a game forward: money, level, a few things built, and time on the clock. */
const progress = (page, { cash, level, pads, playTime }) => page.evaluate(({ cash, level, pads, playTime }) => {
  const g = window.__es;
  g.save.cash = cash;
  g.save.level = level;
  g.save.stats.playTime = playTime;
  for (let i = 0; i < pads; i++) { const pad = g.sites[0].pads[0]; if (pad) g.sites[0].unlock(pad.id); }
}, { cash, level, pads, playTime });
const cloudDoc = () => { const text = account.get('data/users/viewer-1/save'); return text ? JSON.parse(text) : null; };
const same = (got, want) => got.level === want.level && got.unlocked === want.unlocked && got.cash >= want.cash && got.cash - want.cash < 500;

// ---- 1. this device only: leave and come back --------------------------------
const a = await device();
await boot(a);
await progress(a, { cash: 4321, level: 6, pads: 2, playTime: 600 });
// Money earned in the last moment before leaving, between two automatic saves.
await a.evaluate(() => { window.__es.save.cash = 4400; });
const left = await state(a);
await a.goto('about:blank'); // the page goes away, as when the app is closed
await boot(a);
check('leaving and reopening keeps everything, to the last moment', same(await state(a), left), JSON.stringify(await state(a)));

await a.evaluate(() => { window.__es.save.cash = 4500; });
const again = await state(a);
const b = await a.context().newPage();
await a.close(); // the tab is closed outright
await boot(b);
check('closing the tab and opening a new one keeps everything', same(await state(b), again), JSON.stringify(await state(b)));

// ---- 2. the main local copy is lost or damaged -------------------------------
const plant = async (page, action) => {
  await page.evaluate((action) => {
    const g = window.__es;
    g.persist = () => {};
    if (action === 'remove') localStorage.removeItem('empire-street-save');
    else localStorage.setItem('empire-street-save', '{"v":2,"cash":12');
  }, action);
  await boot(page);
  return state(page);
};
const kept = await state(b);
const afterLoss = await plant(b, 'remove');
check('a lost save is recovered from the backup copy', afterLoss.level === kept.level && afterLoss.unlocked === kept.unlocked, JSON.stringify(afterLoss));
const afterDamage = await plant(b, 'damage');
check('a damaged save is recovered from the backup copy', afterDamage.level === kept.level && afterDamage.unlocked === kept.unlocked, JSON.stringify(afterDamage));
check('without an account store the cloud save stays off', afterDamage.cloud === 'off');
await b.context().close();

// ---- 3. cloud save -----------------------------------------------------------
const c = await device(40);
await boot(c);
check('the cloud save connects', (await state(c)).cloud === 'on');
await progress(c, { cash: 9000, level: 8, pads: 3, playTime: 1200 });
const builtInAccount = () => Object.keys(JSON.parse(cloudDoc()?.json ?? '{"sites":{"burger":{"unlocked":{}}}}').sites.burger.unlocked).length;
for (let i = 0; i < 60 && builtInAccount() < 3; i++) await c.waitForTimeout(250);
const first = cloudDoc();
check('purchases reach the account within seconds', !!first && first.level === 8 && builtInAccount() === 3, first ? `level ${first.level}, ${builtInAccount()} built` : 'nothing saved');
await c.click('[data-open="settings"]');
await c.waitForSelector('.sheet.on [data-cloud]');
const line = await c.textContent('[data-cloud]');
check('settings says where the game is saved', /to your account/.test(line), line.slice(0, 60));
await c.evaluate(() => document.querySelector('.sheet-close').click());

// the device forgets everything (app data cleared, private window, another phone)
const before = await state(c);
await c.evaluate(() => { window.__es.persist(true); });
await c.waitForTimeout(4500);
await c.evaluate(() => { window.__es.persist(true); });
await c.waitForFunction((t) => window.__es.cloud.savedAt > t, await c.evaluate(() => window.__es.cloud.savedAt - 1), { timeout: 10_000 }).catch(() => {});
await c.evaluate(() => { window.__es.persist = () => {}; localStorage.clear(); });
await boot(c);
const back = await state(c);
check('with local data wiped, the game comes back from the account', back.level === before.level && back.unlocked === before.unlocked && back.cash >= before.cash - 5, JSON.stringify(back));

// a second device signed in to the same account
const d = await device(40);
await boot(d);
const other = await state(d);
check('another device on the same account opens the same game', other.level === before.level && other.unlocked === before.unlocked, JSON.stringify(other));
await d.context().close();

// ---- 4. a slow answer never costs the further-along game ----------------------
const e = await device(5000); // answers after the game has already started
await boot(e);
await progress(e, { cash: 100, level: 2, pads: 1, playTime: 90 });
await e.waitForFunction(() => window.__es.cloud.state !== 'connecting', null, { timeout: 20_000 });
await e.evaluate(() => { window.__es.persist(true); });
await e.waitForTimeout(600);
check('a shorter local game does not overwrite the account', (await state(e)).cloud === 'ahead' && cloudDoc().level === before.level, `state ${(await state(e)).cloud}, account level ${cloudDoc().level}`);
await e.click('[data-open="settings"]');
await e.waitForSelector('.sheet.on [data-act="cloudload"]');
await Promise.all([e.waitForNavigation(), e.click('[data-act="cloudload"]', { force: true })]);
await e.waitForFunction(() => window.__es && !document.querySelector('.boot-play')?.disabled, null, { timeout: 30_000 });
const loaded = await state(e);
check('Load brings the account game onto this device', loaded.level === before.level && loaded.unlocked === before.unlocked, JSON.stringify(loaded));
await e.context().close();

// ---- 5. start over and restore keep the account in step ----------------------
await c.click('[data-open="settings"]');
await c.waitForSelector('.sheet.on [data-act="code"]');
await c.click('[data-act="code"]', { force: true });
await c.waitForSelector('textarea[data-code]');
const code = await c.inputValue('textarea[data-code]');
await c.click('[data-act="reset"]', { force: true });
await Promise.all([c.waitForNavigation(), c.click('[data-act="reset"]', { force: true })]);
await c.waitForFunction(() => window.__es && !document.querySelector('.boot-play')?.disabled, null, { timeout: 30_000 });
const wiped = await state(c);
check('Start over clears the account copy too, so the old game stays gone', wiped.level === 1 && wiped.unlocked === 0 && cloudDoc() === null, JSON.stringify(wiped));
await c.click('.boot-play');
await c.waitForTimeout(400);
await c.click('[data-open="settings"]');
await c.waitForSelector('.sheet.on textarea[data-paste]');
await c.fill('textarea[data-paste]', code);
await c.click('[data-act="checkcode"]', { force: true });
await c.waitForSelector('[data-act="restore"]');
await Promise.all([c.waitForNavigation(), c.click('[data-act="restore"]', { force: true })]);
await c.waitForFunction(() => window.__es && !document.querySelector('.boot-play')?.disabled, null, { timeout: 30_000 });
const restored = await state(c);
check('a restored code is saved to the account as well', restored.level === before.level && cloudDoc()?.level === before.level, `device level ${restored.level}, account level ${cloudDoc()?.level}`);

console.log(errors.length ? `\nConsole errors:\n${errors.join('\n')}` : '\nNo console errors.');
if (errors.length) failed++;
console.log(`${count - failed}/${count} checks passed`);
await browser.close();
process.exit(failed ? 1 : 0);
