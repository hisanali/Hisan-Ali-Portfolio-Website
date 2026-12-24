// Is the lens ever inside the truck or the scenery, or behind something tall? Every view, from places hemmed in by big things and while driving into them.
// node deskride/tests/camera.cjs [0 desk | 1, 2 room]   env: URL
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), p = await b.newPage({ viewport: { width: 320, height: 180 } }); let bad = 0; p.on('pageerror', e => { console.log('PAGE ERROR', e.message); bad++; });
  await p.goto((process.env.URL || 'http://localhost:8917/deskride/') + '?dev'); await p.waitForFunction(() => document.body.dataset.ready, { timeout: 60000 }); await p.evaluate(async () => { DR.pause(true); await DR.ready; });
  const r = await p.evaluate(PART => {
    const part = +PART, spots = part ? [[120, 32, 0, 1, 12], [205, 32, -1.57, 1, -30], [205, 95, -1.57, 1, -40], [141, 106, 3.1, 1, -50], [-41, 90, -1.57, 1, -10], [40, -28, 0, 1, -60], [0, -25, 1.57, 1, -60], [55, -30, 0, 1, -60], [30, 85, -1.57, 1, -60], [12, 106, 0, 1, -60], [205, 50, 2, 1, -60], [70, 200, 1.57, 1, -60], [-130, 200, 3.1, 1, -60], [100, 30, 3.1, 1, -60]].filter((_, i) => i % 2 === part - 1) : [[-36, -26, 1.57], [36, -26, 1.57], [0, -36, 0], [-14, -40, 0], [-46, -20, 1.9], [58, -14, 1.57], [70, -20, 1], [-56, -20, 1.57], [-62, -40, 3], [0, -20, 1.57], [80, 20, 0], [60, 12, 0], [-21, 14, 0]], by = {}; let truck = 99, world = 99, blocked = 0, n = 0, slow = 0, jump = 0, cuts = 0; const at = {};
    DR.input.update = () => Object.assign(DR.input, { throttle: 0.6, steer: 0, brake: 0, high: false });
    for (const s of spots) for (let mode = 0; mode < 3; mode++) for (const o of mode === 2 ? [0, 1.25, 2.5, 3.75, 5] : [0, 1.6, 3.1, 4.7]) {
      DR.phys.place(...s); const c = DR.c; c.mode = mode; c.ox = mode === 2 ? 0 : o; c.oy = 0; c.zoom = 1; c.sw = c.up = 0; if (mode === 2) { c.orbit = o; c.orbitP = 0.15; } c.head = DR.phys.yaw(); c.snap = true; DR.step(1); let q = null;
      for (let i = 0; i < 60; i++) { const t = performance.now(); DR.step(1); slow = Math.max(slow, performance.now() - t); const l = DR.c.pos, g = DR.lensGap(); if (q) { const j = Math.hypot(l.x - q[0], l.y - q[1], l.z - q[2]); if (j > 6) { cuts++; const k = s.slice(0, 2).join(); by[k] = (by[k] || 0) + 1; } if (j > jump) { jump = j; at.jump = [...s, mode, o, i, ...DR.phys.ch.p.map(Math.round)]; } } q = [l.x, l.y, l.z]; n++; if (g.truck < truck) { truck = g.truck; at.truck = [...s, mode, o, i]; } if (g.world < world) { world = g.world; at.world = [...s, mode, o, i]; } if (g.blocked) { blocked++; at.blocked = [...s, mode, o, i]; } }
    }
    return { frames: n, truck: +truck.toFixed(2), world: +world.toFixed(2), blockedPct: +(100 * blocked / n).toFixed(1), jump: +jump.toFixed(1), cuts, by, slowestMs: Math.round(slow), at };
  }, process.argv[2] || 0);
  const ok = (n, v) => { console.log(v ? 'pass ' : 'FAIL ', n); if (!v) bad++; }; console.log(JSON.stringify(r)); ok('lens never inside the truck', r.truck > 1.2); ok('lens never inside the scenery', r.world > 0.3); ok('truck in sight', r.blockedPct < 3); await b.close(); process.exit(bad ? 1 : 0);
})().catch(e => { console.error(e.message); process.exit(1); });
