// The courier's clothes: five ways to dress and three things to do with his head. The long coats are the coat he came in, dyed twice; the
// rest are whole suits of clothes with his own head on them.
import * as THREE from '../vendor/three.module.js';
import { four } from './tailor.js';

const V = THREE.Vector3;
/** `body`: which figure wears it. `dye` and `scarf` belong to the long coats. */
export const LOOKS = [
  { id: 'coat', name: 'The long coat', note: 'What he goes to work in', body: 'courier', dye: 0xffffff, scarf: 0x3d4a4c },
  { id: 'night', name: 'The dark coat', note: 'The same cut in midnight wool, with a red scarf', body: 'courier', dye: 0x44506e, scarf: 0x7c2a22 },
  { id: 'jacket', name: 'The tweed jacket', note: 'Rust shirt and wool trousers', body: 'jacket', legs: 0x3e3a34 },
  { id: 'suit', name: 'The black suit', note: 'White collar and a dark red tie', body: 'suit', legs: 0x1e1e20 },
  { id: 'wool', name: 'The jumper', note: 'Knitted wool, made for the boats', body: 'wool', legs: 0x34302c },
];
export const HEADS = [{ id: 'felt', name: 'Felt hat' }, { id: 'cap', name: 'Flat cap' }, { id: '', name: 'Bare head' }];
export const CAP = 0x5c5648;

/** A geometry with nothing in it but what these corners use. */
export function only(g, idx, keys = ['position', 'normal', 'uv', 'skinIndex', 'skinWeight']) {
  const used = [...new Set(idx)], at = new Map(used.map((v, i) => [v, i])), o = new THREE.BufferGeometry();
  for (const k of keys) { const a = g.attributes[k], z = a.itemSize, r = new (k === 'skinIndex' ? Uint16Array : Float32Array)(used.length * z); used.forEach((v, i) => { for (let c = 0; c < z; c++) r[i * z + c] = a.getComponent(v, c); }); o.setAttribute(k, new THREE.BufferAttribute(r, z)); }
  o.setIndex(idx.map(v => at.get(v))); return o;
}

/** Which triangles of the long coat's mesh are the hat that was sewn in with it. */
const parts = new WeakMap();
export function unhat(geo, rig) {
  if (parts.has(geo)) return parts.get(geo); const P = geo.attributes.position, J = geo.attributes.skinIndex, S = geo.attributes.skinWeight, I = geo.index, h = rig.at.Head, on = i => { let w = 0; for (let k = 0; k < 4; k++) if (J.getComponent(i, k) === h) w += S.getComponent(i, k); return w > 0.6 && P.getY(i) > 1.60; }, hat = [], coat = [];
  for (let t = 0; t < I.count; t += 3) { const l = [0, 1, 2].map(k => I.getX(t + k)); (l.every(on) ? hat : coat).push(...l); }
  const of = idx => { const g = new THREE.BufferGeometry(); for (const k in geo.attributes) g.setAttribute(k, geo.attributes[k]); g.setIndex(idx); return g; }, r = { coat: of(coat), hat: only(geo, hat) }; parts.set(geo, r); return r;
}

/** The body under the long coat had the top of its head cut away with the hat over it. Here it is put back from the whole figure: both were
 *  cut from one cloth, so a triangle is known by where it lies on the sheet. */
let full = null;
export function crowned(body, whole) {
  if (full) return full; const key = (g, a, b, c) => { const U = g.attributes.uv; return [a, b, c].map(i => Math.round(U.getX(i) * 4096) + '_' + Math.round(U.getY(i) * 4096)).sort().join(); }, have = new Set(), I = body.index, W = whole.index;
  for (let t = 0; t < I.count; t += 3) have.add(key(body, I.getX(t), I.getX(t + 1), I.getX(t + 2)));
  const add = [], P = whole.attributes.position, U = whole.attributes.uv; for (let t = 0; t < W.count; t += 3) { const l = [0, 1, 2].map(k => W.getX(t + k)); if (l.every(i => P.getY(i) > 1.62 && U.getX(i) > 0.5) && !have.has(key(whole, ...l))) add.push(...l); }
  const used = [...new Set(add)], at = new Map(used.map((v, i) => [v, i])), n = body.attributes.position.count, g = new THREE.BufferGeometry();
  for (const k of ['position', 'normal', 'uv', 'skinIndex', 'skinWeight']) { const a = body.attributes[k], b = whole.attributes[k], z = a.itemSize, T = k === 'skinIndex' ? Uint16Array : Float32Array, r = new T((n + used.length) * z); for (let i = 0; i < n; i++) for (let c = 0; c < z; c++) r[i * z + c] = a.getComponent(i, c); used.forEach((v, i) => { for (let c = 0; c < z; c++) r[(n + i) * z + c] = b.getComponent(v, c); }); g.setAttribute(k, new THREE.BufferAttribute(r, z)); }
  g.setIndex([...I.array, ...add.map(v => at.get(v) + n)]); g.added = add.length / 3; return full = g;
}

