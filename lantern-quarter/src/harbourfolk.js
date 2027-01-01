// The people of the Old Harbour: a deckhand swabbing the deck, an old sailor with his pipe on the hatch, the mate counting what has come ashore, and a few going by.
import * as THREE from '../vendor/three.module.js';
import { ease, tool } from './hands.js';
import { join, lathe, mesh, rod } from './wares.js';
import { employ } from './keep.js';
import { SHIP, addCollider, rng, shipDeck } from './layout.js';
import { randomLook } from './person.js';

const PI = Math.PI, TAU = PI * 2, V = THREE.Vector3, a = new V(), b = new V(), c = new V(), UP = new V(0, 1, 0), wait = (d, o) => ({ d, ...o }), mix = (x, y, t) => x + (y - x) * t, clamp = (v, l, h) => Math.max(l, Math.min(h, v));
/** The strip of deck he swabs, between the main mast and the hatch, and where his bucket stands. */
export const SWAB = { x0: -27.15, x1: -23.75, z: 110.0, pail: [-28.0, 110.05] };

export function harbourFolk(crowd) {
  const H = crowd.habits, r = rng(9341), look = (as, o) => ({ ...randomLook(r, [as]), coat: 0, hat: undefined, act: 'listen', ...o }), add = (o, x, z, yaw) => { const p = crowd.add(o, x, z, yaw); p.fixed = p.solid = true; return p; };
  const D = add(look('finn', { hat: 'cap', tint: 0x9aa4ac }), SWAB.x1, SWAB.z, -PI / 2); H.give(D, s => swabbing(H, s));
  const P = add(look('karl', { hat: 'cap', act: 'sit', height: 0.97 }), SHIP.x + 1.17, 114.62, PI / 2); H.give(P, s => H.pipe(s));
  const M = add(look('hugo', { coat: 0x2a3038, hat: 'cap' }), -10.75, 120.95, -PI / 2 - 0.12); employ(H, M, 'write', 2);
  crowd.lay({ ha: [0, 88.6, 0.9], hb: [0, 97.4, 0.8], hc: [-4.5, 106.6, 1.2], hd: [-15.6, 108.4, 0.9], he: [-15.4, 124.6, 1.0], hf: [9.5, 107.4, 1.2], hg: [18.6, 106.8, 1.2] }, [['ha', 'hb'], ['hb', 'hc'], ['hb', 'hf'], ['hc', 'hf'], ['hc', 'hd'], ['hd', 'he'], ['hf', 'hg']]);
  const walk = [['hc', 'hd', -7, 107], ['he', 'hd', -15.2, 121], ['hf', 'hc', 6, 107]].map(([m, n, x, z]) => { const p = crowd.add(randomLook(r), x, z, 0); Object.assign(p, { solid: true, walk: r.range(0.95, 1.25), vx: 0, vz: 0, pause: 0, stuck: 0 }); crowd.route(p, m, n); return p; });
  return crowd.harbour = { D, P, M, walk };
}

