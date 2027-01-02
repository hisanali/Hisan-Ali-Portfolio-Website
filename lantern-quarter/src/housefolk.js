// Who lives at Nine, Lamp Court: an old sailor working a boat's hull out of a block, a washerwoman at her board, and a young mother with her foot of the evening to herself, one hand on the cradle.
// Every script speaks in the person's own frame: x to their left, y up, z ahead. The rooms in tenement.js are furnished to the same numbers.
import * as THREE from '../vendor/three.module.js';
import { HOMES, HOUSE, rng } from './layout.js';
import { ease, hand, rot, tool } from './hands.js';
import { breather, mount } from './keep.js';
import { box, grid, join, lathe, mesh, rod } from './wares.js';
import { randomLook } from './person.js';
import { CARVING, CRADLE, hullInto, WASH } from './tenement.js';

const V = THREE.Vector3, Q = THREE.Quaternion, PI = Math.PI, E = PI / 2, a = new V(), b = new V(), made = {}, once = (k, f) => made[k] ??= f(), mix = (x, y, t) => x + (y - x) * t, sm = (x, y, t) => THREE.MathUtils.smoothstep(t, x, y), M = new THREE.Matrix4();
const frame = (x, y, z) => new Q().setFromRotationMatrix(M.makeBasis(x, y, z));

