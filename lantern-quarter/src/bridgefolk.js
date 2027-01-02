// The people of the Long Bridge: the four who keep the little shops on it, one waiting for a toffee apple, and a few going over.
import * as THREE from '../vendor/three.module.js';
import { ease, hand, rot, tool } from './hands.js';
import { grid, join, lathe, mesh, rod } from './wares.js';
import { breather, mount } from './keep.js';
import { BELL } from './bridgeshops.js';
import { BOOTHS, LONG, rng } from './layout.js';
import { randomLook } from './person.js';

const PI = Math.PI, TAU = PI * 2, V = THREE.Vector3, Q = THREE.Quaternion, a = new V(), b = new V(), q = new Q(), UP = new V(0, 1, 0), wait = (d, o) => ({ d, ...o }), mix = (x, y, t) => x + (y - x) * t, clamp = (v, l, h) => Math.max(l, Math.min(h, v)), BRASS = 0x8a6528;
const COUNTER = 0.90, made = {}, once = (k, f) => made[k] ??= f();
/** Where each keeper stands on the plan of their own shop, and which way they look: 1 to the river, -1 to the road. */
export const STAND = { toffee: [1.86, 5.50, -1], toys: [-1.85, 5.55, -1], spy: [-0.45, 7.43, 1], bells: [-1.00, 7.83, -1] };
const spot = (id, x, z) => { const o = BOOTHS.find(v => v.id === id); return [o.x + o.s * x, LONG.z + o.s * z]; }, turned = (id, way) => (BOOTHS.find(v => v.id === id).s * way > 0 ? 0 : PI);

export function bridgeFolk(crowd) {
  const H = crowd.habits, r = rng(9127), look = (as, o) => ({ ...randomLook(r, [as]), coat: 0, hat: undefined, act: 'listen', ...o }), add = (o, x, z, yaw) => { const p = crowd.add(o, x, z, yaw); p.fixed = p.solid = true; return p; };
  const keep = (id, o, f) => { const [x, z, way] = STAND[id], w = spot(id, x, z), p = add(o, w[0], w[1], turned(id, way)); const S = H.give(p, s => f(H, s)); S.A.edge = { z: id === 'toffee' ? 0.33 : 0.36, y: COUNTER }; return p; };
  const T = keep('toffee', look('june', { apron: 0xb8ac94 }), dipping), P = keep('toys', look('emil', { apron: 0x5a5a4a, hat: 'cap' }), painting), G = keep('spy', look('hugo', {}), watching), B = keep('bells', look('bram', { apron: 0x5a3e28 }), ringing);
  const c = spot('toffee', 1.72, 3.98), C = add({ ...randomLook(r, ['nadia']), act: 'browse' }, c[0], c[1], 0.08); T.buyer = C;
  crowd.lay({ la: [-35.5, 79.3, 0.5], lb: [-47, 79.3, 0.5], lc: [-59, 79.1, 0.5], ld: [-71, 79.3, 0.5], le: [-83, 79.3, 0.5], lf: [-92.4, 79.6, 0.9] }, [['kh', 'la'], ['la', 'lb'], ['lb', 'lc'], ['lc', 'ld'], ['ld', 'le'], ['le', 'lf']]);
  const walk = [['la', 'lb', -38, 79.2], ['ld', 'lc', -67, 79.1], ['lf', 'le', -89, 79.3]].map(([m, n, x, z]) => { const p = crowd.add(randomLook(r), x, z, 0); Object.assign(p, { solid: true, walk: r.range(0.95, 1.25), vx: 0, vz: 0, pause: 0, stuck: 0 }); crowd.route(p, m, n); return p; });
  return crowd.bridge = { T, P, G, B, C, walk };
}
const show = (o, on) => { o.gone = !on; o.visible = on; };
const nip = (v, curl = 0.62) => hand(v, [0.62, 0.22, 0.75], [-0.12, 0.92, -0.24], curl, 0.005), fist = (v, curl = 0.86, r = 0.011) => hand(v, [-0.5, 0.10, 0.8], [-0.30, 0.9, -0.22], curl, r);

/** A polishing cloth: y towards the palm, z along what it is wrapped on. k 0 lies flat, 1 goes round something whose half-width at z is R(z). */
class Cloth {
  constructor(c, w, l) { this.w = w; this.l = l; this.g = grid(34, 14, (u, v) => [u, 0, v], (u, v) => [c, 0x5a5040, 0.35 * (0.5 + 0.5 * Math.sin(u * 23 + 2 * Math.sin(v * 5))) * (0.3 + 0.7 * Math.abs(u * 2 - 1))]); this.g.own = true; this.o = mesh(this.g, 'matte', true); this.o.frustumCulled = false; this.k = -1; }
  set(k, R) { if (k === this.k && R === this.R) return; this.k = k; this.R = R; const P = this.g.attributes.position, n = P.count, U = this.U ||= Array.from({ length: n }, (_, i) => [P.getX(i), P.getZ(i)]), R0 = R(0); for (let i = 0; i < n; i++) { const [u, v] = U[i], e = Math.abs(u * 2 - 1), z = (v - 0.5) * this.l * (1 + 0.06 * Math.sin(u * 9)), s = (u - 0.5) * this.w * (1 + 0.05 * Math.sin(v * 7)), f = 0.5 + 0.5 * Math.sin(u * 27 + 2.2 * Math.sin(v * 4)), r = R(z) + 0.0012 + 0.004 * f * e, t = clamp(s / R(z), -2.5, 2.5) + (Math.abs(s / R(z)) > 2.5 ? Math.sign(s) * 0.02 * (Math.abs(s / R(z)) - 2.5) : 0), out = Math.max(0, Math.abs(s) - 2.5 * R(z)); P.setXYZ(i, mix(s * 0.86, Math.sin(t) * (r + out * 0.8), k), mix(0.0014 + 0.010 * f * (0.35 + 0.65 * e), Math.cos(t) * (r + out * 0.8) - R0, k), z); } P.needsUpdate = true; this.g.computeVertexNormals(); }
}
/** The turn of a cloth wrapped on something: `up` along it, `out` towards the palm. */
const wrapped = (up, out) => { const Z = new V(...up).normalize(), Y = new V(...out); Y.addScaledVector(Z, -Y.dot(Z)).normalize(); return new Q().setFromRotationMatrix(new THREE.Matrix4().makeBasis(new V().crossVectors(Y, Z), Y, Z)); };

