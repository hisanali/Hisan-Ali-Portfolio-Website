// Checks the snow season: winter on the last two days of every eight-day year (once Commercial
// Street is open), snowfall and the snow settling over the whole city but not inside the shops,
// the house or on the sea, the winter weather and what it does to trade, the ploughs clearing and
// salting both lanes with the traffic queueing behind the westbound one, the pavement sweeper that
// waits for people, the snowmen, the thaw in spring, and a reload in the middle of winter.
// Usage: node scripts/wintertest.mjs [shotDir]   (dev or preview server must be running)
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
const goTo = (x, z) => page.evaluate(([x, z]) => { const g = window.__es; g.player.x = x; g.player.z = z; g.stage.snapTo(x, z); }, [x, z]);
/**
 * Draws a frame and reads back the colour where a point of the world lands on screen, as the
 * brightness (0..255) of the pixel.
 */
const brightness = (x, y, z) => page.evaluate(([x, y, z]) => {
  const st = window.__es.stage;
  const r = st.renderer;
  r.render(st.scene, st.camera);
  const v = st.camera.position.clone().set(x, y, z).project(st.camera);
  const gl = r.getContext();
  const w = gl.drawingBufferWidth, h = gl.drawingBufferHeight;
  const px = Math.round((v.x * 0.5 + 0.5) * w), py = Math.round((v.y * 0.5 + 0.5) * h);
  const out = new Uint8Array(4);
  gl.readPixels(px, py, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, out);
  return Math.round((out[0] + out[1] + out[2]) / 3);
}, [x, y, z]);
/** How the season stands right now. */
const season = () => page.evaluate(() => {
  const g = window.__es;
  const st = g.stage;
  return {
    winter: g.isWinter, weather: g.weather, cover: +st.snow.cover.toFixed(3), flakes: +st.flakes.toFixed(2),
    falling: st.snowfall.points.visible, snowmen: g.winter.snowmen.visible,
    ploughs: g.winter.ploughs.map((p) => p.active), sweeper: g.winter.sweeper.active, day: g.save.day,
  };
});

await page.goto(new URL('?world=street', url).href);
await page.waitForFunction(() => window.__es);
await page.evaluate(() => localStorage.clear());
await page.reload();
await boot();
await page.evaluate(() => {
  const g = window.__es;
  g.eventTimer = 1e9;
  g.save.cash = 1e12;
  window.__toasts = [];
  new MutationObserver((list) => { for (const m of list) for (const n of m.addedNodes) if (n.classList?.contains('toast')) window.__toasts.push(n.textContent); })
    .observe(document.body, { childList: true, subtree: true });
});

// ---- 1. the calendar ---------------------------------------------------------------------------
await page.evaluate(() => { window.__es.save.day = 7; });
await gameWait(1);
const early = await season();
check('there is no winter before Commercial Street opens, even on a winter day', !early.winter && early.cover === 0 && early.weather === 'sunny', JSON.stringify(early));

await page.evaluate(() => { const g = window.__es; g.save.day = 6; g.save.lifetime = 5e9; g.save.weather = { kind: 'sunny', t: 9000 }; });
await gameWait(1.5);
const calendar = await page.evaluate(() => {
  const g = window.__es;
  const was = g.save.day;
  const out = [];
  for (let d = 1; d <= 17; d++) { g.save.day = d; out.push(g.isWinter ? 'W' : '.'); }
  g.save.day = was;
  return out.join('');
});
check('winter is the last two days of every eight: days 7, 8, 15 and 16', calendar === '......WW......WW.', calendar);
const autumn = await season();
check('day 6 is not winter: no snow lies and none falls', !autumn.winter && autumn.cover === 0 && !autumn.falling && !autumn.snowmen, JSON.stringify(autumn));

