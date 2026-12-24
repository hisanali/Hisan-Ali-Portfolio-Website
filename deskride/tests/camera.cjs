// Is the lens ever inside the truck or the scenery, or behind something tall? Every view, from places hemmed in by big things and while driving into them.
// node deskride/tests/camera.cjs   env: URL
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), p = await b.newPage({ viewport: { width: 320, height: 180 } }); let bad = 0; p.on('pageerror', e => { console.log('PAGE ERROR', e.message); bad++; });
  await p.goto((process.env.URL || 'http://localhost:8917/deskride/') + '?dev'); await p.waitForFunction(() => document.body.dataset.ready, { timeout: 60000 }); await p.evaluate(async () => { DR.pause(true); await DR.ready; });
  const r = await p.evaluate(() => {
    const spots = [[-36, -26, 1.57], [36, -26, 1.57], [0, -36, 0], [-14, -40, 0], [-46, -20, 1.9], [58, -14, 1.57], [70, -20, 1], [-56, -20, 1.57], [-62, -40, 3], [0, -20, 1.57], [80, 20, 0], [60, 12, 0], [-21, 14, 0]], out = {}; let truck = 99, world = 99, blocked = 0, n = 0, slow = 0, jump = 0, cuts = 0; const at = {};
    DR.input.update = () => Object.assign(DR.input, { throttle: 0.6, steer: 0, brake: 0, high: false });
    for (const s of spots) for (let mode = 0; mode < 3; mode++) for (const o of mode === 2 ? [0, 1.25, 2.5, 3.75, 5] : [0, 1.6, 3.1, 4.7]) {
      DR.phys.place(...s); const c = DR.c; c.mode = mode; c.ox = mode === 2 ? 0 : o; c.oy = 0; c.zoom = 1; c.sw = c.up = 0; if (mode === 2) { c.orbit = o; c.orbitP = 0.15; } c.head = DR.phys.yaw(); c.snap = true; DR.step(1); let q = null;
      for (let i = 0; i < 60; i++) { const t = performance.now(); DR.step(1); slow = Math.max(slow, performance.now() - t); const l = DR.c.pos, g = DR.lensGap(); if (q) { const j = Math.hypot(l.x - q[0], l.y - q[1], l.z - q[2]); if (j > 6) cuts++; if (j > jump) { jump = j; at.jump = [...s, mode, o, i, ...DR.phys.ch.p.map(Math.round)]; } } q = [l.x, l.y, l.z]; n++; if (g.truck < truck) { truck = g.truck; at.truck = [...s, mode, o, i]; } if (g.world < world) { world = g.world; at.world = [...s, mode, o, i]; } if (g.blocked) { blocked++; at.blocked = [...s, mode, o, i]; } }
    }
    return { frames: n, truck: +truck.toFixed(2), world: +world.toFixed(2), blockedPct: +(100 * blocked / n).toFixed(1), jump: +jump.toFixed(1), cuts, slowestMs: Math.round(slow), at };
  });
  const ok = (n, v) => { console.log(v ? 'pass ' : 'FAIL ', n); if (!v) bad++; }; console.log(JSON.stringify(r)); ok('lens never inside the truck', r.truck > 1.2); ok('lens never inside the scenery', r.world > 0.3); ok('truck in sight', r.blockedPct < 3); await b.close(); process.exit(bad ? 1 : 0);
})().catch(e => { console.error(e.message); process.exit(1); });
