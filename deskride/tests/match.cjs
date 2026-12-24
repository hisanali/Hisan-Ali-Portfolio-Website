// Is everything in the room as solid as it looks, and does it look as solid as it is? Compares the drawn triangles with the physics shapes wherever a truck can reach.
// node deskride/tests/match.cjs [2 the room | 3 shelf, washing, balcony]   env: URL
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), p = await b.newPage({ viewport: { width: 160, height: 90 } }); p.on('pageerror', e => { console.log('PAGE ERROR', e.message); process.exitCode = 1; });
  await p.goto((process.env.URL || 'http://localhost:8917/deskride/') + '?dev'); await p.waitForFunction(() => document.body.dataset.yard, null, { timeout: 100000 });
  const r = await p.evaluate(STAGE => {
    DR.pause(true); const F = -74, TOP = F + (STAGE === 3 ? 16 : 13), HERE = STAGE === 3 ? DR.yard.root : DR.room.root, L = DR.room.layout, M = L.ROOM, solid = L.placed.filter(p => !p.free), out = { drawn: {}, shape: {}, points: 0, samples: 0 };
    const dist = (p, x, y, z) => { const a = x - p.x, b = y - p.y, c = z - p.z, m = p.m; return p.sdf(p.s, m[0] * a + m[3] * b + m[6] * c, m[1] * a + m[4] * b + m[7] * c, m[2] * a + m[5] * b + m[8] * c); };
    // the solids a truck can stand beside or on: near the floor, or a way down with nothing under it
    const reach = (x, y, z) => y > F + 0.4 && y < TOP;
    const grid = new Map(), key = (x, y, z) => ((Math.floor(x) + 400) * 1000 + Math.floor(z) + 400) * 200 + Math.floor(y - F) + 5, skip = /^(floor|boards|wall|sky|skirting|door|picture|frame|trim|glow|dust|marble|crumpled|toy|tiles|render|leaves|petals|dry|grit|sock|pebble|cover|pages|zinc)/;
    const V = DR.cam.position.constructor, A = new V(), B = new V(), C = new V(), names = new Set();
    for (const root of [DR.room.root, DR.yard.root]) { root.updateMatrixWorld(true); root.traverse(o => {
      if (!o.isMesh || o.isInstancedMesh && o.material.name !== 'shelf books') return; const many = o.isInstancedMesh ? o.count : 1, T = o.matrixWorld.clone(), g = o.geometry, q = g.attributes.position, ix = g.index, n = ix ? ix.count : q.count, name = o.material.name || o.name || 'unnamed'; const box = many > 1 ? { min: { y: F } } : (g.computeBoundingBox(), g.boundingBox.clone().applyMatrix4(o.matrixWorld)); if (box.min.y > 2) return; names.add(name);
      for (let m = 0; m < many; m++) { if (many > 1) { o.getMatrixAt(m, T); T.premultiply(o.matrixWorld); } for (let i = 0; i < n; i += 3) {
        [A, B, C].forEach((v, k) => v.fromBufferAttribute(q, ix ? ix.getX(i + k) : i + k).applyMatrix4(T)); if (Math.min(A.y, B.y, C.y) > 2 || Math.max(A.y, B.y, C.y) < F + 0.2) continue;
        const e = Math.max(A.distanceTo(B), A.distanceTo(C), B.distanceTo(C)), k = Math.max(1, Math.ceil(e / 0.6)); if (k > 700) continue;
        for (let u = 0; u <= k; u++) for (let v = 0; v <= k - u; v++) { const s = u / k, t = v / k, w = 1 - s - t, x = A.x * w + B.x * s + C.x * t, y = A.y * w + B.y * s + C.y * t, z = A.z * w + B.z * s + C.z * t; if (y > 2 || y < F) continue; const h = key(x, y, z); let c = grid.get(h); if (!c) grid.set(h, c = []); if (c.length > 240) continue; c.push(x, y, z); if (root === HERE && reach(x, y, z) && !skip.test(name) && (u + v) % 2 === 0) { out.points++; const Y = z < -60 ? DR.yard.layout.YARD : M; let d = Math.min(x - Y.x0, Y.x1 - x, z - Y.z0, Y.z1 - z); if (z < -56.8 && z > -71 && (x < 180 || x > 223)) d = 0; for (const p of solid) if (Math.hypot(x - p.x, y - p.y, z - p.z) < p.reach + 1.5) d = Math.min(d, dist(p, x, y, z)); if (d > 0.6) { const m = out.drawn[name] || (out.drawn[name] = { n: 0, far: 0 }); m.n++; if (d > m.far) { m.far = +d.toFixed(2); m.at = [x, y, z].map(v => +v.toFixed(1)); } } } }
      } }
    }); }
    // and the other way: a point on every solid must have something drawn beside it
    let seed = 7; const R = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    for (const p of solid) { if (p.high || p.late !== STAGE) continue; for (let i = 0; i < 260; i++) { let x = p.x + (R() * 2 - 1) * p.reach, y = p.y + (R() * 2 - 1) * p.reach, z = p.z + (R() * 2 - 1) * p.reach, d = 0; if (p.kind === 'bar' || p.kind === 'rope') { const t = R(); x = p.x + p.s.dx * t + R() - 0.5; y = p.y + p.s.dy * t + R() - 0.5; z = p.z + p.s.dz * t + R() - 0.5; } for (let k = 0; k < 14; k++) { d = dist(p, x, y, z); if (Math.abs(d) < 0.02) break; const e = 0.01, gx = dist(p, x + e, y, z) - d, gy = dist(p, x, y + e, z) - d, gz = dist(p, x, y, z + e) - d, l = Math.hypot(gx, gy, gz) || 1; x -= gx / l * d; y -= gy / l * d; z -= gz / l * d; }
      if (Math.abs(d) > 0.05 || y < F + 0.5 || y > 1.5 || y > TOP && !/board|plank|stool|books|drawer|bridge|ramp/.test(p.name) || Math.abs(x) > 390) continue; let inside = false; for (const o of solid) if (o !== p && Math.hypot(x - o.x, y - o.y, z - o.z) < o.reach && dist(o, x, y, z) < 0.1) { inside = true; break; } if (inside) continue; out.samples++; let near = 9; for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) for (let k = -1; k < 2; k++) { const c = grid.get(key(x + i, y + j, z + k)); if (c) for (let q = 0; q < c.length; q += 3) near = Math.min(near, Math.hypot(c[q] - x, c[q + 1] - y, c[q + 2] - z)); }
      if (near > 0.9) { const m = out.shape[p.name] || (out.shape[p.name] = { n: 0, far: 0 }); m.n++; if (near > m.far) { m.far = +near.toFixed(2); m.at = [x, y, z].map(v => +v.toFixed(1)); } } } }
    out.names = [...names]; return out;
  }, +(process.argv[2] || 2));
  const check = (name, bad, info) => { console.log((bad ? 'FAIL  ' : 'pass  ') + name + '  ' + JSON.stringify(info)); if (bad) process.exitCode = 1; };
  if (process.env.NAMES) console.log(r.names.join(', ')); check('everything drawn within reach is solid', r.points < 1e4 || Object.keys(r.drawn).length, { points: r.points, ...r.drawn }); check('everything solid is drawn', r.samples < 1e3 || Object.keys(r.shape).length, { samples: r.samples, ...r.shape }); await b.close();
})().catch(e => { console.error(e.message); process.exit(1); });
