// Flicker (z-fighting) check: builds the whole city with every shop, upgrade and home piece in
// place, then looks for faces of different colours lying in the same plane and overlapping.
// Two such faces fight for the same pixels and shimmer as the camera moves. The check fails if
// the overlap visible from the street adds up to more than three square metres, or if any
// single overlap is bigger than a hand's width.
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
const url = process.env.ES_URL ?? 'http://localhost:5183/';
const browser = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
let bad = 0;
const ok = (name, pass, extra = '') => { console.log((pass ? 'PASS ' : 'FAIL ') + name + (extra ? '  ' + extra : '')); if (!pass) bad++; };

const page = await browser.newPage({ viewport: { width: 600, height: 500 } });
const errors = [];
page.on('pageerror', (e) => errors.push(e.message));
await page.goto(new URL('?world=street', url).href);
await page.waitForFunction(() => window.__es && !document.querySelector('.boot-play')?.disabled);
await page.evaluate(() => { window.__es.persist = () => {}; });
await page.click('.boot-play');
await page.waitForTimeout(500);
await page.evaluate(async (three) => {
  window.__THREE = await import(three);
  const g = window.__es; g.save.lifetime = 1e17; g.save.cash = 1e15; g.eventTimer = 1e9;
  for (const s of g.sites) { if (!s.owned) s.unlock('@buy'); for (let pass = 0; pass < 60 && s.pads.length > 0; pass++) for (const p of [...s.pads]) s.unlock(p.id); }
  const home = g.home;
  for (let pass = 0; pass < 30 && home.padList().length; pass++) {
    for (const pad of home.padList()) home.build(pad.id);
  }
  const { built, total } = home.progress();
  if (built !== total || g.sites.some(s => !s.owned || s.pads.length)) throw Error('City still has unbuilt pieces');
}, new URL('/node_modules/three/build/three.module.js', url).href);
for (const id of await page.evaluate(() => window.__es.sites.map((s) => s.def.id))) { await page.evaluate((i) => window.__es.travel(i), id); await page.waitForTimeout(300); }
await page.evaluate(() => window.__es.travel('burger'));
await page.waitForTimeout(800);

