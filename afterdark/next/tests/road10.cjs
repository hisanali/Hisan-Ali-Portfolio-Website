// Road 10, on inputs alone: up onto the raised pavement of the long block, along it past the goods, down, over the back lane, round Ola's corner to Road 10 and up to Gemstech's door. Serve the repo on 8123 first.
const { chromium } = require('playwright'), assert = require('node:assert/strict');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), p = await b.newPage({ viewport: { width: 320, height: 180 } }), bad = []; p.on('pageerror', e => bad.push(e.message));
  await p.goto('http://localhost:8123/afterdark/next/mabela.html?step&light&q=low&at=11'); await p.waitForFunction(() => window.__p1?.detail && __p1.life.ready, null, { timeout: 80000 });
  const r = await p.evaluate(() => { const a = __p1, o = {}, S = (x, z) => { a.mover.reset(x, z, Math.PI); a.stream.settle(x, z); a.shops.settle(a.camera.position); a.sim(60); }; a.world.rate = 0;
    const go = pts => { for (const [X, Z] of pts) for (let n = 0; Math.hypot(X - a.mover.x, Z - a.mover.z) > .35; n++) { if (n > 1500) return ['stuck', a.mover.x, a.mover.z]; const t = Math.atan2(X - a.mover.x, Z - a.mover.z), e = Math.atan2(Math.sin(t - a.cam.yaw), Math.cos(t - a.cam.yaw)); a.cam.yaw += e * .05; a.sim(1, { mag: .6, dir: t, look: 0 }); } return ['ok', a.mover.x, a.mover.z, a.mover.y]; };
    S(-704.4, 53); o.up = go([[-701.15, 53]]); o.along = go([[-701.55, 61]]); o.down = go([[-705.5, 61]]);
    S(-708.5, 22.3); o.round = go([[-722, 22.6], [-732.5, 22.6], [-732.8, 12]]); a.mover.reset(-732.8, 10, Math.PI / 2); for (let i = 0; i < 400; i++) a.sim(1, { mag: .6, dir: Math.PI / 2, look: 0 }); o.wall = a.mover.x; S(-729, 164.5); o.gem = go([[-726.2, 161.6]]); return o; });
  console.log(JSON.stringify(r)); for (const k of ['up', 'along', 'down', 'round', 'gem']) assert.equal(r[k][0], 'ok', k); assert.ok(Math.abs(r.up[3] - .12) < .03 && Math.abs(r.along[3] - .12) < .03, 'not on the raised pavement'); assert.ok(r.down[3] < .05); assert.ok(r.wall < -730, 'walked through Ola\'s glass');
  assert.deepEqual(bad, []); await b.close(); console.log('road10 ok');
})().catch(e => { console.error(e); process.exit(1); });