// ---------------------------------------------------------------- the boat's hull
const penknife = () => mesh(once('penknife', () => join([grid(10, 6, (u, v) => { const y = 0.048 + u * 0.078, back = -0.007 + 0.002 * u, edge = 0.0085 - 0.013 * Math.pow(u, 3.4), s = v * 2, k = s <= 1 ? s : 2 - s; return [(s <= 1 ? 1 : -1) * 0.0011 * (1 - k) * (1 - u * 0.5), y, mix(back, edge, k)]; }, (u, v) => { const k = v <= 0.5 ? v * 2 : 2 - v * 2; return [0x8a8c8c, 0xe8eaea, k > 0.8 ? 1 : 0.1 + u * 0.1]; }), lathe([[0.001, 0.046], [0.0098, 0.046], [0.0098, 0.051], [0.001, 0.051]], 12, 0xa8843a)])), 'steel', true), haft = () => mesh(once('haft', () => rod([[0, -0.055, 0.003], [0, -0.03, 0], [0, 0.02, 0.0005], [0, 0.050, 0]], u => 0.0105 - 0.002 * Math.sin(u * 3.1) - 0.004 * Math.pow(Math.max(0, 1 - u * 9), 2), (u, v) => [0x6a4226, 0x3e2414, 0.5 + 0.5 * Math.sin(v * 25 + Math.sin(u * 7) * 2)], 11, 30)), 'wood', true);
const curl = () => mesh(once('curl', () => grid(26, 2, (u, v) => { const t = u * 9.5, r = 0.0042 + 0.0085 * u; return [(v - 0.5) * 0.011 * (0.7 + 0.3 * Math.sin(u * PI)), r * Math.sin(t) + 0.004, r * Math.cos(t) - 0.0127]; }, (u) => [0xe8cca0, 0xb98d58, u * 0.7])), 'wood');
export function* whittle(me, S) {
  const A = S.A, r = S.r, KEEL = new V(), d = new V(-0.05, 0.35, 0.93).normalize(), T = 0.57, G = [0.055, 0.875, 0.290];
  const O = me.thing(S, mesh(once('hull', () => { const l = []; hullInto((nu, nv, f, c) => l.push(grid(nu, nv, f, c)), 0xd0a870, 1.1); return join(l); }), 'wood', true)), N = me.thing(S, penknife()), haftOn = N.add(haft()), chips = Array.from({ length: 7 }, () => { const o = me.thing(S, curl()); o.visible = false; return { o, v: new V(), t: 9 }; });
  const grip = tool(G, d.toArray(), [-1, 0, 0], T, 0.86, 0.030), f = new V(...grip.f), n = new V().crossVectors(f, a.set(...grip.s)).normalize(); /* the palm looks up into the hull; its keel is uppermost */ const Hq = frame(d, n.clone().negate(), new V().crossVectors(d, n.clone().negate())), P0 = new V(...G).addScaledVector(n, 0.028).addScaledVector(d, 0.068);
  mount(A, 'L', O, grip, P0.toArray(), Hq); A.wield('R', N, 0.35);
  const side = new V().crossVectors(d, n); if (side.x < 0) side.negate(); let roll = 0, cut = 0, up = 1, chip = null, next = 0;
  const knife = () => { const s = mix(0.060, 0.148, cut), lift = up * 0.035, e = d.clone().addScaledVector(n, -0.16).normalize(), k = side.clone().addScaledVector(n, 0.10 + up * 0.25).addScaledVector(d, -roll * 0.2).normalize(), p = new V(...G).addScaledVector(d, s).addScaledVector(n, 0.0185 + lift + 0.006 * Math.pow(Math.max(0, cut - 0.6) / 0.4, 2) * -1).addScaledVector(k, -0.088).addScaledVector(e, -0.0085); return tool(p.toArray(), k.toArray(), e.toArray(), 0.35, 1.05, 0.0105); }, tipAt = () => KEEL.set(...G).addScaledVector(d, mix(0.060, 0.148, cut)).addScaledVector(n, 0.020), eye = () => a.copy(tipAt()).applyMatrix4(A.m).clone();
  A.after = dt => { for (const c of chips) { if (c === chip || !c.o.visible) continue; c.t += dt; if (c.o.position.y > c.floor) { c.v.y -= 9 * dt; c.o.position.addScaledVector(c.v, dt); c.o.rotateX(dt * 7); if (c.o.position.y <= c.floor) { c.o.position.y = c.floor; c.t = 0; } } else if (c.t > 9) { const k = 1 - (c.t - 9) / 1.5; if (k <= 0) c.o.visible = false; else c.o.scale.setScalar(k); } } };
  yield { d: 0.9, L: grip, R: knife, look: eye, lean: 0.07, nod: 0.10 };
  for (;;) {
    for (let i = r.int(5, 9); i--;) { const long = r.range(0.6, 1), R0 = r.range(-1, 1);
      yield { d: 0.16, arc: 0, ramp: 0.02, R: knife, look: eye, lean: 0.07, nod: 0.10, run: (t, dt, u) => { up = 1 - ease(u); cut = 0; roll = mix(roll, R0, 0.2); }, end: () => { up = 0; } };
      yield { d: r.range(0.42, 0.62), arc: 0, ramp: 0.02, R: knife, start: () => { chip = chips[next++ % chips.length]; chip.o.visible = true; if (r.chance(0.6)) me.noise(S, 'slide', 0.05, r.range(2.0, 2.6)); }, run: (t, dt, u) => { cut = long * u * (0.6 + 0.4 * u); if (chip) { chip.o.scale.setScalar(0.25 + 0.85 * u); const p = tipAt().addScaledVector(n, 0.004).addScaledVector(side, 0.004 + roll * 0.006); me.lay(S, chip.o, p.toArray(), Hq.clone().multiply(rot(0, E, 0)).multiply(rot(0, 0, 0))); } }, end: () => { if (!chip) return; chip.v.set(0.12 * r() - 0.06, 0.25, 0.10).applyQuaternion(S.p.mesh.quaternion); chip.t = 0; chip.floor = S.p.mesh.position.y + 0.012; chip = null; } };
      yield { d: r.range(0.42, 0.7), arc: 0, ramp: 0.02, R: knife, run: (t, dt, u) => { up = Math.min(1, u * 3); cut = long * (1 - ease(u)); } };
    }
    // holds it up and looks along it, turning it against the light
    const low = tool([-0.17, 0.80, 0.27], [0.55, 0.45, 0.70], [0.2, -0.9, 0.3], 0.35, 1.05, 0.0105); let w = 0; const held = () => { const g = tool([0.03, 1.06 + 0.02 * Math.sin(w), 0.34], [-0.05 - 0.35 * Math.sin(w * 0.8), 0.25, 0.95], [-1, 0.10 * Math.sin(w), 0], T, 0.86, 0.030); return g; };
    yield { d: 1.0, L: held, ramp: 0.9, R: low, look: () => O.position.clone(), lean: 0, nod: 0.02 }; yield { d: r.range(2.2, 3.6), run: (t, dt) => { w += dt * 1.3; } }; yield { d: 0.9, L: grip, look: () => O.position.clone(), nod: 0.10 };
    if (r.chance(0.6)) yield* breather(me, S, { R: low }); up = 1; cut = 0; yield { d: 0.7, R: knife, look: eye, lean: 0.07, nod: 0.10 };
  }
}

