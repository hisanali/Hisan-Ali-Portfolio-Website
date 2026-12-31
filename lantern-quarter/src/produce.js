// Market produce: small shaded solids, instanced by the thousand on the stalls. Unit size is about one radius.
import * as THREE from '../vendor/three.module.js';
import { mergeGeometries } from '../vendor/BufferGeometryUtils.js';

const C = new THREE.Color(), D = new THREE.Color();
/** Paint every vertex by fn(x, y, z) -> [hexA, hexB, t]; instances multiply their own tint on top. */
function paint(g, fn) {
  const p = g.attributes.position, c = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i++) { const [a, b, t] = fn(p.getX(i), p.getY(i), p.getZ(i)); C.set(a).lerp(D.set(b), Math.min(1, Math.max(0, t))); c.set([C.r, C.g, C.b], i * 3); }
  g.setAttribute('color', new THREE.BufferAttribute(c, 3)); g.deleteAttribute('uv'); return g;
}
/** Average the normals of vertices that share a place, so no crease shows where a round shape closes. */
function weld(g) {
  const p = g.attributes.position, n = g.attributes.normal, m = new Map(), key = i => Math.round(p.getX(i) * 2e3) + '|' + Math.round(p.getY(i) * 2e3) + '|' + Math.round(p.getZ(i) * 2e3);
  for (let i = 0; i < p.count; i++) { const k = key(i), v = m.get(k) ?? m.set(k, new THREE.Vector3()).get(k); v.x += n.getX(i); v.y += n.getY(i); v.z += n.getZ(i); }
  for (let i = 0; i < p.count; i++) { const v = m.get(key(i)), l = v.length() || 1; n.setXYZ(i, v.x / l, v.y / l, v.z / l); } return g;
}
/** The same sheet seen from behind. */
const back = g => { const q = g.toNonIndexed(), n = q.attributes.normal; for (const a of Object.values(q.attributes)) for (let i = 0; i < a.count; i += 3) { const z = a.itemSize; for (let c = 0; c < z; c++) { const t = a.array[(i + 1) * z + c]; a.array[(i + 1) * z + c] = a.array[(i + 2) * z + c]; a.array[(i + 2) * z + c] = t; } } for (let i = 0; i < n.array.length; i++) n.array[i] *= -1; return q; };
const both = g => [g, back(g)];
function shape(g, fn) { const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const v = fn(p.getX(i), p.getY(i), p.getZ(i)); p.setXYZ(i, ...v); } g.computeVertexNormals(); return weld(g); }
const lathe = (pr, n = 9) => { const g = new THREE.LatheGeometry(pr.map(([r, y]) => new THREE.Vector2(r, y)), n); return g; };
const ball = (n = 14, m = 10) => new THREE.SphereGeometry(1, n, m);
const stem = (y, h = 0.3, r = 0.06) => paint(new THREE.CylinderGeometry(r * 0.7, r, h, 4, 1, true).translate(0, y + h / 2, 0), () => [0x5a4428, 0x3c2c1a, 0]);
const join = l => mergeGeometries(l.map(g => { const q = g.index ? g.toNonIndexed() : g; q.deleteAttribute('uv'); return q; }));
const TAU = Math.PI * 2;

