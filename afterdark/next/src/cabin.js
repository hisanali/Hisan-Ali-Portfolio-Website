// What you see through the windows of the traffic: seats, dashboard, steering wheel and floor. Three shared shapes, placed for every car close by.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { WHEEL, SEATS } from './seated.js';
const WIDE = { sedan: [.70, 1.0, -1.25], hatch: [.66, 1.0, -1.5], suv: [.72, 1.05, -1.9], wagon: [.72, 1.05, -2.0], van: [.76, 1.45, .2], pickup: [.70, 1.25, -.5], bus: [1.16, 5.6, -5.6] };
const box = (w, h, d, r, x, y, z, c, tilt = 0) => { const g = new THREE.BoxGeometry(w, h, d, 3, 3, 3), p = g.attributes.position, n = g.attributes.normal, v = new THREE.Vector3(), q = new THREE.Vector3(); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); q.set(Math.max(-w / 2 + r, Math.min(w / 2 - r, v.x)), Math.max(-h / 2 + r, Math.min(h / 2 - r, v.y)), Math.max(-d / 2 + r, Math.min(d / 2 - r, v.z))); v.sub(q); if (v.lengthSq() > 0) { v.normalize(); n.setXYZ(i, v.x, v.y, v.z); q.addScaledVector(v, r); p.setXYZ(i, q.x, q.y, q.z); } } return paint(g.rotateX(tilt).translate(x, y, z), c); };
const paint = (g, c) => { const k = new THREE.Color(c), n = g.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) k.toArray(a, i * 3); g.setAttribute('color', new THREE.BufferAttribute(a, 3)); return g; };
export class Cabin {
  constructor(scene, max) {
    const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .8 }), mk = (g, n) => { const o = new THREE.InstancedMesh(g, m, n); o.count = 0; o.frustumCulled = false; o.receiveShadow = true; o.n = 0; scene.add(o); return o; };
    this.seat = mk(mergeGeometries([box(.34, .13, .52, .055, 0, -.175, .15, 0xf0f0f0, -.12), ...[-1, 1].flatMap(s => [box(.09, .17, .50, .044, s * .205, -.16, .14, 0xffffff, -.12), box(.10, .50, .17, .048, s * .195, .15, -.175, 0xffffff, -.26), box(.016, .10, .016, .007, s * .055, .50, -.30, 0x8a8c90, -.2)]), box(.33, .27, .12, .05, 0, .03, -.165, 0xf0f0f0, -.26), box(.35, .33, .13, .055, 0, .30, -.235, 0xffffff, -.26), box(.27, .16, .095, .046, 0, .60, -.325, 0xffffff, -.2)]), max * 4 + 90); this.seat.setColorAt(0, new THREE.Color());
    const rim = paint(new THREE.TorusGeometry(WHEEL.r, .015, 6, 22).rotateX(.42).translate(0, WHEEL.y, WHEEL.z), 0x17181a), hub = box(.14, .10, .05, .02, 0, WHEEL.y - .01, WHEEL.z + .02, 0x1c1d20, .42), bar = box(.33, .03, .02, .008, 0, WHEEL.y, WHEEL.z + .01, 0x1c1d20, .42), post = box(.07, .07, .26, .02, 0, WHEEL.y - .06, WHEEL.z + .15, 0x141517, .42); this.wheel = mk(mergeGeometries([rim, hub, bar, post]), max);
    this.dash = mk(mergeGeometries([box(2, .20, .34, .06, 0, .20, .74, 0x1d1f22), box(.26, .13, .04, .015, 0, .26, .56, 0x08090b), box(.20, .24, .60, .05, 0, -.13, .28, 0x202225)]), max);
    this.floor = mk(paint(new THREE.BoxGeometry(2, .05, 1), 0x191a1c), max);
  }
  begin() { for (const o of [this.seat, this.wheel, this.dash, this.floor]) o.n = 0; }
  /** `at`: the car's own matrix */
  add(name, at, id, steer = 0) {
    const S = SEATS[name], [hw, f, b] = WIDE[name], c = TRIM[name === 'bus' ? 4 : id % 4], put = (o, x, y, z, sx = 1, sy = 1, sz = 1) => { if (o.n >= o.instanceMatrix.count) return; M.makeScale(sx, sy, sz).setPosition(x, y, z).premultiply(at); o.setMatrixAt(o.n++, M); };
    for (const [i, s] of S.entries()) { const n = this.seat.n; if (i > 1 && name !== 'bus') put(this.seat, s[0], s[1], s[2], 1.38, .97, 1); else put(this.seat, ...s, name === 'bus' && i ? .84 : 1.04); if (this.seat.n > n) this.seat.setColorAt(n, c); }
    const d = S[0], sz = name === 'bus' ? 1.3 : 1; if (this.wheel.n < this.wheel.instanceMatrix.count) { /* turned about its own leaning column */ M.makeTranslation(...d).multiply(N.makeScale(sz, sz, sz)).multiply(N.makeTranslation(0, WHEEL.y, WHEEL.z)).multiply(N.makeRotationX(.42)).multiply(N.makeRotationZ(-steer * 5)).multiply(N.makeRotationX(-.42)).multiply(N.makeTranslation(0, -WHEEL.y, -WHEEL.z)).premultiply(at); this.wheel.setMatrixAt(this.wheel.n++, M); } put(this.dash, 0, d[1], d[2], hw * .97, 1, name === 'bus' ? 1.1 : 1); put(this.floor, 0, d[1] - .30, (f + b) / 2, hw, 1, f - b);
  }
  end() { for (const o of [this.seat, this.wheel, this.dash, this.floor]) { o.count = o.n; o.visible = o.n > 0; o.instanceMatrix.needsUpdate = true; } this.seat.instanceColor.needsUpdate = true; }
}
const M = new THREE.Matrix4(), N = new THREE.Matrix4(), TRIM = [0x2a2b2e, 0x6b5a45, 0x3a3c40, 0x8b8272, 0x27435a].map(c => new THREE.Color(c));