// ---------------------------------------------------------------- the wash
/** Where the board stands in the tub, from the washer's feet: its foot, its slope. tenement.js sets the real one to match. */
const B = { foot: [0, 0.580, 0.515], tilt: -0.72 }, UPB = [0, Math.cos(B.tilt), Math.sin(B.tilt)], OUT = [0, -Math.sin(B.tilt), Math.cos(B.tilt)], onBoard = (x, s, o) => [x, B.foot[1] + UPB[1] * s + OUT[1] * o, B.foot[2] + UPB[2] * s + OUT[2] * o];
/** A shirt being washed: one cloth that is a loose wad against the board or a hard twist between two fists. */
class Linen {
  constructor(c) { this.n = 44; this.m = 26; this.mesh = mesh(grid(this.n, this.m, (u, v) => [u, v, 0], (u, v) => [c, 0x5c5a54, 0.06 + 0.62 * Math.pow(0.5 - 0.5 * Math.sin(v * 2 * PI * 5 + (u - 0.5) * 17 + Math.sin((u - 0.5) * 12)), 2.4)]), 'matte', true); this.mesh.frustumCulled = false; this.k = -1; this.w = 0; this.set(0, 0, 0); }
  /** k: 0 a wad, 1 wrung; w: how far it has been twisted; s: where on the board, so that the folds shift as it is rubbed. */
  set(k, w, s) {
    if (Math.abs(k - this.k) + Math.abs(w - this.w) + Math.abs(s - this.s) < 2e-3) return; this.k = k; this.w = w; this.s = s; const p = this.mesh.geometry.attributes.position, { n, m } = this;
    for (let i = 0; i <= n; i++) { const u = i / n, x = (u - 0.5) * mix(0.34, 0.40, k), t = Math.abs(x) / 0.125, fist = Math.exp(-(((Math.abs(x) - 0.125) / 0.030) ** 2)), end = Math.sqrt(Math.max(0, 1 - Math.pow(Math.abs(u * 2 - 1), 9))), mid = Math.max(0, 1 - t * t * 0.8);
      for (let j = 0; j <= m; j++) { const v = j / m * 2 * PI, c = Math.cos(v), q = Math.sin(v), f = 0.5 + 0.5 * Math.sin(v * 5 + x * 46 + Math.sin(x * 31) + s * 20), g = 0.5 + 0.5 * Math.sin(v * 3 + 2 - x * 27 - s * 33), loose = mix(1, 0.30, fist), wy = (0.020 + 0.050 * mid * (0.66 + 0.34 * g + 0.16 * Math.sin(x * 74 + 1))) * loose * (c < 0 ? 1.25 : 1), wz = (0.009 + 0.012 * mid + 0.020 * Math.pow(f, 1.4)) * mix(1, 0.75, fist), T = v + x * 38 * w, r = (0.0165 + 0.0065 * Math.pow(0.5 + 0.5 * Math.cos(T * 3), 0.7)) * mix(1, 0.78, fist), X = x + (1 - k) * 0.010 * g * (1 - fist); p.setXYZ(i * (m + 1) + j, X, mix(wy, r, k) * c * end, mix(wz, r, k) * q * end); } }
    p.needsUpdate = true; const g = this.mesh.geometry; g.computeVertexNormals(); const N = g.attributes.normal; for (let i = 0; i <= n; i++) { const A = i * (m + 1), Z = A + m, x = N.getX(A) + N.getX(Z), y = N.getY(A) + N.getY(Z), z = N.getZ(A) + N.getZ(Z), l = Math.hypot(x, y, z) || 1; N.setXYZ(A, x / l, y / l, z / l); N.setXYZ(Z, x / l, y / l, z / l); }
  }
}
export function* launder(me, S, copper) {
  const A = S.A, r = S.r, C = new Linen(0xa89b80); me.thing(S, C.mesh); let c = [0, 0.80, 0.40], k = 0, tw = 0, tip = B.tilt, turn = 0, s = 0.3, off = 1; const drops = Array.from({ length: 6 }, () => { const o = me.thing(S, mesh(once('drop', () => lathe([[0.0002, 0.006], [0.0016, 0.002], [0.0023, -0.001], [0.0016, -0.003], [0.0002, -0.0036]], 8, 0xdfe8ea)), 'wet')); o.visible = false; return { o, v: 0 }; }); let wet = 0, due = 0;
  /** Both fists close on the cloth, knuckles ahead; in wringing one goes over as the other goes under. */
  const fist = g => tool([c[0] + g * 0.125, c[1], c[2]], [-g, 0, 0], [0, -0.55 + g * turn * 0.75, 0.84], 0.24, 1.05, 0.017), L = () => fist(1), R = () => fist(-1), eye = () => c;
  A.after = dt => {
    C.mesh.visible = true; if (S.p.d < 16 || off) { C.set(k, tw, s); off = 0; } me.lay(S, C.mesh, c, rot(mix(tip, 0.1, k), 0, 0)); if (S.p.d > 14) return; wet = Math.max(0, wet - dt * 0.16); due -= dt;
    if (wet > 0.05 && due < 0) { due = 0.07 / wet; const o = drops.find(o => !o.o.visible); if (o) { o.o.visible = true; o.v = 0; me.lay(S, o.o, [c[0] + (Math.random() - 0.5) * 0.18, c[1] - 0.035, c[2] + (Math.random() - 0.5) * 0.02]); } }
    for (const o of drops) if (o.o.visible) { o.v += 9.8 * dt; o.o.position.y -= o.v * dt; if (o.o.position.y < S.p.mesh.position.y + 0.70) { o.o.visible = false; if (Math.random() < 0.3) me.noise(S, 'drip', 0.10, 1.5 + Math.random() * 0.5); } }
    if ((S.boil = (S.boil ?? 0) - dt) < 0) { S.boil = 0.24; me.world(S, [copper[0] + (Math.random() - 0.5) * 0.4, copper[1], copper[2] + (Math.random() - 0.5) * 0.4]); me.sp.set((Math.random() - 0.5) * 0.06, 0.24 + Math.random() * 0.1, (Math.random() - 0.5) * 0.06); me.puffs.add(me.at, me.sp, 2.3, 0.05, 0.30, 0.11); }
  };
  const place = o => () => c = onBoard(0, s, o), to = (p, d, o = {}) => { let q; return { d, arc: 0, ramp: 0.02, L, R, look: eye, start: () => { q = [...c]; }, run: (t, dt, u) => { const e = ease(u); c = q.map((v, i) => mix(v, p[i], e)); o.run?.(e, dt); }, ...o.also }; }, face = { look: eye, lean: 0.24, nod: 0.10 };
  c = onBoard(0, 0.34, 0.036); yield { d: 0.9, L, R, ramp: 0.8, ...face };
  for (;;) {
    for (let n = r.int(2, 3); n--;) { for (let i = r.int(5, 8); i--;) { const lo = r.range(0.165, 0.19), hi = r.range(0.31, 0.35), h = s; yield { d: r.range(0.42, 0.52), arc: 0, ramp: 0.02, L, R, ...face, start: () => { if (S.p.d < 12) me.noise(S, 'slide', 0.09, r.range(1.3, 1.6)); }, run: (t, dt, u) => { s = mix(h, lo, ease(u)); place(0.034)(); tip = B.tilt; } }; yield { d: r.range(0.40, 0.50), arc: 0, ramp: 0.02, L, R, run: (t, dt, u) => { s = mix(lo, hi, ease(u)); place(0.034 + 0.006 * Math.sin(u * PI))(); } }; }
      const dip = [0, 0.735, 0.515]; yield to([0, 0.84, 0.47], 0.45, { also: { look: eye, lean: 0.34, nod: 0.10 } }); yield to(dip, 0.35, { run: e => { if (e > 0.6 && !S.in) { S.in = true; me.noise(S, 'splash', 0.10, 1.5); } } }); S.in = false; for (let i = 0; i < 3; i++) yield to([(i % 2 ? -0.05 : 0.05), 0.733, 0.505 + 0.02 * (i % 2)], 0.34); yield to([0, 0.86, 0.48], 0.45, { run: () => { wet = 0.8; } }); s = 0.33; yield to(onBoard(0, s, 0.036), 0.4, { also: face }); }
    // up out of the water, and wrung
    yield to([0, 0.97, 0.47], 0.8, { run: () => { wet = 0.9; }, also: { lean: 0.10, nod: 0.06, look: eye } }); yield { d: 0.6, arc: 0, ramp: 0.02, L, R, run: (t, dt, u) => { k = ease(u); } };
    for (let i = 0; i < 3; i++) { const w0 = tw; yield { d: 0.9, arc: 0, ramp: 0.02, L, R, start: () => { me.noise(S, 'creak', 0.035, 2.2); }, run: (t, dt, u) => { const e = ease(u); turn = Math.sin(e * E) * 0.9; tw = mix(w0, 0.45 + i * 0.28, e); wet = Math.max(wet, Math.sin(u * PI) * (1 - i * 0.2)); } }; yield { d: 0.5, run: (t, dt, u) => { turn = 0.9 * (1 - ease(u)); } }; }
    if (r.chance(0.6)) yield* breather(me, S, {}); yield { d: 0.7, arc: 0, ramp: 0.02, L, R, ...face, run: (t, dt, u) => { k = 1 - ease(u); tw = mix(tw, 0, ease(u)); } }; s = 0.33; yield to(onBoard(0, s, 0.036), 0.7);
  }
}

