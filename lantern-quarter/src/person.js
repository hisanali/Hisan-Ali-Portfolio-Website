// People: lofted, skinned bodies in long coats, posed procedurally.
import * as THREE from '../vendor/three.module.js';
import { patch } from './gfx.js';

const J = [ // name, parent, x, y, z   (facing +z, +x is the character's left)
  ['hips', -1, 0, 0.96, 0], ['spine', 0, 0, 1.12, 0], ['chest', 1, 0, 1.30, 0], ['neck', 2, 0, 1.49, -0.01], ['head', 3, 0, 1.57, 0],
  ['uaL', 2, 0.185, 1.42, 0], ['faL', 5, 0.225, 1.15, 0], ['uaR', 2, -0.185, 1.42, 0], ['faR', 7, -0.225, 1.15, 0],
  ['thL', 0, 0.09, 0.93, 0], ['shL', 9, 0.095, 0.50, 0.01], ['ftL', 10, 0.095, 0.09, -0.01], ['thR', 0, -0.09, 0.93, 0], ['shR', 12, -0.095, 0.50, 0.01], ['ftR', 13, -0.095, 0.09, -0.01],
  ['cFL', 0, 0.06, 0.98, 0.05], ['cFR', 0, -0.06, 0.98, 0.05], ['cBL', 0, 0.06, 0.98, -0.06], ['cBR', 0, -0.06, 0.98, -0.06], ['scarf', 2, 0.05, 1.46, -0.10],
];
const ID = Object.fromEntries(J.map((j, i) => [j[0], i]));
const _c = new THREE.Color();

class Body {
  constructor() { this.p = []; this.c = []; this.u = []; this.si = []; this.sw = []; this.i = []; }
  v(x, y, z, col, sh, u, v, w) {
    this.p.push(x, y, z); _c.set(col); this.c.push(_c.r * sh, _c.g * sh, _c.b * sh); this.u.push(u, v);
    const q = w.slice().sort((a, b) => b[1] - a[1]).slice(0, 4), s = q.reduce((a, b) => a + b[1], 0);
    for (let k = 0; k < 4; k++) { this.si.push(q[k] ? q[k][0] : 0); this.sw.push(q[k] ? q[k][1] / s : 0); }
    return this.p.length / 3 - 1;
  }
  /** rings: {x,y,z,rx,rz,w,c,s,f}; f(a) scales the radius; a=0 is +z (front). */
  loft(rings, seg, { a0 = 0, a1 = Math.PI * 2, col = 0xffffff, cap = false } = {}) {
    const st = this.p.length / 3, w = seg + 1; let L = 0;
    rings.forEach((r, k) => {
      const q = rings[Math.max(0, k - 1)]; L += Math.hypot(r.x - q.x || 0, r.y - q.y, r.z - q.z || 0, (r.rx - q.rx));
      for (let j = 0; j <= seg; j++) {
        const a = a0 + (a1 - a0) * j / seg, f = r.f ? r.f(a) : 1, s = (typeof r.s === 'function' ? r.s(a) : r.s ?? 1);
        const px = (r.x || 0) + Math.sin(a) * r.rx * f, pz = (r.z || 0) + Math.cos(a) * r.rz * f, py = r.y + (r.dy ? r.dy(a) : 0);
        this.v(px, py, pz, r.c ? (typeof r.c === 'function' ? r.c(a) : r.c) : col, s, a * Math.max(r.rx, 0.08) * 2, L * 2, typeof r.w === 'function' ? r.w(a) : r.w);
      }
    });
    const down = rings[rings.length - 1].y < rings[0].y;
    for (let k = 0; k < rings.length - 1; k++) for (let j = 0; j < seg; j++) { const a = st + k * w + j; down ? this.i.push(a, a + w, a + 1, a + 1, a + w, a + w + 1) : this.i.push(a, a + 1, a + w, a + 1, a + w + 1, a + w); }
    return this;
  }
  tube(pts, r, seg, col, w) {
    const st = this.p.length / 3; pts.forEach((p, i) => { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], t = new THREE.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]).normalize(), u = new THREE.Vector3(0.3, 0.2, 1).cross(t).normalize(), q = new THREE.Vector3().crossVectors(t, u);
      for (let j = 0; j <= seg; j++) { const n = j / seg * 6.28318, c = Math.cos(n) * r, s = Math.sin(n) * r; this.v(p[0] + u.x * c + q.x * s, p[1] + u.y * c + q.y * s, p[2] + u.z * c + q.z * s, col, 1, j / seg, i * 0.1, typeof w === 'function' ? w(i / (pts.length - 1)) : w); } });
    for (let i = 0; i < pts.length - 1; i++) for (let j = 0; j < seg; j++) { const a = st + i * (seg + 1) + j; this.i.push(a, a + 1, a + seg + 1, a + 1, a + seg + 2, a + seg + 1); }
  }
  geometry() {
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(this.u, 2)); g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3));
    g.setAttribute('skinIndex', new THREE.Uint8BufferAttribute(this.si, 4)); g.setAttribute('skinWeight', new THREE.Float32BufferAttribute(this.sw, 4)); g.setIndex(this.i); g.computeVertexNormals();
    // weld normals across seams
    const n = g.attributes.normal, m = new Map(), p = this.p;
    for (let i = 0; i < n.count; i++) { const k = Math.round(p[i * 3] * 3000) + '_' + Math.round(p[i * 3 + 1] * 3000) + '_' + Math.round(p[i * 3 + 2] * 3000); const e = m.get(k); if (e) { e[0] += n.getX(i); e[1] += n.getY(i); e[2] += n.getZ(i); e[3].push(i); } else m.set(k, [n.getX(i), n.getY(i), n.getZ(i), [i]]); }
    for (const e of m.values()) if (e[3].length > 1) { const l = Math.hypot(e[0], e[1], e[2]) || 1; for (const i of e[3]) n.setXYZ(i, e[0] / l, e[1] / l, e[2] / l); }
    return g;
  }
}

