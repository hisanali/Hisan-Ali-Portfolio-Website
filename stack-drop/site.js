// The tower, the hanging floor, the climbing platform and the crane.
import * as THREE from 'three';
import {Build, v} from './geo.js';
import {U, siteMaterial, airOnly} from './light.js';
import {SITE} from './rules.js';

export const FH = SITE.storey; export const Z0 = 1; export const levelY = (n) => Z0 + n * FH; // top of floor n
export const HOVER = 2.7;

const netTexture = (cell, thick, soft) => { const s = 128; const c = document.createElement('canvas'); c.width = c.height = s; const x = c.getContext('2d'); x.fillStyle = `rgba(255,255,255,${soft})`; x.fillRect(0, 0, s, s); x.fillStyle = '#fff'; const k = s / cell; for (let i = 0; i < cell; i += 1) { x.fillRect(i * k, 0, k * thick, s); x.fillRect(0, i * k, s, k * thick); } const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; return t; };
const sheet = (P, T, I) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(T, 2)); g.setIndex(I); g.computeVertexNormals(); return g; };

const corners = (w, d, i = 0.12) => [[-w / 2 + i, -d / 2 + i], [w / 2 - i, -d / 2 + i], [w / 2 - i, d / 2 - i], [-w / 2 + i, d / 2 - i]];
const rails = (b, w, d, y) => corners(w, d).forEach((a, k, P) => { const e = P[(k + 1) % 4]; const L = Math.hypot(e[0] - a[0], e[1] - a[1]); const n = Math.max(1, Math.round(L / 2)); for (const h of [0.6, 1.1]) b.rod('galv', v(a[0], y + h, a[1]), v(e[0], y + h, e[1]), 0.024); b.box('ply', (a[0] + e[0]) / 2, y + 0.09, (a[1] + e[1]) / 2, k % 2 ? 0.03 : L, 0.17, k % 2 ? L : 0.03); for (let i = 0; i < n; i += 1) { const t = i / n; const x = a[0] + (e[0] - a[0]) * t; const z = a[1] + (e[1] - a[1]) * t; b.rod('orange', v(x, y, z), v(x, y + 1.2, z), 0.032); } });
const railNet = (w, d, y) => { const P = []; const T = []; const I = []; corners(w, d).forEach((a, k, C) => { const e = C[(k + 1) % 4]; const L = Math.hypot(e[0] - a[0], e[1] - a[1]); const s = P.length / 3; P.push(a[0], y + 0.05, a[1], e[0], y + 0.05, e[1], e[0], y + 1.08, e[1], a[0], y + 1.08, a[1]); T.push(0, 0, L / 0.8, 0, L / 0.8, 1.28, 0, 1.28); I.push(s, s + 1, s + 2, s, s + 2, s + 3); }); return sheet(P, T, I); };