// ---------------------------------------------------------------- toffee apples
const FORM = [[0.001, 0.003], [0.024, 0], [0.034, 0.016], [0.037, 0.034], [0.032, 0.054], [0.018, 0.063], [0.004, 0.057]], STICK = 0.190, GRIP = 0.150;
/** An apple on its stick, the stick's upper part at the origin of nothing: its foot at nought, the stick up y. */
const apple = i => { const g = new THREE.Group(), c = [[0xb03a24, 0xc8a040], [0xa82c20, 0xa8a040], [0xb84828, 0xb8a848]][i % 3]; g.add(mesh(once('apple' + i % 3, () => join([lathe(FORM, 24, (u, v) => [c[0], c[1], 0.25 + 0.25 * Math.sin(v * TAU * 2 + i) * Math.sin(u * 5)]), rod([[0, 0.045, 0], [0.001, 0.12, 0.001], [0, STICK, 0]], 0.0034, 0xc8a878, 8, 6)])), 'glaze', true)); const t = mesh(once('coat', () => join([lathe(FORM.map(([x, y]) => [x * 1.05 + (y > 0.05 ? 0 : 0.0006), (y - 0.031) * 1.05]), 28, 0x7a2408), lathe([[0.001, -0.0345], [0.026, -0.0345], [0.029, -0.032], [0.025, -0.029]], 20, 0x8a2c0a)])), 'wet', true); t.position.y = 0.031; t.scale.setScalar(0.93); g.add(t); g.coat = k => t.scale.setScalar(mix(0.93, 1, k)); return g; };
/** Each apple is taken by its stick, rolled in the pan, held over it until the last of the drip is off, and stood on the tray to set. */
function* dipping(H, S) {
  const A = S.A, r = S.r, p = S.p, TOP = COUNTER + 0.0125, N = 9, raw = i => [-0.345 - 0.083 * (i % 3), TOP, 0.412 + 0.082 * ((i / 3) | 0)], set = i => [0.362 - 0.083 * (i % 3), TOP + 0.001, 0.570 - 0.082 * ((i / 3) | 0)], PAN = [-0.10, 1.046, 0.50], all = Array.from({ length: N }, (_, i) => H.thing(S, apple(i))), spin = Array.from({ length: N }, () => r.range(0, 6));
  const back = () => all.forEach((o, i) => { o.coat(0); H.lay(S, o, raw(i), rot(0, spin[i], 0)); show(o, true); }); back();
  const drip = H.thing(S, mesh(rod([[0, 0, 0], [0, -0.5, 0], [0, -1, 0]], u => 0.0022 - 0.0014 * u, 0x8a3410, 8, 6), 'wet')); show(drip, false);
  const EAR = [0.195, 1.083, 0.235], HL = (o = 0) => hand([EAR[0] + 0.01, EAR[1] + o, EAR[2]], [-0.72, -0.16, 0.67], [0.60, 0.42, 0.68], 0.74, 0.010), at = (v, y = GRIP) => nip([v[0], v[1] + y, v[2]]); let i = 0;
  yield { d: 0.8, L: HL(0.03), look: PAN, lean: 0.05 }; yield { d: 0.3, L: HL(), arc: 0 };
  for (;;) {
    if (i < N) {
      const o = all[i], R0 = raw(i), E = set(i), yw = spin[i], up = rot(0, yw, 0);
      yield { d: 1.0, R: nip([R0[0] + 0.05, R0[1] + GRIP + 0.035, R0[2] - 0.065], 0.28), look: R0, lean: 0.15 + (R0[2] - 0.415) * 0.85, twist: 0.06 + 1.1 * (R0[2] - 0.415) + 1.3 * (-0.345 - R0[0]) }; yield { d: 0.28, R: at(R0), arc: 0 }; mount(A, 'R', o, at(R0), R0, up); H.noise(S, 'tick', 0.03, 1.5);
      yield { d: 0.4, R: A.bring('R', [R0[0], R0[1] + 0.11, R0[2] - 0.02], up), arc: 0 };
      // over the rim, leant, and rolled round in it by the fingers
      const lean = 0.62, held = A.R.held, q0 = held.q.clone(), p0 = held.p.clone(), roll = k => { q.setFromAxisAngle(UP, k); held.q.copy(q0).multiply(q); }, dip = (h, w = 0) => A_bring(A, held, q0, p0, [PAN[0] - 0.035 + 0.022 * Math.cos(w), PAN[1] + h, PAN[2] - 0.004 + 0.022 * Math.sin(w)], new Q().setFromAxisAngle(a.set(0, 0, 1), lean).multiply(up));
      yield { d: 0.75, R: dip(0.075), look: PAN, twist: 0, lean: 0.09, nod: 0.06 }; yield { d: 0.45, R: dip(-0.028), arc: 0 }; H.noise(S, 'drip', 0.035, 0.7);
      const n = r.range(2.8, 3.6); yield { d: n, ramp: 0.12, arc: 0, R: t => dip(-0.028, t * 2.4), run: (t, dt, u) => { roll(t * 3.2); o.coat(ease(clamp(u * 1.5, 0, 1))); if (Math.random() < dt * 1.2) { H.world(S, [PAN[0], PAN[1] + 0.03, PAN[2]]); H.sp.set(0.01, 0.12, 0.01); H.puffs.add(H.at, H.sp, 1.4, 0.015, 0.09, 0.04); } } };
      // up, and turned while it runs off
      const still = n * 3.2, over = dip(0.085); drip.scale.set(1, 0.0001, 1); show(drip, true); A.after = () => { if (drip.gone) return; a.set(0, -0.004, 0).applyQuaternion(o.quaternion).add(o.position); a.y -= 0.002; drip.position.copy(a); }; const len = u => { drip.scale.set(1, Math.max(1e-4, 0.075 * Math.sin(Math.min(1, u * 1.1) * PI)), 1); };
      yield { d: 0.7, R: over, arc: 0, run: (t, dt, u) => { len(u * 0.5); roll(still + t * 1.5); } }; yield { d: 1.3, R: over, ramp: 0.1, run: (t, dt, u) => { len(0.5 + u * 0.5); roll(still + 1.05 + t * 1.5); } }; show(drip, false); const end = still + 3.0;
      // stood on its head in the tray, to set
      const face = rot(0, yw + end, 0), put = h => { const h0 = A_bring(A, held, q0, p0, [E[0], E[1] + h, E[2]], up); return h0; }; yield { d: 0.95, R: put(0.10), look: E, twist: 0.62, lean: 0.22 + (E[2] - 0.42) * 0.7 }; yield { d: 0.45, R: put(0), arc: 0 }; A.drop('R'); H.lay(S, o, E, face); H.noise(S, 'tick', 0.04, 0.9);
      yield { d: 0.3, arc: 0, R: nip([E[0] - 0.05, E[1] + GRIP + 0.035, E[2] - 0.05], 0.28) }; i++;
      if (i % 3 === 0) { yield { d: 0.6, R: hand([-0.24, COUNTER + 0.022, 0.42], [0.35, -0.05, 0.93], [0.93, 0.04, -0.35], 0.22, 0), twist: 0 }; yield* breather(H, S, {}); }
      continue;
    }
    // the tray is full: the pan is swung a little to keep it from catching, and there is time for a word
    yield { d: 0.8, R: hand([-0.24, COUNTER + 0.022, 0.42], [0.35, -0.05, 0.93], [0.93, 0.04, -0.35], 0.22, 0), look: PAN, twist: 0, lean: 0.05 }; yield wait(r.range(1.5, 3)); yield* breather(H, S, {}); yield wait(r.range(2, 5), { look: r.chance(0.5) ? H.face(p.buyer) : [0.3, 1.0, 0.7] });
    if (!p.mesh.visible) { i = 0; back(); } // sold while nobody was looking
  }
}
/** As Act.bring, but from the way the thing first sat in the hand, however it has been rolled in the fingers since. */
const A_bring = (A, held, q0, p0, at, turn) => { const h = new Q().copy(turn).multiply(new Q().copy(q0).invert()), off = new V().copy(p0).applyQuaternion(h), f = new V(1, 0, 0).applyQuaternion(h), s = new V(0, 1, 0).applyQuaternion(h); return { at: [at[0] - off.x, at[1] - off.y, at[2] - off.z], f: f.toArray(), s: s.toArray(), curl: 0.62, r: 0.005 }; };