// ---- 2. winter arrives ---------------------------------------------------------------------------
await goTo(10, 1.6);
await page.evaluate(() => { const g = window.__es; g.save.clock = 0.45; window.__toasts.length = 0; g.save.day = 7; });
await gameWait(1);
const arrived = await page.evaluate(() => ({ toasts: [...window.__toasts], clock: document.querySelector('.clock')?.title ?? '', icon: document.querySelector('.clock svg')?.innerHTML ?? '' }));
const start = await season();
check('winter is announced, and the snow starts falling', start.winter && start.weather === 'snow'
  && arrived.toasts.some((t) => /Winter is here/.test(t)) && arrived.toasts.some((t) => /snowing/.test(t)), JSON.stringify({ start, toasts: arrived.toasts }));
check('the clock shows a snowflake and says it is winter', /Winter/.test(arrived.clock) && arrived.icon.includes('M12 2.8v18.4'), arrived.clock);
check('the snow has only just begun to settle', start.cover > 0 && start.cover < 0.15, JSON.stringify(start));
await gameWait(10);
const settling = await season();
check('the snow settles gradually while it falls', settling.cover > 0.2 && settling.cover < 0.6 && settling.falling && settling.flakes > 0.5, JSON.stringify(settling));
await page.evaluate(() => { window.__es.timeScale = 4; });
await gameWait(28);
await page.evaluate(() => { window.__es.timeScale = 1; });
const settled = await season();
check('after half a minute of snowfall the city is white over', settled.cover === 1 && settled.snowmen, JSON.stringify(settled));
await shot('1-winter');

// ---- 3. where the snow lies ---------------------------------------------------------------------
const looks = async () => {
  await goTo(10, 1.6);
  await page.evaluate(() => {
    const g = window.__es;
    g.timeScale = 0.0001;
    for (const p of g.winter.ploughs) { p.wait = 1e9; p.active = false; p.mesh.visible = false; }
    const s = g.winter.sweeper; s.wait = 1e9; s.active = false; s.mesh.visible = false;
    g.street.setPlough(null);
    // as if nothing had been ploughed yet
    g.stage.snow.clearData.fill(0); g.stage.snow.dirty = true;
  });
  await page.waitForTimeout(1500);
  const out = {
    pavement: await brightness(14, 0, 3.0),
    road: await brightness(15, -0.12, 7.6),
    floor: await brightness(5, 0.02, -4.5),
    roof: await brightness(6, 3.42, -10.5),
  };
  return out;
};
await page.evaluate(() => { const g = window.__es; g.setWeather('cloudy', 9000); });
await gameWait(2);
const white = await looks();
await page.evaluate(() => { window.__es.stage.snow.cover = 0; });
const bare = await looks();
await page.evaluate(() => { const g = window.__es; g.stage.snow.cover = 1; g.timeScale = 1; });
check('snow lies on the pavement and the road', white.pavement > bare.pavement + 8 && white.road > bare.road + 60, JSON.stringify({ white, bare }));
check('but not on the shop floor', Math.abs(white.floor - bare.floor) < 25, JSON.stringify({ white: white.floor, bare: bare.floor }));
const sheltered = await page.evaluate(() => {
  // the strip the shader reads: inside the house and the pool, on the sea, and nowhere on the pavement
  const s = window.__es.stage.snow;
  const at = (x) => { const i = Math.round((x + 80) / 0.25) * 4; return [...s.shelter.slice(i, i + 4)]; };
  const z = (b) => b * 0.25 - 40;
  const burger = at(5), house = at(-20), pool = at(-33), beach = at(270), gap = at(-5);
  return {
    burger: [z(burger[0]), z(burger[1]), burger[2] / 10], house: [z(house[0]), z(house[1]), house[2] / 10],
    pool: [z(pool[0]), z(pool[1])], sea: beach[3] * 0.5 - 100, gap: gap[0] === gap[1],
  };
});
check('snow is kept out of the shops, the house and the pool, and off the sea', sheltered.burger[0] >= 0 && sheltered.burger[1] < -9 && sheltered.burger[2] >= 3
  && sheltered.house[0] > -4.5 && sheltered.house[1] < -12.5 && sheltered.house[2] > 5 && sheltered.pool[1] < -11 && sheltered.sea < -65 && sheltered.sea > -68 && sheltered.gap,
  JSON.stringify(sheltered));

