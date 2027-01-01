// Checks for the living night and the graphics setting: opening hours (a late-night rush at the
// burger shop and pizzeria, a morning rush for coffee and pastries, quiet shops at night), the
// messages at nightfall and in the morning, neon signs that fade in at dusk, a tune for each
// district that turns softer after dark, fewer passers-by at night, and Auto, Low and High graphics.
// Usage: node scripts/nighttest.mjs [shotDir]   (dev or preview server must be running)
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
  await page.waitForFunction(([s, n]) => window.__es.save.stats.playTime - s >= n, [start, seconds], { timeout: 300_000, polling: 100 });
};
const boot = async () => {
  await page.waitForFunction(() => window.__es && !document.querySelector('.boot-play')?.disabled);
  await page.click('.boot-play');
  await page.waitForTimeout(400);
};
const modalOpen = () => page.evaluate(() => { const m = document.querySelector('.modal'); return !!m && !m.hidden ? m.textContent : ''; });
const goTo = (x, z) => page.evaluate(([x, z]) => { const g = window.__es; g.player.x = x; g.player.z = z; g.stage.snapTo(x, z); }, [x, z]);
/** Buys a business and builds everything in it. */
const buildOut = (id) => page.evaluate((id) => {
  const g = window.__es;
  const s = g.sites.find((x) => x.def.id === id);
  if (!s.owned) s.unlock('@buy');
  for (let pass = 0; pass < 60 && s.pads.length; pass++) for (const p of [...s.pads]) s.unlock(p.id);
}, id);

await page.goto(new URL('?world=street', url).href);
await page.waitForFunction(() => window.__es);
await page.evaluate(() => localStorage.clear());

await page.goto(new URL('?world=street', url).href);
await page.waitForFunction(() => window.__es);
await page.evaluate(() => localStorage.clear());
await page.reload();
await boot();
await page.evaluate(() => {
  const g = window.__es;
  g.eventTimer = 1e9;
  g.save.weather = { kind: 'sunny', t: 90000 };
  g.save.lifetime = 5e9;
  g.save.cash = 1e12;
  // every toast, as it is shown
  window.__toasts = [];
  new MutationObserver((list) => { for (const m of list) for (const n of m.addedNodes) if (n.classList?.contains('toast')) window.__toasts.push(n.textContent); })
    .observe(document.body, { childList: true, subtree: true });
});
for (const id of ['burger', 'coffee', 'pizza', 'bakery', 'supermarket', 'fashion']) await buildOut(id);

const stations = await page.evaluate(() => {
  const g = window.__es;
  const burger = g.sites[0], grill = burger.producers.find(p => p.def.model === 'grill');
  const checkout = g.sites.find(s => s.def.id === 'supermarket').services.find(s => s.def.model === 'till');
  const litParts = (station) => {
    let n = 0;
    station.mesh.traverse(o => { if (o.geometry?.getAttribute('taskLight')) n++; });
    return n;
  };
  // Look straight down on the grate. Fixed equipment above it would hide food in the phone view.
  const grateIsClear = () => {
    for (const part of grill.mesh.children) {
      if (!part.isMesh) continue;
      const pos = part.geometry.getAttribute('position');
      for (let i = 0; i < pos.count; i++) {
        if (pos.getY(i) > 1.25 && pos.getX(i) >= -1.03 && pos.getX(i) <= 0.20 && pos.getZ(i) > -0.33) return false;
      }
    }
    return true;
  };
  const basic = litParts(grill), basicClear = grateIsClear();
  const upgrade = burger.def.upgrades.find(u => u.effect === 'prodSpeed').id;
  burger.save.upgrades[upgrade] = 3;
  burger.applyUpgrades();
  return { basic, basicClear, upgradedClear: grateIsClear(), upgraded: litParts(grill), counter: litParts(burger.services[0]), checkout: litParts(checkout) };
});
check('the counter, cash mat, checkout lane and both grill designs receive work light',
  stations.basic === 1 && stations.upgraded === 1 && stations.counter === 2 && stations.checkout === 2, JSON.stringify(stations));