// ---------------------------------------------------------------- the toy painter
const SZ = 0.165, PEG = 0.125, BODY = [[0.001, 0], [0.30, 0], [0.33, 0.04], [0.365, 0.14], [0.37, 0.24], [0.34, 0.44], [0.29, 0.54], [0.245, 0.60], [0.255, 0.66], [0.275, 0.74], [0.25, 0.88], [0.16, 0.985], [0.001, 1.01]], rad = y => { for (let i = 2; i < BODY.length; i++) if (y <= BODY[i][1]) { const [r0, y0] = BODY[i - 1], [r1, y1] = BODY[i]; return mix(r0, r1, (y - y0) / (y1 - y0)); } return 0; };
/** On the doll's skin, its front towards -z: t round from the front, y up its height. */
const onskin = (t, y, l = 0.0004) => { const R = rad(y) * SZ + l; return [-Math.sin(t) * R, y * SZ, -Math.cos(t) * R]; };
const doll = c => mesh(once('doll' + c, () => { const dot = (t, y, s, k) => { const v = onskin(t, y, -s * 0.55); return lathe([[0.0005, -s], [s * 0.7, -s * 0.7], [s, 0], [s * 0.7, s * 0.7], [0.0005, s]], 10, k).translate(...v); }; const dark = new THREE.Color(c).multiplyScalar(0.62).getHex(), P = BODY.map(([x, y]) => [x * SZ, y * SZ]); return join([lathe(P.slice(0, 8), 30, c), lathe(P.slice(7), 30, dark), lathe([[0.0005, -0.030], [0.017, -0.026], [0.028, -0.010], [0.030, 0.002], [0.026, 0.016], [0.014, 0.027], [0.0005, 0.030]], 22, 0xe2c2a0).scale(0.95, 0.92, 0.42).translate(0, 0.765 * SZ, -0.0335), dot(0.26, 0.79, 0.0032, 0x20201c), dot(-0.26, 0.79, 0.0032, 0x20201c), rod([[0, 0, 0], [0, -PEG * 0.5, 0], [0, -PEG, 0]], 0.0075, 0xc0a07a, 10, 3)]); }), 'glaze', true);
const brush = c => mesh(once('toybrush' + c, () => join([rod([[0, -0.105, 0], [0, -0.03, 0], [0, 0.020, 0], [0, 0.040, 0]], u => 0.0020 + 0.0022 * Math.sin(Math.min(1, u * 1.15) * PI * 0.9), 0x3a5a4a, 9, 16), rod([[0, 0.038, 0], [0, 0.056, 0]], 0.0030, 0xb08a48, 9, 2), rod([[0, 0.055, 0], [0, 0.066, 0], [0, 0.078, 0]], u => 0.0032 * Math.pow(1 - u, 0.6) + 0.0002, u => u > 0.35 ? c : 0x4a3626, 9, 8)])), 'wood', true);
/** One doll after another out of the rack on its peg; the shawl, the belt, the hem and a flower go on with a small brush, and it goes back on its peg to dry. */
function* painting(H, S) {
  const A = S.A, r = S.r, p = S.p, INK = 0xe0b040, RACK = [0.22, 0.34, 0.46].map(x => [x, COUNTER + 0.045 + PEG - 0.035, 0.50]), line = (n, g) => Array.from({ length: n }, (_, i) => onskin(...g(i / (n - 1))));
  const RUNS = [line(26, u => [mix(1.0, -1.0, u), 0.50 + 0.025 * Math.abs(Math.sin(u * PI * 5))]), line(18, u => [mix(1.0, -1.0, u), 0.40]), line(22, u => [mix(0.95, -0.95, u), 0.085 + 0.022 * Math.sin(u * PI * 8)]), ...Array.from({ length: 5 }, (_, k) => line(5, u => { const t = k * TAU / 5 + PI / 2; return [Math.cos(t) * (0.05 + 0.13 * u), 0.25 + Math.sin(t) * (0.02 + 0.050 * u)]; })), line(16, u => [mix(0.85, -0.85, u), 0.665])];
  const all = RACK.map((v, i) => { const o = H.thing(S, new THREE.Group()); o.add(doll([0x9c3426, 0x365a74, 0x4c6c40][i])); o.wet = RUNS.map(l => { const g = rod(l, u => 0.0012 + (l.length < 8 ? 0.0012 * Math.sin(PI * u) : 0.0003), INK, 6, l.length * 2), m = mesh(g, 'wet'); m.userData.n = l.length * 2; g.setDrawRange(0, 0); o.add(m); return m; }); H.lay(S, o, v); return o; }), put = (o, i, u) => { const m = o.wet[i]; m.geometry.setDrawRange(0, Math.floor(u * m.userData.n) * 36); };
  const Bq = rot(0, 0.5, 0).multiply(rot(PI / 2, 0, 0)), BR = [-0.20, COUNTER + 0.0055, 0.42], B = H.thing(S, brush(INK)), bat = up => tool([BR[0], BR[1] + up, BR[2]], [Math.sin(0.5), 0, Math.cos(0.5)], [0.2, -0.95, 0.1], 0.62, 0.80, 0.006); H.lay(S, B, BR, Bq);
  const POT = [-0.40, COUNTER + 0.033, 0.50], dip = up => tool([POT[0] + 0.012, POT[1] + 0.072 + up, POT[2] - 0.032], [-0.15, -0.90, 0.40], [0.4, 0.4, 0.8], 0.62, 0.86, 0.006), LOW = -0.045; /* the fist closes on the peg this far under the doll */
  const O = [0.055, 1.175, 0.335], peg = (v, up = 0, curl = 0.90) => fist([v[0], v[1] + LOW + up, v[2]], curl, 0.008); let i = 0, turn = 0; const hold = () => rot(-0.34, turn, 0);
  for (;;) {
    if (i < all.length) {
      const o = all[i], J = RACK[i];
      yield { d: 0.9, L: fist([J[0] + 0.01, J[1] + LOW, J[2] - 0.08], 0.25, 0.008), look: J, lean: 0.07, twist: 0.12 }; yield { d: 0.3, L: peg(J), arc: 0 }; mount(A, 'L', o, peg(J), J); yield { d: 0.45, arc: 0, L: A.bring('L', [J[0], J[1] + 0.09, J[2] - 0.02], rot(), 0.90, 0.008) };
      turn = 0; const LH = () => A.bring('L', O, hold(), 0.90, 0.008); yield { d: 0.8, L: LH, ramp: 0.75, R: bat(0.03), look: () => o.position.clone(), lean: 0.05, twist: 0, nod: 0.08 }; yield { d: 0.3, R: bat(0.002), arc: 0, look: BR, lean: 0.07 }; A.wield('R', B, 0.62);
      const D = new V(0.50, -0.34, 0.72).normalize(), pen = (v, l = 0) => () => { const t = a.set(v[0], v[1], v[2]).applyQuaternion(hold()).add(b.set(...O)); b.set(0, 0, -1).applyQuaternion(hold()); t.addScaledVector(b, l); return tool([t.x - D.x * 0.077, t.y - D.y * 0.077, t.z - D.z * 0.077], D.toArray(), [0.5, 0.6, 0.4], 0.62, 0.86, 0.006); };
      for (const [k, l] of RUNS.entries()) {
        if (k < 4 || k === 6 || k === 8) { yield { d: 0.6, R: dip(0.06), look: POT, lean: 0.08 }; yield { d: 0.28, R: dip(0), arc: 0 }; yield { d: 0.4, R: t => { const h = dip(0.002); h.at[0] += 0.006 * Math.cos(t * 13); h.at[2] += 0.006 * Math.sin(t * 13); return h; }, ramp: 0.08, arc: 0 }; yield { d: 0.3, R: dip(0.06), arc: 0 }; }
        // the doll is turned under the brush as much as the brush goes round the doll
        const long = l.length > 8, T0 = long ? -0.62 : 0, T1 = -T0, from = turn, pt = u => { const x = u * (l.length - 1), n = Math.min(l.length - 2, Math.floor(x)); return l[n].map((v, j) => mix(v, l[n + 1][j], x - n)); }, d = long ? 2.6 : 0.45;
        yield { d: long ? 0.65 : 0.3, R: () => pen(l[0], 0.020)(), ramp: long ? 0.6 : 0.28, look: () => o.position.clone().add(b.set(0, 0.06, 0)), lean: 0.06, nod: 0.12, run: (t, dt, u) => { turn = mix(from, T0, ease(u)); } }; yield { d: 0.2, R: () => pen(l[0], 0.001)(), ramp: 0.2, arc: 0 };
        yield { d, ramp: 0.05, arc: 0, R: t => pen(pt(ease(clamp(t / d, 0, 1))), 0.001)(), run: (t, dt, u) => { turn = mix(T0, T1, ease(u)); put(o, k, ease(u)); } }; put(o, k, 1); yield { d: 0.25, R: () => pen(l.at(-1), 0.024)(), ramp: 0.24, arc: 0 }; if (long && r.chance(0.5)) yield wait(r.range(0.4, 1.0), { tilt: r.range(-0.08, 0.08), lean: 0.03 });
      }
      yield { d: 0.7, R: bat(0.03), look: BR, tilt: 0 }; yield { d: 0.25, R: bat(0.002), arc: 0 }; A.drop('R'); H.lay(S, B, BR, Bq); const t1 = turn;
      // held off and turned to the lamp
      yield { d: 0.9, L: () => A.bring('L', [O[0] + 0.02, O[1] + 0.07, O[2] + 0.06], hold(), 0.90, 0.008), ramp: 0.85, R: hand([-0.20, COUNTER + 0.022, 0.40], [0.35, -0.05, 0.93], [0.93, 0.04, -0.35], 0.22, 0), look: () => o.position.clone().add(b.set(0, 0.08, 0)), lean: -0.02, nod: 0.02 }; yield { d: 2.0, L: () => A.bring('L', [O[0] + 0.02, O[1] + 0.07, O[2] + 0.06], hold(), 0.90, 0.008), ramp: 0.05, tilt: 0.07, run: (t, dt, u) => { turn = t1 + Math.sin(u * PI * 2) * 0.6 - t1 * ease(u); } }; turn = 0;
      yield { d: 0.9, L: A.bring('L', [J[0], J[1] + 0.09, J[2] - 0.01], rot(), 0.90, 0.008), look: J, tilt: 0, lean: 0.07, twist: 0.12 }; yield { d: 0.45, L: A.bring('L', J, rot(), 0.90, 0.008), arc: 0 }; A.drop('L'); H.lay(S, o, J); H.noise(S, 'tick', 0.05, 1.1); yield { d: 0.3, arc: 0, L: fist([J[0] + 0.015, J[1] + LOW, J[2] - 0.09], 0.25, 0.008) }; yield { d: 0.6, L: null, lean: 0, twist: 0 }; i++; yield* breather(H, S, {}); continue;
    }
    yield { d: 0.8, L: hand([0.17, COUNTER + 0.022, 0.40], [-0.35, -0.05, 0.93], [-0.93, 0.04, -0.35], 0.22, 0), R: hand([-0.20, COUNTER + 0.022, 0.40], [0.35, -0.05, 0.93], [0.93, 0.04, -0.35], 0.22, 0), look: RACK[1], lean: 0.06 }; yield wait(r.range(2, 4), { tilt: r.range(-0.05, 0.05) }); yield* breather(H, S, {}); yield wait(r.range(1, 4), { look: r.pick([RACK[0], RACK[2], [-0.8, 1.2, 3]]) });
    if (!p.mesh.visible) { i = 0; for (const o of all) o.wet.forEach((_, k) => put(o, k, 0)); } // the next three, still plain
  }
}

