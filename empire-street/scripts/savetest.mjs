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

/**
 * A browser profile. `cloud`: milliseconds the stand-in account store takes to answer, or null
 * for none. `seed`: a save already on the device when it first opens. `blocked`: the browser
 * refuses to store anything, as some embedded web views do.
 */
const device = async (cloud = null, { seed = null, blocked = false } = {}) => {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 });
  if (blocked) {
    await context.addInitScript(() => {
      Object.defineProperty(window, 'localStorage', { get() { throw new DOMException('blocked', 'SecurityError'); } });
    });
  }
  if (seed) {
    await context.addInitScript((text) => {
      if (localStorage.getItem('seeded')) return;
      localStorage.setItem('seeded', '1');
      localStorage.setItem('empire-street-save', text);
    }, JSON.stringify(seed));
  }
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
  await page.goto(new URL('?world=street', url).href);
  await page.waitForFunction(() => window.__es && !document.querySelector('.boot-play')?.disabled, null, { timeout: 30_000 });
  await page.click('.boot-play');
  await page.waitForTimeout(400);
  await page.evaluate(() => document.querySelector('.modal [data-act="collect"]')?.click());
};
const ready = (page) => page.waitForFunction(() => window.__es && !document.querySelector('.boot-play')?.disabled, null, { timeout: 40_000 });
const state = (page) => page.evaluate(() => {
  const g = window.__es;
  return { id: g.save.id, level: g.save.level, cash: Math.round(g.save.cash), unlocked: Object.keys(g.save.sites.burger.unlocked).length, playTime: g.save.stats.playTime, cloud: g.cloud?.state ?? 'none' };
});
/** Jumps a game forward: money, level, a few things built, and time on the clock. */
const progress = (page, { cash, level, pads, playTime }) => page.evaluate(({ cash, level, pads, playTime }) => {
  const g = window.__es;
  g.save.cash = cash;
  g.save.level = level;
  g.save.stats.playTime = playTime;
  for (let i = 0; i < pads; i++) { const pad = g.sites[0].pads[0]; if (pad) g.sites[0].unlock(pad.id); }
}, { cash, level, pads, playTime });
const cloudDoc = (name = 'game') => { const text = account.get(`data/users/viewer-1/${name}`); return text ? JSON.parse(text) : null; };
/** Uploads the game as it is right now and waits for it to land. */
const flush = async (page) => {
  const t = await page.evaluate(() => { const g = window.__es; const t = g.cloud.savedAt; g.save.cash += 1; g.persist(true, true); return t; }); // the extra dollar makes sure there is something new to send
  await page.waitForFunction((t) => window.__es.cloud.savedAt > t, t, { timeout: 10_000 }).catch(async (err) => {
    console.log('upload did not land:', JSON.stringify(await page.evaluate(() => { const g = window.__es; const c = g.cloud; return { state: c.state, failing: c.failing, writing: c.writing, savedAt: c.savedAt, pushedTime: c.pushedTime, playTime: g.save.stats.playTime, running: g.running }; })));
    throw err;
  });
};
const same = (got, want) => got.level === want.level && got.unlocked === want.unlocked && got.cash >= want.cash && got.cash - want.cash < 500;

// ---- 1. this device only: leave and come back --------------------------------
const a = await device();
await a.goto(new URL('?world=street', url).href);
await ready(a);
const untouched = await a.evaluate(() => JSON.parse(JSON.stringify(window.__es.save)));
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
/** A game with real progress and a great deal of play time, unrelated to the one in the account. */
const stranger = await b.evaluate(() => ({ ...JSON.parse(JSON.stringify(window.__es.save)), id: 'strangergame1', level: 3, lifetime: 800 }));
stranger.stats.playTime = 99_999;
await b.context().close();

