// Road 10 inland, on inputs alone: past the planted bed and the watchman's hut, along the gym's front and the restaurant, over the junction to the tyre shop, to the end of the land, and into the ceiling-board yard on the lane. Serve the repo on 8123 first.
const { chromium } = require('playwright'), assert = require('node:assert/strict');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), p = await b.newPage({ viewport: { width: 320, height: 180 } }), bad = []; p.on('pageerror', e => bad.push(e.message));
  await p.goto('http://localhost:8123/afterdark/next/mabela.html?step&light&q=low&at=11'); await p.waitForFunction(() => window.__p1?.detail && __p1.life.ready, null, { timeout: 80000 });
  const r = await p.evaluate(() => { const a = __p1, o = {}, S = (x, z) => { a.mover.reset(x, z, Math.PI); a.stream.settle(x, z); a.shops.settle(a.camera.position); a.sim(60); }; a.world.rate = 0;
    const go = pts => { for (const [X, Z] of pts) for (let n = 0; Math.hypot(X - a.mover.x, Z - a.mover.z) > .35; n++) { if (n > 4000) return ['stuck', a.mover.x, a.mover.z]; const t = Math.atan2(X - a.mover.x, Z - a.mover.z), e = Math.atan2(Math.sin(t - a.cam.yaw), Math.cos(t - a.cam.yaw)); a.cam.yaw += e * .05; a.sim(1, { mag: .9, dir: t, look: 0 }); } return ['ok', a.mover.x, a.mover.z, a.mover.y]; };
    const push = (d, n = 700) => { for (let i = 0; i < n; i++) a.sim(1, { mag: .9, dir: d, look: 0 }); return [a.mover.x, a.mover.z]; };
    S(-722, 352); o.front = go([[-722, 378], [-713, 383], [-713, 408], [-713, 424]]); o.over = go([[-712, 446], [-700, 459]]); o.shop = push(0, 300); S(-728, 456); o.end = push(0); S(-713, 382); o.gym = push(Math.PI / 2, 400);
    S(-617.6, 317.6); o.yard = go([[-617.6, 330]]); o.back = push(0, 300); S(-575, 325); o.closed = push(0, 500); return o; });
  console.log(JSON.stringify(r)); for (const k of ['front', 'over', 'yard']) assert.equal(r[k][0], 'ok', k); assert.ok(r.shop[1] < 462, 'into the tyre shop'); assert.ok(r.end[1] > 463 && r.end[1] < 466.6, 'end of the land'); assert.ok(r.gym[0] < -708, 'into the gym wall'); assert.ok(r.back[1] < 333.4, 'through the shed behind the yard');
  assert.deepEqual(bad, []); await b.close(); console.log('inland ok');
})().catch(e => { console.error(e); process.exit(1); });