// ---------------------------------------------------------------- the spyglass seller
/** Three draws, the big end down: the hand has it by the leather at the origin, the eyepiece at the top. */
const EYE = 0.312, spyglass = () => mesh(once('spyglass', () => join([lathe([[0.001, -0.076], [0.024, -0.076], [0.026, -0.086], [0.031, -0.086], [0.032, -0.064], [0.029, -0.058]], 26, BRASS), lathe([[0.001, -0.0755], [0.0235, -0.0755]], 20, 0x6a7a8c), lathe([[0.0285, -0.060], [0.0288, -0.050], [0.0288, 0.055], [0.0285, 0.062]], 26, (u, v) => [0x4a2418, 0x6a3a24, 0.3 + 0.3 * Math.sin(v * 47)]), lathe([[0.0285, 0.060], [0.0305, 0.062], [0.0305, 0.080], [0.0240, 0.085], [0.0232, 0.085]], 26, BRASS), lathe([[0.0225, 0.080], [0.0225, 0.174], [0.0248, 0.175], [0.0248, 0.186], [0.0190, 0.188]], 26, 0x9c7634), lathe([[0.0180, 0.184], [0.0180, 0.276], [0.0204, 0.277], [0.0204, 0.288], [0.012, 0.290]], 26, BRASS), lathe([[0.0140, 0.286], [0.0186, 0.292], [0.0192, 0.306], [0.0140, EYE], [0.006, 0.306], [0.001, 0.306]], 22, 0x2a221c)])), 'steel', true);
/** Rubs up the brass of one, and every so often puts it to the eye and goes slowly along the river with it. */
function* watching(H, S) {
  const A = S.A, r = S.r, O = H.thing(S, spyglass()), W = new Cloth(0x9a8f7a, 0.105, 0.056), K = H.thing(S, W.o), C = [0.075, 1.13, 0.335]; let wob = 0, pan = 0; const G = 0.0288, HOLD = fist(C, 0.70, G);
  mount(A, 'L', O, HOLD, C, rot(0.12, 0, 0.30)); const low = () => A.bring('L', C, rot(0.12, 0, 0.30 + 0.05 * Math.sin(wob)), 0.70, G), ax = new V(-Math.sin(0.30), Math.cos(0.30), 0.12).normalize(), thick = () => 0.0255, thin = () => 0.0208, rub = h => hand([C[0] + ax.x * h - 0.013, C[1] + ax.y * h, C[2] + ax.z * h - 0.006], [0.62, 0.15, 0.77], [-0.18, 0.95, -0.1], 0.62, 0.024), rest = hand([-0.20, COUNTER + 0.030, 0.42], [0.35, -0.05, 0.93], [0.93, 0.04, -0.35], 0.30, 0.012);
  W.set(1, thick); mount(A, 'R', K, rub(0.13), [C[0] + ax.x * 0.13 - 0.0255 * Math.cos(0.3), C[1] + ax.y * 0.13 - 0.0255 * Math.sin(0.3), C[2] + ax.z * 0.13], wrapped(ax.toArray(), [-1, 0, 0])); let wk = 1; const loose = to => (t, dt, u) => W.set(wk = to ? Math.max(wk, ease(u)) : Math.min(wk, 1 - 0.8 * ease(u)), W.R);
  const eye = () => { const m = A.mouth(), s = Math.sin(pan), c = Math.cos(pan); return [m[0] - 0.031 * c + 0.012 * s, m[1] + 0.070, m[2] + 0.031 * s + 0.012 * c]; }, far = () => [Math.sin(pan) * 30, 1.2, Math.cos(pan) * 30], up = (k = 0) => () => { const e = eye(), t = rot(0, pan, 0).multiply(rot(-PI / 2 + 0.02, 0, 0)), l = EYE + 0.004 + k, d = a.set(0, l, 0).applyQuaternion(t); return A.bring('L', [e[0] - d.x, e[1] - d.y, e[2] - d.z], t, 0.70, G); };
  yield { d: 0.8, L: low, R: rub(0.13), look: () => O.position.clone(), lean: 0.03, nod: 0.08 };
  for (;;) {
    for (let n = r.int(2, 4); n--;) { const h0 = r.pick([0.128, 0.231]), am = h0 > 0.2 ? 0.012 : 0.018, w = r.range(6.5, 8.5), d = r.range(2.2, 4); yield { d: 0.45, arc: 0, L: low, R: rub(h0), run: (t, dt, u) => { if (u > 0.5) W.set(1, h0 > 0.2 ? thin : thick); } }; yield { d, ramp: 0.1, arc: 0, L: low, R: t => rub(h0 + am * Math.sin(t * w)), look: () => a.set(0, 0.15, 0).applyQuaternion(O.quaternion).add(O.position).clone(), run: () => { wob += 0.02; } }; }
    if (r.chance(0.65)) { // to the eye
      pan = r.range(-0.12, 0.12); yield { d: 0.6, R: rest, look: far, nod: 0, lean: 0, run: loose(0) }; yield { d: 1.3, L: up(0.05), ramp: 1.25, look: far }; yield { d: 0.5, L: up(), ramp: 0.45, arc: 0, look: far }; const p0 = pan, p1 = r.range(0.14, 0.30) * (r.chance(0.5) ? 1 : -1), n = r.range(4, 6.5); yield { d: n, L: up(), ramp: 0.05, look: far, run: (t, dt, u) => { pan = mix(p0, p1, ease(u)); } }; yield { d: 1.4, L: up(), ramp: 0.05, look: far }; yield { d: 0.45, L: up(0.07), ramp: 0.4, arc: 0, look: far }; yield { d: 1.1, L: low, R: rub(0.128), look: () => O.position.clone(), nod: 0.08, lean: 0.03, run: (t, dt, u) => { W.R = thick; loose(1)(t, dt, u); } };
    }
    const you = H.you, P = S.p.pos; if (you && S.p.d < 5 && Math.hypot(you.x - P.x, you.z - P.z) < 4.2) { // somebody has come in: round to them, and a nod
      const home = [P.x, P.z, S.p.yaw]; H.go(S, home[0], home[1], Math.atan2(you.x - P.x, you.z - P.z)); yield* H.gone(S, { L: low, look: null, nod: 0 }); yield* breather(H, S, { L: low }); yield { d: 0.3, arc: 0, L: low, R: rub(0.128) }; W.set(1, thick); for (let n = 0; n < 2; n++) { const w = r.range(6, 8); yield { d: r.range(2, 3.5), ramp: 0.3, L: low, R: t => rub(0.128 + 0.018 * Math.sin(t * w)), look: () => O.position.clone(), nod: 0.06 }; } H.go(S, home[0], home[1], home[2]); yield* H.gone(S, { L: low, look: null, nod: 0 }); yield wait(r.range(0.5, 1.5), { look: far });
    } else yield wait(r.range(0.8, 2.2), { look: [r.range(-4, 4), 1.1, 12], nod: 0 });
  }
}

