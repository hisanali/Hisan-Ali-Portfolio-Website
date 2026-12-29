// The two at work in the boatbuilder's shed: one fastens the lap of the new strake with copper nails, one planes a plank for the next.
import * as THREE from '../vendor/three.module.js';
import { ease, hand, rot, tool } from './hands.js';
import { box, grid, join, lathe, mesh, rod } from './wares.js';
import { AT, BENCH, BOAT, LAP_NAILS, V as strake, nailAt } from './shed.js';
import { hull } from './boats.js';

const PI = Math.PI, V = THREE.Vector3, UP = new V(0, 1, 0), LEN = 0.045, HEAD = 0.262, FACE = 0.052, COPPER = 0xc07446, mix = (a, b, t) => a + (b - a) * t;
const made = {}, once = (k, f) => made[k] ??= f(), a = new V(), b = new V(), c = new V(), Q = new THREE.Quaternion();
const N0 = nailAt(LAP_NAILS / 2 - 0.5);
/** Where each of them stands, in the hall's frame; the nail box is on a stool by the fastener's left hand. */
export const POST = { nailer: [N0.p[0] + 0.54, N0.p[2] - 0.12], planer: [1.15, -6.1], stool: [N0.p[0] + 0.54 - 0.18, N0.p[2] + 0.37], tray: 0.76 };

/** The fist closes at the origin, the head is at the far end of the handle, and its face looks along +z. */
const hammer = () => mesh(once('hammer', () => join([
  rod([[0, -0.085, 0], [0, -0.02, 0.001], [0, 0.10, 0], [0, 0.20, 0], [0, HEAD + 0.014, 0]], u => 0.0148 - 0.0052 * Math.sin(Math.min(1, u * 1.15) * PI * 0.75), 0xa88452, 10, 18), box(-0.007, HEAD + 0.010, -0.009, 0.014, 0.006, 0.018, 0x8a6a40),
  box(-0.0115, HEAD - 0.012, -0.014, 0.023, 0.024, 0.028, 0x4c5054), lathe([[0.0095, 0.010], [0.0085, 0.030], [0.0125, 0.036], [0.0132, 0.047], [0.0118, FACE], [0.0001, FACE]], 18, 0x70767c).rotateX(PI / 2).translate(0, HEAD, 0), lathe([[0.0095, 0.010], [0.0080, 0.024], [0.0110, 0.034], [0.0100, 0.044], [0.0050, 0.050], [0.0001, 0.051]], 16, 0x5c6268).rotateX(-PI / 2).translate(0, HEAD, 0)])), 'steel', true);
/** A square copper nail, middle at the origin, point at +y. */
const nail = () => mesh(once('nail', () => { const s = 0.0016, h = LEN / 2; return join([grid(6, 4, (u, v) => { const k = u < 0.8 ? 1 : 1 - (u - 0.8) / 0.2 * 0.85, i = Math.floor(v * 4 + 1e-6) % 4, [x, z] = [[-1, -1], [1, -1], [1, 1], [-1, 1]][i]; return [x * s * k, -h + u * LEN, z * s * k]; }, COPPER), lathe([[0.0001, -h - 0.0016], [0.0030, -h - 0.0012], [0.0052, -h], [0.0001, -h + 0.0006]], 8, COPPER)]); }), 'steel');