const B = n => [[ID[n], 1]];
const lerpW = (a, b, t) => [[ID[a], 1 - t], [ID[b], t]];

export function bodyGeometry(o) {
  const b = new Body(), hi = o.detail || 1, S = Math.round(18 * hi);
  const coat = o.coat, dark = 0.55, gir = o.girth || 1, hem = o.hem ?? 0.42;
  const cw = (a, t) => { // skirt weights: four tails by angle
    const q = [['cFL', 0.785], ['cBL', 2.356], ['cBR', 3.927], ['cFR', 5.498]].map(([n, c]) => [ID[n], Math.max(0.0, Math.cos(a - c)) ** 1.6]); const s = q.reduce((x, y) => x + y[1], 0);
    return [...q.map(e => [e[0], e[1] / s * t]), [ID.hips, 1 - t]].filter(e => e[1] > 0.001);
  };
  const fold = (k, n = 9) => a => 1 + k * (Math.sin(a * n + 0.6) * 0.6 + Math.sin(a * (n - 4) + 2) * 0.4) * (0.55 + 0.45 * Math.abs(Math.cos(a * 0.5 + 0.4)));
  const shade = (k, n = 11) => a => 1 - k * (0.5 - 0.5 * (Math.sin(a * n + 0.6) * 0.6 + Math.sin(a * (n - 4) + 2) * 0.4));
  // torso
  const T = [
    { y: 1.505, rx: 0.062, rz: 0.064, z: -0.01, w: B('neck') }, { y: 1.485, rx: 0.10, rz: 0.075, z: -0.012, w: lerpW('chest', 'neck', 0.4) }, { y: 1.455, rx: 0.165, rz: 0.092, z: -0.012, w: B('chest') },
    { y: 1.415, rx: 0.205, rz: 0.108, z: -0.008, w: B('chest') }, { y: 1.35, rx: 0.205, rz: 0.122, w: B('chest'), f: fold(0.012) }, { y: 1.26, rx: 0.188, rz: 0.125, w: lerpW('chest', 'spine', 0.35), f: fold(0.02) },
    { y: 1.16, rx: 0.170, rz: 0.118, w: B('spine'), f: fold(0.02) }, { y: 1.08, rx: 0.160, rz: 0.113, w: lerpW('spine', 'hips', 0.5), f: fold(0.015), s: 0.85 },
  ].map(r => ({ ...r, rx: r.rx * (r.y < 1.4 ? gir : 1), rz: r.rz * gir }));
  b.loft(T, S, { col: coat });
  // belt and skirt of the coat, open at the front
  b.loft([{ y: 1.085, rx: 0.168 * gir, rz: 0.121 * gir, w: lerpW('spine', 'hips', 0.6) }, { y: 1.08, rx: 0.176 * gir, rz: 0.129 * gir, w: lerpW('spine', 'hips', 0.6) }, { y: 1.035, rx: 0.176 * gir, rz: 0.129 * gir, w: B('hips') }, { y: 1.03, rx: 0.168 * gir, rz: 0.121 * gir, w: B('hips') }], S, { col: o.belt || 0x2a1c14 });
  const sk = [], N = Math.round(9 * hi), gap = o.dress ? 0 : 0.13;
  for (let i = 0; i <= N; i++) { const t = i / N, y = 1.05 + (hem - 1.05) * t, fl = (o.dress ? 0.105 : 0.066) * Math.min(1, (1.05 - hem) / 0.66), vent = a => o.dress ? 0 : Math.exp(-((a - Math.PI) ** 2) * 90) * Math.max(0, t - 0.18); sk.push({ y, rx: (0.172 + fl * Math.pow(t, 0.8)) * gir, rz: (0.130 + (fl + 0.02) * Math.pow(t, 0.8)) * gir, w: a => cw(a, Math.min(1, t * 2.2)), f: a => fold(0.24 * t, 11)(a) - 0.20 * vent(a), s: a => shade(0.62 * Math.sqrt(t))(a) * (1 - 0.15 * t) * (1 - 0.8 * vent(a)) }); }
  sk.push({ ...sk[N], y: hem + 0.004, rx: sk[N].rx * 0.97, rz: sk[N].rz * 0.97, s: 0.35 });
  b.loft(sk, Math.round(44 * hi), { a0: gap, a1: Math.PI * 2 - gap, col: o.dress || coat });
  if (gap) for (const s of [-1, 1]) b.tube([[s * 0.035, 1.44, 0.108], [s * 0.03, 1.25, 0.128 * gir], [s * 0.022, 1.05, 0.122 * gir]], 0.006, 4, _shade(coat, 0.6), t => lerpW('chest', 'spine', t));
  // legs and boots
  for (const [s, th, sh, ft] of [[1, 'thL', 'shL', 'ftL'], [-1, 'thR', 'shR', 'ftR']]) {
    const x = s * 0.092;
    b.loft([{ x, y: 0.98, rx: 0.088, rz: 0.095, w: B('hips') }, { x, y: 0.86, rx: 0.088, rz: 0.092, w: B(th) }, { x, y: 0.68, rx: 0.074, rz: 0.080, w: B(th) }, { x, y: 0.55, rx: 0.064, rz: 0.069, z: 0.005, w: lerpW(th, sh, 0.25) }, { x, y: 0.49, rx: 0.062, rz: 0.067, z: 0.007, w: lerpW(th, sh, 0.6) }, { x, y: 0.42, rx: 0.062, rz: 0.066, z: 0, w: B(sh) }, { x, y: 0.34, rx: 0.062, rz: 0.068, z: -0.008, w: B(sh) }], 12, { col: o.trousers || 0x2a2622 });
    b.loft([{ x, y: 0.385, rx: 0.074, rz: 0.078, z: -0.006, w: B(sh), s: 1.1 }, { x, y: 0.375, rx: 0.076, rz: 0.080, z: -0.006, w: B(sh) }, { x, y: 0.28, rx: 0.064, rz: 0.070, z: -0.012, w: B(sh) }, { x, y: 0.17, rx: 0.050, rz: 0.058, z: -0.012, w: B(sh) }, { x, y: 0.115, rx: 0.049, rz: 0.066, z: 0.002, w: lerpW(sh, ft, 0.5) }, { x, y: 0.085, rx: 0.049, rz: 0.10, z: 0.03, w: B(ft) }, { x, y: 0.05, rx: 0.050, rz: 0.132, z: 0.052, w: B(ft) }, { x, y: 0.018, rx: 0.052, rz: 0.138, z: 0.054, w: B(ft), s: 0.6 }, { x, y: 0.0, rx: 0.050, rz: 0.134, z: 0.054, w: B(ft), s: 0.4 }, { x, y: 0.0, rx: 0.001, rz: 0.001, z: 0.054, w: B(ft), s: 0.4 }], 14, { col: o.boots || 0x2c1c13 });
    // sleeve, cuff, hand
    const ua = s > 0 ? 'uaL' : 'uaR', fa = s > 0 ? 'faL' : 'faR', L = (y, X, rx, rz, w, e = {}) => ({ x: s * X, y, rx: rx, rz: rz, w, ...e });
    b.loft([L(1.468, 0.150, 0.040, 0.050, lerpW('chest', ua, 0.35)), L(1.452, 0.178, 0.062, 0.070, lerpW('chest', ua, 0.6)), L(1.41, 0.196, 0.064, 0.076, lerpW('chest', ua, 0.85)), L(1.33, 0.205, 0.056, 0.066, B(ua)), L(1.24, 0.214, 0.051, 0.059, B(ua), { f: fold(0.03, 6) }), L(1.18, 0.221, 0.050, 0.056, lerpW(ua, fa, 0.3), { s: 0.9 }), L(1.12, 0.228, 0.050, 0.055, lerpW(ua, fa, 0.75), { s: 0.92 }), L(1.04, 0.235, 0.047, 0.051, B(fa), { f: fold(0.03, 6) }), L(0.955, 0.243, 0.046, 0.050, B(fa)), L(0.95, 0.243, 0.053, 0.057, B(fa), { s: 1.15 }), L(0.90, 0.247, 0.055, 0.059, B(fa), { s: 1.15 }), L(0.90, 0.247, 0.030, 0.034, B(fa), { s: 0.3 })], 12, { col: coat });
    b.loft([L(0.915, 0.247, 0.024, 0.030, B(fa)), L(0.875, 0.249, 0.026, 0.038, B(fa)), L(0.835, 0.249, 0.024, 0.043, B(fa)), L(0.795, 0.245, 0.021, 0.038, B(fa), { z: 0.006 }), L(0.755, 0.240, 0.016, 0.028, B(fa), { z: 0.012 }), L(0.738, 0.238, 0.002, 0.004, B(fa), { z: 0.014 })], 10, { col: o.gloves || o.skin });
    b.loft([L(0.865, 0.246, 0.010, 0.012, B(fa), { z: 0.036 }), L(0.825, 0.240, 0.011, 0.013, B(fa), { z: 0.050 }), L(0.795, 0.236, 0.003, 0.003, B(fa), { z: 0.056 })], 7, { col: o.gloves || o.skin });
  }
  // neck and head with a modelled face
  const skin = o.skin; b.loft([{ y: 1.47, rx: 0.056, rz: 0.06, z: -0.012, w: B('neck') }, { y: 1.58, rx: 0.050, rz: 0.055, z: -0.006, w: lerpW('neck', 'head', 0.5) }], 12, { col: skin });
  {
    const R = [], n = Math.round(20 * hi), g = (a, y, a0, y0, sa, sy) => { let d = a - a0; if (d > Math.PI) d -= 6.2832; return Math.exp(-(d * d) / (sa * sa) - (y - y0) ** 2 / (sy * sy)); };
    for (let i = 0; i <= n; i++) {
      const t = i / n, ph = t * Math.PI, y = 1.688 + Math.cos(ph) * 0.122, r = Math.pow(Math.sin(ph), 0.72), jaw = y < 1.66 ? 1 - (1.66 - y) * 1.9 : 1;
      R.push({ y, rx: Math.max(0.001, 0.077 * r * jaw), rz: Math.max(0.001, 0.096 * r * (y < 1.66 ? 1 - (1.66 - y) * 0.7 : 1)), z: 0.012 + (y < 1.66 ? (1.66 - y) * 0.16 : 0), w: B('head'),
        f: a => { const q = (c, h, sa, sy) => g(a, y, c, h, sa, sy) + g(a, y, c + 6.2832, h, sa, sy) + (c ? g(a, y, 6.2832 - c, h, sa, sy) : 0); return 1 + 0.24 * q(0, 1.662, 0.15, 0.013) + 0.13 * q(0, 1.688, 0.11, 0.022) - 0.10 * q(0.40, 1.698, 0.22, 0.013) + 0.05 * q(0.36, 1.720, 0.34, 0.010) + 0.05 * q(0, 1.625, 0.24, 0.010) + 0.07 * q(0, 1.588, 0.26, 0.014) + 0.03 * q(0.7, 1.665, 0.25, 0.018) + 0.13 * q(1.62, 1.685, 0.10, 0.024); },
        c: a => { const d = Math.min(a, 6.2832 - a); if (Math.abs(y - 1.698) < 0.008 && Math.abs(d - 0.40) < 0.13) return Math.abs(d - 0.40) < 0.065 ? 0x0c0806 : 0xd8ccb8; if (Math.abs(y - 1.722) < 0.007 && Math.abs(d - 0.40) < 0.22) return o.hair; if (Math.abs(y - 1.627) < 0.008 && d < 0.26) return _shade(skin, 0.62); if (o.beard && y < 1.655 && d < 1.7 && !(Math.abs(y - 1.627) < 0.008 && d < 0.2)) return o.hair; return skin; },
        s: a => 1 - 0.30 * (g(a, y, 0.40, 1.700, 0.24, 0.016) + g(a, y, 5.883, 1.700, 0.24, 0.016)) });
    }
    b.loft(R, Math.round(28 * hi), {});
    // hair shell: back and crown, or long
    const H = []; for (let i = 0; i <= 9; i++) { const t = i / 9, ph = t * Math.PI * 0.66, y = 1.694 + Math.cos(ph) * 0.132; H.push({ y, rx: Math.max(0.001, 0.085 * Math.pow(Math.sin(ph), 0.7)), rz: Math.max(0.001, 0.104 * Math.pow(Math.sin(ph), 0.7)), z: 0.004, w: B('head'), dy: a => Math.cos(a) > 0.2 ? Math.max(0, 1.735 - y) * Math.min(1, (Math.cos(a) - 0.2) * 2.4) : 0, f: a => 1 + 0.02 * Math.sin(a * 13), s: a => 0.8 + 0.2 * Math.sin(a * 17) }); }
    if (o.long) H.push({ y: 1.58, rx: 0.082, rz: 0.07, z: -0.035, w: B('head'), dy: a => Math.cos(a) > 0.0 ? 0.155 * Math.min(1, Math.cos(a) * 2.6) : 0 }, { y: 1.48, rx: 0.07, rz: 0.05, z: -0.06, w: lerpW('head', 'chest', 0.6), dy: a => Math.cos(a) > 0.0 ? 0.25 * Math.min(1, Math.cos(a) * 2.6) : 0 });
    b.loft(H, 24, { col: o.hair });
  }
  const hatc = o.hatColor || 0x2c2520;
  if (o.hat === 'brim') { // wide felt brim, pinched crown, slight tilt
    const tilt = (a) => Math.cos(a) * -0.022 + Math.abs(Math.sin(a)) ** 3 * 0.026 - 0.012, y = 1.752, R = o.brimR || 0.215, wv = a => 1 + 0.015 * Math.sin(a * 3 + 1);
    b.loft([{ y: y + 0.008, rx: 0.086, rz: 0.104, w: B('head') }, { y: y + 0.010, rx: R * 0.75, rz: R * 0.80, w: B('head'), dy: a => tilt(a) * 0.45 }, { y: y + 0.004, rx: R, rz: R * 1.05, w: B('head'), dy: tilt, f: wv }, { y: y - 0.004, rx: R * 1.005, rz: R * 1.055, w: B('head'), dy: tilt, f: wv, s: 0.7 }, { y: y - 0.004, rx: R * 0.7, rz: R * 0.75, w: B('head'), dy: a => tilt(a) * 0.4, s: 0.5 }, { y: y - 0.003, rx: 0.082, rz: 0.10, w: B('head'), s: 0.35 }].reverse().map(e => ({ ...e })), 36, { col: hatc });
    b.loft([{ y: y + 0.108, rx: 0.001, rz: 0.001, w: B('head'), s: 0.75 }, { y: y + 0.106, rx: 0.030, rz: 0.056, w: B('head'), s: 0.75 }, { y: y + 0.122, rx: 0.056, rz: 0.076, w: B('head'), dy: a => Math.cos(a) * -0.012, f: a => 1 - 0.14 * Math.exp(-((Math.abs(((a + 3.1416) % 6.2832) - 3.1416) - 0.6) ** 2) * 14) }, { y: y + 0.104, rx: 0.073, rz: 0.092, w: B('head'), dy: a => Math.cos(a) * -0.010, f: a => 1 - 0.10 * Math.exp(-((Math.abs(((a + 3.1416) % 6.2832) - 3.1416) - 0.6) ** 2) * 14) }, { y: y + 0.040, rx: 0.083, rz: 0.102, w: B('head') }, { y: y + 0.038, rx: 0.087, rz: 0.106, w: B('head'), c: o.band || 0x6a2a1c }, { y: y + 0.012, rx: 0.089, rz: 0.107, w: B('head'), c: o.band || 0x6a2a1c }, { y: y + 0.006, rx: 0.088, rz: 0.106, w: B('head') }], 30, { col: hatc });
  } else if (o.hat === 'cap') {
    b.loft([{ y: 1.838, rx: 0.001, rz: 0.001, w: B('head') }, { y: 1.832, rx: 0.07, rz: 0.085, z: 0.005, w: B('head') }, { y: 1.805, rx: 0.106, rz: 0.125, z: 0.012, w: B('head') }, { y: 1.775, rx: 0.100, rz: 0.120, z: 0.008, w: B('head') }, { y: 1.755, rx: 0.087, rz: 0.106, w: B('head'), s: 0.8 }], 22, { col: hatc });
    b.loft([{ y: 1.764, rx: 0.075, rz: 0.10, w: B('head') }, { y: 1.748, rx: 0.088, rz: 0.165, w: B('head') }, { y: 1.744, rx: 0.075, rz: 0.10, w: B('head'), s: 0.5 }], 12, { a0: -0.9, a1: 0.9, col: hatc });
  } else if (o.hat === 'hood') {
    const op = a => { const d = Math.abs(((a + 3.1416) % 6.2832) - 3.1416); return d; }; const HH = [[1.845, 0.001, 0.001, -0.02], [1.835, 0.05, 0.07, -0.02], [1.80, 0.092, 0.112, -0.018], [1.74, 0.106, 0.128, -0.014], [1.66, 0.108, 0.128, -0.014], [1.58, 0.105, 0.118, -0.012], [1.50, 0.135, 0.115, -0.005], [1.44, 0.20, 0.135, 0], [1.37, 0.222, 0.148, 0]];
    b.loft(HH.map(([y, rx, rz, z], i) => ({ y, rx, rz, z, w: y > 1.6 ? B('head') : y > 1.52 ? lerpW('chest', 'head', 0.5) : B('chest'), f: fold(i > 5 ? 0.03 : 0.01) })), 26, { a0: 0.72, a1: 5.563, col: o.wrap }); b.loft([[1.52, 0.10, 0.095], [1.47, 0.16, 0.115], [1.41, 0.21, 0.135], [1.33, 0.225, 0.150]].map(([y, rx, rz]) => ({ y, rx, rz, w: B('chest'), f: fold(0.03) })), 24, { col: o.wrap });
  } else if (o.hat === 'wrap') { const R = []; for (let i = 0; i <= 10; i++) { const t = i / 10, a = t * Math.PI * 0.62; R.push({ y: 1.735 + Math.cos(a) * 0.115, rx: Math.max(0.001, 0.112 * Math.sin(a) ** 0.8), rz: Math.max(0.001, 0.128 * Math.sin(a) ** 0.8), z: -0.006, w: B('head'), dy: q => Math.cos(q) * 0.022 * t, s: i % 2 ? 0.72 : 1 }); } b.loft(R, 22, { col: o.wrap }); }
  // collar and scarf
  if (o.collar) b.loft([{ y: 1.475, rx: 0.098, rz: 0.088, z: -0.012, w: B('chest') }, { y: 1.545, rx: 0.103, rz: 0.098, z: -0.016, w: lerpW('chest', 'neck', 0.4) }, { y: 1.605, rx: 0.112, rz: 0.108, z: -0.026, dy: a => Math.max(0, -Math.cos(a)) * 0.05, w: lerpW('chest', 'neck', 0.4) }, { y: 1.602, rx: 0.122, rz: 0.118, z: -0.026, dy: a => Math.max(0, -Math.cos(a)) * 0.05, w: lerpW('chest', 'neck', 0.4), s: 0.85 }, { y: 1.53, rx: 0.128, rz: 0.115, z: -0.016, w: B('chest') }, { y: 1.465, rx: 0.150, rz: 0.108, z: -0.014, w: B('chest') }], 24, { a0: 0.62, a1: 5.663, col: coat });
  if (o.scarf) {
    for (let k = 0; k < 3; k++) { const p = []; for (let i = 0; i <= 18; i++) { const a = i / 18 * 6.2832; p.push([Math.sin(a) * (0.086 + k * 0.006), 1.505 + k * 0.026 + Math.sin(a * 2 + k) * 0.007 - Math.cos(a) * 0.016, Math.cos(a) * (0.084 + k * 0.004) - 0.004]); } b.tube(p, 0.021, 7, _shade(o.scarf, 1 - k * 0.08), lerpW('chest', 'neck', 0.4)); }
    const W = 0.075; b.loft([0, 1, 2, 3, 4, 5, 6].map(i => { const t = i / 6; return { x: 0.055 + t * 0.045 + Math.sin(t * 5) * 0.008, y: 1.52 - t * 0.47, z: -0.135 - Math.sin(t * 2.4) * 0.075, rx: W * (0.55 + 0.45 * t), rz: 0.008, w: t < 0.15 ? B('chest') : lerpW('scarf', 'cBL', Math.max(0, t - 0.7) * 0.4), s: a => 0.72 + 0.28 * Math.cos(a * 2 + i), f: a => 1 + 0.06 * Math.sin(a * 5 + i) }; }), 12, { col: o.scarf });
  }
  if (o.shawl) b.loft([[1.50, 0.10, 0.092], [1.45, 0.19, 0.118], [1.38, 0.238, 0.142], [1.26, 0.262, 0.165], [1.12, 0.268, 0.178]].map(([y, rx, rz], i) => ({ y, rx, rz, w: B('chest'), dy: a => -0.10 * Math.max(0, -Math.cos(a)) * i / 4, f: fold(0.035 * i / 2), s: a => shade(0.3)(a) })), 28, { col: o.shawl });
  if (o.apron) b.loft([[1.32, 0.150], [1.10, 0.160], [0.85, 0.20], [0.60, 0.235]].map(([y, r], i) => ({ y, rx: r * gir + 0.02, rz: (r * 0.80 + 0.030) * gir, w: a => i < 2 ? B('spine') : cw(a < 0 ? a + 6.2832 : a, 0.8) })), 10, { a0: -0.95, a1: 0.95, col: o.apron });
  // cape over the shoulders (player)
  if (o.cape) b.loft([[1.475, 0.108, 0.090, -0.012], [1.452, 0.182, 0.108, -0.012], [1.405, 0.250, 0.132, -0.012], [1.32, 0.278, 0.158, -0.014], [1.20, 0.290, 0.182, -0.018], [1.195, 0.280, 0.172, -0.018]].map(([y, rx, rz, z], i) => ({ y, rx, rz, z, w: i > 2 ? a => { const s = Math.sin(a), k = Math.min(0.45, Math.max(0, Math.abs(s) - 0.35)); return [[ID.chest, 1 - k], [s > 0 ? ID.uaL : ID.uaR, k]]; } : B('chest'), f: fold(0.022 * i, 8), s: i === 5 ? 0.35 : a => shade(0.07 * i)(a) })), 34, { a0: 0.30, a1: 5.983, col: _shade(coat, 1.12) });
  if (o.satchel) {
    const box = (x, y, z, w, h, d, c, W) => { for (const [k, sg] of [[0, 0]]) b.loft([{ x, y: y + h, z, rx: 0.001, rz: 0.001, w: W }, { x, y: y + h, z, rx: w, rz: d, w: W, f: sq }, { x, y: y + h * 0.4, z, rx: w * 1.05, rz: d * 1.05, w: W, f: sq }, { x, y, z, rx: w, rz: d, w: W, f: sq, s: 0.6 }, { x, y, z, rx: 0.001, rz: 0.001, w: W, s: 0.4 }], 20, { col: c }); }, sq = a => 1 / Math.pow(Math.abs(Math.cos(a)) ** 5 + Math.abs(Math.sin(a)) ** 5, 0.2);
    box(-0.265, 0.80, -0.03, 0.052, 0.24, 0.155, 0x5a3520, B('hips')); box(-0.278, 0.90, -0.03, 0.050, 0.145, 0.162, 0x6a4028, B('hips'));
    const st = []; for (let i = 0; i <= 10; i++) { const t = i / 10; st.push([0.13 - t * 0.38, 1.478 - t * 0.44, 0.10 + Math.sin(t * 3.14) * 0.075 - t * 0.05]); } b.tube(st, 0.014, 6, 0x4a2a18, t => lerpW('chest', 'hips', t)); b.tube(st.map(p => [p[0], p[1], -p[2] - 0.075]), 0.014, 6, 0x4a2a18, t => lerpW('chest', 'hips', t));
  }
  if (o.basket) b.loft([{ x: 0, y: 1.02, z: 0.30, rx: 0.001, rz: 0.001, w: B('chest'), s: 0.5 }, { x: 0, y: 1.02, z: 0.30, rx: 0.15, rz: 0.12, w: B('chest'), s: 0.6 }, { x: 0, y: 1.10, z: 0.30, rx: 0.19, rz: 0.15, w: B('chest') }, { x: 0, y: 1.18, z: 0.30, rx: 0.20, rz: 0.16, w: B('chest'), s: 0.8 }, { x: 0, y: 1.17, z: 0.30, rx: 0.17, rz: 0.13, w: B('chest'), c: o.basket }, { x: 0, y: 1.23, z: 0.30, rx: 0.08, rz: 0.06, w: B('chest'), c: o.basket }, { x: 0, y: 1.24, z: 0.30, rx: 0.001, rz: 0.001, w: B('chest'), c: o.basket }].reverse(), 16, { col: 0x8a6840 });
  return b.geometry();
}
function _shade(c, k) { return new THREE.Color(c).multiplyScalar(k); }