// One floor as it is lifted: nine columns, beams, slab, starter bars and the steel mat. y = 0 is the level it stands on.
const cassette = (w, d, fresh) => {
  const b = new Build(); b.seed = (w * 7 + d * 3) % 5; const cx = w > 5 ? [-1, 0, 1] : w > 1.6 ? [-1, 1] : [0]; const cz = d > 5 ? [-1, 0, 1] : d > 1.6 ? [-1, 1] : [0]; const X = (i) => i * (w / 2 - 0.35); const Z = (i) => i * (d / 2 - 0.35); const col = Math.min(0.46, w, d);
  b.box('deck', 0, FH - 0.15, 0, w, 0.3, d, 0.02);
  cx.forEach((i) => b.box('conc', X(i), FH - 0.5, 0, 0.36, 0.4, d - 0.06, 0.02)); cz.forEach((i) => b.box('conc', 0, FH - 0.51, Z(i), w - 0.06, 0.4, 0.36, 0.02));
  for (const i of cx) for (const j of cz) { b.box('conc', X(i), (FH - 0.6) / 2 + 0.03, Z(j), col, FH - 0.66, col, 0.025); b.box('galv', X(i), 0.03, Z(j), 0.62, 0.05, 0.62, 0.008); for (const [p, q] of [[-0.24, -0.24], [0.24, -0.24], [0.24, 0.24], [-0.24, 0.24]]) b.rod('steel', v(X(i) + p, 0.03, Z(j) + q), v(X(i) + p, 0.12, Z(j) + q), 0.028, 6); if (fresh) for (const p of [-0.15, 0, 0.15]) for (const q of [-0.15, 0.15]) b.rod('rust', v(X(i) + p, FH, Z(j) + q), v(X(i) + p, FH + 0.62, Z(j) + q), 0.014, 5); }
  if (fresh) { const nx = Math.max(1, Math.floor((w - 0.8) / 0.3)); const nz = Math.max(1, Math.floor((d - 0.8) / 0.3)); for (let i = 0; i <= nx; i += 1) { const x = -w / 2 + 0.4 + i * (w - 0.8) / nx; b.rod('rust', v(x, FH + 0.045, -d / 2 + 0.3), v(x, FH + 0.045, d / 2 - 0.3), 0.012, 4); } for (let i = 0; i <= nz; i += 1) { const z = -d / 2 + 0.4 + i * (d - 0.8) / nz; b.rod('rust', v(-w / 2 + 0.3, FH + 0.066, z), v(w / 2 - 0.3, FH + 0.066, z), 0.012, 4); } rails(b, w, d, FH); }
  return b.done();
};
// The finished flat: deep window bays, balconies on alternate bays, a light line where the set was perfect.
const finished = (w, d, gold, odd) => {
  const b = new Build(); b.seed = (w * 7 + d * 3 + odd * 1.7) % 9; b.box('conc', 0, FH / 2, 0, w - 0.5, FH, d - 0.5);
  for (const ax of [0, 1]) for (const s of [-1, 1]) {
    const L = ax ? d : w; const D = ax ? w : d; const n = Math.max(1, Math.round(L / 3)); const bay = L / n;
    const put = (k, t, o, y, a, h, q, e = 0) => (ax ? b.box(k, s * (D / 2 + o), y, t, q, h, a, e) : b.box(k, t, y, s * (D / 2 + o), a, h, q, e));
    put('render', 0, 0.03, 0.2, L + 0.1, 0.4, 0.3, 0.015); put('render', 0, 0.01, FH - 0.12, L, 0.24, 0.24, 0.01); if (gold) put('gold', 0, 0.19, 0.2, L + 0.36, 0.07, 0.03);
    for (let i = 0; i <= n; i += 1) { const t = i === 0 ? -L / 2 + 0.2 : i === n ? L / 2 - 0.2 : -L / 2 + i * bay; put('render', t, 0.02, FH / 2, 0.42, FH - 0.4, 0.26, 0.015); }
    for (let i = 0; i < n; i += 1) {
      const t = -L / 2 + (i + 0.5) * bay; const g = bay - 0.42; const q = (x, y) => { const o = s * (D / 2 - 0.2); return ax ? v(o, y, x * -s) : v(x * s, y, o); }; const c = t * (ax ? -s : s);
      b.quad('glass', q(c - g / 2, 0.45), q(c + g / 2, 0.45), q(c + g / 2, FH - 0.24), q(c - g / 2, FH - 0.24), [[i * 1.5 + 0.02, odd * 3.4 + 0.5], [i * 1.5 + 1.48, odd * 3.4 + 0.5], [i * 1.5 + 1.48, odd * 3.4 + 3.1], [i * 1.5 + 0.02, odd * 3.4 + 3.1]]);
      put('bronze', t, -0.17, FH / 2 + 0.1, 0.07, FH - 0.7, 0.09); put('bronze', t, -0.17, 0.98, g, 0.06, 0.08);
      if ((i + odd) % 2 === 0 && g > 1.4) { put('render', t, 0.75, 0.1, bay - 0.2, 0.16, 1.4, 0.02); put('galv', t, 1.4, 1.13, bay - 0.24, 0.05, 0.06); for (let k = 0; k <= 10; k += 1) put('bronze', t - (bay - 0.3) / 2 + k * (bay - 0.3) / 10, 1.4, 0.64, 0.025, 0.95, 0.025); }
    }
  }
  return b.done();
};

