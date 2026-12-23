// Shopping baskets carried in the hand: woven willow, filled from the same produce the stalls sell.
import * as THREE from '../vendor/three.module.js';
import { mergeGeometries } from '../vendor/BufferGeometryUtils.js';
import { patch } from './gfx.js';
import { produce } from './produce.js';

const TAU = Math.PI * 2, LEN = 0.165, WID = 0.108, DEEP = 0.135; export const DROP = 0.300; // half length, half width, depth of the bowl; from the grip down to the foot
const C = new THREE.Color(), D = new THREE.Color(), rnd = s => () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
const swell = v => 0.80 + 0.20 * Math.sin(Math.min(1, v * 1.08) * Math.PI / 2); // the sides belly out from the foot
function grid(rows, cols, at, shade) { // at(u, v) -> point; both ways round share the seam
  const p = [], c = [], ix = []; for (let j = 0; j <= rows; j++) for (let i = 0; i <= cols; i++) { p.push(...at(i / cols, j / rows, i, j)); shade(i / cols, j / rows, i, j); c.push(C.r, C.g, C.b); }
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) { const a = j * (cols + 1) + i, b = a + cols + 1; ix.push(a, b, a + 1, a + 1, b, b + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(c, 3)); g.setIndex(ix); g.computeVertexNormals();
  const N = g.attributes.normal; for (let j = 0; j <= rows; j++) { const a = j * (cols + 1), b = a + cols, q = [0, 1, 2].map(k => N.getComponent(a, k) + N.getComponent(b, k)), l = Math.hypot(...q) || 1; for (const e of [a, b]) N.setXYZ(e, q[0] / l, q[1] / l, q[2] / l); }
  return g;
}
/** A twisted rod of willow along a path f(t) -> [point, radius]. */
function rod(f, n, turns, a, b, closed = false) {
  const V = THREE.Vector3, P = Array.from({ length: n + 1 }, (_, i) => new V(...f(i / n))), e = 1e-3; return grid(n, 9, (u, v, i, j) => { const T = new V(...f(closed ? v + e : Math.min(1, v + e))).sub(new V(...f(closed ? v - e : Math.max(0, v - e)))).normalize(), s = Math.abs(T.y) > 0.95 ? new V(0, 0, 1) : new V(0, 1, 0), A = s.cross(T).normalize(), B = T.clone().cross(A), w = -u * TAU, r = f.r * (1 + 0.16 * Math.cos(3 * (w + v * turns))); return P[j].clone().addScaledVector(A, Math.cos(w) * r).addScaledVector(B, Math.sin(w) * r).toArray(); },
    (u, v) => { C.set(a).lerp(D.set(b), 0.5 - 0.5 * Math.cos(3 * (-u * TAU + v * turns))); });
}
function weave(tone) {
  const dark = new THREE.Color(tone).multiplyScalar(0.34).getHex(), R = 13, S = 21, K = 4, top = 0;
  const wall = grid(R * 2, S * K, (u, v, i, j) => { const a = u * TAU, k = swell(v), row = j >> 1, over = Math.cos(a * S / 2 * 1 + row * Math.PI), b = j & 1 ? 0.0032 : -0.0008, r = b + over * 0.0030 * (j & 1 ? 1 : 0.5); return [Math.cos(a) * (WID * k + r), top - DEEP * (1 - v), Math.sin(a) * (LEN * k + r)]; },
    (u, v, i, j) => { const over = Math.cos(u * TAU * S / 2 + (j >> 1) * Math.PI) * 0.5 + 0.5; C.set(dark).lerp(D.set(tone), (j & 1 ? 0.62 : 0.05) + over * 0.38 * (j & 1)); C.multiplyScalar((0.72 + 0.28 * v) * (0.93 + 0.07 * Math.sin((j >> 1) * 2.3))); });
  const base = grid(2, 28, (u, v) => { const a = -u * TAU; return [Math.cos(a) * WID * swell(0) * v, top - DEEP + 0.004, Math.sin(a) * LEN * swell(0) * v]; }, () => C.set(dark)), foot = t => [Math.cos(t * TAU) * WID * 0.79, top - DEEP + 0.004, Math.sin(t * TAU) * LEN * 0.79]; foot.r = 0.0075;
  const rim = t => [Math.cos(t * TAU) * (WID + 0.001), top, Math.sin(t * TAU) * (LEN + 0.001)]; rim.r = 0.0095;
  const H = DROP - DEEP - 0.004, hoop = t => { const a = t * Math.PI, s = -Math.cos(a), e = Math.sin(a); return [0, -0.045 * Math.max(0, 1 - e * 5) + H * (1 - (1 - Math.min(1, e * 1.02)) ** 1.35), s * Math.min(LEN - 0.004, LEN * (0.97 + 0.02 * e)) * (Math.abs(s) > 0.999 ? 0.985 : 1)]; }; hoop.r = 0.0088;
  const l = [wall, base, rod(foot, 48, 60, tone, dark, true), rod(rim, 72, 96, tone, dark, true), rod(hoop, 40, 46, tone, dark)];
  for (const s of [-1, 1]) for (let q = 0; q < 3; q++) { const w = t => [Math.cos(t * TAU) * 0.0125, -0.004 + q * 0.006 - 0.006, s * (LEN - 0.0015) + Math.sin(t * TAU) * 0.0135]; w.r = 0.003; l.push(rod(w, 14, 0, tone, tone, true)); } // lashings where the hoop meets the rim
  return l;
}
const FILL = { // kind, size, tint, how many to try, how round it packs, tilt
  0xb8641c: [['orange', 0.036, 0xd87a24, 13, 1], ['lemon', 0.029, 0xe0c040, 6, 1]], 0x5f7a2c: [['cabbage', 0.066, 0xa8c070, 2, 0.9], ['onion', 0.033, 0xb8703c, 5, 1], ['pepper', 0.036, 0xb83020, 4, 1]],
  0xc79a2a: [['loaf', 0.043, 0xffffff, 3, 1.15], ['apple', 0.034, 0xb83a28, 7, 1]], 0x8a7a62: [['root', 0.037, 0xa88458, 10, 1.05], ['onion', 0.034, 0x8a3a50, 5, 1]] };