// ---- 4. winter weather and trade ---------------------------------------------------------------------
const weathers = await page.evaluate(() => {
  const g = window.__es;
  const seen = new Set();
  for (let i = 0; i < 40; i++) { g.save.weather.t = 0; g.updateWorld(0.01); seen.add(g.save.weather.kind); }
  return [...seen].sort();
});
check('in winter it snows, clouds over or clears, but never rains or brings a heat wave', weathers.length >= 2 && weathers.every((k) => ['snow', 'cloudy', 'sunny'].includes(k)) && weathers.includes('snow'), weathers.join(','));
const trade = await page.evaluate(() => {
  const g = window.__es;
  for (const id of ['coffee', 'icecream', 'carwash']) { const s = g.sites.find((x) => x.def.id === id); if (!s.owned) s.unlock('@buy'); }
  const rate = (id) => g.sites.find((x) => x.def.id === id).trafficRate();
  g.save.weather.kind = 'sunny';
  const sunny = { coffee: rate('coffee'), icecream: rate('icecream'), carwash: rate('carwash') };
  g.save.weather.kind = 'snow';
  const snow = { coffee: rate('coffee'), icecream: rate('icecream'), carwash: rate('carwash') };
  g.save.weather.t = 9000;
  return { sunny, snow };
});
check('snow brings coffee drinkers and keeps people away from ice cream and the car wash',
  trade.snow.coffee > trade.sunny.coffee * 1.3 && trade.snow.icecream < trade.sunny.icecream * 0.4 && trade.snow.carwash < trade.sunny.carwash * 0.6, JSON.stringify(trade));

// ---- 5. the ploughs ---------------------------------------------------------------------------------
await page.evaluate(() => { const g = window.__es; g.setWeather('snow', 9000); g.stage.snow.clear(0, -80, 640); g.stage.snow.clear(1, -80, 640); });
await page.evaluate(() => { const g = window.__es; g.stage.snow.clearData.fill(0); for (const p of g.winter.ploughs) { p.active = false; p.mesh.visible = false; p.wait = 0.5; } g.winter.sweeper.wait = 1e9; });
await goTo(30, 1.6);
await gameWait(1.5);
const out = await page.evaluate(() => window.__es.winter.ploughs.map((p) => ({ active: p.active, dir: p.dir, x: +p.x.toFixed(1), z: p.z })));
check('two ploughs set out, one each way: east in the near lane, west in the far lane', out.every((p) => p.active) && out[0].dir === 1 && out[0].z === 6.8 && out[1].dir === -1 && out[1].z === 10.25
  && out[0].x < 30 && out[1].x > 30, JSON.stringify(out));
