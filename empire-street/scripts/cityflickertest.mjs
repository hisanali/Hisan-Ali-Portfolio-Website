// Looks through every model in the city for two surfaces of different colours lying in one plane, which is
// what makes a window or a wall flicker as the camera moves.
//   node scripts/cityflickertest.mjs [day|night]     (against `npm run dev`; ES_URL to choose another address)
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
const base = process.env.ES_URL ?? 'http://localhost:5183/', time = process.argv[2] ?? 'night', ALL = 8, ONE = 1.5;
const browser = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const page = await browser.newPage({ viewport: { width: 844, height: 390 }, hasTouch: true, isMobile: true }), errors = [];
page.on('pageerror', e => errors.push(e.message));
await page.goto(new URL(`?world=valley&fresh&quickdoors&weather=sunny&view=behind&own=all&${time}`, base).href);
await page.waitForFunction(() => window.__valley?.frames.count > 1, null, { timeout: 90000 });
const found = await page.evaluate(() => {
  const NEAR = 0.0025, v = window.__valley, scene = v.stage.scene; v.stop(); v.draw(1 / 60, 16); scene.updateMatrixWorld(true);
  const first = o => Array.isArray(o.material) ? o.material[0] : o.material, groups = new Map(), known = new Set();
  // The meshes of one model are compared with each other. An instanced model is looked at once.
  scene.traverse(o => {
    const m = o.isMesh && first(o), pos = o.geometry?.attributes?.position; if (!m || !pos || o.isSkinnedMesh || m.isShaderMaterial || m.polygonOffset || m.colorWrite === false) return;
    const e = o.matrixWorld.elements; if (Math.hypot(e[4], e[5], e[6]) < 0.05) return; // rolled up out of sight
    const path = []; for (let q = o; q && q !== scene && path.length < 4; q = q.parent) path.push(q.name || q.type); if (path.join().includes('ground')) return;
    if (o.isInstancedMesh) { if (known.has(o.geometry.uuid)) return; known.add(o.geometry.uuid); }
    const key = o.isInstancedMesh || o.parent.name === 'traffic' ? o.uuid : o.parent.uuid; /* every vehicle on the road by itself */ if (!groups.has(key)) groups.set(key, { name: path.join('<'), list: [] }); groups.get(key).list.push(o);
  });
  /** The area two triangles share, both wound the same way. */
  const shared = (P, Q) => {
    let poly = P;
    for (let i = 0; i < 3 && poly.length; i++) {
      const a = Q[i], b = Q[(i + 1) % 3], next = [], side = p => (b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]);
      poly.forEach((c, j) => { const d = poly[(j + 1) % poly.length], s = side(c), e = side(d); if (s >= 0) next.push(c); if (s * e < 0) { const t = s / (s - e); next.push([c[0] + (d[0] - c[0]) * t, c[1] + (d[1] - c[1]) * t]); } });
      poly = next;
    }
    return poly.reduce((s, c, j) => { const d = poly[(j + 1) % poly.length]; return s + c[0] * d[1] - c[1] * d[0]; }, 0) / 2;
  };
  const bad = [];
  for (const g of groups.values()) {
    const bins = new Map();
    for (const o of g.list) {
      const m = first(o), pos = o.geometry.attributes.position, ix = o.geometry.index, col = m.vertexColors && o.geometry.attributes.color, e = o.isInstancedMesh ? [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1] : o.matrixWorld.elements;
      const at = i => { const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i); return [e[0] * x + e[4] * y + e[8] * z + e[12], e[1] * x + e[5] * y + e[9] * z + e[13], e[2] * x + e[6] * y + e[10] * z + e[14]]; };
      for (let i = 0, count = ix ? ix.count : pos.count; i < count; i += 3) {
        const q = [0, 1, 2].map(k => ix ? ix.getX(i + k) : i + k), [A, B, C] = q.map(at), u = B.map((x, k) => x - A[k]), w = C.map((x, k) => x - A[k]);
        const n = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]], l = Math.hypot(...n); if (l < 0.0024) continue; n.forEach((x, k) => { n[k] = x / l; }); if (n[1] < -0.7) continue;
        const h = Math.hypot(n[0], n[2]), s = n[1] > 0.7 ? [1, 0, 0] : [n[2] / h, 0, -n[0] / h], t = [n[1] * s[2] - n[2] * s[1], n[2] * s[0] - n[0] * s[2], n[0] * s[1] - n[1] * s[0]], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
        const P = [A, B, C].map(p => [dot(p, s), dot(p, t)]), d = dot(n, A), xs = P.map(p => p[0]), ys = P.map(p => p[1]), rgb = col ? [col.getX(q[0]), col.getY(q[0]), col.getZ(q[0])] : m.color?.toArray() ?? [1, 1, 1];
        const key = n.map(x => Math.round(x * 50)).join() + ',' + Math.floor(d / 0.02), face = { P, d, n, rgb, m, clear: m.transparent, at: A, x0: Math.min(...xs), x1: Math.max(...xs), y0: Math.min(...ys), y1: Math.max(...ys) };
        if (bins.has(key)) bins.get(key).push(face); else bins.set(key, [face]);
      }
    }
    let area = 0, worst = { s: 0 };
    for (const L of bins.values()) {
      L.sort((a, b) => a.x0 - b.x0); let work = 0;
      for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length && L[j].x0 < L[i].x1 && work++ < 400000; j++) {
        const a = L[i], b = L[j]; if (b.y0 >= a.y1 || b.y1 <= a.y0 || Math.abs(a.d - b.d) > NEAR || (a.clear && b.clear) || a.n[0] * b.n[0] + a.n[1] * b.n[1] + a.n[2] * b.n[2] < 0.9995) continue;
        if (a.m === b.m && a.rgb.reduce((s, x, k) => s + Math.abs(x - b.rgb[k]), 0) < 0.05) continue;
        const s = shared(a.P, b.P); if (s < 0.002) continue; area += s; if (s > worst.s) worst = { s, at: a.at.map(x => +x.toFixed(1)) };
      }
    }
    if (area > 0.01) bad.push({ name: g.name, area: +area.toFixed(2), at: worst.at });
  }
  return { models: groups.size, bad: bad.sort((a, b) => b.area - a.area) };
});
let failed = 0; const check = (ok, name, info = '') => { console.log(ok ? 'PASS' : 'FAIL', name, info); if (!ok) failed++; };
const all = found.bad.reduce((s, b) => s + b.area, 0);
for (const b of found.bad.slice(0, 8)) console.log('    ', b.area, 'm²', b.name, 'at', b.at?.join(', '));
check(found.models > 500, `the whole city was looked at (${time})`, `${found.models} models`);
check(all < ALL, `surfaces sharing a plane stay under ${ALL} m² in all`, `${all.toFixed(2)} m² in ${found.bad.length} models`);
check(!found.bad.some(b => b.area > ONE), `and under ${ONE} m² in any one model`);
check(!errors.length, 'no page errors', errors.slice(0, 2).join(' | '));
await browser.close(); console.log(failed ? `${failed} checks FAILED` : 'CITY FLICKER TEST PASSED'); process.exit(failed ? 1 : 0);
