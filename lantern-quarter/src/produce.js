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
function shape(g, fn) { const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const v = fn(p.getX(i), p.getY(i), p.getZ(i)); p.setXYZ(i, ...v); } g.computeVertexNormals(); return g; }
const lathe = (pr, n = 9) => { const g = new THREE.LatheGeometry(pr.map(([r, y]) => new THREE.Vector2(r, y)), n); return g; };
const ball = (n = 10, m = 7) => new THREE.SphereGeometry(1, n, m);
const stem = (y, h = 0.3, r = 0.06) => paint(new THREE.CylinderGeometry(r * 0.7, r, h, 4, 1, true).translate(0, y + h / 2, 0), () => [0x5a4428, 0x3c2c1a, 0]);
const join = l => mergeGeometries(l.map(g => { const q = g.index ? g.toNonIndexed() : g; q.deleteAttribute('uv'); return q; }));
const TAU = Math.PI * 2;

let made = null;
export const produce = () => made ??= grow();
function grow() {
  const leafRing = (n, r, h, w, y0, a, b, tilt = 0.5) => { // blades standing round a centre
    const out = []; for (let i = 0; i < n; i++) { const t = i / n * TAU + (i % 2) * 0.3, g = new THREE.PlaneGeometry(w, h, 2, 3); g.translate(0, h / 2, 0); shape(g, (x, y, z) => { const v = y / h; return [x * (1 - v * v * 0.55) , y - v * v * h * 0.22 * tilt * 2, z + v * v * h * tilt + Math.abs(x) * 0.35]; }); paint(g, (x, y) => [a, b, y / h]); g.translate(0, y0, r); g.rotateY(t); out.push(g); } return out;
  };
  const apple = join([paint(shape(ball(), (x, y, z) => { const d = Math.hypot(x, z), k = Math.exp(-d * d * 9) * 0.45; return [x * (1 + y * 0.06), y * 0.9 - Math.sign(y) * k, z * (1 + y * 0.06)]; }), (x, y) => [0xffffff, 0xffe28a, 0.28 + y * 0.45 + Math.sin(x * 9) * 0.12]), stem(0.42)]);
  const orange = join([paint(shape(ball(), (x, y, z) => [x, y * 0.94, z]), (x, y) => [0xffffff, 0xd8b070, y > 0.85 ? 0.8 : 0.05]), stem(0.86, 0.08, 0.12)]);
  const lemon = paint(shape(ball(9, 7), (x, y, z) => { const e = Math.pow(Math.abs(x), 5) * 0.32; return [(x + Math.sign(x) * e) * 1.12, y * 0.82, z * 0.82]; }), (x) => [0xffffff, 0xb8c070, Math.abs(x) - 0.75]);
  const cabbage = join([paint(shape(ball(14, 8), (x, y, z) => { const a = Math.atan2(z, x), k = 1 + Math.sin(a * 7 + y * 4) * 0.045 + Math.sin(a * 13 + 1) * 0.02; return [x * k, y * 0.86, z * k]; }), (x, y, z) => [0xf2f6d8, 0xa8c088, 0.4 + Math.sin(Math.atan2(z, x) * 7 + y * 4) * 0.45]), ...leafRing(7, 0.55, 1.35, 1.1, -0.75, 0xd2dcae, 0x789a5c, 0.42)]);
  const pumpkin = join([paint(shape(ball(20, 8), (x, y, z) => { const a = Math.atan2(z, x), k = 1 - Math.pow(Math.abs(Math.cos(a * 5)), 4) * 0.12, d = Math.hypot(x, z); return [x * k, y * 0.68 - Math.exp(-d * d * 10) * Math.sign(y) * 0.2, z * k]; }), (x, y, z) => [0xffffff, 0x9c7a50, Math.pow(Math.abs(Math.cos(Math.atan2(z, x) * 5)), 4) * 0.7]), stem(0.42, 0.42, 0.11)]);
  const aubergine = join([paint(lathe([[0, -1.5], [0.42, -1.42], [0.62, -1.1], [0.64, -0.7], [0.5, -0.1], [0.34, 0.45], [0.26, 0.7]], 9), () => [0xffffff, 0xffffff, 0]), paint(lathe([[0.32, 0.55], [0.27, 0.78], [0.08, 0.86], [0.07, 1.15], [0, 1.15]], 7), () => [0x9ab070, 0x6a7c48, 0.5])]).rotateZ(Math.PI / 2);
  const pepper = join([paint(shape(lathe([[0, -0.9], [0.4, -0.92], [0.62, -0.6], [0.78, 0.1], [0.74, 0.55], [0.45, 0.76], [0.12, 0.62], [0, 0.6]], 12), (x, y, z) => { const a = Math.atan2(z, x), k = 1 + Math.cos(a * 4) * 0.12; return [x * k, y, z * k]; }), () => [0xffffff, 0xffffff, 0]), paint(new THREE.CylinderGeometry(0.06, 0.14, 0.42, 5).translate(0, 0.8, 0), () => [0x587038, 0x587038, 0])]);
  const carrot = [], leek = [];
  for (let i = 0; i < 6; i++) { const a = i * 1.05, x = Math.cos(a) * 0.34 * (i ? 1 : 0), y = Math.sin(a) * 0.3 * (i ? 1 : 0);
    carrot.push(paint(lathe([[0, -2.3], [0.07, -1.9], [0.2, -0.4], [0.27, 0.35], [0.12, 0.5]], 6), (q, w) => [0xe07a2c, 0xb85a20, Math.sin(w * 14) * 0.5]).translate(x, 0, y)); }
  carrot.push(...leafRing(7, 0.1, 1.5, 0.2, 0.4, 0x5c7a34, 0x86a04c, 0.22));
  for (let i = 0; i < 4; i++) leek.push(paint(lathe([[0, -2], [0.24, -1.95], [0.22, 0.2], [0.3, 0.7]], 7), (q, w) => [0xf0f0dc, 0x88a45c, (w + 0.9) / 1.4]).translate((i - 1.5) * 0.42, (i & 1) * 0.22, 0), ...leafRing(3, 0.08, 1.7, 0.42, 0.5, 0x7c9c54, 0x3e6038, 0.3).map(g => g.translate((i - 1.5) * 0.42, (i & 1) * 0.22, 0)));
  const bananas = []; for (let i = 0; i < 7; i++) { const g = new THREE.CylinderGeometry(0.19, 0.19, 2, 6, 6); shape(g, (x, y, z) => { const t = y, k = 1 - Math.pow(Math.abs(t), 6) * 0.7; return [x * k, t, z * k + (1 - t * t) * 0.42]; }); paint(g, (x, y) => [0xe0b83c, 0x5a4420, Math.pow(Math.abs(y), 9)]); g.rotateX(-0.35); g.translate(0, -0.8, 0.22 + (i & 1) * 0.12); g.rotateY(i * 0.42 - 1.26); bananas.push(g); }
  const grapes = []; for (let i = 0; i < 17; i++) { const y = -i / 17 * 1.7, R = 0.62 * Math.sqrt(1 - i / 18), a = i * 2.4; grapes.push(paint(new THREE.IcosahedronGeometry(0.27, 0), (q, w) => [0xffffff, 0x9088a0, 0.4 - w]).translate(Math.cos(a) * R, y, Math.sin(a) * R)); } for (const g of grapes) { g.computeVertexNormals(); const n = g.attributes.normal, p = g.attributes.position; let c = new THREE.Vector3(); for (let i = 0; i < p.count; i++) c.add(new THREE.Vector3().fromBufferAttribute(p, i)); c.divideScalar(p.count); for (let i = 0; i < p.count; i++) { const v = new THREE.Vector3().fromBufferAttribute(p, i).sub(c).normalize(); n.setXYZ(i, v.x, v.y, v.z); } } grapes.push(stem(0.1, 0.45));
  const loaf = paint(shape(ball(12, 8), (x, y, z) => [x * 1.7, Math.max(-0.45, y * 0.72) + (y > 0.2 ? Math.max(0, Math.cos(x * 9)) * 0.07 : 0), z * 0.8]), (x, y) => [0xd8a868, 0x7a4420, 0.15 + y * 0.9 - (y > 0.2 ? Math.max(0, Math.cos(x / 1.7 * 9)) * 0.75 : 0)]);
  const fish = join([paint(shape(ball(12, 8), (x, y, z) => [x * 2.2, y * 0.3 * (1 - Math.max(0, x) * 0.1), z * 0.62 * (x < 0 ? 1 - x * x * 0.45 : 1)]), (x, y, z) => [0xdfe4e4, 0x4e6272, 0.35 + z * 1.2]), paint(shape(new THREE.PlaneGeometry(0.9, 1.1, 2, 2).rotateX(-Math.PI / 2), (x, y, z) => [x * (0.6 + Math.abs(z)) - 2.45, 0, z]), () => [0x7a8c94, 0x7a8c94, 0])]);
  const bottle = paint(lathe([[0, -1], [0.42, -1], [0.44, -0.9], [0.44, 0.25], [0.34, 0.5], [0.15, 0.68], [0.14, 1.1], [0.19, 1.12], [0.19, 1.22], [0, 1.22]], 10), (x, y) => y > 1.05 ? [0x9a7a58, 0, 0] : Math.abs(y + 0.25) < 0.28 ? [0xe6dcc0, 0, 0] : [0xffffff, 0xb0b0b0, 0.5 - y * 0.3]);
  const jar = paint(lathe([[0, -0.8], [0.55, -0.8], [0.62, -0.65], [0.62, 0.35], [0.46, 0.52], [0.46, 0.56], [0.52, 0.57], [0.52, 0.78], [0, 0.8]], 11), (x, y) => y > 0.54 ? [0xb89a62, 0, 0] : [0xffffff, 0xd8d0c0, y]);
  const root = paint(shape(ball(9, 7), (x, y, z) => [x * 1.25 + y * 0.12, y * 0.85 + Math.sin(x * 4) * 0.06, z * (0.92 + Math.sin(y * 5) * 0.06)]), (x, y, z) => [0xffffff, 0xa89070, 0.4 + Math.sin(x * 8 + z * 5) * 0.4]);
  const onion = join([paint(lathe([[0, -0.86], [0.5, -0.78], [0.92, -0.3], [0.95, 0.1], [0.6, 0.55], [0.2, 0.86], [0.1, 1.25], [0, 1.3]], 11), (x, y, z) => [0xffffff, 0xd8b890, 0.35 + Math.sin(Math.atan2(z, x) * 9) * 0.35])]);
  // cut flowers: five blooms of cupped petals in two rings; stalks and leaves are a separate piece so the bloom's colour never dyes them
  const HEADS = [[0, 0.42, 0], ...[0, 1, 2, 3, 4].map(i => [Math.cos(i * 1.257) * 0.62, 0.1 + (i % 2) * 0.16, Math.sin(i * 1.257) * 0.62])];
  const petals = [], stalks = []; HEADS.forEach(([X, Y, Z], h) => {
    const lean = Math.hypot(X, Z) * 0.75, dir = Math.atan2(Z, X), M = new THREE.Matrix4().makeRotationAxis(new THREE.Vector3(Math.sin(dir), 0, -Math.cos(dir)), -lean).setPosition(X, Y, Z);
    for (const [n, len, wide, rise, tw] of [[7, 0.44, 0.27, 0.35, 0], [5, 0.3, 0.22, 0.95, 0.4]]) for (let i = 0; i < n; i++) {
      const g = new THREE.PlaneGeometry(1, 1, 2, 3), a = i / n * TAU + tw + h, k = 0.92 + 0.08 * Math.sin(i * 2.7 + h * 1.9);
      shape(g, (x, y) => { const v = y + 0.5, r = len * k * v, w = wide * Math.sin(Math.min(1, v * 0.86 + 0.14) * Math.PI * 0.80) * x; return [r * Math.cos(rise * (1 - v * 0.6)), r * Math.sin(rise * (1 - v * 0.6)) + Math.abs(x) * 0.09 * v, w]; });
      paint(g, (x, y, z) => [0x9a8a78, 0xffffff, Math.hypot(x, z) / len * 1.5]); g.rotateY(a); g.applyMatrix4(M); petals.push(g);
    }
    petals.push(paint(new THREE.SphereGeometry(0.075, 6, 4), () => [0xc8a040, 0xc8a040, 0]).applyMatrix4(M));
    const foot = new THREE.Vector3(X * 0.18, -2.2, Z * 0.18), top = new THREE.Vector3(X, Y, Z), mid = foot.clone().lerp(top, 0.6); mid.x -= X * 0.2; mid.z -= Z * 0.2;
    stalks.push(paint(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(foot, mid, top), 4, 0.026, 4), () => [0x4a6034, 0x4a6034, 0]));
  });
  const flower = join(petals), stalk = join([...stalks, ...leafRing(5, 0.12, 1.25, 0.3, -1.35, 0x3c5230, 0x6a8a48, 0.34)]);
  const rough = { fish: 0.25, bottle: 0.15, jar: 0.25, apple: 0.35, aubergine: 0.22, pepper: 0.25, lemon: 0.45, orange: 0.5 };
  const geos = { apple, orange, lemon, cabbage, pumpkin, aubergine, pepper, carrot: join(carrot), leek: join(leek), banana: join(bananas), grape: join(grapes), loaf, fish, bottle, jar, root, onion, flower, stalk };
  return { geos, rough };
}