/** The garment alone, as it hangs with nobody in it: no hands, head or legs, the arms straight down, the front and back fallen together.
 *  Its hook would be at the origin; x along the shoulders, z out of its front. */
export function hung(geo, rig, long, under = 0, hem = -9) { // `under`: how far it keeps inside whatever is worn over it; `hem`: straightened there
  const P = geo.attributes.position, N = geo.attributes.normal, U = geo.attributes.uv, J = geo.attributes.skinIndex, S = geo.attributes.skinWeight, I = geo.index, n = P.count, up = new Int32Array(n).map((_, i) => i), top = i => { while (up[i] !== i) i = up[i] = up[up[i]]; return i; }; for (let t = 0; t < I.count; t += 3) { const a = top(I.getX(t)); up[top(I.getX(t + 1))] = a; up[top(I.getX(t + 2))] = a; }
  const sum = new Map(); for (let t = 0; t < I.count; t++) { const i = I.getX(t), r = top(i), e = sum.get(r) || { n: 0, hand: 0, leg: 0, head: 0, y: 0 }; e.n++; e.y = Math.max(e.y, P.getY(i)); if (U.getX(i) > 0.5 && P.getY(i) > 1.49) e.head++; for (let k = 0; k < 4; k++) { const b = rig.names[J.getComponent(i, k)] || '', w = S.getComponent(i, k); if (/Finger[1-4]/.test(b)) e.hand += w; if (/Calf|Foot|Toe/.test(b)) e.leg += w; if (/Head|Jaw|Eye/.test(b)) e.head += w; } sum.set(r, e); }
  const keep = []; for (let t = 0; t < I.count; t += 3) { const e = sum.get(top(I.getX(t))); if (long || !(e.hand / e.n > 0.25 || e.leg / e.n > 0.08 || e.head / e.n > 0.45 || e.y < 1.1)) keep.push(I.getX(t), I.getX(t + 1), I.getX(t + 2)); }
  const g = only(geo, keep), p = g.attributes.position, q = g.attributes.normal, sj = g.attributes.skinIndex, sw = g.attributes.skinWeight, A = rig.at, at = b => new V().setFromMatrixPosition(rig.restW[A[b]]), move = rig.names.map(() => null), Y = new V(0, 1, 0);
  for (const s of ['L', 'R']) { const k = s === 'L' ? 1 : -1, sh = at(s + 'UpperArm'), el = at(s + 'Forearm'), wr = at(s + 'Hand'), qu = new THREE.Quaternion().setFromUnitVectors(el.clone().sub(sh).normalize(), new V(k * 0.045, -1, 0.0).normalize()), e2 = el.clone().sub(sh).applyQuaternion(qu).add(sh), qf = new THREE.Quaternion().setFromUnitVectors(wr.clone().sub(el).applyQuaternion(qu).normalize(), new V(k * -0.01, -1, 0.05).normalize()), low = qf.clone().multiply(qu);
    const M1 = new THREE.Matrix4().makeTranslation(sh).multiply(new THREE.Matrix4().makeRotationFromQuaternion(qu)).multiply(new THREE.Matrix4().makeTranslation(sh.clone().negate())), M2 = new THREE.Matrix4().makeTranslation(e2).multiply(new THREE.Matrix4().makeRotationFromQuaternion(low)).multiply(new THREE.Matrix4().makeTranslation(el.clone().negate()));
    rig.names.forEach((_, i) => { for (let b = i; b >= 0; b = rig.par[b]) { if (b === A[s + 'Forearm']) { move[i] = M2; return; } if (b === A[s + 'UpperArm']) { move[i] = M1; return; } } }); }
  const v = new V(), a = new V(), b = new V(), m = new V(), neck = at('Neck'), zc = neck.z + 0.01, hook = neck.y + 0.115;
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i); m.fromBufferAttribute(q, i); a.set(0, 0, 0); b.set(0, 0, 0); let all = 0; for (let k = 0; k < 4; k++) { const w = sw.getComponent(i, k); if (!w) continue; all += w; const M = move[sj.getComponent(i, k)]; const x = v.clone(), y = m.clone(); if (M) { x.applyMatrix4(M); y.transformDirection(M); } a.addScaledVector(x, w); b.addScaledVector(y, w); } if (all) a.multiplyScalar(1 / all);
    const low = THREE.MathUtils.smoothstep(1.42 - a.y, 0, 0.35), flat = 0.66 - 0.26 * low, side = Math.min(1, Math.abs(a.x) / 0.2), f = 0.014 * low * Math.sin(a.x * 41 + a.y * 2.2) + 0.006 * low * Math.sin(a.x * 73 - a.y * 3.1 + 1); // with nobody in it the cloth falls in soft folds
    const u = under * THREE.MathUtils.smoothstep(1.46 - a.y, 0, 0.16); p.setXYZ(i, a.x * (1 - 0.06 * low * side), Math.max(hem, a.y - hook), (a.z - zc) * flat + f - u * THREE.MathUtils.smoothstep(a.z - zc, -0.02, 0.05)); b.z /= flat; b.x -= b.z * 0.45 * low * Math.cos(a.x * 41 + a.y * 2.2); b.normalize(); q.setXYZ(i, b.x, b.y, b.z);
  }
  g.deleteAttribute('skinIndex'); g.deleteAttribute('skinWeight'); g.computeBoundingSphere(); g.neck = neck.y - hook; return g;
}
/** A jacket or jumper is folded under at its hem and goes on as the trousers. Where one lies on the other both must bend alike, or they cut through each other when he sits: so what moves them is evened out round the hips. */
export function evened(g, R = 0.036) {
  const P = g.attributes.position, J = g.attributes.skinIndex, S = g.attributes.skinWeight, ease = THREE.MathUtils.smoothstep, l = [], cell = new Map(), C = 0.09, K = (x, y, z) => x * 1e6 + y * 1e3 + z, at = new Map();
  for (let i = 0; i < P.count; i++) { const x = P.getX(i), y = P.getY(i), z = P.getZ(i); if (y < 0.66 || y > 1.2 || Math.abs(x) > 0.3) continue; const k = `${Math.round(x * 2e4)},${Math.round(y * 2e4)},${Math.round(z * 2e4)}`; if (at.has(k)) { at.get(k).i.push(i); continue; } const o = { i: [i], x, y, z, w: [0, 1, 2, 3].map(c => [J.getComponent(i, c), S.getComponent(i, c)]).filter(q => q[1] > 0) }; at.set(k, o); l.push(o); const q = K(Math.floor(x / C) + 9, Math.floor(y / C), Math.floor(z / C) + 9); cell.set(q, [...(cell.get(q) || []), o]); }
  const put = []; for (const o of l) {
    const t = ease(o.y, 0.72, 0.82) * (1 - ease(o.y, 1.02, 1.14)); if (t <= 0) continue; const m = new Map(); let sum = 0; const a = Math.floor(o.x / C) + 9, b = Math.floor(o.y / C), c = Math.floor(o.z / C) + 9;
    for (let i = a - 1; i <= a + 1; i++) for (let j = b - 1; j <= b + 1; j++) for (let k = c - 1; k <= c + 1; k++) for (const n of cell.get(K(i, j, k)) || []) { const d = (n.x - o.x) ** 2 + (n.y - o.y) ** 2 + (n.z - o.z) ** 2; if (d > C * C) continue; const f = Math.exp(-d / (2 * R * R)) * (n.x * o.x < 0 && o.y < 0.86 ? 0.1 : 1); sum += f; for (const [q, w] of n.w) m.set(q, (m.get(q) || 0) + w * f); }
    for (const [q, w] of m) m.set(q, w / sum * t); for (const [q, w] of o.w) m.set(q, (m.get(q) || 0) + w * (1 - t)); put.push([o, four(m)]);
  }
  for (const [o, w] of put) for (const i of o.i) for (let c = 0; c < 4; c++) { J.setComponent(i, c, w[c]?.[0] ?? 0); S.setComponent(i, c, w[c]?.[1] ?? 0); } J.needsUpdate = S.needsUpdate = true; return g;
}