let MAT = null;
export function personMaterial(T) { return MAT ||= patch(new THREE.MeshStandardMaterial({ map: T.cloth.map, normalMap: T.cloth.normalMap, normalScale: new THREE.Vector2(0.5, 0.5), roughness: 0.86, vertexColors: true, side: THREE.DoubleSide }), { key: 'person', wrap: '0.30' }); }

const damp = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt));
export class Person {
  constructor(opts, T) {
    this.bones = J.map(([n, p, x, y, z]) => { const b = new THREE.Bone(); b.name = n; const q = p < 0 ? [0, 0, 0] : J[p].slice(2); b.position.set(x - q[0], y - q[1], z - q[2]); return b; });
    J.forEach((j, i) => { if (j[1] >= 0) this.bones[j[1]].add(this.bones[i]); });
    this.b = Object.fromEntries(J.map((j, i) => [j[0], this.bones[i]]));
    this.mesh = new THREE.SkinnedMesh(bodyGeometry(opts), personMaterial(T)); this.mesh.add(this.bones[0]); this.mesh.bind(new THREE.Skeleton(this.bones));
    this.mesh.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 0.95, 0), 1.25); this.mesh.castShadow = this.mesh.receiveShadow = true;
    this.b.head.scale.setScalar(1.08); this.b.head.position.y -= 0.022; const h = opts.height || 1; this.mesh.scale.setScalar(h);
    this.h = h; this.phase = Math.random() * 6.28; this.t = Math.random() * 60; this.speed = 0; this.turn = 0; this.lean = 0; this.tail = [0, 0]; this.look = 0; this.act = opts.act || 'free'; this.reach = 0; this.step = 0; this.carry = opts.basket ? 1 : 0; this._ls = 0;
  }
  /** speed m/s; turn rad/s; advances and writes the pose. */
  pose(dt, speed, turn = 0, grade = 0) {
    const b = this.b, sp = this.speed = damp(this.speed, speed, 12, dt); this.t += dt; this.turn = damp(this.turn, turn, 8, dt);
    const m = Math.min(1, sp / 1.6), run = THREE.MathUtils.smoothstep(sp, 2.6, 4.6);
    const cyc = THREE.MathUtils.lerp(1.02 + 0.28 * Math.min(sp, 2.4), 2.65, run) * this.h; // metres per full cycle
    this.phase += dt * sp / cyc * 6.28318; const ph = this.phase;
    const A = m * THREE.MathUtils.lerp(0.30 + 0.07 * Math.min(sp, 2.4), 0.60, run), br = Math.sin(this.t * 1.5);
    const accel = THREE.MathUtils.clamp((sp - this._ls) / Math.max(dt, 1e-3), -8, 8); this._ls = sp; this.lean = damp(this.lean, m * 0.035 + run * 0.17 + accel * 0.012 + grade * 0.10, 6, dt);
    const leg = (th, sh, ft, p) => {
      const s = Math.sin(p), c = Math.cos(p), swing = Math.max(0, c);
      th.rotation.x = -(A * s + 0.05 * m + run * 0.18) - Math.max(0, grade) * m * swing * 0.35; const kn = m * (0.10 + (0.78 + run * 0.75) * swing * (0.55 + 0.45 * Math.cos(p + 0.5)) + run * 0.18 + 0.10 * Math.max(0, s)); sh.rotation.x = kn;
      ft.rotation.x = -th.rotation.x * 0.55 - kn * 0.55 + m * (0.42 * Math.max(0, -Math.sin(p + 0.55)) - 0.14 * Math.max(0, s)) + run * 0.12; return s;
    };
    const sL = leg(b.thL, b.shL, b.ftL, ph), sR = leg(b.thR, b.shR, b.ftR, ph + Math.PI);
    b.thL.rotation.z = 0.02 + (1 - m) * 0.045; b.thR.rotation.z = -0.02 - (1 - m) * 0.045; b.ftL.rotation.y = 0.12; b.ftR.rotation.y = -0.12;
    const st = Math.floor(ph / Math.PI); this.stepped = st !== this.step && sp > 0.3; this.step = st;
    const drop = 0.93 * (1 - Math.cos(A * 0.72)) + run * 0.03; b.hips.position.y = 0.96 - drop + (0.5 + 0.5 * Math.cos(ph * 2)) * -0.018 * m + run * 0.055 * Math.abs(Math.cos(ph)) + br * 0.002; // passing pose is highest
    b.hips.position.x = Math.cos(ph) * -0.016 * m * (1 - run) + (1 - m) * Math.sin(this.t * 0.42) * 0.012; b.hips.position.z = 0;
    b.hips.rotation.set(this.lean * 0.35, -Math.sin(ph) * 0.09 * m, Math.cos(ph) * 0.035 * m + (1 - m) * Math.sin(this.t * 0.42) * 0.02);
    b.spine.rotation.set(this.lean * 0.5 + br * 0.008, Math.sin(ph) * 0.09 * m, -Math.cos(ph) * 0.03 * m - this.turn * 0.022 * m); b.chest.rotation.set(this.lean * 0.3 + 0.03, Math.sin(ph) * 0.09 * m, -this.turn * 0.018 * m);
    b.neck.rotation.set(-this.lean * 0.45, 0, 0); b.head.rotation.set(-this.lean * 0.5 + 0.03 + Math.sin(this.t * 0.7) * 0.015, -Math.sin(ph) * 0.05 * m + THREE.MathUtils.clamp(this.look, -0.9, 0.9), this.turn * 0.02);
    const sw = m * (0.30 + run * 0.55), el = 0.16 + m * 0.12 + run * 1.15; // arms counter-swing
    b.uaL.rotation.set(sR * -sw + run * 0.15, 0, 0.10 + run * 0.06 + br * 0.008); b.uaR.rotation.set(sL * -sw + run * 0.15, 0, -0.10 - run * 0.06 - br * 0.008);
    b.faL.rotation.set(-el - Math.max(0, sR) * 0.25 * m, 0, 0); b.faR.rotation.set(-el - Math.max(0, sL) * 0.25 * m, 0, 0);
    if (this.carry) for (const [u, f, s] of [[b.uaL, b.faL, 1], [b.uaR, b.faR, -1]]) { u.rotation.set(-0.42, 0, s * 0.10); f.rotation.set(-1.15, 0, s * -0.45); }
    if (this.act === 'work') { const w = this.t * 1.7; b.uaL.rotation.set(-0.55 + Math.sin(w) * 0.12, 0, 0.12); b.faL.rotation.set(-0.95 + Math.cos(w * 1.3) * 0.18, 0, -0.25); b.uaR.rotation.set(-0.6 + Math.cos(w * 0.8) * 0.15, 0, -0.12); b.faR.rotation.set(-0.9 + Math.sin(w * 1.1) * 0.25, 0, 0.25); b.chest.rotation.x = 0.13; b.head.rotation.x = 0.2 + Math.sin(this.t * 0.35) * 0.18; }
    if (this.act === 'talk') { const g = Math.max(0, Math.sin(this.t * 0.55 + this.phase)); b.uaR.rotation.x = -0.5 * g; b.uaR.rotation.z = -0.22; b.faR.rotation.set(-0.35 - 1.1 * g + Math.sin(this.t * 4) * 0.12 * g, 0, 0.2); b.head.rotation.x += Math.sin(this.t * 2.2) * 0.05; }
    if (this.act === 'browse') { b.chest.rotation.x = 0.16; b.head.rotation.set(0.26, Math.sin(this.t * 0.4) * 0.35, 0); b.uaR.rotation.set(-0.35 - 0.25 * Math.sin(this.t * 0.6), 0, -0.1); b.faR.rotation.set(-0.8, 0, 0.2); }
    if (this.act === 'sit') { b.hips.position.y = 0.55; b.hips.position.z = -0.02; for (const [t, s, f] of [[b.thL, b.shL, b.ftL], [b.thR, b.shR, b.ftR]]) { t.rotation.x = -1.42; s.rotation.x = 1.40; f.rotation.x = 0; } b.uaL.rotation.x = b.uaR.rotation.x = -0.35; b.faL.rotation.x = b.faR.rotation.x = -0.75; b.spine.rotation.x = 0.1; }
    if (this.reach > 0.001) { const k = this.reach; for (const [u, f, s] of [[b.uaL, b.faL, 1], [b.uaR, b.faR, -1]]) { u.rotation.x += (-0.95 - u.rotation.x) * k; f.rotation.x += (-0.62 - f.rotation.x) * k; f.rotation.z = -s * 0.2 * k; } }
    // coat tails: pushed by thighs, dragged by speed, lagging on turns
    this.tail[0] = damp(this.tail[0], m * 0.10 + run * 0.42 + accel * 0.02, 5, dt); this.tail[1] = damp(this.tail[1], this.turn * 0.05, 4, dt); const fl = Math.sin(this.t * 7 + ph) * 0.05 * run + Math.sin(this.t * 1.3) * 0.012, dr = this.tail[0];
    const sit = this.act === 'sit', tl = b.thL.rotation.x, tr = b.thR.rotation.x, hx = b.hips.rotation.x;
    b.cFL.rotation.set(sit ? -1.1 : Math.min(dr * 0.35, tl * 0.72) - hx, 0, 0.03 + this.tail[1]); b.cFR.rotation.set(sit ? -1.1 : Math.min(dr * 0.35, tr * 0.72) - hx, 0, -0.03 + this.tail[1]);
    b.cBL.rotation.set(sit ? -0.4 : Math.max(dr * 0.8, tl * 0.75 + 0.02) + fl - hx * 0.5, 0, 0.03 + this.tail[1]); b.cBR.rotation.set(sit ? -0.4 : Math.max(dr * 0.8, tr * 0.75 + 0.02) - fl - hx * 0.5, 0, -0.03 + this.tail[1]);
    b.scarf.rotation.set(dr * 1.9 + Math.sin(this.t * 5.3) * (0.03 + run * 0.12) + this.lean * 0.4, 0, this.tail[1] * 1.6 + Math.sin(this.t * 3.7) * (0.03 + 0.06 * m));
  }
}
export const PLAYER = { coat: 0x5b6a6c, belt: 0x4a2c1a, trousers: 0x3a3632, boots: 0x55351f, gloves: 0x4a3020, skin: 0xb07a58, hair: 0x4a3020, hat: 'brim', hatColor: 0x54463a, band: 0x9a3f24, brimR: 0.225, collar: true, cape: true, scarf: 0xa83c26, satchel: true, hem: 0.33, detail: 1.5 };