function fill(kind) {
  const { geos } = produce(), R = rnd(kind % 9973 + 11), set = [], out = [], m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler();
  for (const [name, size, tint, n, pack] of FILL[kind] ?? FILL[0xb8641c]) for (let i = 0; i < n; i++) {
    const s = size * (0.92 + R() * 0.16), rad = s * pack; let best = null; // drop it where it comes to rest lowest
    for (let t = 0; t < 60; t++) { const a = R() * TAU, k = Math.sqrt(R()), x = Math.cos(a) * k * (WID - rad - 0.004), z = Math.sin(a) * k * (LEN - rad - 0.004); let y = -DEEP + 0.012 + rad; for (const o of set) { const d = Math.hypot(o.x - x, o.z - z), g = (o.r + rad) * 0.97; if (d < g) y = Math.max(y, o.y + Math.sqrt(g * g - d * d)); } const v = Math.max(0, (y - rad + DEEP) / DEEP), lim = swell(Math.min(1, v)); if (Math.hypot(x / (WID * lim - rad * 0.96), z / (LEN * lim - rad * 0.96)) > 1) continue; if (!best || y < best.y) best = { x, y, z, r: rad }; }
    if (!best || best.y > 0.024) continue; set.push(best); const g = geos[name].clone(), flat = name === 'loaf'; if (g.index) { g.setIndex(g.index); } for (const k of Object.keys(g.attributes)) if (!['position', 'normal', 'color'].includes(k)) g.deleteAttribute(k);
    e.set(flat ? (R() - 0.5) * 0.4 : (R() - 0.5) * 2.4, flat ? Math.PI / 2 + (R() - 0.5) * 0.5 : R() * TAU, flat ? 0.2 : (R() - 0.5) * 1.6); g.applyMatrix4(m.compose(new THREE.Vector3(best.x, best.y, best.z), q.setFromEuler(e), new THREE.Vector3(s, s, s)));
    const c = g.attributes.color; C.set(tint).multiplyScalar(0.92 + R() * 0.16); for (let k = 0; k < c.count; k++) c.setXYZ(k, c.getX(k) * C.r, c.getY(k) * C.g, c.getZ(k) * C.b); out.push(g.index ? g.toNonIndexed() : g);
  }
  return out;
}
const MADE = new Map(); let mats;
/** Group whose origin is the middle of the handle, long side fore and aft. */
export function basket(kind) {
  mats ??= [patch(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.82, side: THREE.DoubleSide }), { key: 'wicker', wrap: '0.35' }), patch(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.5 }), { key: 'crop', wrap: '0.35' })];
  if (!MADE.has(kind)) { const up = g => g.translate(0, -(DROP - DEEP - 0.004), 0); MADE.set(kind, [up(mergeGeometries(weave([0xb08850, 0x9a7040, 0xc09a62][kind % 3]))), up(mergeGeometries(fill(kind)))]); }
  const g = new THREE.Group(); MADE.get(kind).forEach((q, i) => { const m = new THREE.Mesh(q, mats[i]); m.castShadow = m.receiveShadow = true; g.add(m); }); return g;
}

