// On inputs alone: from the lane through each old-quarter door, to a seat or the counter and out again. Serve the repo on 8123 first.
// node afterdark/next/tests/rooms.cjs   SHOTS=<dir> saves the player's own view on the way
const { chromium } = require('playwright'), assert = require('node:assert/strict'), out = process.env.SHOTS, q = process.env.Q || 'low';
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), p = await b.newPage({ viewport: out ? { width: 960, height: 540 } : { width: 320, height: 180 } }), bad = []; p.on('pageerror', e => bad.push(e.message));
  await p.goto(`http://localhost:8123/afterdark/next/?step&light&q=${q}&at=${process.env.AT || 18}`); await p.waitForFunction(() => window.__p1?.detail && __p1.life.ready, null, { timeout: 80000 });
  const WALK = { halwa: [[-368.6, 65.9], [-367.15, 66.4], [-367.15, 69.2], [-368.25, 70.35]], majlis: [[-371.6, 115.3], [-369.45, 115.9], [-369.45, 118.3], [-371.3, 118.35], [-374.35, 118.4]], silver: [[-352.6, 16.4], [-354.6, 17.2], [-354.6, 19.6], [-354.65, 21.3]] };
  for (const [id, pts] of Object.entries(WALK)) {
    await p.evaluate(([x, z]) => { const a = __p1; a.use.hold(null); a.mover.reset(x, z, 0); a.cam.yaw = 0; a.world.time(+(new URLSearchParams(location.search).get('at') || 18), 1); a.world.rate = 0; a.stream.settle(x, z); a.shops.settle(a.camera.position); a.sim(90); a.stream.settle(x, z);
      window.goto = (pts, back) => { let far = 0, n = 0; for (const [X, Z] of pts) for (; Math.hypot(X - a.mover.x, Z - a.mover.z) > .32; n++) { if (n > 2400) return ['stuck', a.mover.x, a.mover.z]; const was = [a.mover.x, a.mover.z], t = Math.atan2(X - a.mover.x, Z - a.mover.z); if (!back) { const e = Math.atan2(Math.sin(t - a.cam.yaw), Math.cos(t - a.cam.yaw)); a.cam.yaw += e * .05; } a.sim(1, { mag: .45, dir: t, look: 0 }); far = Math.max(far, Math.hypot(a.mover.x - was[0], a.mover.z - was[1])); } return [+far.toFixed(3), a.mover.x, a.mover.z]; }; }, pts[0]);
    const shot = async n => { if (!out) return; await p.evaluate(() => { __p1.sim(20); __p1.step(1 / 60); }); await p.screenshot({ path: `${out}/${id}-${n}.jpg`, type: 'jpeg', quality: 88 }); }, k = pts.length; await shot(0);
    const a = await p.evaluate(q => goto(q), pts.slice(1, 3)); await shot(1); const c = await p.evaluate(q => goto(q), pts.slice(3)); await shot(2);
    const act = await p.evaluate(() => { __p1.cam.yaw = __p1.mover.yaw; __p1.sim(50); const t = document.getElementById('b-act').textContent; __p1.action(); __p1.sim(260); return [t, __p1.player.mode, __p1.sheet.open]; }); await shot(3);
    const r = await p.evaluate(q => { const a = __p1; if (a.sheet.open) a.sheet.close(); a.sim(60); if (a.player.mode !== 'foot') { a.action(); a.sim(300); } return goto(q, 1); }, pts.slice(0, -1).reverse()); console.log(id, a.join(' '), '|', c.join(' '), '|', act.join(' '), '|', r.join(' ')); for (const w of [a, c, r]) if (!(w[0] < .12)) bad.push(id + ' ' + w); if (id !== 'majlis' && !act[2]) bad.push(id + ' sold nothing'); if (id === 'majlis' && act[1] !== 'use') bad.push('no seat: ' + act);
  }
  await b.close(); assert.deepEqual(bad, []); console.log('PASS rooms');
})().catch(e => { console.log('FAIL', e.message.slice(0, 600)); process.exit(1); });