check('the work light leaves the grate open on starter and upgraded grills', stations.basicClear && stations.upgradedClear);

// ---- 1. opening hours -----------------------------------------------------------------------
const hours = await page.evaluate(() => {
  const g = window.__es;
  const at = (clock) => {
    g.save.clock = clock;
    const s = (id) => g.sites.find((x) => x.def.id === id);
    return {
      phase: g.dayPhase(), burger: g.hourTraffic('burger'), coffee: g.hourTraffic('coffee'), mall: g.hourTraffic('mall'), gym: g.hourTraffic('gym'),
      burgerRate: s('burger').trafficRate(), fashionRate: s('fashion').trafficRate(),
    };
  };
  return { midnight: at(0.02), morning: at(0.3), noon: at(0.62) };
});
check('the clock splits into night, the morning commute and the day', hours.midnight.phase === 'night' && hours.morning.phase === 'morning' && hours.noon.phase === 'day', JSON.stringify(hours));
check('the burger shop has a late-night rush, the coffee shop a morning one', hours.midnight.burger === 1.45 && hours.noon.burger === 1 && hours.morning.coffee === 1.4 && hours.midnight.coffee === 0.7);
check('shops go quiet at night; a business with no hours of its own is the same all day', hours.midnight.mall === 0.65 && hours.noon.mall === 1.1 && hours.midnight.gym === 1 && hours.noon.gym === 1);
check('customers really do arrive faster at the burger shop at night, and slower at the fashion store',
  hours.midnight.burgerRate > hours.noon.burgerRate * 1.3 && hours.midnight.fashionRate < hours.noon.fashionRate * 0.7, JSON.stringify(hours));

// ---- 2. nightfall and morning are announced, naming the owner's businesses --------------------
await page.evaluate(() => { window.__es.save.clock = 0.895; window.__toasts = []; });
await page.waitForFunction(() => window.__toasts.some((t) => /Night falls/.test(t)), null, { timeout: 30_000 }).catch(() => {});
const dusk = await page.evaluate(() => window.__toasts.find((t) => /Night falls/.test(t)) ?? '');
check('at nightfall the late-night crowd is announced at the right businesses', /Patty Palace and Crust & Co\. The shops go quiet/.test(dusk) && !/Bean Scene/.test(dusk), dusk);
await page.evaluate(() => { window.__es.save.clock = 0.238; window.__toasts = []; });
await page.waitForFunction(() => window.__toasts.some((t) => /Morning rush/.test(t)), null, { timeout: 30_000 }).catch(() => {});
const dawn = await page.evaluate(() => window.__toasts.find((t) => /Morning rush/.test(t)) ?? '');
check('in the morning the commuters are announced at the coffee shop and the bakery', /Bean Scene/.test(dawn) && /Golden Crumb/.test(dawn), dawn);

// ---- 3. Fixtures fade with daylight and hold steady while players move ------------------------
await goTo(10, -7);
const lighting = await page.evaluate(() => {
  const g = window.__es;
  const shop = g.sites[0].shell.group;
  const name = shop.getObjectByName('raised-shop-name'), sign = shop.getObjectByName('night-tube');
  const bulb = shop.getObjectByName('shop-fixtures')?.children.find(o => o.isPoints);
  if (!name || !sign || !bulb) throw Error('Missing sign backlight or shop fixtures');
  const at = clock => {
    g.save.clock = clock;
    g.render(1 / 60, 16);
    return [sign.material.opacity, bulb.material.uniforms.opacity.value];
  };
  const dusk = [0.75, 0.83, 0.84, 0.85, 0.86, 0.89, 0.94].map(at);
  const steady = Array.from({ length: 60 }, () => {
    g.time += 1 / 15;
    return at(0.01);
  });
  const dawn = [0.22, 0.25, 0.26, 0.27, 0.28, 0.31].map(at);
  const forSale = g.sites.find(s => !s.owned).shell.group.getObjectByName('sign-backlight');
  return { dusk, steady, dawn, forSale: !!forSale };
});
const fade = (frames, up) => frames.every(([sign, lamp], i) =>
  sign === lamp && (!i || (up ? sign >= frames[i - 1][0] : sign <= frames[i - 1][0])));
