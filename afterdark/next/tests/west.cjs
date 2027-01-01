// Ma'bela's third stretch, on inputs alone: from the forecourt up the four steps into Brilliant Homes, onto its sofa, out again and down. Serve the repo on 8123 first.
const { chromium } = require('playwright'), assert = require('node:assert/strict');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), p = await b.newPage({ viewport: { width: 320, height: 180 } }), bad = []; p.on('pageerror', e => bad.push(e.message));
  await p.goto('http://localhost:8123/afterdark/next/mabela.html?step&light&q=low&at=11'); await p.waitForFunction(() => window.__p1?.detail && __p1.life.ready, null, { timeout: 80000 });
  const r = await p.evaluate(() => { const a = __p1, o = {}; a.mover.reset(-553.1, -58, Math.PI); a.world.rate = 0; a.stream.settle(-553.1, -58); a.shops.settle(a.camera.position); a.sim(60);
    const go = pts => { for (const [X, Z] of pts) for (let n = 0; Math.hypot(X - a.mover.x, Z - a.mover.z) > .3; n++) { if (n > 1800) return ['stuck', a.mover.x, a.mover.z]; const t = Math.atan2(X - a.mover.x, Z - a.mover.z), e = Math.atan2(Math.sin(t - a.cam.yaw), Math.cos(t - a.cam.yaw)); a.cam.yaw += e * .05; a.sim(1, { mag: .45, dir: t, look: 0 }); } return ['ok', a.mover.x, a.mover.z, a.mover.y]; };
    const label = () => { a.sim(40); return document.getElementById('b-act').textContent; };
    o.in = go([[-553.1, -63], [-553.1, -69.6], [-560, -70.2], [-567.9, -70.6]]); a.cam.yaw = a.mover.yaw = -Math.PI / 2; o.offer = label(); a.action(); a.sim(260); o.up = label(); o.seat = a.mover.y; a.action(); a.sim(260); o.out = go([[-567.2, -70.7], [-560, -70.2], [-553.1, -69.6], [-553.1, -63], [-553.1, -58]]); return o; });
  console.log(JSON.stringify(r)); assert.equal(r.in[0], 'ok'); assert.ok(Math.abs(r.in[3] - .48) < .03, 'not on the raised floor'); assert.match(r.offer, /Sit/); assert.match(r.up, /up/i); assert.equal(r.out[0], 'ok'); assert.ok(r.out[3] < .1, 'did not come down the steps');
  assert.deepEqual(bad, []); await b.close(); console.log('west ok');
})().catch(e => { console.error(e); process.exit(1); });