// ---- 3. cloud save -----------------------------------------------------------
const c = await device(40);
await boot(c);
check('the cloud save connects', (await state(c)).cloud === 'on');
check('an untouched game is not uploaded', cloudDoc() === null);
await progress(c, { cash: 9000, level: 8, pads: 3, playTime: 1200 });
const builtInAccount = () => Object.keys(JSON.parse(cloudDoc()?.json ?? '{"sites":{"burger":{"unlocked":{}}}}').sites.burger.unlocked).length;
for (let i = 0; i < 60 && builtInAccount() < 3; i++) await c.waitForTimeout(250);
const first = cloudDoc();
check('purchases reach the account within seconds', !!first && first.level === 8 && builtInAccount() === 3, first ? `level ${first.level}, ${builtInAccount()} built` : 'nothing saved');
await c.click('[data-open="settings"]');
await c.waitForSelector('.sheet.on [data-cloud]');
const line = await c.textContent('[data-cloud]');
check('settings says where the game is saved', /Saved to your account/.test(line), line.slice(0, 60));
await c.evaluate(() => { window.__es.save.cash = 9100; });
const savedBefore = cloudDoc().savedAt;
await c.click('[data-act="savenow"]', { force: true });
for (let i = 0; i < 40 && cloudDoc().savedAt === savedBefore; i++) await c.waitForTimeout(100);
check('Save now uploads at once', cloudDoc().savedAt > savedBefore && JSON.parse(cloudDoc().json).cash >= 9100);
await c.evaluate(() => document.querySelector('.sheet-close').click());

// the device forgets everything (app data cleared, private window, another phone)
await flush(c);
const before = await state(c);
await c.evaluate(() => { window.__es.persist = () => {}; localStorage.clear(); });
await boot(c);
const back = await state(c);
check('with local data wiped, the game comes back from the account', back.id === before.id && back.level === before.level && back.unlocked === before.unlocked && back.cash >= before.cash - 5, JSON.stringify(back));
await c.context().close();

// a second device signed in to the same account
const d = await device(40);
await d.goto(new URL('?world=street', url).href);
await ready(d);
const hint = await d.textContent('.boot-hint');
const other = await state(d);
check('another device on the same account opens the same game', other.id === before.id && other.level === before.level && other.unlocked === before.unlocked, JSON.stringify(other));
check('the start screen says the game came from the account', /loaded from your account/.test(hint), hint);
await d.context().close();

// ---- 4. the account is slow, or the browser stores nothing --------------------
const e = await device(5000); // nothing on the device, and the account takes five seconds
await boot(e);
const waited = await state(e);
check('with nothing on the device, the game waits for a slow account', waited.id === before.id && waited.level === before.level, JSON.stringify(waited));
await e.context().close();

const f = await device(300, { blocked: true }); // a web view that keeps no data at all
await boot(f);
const f1 = await state(f);
check('with storage blocked, the game still opens from the account', f1.id === before.id && f1.level === before.level, JSON.stringify(f1));
await progress(f, { cash: 12_000, level: 9, pads: 1, playTime: 1500 });
await flush(f);
await f.goto('about:blank'); // the app is closed
await boot(f);
const f2 = await state(f);
check('with storage blocked, closing and reopening keeps the progress', f2.level === 9 && f2.cash >= 12_000 - 5 && f2.unlocked === f1.unlocked + 1, JSON.stringify(f2));
const owned = { id: f2.id, level: f2.level, unlocked: f2.unlocked };
await f.context().close();

// ---- 5. a different game on the device never replaces the account's -----------
const g = await device(40, { seed: stranger });
await boot(g);
await g.waitForSelector('.modal [data-pick]');
check('a different game on the device is put to the player, not uploaded', (await state(g)).cloud === 'conflict' && cloudDoc().id === owned.id, `state ${(await state(g)).cloud}`);
// however long it is played, and however often it saves, the account is left alone
await g.evaluate(() => { const s = window.__es; s.save.stats.playTime += 50_000; s.save.cash += 500; s.persist(true, true); s.persist(true); });
await g.waitForTimeout(1500);
check('playing it longer than the account game changes nothing', cloudDoc().id === owned.id && cloudDoc().level === owned.level, `account level ${cloudDoc().level}`);
await g.click('[data-pick="device"]');
await g.waitForFunction(() => window.__es.cloud.state === 'on', null, { timeout: 10_000 });
check('keeping the device game uploads it and keeps the other as the previous game', cloudDoc().id === 'strangergame1' && cloudDoc('previous')?.id === owned.id, `game ${cloudDoc().id}, previous ${cloudDoc('previous')?.id}`);
await g.click('[data-open="settings"]');
await g.waitForSelector('.sheet.on [data-act="bringback"]');
await Promise.all([g.waitForNavigation(), g.click('[data-act="bringback"]', { force: true })]);
await ready(g);
const swapped = await state(g);
check('Bring back swaps the previous game in', swapped.id === owned.id && swapped.level === owned.level && cloudDoc().id === owned.id && cloudDoc('previous')?.id === 'strangergame1', JSON.stringify(swapped));
await g.context().close();

