// Version line in Settings: with no release store, with one that matches, and with a newer release.
import { createRequire } from 'node:module';
const { chromium } = createRequire('/home/user/Hisan-Ali-Portfolio-Website/empire-street/scripts/x.mjs')('playwright');
const out = process.argv[2] ?? '';
const browser = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const url = 'http://localhost:5183/';
let bad = 0;
const ok = (name, pass, extra = '') => { console.log((pass ? 'PASS ' : 'FAIL ') + name + (extra ? '  ' + extra : '')); if (!pass) bad++; };

async function run(name, release) {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 });
  const errors = [];
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', (e) => errors.push('pageerror: ' + e.message));
  if (release !== undefined) {
    await page.addInitScript((rel) => {
      window.__rel = rel;
      window.claude = { use: async (n) => n === 'db' ? { doc: () => ({ get: async () => ({ exists: !!window.__rel, data: () => window.__rel }) }) } : null };
    }, release);
  }
  await page.goto(url); await page.locator('.boot-version').waitFor({ state: 'attached' });
  const boot = await page.evaluate(() => document.querySelector('.boot-version')?.textContent);
  await page.goto(new URL('?world=street', url).href);
  await page.waitForFunction(() => window.__es && !document.querySelector('.boot-play')?.disabled);
  if (out) await page.screenshot({ path: `${out}/boot-${name}.png` });
  await page.evaluate(() => { window.__es.persist = () => {}; });
  await page.click('.boot-play');
  await page.waitForTimeout(1200);
  const toast = await page.evaluate(() => [...document.querySelectorAll('.toast')].map((t) => t.textContent).join(' | '));
  await page.evaluate(() => document.querySelector('[data-open="settings"]').click());
  await page.waitForTimeout(500);
  const row = await page.evaluate(() => document.querySelector('[data-release]')?.textContent.replace(/\s+/g, ' ').trim());
  if (out) await page.screenshot({ path: `${out}/settings-${name}.png` });
  // Pressing the button asks again; flip the store to a newer release for the matching case.
  if (name === 'current') {
    await page.evaluate(() => { window.__rel = { build: 9998, version: '1.0' }; document.querySelector('[data-act="checkupdate"]').click(); });
    await page.waitForTimeout(500);
    const after = await page.evaluate(() => document.querySelector('[data-release]')?.textContent.replace(/\s+/g, ' ').trim());
    ok('button re-checks and finds the newer release', /Version 1\.0 is out/.test(after), after);
  }
  await page.close();
  return { boot, toast, row, errors };
}

const none = await run('none');
ok('start screen shows the version', /^Version \d+\.\d+(\.\d+)? · build \d+$/.test(none.boot), none.boot);
ok('settings shows version, build and date', /Version \d[\d.]+ Build \d+ · released \d+ \w+ \d{4}/.test(none.row), none.row);
ok('no store: no status badge, plain advice', /pick up new versions/.test(none.row) && !/Up to date|is out/.test(none.row));
ok('no store: no errors', none.errors.length === 0, none.errors.join('; '));

const cur = await run('current', { build: 1, version: '0.1' });
ok('matching release: Up to date', /Up to date/.test(cur.row), cur.row);
ok('matching release: no toast', !/is out/.test(cur.toast), cur.toast);

const behind = await run('behind', { build: 9999, version: '9.9' });
ok('newer release: says so', /Version 9\.9 is out/.test(behind.row) && /open it again/.test(behind.row), behind.row);
ok('newer release: toast on start', /Version 9\.9 is out/.test(behind.toast), behind.toast);

const junk = await run('junk', { build: '<img src=x>', version: '<b>hi</b>' });
ok('bad release document is ignored', !/is out|Up to date|<b>/.test(junk.row), junk.row);
ok('bad release document: no errors', junk.errors.length === 0, junk.errors.join('; '));

console.log(bad ? `${bad} FAILED` : 'ALL PASS');
await browser.close();
process.exit(bad ? 1 : 0);