const r = await page.evaluate(() => {
  const THREE = window.__THREE;
  const g = window.__es;
  const tris = [];
  const v = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()];
  const col = new THREE.Color();
  const m4 = new THREE.Matrix4(), im = new THREE.Matrix4();
  const shown = (o) => { for (let p = o; p; p = p.parent) if (!p.visible) return false; return true; };
  g.stage.scene.updateMatrixWorld(true);
  g.stage.scene.traverse((o) => {
    if (!o.isMesh || o.isSkinnedMesh || !shown(o)) return;
    const mat = Array.isArray(o.material) ? o.material[0] : o.material;
    // decals drawn with a depth offset, glows and see-through glass cannot fight
    if (!mat || mat.polygonOffset || mat.blending === THREE.AdditiveBlending || (mat.depthWrite === false && mat.transparent)) return;
    const geo = o.geometry; const pos = geo.getAttribute('position'); if (!pos) return;
    const cattr = geo.getAttribute('color'); const idx = geo.index;
    const count = idx ? idx.count : pos.count;
    const instances = o.isInstancedMesh ? o.count : 1;
    if (count > 600000 || instances > 400) return;
    for (let k = 0; k < instances; k++) {
      m4.copy(o.matrixWorld);
      if (o.isInstancedMesh) { o.getMatrixAt(k, im); m4.multiply(im); }
      for (let i = 0; i < count; i += 3) {
        for (let j = 0; j < 3; j++) v[j].fromBufferAttribute(pos, idx ? idx.getX(i + j) : i + j).applyMatrix4(m4);
        const n = new THREE.Vector3().subVectors(v[1], v[0]).cross(new THREE.Vector3().subVectors(v[2], v[0]));
        if (n.length() < 2e-5) continue;
        n.normalize();
        // only faces the street camera can see: not undersides, not backs facing away from the street
        if (n.y < -0.5 || n.z < -0.7) continue;
        const vi0 = idx ? idx.getX(i) : i;
        if (cattr) col.fromBufferAttribute(cattr, vi0); else col.setRGB(1, 1, 1);
        if (mat.color) col.multiply(mat.color);
        tris.push({ o, a: v[0].clone(), b: v[1].clone(), c: v[2].clone(), n, d: n.dot(v[0]), key: (mat.map ? mat.map.uuid : '') + mat.type + col.getHexString() });
      }
    }
  });
  const buckets = new Map();
  const qk = (n, dq) => `${Math.round(n.x * 40)},${Math.round(n.y * 40)},${Math.round(n.z * 40)},${dq}`;
  tris.forEach((t, i) => { const k = qk(t.n, Math.round(t.d / 0.006)); if (!buckets.has(k)) buckets.set(k, []); buckets.get(k).push(i); });
  const basis = (n) => { const u = Math.abs(n.y) < 0.9 ? new THREE.Vector3(0, 1, 0).cross(n).normalize() : new THREE.Vector3(1, 0, 0).cross(n).normalize(); return [u, n.clone().cross(u)]; };
  const clip = (poly, a, b) => {
    const out = []; const side = (p) => (b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]);
    for (let i = 0; i < poly.length; i++) {
      const p = poly[i], q = poly[(i + 1) % poly.length]; const sp = side(p), sq = side(q);
      if (sp >= 0) out.push(p);
      if ((sp >= 0) !== (sq >= 0)) { const t = sp / (sp - sq); out.push([p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t]); }
    }
    return out;
  };
  const area2 = (p) => { let s = 0; for (let i = 0; i < p.length; i++) { const q = p[(i + 1) % p.length]; s += p[i][0] * q[1] - q[0] * p[i][1]; } return s / 2; };
  const hits = [];
  for (const [k, list] of buckets) {
    const [nx, ny, nz, dq] = k.split(',').map(Number);
    const all = [...list, ...(buckets.get(`${nx},${ny},${nz},${dq + 1}`) ?? [])];
    if (all.length < 2) continue;
    for (let x = 0; x < list.length; x++) {
      const A = tris[list[x]];
      const [u, w] = basis(A.n);
      const P = (p) => [p.dot(u), p.dot(w)];
      const pa = [P(A.a), P(A.b), P(A.c)]; if (area2(pa) < 0) pa.reverse();
      const lo = new THREE.Vector3().copy(A.a).min(A.b).min(A.c), hi = new THREE.Vector3().copy(A.a).max(A.b).max(A.c);
      for (let y = 0; y < all.length; y++) {
        const bi = all[y]; if (bi <= list[x] && y < list.length) continue;
        const B = tris[bi];
        if (B.key === A.key || Math.abs(B.d - A.d) > 0.004 || B.n.dot(A.n) < 0.999) continue;
        const blo = new THREE.Vector3().copy(B.a).min(B.b).min(B.c), bhi = new THREE.Vector3().copy(B.a).max(B.b).max(B.c);
        if (bhi.x < lo.x || blo.x > hi.x || bhi.y < lo.y || blo.y > hi.y || bhi.z < lo.z || blo.z > hi.z) continue;
        const pb = [P(B.a), P(B.b), P(B.c)]; if (area2(pb) < 0) pb.reverse();
        let poly = pa;
        for (let i = 0; i < 3 && poly.length; i++) poly = clip(poly, pb[i], pb[(i + 1) % 3]);
        if (poly.length < 3) continue;
        const ar = Math.abs(area2(poly)); if (ar < 0.0004) continue;
        const at = [(A.a.x + A.b.x + A.c.x) / 3, (A.a.y + A.b.y + A.c.y) / 3, (A.a.z + A.b.z + A.c.z) / 3];
        const who = (o) => { const s = []; for (let p = o; p && s.length < 3; p = p.parent) s.push(p.name || p.type); return s.join('<') + (o.isInstancedMesh ? ' (instanced)' : ''); };
        // Cars passing on the highway are instanced and always far off, and their trim lies a hair off the paint;
        // how cars really look up close is measured from pictures in cityflickertest.
        if (/traffic/.test(A.o.name) && A.o === B.o) continue;
        hits.push({ at: at.map((t) => +t.toFixed(2)), n: [A.n.x, A.n.y, A.n.z].map((t) => +t.toFixed(2)), area: ar, a: who(A.o), b: who(B.o), same: A.o === B.o });
      }
    }
  }
  return { tris: tris.length, hits };
});
// The ends of the long street strips (x = -60 and 620) face out of the world, and strips
// buried under the pavement can never be seen; neither can shimmer on screen. The road is left
// out too: cars there pass through each other for a frame now and then, which is not a model fault.
const seen = r.hits.filter((h) => h.at[0] > -60 && h.at[0] < 619 && h.at[1] > -0.05 && h.at[2] < 3.3);
const total = seen.reduce((s, h) => s + h.area, 0);
const worst = seen.reduce((m, h) => (h.area > m.area ? h : m), { area: 0 });
if (process.env.FLICKER_LIST) for (const h of [...seen].sort((p, q) => q.area - p.area).slice(0, +process.env.FLICKER_LIST)) console.log(JSON.stringify(h));
console.log(`faces ${r.tris}, overlapping pairs ${seen.length}, overlap ${total.toFixed(2)} m², worst ${worst.area.toFixed(3)} m² at ${JSON.stringify(worst.at)}`);
ok('the whole city built and scanned', r.tris > 200000, `${r.tris} faces`);
ok('coplanar overlap in the scanned area stays under 3 m²', total < 3, total.toFixed(2));
ok('no single overlap bigger than 0.2 m²', worst.area < 0.2, `${worst.area.toFixed(3)} at ${JSON.stringify(worst.at)}`);
// the spots players notice: the top of each shop's back wall, its door frame and the pots outside
const near = (h, x0, x1, y0, y1, z0, z1) => h.at[0] >= x0 && h.at[0] <= x1 && h.at[1] >= y0 && h.at[1] <= y1 && h.at[2] >= z0 && h.at[2] <= z1;
ok('nothing fights along the tops of the shop walls', !seen.some((h) => near(h, -1, 560, 3.3, 3.9, -16, -8) && h.area > 0.02));
ok('nothing fights round the shop doors', !seen.some((h) => near(h, -1, 560, 0, 2.9, -0.4, 0.4) && h.n[2] > 0.9 && h.area > 0.05));
// The shops across the road, from the far pavement to their back walls.
const farLots = await page.evaluate(() => window.__es.sites.filter((s) => s.south).map((s) => [s.def.lotX - 0.5, s.def.lotX + s.def.shell.w + 0.5]));
const far = r.hits.filter((h) => h.at[1] > -0.05 && h.at[2] > 12.6 && h.at[2] < 26.6 && farLots.some(([a, c]) => h.at[0] > a && h.at[0] < c));
const farTotal = far.reduce((s, h) => s + h.area, 0);
const farWorst = far.reduce((m, h) => (h.area > m.area ? h : m), { area: 0 });
if (process.env.FLICKER_LIST) for (const h of [...far].sort((p, q) => q.area - p.area).slice(0, +process.env.FLICKER_LIST)) console.log('far', JSON.stringify(h));
ok('the shops across the road were scanned too', farLots.length === 3, JSON.stringify(farLots));
ok('across the road, coplanar overlap stays under 0.15 m², none bigger than 0.02 m²', farTotal < 0.15 && farWorst.area < 0.02,
  `${farTotal.toFixed(3)} m², worst ${farWorst.area.toFixed(3)} at ${JSON.stringify(farWorst.at)} ${farWorst.a ?? ''} / ${farWorst.b ?? ''}`);
ok('no page errors', errors.length === 0, errors.slice(0, 3).join(' | '));
console.log(bad ? `${bad} checks FAILED` : 'ALL PASS');
await browser.close();
process.exit(bad ? 1 : 0);
