// Ma'bela's second stretch, on inputs alone: from the yard into the Flooring Studio, onto a chair and out again, then a car filled at Al Maha's pumps. Serve the repo on 8123 first.
const { chromium } = require('playwright'), assert = require('node:assert/strict');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), p = await b.newPage({ viewport: { width: 320, height: 180 } }), bad = []; p.on('pageerror', e => bad.push(e.message));
  await p.goto('http://localhost:8123/afterdark/next/mabela.html?step&light&q=low&at=11'); await p.waitForFunction(() => window.__p1?.detail && __p1.life.ready, null, { timeout: 80000 });
  const r = await p.evaluate(() => { const a = __p1, o = {}; a.mover.reset(-396.5, -19, 0); a.world.rate = 0; a.stream.settle(-396.5, -19); a.shops.settle(a.camera.position); a.sim(60);
    const go = pts => { for (const [X, Z] of pts) for (let n = 0; Math.hypot(X - a.mover.x, Z - a.mover.z) > .3; n++) { if (n > 1500) return ['stuck', a.mover.x, a.mover.z]; const t = Math.atan2(X - a.mover.x, Z - a.mover.z), e = Math.atan2(Math.sin(t - a.cam.yaw), Math.cos(t - a.cam.yaw)); a.cam.yaw += e * .05; a.sim(1, { mag: .45, dir: t, look: 0 }); } return ['ok', a.mover.x, a.mover.z]; };
    const label = () => { a.cam.yaw = a.mover.yaw; a.sim(40); return document.getElementById('b-act').textContent; };
    o.in = go([[-399.15, -16.4], [-399.15, -12.8], [-400.3, -12.2]]); a.cam.yaw = a.mover.yaw = 0; o.offer = label(); a.action(); a.sim(260); o.at = [a.mover.x, a.mover.z]; o.up = label(); a.action(); a.sim(260); o.out = go([[-399.15, -12.8], [-399.15, -16.4]]); return o; });
  console.log(JSON.stringify(r)); assert.equal(r.in[0], 'ok'); assert.match(r.offer, /Sit/); assert.equal(r.out[0], 'ok');
  const f = await p.evaluate(() => { const a = __p1, r = a.rides[0], act = () => document.getElementById('b-act').textContent, o = {}; r.drive.reset(-341, -55.7, -Math.PI / 2); a.mover.reset(-341, -53.7, 0); a.game.s.fuel = 12; a.stream.settle(-341, -54); a.sim(60);
    for (let i = 0; i < 40 && !act().startsWith('Get in'); i++) a.sim(5); o.door = act(); a.action(); for (let i = 0; i < 90 && a.player.mode !== 'drive'; i++) a.sim(10); o.mode = a.player.mode; a.sim(60); const it = document.getElementById('b-item'); o.offer = it.firstChild.textContent; a.deeds.second(); a.sim(600); o.fuel = a.game.s.fuel; return o; });
  console.log(JSON.stringify(f)); assert.equal(f.mode, 'drive'); assert.equal(f.offer, 'Fill up'); assert.ok(f.fuel > 14, 'no petrol came');
  assert.deepEqual(bad, []); await b.close(); console.log('south ok');
})().catch(e => { console.error(e); process.exit(1); });