// ---- 6. the account answers after play has begun ------------------------------
const h = await device(10_000, { seed: stranger }); // a game on the device, so the start screen waits only five seconds
await boot(h);
check('a slow account does not hold up a device that has a game', (await state(h)).id === 'strangergame1' && (await state(h)).cloud === 'connecting');
await h.waitForSelector('.modal [data-pick]', { timeout: 20_000 });
check('a late answer still asks rather than overwrites', (await state(h)).cloud === 'conflict' && cloudDoc().id === owned.id);
await Promise.all([h.waitForNavigation(), h.click('[data-pick="account"]')]);
await ready(h);
const taken = await state(h);
check('choosing the account game loads it and keeps the device game as the previous one', taken.id === owned.id && taken.level === owned.level && cloudDoc('previous')?.id === 'strangergame1', JSON.stringify(taken));
await h.context().close();

const i = await device(7000, { seed: untouched }); // an untouched game on the device
await i.goto(new URL('?world=street', url).href);
await ready(i);
await i.waitForFunction((id) => window.__es?.save.id === id, owned.id, { timeout: 30_000 });
await ready(i);
check('an untouched game gives way to the account game by itself', (await state(i)).level === owned.level);
await i.context().close();

// ---- 7. a game saved by an older build is carried over -------------------------
const games = new Map(account);
account.clear();
const legacy = JSON.parse(games.get('data/users/viewer-1/game'));
const oldSave = JSON.parse(legacy.json);
delete oldSave.id;
delete legacy.id;
account.set('data/users/viewer-1/save', JSON.stringify({ ...legacy, json: JSON.stringify(oldSave) }));
const j = await device(40);
await boot(j);
const carried = await state(j);
check('a game saved by an older build opens', carried.level === owned.level && carried.unlocked === owned.unlocked && carried.id.length > 0, JSON.stringify(carried));
await j.evaluate(() => { window.__es.save.cash += 100; });
await flush(j);
check('and is saved in the new place under its own id', cloudDoc()?.id === carried.id && cloudDoc('save') !== null);

// ---- 8. start over and restore keep the account in step ----------------------
await j.click('[data-open="settings"]');
await j.waitForSelector('.sheet.on [data-act="code"]');
await j.click('[data-act="code"]', { force: true });
await j.waitForSelector('textarea[data-code]');
const code = await j.inputValue('textarea[data-code]');
await j.click('[data-act="reset"]', { force: true });
await Promise.all([j.waitForNavigation(), j.click('[data-act="reset"]', { force: true })]);
await ready(j);
const wiped = await state(j);
check('Start over begins a new game and empties the account slot', wiped.level === 1 && wiped.unlocked === 0 && cloudDoc() === null && cloudDoc('save') === null, JSON.stringify(wiped));
check('the game that was reset is kept as the previous game', cloudDoc('previous')?.level === owned.level);
await j.reload();
await ready(j);
check('the old game does not come back by itself', (await state(j)).level === 1);
await j.click('.boot-play');
await j.waitForTimeout(400);
await j.click('[data-open="settings"]');
await j.waitForSelector('.sheet.on textarea[data-paste]');
await j.fill('textarea[data-paste]', code);
await j.click('[data-act="checkcode"]', { force: true });
await j.waitForSelector('[data-act="restore"]');
await Promise.all([j.waitForNavigation(), j.click('[data-act="restore"]', { force: true })]);
await ready(j);
const restored = await state(j);
check('a restored code is saved to the account as well', restored.level === owned.level && cloudDoc()?.level === owned.level, `device level ${restored.level}, account level ${cloudDoc()?.level}`);

console.log(errors.length ? `\nConsole errors:\n${errors.join('\n')}` : '\nNo console errors.');
if (errors.length) failed++;
console.log(`${count - failed}/${count} checks passed`);
await browser.close();
process.exit(failed ? 1 : 0);