export function* fasten(me, S) {
  const A = S.A, p = S.p, r = S.r, inv = A.m.clone().invert(), at = v => new V(v[0] + AT.x, v[1], v[2] + AT.z).applyMatrix4(inv), way = d => d.clone().transformDirection(inv), n = LAP_NAILS, X = 1.3 / 2.6;
  const L = Array.from({ length: n }, (_, i) => { const q = nailAt(i, 0.0215); return { h: at(q.p), d: way(q.d) }; });
  const rail = x => { const z = POST.nailer[1] + x - BOAT.z, q = hull(BOAT.o, z / (BOAT.o.L / 2 * (1 + X * 0.03)), strake(6), 0); return at([q[0] + BOAT.x, q[1] + BOAT.y, POST.nailer[1] + x]); }; // the top edge of the strake, x to the left of him
  // heads driven home, shown as far as he has got
  const heads = me.thing(S, mesh(join(L.map(({ h, d }) => { const g = lathe([[0.0001, 0.0018], [0.0028, 0.0014], [0.0054, 0.0002], [0.0054, -0.001]], 8, COPPER); g.applyQuaternion(Q.setFromUnitVectors(UP, a.copy(d).negate())); return g.translate(h.x, h.y, h.z); })), 'steel')), each = heads.geometry.attributes.position.count / n; me.lay(S, heads, [0, 0, 0]); heads.far = 30; heads.frustumCulled = false; let k = 0; const show = () => { heads.geometry.setDrawRange(0, k * each); heads.visible = k > 0; };
  const H = me.thing(S, hammer()), N = me.thing(S, nail()); A.wield('R', H, 0.55); A.nib('L', N, LEN / 2, 0.021);
  const aim = L[0].h.clone(), from = new V(), D = new V(), E = new V(), G = new V(), D0 = new V(0.76, 0.65, 0).normalize(); let i = 0, th = 0.4, out = LEN, held = false, stuck = false; aim.addScaledVector(L[0].d, -LEN);
  const swing = () => { const e = L[i].d; D.copy(D0).addScaledVector(e, -D0.dot(e)).normalize(); G.copy(aim).addScaledVector(D, -HEAD).addScaledVector(e, -FACE - 0.13 * Math.sin(th)); G.y += 0.05 * Math.sin(th); const C = Math.cos(th), s = Math.sin(th); a.copy(D).multiplyScalar(C).addScaledVector(e, -s); b.copy(e).multiplyScalar(C).addScaledVector(D, s); return tool(G.toArray(), a.toArray(), b.toArray(), 0.55, 1.08, 0.013); };
  A.after = () => { N.visible = (held || stuck) && (p.mesh.visible || p.d < 26); if (stuck) { const { h, d } = L[i]; A.set3(N, a.copy(h).addScaledVector(d, LEN / 2 - out).toArray(), Q.setFromUnitVectors(UP, d)); } };
  /** The hammer goes to within a hand of nail j, standing `o` proud. */
  const go = (j, o, T = 0.42) => ({ start: () => { i = j; from.copy(aim); from.w = th; }, run: (t, dt, u) => { const e = ease(u); aim.copy(L[j].h).addScaledVector(L[j].d, -o); aim.lerpVectors(from, c.copy(aim), e); th = mix(from.w, T, e); } });
  const blow = (big, to, v) => { let o0 = 0, t0 = 0, hit = false; return { d: big ? 0.52 : 0.34, ramp: 0.05, arc: 0, R: swing, start: () => { o0 = out; t0 = th; hit = false; }, run: (t, dt, u) => {
    const top = big ? 0.95 : 0.42; th = u < 0.60 ? mix(t0, top, ease(u / 0.60)) : u < 0.80 ? top * (1 - ((u - 0.60) / 0.20) ** 2) : 0.10 * Math.sin((u - 0.80) / 0.20 * PI / 2); const w = Math.min(1, Math.max(0, (u - 0.78) / 0.05)); out = mix(o0, to, w); aim.copy(L[i].h).addScaledVector(L[i].d, -out); if (u >= 0.79 && !hit) { hit = true; tap(v); }
  }, end: () => { out = to; th = 0.10; } }; }, tap = v => me.sound?.eerie('tap' + r.int(0, 2), v, { pos: [p.pos.x, p.pos.z], rate: r.range(0.95, 1.06), bus: me.sound.street, wet: 0.9 });
  const T = [0.465, POST.tray + 0.035, 0.18], pick = A.pinch('L', T, [0.25, 0.86, -0.44], [-0.25, -0.44, 0.86], 0.021, 0.66), hold = () => { const { h, d } = L[i], tip = a.copy(h).addScaledVector(d, LEN - out); return A.pinch('L', tip.toArray(), [-d.x, -d.y, -d.z], [-0.62, 0.42, 0.66], Math.max(0.020, 0.021 + LEN - out), 0.66); };
  const lie = (x, y = 0) => { const q = rail(Math.min(x, 0.38)); return hand([q.x, q.y + 0.016 + y, q.z - 0.012], [-0.22, -0.16, 0.96], [-0.96, 0.10, -0.20], 0.62, 0.012); }, see = () => a.copy(L[i].h).applyMatrix4(A.m).clone();
  const begin = () => { k = r.int(5, 7); show(); }; begin(); i = k; aim.copy(L[i].h).addScaledVector(L[i].d, -LEN); yield { d: 0.9, R: swing, L: lie(0.25), look: see, lean: 0.10 };
  for (;;) {
    while (k < n) {
      const s = r.range(0.92, 1.1), j = k; out = LEN;
      yield { d: 0.62 * s, L: pick, look: T, lean: 0.20, tilt: -0.09, twist: 0.05, R: swing, ...go(j, LEN, 0.55), end: () => { held = true; A.nib('L', N, LEN / 2, 0.021); } }; yield { d: 0.16 };
      yield { d: 0.66 * s, L: hold, look: see, lean: 0.16, tilt: 0, twist: 0.10, ramp: 0.6 }; yield { d: 0.14, end: () => { stuck = true; held = false; A.drop('L'); } };
      yield blow(0, LEN - 0.005, 0.10); yield blow(0, LEN - 0.010, 0.12); yield blow(0, LEN - 0.016, 0.14);
      { const x = L[j].h.x + 0.23; yield { d: 0.40 * s, L: lie(x), run: (t, dt, u) => { th = mix(0.10, 0.5, ease(u)); } }; }
      yield blow(1, 0.016, 0.26); yield blow(1, 0.006, 0.28); yield blow(1, 0, 0.30); stuck = false; k = j + 1; show();
      if (r.chance(0.5)) yield blow(0, 0, 0.16); yield { d: 0.2 * s, run: (t, dt, u) => { th = mix(0.10, 0.4, ease(u)); } };
    }
    // every nail is home: he goes back along the lap, hardens them up, and feels for one that stands proud
    out = 0; let still = r.int(5, 9);
    do {
      const j = r.int(5, n - 1), x = L[j].h.x + 0.22; yield { d: 0.75, L: lie(x), look: see, lean: 0.17, twist: 0.12, R: swing, ...go(j, 0) }; for (let m = r.int(2, 3); m--;) yield blow(0, 0, 0.13); yield { d: 0.25, run: (t, dt, u) => { th = mix(0.10, 0.4, ease(u)); } };
      if (!--still) { still = r.int(5, 9); const S0 = L[n - 1].h.x + 0.10, S1 = 0.37; yield { d: 0.8, lean: 0.14, L: lie(S1), look: () => a.copy(rail(S1)).applyMatrix4(A.m).clone(), twist: 0.05 }; let q = S1; yield { d: 2.6, lean: 0.14, ramp: 0.2, arc: 0, L: () => lie(q), look: () => a.copy(rail(q)).applyMatrix4(A.m).clone(), run: (t, dt, u) => { q = mix(S1, S0 + 0.12, ease(u)); } }; yield { d: 0.9, lean: 0.0, twist: 0, look: r.pick([[2.6, 1.5, 2.2], [-1.6, 1.5, 3.0], [0.6, 1.7, 3.5]]) }; yield { d: r.range(1.6, 3.2) }; }
    } while (p.mesh.visible && p.d < 30); begin();
  }
}