// ---------------------------------------------------------------- the swab
const LEN = 1.38, COLLAR = 0.15, HANG = 0.235, WATER = 0.20, STRANDS = 46, SEG = 7, RING = 5;
const pole = () => mesh(join([rod([[0, 0.13, 0], [0.002, 0.7, 0], [0, LEN, 0]], 0.0135, 0xa08458, 10, 12), rod([[0, COLLAR - 0.018, 0], [0, COLLAR + 0.055, 0]], u => 0.030 - 0.012 * u, 0xa89c80, 14, 5), ...[0.012, 0.022, 0.032].map(y => rod([[0, COLLAR + y, 0], [0, COLLAR + y + 0.008, 0]], 0.0295 - y * 0.16, 0x6a5a3c, 14, 2))]), 'matte', true);
const bucket = () => { const g = new THREE.Group(), w = 0x6a5038; g.add(mesh(join([lathe([[0.001, 0.014], [0.128, 0.014], [0.130, 0], [0.140, 0], [0.172, 0.30], [0.160, 0.30], [0.132, 0.02]], 28, (u, v) => [w, 0x3a2c20, 0.3 + 0.3 * Math.sin(Math.floor(v * 14) * 2.4)]), ...[[0.05, 0.1465], [0.23, 0.1655]].map(([y, k]) => lathe([[k, y], [k + 0.003, y], [k + 0.006, y + 0.028], [k + 0.003, y + 0.028]], 28, 0x2c2a28)), rod(Array.from({ length: 17 }, (_, i) => { const t = PI * i / 16; return [0.176 * Math.cos(t), 0.275 - 0.055 * Math.sin(t), 0.190 * Math.sin(t)]; }), 0.005, 0x2c2a28, 7, 32), ...[-1, 1].map(s => rod([[s * 0.162, 0.275, 0], [s * 0.186, 0.275, 0]], 0.009, 0x2c2a28, 8, 2))]), 'matte', true)); const t = mesh(lathe([[0.001, 0.0005], [0.158, 0]], 28, 0x1a211f), 'wet'); t.position.y = WATER; g.add(t); return g; };
/** The head of the swab: every strand is fast at the collar, and its end is dragged over the boards behind it. Off the boards they hang. */
class Head {
  constructor(r) {
    const n = STRANDS * (SEG + 1) * RING, idx = [], g = this.g = new THREE.BufferGeometry(), C = new Float32Array(n * 3), k = new THREE.Color(); this.P = new Float32Array(n * 3); this.N = new Float32Array(n * 3);
    this.l = Array.from({ length: STRANDS }, (_, i) => { const t = i * 2.39996, R = Math.sqrt((i + 0.5) / STRANDS); return { t, R, len: HANG * r.range(0.86, 1.06), w: r.range(0.0042, 0.0056), h: 0.005 + 0.010 * r.range(0, 1), x: 0, z: 0, bow: r.range(-0.03, 0.03), on: false }; });
    for (let i = 0; i < STRANDS; i++) { k.set([0x9a927e, 0x867e6a, 0xa69c84][i % 3]); for (let s = 0; s <= SEG; s++) for (let j = 0; j < RING; j++) { const o = (i * (SEG + 1) + s) * RING + j, m = 1 - 0.45 * s / SEG; C[o * 3] = k.r * m; C[o * 3 + 1] = k.g * m; C[o * 3 + 2] = k.b * m; if (s < SEG) { const e = (i * (SEG + 1) + s) * RING + (j + 1) % RING; idx.push(o, e, o + RING, e, e + RING, o + RING); } } }
    g.setAttribute('position', new THREE.BufferAttribute(this.P, 3)); g.setAttribute('normal', new THREE.BufferAttribute(this.N, 3)); g.setAttribute('color', new THREE.BufferAttribute(C, 3)); g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(n * 2), 2)); g.setIndex(idx); g.own = true; this.o = mesh(g, 'matte', true); this.o.frustumCulled = false;
  }
  /** top: the collar, d: the way up the pole, floor: the boards under it, in: the middle and the inside of the bucket when it is over that. */
  lay(top, d, floor, dt, pail) {
    const up = top.y - floor, lie = 1 - ease((up - 0.16) / 0.10), e1 = b.set(1, 0, 0).addScaledVector(d, -d.x).normalize().clone(), e2 = c.crossVectors(d, e1).clone(); let o = 0;
    for (const s of this.l) {
      const cs = Math.cos(s.t), sn = Math.sin(s.t), rx = 0.020 * s.R, sx = top.x + (e1.x * cs + e2.x * sn) * rx, sy = top.y + (e1.y * cs + e2.y * sn) * rx, sz = top.z + (e1.z * cs + e2.z * sn) * rx, far = Math.sqrt(Math.max(0.0004, s.len * s.len - up * up)) * 0.94;
      if (!s.on) { s.on = true; s.x = top.x + cs * far; s.z = top.z + sn * far; }
      { // drawn along when it is taut, pushed out by its neighbours when they all lie in one heap
        const mx = top.x + cs * far * 0.55, mz = top.z + sn * far * 0.55, f = 1 - Math.exp(-1.6 * dt); s.x += (mx - s.x) * f * lie; s.z += (mz - s.z) * f * lie; let x = s.x - top.x, z = s.z - top.z, l = Math.hypot(x, z); if (l > far) { s.x = top.x + x * far / l; s.z = top.z + z * far / l; }
        const h = (1 - lie) * (1 - Math.exp(-11 * dt)), q = 0.030 + 0.05 * s.R; s.x += (top.x + cs * q * s.R - s.x) * h; s.z += (top.z + sn * q * s.R - s.z) * h;
      }
      const base = pail ? floor + 0.03 : floor; if (pail) { const x = s.x - pail.x, z = s.z - pail.z, l = Math.hypot(x, z), R = 0.118; if (l > R && top.y < floor + 0.5) { s.x = pail.x + x * R / l; s.z = pail.z + z * R / l; } }
      const l = Math.hypot(s.x - top.x, s.z - top.z), ey = Math.max(base + s.h, top.y - Math.sqrt(Math.max(0, s.len * s.len - l * l))), out = mix(0.25, 0.42, lie), mx = mix(sx, s.x, out) + (s.z - sz) * s.bow * 4, mz = mix(sz, s.z, out) - (s.x - sx) * s.bow * 4, my = mix(mix(sy, ey, 0.5), ey + 0.010, lie * 0.85);
      let px = 0, py = 0, pz = 0; for (let i = 0; i <= SEG; i++) { const t = i / SEG, A = (1 - t) * (1 - t), B = 2 * t * (1 - t), D = t * t, x = A * sx + B * mx + D * s.x, y = A * sy + B * my + D * ey, z = A * sz + B * mz + D * s.z, tx = 2 * (1 - t) * (mx - sx) + 2 * t * (s.x - mx), ty = 2 * (1 - t) * (my - sy) + 2 * t * (ey - my), tz = 2 * (1 - t) * (mz - sz) + 2 * t * (s.z - mz), L = Math.hypot(tx, ty, tz) || 1; a.set(tx / L, ty / L, tz / L); b.set(-sn, 0, cs).addScaledVector(a, sn * a.x - cs * a.z); if (b.lengthSq() < 1e-4) b.set(a.y, -a.x, 0); b.normalize(); c.crossVectors(a, b); const w = s.w * (0.9 + 0.25 * t);
        for (let j = 0; j < RING; j++) { const g = j / RING * TAU, C = Math.cos(g), S = Math.sin(g), nx = b.x * C + c.x * S, ny = b.y * C + c.y * S, nz = b.z * C + c.z * S; this.P[o] = x + nx * w; this.P[o + 1] = y + ny * w; this.P[o + 2] = z + nz * w; this.N[o] = nx; this.N[o + 1] = ny; this.N[o + 2] = nz; o += 3; } }
    }
    this.g.attributes.position.needsUpdate = this.g.attributes.normal.needsUpdate = true;
  }
}
/** The wet he leaves behind: it darkens and shines where the swab has been, and dries again. */
class Wet {
  constructor() {
    const x0 = SWAB.x0 - 1.0, x1 = SWAB.x1 + 0.35, z0 = SWAB.z - 0.95, z1 = SWAB.z + 0.95, nx = this.nx = 96, nz = this.nz = 40; Object.assign(this, { x0, z0, sx: (x1 - x0) / nx, sz: (z1 - z0) / nz }); const P = [], C = [], I = []; for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) { const z = z0 + j * this.sz; P.push(x0 + i * this.sx, shipDeck(z) + 0.0035, z); C.push(1, 1, 1, 0); if (i < nx && j < nz) { const o = j * (nx + 1) + i; I.push(o, o + nx + 1, o + 1, o + 1, o + nx + 1, o + nx + 2); } }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('color', this.c = new THREE.Float32BufferAttribute(C, 4)); g.setIndex(I); g.computeVertexNormals(); this.o = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: 0x0b0a0a, vertexColors: true, transparent: true, depthWrite: false, roughness: 0.16, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 })); this.o.renderOrder = 1; this.o.receiveShadow = true;
  }
  at(x, z, k) { const R = 0.20, i0 = Math.max(0, Math.ceil((x - R - this.x0) / this.sx)), i1 = Math.min(this.nx, Math.floor((x + R - this.x0) / this.sx)), j0 = Math.max(0, Math.ceil((z - R - this.z0) / this.sz)), j1 = Math.min(this.nz, Math.floor((z + R - this.z0) / this.sz)), A = this.c.array; for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) { const d = Math.hypot(this.x0 + i * this.sx - x, this.z0 + j * this.sz - z), edge = Math.min(1, Math.min(i, this.nx - i, j, this.nz - j) / 3), o = (j * (this.nx + 1) + i) * 4 + 3; if (d < R) A[o] = Math.min(0.5 * edge, A[o] + k * (1 - d / R) * (0.7 + 0.3 * Math.sin(i * 1.7 + j * 2.3))); } this.c.needsUpdate = true; }
  dry(k) { const A = this.c.array; for (let i = 3; i < A.length; i += 4) A[i] *= k; this.c.needsUpdate = true; }
}
/** Side to side over the boards with the whole swab down, a step on, and back to the bucket when it has run dry. */
function* swabbing(H, S) {
  const A = S.A, p = S.p, r = S.r, B = H.thing(S, pole()), head = new Head(rng(77)), W = H.thing(S, head.o), wet = new Wet(), T = H.thing(S, wet.o), K = H.thing(S, bucket()), pail = new V(SWAB.pail[0], shipDeck(SWAB.pail[1]) + 0.002, SWAB.pail[1]), F = { x: -0.10, y: 0, z: 0.62 }, d = new V(), foot = new V(), was = new V(), top = new V(), floor = () => shipDeck(foot.z) + 0.002; S.F = F; B.far = W.far = T.far = K.far = 45; K.position.copy(pail); K.rotation.y = 0.7;
  addCollider({ x0: pail.x - 0.17, x1: pail.x + 0.17, z0: pail.z - 0.17, z1: pail.z + 0.17, y0: 0, y1: 1.5, cam: false });
  // the pole leans to the hands; the higher the swab is lifted, the further down it he holds it
  const way = () => d.set(0.05 - F.x * 0.80, 1.13 * p.h + F.y * 0.55, 0.33 - F.z).normalize(), grip = (k, e) => () => { const g = k - F.y * 0.62; way(); return tool([F.x + d.x * g, F.y + d.y * g, F.z + d.z * g], d.toArray(), e, 0.3, 1.05, 0.0135); }, set = (x, y, z) => { F.x = x; F.y = y; F.z = z; }, to = (x, y, z) => { const f = { ...F }; return (t, dt, u) => { const k = ease(u); set(mix(f.x, x, k), mix(f.y, y, k), mix(f.z, z, k)); }; }, eye = () => A.world([F.x * 0.7, F.y, F.z + 0.12]);
  let load = 1, dried = 0; const inside = () => Math.hypot(foot.x - pail.x, foot.z - pail.z) < 0.12 && F.y > 0.06;
  A.after = dt => {
    A.world([F.x, F.y, F.z], foot); way(); a.copy(d).applyQuaternion(A.mq); const D = a.clone(); B.position.copy(foot); B.quaternion.setFromUnitVectors(UP, D); top.copy(foot).addScaledVector(D, COLLAR); head.lay(top, D, inside() ? pail.y : floor(), Math.min(dt, 0.05), inside() ? pail : null);
    if (dt > 0 && p.d < 24) { const v = foot.distanceTo(was) / dt; if (F.y < 0.03 && v > 0.15 && load > 0) { wet.at(foot.x, foot.z, dt * 3.4 * Math.min(1, load + 0.25)); load = Math.max(0, load - dt * 0.022); } if ((dried += dt) > 0.5) { wet.dry(Math.exp(-dried / 34)); dried = 0; } } was.copy(foot);
  };
  yield { d: 0.8, R: grip(0.95, [0.25, 0.1, 1]), L: grip(1.27, [-0.35, 0.1, 1]), look: eye, lean: 0.10 }; let dir = -1;
  const inPail = y => { const m = A.m.clone().invert(); a.copy(pail).applyMatrix4(m); return [a.x, y, a.z]; };
  for (;;) {
    const n = r.int(2, 3); for (let i = 0; i < n; i++) for (const s of [1, -1]) { const x0 = F.x, x1 = s * r.range(0.27, 0.36), z0 = F.z, z1 = r.range(0.60, 0.70), D = r.range(0.80, 1.0); H.noise(S, 'slide', 0.05, r.range(0.9, 1.1)); yield { d: D, twist: 0.12 * s, lean: 0.13, run: (t, dt, u) => { const k = ease(u); set(mix(x0, x1, k), 0, mix(z0, z1, k) + Math.sin(PI * k) * 0.075); } }; }
    const x = p.pos.x + dir * 0.40; if (x < SWAB.x0 + 0.02 || x > SWAB.x1) {
      if (dir < 0) { // at the bucket: in, up and down, and held over it while it runs off
        { const P0 = inPail(0.46); yield { d: 0.9, twist: 0, lean: 0.06, run: to(P0[0], 0.50, P0[2]) }; yield { d: 0.5, lean: 0.14, run: to(P0[0], 0.085, P0[2]) }; H.noise(S, 'splash', 0.10, 1.1); for (let i = 0; i < 2; i++) { yield { d: 0.40, run: to(P0[0], 0.17, P0[2]) }; yield { d: 0.34, run: to(P0[0], 0.085, P0[2]) }; H.noise(S, 'drip', 0.09, 0.8); } load = 1; yield { d: 0.8, lean: 0.06, run: to(P0[0], 0.40, P0[2]) }; for (let i = r.int(3, 4); i--;) { H.noise(S, 'drip', 0.05, r.range(0.9, 1.3)); yield wait(0.42); } yield { d: 0.3, run: to(P0[0], 0.50, P0[2]) }; }
        yield { d: 0.8, run: to(-0.06, 0.32, 0.50) };
      } else { // the far end: he stands the swab down, straightens his back and looks about
        yield { d: 0.8, twist: 0, lean: 0, run: to(-0.05, 0, 0.42) }; yield wait(r.range(3, 6), { look: r.pick([[1.5, 1.5, 4], [-1.5, 1.5, 4], [0.4, 1.4, 5]]) }); yield { d: 0.5, run: to(-0.05, 0.14, 0.46) };
      }
      dir = -dir; H.go(S, p.pos.x, SWAB.z + (dir > 0 ? 0.24 : -0.02), dir * PI / 2); yield* H.gone(S, { look: null }); yield { d: 0.6, look: eye, lean: 0.12, run: to(0, 0, 0.62) }; continue;
    }
    yield { d: 0.35, twist: 0, lean: 0.07, run: to(F.x * 0.5, 0, 0.60) }; H.go(S, x, SWAB.z + (dir > 0 ? 0.24 : -0.02), dir * PI / 2, 0.6); yield* H.gone(S); if (r.chance(0.10)) { yield { d: 0.6, lean: 0, look: [1.2, 1.5, 4] }; yield wait(r.range(1.5, 3)); yield { d: 0.3, look: eye }; }
  }
}
