// Headless playtest. From the repo root: `python3 -m http.server 8917`, then
//   node lantern-quarter/tests/playtest.cjs [errand|fuzz|crowd|touch]
// Time is stepped by hand and most draws are skipped, so it runs on a software renderer.
const { chromium } = require('playwright');
const URL = process.env.LQ_URL || 'http://127.0.0.1:8917/lantern-quarter/', which = process.argv.slice(2), want = n => !which.length || which.includes(n);
let bad = 0; const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if (!c) bad++; };
(async () => {
  const browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const open = async (o = {}) => {
    const p = await (await browser.newContext({ viewport: { width: 640, height: 360 }, ...o })).newPage(), errs = [];
    p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error' || (/GL_INVALID|shader/i.test(m.text()) && m.type() === 'warning')) errs.push(m.text().slice(0, 300)); });
    await p.goto(URL + '?dev&manual&q=low'); await p.waitForFunction(() => document.documentElement.dataset.ready, null, { timeout: 60000 });
    await p.evaluate(async () => {
      const L = window.LQ, lay = await import('./src/layout.js'), real = L.renderer.render; window.lay = lay;
      window.step = (n, each) => { L.renderer.render = () => { }; for (let i = 0; i < n; i++) { if (each && each(i) === false) break; L.frame(1 / 60); } L.renderer.render = real; };
      // grid route with body clearance, over the same colliders the game uses
      const free = (x, z) => { const q = { x, z }; return lay.isOpen(x, z) && !lay.resolve(q, 0.34) && !L.crowd.list.some(b => b.solid && !b.walk && Math.hypot(b.pos.x - x, b.pos.z - z) < 0.62); };
      window.path = (a, b) => { const K = (i, j) => i + ',' + j, S = 0.5, s = [Math.round(a[0] / S), Math.round(a[1] / S)], t = [b[0] / S, b[1] / S], seen = new Map([[K(...s), null]]), q = [s]; let best = s, bd = 1e9; while (q.length) { const c = q.shift(), d = Math.hypot(c[0] - t[0], c[1] - t[1]); if (d < bd) { bd = d; best = c; } for (const [x, y] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]]) { const n = [c[0] + x, c[1] + y], k = K(...n); if (seen.has(k) || !free(n[0] * S, n[1] * S) || (x && y && (!free(c[0] * S, n[1] * S) || !free(n[0] * S, c[1] * S)))) continue; seen.set(k, c); q.push(n); } } const o = []; for (let c = best; c; c = seen.get(K(...c))) o.unshift([c[0] * S, c[1] * S]); return { o, gap: bd * S }; };
      window.stats = { inWall: 0, camIn: 0, camLow: 0, frames: 0, minCam: 9 };
      window.check = () => { const p = L.pl.pos, c = L.camera.position, s = window.stats; s.frames++; if (!lay.isOpen(p.x, p.z) || lay.resolve({ x: p.x, z: p.z }, 0.27)) s.inWall++; if (lay.colliders.some(q => q.cam && c.x > q.x0 + 0.02 && c.x < q.x1 - 0.02 && c.z > q.z0 + 0.02 && c.z < q.z1 - 0.02 && c.y > q.y0 && c.y < q.y1)) s.camIn++; if (c.y < lay.heightAt(c.x, c.z) + 0.05) s.camLow++; s.minCam = Math.min(s.minCam, L.cam.dist); };
    });
    return { p, errs };
  };
  const errand = async () => {
    const { p, errs } = await open(); await p.click('#start'); ok(await p.evaluate(() => LQ.g.mode) === 'play', 'start button begins play');
    const run = async label => {
      for (let i = 0; i < 4; i++) {
        await p.keyboard.down('KeyW'); await p.keyboard.down('ShiftLeft');
        const r = await p.evaluate(() => { const L = LQ, n = L.PEOPLE[L.MISSION[L.g.step].who], { o, gap } = path([L.pl.pos.x, L.pl.pos.z], n.at); let k = 0, f = 0; step(60 * 70, () => { check(); if (L.g.near) return false; while (k < o.length - 1 && Math.hypot(o[k][0] - L.pl.pos.x, o[k][1] - L.pl.pos.z) < 0.9) k++; L.cam.yaw = Math.atan2(o[k][0] - L.pl.pos.x, o[k][1] - L.pl.pos.z); f++; }); return { near: !!L.g.near, sec: +(f / 60).toFixed(1), at: [L.pl.pos.x.toFixed(1), L.pl.pos.z.toFixed(1)].join(), next: o[k].join(), gap: +gap.toFixed(1), len: Math.round(o.length / 2) }; });
        await p.keyboard.up('KeyW'); await p.keyboard.up('ShiftLeft'); ok(r.near, `${label}: reached stop ${i + 1} ${JSON.stringify(r)}`);
        await p.keyboard.press('KeyE'); const lines = await p.evaluate(() => { step(30); return LQ.g.talk && LQ.g.talk.say.length; }); ok(lines > 0, `${label}: talk opened`);
        for (let l = 0; l < lines; l++) { await p.keyboard.press('KeyE'); await p.evaluate(() => step(10)); }
        ok(await p.evaluate(() => LQ.g.step) === i + 1, `${label}: stop ${i + 1} done`);
      }
      await p.evaluate(() => step(60 * 9)); ok(await p.isVisible('#done') && await p.evaluate(() => LQ.g.mode === 'done'), `${label}: results shown, time ${await p.textContent('#d-time')}`);
    };
    await run('first run'); if (!await p.isVisible('#d-again')) return; await p.click('#d-again'); ok(await p.evaluate(() => LQ.g.step === 0 && LQ.g.time < 1 && LQ.g.mode === 'play' && LQ.U.uLamp.value === 1), 'replay resets the errand'); await run('replay');
    await p.click('#d-stay'); await p.evaluate(() => step(30)); ok(await p.evaluate(() => LQ.g.mode === 'play' && !document.getElementById('hud').hidden && document.getElementById('obj').hidden), 'free roam after the errand');
    await p.keyboard.press('KeyP'); ok(await p.isVisible('#pause'), 'pause opens'); const a = await p.evaluate(() => LQ.g.mode); await p.selectOption('#q', 'medium'); await p.click('#p-resume'); ok(a === 'pause' && await p.evaluate(() => LQ.g.mode) === 'play', 'resume and quality change'); await p.evaluate(() => { step(3); LQ.render(); });
    const s = await p.evaluate(() => stats); ok(!s.inWall && !s.camIn && !s.camLow, 'errand clearance ' + JSON.stringify(s)); ok(!errs.length, 'no page or GL errors ' + errs.slice(0, 2).join(' | '));
  };
  const fuzz = async () => {
    const { p, errs } = await open(); const s = await p.evaluate(() => { const L = LQ; L.reset(); L.play(); let seed = 7; const r = () => (seed = seed * 16807 % 2147483647) / 2147483647, spots = [[0, 50], [0, 20], [8, 3], [-10, -12], [-24, -4], [25, -3.7], [33.7, 12], [20, 27.7], [0, -22], [0, -36]], areas = new Set();
      for (const [x, z] of spots) { L.pl.pos.set(x, lay.heightAt(x, z), z); L.pl.y = L.pl.pos.y; L.cam.pivot.set(x, L.pl.y + 1.5, z); step(60 * 20, i => { if (i % 45 === 0) { L.input.lx = r() * 2 - 1; L.input.ly = -r() * 1.4 + 0.4; L.input.run = r() > 0.4; } L.input.look((r() - 0.5) * 0.12, (r() - 0.5) * 0.05); check(); areas.add(lay.placeName(L.pl.pos.x, L.pl.pos.z)); }); } return { ...stats, areas: [...areas] }; });
    ok(!s.inWall && !s.camIn && !s.camLow, 'random walk, 200 s ' + JSON.stringify(s)); ok(!errs.length, 'fuzz: no errors ' + errs.slice(0, 2).join(' | '));
  };
  const crowd = async () => {
    const { p } = await open(); const s = await p.evaluate(() => { const L = LQ; L.crowd.setCount(30); L.reset(); L.play(); const w = L.crowd.walkers, d = w.map(() => 0), last = w.map(q => [q.pos.x, q.pos.z]); let clip = 0, n = 0; step(60 * 60, i => { if (i % 30) return; w.forEach((q, k) => { d[k] += Math.hypot(q.pos.x - last[k][0], q.pos.z - last[k][1]); last[k] = [q.pos.x, q.pos.z]; n++; if (!lay.isOpen(q.pos.x, q.pos.z) || lay.resolve({ x: q.pos.x, z: q.pos.z }, 0.2)) clip++; }); }); return { min: +Math.min(...d).toFixed(1), mean: +(d.reduce((a, b) => a + b) / d.length).toFixed(1), clip, n }; });
    ok(s.min > 15 && s.clip === 0, 'crowd keeps moving for 60 s ' + JSON.stringify(s));
  };
  const touch = async () => {
    const { p, errs } = await open({ viewport: { width: 740, height: 360 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 }); await p.tap('#start'); ok(await p.isVisible('#stick') && await p.isVisible('#b-run'), 'touch controls visible');
    const cdp = await p.context().newCDPSession(p), send = (type, touchPoints) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints }); const z0 = await p.evaluate(() => LQ.pl.pos.z), y0 = await p.evaluate(() => LQ.cam.yaw);
    await send('touchStart', [{ x: 120, y: 260, id: 1 }]); await send('touchMove', [{ x: 120, y: 200, id: 1 }]); await send('touchStart', [{ x: 120, y: 200, id: 1 }, { x: 520, y: 150, id: 2 }]); await send('touchMove', [{ x: 120, y: 200, id: 1 }, { x: 580, y: 150, id: 2 }]);
    await p.evaluate(() => step(60)); const r = await p.evaluate(() => ({ z: LQ.pl.pos.z, yaw: LQ.cam.yaw })); ok(r.z < z0 - 1 && Math.abs(r.yaw - y0) > 0.1, 'stick walks while the other thumb looks'); await send('touchEnd', []); await p.evaluate(() => step(60)); ok(await p.evaluate(() => LQ.pl.vel.length()) < 0.05, 'letting go stops');
    await p.tap('#b-run'); ok(await p.getAttribute('#b-run', 'aria-pressed') === 'true', 'run toggle'); await p.evaluate(() => { LQ.pl.pos.set(-3.6, 0, 42.6); step(20); }); ok(await p.isVisible('#b-use'), 'speak button appears'); await p.tap('#b-use'); ok(await p.isVisible('#talk'), 'tap opens talk'); await p.tap('#talk'); await p.tap('#talk'); ok(await p.evaluate(() => LQ.g.step) === 1, 'tapping through talk advances the errand'); await p.tap('#b-pause'); ok(await p.isVisible('#pause'), 'pause button'); ok(!errs.length, 'touch: no errors ' + errs.slice(0, 2).join(' | '));
  };
  const jobs = { errand, fuzz, crowd, touch }; await Promise.all(Object.keys(jobs).filter(want).map(k => jobs[k]().catch(e => ok(false, k + ' threw ' + e.message.slice(0, 400)))));
  await browser.close(); console.log(bad ? `${bad} failed` : 'all passed'); process.exit(bad ? 1 : 0);
})();
