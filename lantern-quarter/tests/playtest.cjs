// Headless playtest. From the repo root: `python3 -m http.server 8917`, then
//   node lantern-quarter/tests/playtest.cjs [errand|fuzz|fuzz2|west|east|pastimes|crowd|touch|doors|blocked|boats|ferry|bank]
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
      window.breathe = () => new Promise(f => requestAnimationFrame(() => setTimeout(f, 30))); /* a long unbroken run fills the browser's queues until it falls over */ window.step = (n, each) => { L.renderer.render = () => { }; for (let i = 0; i < n; i++) { if (each && each(i) === false) break; L.frame(1 / 60); } L.renderer.render = real; };
      // grid route with body clearance, over the same colliders the game uses
      const free = (x, z) => { const q = { x, z }; return lay.isOpen(x, z) && !lay.resolve(q, 0.34) && !L.crowd.list.some(b => b.solid && !b.walk && Math.hypot(b.pos.x - x, b.pos.z - z) < 0.62); };
      window.path = (a, b) => { const K = (i, j) => i + ',' + j, S = 0.5, s = [Math.round(a[0] / S), Math.round(a[1] / S)], t = [b[0] / S, b[1] / S], seen = new Map([[K(...s), null]]), q = [s]; let best = s, bd = 1e9; while (q.length) { const c = q.shift(), d = Math.hypot(c[0] - t[0], c[1] - t[1]); if (d < bd) { bd = d; best = c; } for (const [x, y] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]]) { const n = [c[0] + x, c[1] + y], k = K(...n); if (seen.has(k) || !free(n[0] * S, n[1] * S) || (x && y && (!free(c[0] * S, n[1] * S) || !free(n[0] * S, c[1] * S)))) continue; seen.set(k, c); q.push(n); } } const o = []; for (let c = best; c; c = seen.get(K(...c))) o.unshift([c[0] * S, c[1] * S]); return { o, gap: bd * S }; };
      window.stats = { inWall: 0, camIn: 0, camLow: 0, frames: 0, minCam: 9 };
      window.check = () => { const p = L.pl.pos, c = L.camera.position, s = window.stats; s.frames++; if (!lay.isOpen(p.x, p.z) || lay.resolve({ x: p.x, z: p.z }, 0.27, true)) { s.inWall++; (s.at ||= []).push([+p.x.toFixed(2), +p.z.toFixed(2)]); if (s.at.length > 4) s.at.pop(); } if (L.cam.dist < 0.75) { s.close = (s.close || 0) + 1; const n = lay.placeName(p.x, p.z); (s.where ||= {})[n] = (s.where[n] || 0) + 1; } if (lay.colliders.some(q => q.cam && c.x > q.x0 + 0.02 && c.x < q.x1 - 0.02 && c.z > q.z0 + 0.02 && c.z < q.z1 - 0.02 && c.y > q.y0 && c.y < q.y1)) s.camIn++; if (c.y < lay.heightAt(c.x, c.z) + 0.05) s.camLow++; s.minCam = Math.min(s.minCam, L.cam.dist); };
    });
    return { p, errs };
  };
  const errand = async () => {
    const { p, errs } = await open(); await p.click('#start'); ok(await p.evaluate(() => LQ.g.mode) === 'play', 'start button begins play');
    const run = async label => {
      for (let i = 0; i < 4; i++) {
        await p.keyboard.down('KeyW'); await p.keyboard.down('ShiftLeft');
        const r = await p.evaluate(() => { const L = LQ, n = L.PEOPLE[L.MISSION[L.g.step].who], { o, gap } = path([L.pl.pos.x, L.pl.pos.z], n.at); let k = 0, f = 0; step(60 * 70, () => { check(); if (L.g.near?.body) return false; while (k < o.length - 1 && Math.hypot(o[k][0] - L.pl.pos.x, o[k][1] - L.pl.pos.z) < 0.9) k++; L.cam.yaw = Math.atan2(o[k][0] - L.pl.pos.x, o[k][1] - L.pl.pos.z); f++; }); return { near: !!L.g.near, sec: +(f / 60).toFixed(1), at: [L.pl.pos.x.toFixed(1), L.pl.pos.z.toFixed(1)].join(), next: o[k].join(), gap: +gap.toFixed(1), len: Math.round(o.length / 2) }; });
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
  const fuzz = async (spots, tag = 'fuzz') => {
    const { p, errs } = await open(); if (spots) await p.evaluate(s => { window.SPOTS = s; }, spots); const s = await p.evaluate(() => { const L = LQ; L.reset(); L.play(); let seed = 7; const r = () => (seed = seed * 16807 % 2147483647) / 2147483647, spots = window.SPOTS || [[0, 50], [0, 20], [8, 3], [-10, -12], [-24, -4], [25, -3.7], [33.7, 12], [20, 27.7], [0, -22], [0, -36]], areas = new Set();
      for (const [x, z] of spots) { L.pl.pos.set(x, lay.heightAt(x, z), z); L.pl.y = L.pl.pos.y; L.cam.pivot.set(x, L.pl.y + 1.5, z); step(60 * 20, i => { if (i % 45 === 0) { L.input.lx = r() * 2 - 1; L.input.ly = -r() * 1.4 + 0.4; L.input.run = r() > 0.4; } L.input.look((r() - 0.5) * 0.12, (r() - 0.5) * 0.05); check(); areas.add(lay.placeName(L.pl.pos.x, L.pl.pos.z)); }); } return { ...stats, areas: [...areas] }; });
    ok(!s.inWall && !s.camIn && !s.camLow, tag + ': random walk, 20 s at each spot ' + JSON.stringify(s)); ok(!errs.length, tag + ': no errors ' + errs.slice(0, 2).join(' | '));
  };
  // both new loops on foot, through every place, using the real keys; then the three pastimes
  const loops = async (W, tag, count) => {
    const { p, errs } = await open(); await p.click('#start'); await p.keyboard.down('KeyW'); await p.keyboard.down('ShiftLeft');
    const r = await p.evaluate(W => { const L = LQ, seen = new Set(), times = {}, trail = []; let miss = 0, f = 0;
      for (const w of W) { const { o, gap } = path([L.pl.pos.x, L.pl.pos.z], w); if (gap > 0.8 && ++miss) (stats.gaps ||= []).push([w, gap]); let k = 0, done = false; step(60 * 45, () => { check(); const q = L.pl.pos; if (f++ % 12 === 0) trail.push([+q.x.toFixed(2), +q.z.toFixed(2)]); const n = lay.placeName(q.x, q.z); if (!seen.has(n)) { seen.add(n); times[n] = +(f / 60).toFixed(1); } while (k < o.length - 1 && Math.hypot(o[k][0] - q.x, o[k][1] - q.z) < 0.8) k++; if (k === o.length - 1 && Math.hypot(o[k][0] - q.x, o[k][1] - q.z) < 0.6) { done = true; return false; } L.cam.yaw = Math.atan2(o[k][0] - q.x, o[k][1] - q.z); }); if (!done) { miss++; (stats.missed ||= []).push([w, gap, L.pl.pos.x, L.pl.pos.z]); } }
      window.trail = trail; return { miss, sec: Math.round(f / 60), times, ...stats }; }, W);
    await p.keyboard.up('KeyW'); await p.keyboard.up('ShiftLeft'); if (process.env.LQ_TRAIL) require('fs').writeFileSync(process.env.LQ_TRAIL + tag + '.json', JSON.stringify(await p.evaluate(() => trail)));
    ok(!r.miss && Object.keys(r.times).length >= count, tag + ' loop walked ' + JSON.stringify(r.times)); ok(!r.inWall && !r.camIn && !r.camLow, tag + ' clearance ' + JSON.stringify({ sec: r.sec, inWall: r.inWall, camIn: r.camIn, camLow: r.camLow, minCam: r.minCam, close: r.close, where: r.where, gaps: r.gaps, missed: r.missed }));
    ok(!errs.length, tag + ': no errors ' + errs.slice(0, 2).join(' | '));
  };
  const pastimes = async () => {
    const { p, errs } = await open(); await p.click('#start');
    const at = (x, z) => p.evaluate(([x, z]) => { LQ.pl.pos.set(x, 0, z); LQ.pl.vel.set(0, 0, 0); step(20); return document.getElementById('prompt').hidden ? '' : document.getElementById('prompt-t').textContent; }, [x, z]);
    ok(/wish/.test(await at(-21.5, 14.1)), 'bridge prompt'); await p.keyboard.press('KeyE'); await p.evaluate(() => step(60 * 24)); ok(await p.evaluate(() => LQ.past.got.has('wish')), 'wish lantern passes under the bridge');
    const lamps = await p.evaluate(() => import('./src/places.js').then(m => m.LAMPS)); for (const [x, z] of lamps) { await at(x + (x < -21.5 ? 0.9 : -0.9), z); await p.keyboard.press('KeyE'); } await p.evaluate(() => step(200)); const g = await p.evaluate(() => [LQ.past.got.has('flame'), LQ.U.uGard.value, LQ.city.places.flies.visible]); ok(g[0] && g[1] > 0.98 && g[2], 'six lamps light the garden');
    ok(/beam/.test(await at(22.6, 48.2)), 'balance prompt'); await p.keyboard.press('KeyE'); const lost = await p.evaluate(() => { step(150); for (let i = 0; i < 400 && Math.abs(LQ.past.angle) < 0.15; i++) step(1); LQ.input.on.use(); return LQ.past.run; }); ok(lost === 0, 'a poor guess starts over');
    for (let i = 0; i < 3; i++) { await p.evaluate(() => { step(75); for (let i = 0; i < 900 && !(LQ.past.rest <= 0 && Math.abs(LQ.past.angle) < 0.02); i++) step(1); }); await p.keyboard.press('KeyE'); } ok(await p.evaluate(() => LQ.past.got.has('weight')), 'three level readings earn the last keepsake');
    await p.keyboard.press('KeyP'); ok(await p.isVisible('#map') && await p.locator('#keeps .got').count() === 3, 'map and keepsakes in the pause panel'); ok(!errs.length, 'pastimes: no errors ' + errs.slice(0, 2).join(' | '));
  };
  const crowd = async () => {
    const { p } = await open(); const s = await p.evaluate(() => { const L = LQ; L.crowd.setCount(38); L.reset(); L.play(); const w = L.crowd.walkers, d = w.map(() => 0), last = w.map(q => [q.pos.x, q.pos.z]); let clip = 0, n = 0; step(60 * 60, i => { if (i % 30) return; w.forEach((q, k) => { d[k] += Math.hypot(q.pos.x - last[k][0], q.pos.z - last[k][1]); last[k] = [q.pos.x, q.pos.z]; n++; if (!lay.isOpen(q.pos.x, q.pos.z) || lay.resolve({ x: q.pos.x, z: q.pos.z }, q.errand || q.busy ? 0.1 : 0.2)) clip++; }); }); return { min: +Math.min(...d).toFixed(1), mean: +(d.reduce((a, b) => a + b) / d.length).toFixed(1), clip, n }; });
    ok(s.min > 15 && s.clip === 0, 'crowd keeps moving for 60 s ' + JSON.stringify(s));
  };
  // in and out of shops with the real keys, then with E held back and the thumb button instead
  const doorway = `(id, dir) => { const L = LQ, s = lay.SHOPS.find(s => s.key === id), mid = s.door + s.dw / 2, a = lay.fromShop(s, mid, dir === 'in' ? 1.1 : -1.5), c = lay.fromShop(s, mid, 0); L.pl.pos.set(a[0], s.y, a[1]); L.pl.vel.set(0, 0, 0); L.pl.yaw = L.cam.yaw = Math.atan2(c[0] - a[0], c[1] - a[1]); L.cam.pivot.set(a[0], 1.5, a[1]); step(30); return document.getElementById('prompt').hidden ? '' : document.getElementById('prompt-t').textContent; }`;
  const leaf = `(id) => LQ.doors.list.find(d => d.s.key === id)`;
  const through = async (p, id, dir, use, tag) => {
    const text = await p.evaluate(`(${doorway})('${id}','${dir}')`); ok(new RegExp(dir === 'in' ? '^Go into' : '^Leave').test(text), `${tag} ${id} ${dir}: prompt "${text}"`); await use();
    const r = await p.evaluate(`(() => { const L = LQ, d = (${leaf})('${id}'), s = d.s, w = { hand: 0, clip: 9, hop: 0, cam: 0, step: 0, seen: [] }; let lp = [L.pl.pos.x, L.pl.pos.z], lc = L.camera.position.clone(), n = 0, f = 0; L.input.k.delete('KeyW');
      step(60 * 14, i => { f = i; check(); const ph = L.doors.job?.phase; if (ph && w.seen.at(-1) !== ph) w.seen.push(ph); const q = [L.pl.pos.x, L.pl.pos.z], z = lay.toShop(s, ...q); if (i) { w.step = Math.max(w.step, Math.hypot(q[0] - lp[0], q[1] - lp[1])); w.cam = Math.max(w.cam, L.camera.position.distanceTo(lc)); } lp = q; lc.copy(L.camera.position); w.clip = Math.min(w.clip, L.doors.gap(d, z[0], z[1], d.a)); if (i > 60 && L.doors.job === null && n < 90 && d.a > 0.5) { L.input.k.add('KeyW'); n++; } else L.input.k.delete('KeyW'); if (n >= 90 && d.state === 'shut') return false; });
      L.input.k.delete('KeyW'); const z = lay.toShop(s, L.pl.pos.x, L.pl.pos.z); return { ...w, z: +z[1].toFixed(2), sec: +(f / 60).toFixed(1), state: d.state, why: d.state === 'shut' ? 0 : { a: d.a, clear: d.clear, wait: d.wait, job: L.doors.job?.phase, me: z.map(v => +v.toFixed(2)), cam: lay.toShop(s, lc.x, lc.z).map(v => +v.toFixed(2)), who: L.crowd?.list.filter(p => !p.off).map(p => lay.toShop(s, p.pos.x, p.pos.z)).filter(q => Math.abs(q[0] - d.hx) < 2 && q[1] > -2 && q[1] < 1).map(q => q.map(v => +v.toFixed(2))) }, inside: lay.indoors(L.pl.pos.x, L.pl.pos.z)?.key ?? null, place: lay.placeName(L.pl.pos.x, L.pl.pos.z) }; })()`);
    ok(r.seen.join() === 'walk,reach,turn,swing,pass' && (dir === 'in' ? r.z < -1.2 && r.inside === id : r.z > 0.8 && !r.inside), `${tag} ${id} ${dir}: walked through, "${r.place}", ${r.seen.join(' > ')}`);
    ok(r.state === 'shut', `${tag} ${id} ${dir}: closed itself, ${r.sec} s in all${r.why ? ' ' + JSON.stringify(r.why) : ''}`); ok(r.step < 0.12 && r.clip > 0.2, `${tag} ${id} ${dir}: no teleport or clipping, longest step ${r.step.toFixed(3)} m, body to leaf ${r.clip.toFixed(2)} m, biggest camera move ${r.cam.toFixed(2)} m`);
    ok(r.cam < 0.5, `${tag} ${id} ${dir}: camera keeps up without a cut`);
  };
  const doors = async () => {
    const { p, errs } = await open(); await p.click('#start'); await p.evaluate(() => step(20));
    for (const id of process.env.LQ_SHOPS?.split(',') || ['post', 'lamps', 'tailor', 'bakery', 'physic', 'knives', 'eels', 'heron', 'teas']) for (const [dir, key] of [['in', 'KeyE'], ['out', 'Space']]) await through(p, id, dir, () => p.keyboard.press(key), key);
    const s = await p.evaluate(() => stats); ok(!s.inWall && !s.camIn && !s.camLow, 'doors clearance ' + JSON.stringify(s)); ok(!errs.length, 'doors: no errors ' + errs.slice(0, 2).join(' | '));
    const t = await open({ viewport: { width: 740, height: 360 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 }); await t.p.tap('#start'); await t.p.evaluate(() => step(20)); for (const [id, dir] of [['post', 'in'], ['lamps', 'out']]) await through(t.p, id, dir, () => t.p.tap('#b-use'), 'touch');
  };
  const blocked = async () => {
    const { p, errs } = await open(); await p.click('#start');
    for (const id of ['post', 'lamps']) {
      const r = await p.evaluate(`((id) => { const L = LQ, d = (${leaf})(id), s = d.s, out = {}; const put = (x, z) => { const a = lay.fromShop(s, x, z); L.pl.pos.set(a[0], s.y, a[1]); L.pl.vel.set(0, 0, 0); }, where = () => lay.toShop(s, L.pl.pos.x, L.pl.pos.z), min = () => L.doors.gap(d, ...where(), d.a), mid = d.how.through;
        // someone standing on the sill keeps it open for as long as they like
        L.reset(); L.play(); put(mid, -0.27); d.state = 'open'; d.a = 1.66; step(600); out.sill = [d.state, +d.a.toFixed(2)]; put(mid, 2.4); step(420); out.after = d.state;
        // stepping back under a closing leaf stops it, and nobody is shoved into a wall or shut in
        d.state = 'open'; d.a = 1.66; step(1); let g = 9; step(400, () => d.state !== 'closing' || d.a > 1.0); put(mid, -0.75); L.doors.push(L.pl.pos, 0.26); lay.resolve(L.pl.pos, 0.30, true); step(30, () => { g = Math.min(g, min()); }); const a1 = d.a; step(300, () => { g = Math.min(g, min()); }); out.under = [d.state, +a1.toFixed(2), +d.a.toFixed(2), +g.toFixed(2)]; L.cam.yaw = L.doors.yaw(d, 0, 1); L.input.k.add('KeyW'); step(150); L.input.k.delete('KeyW'); out.free = +where()[1].toFixed(2);
        // a passer-by in the doorway holds it just the same
        step(700); const w = L.crowd.list.find(b => !b.fixed), old = w.pos.clone(), off = w.off, c = lay.fromShop(s, mid, 0.1); d.state = 'open'; d.a = 1.66; w.off = false; const hold = () => { w.pos.x = c[0]; w.pos.z = c[1]; }; put(mid, 3.2); step(420, hold); out.passer = [d.state, +d.a.toFixed(2)]; w.pos.copy(old); w.off = off; step(700); out.passed = d.state; return out; })('${id}')`);
      ok(r.sill[0] === 'open' && r.after === 'shut', `${id}: stays open for someone on the sill, shuts once they leave ${JSON.stringify([r.sill, r.after])}`);
      ok(r.under[0] === 'open' && r.under[3] > 0.2 && r.free > 0.6, `${id}: a closing leaf gives way to the player, who walks out ${JSON.stringify([r.under, r.free])}`);
      ok(r.passer[0] === 'open' && r.passed === 'shut', `${id}: stays open for a passer-by, then shuts ${JSON.stringify([r.passer, r.passed])}`);
    } ok(!errs.length, 'blocked: no errors ' + errs.slice(0, 2).join(' | '));
  };
  const boats = async () => {
    const { p, errs } = await open(); await p.click('#start'); const r = await p.evaluate(() => { const B = LQ.city.boats.list, o = B.map(() => ({ roll: 0, pitch: 0, heave: 0, drift: 0, taut: 0 })), up = (q, k, v) => { q[k] = Math.max(q[k], Math.abs(v)); }; step(60 * 60, () => B.forEach((b, i) => { const q = o[i]; up(q, 'roll', b.roll * 57.3); up(q, 'pitch', b.pitch * 57.3); up(q, 'heave', b.y * 100); up(q, 'drift', Math.hypot(b.dx, b.dz) * 100); up(q, 'taut', b.taut * 100); })); return o.map(q => Object.fromEntries(Object.entries(q).map(([k, v]) => [k, +v.toFixed(2)]))); });
    r.forEach((q, i) => ok(q.roll > 0.3 && q.roll < 6 && q.pitch > 0.05 && q.pitch < 3 && q.heave > 0.3 && q.heave < 6 && q.drift < 30 && q.taut < 4, `boat ${i}: moves, and stays on her moorings, 60 s ${JSON.stringify(q)}`)); ok(!errs.length, 'boats: no errors');
  };
  // over and back on foot with the real keys, looking and walking about on the water, then a restart in mid-river
  const ferry = async () => {
    const { p, errs } = await open(); await p.click('#start'); await p.keyboard.down('KeyW');
    const walk = (x, z) => p.evaluate(async ([x, z]) => { const L = LQ, { o, gap } = path([L.pl.pos.x, L.pl.pos.z], [x, z]); let k = 0, done = false; for (let n = 0, go = true; go && n < 60; n++) { step(60, () => go = (() => { check(); const q = L.pl.pos; while (k < o.length - 1 && Math.hypot(o[k][0] - q.x, o[k][1] - q.z) < 0.7) k++; if (k === o.length - 1 && Math.hypot(o[k][0] - q.x, o[k][1] - q.z) < 0.5) { done = true; return false; } L.cam.yaw = Math.atan2(o[k][0] - q.x, o[k][1] - q.z); })() !== false); await breathe(); } return { done, gap, prompt: document.getElementById('prompt').hidden ? '' : document.getElementById('prompt-t').textContent }; }, [x, z]);
    const cross = roam => p.evaluate(async roam => { const L = LQ, F = L.ferry, c = L.camera.position, r = { jump: 0, camJump: 0, out: 0, low: 0, man: 9, sec: 0, states: [], reach: 0, fast: 0 }; let a = null, seed = 5; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
      const tick = i => { const P = L.pl.pos, W = F.worker, b = [P.x, L.pl.y, P.z, c.x, c.y, c.z]; if (a) { const h = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]); if (h > r.jump) { r.jump = h; r.jat = [F.state, i, ...[0, 1, 2].map(k => +(b[k] - a[k]).toFixed(3))]; } if (!roam) r.camJump = Math.max(r.camJump, Math.hypot(b[3] - a[3], b[4] - a[4], b[5] - a[5])); } a = b; if (F.on && !r.states.includes(F.state)) r.states.push(F.state); if (F.on && ['row', 'shove', 'close'].includes(F.state)) { if (F.floor(P.x, P.z) === null) r.out++; if (F.state === 'row') for (const k of ['R', 'L']) r.reach = Math.max(r.reach, W.A[k].short); r.man = Math.min(r.man, Math.hypot(F.man.pos.x - P.x, F.man.pos.z - P.z)); if (c.y < -0.6) r.low++; if (roam) { if (i % 50 === 0) { L.input.lx = rnd() * 2 - 1; L.input.ly = rnd() * 2 - 1; } L.input.look((rnd() - 0.5) * 0.1, (rnd() - 0.5) * 0.05); } } else if (roam) L.input.lx = L.input.ly = 0; if (F.on && ['board', 'land', 'cast', 'fast'].includes(F.state)) r.man = Math.min(r.man, Math.hypot(F.man.pos.x - P.x, F.man.pos.z - P.z)); if (i > 30 && !F.on) { r.fast = W.ropes[0].on && W.ropes[0].lock && !W.at.boat ? 1 : 0; r.sec = +(i / 60).toFixed(1); return false; } }; for (let o = 0, go = true; go && o < 60 * 130; o += 60) { step(60, j => go = tick(o + j) !== false); await breathe(); } /* in slices, so the browser can clear its queues */ L.input.lx = L.input.ly = 0; for (const k of ['jump', 'camJump', 'man']) r[k] = +r[k].toFixed(3); return { ...r, reach: +r.reach.toFixed(3), side: F.side, at: [+L.pl.pos.x.toFixed(1), +L.pl.pos.z.toFixed(1)], y: +L.pl.y.toFixed(2) }; }, roam);
    const good = (r, side) => r.sec > 20 && r.sec < 110 && r.fast && r.side === side && !r.out && !r.low && r.jump < 0.08 && r.man > 0.45 && r.reach < 0.07 && r.states.join() === 'board,cast,shove,row,close,fast,land';
    let w = await walk(-33.5, -5); ok(w.done && /Far Bank/.test(w.prompt), 'walked down to the ferry ' + JSON.stringify(w)); await p.keyboard.up('KeyW'); await p.keyboard.press('KeyE'); let r = await cross(false); ok(good(r, 1) && r.camJump < 0.09, 'crossed, standing still ' + JSON.stringify(r));
    await p.keyboard.down('KeyW'); w = await walk(-83.5, -6); ok(w.done, 'walked off onto the wharf ' + JSON.stringify(w)); w = await walk(-80, 10.5); ok(w.done, 'along the wharf ' + JSON.stringify(w)); w = await walk(-73.5, -1); ok(w.done && /Quarter/.test(w.prompt), 'back to the boat ' + JSON.stringify(w)); await p.keyboard.up('KeyW'); await p.keyboard.press('KeyE'); r = await cross(true); ok(good(r, 0), 'crossed back, walking and looking about ' + JSON.stringify(r));
    await p.keyboard.down('KeyW'); w = await walk(-26, -6); await p.keyboard.up('KeyW'); ok(w.done, 'back on the quay ' + JSON.stringify(w));
    const m = await p.evaluate(() => { const L = LQ, F = L.ferry; L.pl.pos.set(-33.5, -0.3, -5); step(20); L.input.on.use(); step(60 * 45); const on = F.on && F.state === 'row'; L.reset(); L.play(); step(30); return { on, after: F.state, off: !F.on, side: F.side, x: L.pl.pos.x, z: L.pl.pos.z, open: lay.isOpen(L.pl.pos.x, L.pl.pos.z), boat: Math.hypot(F.o.g.position.x + 36.22, F.o.g.position.z + 5) }; }); ok(m.on && m.off && m.after === 'moored' && m.side === 0 && m.open && m.boat < 0.4, 'restart in mid-river ' + JSON.stringify(m));
    const s = await p.evaluate(() => stats); ok(!s.inWall && !s.camIn && !s.camLow, 'ferry clearance ' + JSON.stringify(s)); ok(!errs.length, 'ferry: no errors ' + errs.slice(0, 2).join(' | '));
  };
  const touch = async () => {
    const { p, errs } = await open({ viewport: { width: 740, height: 360 }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 }); await p.tap('#start'); ok(await p.isVisible('#stick') && await p.isVisible('#b-run'), 'touch controls visible');
    const cdp = await p.context().newCDPSession(p), send = (type, touchPoints) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints }); const z0 = await p.evaluate(() => LQ.pl.pos.z), y0 = await p.evaluate(() => LQ.cam.yaw);
    await send('touchStart', [{ x: 120, y: 260, id: 1 }]); await send('touchMove', [{ x: 120, y: 200, id: 1 }]); await send('touchStart', [{ x: 120, y: 200, id: 1 }, { x: 520, y: 150, id: 2 }]); await send('touchMove', [{ x: 120, y: 200, id: 1 }, { x: 580, y: 150, id: 2 }]);
    await p.evaluate(() => step(60)); const r = await p.evaluate(() => ({ z: LQ.pl.pos.z, yaw: LQ.cam.yaw })); ok(r.z < z0 - 1 && Math.abs(r.yaw - y0) > 0.1, 'stick walks while the other thumb looks'); await send('touchEnd', []); await p.evaluate(() => step(60)); ok(await p.evaluate(() => LQ.pl.vel.length()) < 0.05, 'letting go stops');
    await p.tap('#b-run'); ok(await p.getAttribute('#b-run', 'aria-pressed') === 'true', 'run toggle'); await p.evaluate(() => { LQ.pl.pos.set(-3.7, 0, 41.9); step(20); }); ok(await p.isVisible('#b-use'), 'speak button appears'); await p.tap('#b-use'); ok(await p.isVisible('#talk'), 'tap opens talk'); await p.tap('#talk'); await p.tap('#talk'); ok(await p.evaluate(() => LQ.g.step) === 1, 'tapping through talk advances the errand'); await p.tap('#b-pause'); ok(await p.isVisible('#pause'), 'pause button'); ok(!errs.length, 'touch: no errors ' + errs.slice(0, 2).join(' | '));
  };
  const jobs = { errand, fuzz: () => fuzz(), fuzz2: () => fuzz([[-21.5, 23], [-28.2, 17], [-24, 13.9], [-26, 33], [-15.8, 30], [-9.5, 21], [22, 40], [17.4, 47], [26.5, 52], [14, 34], [20.7, 33]], 'fuzz2'),
    west: () => loops([[0, 21], [-9.5, 21], [-15.6, 21.8], [-21.5, 23.2], [-28.2, 23.4], [-27, 30], [-21.5, 35.7], [-15.6, 29.3], [-15.6, 21.8], [-28.2, 21.5], [-28.2, 17], [-28.2, 13], [-22.8, 13.9], [-28.2, 12], [-28.2, 6], [-26, 0], [-10, 4.2], [0, 12]], 'west', 7),
    east: () => loops([[0, 33], [8, 33], [14, 33], [14, 38.6], [17.4, 41], [17.4, 50], [22, 51.9], [26.9, 50], [26.9, 41], [20.7, 38.6], [20.7, 31], [24, 27.9], [0, 28]], 'east', 5), pastimes, crowd, touch, doors, blocked, boats, ferry, bank: () => fuzz([[-80, -6], [-86, -10], [-80, 11], [-75, -1], [-85, 5], [-33, -5]], 'bank') }; await Promise.all(Object.keys(jobs).filter(want).map(k => jobs[k]().catch(e => ok(false, k + ' threw ' + e.message.slice(0, 400)))));
  await browser.close(); console.log(bad ? `${bad} failed` : 'all passed'); process.exit(bad ? 1 : 0);
})();