// ---------------------------------------------------------------- the bell seller
const near = (x, y) => (x.dot(y) < 0 ? y.set(-y.x, -y.y, -y.z, -y.w) : y);
const bell = s => mesh(once('handbell' + s, () => { const y = -0.055 - s * 0.95; return join([lathe(BELL.map(([x, h]) => [x * s, h * s + y]), 30, (u) => [BRASS, 0x5e4420, 0.30 * Math.sin(u * 9) + 0.12 * Math.sin(u * 31) + 0.2]), lathe([[s * 0.12, y + s * 0.85], [s * 0.10, y + s * 0.95], [0.007, -0.052]], 16, BRASS), lathe([[0.007, -0.056], [0.0125, -0.046], [0.0095, -0.022], [0.0135, 0.018], [0.0105, 0.042], [0.0005, 0.047]], 18, 0x4a2c1a), rod([[0, y + s * 0.80, 0], [0, y + s * 0.42, 0], [0, y + s * 0.12, 0]], 0.0022, 0x3a3630, 6, 4), lathe([[0.0005, y + s * 0.02], [s * 0.06, y + s * 0.07], [0.0005, y + s * 0.14]], 12, 0x3a3630)]); }), 'steel', true);
const mallet = () => mesh(once('mallet', () => join([rod([[0, -0.070, 0], [0, 0.02, 0], [0, 0.128, 0]], u => 0.0050 - 0.0014 * u, 0xb08a5c, 10, 10), rod([[0, 0.118, -0.026], [0, 0.118, -0.022], [0, 0.118, 0], [0, 0.118, 0.022], [0, 0.118, 0.026]], u => 0.0135 - 0.0035 * Math.pow(Math.abs(u * 2 - 1), 6), 0x8a6238, 14, 12)])), 'wood', true);
/** Takes a bell by its handle, gives it the lightest tap with a wooden mallet, bends an ear to it until it has gone, wipes the finger-marks off and sets it back. */
function* ringing(H, S) {
  const A = S.A, r = S.r, SIZES = [0.115, 0.135, 0.10], HI = s => 0.055 + s * 0.95, SEAT = SIZES.map((s, i) => [0.20 - 0.15 * i, COUNTER + 0.005 + HI(s), 0.60 + 0.03 * (i & 1)]), all = SIZES.map((s, i) => { const o = H.thing(S, bell(s)); H.lay(S, o, SEAT[i], rot(0, i, 0)); return o; }), M = H.thing(S, mallet()), W = new Cloth(0xa89468, 0.15, 0.088), K = H.thing(S, W.o), MR = [-0.26, COUNTER + 0.019, 0.47], MQ = rot(0, 0.35, 0).multiply(rot(PI / 2, 0, 0)), KR = [-0.345, COUNTER + 0.012, 0.415], C = [0.085, 1.285, 0.335];
  H.lay(S, M, MR, MQ); const round = s => { const y0 = 0.42 * s, P = BELL; return z => { const y = clamp(y0 + z, 0.02 * s, 0.9 * s) / s; let R = 0; for (let j = 1; j < P.length; j++) { const [r0, h0] = P[j - 1], [r1, h1] = P[j]; if (y >= Math.min(h0, h1) && y <= Math.max(h0, h1) && h0 !== h1) R = Math.max(R, mix(r0, r1, (y - h0) / (h1 - h0))); } return Math.max(R, 0.18) * s + 0.0025; }; }, RD = SIZES.map(round), KQ = rot(0, 0.9, 0); W.set(0, RD[0]); H.lay(S, K, KR, KQ); const mat = up => tool([MR[0], MR[1] + up, MR[2]], [Math.sin(0.35), 0, Math.cos(0.35)], [0.2, -0.95, 0.1], 0.62, 0.86, 0.007), rh = hand([0, 0, 0], [0.55, -0.62, 0.56], [0.80, 0.55, -0.20], 0.55, 0.01), RH = v => hand(v, rh.f, rh.s, 0.55, 0.01); let i = r.int(0, 2);
  for (;;) {
    i = (i + 1) % 3; const o = all[i], s = SIZES[i], J = SEAT[i], yq = rot(0, i, 0), top = (v, up = 0, curl = 0.88) => fist([v[0], v[1] + up, v[2]], curl, 0.010);
    yield { d: 0.8, L: fist([J[0] + 0.02, J[1] + 0.04, J[2] - 0.07], 0.25), R: mat(0.04), look: J, lean: 0.08, twist: 0.04 }; yield { d: 0.3, L: top(J), arc: 0, R: mat(0.002) }; mount(A, 'L', o, top(J), J, yq); A.wield('R', M, 0.62);
    const low = (dy = 0, tip = 0) => A.bring('L', [C[0], C[1] + dy, C[2]], rot(0, 0, tip).multiply(yq), 0.88, 0.010); yield { d: 0.35, L: A.bring('L', [J[0], J[1] + 0.08, J[2]], yq, 0.88, 0.010), arc: 0 }; const rim = [C[0] - s * 0.47, C[1] - HI(s) + s * 0.12, C[2] - 0.01], DR = new V(0.42, 0.30, 0.86).normalize(), hit = k => tool([rim[0] - 0.026 - k - DR.x * 0.118, rim[1] - DR.y * 0.118 + k * 0.15, rim[2] - DR.z * 0.118], DR.toArray(), [0.86, 0.1, -0.45], 0.62, 0.86, 0.007);
    yield { d: 0.85, L: low(), R: hit(0.07), look: () => o.position.clone().add(b.set(0, -0.08, 0)), lean: 0.02, twist: 0, nod: 0.08 }; yield wait(0.3);
    for (let n = r.int(1, 2); n--;) { yield { d: 0.16, R: hit(0.0), ramp: 0.15, arc: 0 }; if (S.p.d < 9) H.sound?.eerie('tink', 0.045, { pos: [S.p.pos.x, S.p.pos.z], rate: 0.115 / s * 0.9, bus: H.sound.street, wet: 1.6 }); yield { d: 0.35, R: hit(0.085), arc: 0, run: (t, dt, u) => { o.rotation.z += Math.sin(t * 30) * 0.004 * (1 - u); } }; yield { d: 0.9, tilt: 0.16, nod: 0.04, lean: 0.05, look: [0.5, 1.2, 0.9] }; yield wait(r.range(1.2, 2.4)); yield { d: 0.5, tilt: 0, look: () => o.position.clone().add(b.set(0, -0.08, 0)), nod: 0.08 }; }
    // the mallet down, the cloth up
    yield { d: 0.75, R: mat(0.04), look: MR, lean: 0.06 }; yield { d: 0.25, R: mat(0.002), arc: 0 }; A.drop('R'); H.lay(S, M, MR, MQ); H.noise(S, 'tick', 0.05, 0.8); yield { d: 0.5, R: RH([KR[0], KR[1] + 0.045, KR[2]]), look: KR, lean: 0.09 }; yield { d: 0.25, R: RH([KR[0], KR[1] + 0.012, KR[2]]), arc: 0 }; A.grab('R', K);
    const mid = C[1] - HI(s) + s * 0.42, RR = RD[i], rr = RR(0), side = (t, w) => { const f = 0.42 * Math.sin(t * w), c = Math.cos(f), n = Math.sin(f), D = rr + 0.013, X = -D * 0.94, Z = -D * 0.34, rq = ([x, y, z]) => [x * c + z * n, y, z * c - x * n], o = rq([X, 0, Z]); return hand([C[0] + o[0], mid + 0.006 * Math.cos(t * w * 0.5), C[2] + o[2]], rq([0.42, 0.1, 0.9]), rq([-0.1, 0.95, 0]), 0.42, 0.014); }, h0 = A.R.held, q0 = h0.q.clone(), p0 = h0.p.clone(); mount(A, 'R', K, side(0, 1), [C[0] - rr * 0.94, mid + 0.006, C[2] - rr * 0.34], wrapped([0, 1, 0], [-0.94, 0, -0.34])); const h1 = A.R.held; /* flat under the palm, then round the bell */ const cling = k => { W.set(k, RR); h1.q.slerpQuaternions(q0, near(q0, q1), k); h1.p.lerpVectors(p0, p1, k); }, q1 = h1.q.clone(), p1 = h1.p.clone(); cling(0); const w = r.range(6, 8); yield { d: 0.9, R: side(0, w), look: () => o.position.clone().add(b.set(0, -0.08, 0)), lean: 0.03, nod: 0.09, run: (t, dt, u) => cling(ease(clamp(u * 1.5 - 0.5, 0, 1))) }; let turn = 0; const roll = () => A.bring('L', C, rot(0, turn, 0).multiply(yq), 0.88, 0.010); yield { d: r.range(3, 4.5), ramp: 0.15, arc: 0, R: t => side(t, w), L: roll, run: (t, dt, u) => { turn = Math.sin(u * TAU) * 0.35; } }; turn = 0;
    if (r.chance(0.45)) yield* breather(H, S, { R: side(0, w), L: low() });
    yield { d: 0.75, R: RH([KR[0], KR[1] + 0.014, KR[2]]), look: KR, lean: 0.09, run: (t, dt, u) => cling(1 - ease(clamp(u * 1.6, 0, 1))) }; A.drop('R'); H.lay(S, K, KR, KQ); yield { d: 0.7, R: hand([-0.18, COUNTER + 0.022, 0.42], [0.35, -0.05, 0.93], [0.93, 0.04, -0.35], 0.22, 0), L: A.bring('L', [J[0], J[1] + 0.07, J[2]], yq, 0.88, 0.010), look: J, lean: 0.08 }; yield { d: 0.45, L: A.bring('L', J, yq, 0.88, 0.010), arc: 0 }; A.drop('L'); H.lay(S, o, J, yq); H.noise(S, 'tink', 0.02, 1.4); yield { d: 0.3, arc: 0, L: fist([J[0] + 0.02, J[1] + 0.05, J[2] - 0.07], 0.25) }; yield* breather(H, S, {});
  }
}
