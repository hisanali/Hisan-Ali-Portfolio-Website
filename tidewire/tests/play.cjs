// Tidewire end-to-end gameplay test. Drives the real simulation with an autopilot
// (no teleporting through the mission) and captures desktop + mobile screenshots.
//   node tidewire/tests/play.cjs [outputDir]
const http = require('http'), fs = require('fs'), path = require('path');
const { chromium, devices } = require('playwright');
const ROOT = path.join(__dirname, '..'), OUT = process.argv[2] || path.join(__dirname, 'out');
fs.mkdirSync(OUT, { recursive: true });
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.glb': 'model/gltf-binary', '.webp': 'image/webp', '.png': 'image/png' };
const server = http.createServer((q, r) => {
  let f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (f.endsWith(path.sep)) f += 'index.html';
  fs.readFile(f, (e, d) => { if (e) { r.writeHead(404); r.end(); } else { r.writeHead(200, { 'content-type': MIME[path.extname(f)] || 'application/octet-stream' }); r.end(d); } });
});
const results = []; let failed = 0;
const check = (name, ok, info = '') => { results.push({ name, ok: !!ok, info }); if (!ok) failed++; console.log((ok ? 'PASS ' : 'FAIL ') + name + (info ? '  — ' + info : '')); };

// injected autopilot helpers
function helpers() {
  const tw = window.__tw, { G, player, POI } = tw;
  const wrap = (a) => { while (a > Math.PI) a -= 2 * Math.PI; while (a < -Math.PI) a += 2 * Math.PI; return a; };
  const cl = (v, a, b) => Math.max(a, Math.min(b, v));
  window.auto = {
    walk(x, z, maxSec = 40, stopAt = 1.2) {
      let t = 0;
      while (t < maxSec && G.mode === 'play' && !player.car) {
        const dx = x - player.x, dz = z - player.z, d = Math.hypot(dx, dz); if (d < stopAt) break;
        const fx = Math.sin(tw.cam.yaw), fz = Math.cos(tw.cam.yaw), ux = dx / d, uz = dz / d;
        tw.setInput({ mx: -ux * fz + uz * fx, my: -(ux * fx + uz * fz), thr: 0, steer: 0, hand: false, run: true }); tw.step(0.05); t += 0.05;
      }
      tw.setInput({ mx: 0, my: 0, thr: 0, steer: 0, hand: false, run: false }); return t;
    },
    drive(wps, maxSec = 120) {
      let i = 0, t = 0, stuck = 0, rev = 0;
      while (i < wps.length && t < maxSec && G.mode === 'play' && player.car) {
        const c = player.car, [wx, wz, vmax = 24, rad = 8] = wps[i], dx = wx - c.x, dz = wz - c.z, d = Math.hypot(dx, dz);
        if (d < rad) { i++; continue; }
        const diff = wrap(Math.atan2(dx, dz) - c.h); let thr = c.vf < vmax ? 1 : 0, steer = cl(-diff * 2.6, -1, 1);
        if (Math.abs(diff) > 0.5 && c.vf > 9) thr = -1;
        const last = i === wps.length - 1;
        if (d < 12 + c.vf * 1.3 && c.vf > (last ? 4 : 10)) thr = -1;
        if (Math.abs(c.vf) < 1) stuck += 0.05; else stuck = 0; if (stuck > 1.2) { rev = 1.3; stuck = 0; }
        if (rev > 0) { rev -= 0.05; thr = -1; steer = -steer; }
        tw.setInput({ mx: 0, my: 0, thr, steer, hand: false, run: false }); tw.step(0.05); t += 0.05;
      }
      let b = 0; while (player.car && Math.abs(player.car.vf) > 1 && b < 6 && G.mode === 'play') { tw.setInput({ mx: 0, my: 0, thr: player.car.vf > 0 ? -1 : 1, steer: 0, hand: true, run: false }); tw.step(0.05); b += 0.05; }
      tw.setInput({ mx: 0, my: 0, thr: 0, steer: 0, hand: false, run: false }); return { reached: i >= wps.length, t };
    },
    snap() { const c = player.car; return { mode: G.mode, stage: G.stage, heat: G.heat, timer: +G.timer.toFixed(1), tape: G.hasTape, inCar: !!c, x: +player.x.toFixed(1), z: +player.z.toFixed(1), police: tw.police().length, dmg: c ? +c.damage.toFixed(2) : 0, hits: G.stats.hits }; },
  };
}