/** A jack plane: the middle of its sole at the origin, going along +z. */
const jack = () => { const W = 0.033, BE = [0x9a7446, 0x86623a], o = new THREE.Group(), w = [box(-W, 0, -0.19, 2 * W, 0.062, 0.148, BE[0]), box(-W, 0, 0.042, 2 * W, 0.062, 0.148, BE[0]), box(-W, 0, -0.042, 0.007, 0.062, 0.084, BE[0]), box(W - 0.007, 0, -0.042, 0.007, 0.062, 0.084, BE[0]), box(-W + 0.007, 0.001, -0.042, 2 * W - 0.014, 0.004, 0.084, 0x120c08),
  box(-0.024, -0.052, -0.006, 0.048, 0.104, 0.010, 0x7a5830).rotateX(-0.80).translate(0, 0.050, 0.006), // the wedge
  rod([[0, 0.055, -0.150], [0, 0.085, -0.142], [0, 0.115, -0.128], [0, 0.148, -0.120], [0, 0.160, -0.132]], u => 0.0135 + 0.0022 * Math.cos(u * 9), 0x7a5230, 12, 20), lathe([[0.012, 0], [0.014, 0.004], [0.010, 0.016], [0.017, 0.032], [0.0175, 0.040], [0.010, 0.048], [0.0001, 0.049]], 16, 0x7a5230).translate(0, 0.061, 0.125)];
  o.add(mesh(once('jack', () => join(w)), 'wood', true), mesh(once('jackiron', () => box(-0.025, -0.060, -0.003, 0.050, 0.150, 0.003, 0x787e84).rotateX(-0.80).translate(0, 0.050, -0.006)), 'steel', true)); return o; };