let made = null;
export const produce = () => made ??= grow();
const petal = (len, wide, rise) => shape(new THREE.PlaneGeometry(1, 1, 2, 5), (x, y) => { const v = y + 0.5, r = len * v, w = 2 * wide * Math.pow(Math.sin(Math.PI * (0.05 + 0.87 * Math.pow(v, 1.15))), 0.62) * x * 0.62, e = rise * (1 - v * 0.75); return [r * Math.cos(e), r * Math.sin(e) + Math.abs(x) * Math.abs(x) * 0.16 * v * (1 - v * 0.6) - 0.05 * v * v * len, w]; });
/** One bloom, two rings of cupped petals about an eye: dark where they meet, the full colour at the tips. */
const bloom = (dark, c, eye, t0 = 0) => { const l = []; for (const [n, len, wide, rise, tw] of [[8, 0.44, 0.150, 0.42, 0], [6, 0.31, 0.125, 0.95, 0.4]]) for (let i = 0; i < n; i++) l.push(paint(petal(len * (0.93 + 0.07 * Math.sin(i * 2.7 + t0)), wide, rise + 0.10 * Math.sin(i * 1.9 + t0)), (x, y, z) => { const d = Math.hypot(x, z) / len; return [dark, c, d * 1.45 - 0.05 + 0.12 * Math.sin(z / wide * 6)]; }).rotateY(i / n * TAU + tw + t0)); l.push(paint(new THREE.SphereGeometry(0.075, 9, 6).scale(1, 0.62, 1).translate(0, 0.02, 0), (x, y) => [eye, 0x7a5a20, 0.6 - y * 12])); return l; };
/** One bloom of the cut flowers, in its own colour, to be held in the hand. */
export function petalsOf(c, s) { return join(bloom(new THREE.Color(c).multiply(new THREE.Color(0x9a8a78)).getHex(), c, 0xc8a040)).scale(s, s, s); }
/** A bunch standing in something: every stalk goes down through the mouth to the bottom, and the heads crowd over the rim. In metres, from the foot of the bucket; heads and greenery apart, so the dye stays off the leaves. */
function posy({ n, foot, mouth, y, wide, high, size }) {
  const heads = [], green = []; for (let k = 0; k < n; k++) {
    const t = k * 2.39996 + 0.5, R = Math.sqrt((k + 0.35) / n), c = Math.cos(t), d = Math.sin(t), h = high - (high - y) * 0.42 * R * R + 0.014 * Math.sin(k * 5.1), top = new THREE.Vector3(c * wide * R, h, d * wide * R), rim = new THREE.Vector3(c * mouth * R, y, d * mouth * R), end = new THREE.Vector3(c * foot * R, 0.014, d * foot * R), path = new THREE.CatmullRomCurve3([end, rim, top.clone().lerp(rim, 0.45).add(new THREE.Vector3(-c, 0, -d).multiplyScalar(0.10 * wide * R)), top]);
    green.push(paint(new THREE.TubeGeometry(path, 7, 0.0024, 5), (x, Y) => [0x35502a, 0x5a7a3c, (Y - y) / (high - y)]));
    const out = path.getTangent(0.98), q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), out.lerp(new THREE.Vector3(c * R, 0.5, d * R).normalize(), 0.45).normalize()), M = new THREE.Matrix4().compose(top, q, new THREE.Vector3().setScalar(size * (0.92 + 0.1 * Math.sin(k * 3.3)))); for (const g of bloom(0x9a8a78, 0xffffff, 0xc8a040, k * 1.3)) heads.push(g.applyMatrix4(M));
    if (k % 2 || k === 0) { const u = 0.52 + 0.06 * (k % 5), at = path.getPoint(u), L = 0.085 + 0.012 * (k % 3), g = new THREE.PlaneGeometry(1, 1, 2, 5); shape(g, (x, Y) => { const v = Y + 0.5; return [2 * x * 0.0105 * Math.sin(Math.PI * Math.min(1, v * 0.92 + 0.06)), L * v * (0.95 - 0.35 * v), L * v * v * 0.62 + Math.abs(x) * 0.012]; }); paint(g, (x, Y) => [0x3c5a2c, 0x7a9a50, Y / L + Math.abs(x) * 22]); green.push(g.rotateY(-t + Math.PI / 2 + 0.9 * Math.sin(k * 2.2)).translate(at.x, at.y, at.z)); }
  }
  return [join(heads), join(green)];
}
function grow() {
  const leafRing = (n, r, h, w, y0, a, b, tilt = 0.5) => { // blades standing round a centre
    const out = []; for (let i = 0; i < n; i++) { const t = i / n * TAU + (i % 2) * 0.3, g = new THREE.PlaneGeometry(w, h, 2, 3); g.translate(0, h / 2, 0); shape(g, (x, y, z) => { const v = y / h; return [x * (1 - v * v * 0.55) , y - v * v * h * 0.22 * tilt * 2, z + v * v * h * tilt + Math.abs(x) * 0.35]; }); paint(g, (x, y) => [a, b, y / h]); g.translate(0, y0, r); g.rotateY(t); out.push(g); } return out;
  };
  const apple = join([paint(shape(ball(), (x, y, z) => { const d = Math.hypot(x, z), k = Math.exp(-d * d * 9) * 0.45; return [x * (1 + y * 0.06), y * 0.9 - Math.sign(y) * k, z * (1 + y * 0.06)]; }), (x, y) => [0xffffff, 0xffe28a, 0.28 + y * 0.45 + Math.sin(x * 9) * 0.12]), stem(0.42)]);
  const orange = join([paint(shape(ball(), (x, y, z) => [x, y * 0.94, z]), (x, y) => [0xffffff, 0xd8b070, y > 0.85 ? 0.8 : 0.05]), stem(0.86, 0.08, 0.12)]);
  const lemon = paint(shape(ball(12, 9), (x, y, z) => { const e = Math.pow(Math.abs(x), 5) * 0.32; return [(x + Math.sign(x) * e) * 1.12, y * 0.82, z * 0.82]; }), (x) => [0xffffff, 0xb8c070, Math.abs(x) - 0.75]);
  // One leaf folded over the heart from its root at azimuth `t`: laid along a great circle, so it can cross the crown without pinching. Pale midrib and side veins, a crimped edge.
  const wrap = (t, r, wide, tall, lift, a, b, nu = 10, nv = 10) => {
    const g = new THREE.PlaneGeometry(2, 1, nu, nv).translate(0, 0.5, 0), ct = Math.cos(t), st = Math.sin(t);
    paint(g, (x, y) => { const X = Math.abs(x), rib = Math.max(0, 1 - X * (4 + y * 10)), v = y * 5 - X * 2.2, f = v - Math.floor(v), side = Math.max(0, 1 - Math.min(f, 1 - f) * 7) * 0.55 * (1 - X * 0.6); return [a, b, (0.35 + y * 0.35 + X * 0.3) * (1 - Math.min(1, rib + side))]; });
    return shape(g, (x, y) => { const e = Math.max(Math.abs(x), y), n = 1 - 0.42 * Math.pow(y, 5), w = x * wide * (0.42 + 0.58 * Math.sin(Math.min(1, y * 1.5) * Math.PI / 2)) * n, u = -1.4 + y * tall * (1 - 0.16 * x * x), out = r + lift * Math.pow(e, 5) + 0.022 * Math.sin(x * 10 + y * 13 + t * 3) * Math.pow(e, 4) - 0.016 * Math.max(0, 1 - Math.abs(x) * 7) * (1 - y); const f = Math.cos(u) * Math.cos(w) * out, h = Math.sin(u) * Math.cos(w) * out, k = Math.sin(w) * out; return [f * st + k * ct, h * 0.9, f * ct - k * st]; });
  };
  const cabbage = join([paint(shape(ball(12, 8), (x, y, z) => [x * 0.93, y * 0.83, z * 0.93]), () => [0x8c9c6c, 0x8c9c6c, 0]), wrap(5.2, 0.965, 1.15, 3.0, 0.0, 0xf6f9e2, 0xa2bc7c), wrap(3.1, 0.985, 1.2, 2.95, 0.012, 0xf4f8dc, 0x98b472), wrap(1.0, 1.005, 1.2, 2.85, 0.025, 0xeef4d2, 0x8cab68), ...[0, 1, 2].flatMap(i => both(wrap(2 + i * 2.1, 1.03 + i * 0.008, 1.05, 2.15 - i * 0.12, 0.10, 0xe4eec4, 0x7c9e5a))), ...[0, 1, 2, 3].flatMap(i => both(wrap(0.4 + i * TAU / 4, 1.06, 0.9, 1.5 + (i % 2) * 0.2, 0.34, 0xd2dcae, 0x5f844a)))]);
  const pumpkin = join([paint(shape(ball(20, 8), (x, y, z) => { const a = Math.atan2(z, x), k = 1 - Math.pow(Math.abs(Math.cos(a * 5)), 4) * 0.12, d = Math.hypot(x, z); return [x * k, y * 0.68 - Math.exp(-d * d * 10) * Math.sign(y) * 0.2, z * k]; }), (x, y, z) => [0xffffff, 0x9c7a50, Math.pow(Math.abs(Math.cos(Math.atan2(z, x) * 5)), 4) * 0.7]), stem(0.42, 0.42, 0.11)]);
  const aubergine = join([paint(lathe([[0, -1.5], [0.42, -1.42], [0.62, -1.1], [0.64, -0.7], [0.5, -0.1], [0.34, 0.45], [0.26, 0.7]], 9), () => [0xffffff, 0xffffff, 0]), paint(lathe([[0.32, 0.55], [0.27, 0.78], [0.08, 0.86], [0.07, 1.15], [0, 1.15]], 7), () => [0x9ab070, 0x6a7c48, 0.5])]).rotateZ(Math.PI / 2);
  const pepper = join([paint(shape(lathe([[0, -0.9], [0.4, -0.92], [0.62, -0.6], [0.78, 0.1], [0.74, 0.55], [0.45, 0.76], [0.12, 0.62], [0, 0.6]], 12), (x, y, z) => { const a = Math.atan2(z, x), k = 1 + Math.cos(a * 4) * 0.12; return [x * k, y, z * k]; }), () => [0xffffff, 0xffffff, 0]), paint(new THREE.CylinderGeometry(0.06, 0.14, 0.42, 5).translate(0, 0.8, 0), () => [0x587038, 0x587038, 0])]);
  const carrot = [], leek = [];
  for (let i = 0; i < 6; i++) { const a = i * 1.05, x = Math.cos(a) * 0.34 * (i ? 1 : 0), y = Math.sin(a) * 0.3 * (i ? 1 : 0);
    carrot.push(paint(lathe([[0, -2.3], [0.07, -1.9], [0.2, -0.4], [0.27, 0.35], [0.12, 0.5]], 6), (q, w) => [0xe07a2c, 0xb85a20, Math.sin(w * 14) * 0.5]).translate(x, 0, y)); }
  carrot.push(...leafRing(7, 0.1, 1.5, 0.2, 0.4, 0x5c7a34, 0x86a04c, 0.22));
  for (let i = 0; i < 4; i++) leek.push(paint(lathe([[0, -2], [0.24, -1.95], [0.22, 0.2], [0.3, 0.7]], 7), (q, w) => [0xc6c6a6, 0x7f9a55, (w + 0.9) / 1.4]).translate((i - 1.5) * 0.42, (i & 1) * 0.22, 0), ...leafRing(3, 0.08, 1.7, 0.42, 0.5, 0x7c9c54, 0x3e6038, 0.3).map(g => g.translate((i - 1.5) * 0.42, (i & 1) * 0.22, 0)));
  const bananas = []; for (let i = 0; i < 7; i++) { const g = new THREE.CylinderGeometry(0.19, 0.19, 2, 6, 6); shape(g, (x, y, z) => { const t = y, k = 1 - Math.pow(Math.abs(t), 6) * 0.7; return [x * k, t, z * k + (1 - t * t) * 0.42]; }); paint(g, (x, y) => [0xe0b83c, 0x5a4420, Math.pow(Math.abs(y), 9)]); g.rotateX(-0.35); g.translate(0, -0.8, 0.22 + (i & 1) * 0.12); g.rotateY(i * 0.42 - 1.26); bananas.push(g); }
  const grapes = []; for (let i = 0; i < 17; i++) { const y = -i / 17 * 1.7, R = 0.62 * Math.sqrt(1 - i / 18), a = i * 2.4; grapes.push(paint(new THREE.IcosahedronGeometry(0.27, 0), (q, w) => [0xffffff, 0x9088a0, 0.4 - w]).translate(Math.cos(a) * R, y, Math.sin(a) * R)); } for (const g of grapes) { g.computeVertexNormals(); const n = g.attributes.normal, p = g.attributes.position; let c = new THREE.Vector3(); for (let i = 0; i < p.count; i++) c.add(new THREE.Vector3().fromBufferAttribute(p, i)); c.divideScalar(p.count); for (let i = 0; i < p.count; i++) { const v = new THREE.Vector3().fromBufferAttribute(p, i).sub(c).normalize(); n.setXYZ(i, v.x, v.y, v.z); } } grapes.push(stem(0.1, 0.45));
  const loaf = paint(shape(ball(20, 11), (x, y, z) => [x * 1.7, Math.max(-0.45, y * 0.72) + (y > 0.2 ? Math.max(0, Math.cos(x * 9)) * 0.07 : 0), z * 0.8]), (x, y) => [0xd8a868, 0x7a4420, 0.15 + y * 0.9 - (y > 0.2 ? Math.max(0, Math.cos(x / 1.7 * 9)) * 0.75 : 0)]);
  const bottle = paint(lathe([[0, -1], [0.42, -1], [0.44, -0.9], [0.44, 0.25], [0.34, 0.5], [0.15, 0.68], [0.14, 1.1], [0.19, 1.12], [0.19, 1.22], [0, 1.22]], 10), (x, y) => y > 1.05 ? [0x9a7a58, 0, 0] : Math.abs(y + 0.25) < 0.28 ? [0xe6dcc0, 0, 0] : [0xffffff, 0xb0b0b0, 0.5 - y * 0.3]);
  const jar = paint(lathe([[0, -0.8], [0.55, -0.8], [0.62, -0.65], [0.62, 0.35], [0.46, 0.52], [0.46, 0.56], [0.52, 0.57], [0.52, 0.78], [0, 0.8]], 11), (x, y) => y > 0.54 ? [0xb89a62, 0, 0] : [0xffffff, 0xd8d0c0, y]);
  const root = paint(shape(ball(12, 9), (x, y, z) => [x * 1.25 + y * 0.12, y * 0.85 + Math.sin(x * 4) * 0.06, z * (0.92 + Math.sin(y * 5) * 0.06)]), (x, y, z) => [0xffffff, 0xa89070, 0.4 + Math.sin(x * 8 + z * 5) * 0.4]);
  const onion = join([paint(shape(lathe([[0.06, -0.84], [0.3, -0.83], [0.62, -0.7], [0.86, -0.42], [0.96, -0.06], [0.9, 0.26], [0.7, 0.52], [0.42, 0.71], [0.2, 0.88], [0.12, 1.08], [0.15, 1.34]], 16), (x, y, z) => { const a = Math.atan2(z, x), k = 1 + 0.018 * Math.cos(a * 8) * (1 - y * y * 0.5) + (y > 1.2 ? 0.35 * Math.sin(a * 3) : 0); return [x * k + Math.max(0, y - 0.7) * 0.12, y + (y > 1.2 ? 0.1 * Math.sin(a * 5) : 0), z * k]; }), (x, y, z) => { const v = 0.5 + 0.5 * Math.cos(Math.atan2(z, x) * 8); return y > 0.75 ? [0xc8a878, 0x7a5a38, v] : [0xffffff, 0xa87850, 0.10 + 0.34 * v * (0.4 + Math.abs(y)) + Math.max(0, y - 0.35) * 0.5]; }), ...[0, 1, 2, 3, 4].map(i => paint(new THREE.CylinderGeometry(0.02, 0.012, 0.16, 3, 1, true).translate(0, -0.9, 0).rotateZ(Math.sin(i * 2.4) * 0.12).rotateX(Math.cos(i * 2.4) * 0.12), () => [0x9a8460, 0x9a8460, 0]))]);
  const [posies, stalks] = posy({ n: 22, foot: 0.044, mouth: 0.074, y: 0.19, wide: 0.135, high: 0.405, size: 0.092 }), [vaseful, stems] = posy({ n: 9, foot: 0.022, mouth: 0.040, y: 0.20, wide: 0.095, high: 0.36, size: 0.085 });
  const rough = { bottle: 0.15, jar: 0.25, apple: 0.35, aubergine: 0.22, pepper: 0.25, lemon: 0.45, orange: 0.5 };
  const geos = { apple, orange, lemon, cabbage, pumpkin, aubergine, pepper, carrot: join(carrot), leek: join(leek), banana: join(bananas), grape: join(grapes), loaf, bottle, jar, root, onion, posies, stalks, vaseful, stems };
  return { geos, rough };
}