let queue = true;
let queueDetail = '';
for (let i = 0; i < 8; i++) {
  await gameWait(1.2);
  const q = await page.evaluate(() => {
    const g = window.__es;
    const b = g.winter.ploughs[1];
    return { plough: b.active ? b.x : null, cars: g.street.traffic.map((t) => t.x) };
  });
  if (q.plough === null) continue;
  const bad = q.cars.filter((x) => x > q.plough - 4 && x < q.plough + 6.5);
  if (bad.length) { queue = false; queueDetail = JSON.stringify(q); }
}
check('the traffic queues behind the westbound plough instead of driving through it', queue, queueDetail);
const cleared = await page.evaluate(() => {
  const g = window.__es;
  const [a, b] = g.winter.ploughs;
  const s = g.stage.snow;
  return {
    behindA: s.cleared(0, a.x - 4), aheadA: s.cleared(0, a.x + 8), behindB: s.cleared(1, b.x + 4), aheadB: s.cleared(1, b.x - 8),
    a: a.x, b: b.x,
  };
});
check('each plough clears its lane behind it and leaves the snow ahead', cleared.behindA > 0.9 && cleared.aheadA === 0 && cleared.behindB > 0.9 && cleared.aheadB === 0, JSON.stringify(cleared));
const lane = await page.evaluate(() => {
  const g = window.__es;
  const a = g.winter.ploughs[0];
  return { x: a.x - 6 };
});
await page.evaluate(() => { const g = window.__es; g.timeScale = 0.0001; });
await page.waitForTimeout(400);
const ploughed = await brightness(lane.x, -0.12, 7.6);
const unploughed = await brightness(lane.x, -0.12, 4.6);
await page.evaluate(() => { window.__es.timeScale = 1; });
check('the ploughed lane shows dark, wet road beside the snowy parking lane', ploughed + 60 < unploughed, JSON.stringify({ ploughed, unploughed }));
await shot('2-ploughs');
const sprays = await page.evaluate(() => window.__es.particles.list.filter((p) => p.color === 0xf4f8fc || p.color === 0xd9dde3).length);
check('the ploughs throw snow off the blade and spread salt behind', sprays > 3, String(sprays));
const refill = await page.evaluate(() => {
  const g = window.__es;
  const s = g.stage.snow;
  s.clear(0, 600, 602);
  const before = s.cleared(0, 601);
  s.update(30, 150);
  return { before, after: s.cleared(0, 601) };
});
check('while it keeps snowing a cleared road slowly fills in again', refill.before === 1 && refill.after < 0.85 && refill.after > 0.7, JSON.stringify(refill));
const blocked = await page.evaluate(async () => {
  const g = window.__es;
  const a = g.winter.ploughs[0];
  a.active = true; a.mesh.visible = true; a.x = g.player.x - 10;
  const ctx = g.winter.ctx;
  const was = ctx.roadBusy;
  ctx.roadBusy = () => true;
  const x0 = a.x;
  await new Promise((r) => setTimeout(r, 1500));
  const x1 = a.x;
  ctx.roadBusy = was;
  await new Promise((r) => setTimeout(r, 1200));
  return { x0, x1, x2: a.x };
});
check('a plough waits for a customer\'s car turning in or out of a shop, then carries on', blocked.x1 === blocked.x0 && blocked.x2 > blocked.x1 + 1, JSON.stringify(blocked));

// ---- 6. the pavement sweeper ---------------------------------------------------------------------
await page.evaluate(() => { const g = window.__es; for (const p of g.winter.ploughs) p.wait = 1e9; const s = g.winter.sweeper; s.active = false; s.mesh.visible = false; s.wait = 0.2; });
await goTo(40, 2.9);
await gameWait(1);
const sw0 = await page.evaluate(() => { const s = window.__es.winter.sweeper; return { active: s.active, x: s.x, visible: s.mesh.visible }; });
check('the sweeper sets out along the near pavement', sw0.active && sw0.visible && sw0.x < 40, JSON.stringify(sw0));
await gameWait(3);
const brushed = await page.evaluate(() => { const g = window.__es; const s = g.winter.sweeper; return { behind: g.stage.snow.cleared(2, s.x - 1), ahead: g.stage.snow.cleared(2, s.x + 4), x: s.x }; });
check('it brushes the pavement clear behind it', brushed.behind > 0.9 && brushed.ahead === 0, JSON.stringify(brushed));
const waits = await page.evaluate(async () => {
  const g = window.__es;
  const s = g.winter.sweeper;
  // stand right in its way
  g.player.x = s.x + 1.8; g.player.z = 1.5;
  const x0 = s.x;
  await new Promise((r) => setTimeout(r, 1400));
  const x1 = s.x;
  const held = s.held;
  g.player.x = s.x + 12; g.player.z = 2.9;
  await new Promise((r) => setTimeout(r, 1200));
  return { x0, x1, held, x2: s.x };
});
check('it stops for someone standing in its way, then carries on', Math.abs(waits.x1 - waits.x0) < 0.05 && waits.held > 0.5 && waits.x2 > waits.x1 + 0.8, JSON.stringify(waits));
await shot('3-sweeper');