check('owned shop signs and bulbs fade in at dusk and fade out at dawn',
  !lighting.forSale && lighting.dusk[0][0] === 0 && lighting.dusk.at(-1)[0] === 1 &&
  lighting.dusk.some(([v]) => v > 0.1 && v < 0.9) && fade(lighting.dusk, true) &&
  lighting.dawn.at(-1)[0] === 0 && fade(lighting.dawn, false), JSON.stringify([lighting.dusk, lighting.dawn]));
check('sign and bulb intensity stays constant across night frames', lighting.steady.every(([sign, lamp]) => sign === 1 && lamp === 1));
await page.evaluate(() => { window.__es.save.clock = 0.01; });
await gameWait(0.3);
await shot('n-neon');

// ---- 4. music: a tune for each district, softer at night --------------------------------------
const music = await page.evaluate(async () => {
  const g = window.__es;
  g.save.clock = 0.02;
  const out = {};
  for (const [id, x] of [['burger', 0], ['supermarket', 0], ['fashion', 0]]) {
    g.travel(id);
    await new Promise((r) => setTimeout(r, 300));
    out[id] = { theme: g.audio.nextThemeId, night: g.audio.isNight };
  }
  g.save.clock = 0.6;
  await new Promise((r) => setTimeout(r, 300));
  out.day = g.audio.isNight;
  return out;
});
check('each district has its own tune', music.burger.theme === 'neighborhood' && music.supermarket.theme === 'commercial' && music.fashion.theme === 'downtown', JSON.stringify(music));
check('the music knows when it is night, to play softer', music.burger.night && music.fashion.night && music.day === false, JSON.stringify(music));

// every tune, played offline: no silence, no clipping, no broken numbers, and bells only in winter
const tunes = await page.evaluate(async () => {
  const { Music, THEMES } = await import('/src/core/music.ts');
  const render = async (id, night, winter) => {
    const sr = 22050, secs = 14;
    const ctx = new OfflineAudioContext(1, sr * secs, sr);
    const m = new Music(ctx, ctx.destination);
    m.setTheme(id); m.setNight(night); m.winter = winter;
    m.schedule(secs);
    const d = (await ctx.startRendering()).getChannelData(0);
    let peak = 0, sum = 0, bad = 0, hi = 0, prev = 0;
    for (let i = 0; i < d.length; i++) {
      const v = d[i];
      if (!Number.isFinite(v)) { bad++; continue; }
      peak = Math.max(peak, Math.abs(v)); sum += v * v;
      hi += (v - prev) * (v - prev); prev = v;
    }
    return { peak: +peak.toFixed(3), rms: +Math.sqrt(sum / d.length).toFixed(4), bad, hi: +Math.sqrt(hi / d.length).toFixed(4) };
  };
  const out = {};
  for (const id of Object.keys(THEMES)) out[id] = await render(id, false, false);
  out.night = await render('neighborhood', true, false);
  out.winter = await render('neighborhood', false, true);
  return out;
});
const ids = Object.keys(tunes).filter((k) => k !== 'night' && k !== 'winter');
check('every district has a tune that plays cleanly: never silent, never clipping', ids.length >= 9 && ids.every((k) => tunes[k].bad === 0 && tunes[k].peak < 0.8 && tunes[k].rms > 0.01), JSON.stringify(tunes));
check('at night the music is quieter and darker', tunes.night.rms < tunes.neighborhood.rms && tunes.night.hi < tunes.neighborhood.hi, JSON.stringify({ day: tunes.neighborhood, night: tunes.night }));
check('in winter little bells join in', tunes.winter.hi > tunes.neighborhood.hi * 1.1, JSON.stringify({ day: tunes.neighborhood, winter: tunes.winter }));