const q1 = new THREE.Quaternion(), q2 = new THREE.Quaternion(), ax = new THREE.Vector3(), fwd = new THREE.Vector3(0, 0, 1), mid = new THREE.Vector3(), a1 = new THREE.Vector3();
/** Steady the left arm, close the hand on the handle, and hang the basket from it. */
export function carry(p, wl, dt) {
  const A = p.rig.at, W = p.W, bn = p.bones, K = p.held ??= setup(p); const turn = (b, axis, ang) => { const par = W[p.rig.par[b]].q, w = q1.copy(par).multiply(bn[b].quaternion); w.premultiply(q2.setFromAxisAngle(axis, ang)); bn[b].quaternion.copy(par).invert().multiply(w); };
  for (const [b, q] of K.rest) bn[b].quaternion.slerp(q, 0.8); p.fk(); turn(A.LUpperArm, fwd, 0.21); p.fk(); turn(A.LForearm, fwd, -0.05); p.fk();
  ax.copy(W[A.LFinger4].p).sub(W[A.LFinger1].p).normalize(); const curl = s => { [0.72, 1.12, 0.7].forEach((v, j) => { for (const f of K.fingers) turn(f[j], ax, s * v); p.fk(); }); };
  if (!K.sign) { let best = 9; for (const s of [1, -1]) { const save = K.fingers.map(f => f.map(b => bn[b].quaternion.clone())); curl(s); const d = W[A.LFinger22].p.distanceTo(W[A.LHand].p); if (d < best) { best = d; K.sign = s; } K.fingers.forEach((f, i) => f.forEach((b, j) => bn[b].quaternion.copy(save[i][j]))); p.fk(); } } curl(K.sign);
  mid.set(0, 0, 0); for (const f of [2, 3]) mid.add(W[A['LFinger' + f]].p).add(W[A['LFinger' + f + '1']].p).add(W[A['LFinger' + f + '2']].p); mid.multiplyScalar(1 / 6);
  const g = p.prop; g.position.copy(mid); ax.set(a1.copy(W[A.LFinger4].p).sub(W[A.LFinger1].p).x, 0, a1.z).normalize(); const yaw = Math.atan2(ax.x * Math.sign(ax.z || 1), Math.abs(ax.z)), sway = Math.sin(p.phase * 12.566) * 0.07 * wl; g.rotation.set(sway, yaw, 0.05 + Math.sin(p.phase * 6.283) * 0.03 * wl, 'YXZ');
}
function setup(p) {
  const R = p.rig, A = R.at, c = R.clips.walk, q = new THREE.Quaternion(), a = new THREE.Quaternion(), pick = ['LClavicle', 'LUpperArm', 'LForearm', 'LHand'];
  return { sign: 0, fingers: [1, 2, 3, 4].map(f => ['', '1', '2'].map(j => A['LFinger' + f + j])), rest: pick.map(k => { const b = A[k], s = [0, 0, 0, 0]; for (let f = 0; f < c.n; f++) { q.fromArray(c.q, (f * c.B + b) * 4); a.fromArray(c.q, b * 4); const g = q.dot(a) < 0 ? -1 : 1; s[0] += q.x * g; s[1] += q.y * g; s[2] += q.z * g; s[3] += q.w * g; } return [b, new THREE.Quaternion(...s).normalize()]; }) };
}