// ---- 7. night in the snow -------------------------------------------------------------------------
await page.evaluate(() => { const g = window.__es; g.save.clock = 0.95; for (const p of g.winter.ploughs) { p.wait = 0.2; } });
await gameWait(3);
const night = await page.evaluate(() => ({ night: window.__es.stage.night, cover: window.__es.stage.snow.cover }));
check('the snow stays through the night', night.night > 0.8 && night.cover === 1, JSON.stringify(night));
await shot('4-night');
await page.evaluate(() => { window.__es.save.clock = 0.45; });

// ---- 8. a reload in the middle of winter -----------------------------------------------------------
await page.evaluate(() => { const g = window.__es; g.persist(true); });
await page.reload();
await boot();
await gameWait(1);
const back = await season();
check('after a reload in winter the snow is already lying and still falling', back.winter && back.cover === 1 && back.weather === 'snow' && back.day === 7, JSON.stringify(back));

// ---- 9. spring -------------------------------------------------------------------------------------
await page.evaluate(() => {
  const g = window.__es;
  g.eventTimer = 1e9;
  window.__toasts = [];
  new MutationObserver((list) => { for (const m of list) for (const n of m.addedNodes) if (n.classList?.contains('toast')) window.__toasts.push(n.textContent); })
    .observe(document.body, { childList: true, subtree: true });
  g.save.day = 9;
});
await gameWait(1);
const spring = await season();
const springToasts = await page.evaluate(() => [...window.__toasts]);
check('spring is announced and the snow stops falling', !spring.winter && spring.weather !== 'snow' && springToasts.some((t) => /Spring is here/.test(t)) && spring.cover > 0.9, JSON.stringify({ spring, springToasts }));
await page.evaluate(() => { window.__es.timeScale = 4; });
await gameWait(56);
await page.evaluate(() => { window.__es.timeScale = 1; });
const thawed = await season();
const leftover = await page.evaluate(() => {
  const g = window.__es;
  const w = g.winter;
  return {
    cleared: g.stage.snow.clearData.some((v) => v > 0), busy: w.busy, player: Math.round(g.player.x),
    ploughs: w.ploughs.filter((p) => p.active).map((p) => Math.round(p.x)), sweeper: w.sweeper.active ? Math.round(w.sweeper.x) : null,
  };
});
check('the snow melts away within a minute, the snowmen with it', thawed.cover === 0 && !thawed.snowmen && !thawed.falling, JSON.stringify(thawed));
check('the ploughs and the sweeper go home, and the cleared lanes are forgotten', !leftover.busy && !leftover.cleared, JSON.stringify(leftover));
const summer = await page.evaluate(() => {
  const g = window.__es;
  const seen = new Set();
  for (let i = 0; i < 60; i++) { g.save.weather.t = 0; g.updateWorld(0.01); seen.add(g.save.weather.kind); }
  return [...seen].sort();
});
check('out of winter it never snows', !summer.includes('snow') && summer.length >= 3, summer.join(','));

const minSpacing = await page.evaluate(() => {
  const street = window.__es.street;
  street.traffic.forEach((car, i) => { car.x = i * 8; car.speed = 3 + 2 * i; });
  let closest = Infinity;
  for (let frame = 0; frame < 2400; frame++) {
    street.update(1 / 30, 20);
    const positions = street.traffic.map(car => car.x).sort((a, b) => a - b);
    for (let i = 1; i < positions.length; i++) closest = Math.min(closest, positions[i] - positions[i - 1]);
  }
  return closest;
});
check('faster street cars keep a gap when catching up or re-entering traffic', minSpacing >= 5.25, minSpacing.toFixed(2));

check('no errors in the console', errors.length === 0, errors.slice(0, 3).join(' | '));
console.log(`\n${count - failed}/${count} checks passed`);
await browser.close();
process.exit(failed ? 1 : 0);