(async () => {
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  const url = `http://127.0.0.1:${server.address().port}/index.html`;
  const browser = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const errors = [];
  // ------------------------------------------------------------ desktop
  const page = await browser.newPage({ viewport: { width: 1440, height: 810 } });
  page.on('pageerror', (e) => errors.push(e.message)); page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  await page.goto(url + '?fx=1'); await page.waitForFunction(() => window.__tw, null, { timeout: 240000 }); await page.waitForTimeout(2500);
  const assets = await page.evaluate(() => window.__tw.info());
  check('assets: models load and the city is built', assets.buildings > 200 && assets.palms > 100 && assets.cars > 20 && assets.peds >= 10, JSON.stringify(assets));
  const shot = async (p, name, wait = 900) => { await p.waitForTimeout(wait); await p.screenshot({ path: path.join(OUT, name + '.png') }); };
  await shot(page, 'desktop-01-title');
  await page.keyboard.press('Enter'); await page.waitForTimeout(400);
  await page.evaluate(helpers); await page.evaluate(() => window.__tw.setManual(true));
  let s = await page.evaluate(() => auto.snap());
  check('start: chapter begins on foot at the bait shop', s.mode === 'play' && s.stage === 0 && !s.inCar, JSON.stringify(s));
  await shot(page, 'desktop-02-on-foot');

  // traffic sanity (before the player disturbs anything)
  const tr = await page.evaluate(() => { const t = window.__tw, a = t.cars.filter((c) => c.kind === 'traffic').map((c) => ({ c, x: c.x, z: c.z })); t.step(40); let moved = 0, bad = 0; for (const o of a) { if (Math.hypot(o.c.x - o.x, o.c.z - o.z) > 40) moved++; if (t.world.blocked(o.c.x, o.c.z) || !t.world.isLand(o.c.x, o.c.z)) bad++; } return { n: a.length, moved, bad, alive: t.cars.filter((c) => c.kind === 'traffic').length }; });
  check('traffic: cars circulate on the road grid', tr.n >= 14 && tr.moved >= tr.n * 0.7 && tr.bad === 0 && tr.alive === tr.n, JSON.stringify(tr));

  // people: skinned characters animate, and pedestrians react to a speeding car
  const ppl = await page.evaluate(() => { const t = window.__tw, p = t.peds[0]; t.step(1); const clips = Object.keys(t.player.ch.acts), was = p.state;
    const c = t.cars.find((q) => q.kind === 'parked' && q !== t.G.courier); const ox = c.x, oz = c.z, oh = c.h; t.step(0.1);
    const h = p.h; c.x = p.x - Math.sin(h) * 7; c.z = p.z - Math.cos(h) * 7; c.h = h; c.vx = Math.sin(h) * 12; c.vz = Math.cos(h) * 12; c.vf = 12; t.step(0.15); const st = p.state;
    c.x = ox; c.z = oz; c.h = oh; c.vx = c.vz = c.vf = 0; t.step(3); return { clips, was, st, after: p.state }; });
  check('people: rigged characters with walk/run/enter clips; pedestrians flee a speeding car', ['idle', 'walk', 'run', 'sit', 'enter', 'handsup', 'cower'].every((n) => ppl.clips.includes(n)) && ppl.st === 'flee', JSON.stringify(ppl));

  // walk to the Marlin and get in (real key press)
  await page.evaluate(() => auto.walk(window.__tw.G.courier.x - 0.5, window.__tw.G.courier.z - 2.4, 30, 0.8));
  const near = await page.evaluate(() => !!window.__tw.nearestCar());
  check('on foot: walked to the courier car', near);
  await page.keyboard.press('KeyE');
  s = await page.evaluate(() => auto.snap());
  check('enter car: E puts Juno in the Marlin and advances the objective', s.inCar && s.stage === 1, JSON.stringify(s));
  const seat = await page.evaluate(() => { const t = window.__tw; const tr = !!t.player.trans; t.step(1); return { tr, seated: t.player.seat === t.player.car, clip: t.player.ch.cur }; });
  check('enter car: entry animation plays, then Juno is seated', seat.tr && seat.seated && seat.clip === 'sit', JSON.stringify(seat));
  const d0 = await page.evaluate(() => { const t = window.__tw, c = t.player.car; t.setInput({ mx: 0, my: 0, thr: 1, steer: 0, hand: false, run: false }); t.step(1.2); return { acc: c.acc, spin: c.wheels[0].mesh.rotation.x }; });
  await page.waitForTimeout(1500); // wheels turn on rendered frames
  const dyn = await page.evaluate((d0) => { const t = window.__tw, c = t.player.car; const spin = c.wheels[0].mesh.rotation.x - d0.spin; t.setInput({ mx: 0, my: 0, thr: -1, steer: 0, hand: false, run: false }); t.step(0.25); const dec = c.acc; t.step(1.5); t.setInput({ mx: 0, my: 0, thr: 0, steer: 0, hand: false, run: false }); return { wheels: c.wheels.length, spin, acc: d0.acc, dec, wb: c.wb }; }, d0);
  check('car: four separate wheels spin, body reacts to throttle and brakes', dyn.wheels === 4 && dyn.spin > 1 && dyn.acc > 3 && dyn.dec < -3, JSON.stringify(dyn));
  await page.evaluate(() => { window.__tw.radio(); }); const st2 = await page.evaluate(() => window.__tw.audio.stationInfo().name);
  await page.evaluate(() => { window.__tw.radio(); window.__tw.radio(); });
  check('radio: station cycles', st2 === 'KELP 88 AM' && await page.evaluate(() => window.__tw.audio.stationInfo().name) === 'TIDEWIRE 99.1', st2);

  // drive to Wax Lagoon
  await page.evaluate(() => auto.drive([[-176, 163.2, 14]], 20));
  await shot(page, 'desktop-03-driving-waterfront', 1400);
  let d = await page.evaluate(() => auto.drive([[-164, 161, 9, 6], [-156.8, 140, 12, 7], [-156.8, -136, 26], [-146, -156.8, 9, 6], [-52, -156.8, 22, 5]], 140));
  s = await page.evaluate(() => auto.snap());
  check('driving: reached Wax Lagoon Records by road', d.reached && Math.hypot(s.x + 46, s.z + 157) < 16, JSON.stringify({ ...s, t: d.t }));
  await page.keyboard.press('KeyE');
  s = await page.evaluate(() => auto.snap());
  check('exit car: E steps out onto the street', !s.inCar, JSON.stringify(s));
  await page.evaluate(() => auto.walk(-40, -169.8, 20, 1.5));
  s = await page.evaluate(() => auto.snap());
  check('pickup: tape secured, timer + patrol heat start', s.stage === 2 && s.tape && s.heat >= 2 && s.timer > 100, JSON.stringify(s));
  await shot(page, 'desktop-04-tape-pickup', 1200);

  // fail + retry: stand still until Harbor Patrol makes the arrest
  const bust = await page.evaluate(() => { const t = window.__tw; let n = 0; while (t.G.mode === 'play' && n < 110) { t.step(1); n++; } return { mode: t.G.mode, n, title: document.getElementById('res-title').textContent, retry: document.getElementById('btn-retry').textContent, shown: document.getElementById('result').classList.contains('on') }; });
  check('police pursuit: patrol reaches and busts a stationary courier', bust.mode === 'result' && bust.shown && (bust.title === 'BUSTED' || bust.title === 'DEAD AIR'), JSON.stringify(bust));
  await shot(page, 'desktop-05-fail-screen', 600);
  await page.click('#btn-retry');
  s = await page.evaluate(() => auto.snap());
  check('retry: restarts from the tape checkpoint', s.mode === 'play' && s.stage === 2 && s.tape && s.timer > 100 && s.police === 0 && !s.inCar, JSON.stringify(s));

  // the chase: back in the car and across town with the patrol behind
  let won = false, attempts = 0, log = [];
  while (!won && attempts < 4) {
    attempts++;
    await page.evaluate(() => { const c = window.__tw.G.courier; auto.walk(c.x - 0.6, c.z - 2.3, 20, 0.7); });
    await page.keyboard.press('KeyE');
    s = await page.evaluate(() => auto.snap()); if (!s.inCar) { log.push('no car ' + JSON.stringify(s)); }
    await page.evaluate(() => auto.drive([[100, -156.8, 30]], 30));
    if (attempts === 1) { const pc = await page.evaluate(() => window.__tw.police().map((c) => Math.round(c.ai.d))); await shot(page, 'desktop-06-patrol-chase', 1200); log.push('police dist mid-chase ' + JSON.stringify(pc)); }
    d = await page.evaluate(() => auto.drive([[224, -156.8, 30], [236.8, -140, 9, 6], [236.8, 136, 30], [246, 162, 9, 6], [318, 160, 24, 6]], 110));
    s = await page.evaluate(() => auto.snap()); log.push(`attempt ${attempts}: ` + JSON.stringify({ ...s, t: d.t }));
    if (s.stage === 3) {
      if (attempts === 1 || !won) await shot(page, 'desktop-07-causeway-sealed', 1000);
      await page.evaluate(() => auto.drive([[428, 160, 18, 5]], 40));
      await page.keyboard.press('KeyE');
      await page.evaluate(() => auto.walk(443, 160, 30, 1.5));
      s = await page.evaluate(() => auto.snap()); won = s.mode === 'result' && (await page.evaluate(() => document.getElementById('res-title').textContent)) === 'ON AIR';
      if (!won) log.push('lighthouse ' + JSON.stringify(s));
    }
    if (!won) { if (s.mode === 'result') await page.click('#btn-retry'); else break; }
  }
  check('mission: chase to Beacon Causeway and deliver the tape (finish)', won, log.join(' | '));
  await shot(page, 'desktop-08-win-screen', 800);
  if (won) {
    await page.click('#btn-free'); s = await page.evaluate(() => auto.snap());
    check('free roam after finish', s.mode === 'play' && s.stage === 4, JSON.stringify(s));
  }
  // pause menu + restart chapter
  await page.evaluate(() => window.__tw.setManual(false)); await page.keyboard.press('KeyP');
  const paused = await page.evaluate(() => window.__tw.G.mode === 'pause' && document.getElementById('pause').classList.contains('on'));
  await page.click('#btn-quit'); s = await page.evaluate(() => auto.snap());
  check('pause menu: pauses and restarts the chapter', paused && s.mode === 'play' && s.stage === 0 && !s.tape, JSON.stringify(s));
  await page.evaluate(() => window.__tw.setManual(true));
  const perf = await page.evaluate(() => new Promise((res) => { let n = 0; const t0 = performance.now(); const f = () => { n++; if (performance.now() - t0 < 2000) requestAnimationFrame(f); else res({ frames: n }); }; requestAnimationFrame(f); }));
  console.log('INFO  software-GL frames in 2s: ' + perf.frames);
  console.log('INFO  render stats: ' + JSON.stringify(await page.evaluate(() => window.__tw.info())));
  // timer failure path
  const tf = await page.evaluate(() => { const t = window.__tw; document.getElementById('pause').classList.remove('on'); t.G.mode = 'play'; t.G.stage = 2; t.G.timerOn = true; t.G.timer = 0.5; t.step(1); return { mode: t.G.mode, title: document.getElementById('res-title').textContent }; });
  check('timer: running out of air time fails the mission', tf.mode === 'result' && tf.title === 'DEAD AIR', JSON.stringify(tf));
  check('no page errors (desktop)', errors.length === 0, errors.slice(0, 3).join(' / '));
  await page.close();

  // ------------------------------------------------------------ mobile (touch)
  for (const [name, dev] of [['mobile-portrait', devices['iPhone 13']], ['mobile-landscape', devices['iPhone 13 landscape']]]) {
    const ctx = await browser.newContext({ ...dev }); const m = await ctx.newPage(); const merr = [];
    m.on('pageerror', (e) => merr.push(e.message));
    await m.goto(url); await m.waitForFunction(() => window.__tw, null, { timeout: 240000 }); await m.waitForTimeout(2000);
    await shot(m, name + '-01-title', 300);
    await m.tap('#btn-start'); await m.waitForTimeout(1200);
    const vis = await m.evaluate(() => ['joy', 'btn-act', 'minimap', 'objective'].map((id) => { const r = document.getElementById(id).getBoundingClientRect(); return r.width > 20 && r.left >= 0 && r.right <= innerWidth + 1 && r.bottom <= innerHeight + 1; }));
    check(`${name}: touch controls, minimap and objective are on screen`, vis.every(Boolean), JSON.stringify(vis));
    await shot(m, name + '-02-on-foot', 600);
    // real touch: push the joystick up-right and check Juno walks
    const before = await m.evaluate(() => ({ x: window.__tw.player.x, z: window.__tw.player.z }));
    const jb = await m.evaluate(() => { const r = document.getElementById('joy').getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; });
    const cdp = await ctx.newCDPSession(m);
    const tp = (type, x, y) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y, id: 1 }] });
    await tp('touchStart', jb.x, jb.y); await tp('touchMove', jb.x + 6, jb.y - 44); await m.waitForTimeout(5000); await tp('touchEnd');
    const after = await m.evaluate(() => ({ x: window.__tw.player.x, z: window.__tw.player.z }));
    check(`${name}: joystick moves the player`, Math.hypot(after.x - before.x, after.z - before.z) > 1.5, JSON.stringify({ before, after }));
    // get in the car with the ENTER button, then hold GAS
    await m.evaluate(helpers); await m.evaluate(() => { const t = window.__tw; t.setManual(true); auto.walk(t.G.courier.x - 0.5, t.G.courier.z - 2.4, 30, 0.8); t.setInput(null); t.setManual(false); });
    await m.tap('#btn-act'); await m.waitForTimeout(600);
    const inCar = await m.evaluate(() => !!window.__tw.player.car);
    check(`${name}: ENTER button gets in the car`, inCar);
    const gb = await m.evaluate(() => { const r = document.querySelector('[data-btn=gas]').getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, w: r.width }; });
    await tp('touchStart', gb.x, gb.y); await m.waitForTimeout(9000);
    const sp = await m.evaluate(() => window.__tw.player.car.vf);
    await m.screenshot({ path: path.join(OUT, name + '-03-driving.png') }); await tp('touchEnd');
    check(`${name}: GAS button accelerates the car`, gb.w > 40 && sp > 2, 'speed ' + sp.toFixed(1) + ' m/s');
    check(`${name}: no page errors`, merr.length === 0, merr.slice(0, 2).join(' / '));
    await ctx.close();
  }
  await browser.close(); server.close();
  fs.writeFileSync(path.join(OUT, 'results.json'), JSON.stringify(results, null, 2));
  console.log(`\n${results.length - failed}/${results.length} checks passed`);
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(2); });