// ---- 5. fewer passers-by late at night ----------------------------------------------------------
const crowd = await page.evaluate(async () => {
  const g = window.__es;
  g.save.clock = 0.62;
  await new Promise((r) => setTimeout(r, 200));
  const day = g.walkers.density;
  g.save.clock = 0.02;
  await new Promise((r) => setTimeout(r, 200));
  return { day, night: g.walkers.density };
});
check('fewer people are out on the street late at night', crowd.day === 1 && crowd.night < 0.5, JSON.stringify(crowd));

// ---- 6. graphics quality ------------------------------------------------------------------------
await page.evaluate(() => { window.__es.save.clock = 0.6; });
await page.click('[data-open="settings"]');
await page.waitForSelector('.sheet.on [data-act="quality"]');
const tabs = await page.$$eval('.sheet.on [data-act="quality"]', (b) => b.map((x) => x.textContent + (x.classList.contains('on') ? '*' : '')));
check('Settings offers Auto, Low and High graphics, Auto to begin with', tabs.join() === 'Auto*,Low,High', tabs.join());
await page.click('.sheet.on [data-act="quality"][data-id="low"]');
await page.waitForTimeout(300);
const low = await page.evaluate(() => {
  const g = window.__es;
  return { q: g.save.settings.quality, shadows: g.stage.sun.castShadow, ratio: g.stage.pixelRatio, walkers: g.walkers.density, note: document.querySelector('.sheet.on .tabs.views:has([data-act="quality"][data-id="low"][aria-pressed="true"]) + .note')?.textContent ?? '' };
});
check('Low turns the shadows off, softens the picture and thins the crowd', low.q === 'low' && !low.shadows && low.ratio <= 1.5 && low.walkers <= 0.6, JSON.stringify(low));
const lowNote = low.note;
check('the setting explains what Low does', /no shadows/.test(lowNote), lowNote);
await page.click('.sheet.on [data-act="quality"][data-id="high"]');
await page.waitForTimeout(300);
const high = await page.evaluate(async () => {
  const g = window.__es;
  const before = g.stage.pixelRatio;
  // a slow patch would make Auto soften the picture; High holds it
  for (let i = 0; i < 200; i++) g.stage.render(40, 0.05);
  return { q: g.save.settings.quality, shadows: g.stage.sun.castShadow, map: g.stage.sun.shadow.mapSize.x, before, after: g.stage.pixelRatio };
});
check('High keeps shadows and a large shadow map, and never softens the picture', high.q === 'high' && high.shadows && high.map === 2048 && high.after === high.before, JSON.stringify(high));
await page.evaluate(() => document.querySelector('.sheet-close').click());
await page.evaluate(() => { const g = window.__es; g.setQuality('low'); g.persist(true); });
await page.reload();
await boot();
const kept = await page.evaluate(() => ({ q: window.__es.save.settings.quality, shadows: window.__es.stage.sun.castShadow }));
check('the choice is saved with the game', kept.q === 'low' && !kept.shadows, JSON.stringify(kept));
await page.evaluate(() => { const g = window.__es; g.setQuality('auto'); });
const auto = await page.evaluate(() => {
  const g = window.__es;
  for (let i = 0; i < 200; i++) g.stage.render(40, 0.05);
  return { shadows: g.stage.sun.castShadow, ratio: g.stage.pixelRatio };
});
check('Auto brings the shadows back and softens the picture by itself while frames are slow', auto.shadows && auto.ratio <= 1, JSON.stringify(auto));

check('no console errors', errors.length === 0, errors.slice(0, 5).join(' | '));
console.log(`\n${count - failed}/${count} checks passed`);
await browser.close();
process.exit(failed ? 1 : 0);