const STOREYS = 3; const IN = 0.45; const OUT = 1.55;
// Scaffold and nets round the three open storeys. y = 0 is the top slab; everything else hangs below.
const platform = (w, d) => {
  const b = new Build(); const net = [[], [], []]; const fan = [[], [], []]; const lo = -STOREYS * FH - 0.6; const hi = 1.15;
  for (const ax of [0, 1]) for (const s of [-1, 1]) {
    const H = (ax ? w : d) / 2; const L = (ax ? d : w) / 2 + OUT; const f = (t, o, y) => (ax ? v(s * (H + o), y, t) : v(t, y, s * (H + o))); const n = Math.max(2, Math.round(L)); const near = s > 0; const top = near ? 0.25 : hi; // the two sides toward the camera stay low so the slab edge is clear
    for (let k = 0; k <= n; k += 1) { const t = -L + 2 * L * k / n; for (const o of [IN, OUT]) b.rod('galv', f(t, o, lo), f(t, o, o === IN ? Math.min(top, -0.1) : top), 0.03, 5); for (let y = lo; y < -0.3; y += 1.7) b.rod('galv', f(t, IN, y), f(t, OUT, y), 0.024, 4); }
    for (let y = lo; y < 0; y += 1.7) { for (const o of [IN, OUT]) b.rod('galv', f(-L, o, y), f(L, o, y), 0.024, 4); const c = f(0, (IN + OUT) / 2, y + 0.05); b.box('wood', c.x, c.y, c.z, ax ? 1 : 2 * L, 0.05, ax ? 2 * L : 1); b.rod('galv', f(-L, OUT, Math.min(y + 1, top)), f(L, OUT, Math.min(y + 1, top)), 0.02, 4); }
    if (!near) b.rod('galv', f(-L, OUT, hi), f(L, OUT, hi), 0.024, 4);
    for (let k = 0; k < n; k += 3) b.rod('galv', f(-L + 2 * L * k / n, OUT, lo), f(-L + 2 * L * Math.min(n, k + 3) / n, OUT, lo + 7), 0.022, 4);
    const [P, T, I] = net; const K = 5; const rows = 4; const y1 = near ? -0.5 : 0.1;
    for (let k = 0; k < n; k += 1) { const s0 = P.length / 3; for (let q = 0; q <= rows; q += 1) for (let j = 0; j <= K; j += 1) { const a = j / K; const r = q / rows; const t = -L + 2 * L * (k + a) / n; const p = f(t, OUT + 0.06 + 0.13 * Math.sin(Math.PI * a) * (0.5 + 0.5 * Math.sin(3 + r * 5 + k * 1.7)), lo + (y1 - lo) * r); P.push(p.x, p.y, p.z); T.push(t / 0.9, p.y / 0.9); } for (let q = 0; q < rows; q += 1) for (let j = 0; j < K; j += 1) { const o = s0 + q * (K + 1) + j; I.push(o, o + 1, o + K + 2, o, o + K + 2, o + K + 1); } }
    for (let k = 0; k <= n; k += 1) { const t = -L + 2 * L * k / n; b.rod('galv', f(t, OUT, lo), f(t, OUT + 3, lo + 1.4), 0.035, 5); b.rod('cable', f(t, OUT, lo + 3.4), f(t, OUT + 3, lo + 1.4), 0.012, 3); } b.rod('galv', f(-L, OUT + 3, lo + 1.4), f(L, OUT + 3, lo + 1.4), 0.03, 4);
    { const [A, B, C] = fan; const N = n * 3; const s0 = A.length / 3; for (let q = 0; q <= 4; q += 1) for (let k = 0; k <= N; k += 1) { const t = -L + 2 * L * k / N; const p = f(t, OUT + 3 * q / 4, lo + 1.4 * q / 4 - 0.34 * Math.sin(Math.PI * q / 4) * (0.7 + 0.3 * Math.sin(k))); A.push(p.x, p.y, p.z); B.push(t / 1.2, q * 0.65); } for (let q = 0; q < 4; q += 1) for (let k = 0; k < N; k += 1) { const o = s0 + q * (N + 1) + k; C.push(o, o + 1, o + N + 2, o, o + N + 2, o + N + 1); } }
  }
  return {solid: b.done(), net: sheet(...net), fan: sheet(...fan)};
};