const TURNS = 2.1, curlAt = u => { const f = u * TURNS * 2 * PI, R = 0.009 + 0.015 * u; return [Math.sin(f) * R, -Math.cos(f) * R, f]; };
const shaving = () => mesh(once('shaving', () => { const s = grid(40, 2, (u, v) => { const [z, y] = curlAt(u); return [(v - 0.5) * 0.044 + 0.004 * Math.sin(u * 7) + u * 0.006, y, z]; }, (u, v) => u < 0.5 ? 0xe0bc88 : 0xd2aa74); return s; }), 'matte');

export function* plane(me, S) {
  const A = S.A, p = S.p, r = S.r, SOLE = BENCH.y + 0.0285, X = -(POST.planer[0] - 0.742), J = me.thing(S, jack()), n = 26, pool = Array.from({ length: n }, () => { const o = me.thing(S, shaving()); o.far = 0; o.frustumCulled = false; return o; }), I = pool[0].geometry.index?.count ?? pool[0].geometry.attributes.position.count;
  const life = pool.map((_, i) => ({ on: false, t: 1, at: new V(), to: new V(), q: new THREE.Quaternion(), a: r.range(0, 6.3) })); let z = 0.18, up = 0, cut = 0, now = 0;
  pool.forEach(o => { o.geometry = o.geometry.clone(); }); // each is drawn as far as it has been cut
  const tote = () => tool([X, SOLE + up + 0.112, z - 0.133], [0.10, 0.93, 0.34], [0, -0.34, 0.94], 0.45, 1.05, 0.0135), knob = () => hand([X + 0.002, SOLE + up + 0.098, z + 0.124], [-0.42, -0.26, 0.87], [-0.90, -0.02, -0.43], 1.0, 0.019), see = () => a.set(X, SOLE, z + 0.10).applyMatrix4(A.m).clone();
  A.after = dt => { A.set3(J, [X, SOLE + up, z], rot(up * 1.6, 0, 0));
    pool.forEach((o, i) => { const f = life[i], near = p.mesh.visible && p.d < 26; o.visible = near && f.on; if (!f.on) return;
      if (i === now && cut > 0 && f.t === 1) { const [cz, cy, ph] = curlAt(cut), t = ph - 1.9, C = Math.cos(t), s = Math.sin(t); /* it turns over on itself as it comes up through the mouth */ o.geometry.setDrawRange(0, Math.max(3, Math.floor(I * cut / 3) * 3)); f.at.set(X, SOLE + up + 0.064 - (cy * C - cz * s), z + 0.026 - (cy * s + cz * C)); f.q.copy(rot(t, 0, 0)); }
      else if (f.t < 1) { f.t = Math.min(1, f.t + (dt || 0.016) / 0.62); const u = f.t; f.at.lerpVectors(f.from, f.to, u); f.at.y = mix(f.from.y, f.to.y, u * u) + 0.05 * Math.sin(PI * Math.min(1, u * 1.6)) * (1 - u); f.q.copy(f.q0).slerp(f.q1, ease(u)); }
      A.set3(o, f.at.toArray(), f.q); }); };
  A.R.low = 0.20; // the elbow drives from behind the plane, close by the ribs
  yield { d: 0.9, R: tote, L: knob, look: see, lean: 0.16, twist: -0.22 };
  for (;;) {
    for (let m = r.int(6, 10); m--;) {
      const s = r.range(0.92, 1.12), z0 = r.range(0.14, 0.18), z1 = r.range(0.41, 0.45), was = z; now = (now + 1) % n; const f = life[now];
      yield { d: 0.62 * s, lean: 0.06, twist: -0.32, look: see, R: tote, L: knob, ramp: 0.1, run: (t, dt, u) => { z = mix(was, z0, ease(u)); up = 0.022 * Math.sin(PI * u); } };
      yield { d: 0.10, run: () => { up = 0; } };
      yield { d: 0.86 * s, lean: 0.36, twist: -0.12, start: () => { cut = 0.02; f.on = true; f.t = 1; me.sound?.eerie('shave' + r.int(0, 2), 0.17, { pos: [p.pos.x, p.pos.z], rate: 0.95 / s, bus: me.sound.street, wet: 0.8 }); }, run: (t, dt, u) => { const e = u < 0.5 ? 2 * u * u * 0.9 + 0.1 * u : 1 - (1 - u) * (1 - u) * 1.9 + 0.0 * u; z = mix(z0, z1, Math.min(1, Math.max(0, e))); cut = Math.max(cut, 0.02 + 0.98 * (z - z0) / (z1 - z0)); } };
      yield { d: 0.16, end: () => { f.from = f.at.clone(); f.q0 = f.q.clone(); f.q1 = rot(r.range(-0.3, 0.3), f.a, r.pick([0, PI / 2]) + r.range(-0.2, 0.2)); f.to.set(r.range(-0.15, 0.22), 0.020, r.range(0.62, 1.10)); f.t = 0; cut = 0; } }; // it drops off the end of the cut
    }
    if (r.chance(0.6)) { let q = 0.08; const flat = () => hand([X + 0.01, SOLE + 0.012, z + 0.27 + q], [-0.55, -0.06, 0.83], [-0.83, 0.02, -0.55], 0.16, 0.004); const back = z; yield { d: 0.8, run: (t, dt, u) => { z = mix(back, 0.15, ease(u)); }, lean: 0.24, twist: -0.32, look: () => a.set(X, SOLE, z + 0.4).applyMatrix4(A.m).clone() }; yield { d: 0.45, L: flat, lean: 0.45, twist: -0.12 }; yield { d: 1.5, ramp: 0.1, arc: 0, L: flat, lean: 0.45, run: (t, dt, u) => { q = 0.08 - 0.07 * Math.sin(PI * u); } }; yield { d: 0.6, L: knob, lean: 0.16 }; } // a palm along the wood tells him where it is still high
    else { const back = z; yield { d: 0.8, lean: 0.20, twist: -0.32, run: (t, dt, u) => { z = mix(back, 0.15, ease(u)); }, look: r.pick([[2.4, 1.4, 2.0], [1.2, 1.5, 4.5], [0.3, 1.6, 4.0]]) }; yield { d: r.range(1.4, 2.6), lean: 0.12, twist: -0.20 }; }
  }
}