// ---------------------------------------------------------------- the cradle
const CR = { x: -0.06, z: 0.80, L: 0.84, top: 0.56, R: 0.62 }; // from the chair it is rocked from: its middle, its length, the height of its side, the round of its rockers
const grain = (u, v, s) => { const k = v * 9 + 0.5 * Math.sin(u * 4 + s) + 0.18 * Math.sin(u * 11 + s * 3), f = k - Math.floor(k); return 0.10 + 0.34 * Math.pow(f, 2.2); }, plank = (p, n, t, c, seed = 0) => grid(20, 44, (u, v) => p(u, v), (u, v) => [c, 0x2e1c12, v > 0.485 && v < 0.505 ? 0.8 : grain(u, v, seed + (v > 0.495 ? 2.3 : 0))]);
function bassinet() {
  const l = [], W = 0x86684c, H = CR.L / 2, y0 = 0.17, y1 = CR.top, w0 = 0.125, w1 = 0.20, lx = y => mix(H - 0.05, H, (y - y0) / (y1 - y0)), wz = y => mix(w0, w1, (y - y0) / (y1 - y0));
  for (const s of [-1, 1]) for (const i of [0, 0.016]) { l.push(plank((u, v) => { const y = mix(y0, y1, v); return [mix(-lx(y), lx(y), u), y, s * (wz(y) - i)]; }, 0, 0, i ? 0x6e5440 : W, s)); l.push(plank((u, v) => { const y = mix(y0, y1 + (s < 0 ? 0 : 0.0), v), z = wz(y); return [s * (lx(y) - i), y, mix(-z, z, u)]; }, 0, 0, i ? 0x6e5440 : W, s + 3)); }
  l.push(plank((u, v) => [mix(-lx(y0), lx(y0), u), y0 + 0.004, mix(-w0, w0, v)], 0, 0, 0x6a4428)); for (const s of [-1, 1]) { l.push(rod([[-H - 0.004, y1, s * (w1 - 0.008)], [H + 0.004, y1, s * (w1 - 0.008)]], 0.0125, 0x9a6a3e, 9, 8)); l.push(rod([[s * (H - 0.008), y1, -w1], [s * (H - 0.008), y1, w1]], 0.0125, 0x9a6a3e, 9, 8)); }
  for (const s of [-1, 1]) for (const e of [-1, 1]) { l.push(lathe([[0.001, 0], [0.016, 0], [0.017, 0.38], [0.011, 0.395], [0.020, 0.412], [0.022, 0.428], [0.015, 0.444], [0.001, 0.449]], 12, 0x7a4e2c).translate(s * (H - 0.012), y0 + 0.005, e * (w1 - 0.006))); }
  for (const s of [-1, 1]) { const X = s * (H - 0.10), arc = (t, r) => [Math.sin(t) * r, CR.R - Math.cos(t) * r], pts = []; for (const [xo, f] of [[-0.016, -1], [0.016, 1]]) l.push(grid(26, 2, (u, v) => { const t = mix(-0.40, 0.40, u), [z, y] = arc(t, CR.R - v * 0.050 * (0.5 + 0.5 * Math.cos(t * 3.2))); return [X + xo, y, z]; }, [0x7a4e2c, 0x3a2214, 0.2])); for (const k of [0, 1]) l.push(grid(26, 1, (u, v) => { const t = mix(-0.40, 0.40, u), [z, y] = arc(t, CR.R - k * 0.050 * (0.5 + 0.5 * Math.cos(t * 3.2))); return [X + mix(-0.016, 0.016, v), y, z]; }, 0x84552f)); l.push(box(X - 0.014, 0.045, -0.105, 0.028, 0.135, 0.030, 0x7a4e2c), box(X - 0.014, 0.045, 0.075, 0.028, 0.135, 0.030, 0x7a4e2c)); }
  // the hood over the child's head, at her right hand's end
  for (const i of [0, 0.014]) l.push(grid(10, 84, (u, v) => { const t = v * PI, R = w1 - 0.004 - i; return [-H + 0.010 + u * 0.27, y1 + Math.sin(t) * (R * 0.95) + 0.006, Math.cos(t) * R]; }, (u, v) => [i ? 0x644a38 : W, 0x2e1c12, v * 7 % 1 < 0.09 ? 0.75 : grain(u, v * 2, Math.floor(v * 7))])); l.push(grid(3, 22, (u, v) => { const t = v * PI, R = (w1 - 0.006) * u; return [-H + 0.012, y1 + Math.sin(t) * R * 0.95, Math.cos(t) * R]; }, 0x7a5030)); l.push(rod(Array.from({ length: 15 }, (_, i) => { const t = i / 14 * PI, R = w1 - 0.010; return [-H + 0.280, y1 + Math.sin(t) * R * 0.95 + 0.006, Math.cos(t) * R]; }), 0.0105, 0x9a6a3e, 9, 42));
  return join(l);
}
function bedding() {
  const l = [], H = CR.L / 2, y = 0.43; l.push(grid(20, 14, (u, v) => { const s = v * 2 - 1, x = mix(-H + 0.043, H - 0.043, u); return [x, y + 0.02 * (1 - s * s) - 0.05 * Math.pow(Math.abs(s), 8), s * 0.145]; }, 0xd8d0bc)); // the mattress
  l.push(grid(12, 14, (u, v) => { const x = (u - 0.5), z = (v - 0.5), e = Math.pow(Math.max(0, (1 - (2 * x) ** 6) * (1 - (2 * z) ** 6)), 0.5); return [-H + 0.155 + x * 0.20, y + 0.012 + 0.040 * e - 0.022 * Math.exp(-((x / 0.3) ** 2) - ((z / 0.28) ** 2)), z * 0.27]; }, 0xece4d2)); // a pillow with a dent in it
  const C = [0xb0685c, 0xd8c8a4, 0x7a948c, 0xc8a060, 0x8a6a7c]; l.push(grid(46, 40, (u, v) => { const s = v * 2 - 1, x = mix(-H + 0.245, H - 0.03, u), body = Math.exp(-((s / 0.42) ** 2)) * (0.082 - 0.030 * u) * (0.9 + 0.12 * Math.sin(u * 7)) * sm(0, 0.10, u + 0.03), side = Math.abs(s) > 0.84 ? (Math.abs(s) - 0.84) / 0.16 : 0; return [x + 0.006 * Math.sin(v * 21), y + 0.030 + body + 0.003 * Math.sin(u * 31 + v * 17) - 0.030 * side * side, s * 0.158]; }, (u, v) => { const i = Math.floor(u * 7), j = Math.floor(v * 6), p = u * 7 % 1, q = v * 6 % 1; return u < 0.05 ? 0xe4dcc8 : p < 0.05 || q < 0.06 ? 0x5a4a44 : C[(i * 2 + j * 3 + (i * j) % 3) % 5]; }));
  return join(l);
}
/** The child asleep on its back, head a little to the side: a face in a knitted bonnet, and no more to be seen of it. */
function infant() {
  const R = 0.064, G = (x, y, cx, cy, rx, ry) => Math.exp(-(((x - cx) / rx) ** 2) - ((y - cy) / ry) ** 2), l = [], f = (u, v) => { const t = (u - 0.5) * 2.5, p = (v - 0.5) * 2.7, x = Math.sin(t) * Math.cos(p), y = Math.sin(p), z = Math.cos(t) * Math.cos(p); let k = 1 + 0.13 * G(x, y, 0, -0.18, 0.11, 0.13) + 0.05 * G(x, y, 0, 0.02, 0.07, 0.16) + 0.07 * (G(x, y, 0.40, -0.34, 0.26, 0.24) + G(x, y, -0.40, -0.34, 0.26, 0.24)) - 0.045 * (G(x, y, 0.31, 0.02, 0.15, 0.10) + G(x, y, -0.31, 0.02, 0.15, 0.10)) + 0.022 * (G(x, y, 0.31, 0.00, 0.10, 0.055) + G(x, y, -0.31, 0.00, 0.10, 0.055)) + 0.05 * G(x, y, 0, -0.47, 0.13, 0.06) - 0.03 * G(x, y, 0, -0.60, 0.16, 0.05) + 0.05 * G(x, y, 0, -0.76, 0.18, 0.12); return [x, y, z, k]; };
  l.push(grid(64, 64, (u, v) => { const [x, y, z, k] = f(u, v); return [x * R * 0.92 * k, y * R * k, z * R * 0.96 * k]; }, (u, v) => { const [x, y] = f(u, v), lip = G(x, y, 0, -0.47, 0.115, 0.045), ch = G(x, y, 0.42, -0.34, 0.20, 0.17) + G(x, y, -0.42, -0.34, 0.20, 0.17); return [0xeebc9e, 0xd06a58, Math.min(1, lip * 0.75 + ch * 0.30)]; }));
  const on = (x, y, o = 0.0004) => { const p = Math.asin(y), t = Math.asin(x / Math.cos(p)), [a, b, z, k] = f(t / 2.5 + 0.5, p / 2.7 + 0.5), s = k * R + o; return [a * s * 0.92, b * s, z * s * 0.96]; }, line = (q, w, c) => l.push(rod(Array.from({ length: 13 }, (_, i) => on(...q(i / 6 - 1))), u => w * (0.35 + 0.65 * Math.sin(Math.min(1, Math.max(0, u)) * PI)), c, 6, 30));
  for (const s of [-1, 1]) { line(t => [s * 0.31 + t * 0.135, -0.055 + 0.045 * t * t], 0.00085, 0x5a3426); line(t => [s * 0.31 + t * 0.12, 0.055 - 0.030 * t * t], 0.0005, 0xd09a80); line(t => [s * 0.32 + t * 0.14, 0.215 - 0.045 * t * t], 0.0008, 0xc89474); l.push(lathe([[0.0001, 0.0005], [0.0016, 0.0003], [0.0021, -0.0006]], 8, 0x9a5044).rotateX(E + 0.5).translate(...on(s * 0.045, -0.225, -0.0002))); } line(t => [t * 0.125, -0.475 + 0.020 * t * t - 0.012 * Math.cos(t * 6)], 0.0008, 0x8a4038);
  l.push(grid(40, 26, (u, v) => { const t = u * 2 * PI, p = v * 1.98, rib = 1 + 0.012 * Math.sin(t * 34) + (v > 0.93 ? 0.05 : 0), x = Math.sin(p) * Math.cos(t), y = Math.sin(p) * Math.sin(t), z = -Math.cos(p); return [x * R * 1.03 * rib, y * R * 1.10 * rib, z * R * 1.05 * rib]; }, (u, v) => [v > 0.92 ? 0xf0e8d8 : 0xe0d4b8, 0x8a7a5a, 0.16 + 0.16 * Math.sin(u * 2 * PI * 34)]));
  return join(l);
}
export function* lull(me, S) {
  const A = S.A, r = S.r, N = me.thing(S, mesh(once('bassinet', bassinet), 'wood', true)), Bq = new Q(), C = me.thing(S, mesh(once('bedding', bedding), 'matte', true)), I = me.thing(S, mesh(once('infant', infant), 'matte')); C.receiveShadow = I.receiveShadow = true; let amp = 0.10, t0 = 0, phi = 0, breath = 0, was = 0;
  const place = (x, y, z) => { a.set(x, y - CR.R, z).applyQuaternion(Bq); return [CR.x + a.x, CR.R + a.y, CR.z + CR.R * phi + a.z]; }, head = [-CR.L / 2 + 0.165, 0.502, 0.0];
  const rim = () => { const at = place(-0.10, CR.top + 0.020, -0.190); return hand(at, [0.16, -0.42, 0.89], [0.96, 0.12, -0.10], 0.62, 0.013); }, see = () => a.set(...place(...head)).applyMatrix4(A.m).clone(), lap = hand([0.10, 0.638, 0.27], [-0.62, -0.22, 0.75], [-0.74, 0.20, -0.62], 0.30, 0.004);
  A.after = dt => { t0 += dt * 2.6; phi = amp * Math.sin(t0); breath += dt; Bq.setFromAxisAngle(a.set(1, 0, 0), phi); me.lay(S, N, place(0, 0, 0), Bq); me.lay(S, C, place(0, 0.0012 * Math.sin(breath * 2.4), 0), Bq); me.lay(S, I, place(head[0], head[1], head[2]), Bq.clone().multiply(rot(0, 0, -E)).multiply(rot(0, 0, 0)).multiply(new Q().setFromAxisAngle(b.set(1, 0, 0), -E)).multiply(new Q().setFromAxisAngle(b.set(0, 1, 0), -0.28))); if (was < 0 !== phi < 0 && amp > 0.05 && S.p.d < 9 && Math.random() < 0.4) me.noise(S, 'creak', 0.022, 1.5 + Math.random() * 0.3); was = phi; };
  yield { d: 1.0, R: rim, L: lap, look: see, lean: 0.16, nod: 0.06 };
  for (;;) {
    S.p.speak = true; yield { d: r.range(5, 8), R: rim, look: see }; S.p.speak = false; yield { d: r.range(1.5, 3), R: rim, look: see }; if (r.chance(0.4)) { yield { d: 2.4, R: rim, look: [0.9, 1.0, 3.2], lean: 0.10 }; }
    if (r.chance(0.55)) { // lets it come to rest, and draws the cover up with the other hand
      yield { d: 2.0, R: rim, look: see, lean: 0.24, run: (t, dt, u) => { amp = mix(0.10, 0, ease(u)); } }; const on = (x, z, up) => hand(place(x, 0.512 + up, z - 0.085), [-0.34, -0.56, 0.76], [-0.90, 0.10, -0.33], 0.22, 0); yield { d: 1.2, L: on(0.08, -0.05, 0.13), R: rim, look: see, lean: 0.42, nod: 0.02 }; yield { d: 0.5, arc: 0, L: on(0.10, 0, 0) }; yield { d: 1.0, arc: 0, L: on(0.02, -0.02, 0.008) }; for (let i = 0; i < 3; i++) { yield { d: 0.5, L: on(0.03, -0.02, 0.022), arc: 0 }; yield { d: 0.45, L: on(0.03, -0.02, 0.006), arc: 0 }; }
      yield { d: 0.5, arc: 0, L: on(0.08, -0.05, 0.13) }; yield { d: 1.1, L: lap, look: see, lean: 0.16 }; yield { d: 2.0, R: rim, run: (t, dt, u) => { amp = mix(0, 0.10, ease(u)); } }; }
  }
}