export const makeSite = (scene) => {
  const mat = siteMaterial(); const inst = siteMaterial({side: THREE.DoubleSide});
  const netMat = (color, tex, key, sway) => airOnly(new THREE.MeshStandardMaterial({color, alphaMap: tex, transparent: true, side: THREE.DoubleSide, depthWrite: false, roughness: 0.8, forceSinglePass: true}), key, sway ? (sh) => { sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nuniform float uTime;').replace('#include <begin_vertex>', '#include <begin_vertex>\n{ float a = sin(uTime * 1.7 + position.x * 0.8 + position.y * 0.5) * sin(uTime * 0.9 + position.z * 0.7); transformed += normal * a * 0.09; }'); } : undefined);
  const alpha = (t) => { t.colorSpace = THREE.NoColorSpace; return t; };
  // Alpha pictures use brightness, so clear parts are drawn dark.
  const netT = (cell, thick, soft) => { const t = netTexture(cell, thick, 0); const c = t.image; const x = c.getContext('2d'); x.globalCompositeOperation = 'destination-over'; const k = Math.round(soft * 255); x.fillStyle = `rgb(${k},${k},${k})`; x.fillRect(0, 0, 128, 128); t.needsUpdate = true; return alpha(t); };
  const green = netMat(0x1c6b52, netT(10, 0.3, 0.42), 'net', true); const orange = netMat(0xe8551c, netT(8, 0.34, 0.06), 'railnet'); const blue = netMat(0x2c5b8e, netT(8, 0.26, 0.12), 'fan', true);
  const add = (g, m = mat, cast = true) => { const o = new THREE.Mesh(g, m); o.castShadow = cast; o.receiveShadow = true; return o; };
  const cache = new Map(); const keep = (k, f) => { const v = cache.get(k) ?? f(); cache.delete(k); cache.set(k, v); return v; }; const r2 = (x) => x.toFixed(2);
  const prune = () => { for (const p of 'fbpl') { const ks = [...cache.keys()].filter((k) => k[0] === p); ks.slice(0, Math.max(0, ks.length - 14)).forEach((k) => { const g = cache.get(k); (g.isBufferGeometry ? [g] : Object.values(g)).forEach((x) => x.dispose()); cache.delete(k); }); } };
  const geo = { fresh: (w, d) => keep(`f${r2(w)},${r2(d)}`, () => ({solid: cassette(w, d, true), net: railNet(w, d, FH)})), bare: (w, d) => keep(`b${r2(w)},${r2(d)}`, () => cassette(w, d, false)), line: (w, d) => keep(`l${r2(w)},${r2(d)}`, () => { const b = new Build(); for (const e of [-1, 1]) { b.box('gold', 0, FH - 0.15, e * (d / 2 + 0.02), w + 0.08, 0.09, 0.04); b.box('gold', e * (w / 2 + 0.02), FH - 0.15, 0, 0.04, 0.09, d + 0.08); } return b.done(); }), piece: (w, d) => cassette(w, d, false), done: (w, d, g, o) => keep(`d${r2(w)},${r2(d)},${g},${o}`, () => finished(w, d, g, o)) };

  { const b = new Build(); b.box('conc', 0, 0.5, 0, 20, 1, 20, 0.06); const base = add(b.done()); scene.add(base); }
  const tower = new THREE.Group(); scene.add(tower); let floors = [];
  const load = new THREE.Group(); scene.add(load); let loadSolid = null; let loadNet = null;
  const hang = new THREE.Group(); scene.add(hang); // the platform
  let plat = null; const parts = new THREE.Group(); hang.add(parts);

  /* crane */
  const J = new THREE.Group(); scene.add(J);
  { const b = new Build(); b.lattice('crane', v(1.5, 0.6, 0), v(42, 0.6, 0), 1.5, 1.6, 1.6, 0.075, undefined, 0.042, true, 6); b.lattice('crane', v(-1.5, 0.9, 0), v(-14, 0.9, 0), 1.5, 1.0, 1.8, 0.08, undefined, 0.045); b.box('crane', 0, -0.6, 0, 2.6, 1.2, 2.6, 0.05); b.box('crane', 0, 0.8, 0, 2.2, 2.2, 2, 0.05); for (let i = 0; i < 5; i += 1) b.box('conc', -13.2 + i * 0.75, -0.3, 0, 0.66, 3, 2.2, 0.04); b.box('white', -9.3, 1.9, 0, 2.4, 1.2, 1.5, 0.04); b.rod('crane', v(0, 2, 0), v(-1, 7, 0), 0.12, 6); b.rod('cable', v(-1, 7, 0), v(-12.5, 1.5, 0), 0.035); b.rod('cable', v(-1, 7, 0), v(22, 2.3, 0), 0.035); b.box('beacon', -1, 7.2, 0, 0.3, 0.3, 0.3); b.box('beacon', 42, 2.4, 0, 0.3, 0.3, 0.3);
    b.box('white', 2.1, -1.5, 1.9, 2, 0.9, 1.5, 0.05); b.box('glass', 2.15, -0.5, 1.9, 1.95, 1.1, 1.45); b.box('white', 2.1, 0.12, 1.9, 2.15, 0.14, 1.6, 0.03); for (let x = 6; x < 42; x += 7) b.box('lamp', x, 0.42, 0, 0.5, 0.09, 0.14); J.add(add(b.done())); }
  const trolley = (() => { const b = new Build(); b.box('dark', 0, 0.35, 0, 1.9, 0.3, 1.7, 0.03); for (const x of [-0.7, 0.7]) for (const z of [-0.8, 0.8]) b.rod('steel', v(x, 0.45, z - 0.06), v(x, 0.45, z + 0.06), 0.18, 10); return add(b.done()); })(); J.add(trolley);
  const SEC = 2.4; const mast = new THREE.InstancedMesh((() => { const b = new Build(); b.lattice('crane', v(0, 0, 0), v(0, SEC, 0), 2, 2, SEC, 0.1, v(0, 0, 1), 0.055, false, 6); b.lattice('crane', v(0, 0, 0), v(0, SEC, 0), 1.98, 1.98, SEC / 2, 0.05, v(0, 0, 1), 0.04); return b.done(); })(), inst, 260); mast.castShadow = mast.receiveShadow = true; mast.frustumCulled = false; scene.add(mast); mast.count = 0;
  const M = new THREE.Matrix4(); const Q = new THREE.Quaternion(); const one = new THREE.Vector3(1, 1, 1); const ZERO = new THREE.Matrix4().makeScale(0, 0, 0);
  const mastTo = (y) => { const n = Math.ceil((y - 1.2) / SEC); const top = y - 1.2 - n * SEC; for (let i = 0; i < n; i += 1) mast.setMatrixAt(i, M.makeTranslation(-SITE.mast, Math.max(0.2, top + i * SEC), 0)); mast.count = n; mast.instanceMatrix.needsUpdate = true; };
  const hook = (() => { const b = new Build(); b.box('crane', 0, 0.8, 0, 0.9, 1.0, 0.5, 0.06); b.box('dark', 0, 0.75, 0, 0.3, 1.05, 0.56, 0.02); b.rod('steel', v(0, 0.3, 0), v(0, -0.12, 0), 0.09, 8); return add(b.done()); })(); scene.add(hook);
  const spreader = (() => { const b = new Build(); for (const [p, q] of [[[-1.8, -1.8], [1.8, -1.8]], [[1.8, -1.8], [1.8, 1.8]], [[1.8, 1.8], [-1.8, 1.8]], [[-1.8, 1.8], [-1.8, -1.8]]]) b.rod('orange', v(p[0], 0, p[1]), v(q[0], 0, q[1]), 0.09, 8); for (const x of [-1.8, 1.8]) for (const z of [-1.8, 1.8]) b.rod('cable', v(x, 0, z), v(0, 1.6, 0), 0.022, 5); return add(b.done()); })(); scene.add(spreader);
  const ropeG = (() => { const b = new Build(); b.rod('cable', v(0, 0, 0), v(0, 1, 0), 0.022, 5); return b.done(); })(); const ropes = new THREE.InstancedMesh(ropeG, inst, 10); ropes.frustumCulled = false; ropes.castShadow = true; scene.add(ropes);
  const UP = new THREE.Vector3(0, 1, 0); const D = new THREE.Vector3(); const S = new THREE.Vector3(); const rope = (i, a, b) => { D.subVectors(b, a); const l = D.length(); Q.setFromUnitVectors(UP, D.divideScalar(l)); ropes.setMatrixAt(i, M.compose(a, Q, S.set(1, l, 1))); };

  /* landing guides */
  const cube = new THREE.BoxGeometry(1, 1, 1); const line = (c, o) => new THREE.MeshBasicMaterial({color: c, transparent: true, opacity: o, depthWrite: false, depthTest: false, toneMapped: false});
  const target = new THREE.InstancedMesh(cube, line(0x7dffb0, 0.95), 4); const dash = new THREE.InstancedMesh(cube, line(0xffffff, 0.95), 36); [target, dash].forEach((m, i) => { m.frustumCulled = false; m.renderOrder = 20 + i; scene.add(m); });
  const bar = (m, i, x, y, z, a, b) => m.setMatrixAt(i, M.compose(D.set(x, y, z), Q.identity(), S.set(a, 0.03, b)));
  const guides = (y, t, x, z, w, d) => {
    [[0, -t.d / 2, t.w, 0], [0, t.d / 2, t.w, 0], [-t.w / 2, 0, 0, t.d], [t.w / 2, 0, 0, t.d]].forEach(([a, b, c, e], i) => bar(target, i, t.x + a, y, t.z + b, c || 0.09, e || 0.09)); let i = 0;
    [[0, -d / 2, w, 0], [0, d / 2, w, 0], [-w / 2, 0, 0, d], [w / 2, 0, 0, d]].forEach(([a, b, c, e]) => { const L = c || e; const st = L / 9; for (let k = 0; k < 9; k += 1) { const p = -L / 2 + st * (k + 0.5); bar(dash, i, x + a + (c ? p : 0), y + 0.02, z + b + (e ? p : 0), c ? st * 0.55 : 0.075, e ? st * 0.55 : 0.075); i += 1; } });
    target.instanceMatrix.needsUpdate = dash.instanceMatrix.needsUpdate = true;
  };

  const work = new THREE.PointLight(0xffdfae, 0, 40, 1.6); scene.add(work);
  const place = (n, f) => { // the state of floor n (1 = first) given how many are above it
    const o = floors[n]; const up = floors.length - 1 - n; const want = up === 0 ? 'fresh' : up < STOREYS ? 'bare' : 'done'; if (o.state === want) return; o.state = want; o.group.clear();
    if (want === 'fresh') { const g = geo.fresh(f.w, f.d); o.group.add(add(g.solid), add(g.net, orange, false)); } else o.group.add(add(want === 'bare' ? geo.bare(f.w, f.d) : geo.done(f.w, f.d, f.kind === 'perfect', n % 2)));
    if (want !== 'done' && f.kind === 'perfect') o.group.add(add(geo.line(f.w, f.d), mat, false));
  };
  const cam = {lift: 0};
  const api = {
    mat, inst, load, hang, floors: () => floors,
    reset() { for (const k of [...cache.keys()]) if (k[0] === 'd') { cache.get(k).dispose(); cache.delete(k); } tower.clear(); floors = [null]; load.visible = false; hang.visible = false; hang.position.set(0, levelY(0), 0); plat = null; },
    add(f, kind) { const group = new THREE.Group(); const n = floors.length; group.position.set(f.x, levelY(n - 1), f.z); tower.add(group); floors.push({group, f, state: ''}); for (let i = Math.max(1, n - 4); i <= n; i += 1) place(i, floors[i].f); api.dress(f, n); prune(); return group; },
    dress(f, n) { const k = `${r2(f.w)},${r2(f.d)}`; hang.visible = n >= 2; if (plat === k) return; plat = k; const p = keep(`p${k}`, () => platform(f.w, f.d)); parts.clear(); parts.add(add(p.solid), add(p.net, green, false), add(p.fan, blue, false)); parts.children[1].renderOrder = 3; },
    raise(x, y, z, ease) { hang.position.x += (x - hang.position.x) * ease; hang.position.z += (z - hang.position.z) * ease; hang.position.y += (y - hang.position.y) * ease; },
    lift(w, d) { load.clear(); const g = geo.fresh(w, d); loadSolid = add(g.solid); loadNet = add(g.net, orange, false); load.add(loadSolid, loadNet); load.visible = true; load.userData = {w, d}; },
    guides, showGuides(on) { target.visible = dash.visible = on; },
    // hangX, hangZ: where the trolley is. The rope leans from there to the load.
    crane(hangX, hangZ, y, slack, attached) {
      mastTo(y); J.position.set(-SITE.mast, y, 0); J.rotation.y = -Math.atan2(hangZ, hangX + SITE.mast); const r = Math.hypot(hangZ, hangX + SITE.mast); trolley.position.x = r;
      const top = new THREE.Vector3(hangX, y + 0.3, hangZ); const p = load.position; const sy = p.y + FH + 4.6 + slack; spreader.position.set(p.x, sy, p.z); hook.position.set(p.x, sy + 1.6, p.z); load.updateMatrixWorld();
      for (const [i, a, b] of [[0, -0.3, -0.2], [1, 0.3, -0.2], [2, 0.3, 0.2], [3, -0.3, 0.2]]) rope(i, new THREE.Vector3(p.x + a * 0.6, sy + 2.8, p.z + b * 0.6), top.clone().add(new THREE.Vector3(a, 0, b)));
      const {w, d} = load.userData; let i = 4; for (const a of [-1, 1]) for (const b of [-1, 1]) { const c = new THREE.Vector3(a * (w / 2 - 0.4), FH, b * (d / 2 - 0.4)).applyMatrix4(load.matrixWorld); const e = new THREE.Vector3(p.x + a * 1.8, sy, p.z + b * 1.8); if (attached) rope(i, c, e); else rope(i, e.clone().add(new THREE.Vector3(0, -2.6, 0)), e); i += 1; } ropes.count = i; ropes.instanceMatrix.needsUpdate = true;
      work.position.set(4, y - 3, 4); work.intensity = 420 * U.uNight.value;
    },
    guts: {geo, add, cam, ZERO, one},
  };
  return api;
};
