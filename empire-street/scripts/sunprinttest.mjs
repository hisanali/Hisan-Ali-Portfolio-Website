import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { changeLineup, COUNTDOWN, emptyStudio, finishExposure, startExposure } from '../src/config/sunprint.ts';
const { webkit, devices } = createRequire(import.meta.url)('playwright');
const model = emptyStudio(),
  one = [{ mark: 0, profile: null }],
  two = [...one, { mark: 1, profile: null }];
assert(startExposure(model, 100, false, one));
assert(!startExposure(model, 110, true, two));
changeLineup(model, 130, two);
assert(!finishExposure(model, 99 + COUNTDOWN));
changeLineup(model, 100 + COUNTDOWN, []);
assert.equal(model.last.subjects.length, 2);
assert(startExposure(model, 120 + COUNTDOWN, true, one));
changeLineup(model, 150 + COUNTDOWN, []);
assert.equal(model.pending, null);
assert.equal(model.last.serial, 1);

const browser = await webkit.launch(),
  errors = [];
const url = process.env.ES_URL ?? 'http://127.0.0.1:5278/',
  shots = process.env.ES_SHOT_DIR;
const phone = (options = {}) => browser.newContext({ ...devices['iPhone 13'], deviceScaleFactor: 1, acceptDownloads: true, ...options });
const b = (p, name) => p.getByRole('button', { name, exact: true });
const wait = (p, fn, arg) => p.waitForFunction(fn, arg, { timeout: 35000 });
async function enter(ctx, name, code, legacy = false) {
  const p = await ctx.newPage();
  if (legacy)
    await p.route('**/assets/index-*.js', (route) =>
      route.fulfill({ path: process.env.ES_SUNPRINT_OLD_BUNDLE, contentType: 'application/javascript' }),
    );
  p.on('pageerror', (e) => errors.push(e.message));
  p.on('console', (m) => {
    if (m.type() === 'error' && /shader|GL_INVALID/i.test(m.text())) errors.push(m.text());
  });
  await p.goto(new URL('?world=street', url).href);
  if (await b(p, 'Essential only').isVisible()) await b(p, 'Essential only').click();
  if (!name) await p.locator('.boot-play').click();
  else {
    await p.locator('.boot-online').click();
    if (code) {
      await p.locator('[data-mode=join]').click();
      await p.locator('[name=code]').fill(code);
    }
    await p.locator('[name=name]').fill(name);
    for (const [k, v] of [
      ['gender', name === 'Maya' || name === 'Ivy' ? 'female' : 'male'],
      [
        'outfit',
        name === 'Maya' ? 'bistro' : name === 'Alex' ? 'varsity' : name === 'Ivy' ? 'midnight' : 'courier',
      ],
    ])
      await p
        .locator('label')
        .filter({ has: p.locator('[name=' + k + '][value=' + v + ']') })
        .click();
    await p.locator('.room-go').click();
  }
  await wait(
    p,
    (old) => window.__es?.running && (old ? window.__es.room.connected : window.__es.studio.available),
    legacy,
  );
  return p;
}
async function visit(p) {
  await b(p, 'World map').click();
  await b(p, 'Visit Sunprint Studio').click();
  await wait(p, () => window.__es.studio.model?.group.visible);
}
async function card(p, serial = 1) {
  await b(p, 'View postcard').click();
  await wait(p, () => document.querySelector('.sunprint-dialog img').naturalWidth === 960);
  const file = p.waitForEvent('download');
  await p.getByRole('link', { name: 'Save image' }).click();
  const download = await file;
  assert.equal(download.suggestedFilename(), 'sunprint-studio-' + serial + '.png');
  const bytes = await readFile(await download.path());
  assert.equal(bytes.readUInt32BE(16), 960);
  assert.equal(bytes.readUInt32BE(20), 690);
  await b(p, 'Close').click();
  return bytes;
}
try {
  const single = await phone(),
    solo = await enter(single);
  await visit(solo);
  await b(solo, 'Pose for postcard').click();
  await b(solo, 'Take photo').click();
  await b(solo, 'Step away').click();
  await wait(solo, () => !window.__es.studio.state.pending && !window.__es.studio.state.last);
  await b(solo, 'Pose for postcard').click();
  await b(solo, 'Take photo').click();
  const first = await card(solo);
  await solo.evaluate(() => window.__es.persist(true));
  await solo.close();
  const reSolo = await enter(single);
  await visit(reSolo);
  assert.deepEqual(await card(reSolo), first);
  await single.close();
  console.log(
    'PASS lone photographer can cancel, save an actual PNG, close the game and reprint the same portrait.',
  );
  const hc = await phone(),
    fc = await phone(),
    sc = await phone();
  const h = await enter(hc, 'Alex'),
    code = await h.evaluate(() => window.__es.room.code);
  const base = await h.evaluate(() => window.__es.save.cash);
  const f = await enter(fc, 'Maya', code),
    s = await enter(sc, 'Jo', code);
  await Promise.all([visit(h), visit(f), visit(s)]);
  await b(h, 'Pose for postcard').click();
  await wait(s, () => window.__es.room.friends.some((a) => a.restSpot?.kind === 'portrait' && !a.sitting));
  await b(s, 'Pose for postcard').click();
  await b(h, 'Take photo').click();
  await Promise.all([b(f, 'Pose for postcard').click(), b(s, 'Step away').click()]);
  await wait(
    h,
    () =>
      window.__es.studio.state.pending?.subjects
        .map((m) => m.profile.name)
        .sort()
        .join(',') === 'Alex,Maya',
  );
  await Promise.all([h, f, s].map((p) => wait(p, () => window.__es.studio.state.last?.serial === 1)));
  const prints = await Promise.all([card(h), card(f), card(s)]);
  for (const pic of prints.slice(1)) assert.deepEqual(pic, prints[0]);
  const profiles = await h.evaluate(() =>
    window.__es.studio.state.last.subjects.map((s) => [s.profile.name, s.profile.outfit]).sort(),
  );
  assert.deepEqual(profiles, [
    ['Alex', 'varsity'],
    ['Maya', 'bistro'],
  ]);
  if (shots) {
    await writeFile(join(shots, 'friends-postcard.png'), prints[0]);
    await f.screenshot({ path: join(shots, 'sunprint-phone.png') });
  }
  await b(h, 'Step away').click();
  await b(f, 'Take photo').click();
  await f.close();
  await wait(h, () => !window.__es.studio.state.pending && window.__es.studio.state.last.serial === 1);
  await s.close();
  await wait(h, () => !window.__es.room.friends.length);
  await h.close();
  const back = await enter(hc, 'Alex', code);
  assert.equal(await back.evaluate(() => window.__es.save.cash), base);
  await visit(back);
  await back.evaluate(() => {
    window.__es.save.clock = 0.02;
  });
  await back.waitForTimeout(350);
  assert.deepEqual(await card(back), prints[0]);
  console.log(
    'PASS friends can join and leave during the timer. Every phone downloads the same portrait with the two remaining outfits. The room reopens with its print and wallet. Closing the last posing player cancels a retake.',
  );
  const fourth = await phone(),
    fifth = await phone();
  const crew = [
    back,
    ...(await Promise.all([enter(fc, 'Maya', code), enter(sc, 'Jo', code), enter(fourth, 'Ivy', code)])),
  ];
  await Promise.all(crew.slice(1).map(visit));
  await Promise.all(crew.map((p) => b(p, 'Pose for postcard').click()));
  const observer = await enter(fifth, 'Noor', code);
  await visit(observer);
  assert(await b(observer, 'All four marks taken').isDisabled());
  await b(back, 'Take photo').click();
  await wait(observer, () => window.__es.studio.state.last?.serial === 2);
  const group = await card(observer, 2);
  assert.equal(
    await back.evaluate(() => new Set(window.__es.studio.state.last.subjects.map((s) => s.mark)).size),
    4,
  );
  if (shots) await writeFile(join(shots, 'group-postcard.png'), group);
  await observer.close();
  if (process.env.ES_SUNPRINT_OLD_BUNDLE) {
    // A production service worker can serve its current bundle before a page route sees the request.
    const legacyPhone = await phone({ serviceWorkers: 'block' });
    const older = await enter(legacyPhone, 'Noor', code, true);
    assert(await older.evaluate(() => !window.__es.studio));
    await b(older, 'World map').click();
    await b(older, 'Visit Lily Landing').click();
    await b(older, 'Board rowboat').click();
    await b(older, 'Step ashore').click();
    assert.equal(await older.evaluate(() => window.__es.save.cash), base);
    await legacyPhone.close();
    console.log(
      'PASS the published build 98 enters the same room and uses its rowboat while the studio is occupied.',
    );
  }
  assert.deepEqual(errors, []);
  console.log(
    'PASS four simultaneous arrivals get distinct marks and a fifth sees and downloads their group print.',
  );
} finally {
  await browser.close();
}