/** Sets the household going. crowd.add draws from its own dice, so whoever is added here comes after everybody else. */
export function houseFolk(crowd, rooms) {
  const H = crowd.habits, r = rng(6611), out = {}, put = (key, as, x, z, yaw, o) => { const h = HOMES.find(h => h.key === key), room = rooms.find(r => r.tall?.part === key), X = HOUSE.ox - (z + HOUSE.z), Z = HOUSE.oz + x + h.a, p = crowd.add({ ...randomLook(r, [as]), coat: 0, act: 'sit', height: 0.97, hat: '', y: h.y, ...o }, X, Z, yaw - E); p.fixed = p.solid = true; p.shop = room; p.d = 99; return p; };
  out.sailor = put('sailor', 'karl', CARVING.x, CARVING.z, CARVING.yaw, { hat: 'cap', hatColor: 0x2a3244 }); H.give(out.sailor, s => whittle(H, s));
  const W = HOMES.find(h => h.key === 'wash'); out.washer = put('wash', 'vera', ...WASH.at, { act: 'listen', apron: 0xb0aa9a }); H.give(out.washer, s => launder(H, s, [W.b - W.a - 0.48 - WASH.at[0], 0.80, -3.30 - WASH.at[1]]));
  out.mother = put('cradle', 'june', ...CRADLE.chair); H.give(out.mother, s => lull(H, s)); return out;
}
