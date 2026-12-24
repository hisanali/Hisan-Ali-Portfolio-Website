// Plays the built page with real key presses, mouse drags and touches. node deskride/tests/play.cjs desktop [drive|desk] or phone|landscape [drive|buttons]   env: URL, SHOTS=dir
const { chromium, devices } = require('playwright'), kind = process.argv[2] || 'desktop', shots = process.env.SHOTS, part = process.argv[3]; let bad = 0;
const check = (n, ok, d = '') => { if (!ok) bad++; console.log(ok ? 'pass ' : 'FAIL ', n, typeof d === 'string' ? d : JSON.stringify(d)); };
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const o = kind === 'desktop' ? { viewport: { width: 640, height: 360 } } : { ...devices[kind === 'phone' ? 'iPhone 13' : 'iPhone 13 landscape'], defaultBrowserType: undefined }; if (kind !== 'desktop' && !shots) o.deviceScaleFactor = 1;
  const p = await (await b.newContext(o)).newPage(), errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => ['error', 'warning'].includes(m.type()) && !/GPU stall|GL Driver/.test(m.text()) && errs.push(m.text()));
  if (!shots) await p.addInitScript(() => Object.defineProperty(window, 'devicePixelRatio', { get: () => 0.5 })); // fewer pixels, so a machine without a GPU still plays at a fair pace
  await p.goto((process.env.URL || 'http://localhost:8917/deskride/') + '?dev'); await p.waitForFunction(() => document.body.dataset.full, null, { timeout: 100000 });
  await p.evaluate(() => { const l = DR.phys.loose, a = l.all.map(p => p.body), h = a.map(b => [...b.p]); window.away = () => Math.max(...a.map((b, i) => Math.hypot(b.p[0] - h[i][0], b.p[1] - h[i][1], b.p[2] - h[i][2]))); });
  const st = () => p.evaluate(() => { const d = DR.phys; return { x: d.ch.p[0], z: d.ch.p[2], yaw: d.yaw(), v: d.speed(), up: d.up(), thr: DR.input.throttle, st: DR.input.steer, br: DR.input.brake, high: DR.input.high, mode: DR.c.mode, lit: DR.truck.lit, ox: DR.c.ox, on: d.grounded }; });
  const away = () => p.evaluate(() => away()), till = (f, t = 20000, a = null) => p.waitForFunction(f, a, { timeout: t, polling: 50 }).then(() => true, () => false), at = (x, z, y = 0) => p.evaluate(a => { DR.phys.place(...a); DR.c.head = DR.phys.yaw(); DR.c.snap = true; }, [x, z, y]), pic = n => shots && p.screenshot({ path: `${shots}/${kind}-${n}.png` });
  await pic('start');
  if (kind === 'desktop') {
    const K = p.keyboard; let s, q;
    if (part !== 'desk') {
    await at(-21, 14); await K.down('KeyW'); check('W drives forward', await till(() => DR.phys.speed() > 18 && DR.phys.ch.p[0] > -16), s = await st());
    await K.down('KeyA'); check('A turns left', await till(() => DR.phys.yaw() > .35)); await K.up('KeyA'); await at(-21, 14); await K.down('KeyD'); check('D turns right', await till(() => DR.phys.yaw() < -.35)); await K.up('KeyD');
    await K.up('KeyW'); await at(-28, 14); await K.down('KeyW'); await till(() => DR.phys.speed() > 18); q = await st(); await K.down('Shift'); check('Shift is faster', await till(() => DR.phys.speed() > 42) && await p.locator('#gear').textContent() === 'High', (await st()).v.toFixed(0) + ' cm/s'); await K.up('Shift'); await K.up('KeyW');
    await K.down('Space'); check('Space stops it', await till(() => Math.abs(DR.phys.speed()) < .5)); await K.up('Space'); q = await st(); await K.down('KeyS'); check('S reverses', await till(() => DR.phys.speed() < -12)); await K.up('KeyS');
    await at(-9, 0); await K.down('KeyW'); check('W climbs a keycap with one tyre', await till(() => DR.phys.wheels.filter(w => w.c[1] > 3).length === 1), await p.evaluate(() => ({ coils: DR.phys.shocks.map(s => +s.len.toFixed(2)), hubs: DR.phys.wheels.map(w => +w.c[1].toFixed(2)) }))); await pic('cap'); await K.up('KeyW');
    for (const m of [1, 2, 0]) { await K.press('KeyC'); check('C selects camera ' + m, (await st()).mode === m); } await K.press('KeyL'); check('L lights on', (await st()).lit); await K.press('KeyL'); check('L lights off', !(await st()).lit);
    await p.mouse.move(320, 150); await p.mouse.down(); await p.mouse.move(420, 150, { steps: 4 }); check('mouse drag looks round', Math.abs((await st()).ox) > .3); await p.mouse.up();
    await at(-14, 14); await p.evaluate(() => { for (const b of DR.phys.bodies) { b.w[0] = 14; b.v[1] = 60; b.v[2] = 40; } }); check('tipping shows the recover hint', await till(() => document.getElementById('b-rec').classList.contains('ask')), await p.locator('#toast').textContent()); await pic('tipped'); await K.press('KeyR'); check('R puts it back on its wheels', await till(() => DR.phys.up() > .98 && DR.phys.grounded === 4));
    }
    if (part !== 'drive') {
    await at(-3, -4, Math.PI / 2); q = await p.evaluate(() => DR.station.text.join('|')); await K.down('KeyW'); check('driving over the keyboard types on the monitor', await till(q => DR.station.text.join('|').length > q.length + 2, 20000, q), await p.evaluate(() => DR.station.text)); await K.up('KeyW'); await pic('keys');
    await at(-46.4, -14, Math.PI / 2); await K.down('KeyW'); check('a tyre on the foot switch turns the lamp on', await till(() => DR.station.lamp.on)); await K.up('KeyW'); await pic('lamp');
    await at(-56, -32, -Math.PI / 2); await K.down('Shift'); await K.down('KeyW'); await till(() => away() > 4); await K.up('KeyW'); await K.up('Shift'); q = await away(); await at(-21, 14); await K.press('KeyT'); check('T puts knocked things back', q > 2 && await till(() => away() < .6), { moved: +q.toFixed(1) });
    await at(-10, 38, -Math.PI / 2); await K.down('KeyW'); check('driving off the desk drops it to the floor', await till(() => DR.phys.ch.p[1] < -55)); await K.up('KeyW'); await till(() => DR.phys.bodies.every(b => Math.hypot(...b.v) < 2)); await K.press('KeyR'); q = await st(); check('R puts it back on its wheels down there', await till(() => DR.phys.grounded === 4 && DR.phys.up() > 0.8) && await p.evaluate(() => DR.phys.ch.p[1] < -55)); await K.down('KeyW'); check('and it drives on', await till(q => Math.hypot(DR.phys.ch.p[0] - q.x, DR.phys.ch.p[2] - q.z) > 8, 20000, await st())); await K.up('KeyW'); await pic('floor');
    await K.down('KeyR'); check('holding R brings it back up to the desk', await till(() => DR.phys.grounded === 4 && DR.phys.ch.p[1] > 0)); await K.up('KeyR');
    await till(() => DR.late.open); await at(201, -20, Math.PI / 2); await K.down('KeyW'); check('W drives out of the door on to the balcony', await till(() => DR.phys.ch.p[2] < -84, 45000), await p.evaluate(() => DR.phys.ch.p.map(Math.round))); await K.up('KeyW');
    }
  } else {
    const cdp = await p.context().newCDPSession(p), box = async s => { const r = await p.locator(s).boundingBox(); return [r.x + r.width / 2, r.y + r.height / 2, r.width, r.height]; }, T = (type, pts) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: pts.map(([x, y], id) => ({ x, y, id })) });
    const tap = async s => { const [x, y] = await box(s); await p.touchscreen.tap(x, y); }, vp = p.viewportSize(); let q; const G = await box('#gas'), S = await box('#steer'), B = await box('#stop'); let r = {};
    for (const s of ['#gas', '#steer', '#stop', '#gear', '#b-cam', '#b-light', '#b-rec', '#b-tidy']) { const [x, y, w, h] = await box(s); r[s] = [w, h].map(Math.round); if (x - w / 2 < 0 || y - h / 2 < 0 || x + w / 2 > vp.width || y + h / 2 > vp.height || w < 44 || h < 44) check('control on screen ' + s, false, r[s].join('x')); } check('all controls on screen, 44 px or more', true, r);
    const R = await Promise.all(['#gas', '#steer', '#stop'].map(s => p.locator(s).boundingBox())), hit = (a, b) => a.x < b.x + b.width && b.x < a.x + a.width && a.y < b.y + b.height && b.y < a.y + a.height; check('pads do not overlap', !hit(R[0], R[1]) && !hit(R[0], R[2]) && !hit(R[1], R[2]));
    if (part !== 'buttons') {
    await at(-21, 14); await T('touchStart', [[G[0], G[1]]]); await T('touchMove', [[G[0], G[1] - 22]]); check('part push gives part throttle', await till(() => DR.input.throttle > .15 && DR.input.throttle < .6), 'throttle ' + (await st()).thr.toFixed(2)); await till(() => DR.phys.speed() > 3); await p.waitForTimeout(1500); const half = (await st()).v;
    await T('touchMove', [[G[0], G[1] - 90]]); check('full push is faster', await till(() => DR.input.throttle === 1) && await till(() => DR.phys.speed() > 18), `${half.toFixed(1)} then ${(await st()).v.toFixed(1)} cm/s`);
    await T('touchStart', [[G[0], G[1] - 90], [S[0], S[1]]]); await T('touchMove', [[G[0], G[1] - 90], [S[0] - 30, S[1]]]); check('second thumb steers part way', await till(() => DR.input.steer > .2 && DR.input.steer < .9 && DR.input.throttle === 1), 'steer ' + (await st()).st.toFixed(2)); check('it turns left', await till(() => DR.phys.yaw() > .3)); await pic('driving');
    await T('touchEnd', []); await till(() => DR.input.throttle === 0); q = await st(); check('letting go centres both pads', q.st === 0 && q.thr === 0);
    await at(-21, 14); await T('touchStart', [[G[0], G[1]]]); await T('touchMove', [[G[0], G[1] - 90]]); await till(() => DR.phys.speed() > 18); await T('touchEnd', []); await T('touchStart', [[B[0], B[1]]]); check('brake button stops it', await till(() => DR.input.brake === 1) && await till(() => Math.abs(DR.phys.speed()) < .5)); await T('touchEnd', []);
    await T('touchStart', [[G[0], G[1]]]); await T('touchMove', [[G[0], G[1] + 90]]); check('pull down reverses', await till(() => DR.phys.speed() < -12)); await T('touchEnd', []);
    }
    if (part !== 'drive') {
    await tap('#gear'); check('gear button', await till(() => DR.input.high)); await tap('#gear'); await tap('#b-cam'); check('camera button', (await st()).mode === 1); await tap('#b-cam'); await tap('#b-cam'); await tap('#b-light'); check('lights button', (await st()).lit); await at(-9, 0); await p.evaluate(() => { const b = DR.phys.loose.all[0].body; b.p[0] += 5; }); q = await away(); await at(-21, 14); await tap('#b-tidy'); check('tidy button', q > 4 && await till(() => away() < .6));
    await p.evaluate(() => { DR.phys.place(-14, 14, 0); for (const b of DR.phys.bodies) { b.w[0] = 14; b.v[1] = 60; b.v[2] = 40; } }); check('tipped hint', await till(() => document.getElementById('b-rec').classList.contains('ask')), await p.locator('#toast').textContent()); await tap('#b-rec'); check('recover button', await till(() => DR.phys.up() > .98 && DR.phys.grounded === 4));
    }
  }
  check('no page errors', !errs.length, errs.slice(0, 3)); await b.close(); process.exit(bad ? 1 : 0);
})().catch(e => { console.error(e.message); process.exit(1); });
