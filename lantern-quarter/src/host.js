// The people of a tavern: the keeper who draws the ale and carries it round, and two who drink and talk. The Dry Anchor's, and the Last Lantern's.
import * as THREE from '../vendor/three.module.js';
import { ease, hand, rot, tool } from './hands.js';
import { box, grid, join, lathe, mesh, rag, rod } from './wares.js';
import { mug } from './habits.js';
import { mount } from './keep.js';
import { INN, SPOT, inn } from './tavern.js';
import { resolve } from './layout.js';

const PI = Math.PI, V = THREE.Vector3, Q = THREE.Quaternion, X = new V(1, 0, 0), a = new V(), b = new V(), q = new Q(), made = {}, once = (k, f) => made[k] ??= f(), wait = (d, o) => ({ d, ...o }), mix = (x, y, t) => x + (y - x) * t;
/** A house he keeps: how its plan lies in the world, which way he faces at the bar, at the casks and by the gap, where he stands, and the ways between. x, z on the plan; z runs back from the front wall. */
export const ANCHOR = { at: inn, here: v => [INN.z - v.z, v.x - INN.x], y: 0, w: INN.w, d: INN.d, face: { bar: PI / 2, cask: -PI / 2, gap: 0 }, tap: SPOT.tap, dir: [0, 1], bar: SPOT.bar.y, home: [SPOT.tap[0] - 0.10, -6.07], out: [[0.80, -6.17, 'bar'], [0.80, -4.75, 'bar']], to: [[1.95, -3.40, 'bar'], [SPOT.talk[0] - 0.08, SPOT.talk[1] - 0.615, 'bar']], back: [[1.95, -3.40, 'gap'], [0.80, -4.75, 'cask'], [0.80, -6.17, 'cask']], inside: v => v.x < INN.x };
const T = SPOT.table, ALE = (u) => u > 0.80 ? [0xc8b080, 0xdccca4, (u - 0.8) * 5] : [0x8a4a14, 0xa05c1c, u];

// ---- things
/** The ale in a mug: how full, 0 to 1. */
const BREW = (u) => u > 0.86 ? [0x2a160a, 0x6a4426, (u - 0.86) * 6] : [0x160a04, 0x24120a, u];
const pour = m => { const t = m.tea; if (!t.ale) { t.ale = true; t.geometry = once(m.brew ? 'coffee' : 'ale', () => lathe([[0.001, 0], [0.020, 0], [0.027, 0.0003], [0.034, 0.0012]], 22, m.brew ? BREW : ALE)); } t.visible = m.level > 0.02; t.position.y = 0.012 + 0.060 * m.level; const k = (0.0312 + 0.0032 * m.level) / 0.034; t.scale.set(k, 1, k); };
/** A stoneware jug: the fist closes at the origin on its handle, the jug stands off along +z, its lip beyond that. */
const JZ = 0.112, JY = -0.105, LIP = [0, JY + 0.212, JZ + 0.070];
const jug = brew => {
  const P = [[0.001, 0.006], [0.050, 0.006], [0.052, 0], [0.058, 0.003], [0.070, 0.035], [0.076, 0.075], [0.070, 0.120], [0.054, 0.158], [0.049, 0.178], [0.053, 0.200], [0.056, 0.206], [0.052, 0.207], [0.045, 0.178], [0.050, 0.155], [0.066, 0.118], [0.071, 0.075], [0.064, 0.034], [0.048, 0.012], [0.001, 0.011]];
  const o = mesh(once('jug', () => { const g = lathe(P, 34, (u, v, i) => i > 11 ? 0x8a6a48 : i > 6 ? [0x5c3a22, 0x4a2c18, u] : [0x857152, 0x6f5d42, 0.5 + 0.5 * Math.sin(v * 31)]), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i), k = Math.max(0, (y - 0.165) / 0.042), z = p.getZ(i), x = p.getX(i), w = Math.max(0, z / 0.056); if (k && z > 0) { p.setZ(i, z + 0.018 * k * k * w * w * w); p.setX(i, x * (1 - 0.25 * k * w * w)); p.setY(i, y + 0.006 * k * w * w * w); } } g.computeVertexNormals(); g.translate(0, JY, JZ); return join([g, rod([[0, JY + 0.186, JZ - 0.046], [0, JY + 0.192, JZ - 0.075], [0, JY + 0.170, JZ - 0.106], [0, 0, 0.002], [0, JY + 0.050, JZ - 0.092], [0, JY + 0.040, JZ - 0.066]], u => 0.0105 - 0.002 * Math.sin(u * PI), 0x6a4a2c, 10, 26)]); }), 'glaze', true);
  const t = o.ale = mesh(once(brew ? 'jugbrew' : 'jugale', () => lathe([[0.001, 0], [0.6, 0], [0.8, 0.0006], [1, 0.0016]], 28, brew ? BREW : ALE)), 'wet'); t.position.z = JZ; o.add(t); o.level = 0; o.fit = () => { t.visible = o.level > 0.02; const y = 0.014 + 0.150 * o.level; t.position.y = JY + y; const R = [[0.011, 0.048], [0.034, 0.064], [0.075, 0.071], [0.118, 0.066], [0.155, 0.050], [0.178, 0.045]]; let i = 0; while (i < R.length - 2 && R[i + 1][0] < y) i++; const r = mix(R[i][1], R[i + 1][1], (y - R[i][0]) / (R[i + 1][0] - R[i][0])); t.scale.set(r, 1, r); }; o.fit(); return o;
};
/** The key of a cask's tap: a stem and a bar across it. */
const key = () => mesh(once('key', () => join([lathe([[0.0062, -0.012], [0.0062, 0.018], [0.010, 0.020], [0.010, 0.030], [0.001, 0.031]], 14, 0x8a6e36), rod([[-0.030, 0.025, 0], [-0.012, 0.026, 0], [0.012, 0.026, 0], [0.030, 0.025, 0]], u => 0.0046 + 0.002 * Math.abs(u * 2 - 1), 0xa08040, 9, 14)])), 'steel', true);
const flow = (r, n, brew) => { const o = mesh(once('flow' + n + !!brew, () => rod([[0, 0, 0], [0.001, -0.3, 0.001], [-0.001, -0.7, 0], [0, -1, 0]], u => r * (1 - u * 0.35) + r * 0.12 * Math.sin(u * 17), brew ? 0x2c160a : 0xb06a20, 8, 16)), 'wet'); o.visible = false; o.far = 14; return o; };
/** The wet ring a jug leaves, and the drops beside it. */
const ring = () => { const m = new THREE.MeshStandardMaterial({ color: 0x1c1008, roughness: 0.08, transparent: true, opacity: 0, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }), o = new THREE.Mesh(once('ring', () => { const disc = (x, z, r0, r1, w) => grid(2, 40, (u, v) => { const t = v * PI * 2, k = 1 + w * Math.sin(t * 3 + 1) + w * 0.6 * Math.sin(t * 5); return [x + Math.cos(t) * mix(r0, r1, u) * k, 0, z + Math.sin(t) * mix(r0, r1, u) * k]; }, 0xffffff); return join([disc(0, 0, 0.046, 0.061, 0.03), disc(0.082, 0.025, 0.0002, 0.012, 0.12), disc(0.070, -0.040, 0.0002, 0.007, 0.10), disc(-0.078, 0.035, 0.0002, 0.009, 0.14)]); }), m); o.receiveShadow = true; m.side = THREE.DoubleSide; o.renderOrder = 2; return o; };

/** What the table and the keeper know of each other: he comes, the mugs stand still, he pours, he goes. */
export const table = () => ({ who: 0, host: false, still: [false, false], mugs: [], at: [], thanks: 0 });

// ---- at the table
/** Drinks, listens and has something to say; keeps off the mug while it is being filled. k: which of the two. */
export function* drink(H, S, G, k, other) {
  const A = S.A, r = S.r, p = S.p, him = H.face(other), O = [-0.15, T, k ? 0.445 : 0.47], C = H.thing(S, mug()), turn = rot(0, PI * 0.80, 0), near = rot(0, PI * 0.80 + 0.95, 0), F = { f: [0.77, 0.24, 0.59], s: [-0.18, 0.97, -0.16] }, take = at => hand([at[0], at[1] + 0.046, at[2]], F.f, F.s, 0.72, 0.036), lie = x => hand([x, T + 0.024, 0.375], [-0.80, 0.02, 0.60], [-0.60, 0.05, -0.80], 0.22, 0.004);
  C.level = k ? 0.45 : 0.7; C.brew = G.brew; pour(C); H.lay(S, C, O, turn); G.mugs[k] = C; G.at[k] = H.world(S, O, new V()); const FORE = lie(0.085), holdOn = { R: take(O), L: FORE }, KNEE = hand([0.125, 0.655, 0.20], [-0.20, -0.10, 0.97], [-0.97, 0.02, -0.20], 0.24, 0.004); // out of the way of the jug, on his thigh
  const sip = function* () {
    yield { d: 0.6, R: take(O), look: O, lean: 0.08, L: FORE }; mount(A, 'R', C, take(O), O, turn); A.grab('R', C); const o = A.R.held, q0 = o.q.clone(), p0 = o.p.clone(), slip = k => { k = k * k * (3 - 2 * k); q.setFromAxisAngle(a.set(0, 0, 1), -0.42 * k); o.q.copy(q).multiply(q0); o.p.copy(p0).applyQuaternion(q); };
    const deep = () => 0.62 + 0.50 * (1 - C.level), tip = u => { const m = A.mouth(), g = -0.12 - u * deep(), R = new Q().setFromAxisAngle(X, g).multiply(near), rim = b.set(0, 0.085, 0).applyQuaternion(R), k = new V(0, 0, -0.038).applyQuaternion(q.setFromAxisAngle(X, g)); return A.bring('R', [m[0] - rim.x - k.x, m[1] - rim.y - k.y - 0.004, m[2] - rim.z - k.z + 0.002], R, 0.72, 0.036); }; let u = 0; const l0 = C.level, l1 = Math.max(0, l0 - r.range(0.12, 0.20));
    yield { d: 1.0, R: () => tip(0), ramp: 0.95, look: null, lean: 0.0, run: (t, dt, e) => slip(e) }; yield { d: 1.5, ramp: 0.05, R: () => tip(u), nod: -0.07, run: (t, dt, e) => { u = Math.sin(PI * e); C.level = mix(l0, l1, ease((e - 0.25) / 0.5)); pour(C); } };
    yield { d: 1.0, R: () => A.bring('R', O, turn, 0.72, 0.036), look: him, nod: 0, lean: 0.06, run: (t, dt, e) => slip(1 - e) }; A.drop('R'); H.lay(S, C, O, turn); H.noise(S, 'cup', 0.2);
  };
  yield { d: 0.6, ...holdOn, look: him, lean: 0.06 };
  for (;;) {
    if (G.host) { // hands off, and room for the jug
      yield { d: 0.6, R: hand([-0.075, T + 0.026, 0.325], [0.80, 0.02, 0.60], [0.60, 0.05, -0.80], 0.22, 0.004), L: k ? FORE : KNEE, lean: -0.02, look: him }; G.still[k] = true; while (G.host) yield wait(0.2, { look: G.now === k ? () => G.lip : G.host === true ? him : () => G.host });
      G.still[k] = false; if (G.thanks & (1 << k)) { G.thanks &= ~(1 << k); yield { d: 0.3, nod: 0.12, look: () => G.eye }; p.speak = true; yield { d: 0.5, nod: 0 }; p.speak = false; yield wait(0.5); } yield { d: 0.6, ...holdOn, look: him, lean: 0.06 }; continue;
    }
    if (G.who === k) { // his turn to talk: a hand goes with it, now and then
      p.speak = true; const n = r.int(1, 3); for (let i = 0; i < n && !G.host; i++) { const s = r.range(-0.05, 0.03), up = hand([-0.17 + s, 0.965, 0.40], [0.30, 0.22, 0.93], [-0.72, 0.68, 0.08], 0.30, 0), kind = r.int(0, 2);
        if (kind === 0) { yield { d: 0.6, R: up, look: him, lean: 0.09 }; for (let j = r.int(1, 3); j--;) { yield { d: 0.24, arc: 0, R: hand([-0.17 + s, 0.925, 0.415], [0.30, 0.12, 0.95], [-0.72, 0.68, 0.08], 0.30, 0), nod: 0.04 }; yield { d: 0.28, arc: 0, R: up, nod: 0 }; } yield { d: 0.6, R: take(O) }; }
        else if (kind === 1) { yield { d: 0.6, L: hand([0.17, 0.955, 0.40], [-0.30, 0.20, 0.93], [0.60, 0.80, 0.05], 0.32, 0), look: him, tilt: 0.04 }; yield wait(r.range(0.4, 1.1)); yield { d: 0.6, L: FORE, tilt: 0 }; }
        else yield wait(r.range(1.2, 2.6), { look: r.chance(0.7) ? him : r.pick([[0.8, 1.0, 1.6], [-0.9, 1.2, 1.8]]), lean: 0.07 }); }
      p.speak = false; G.who = 1 - k; yield wait(0.4, { look: him }); continue;
    }
    if (C.level > 0.03 && r.chance(0.42)) { yield* sip(); yield { d: 0.3, R: take(O) }; continue; } // listening
    const g = r.int(0, 3); if (g === 0) { for (let i = r.int(1, 2); i--;) { yield { d: 0.24, nod: 0.11, look: him }; yield { d: 0.30, nod: 0 }; } } else if (g === 1) { yield { d: 0.5, lean: -0.05, nod: -0.05, look: him }; for (let i = 0; i < 4; i++) yield { d: 0.16, lean: i % 2 ? -0.05 : -0.02, run: (t, dt, u) => { p.gape = 0.22; } }; p.gape = 0; yield { d: 0.5, lean: 0.06, nod: 0 }; } else yield wait(r.range(1.0, 2.4), { look: him, tilt: r.range(-0.05, 0.05), lean: 0.06 });
    if (C.level <= 0.03 && r.chance(0.3)) yield { d: 0.9, look: O, nod: 0.05 };
  }
}

// ---- the keeper
/** A way over the open floor from one place in the room to another, keeping clear of whoever stands in it: corners only, or null when there is none. */
const CELL = 0.12;
function round(P, from, to, folk) {
  const NX = Math.floor(P.w / CELL), NZ = Math.floor(P.d / CELL);
  const mid = i => [(i % NX + 0.5) * CELL, -((i / NX | 0) + 0.5) * CELL], cell = p => Math.min(NX - 1, Math.max(0, p[0] / CELL | 0)) + NX * Math.min(NZ - 1, Math.max(0, -p[1] / CELL | 0));
  const floor = P.floor ??= Uint8Array.from({ length: NX * NZ }, (_, i) => { const w = P.at(...mid(i)), p = new V(w[0], P.y, w[1]); resolve(p, 0.23); return Math.hypot(p.x - w[0], p.z - w[1]) < 0.01 ? 1 : 0; });
  const near = folk.map(f => [f[0], f[1], Math.min(f[2], Math.hypot(f[0] - from[0], f[1] - from[1]) - 0.03)]), open = (x, z) => floor[cell([x, z])] && !near.some(f => Math.hypot(f[0] - x, f[1] - z) < f[2]), s = cell(from), e = cell(to); if (!open(...mid(e))) return null;
  const cost = new Float32Array(NX * NZ).fill(1e9), back = new Int32Array(NX * NZ).fill(-1), todo = new Set([s]); cost[s] = 0;
  while (todo.size) { let i = -1; for (const j of todo) if (i < 0 || cost[j] < cost[i]) i = j; if (i === e) break; todo.delete(i); const x = i % NX, z = i / NX | 0; for (let v = -1; v < 2; v++) for (let u = -1; u < 2; u++) { if (!u && !v || x + u < 0 || x + u >= NX || z + v < 0 || z + v >= NZ) continue; const j = x + u + NX * (z + v), c = cost[i] + Math.hypot(u, v); if (c < cost[j] - 1e-6 && open(...mid(j))) { cost[j] = c; back[j] = i; todo.add(j); } } }
  if (cost[e] > 1e8) return null; const all = [to]; for (let i = back[e]; i >= 0 && i !== s; i = back[i]) all.unshift(mid(i)); const see = (p, q) => { const n = Math.ceil(Math.hypot(q[0] - p[0], q[1] - p[1]) / 0.06); for (let k = 1; k < n; k++) if (!open(p[0] + (q[0] - p[0]) * k / n, p[1] + (q[1] - p[1]) * k / n)) return false; return true; };
  const out = []; let p = from, i = 0; while (i < all.length) { let k = all.length - 1; while (k > i && !see(p, all[k])) k--; out.push(p = all[k]); i = k + 1; } return out;
}
/** Draws a jug at the middle cask, carries it out past the end of the counter, fills whoever is low, comes back, and wipes up after the jug. */
export function* host(H, S, G, P = ANCHOR) {
  const A = S.A, p = S.p, r = S.r, J = H.thing(S, jug(P.brew)), K = H.thing(S, key()), C = H.thing(S, rag(0x857b66)), N = H.thing(S, ring()), W = H.thing(S, flow(0.0048, 1, P.brew)), i0 = new V(), IM = new THREE.Matrix4();
  const at = (x, y, z, o = new V()) => { const w = P.at(x, z); return o.set(w[0], P.y + y, w[1]); }, own = v => { IM.copy(A.m).invert(); return a.copy(v).applyMatrix4(IM).toArray(); }, { face, here } = P, [kx, ky, kz] = P.tap, ways = l => l.map(w => [w[0], w[1], face[w[2]]]), EYE = P.y + 1.55, ahead = d => [kx + d * P.dir[0], kz + d * P.dir[1]], tapAt = (d, y) => { const s = ahead(d); return at(s[0], ky + y, s[1]); }, OUT = tapAt(0.071, -0.050), KEY = tapAt(0.023, 0.034), BAR = P.bar;
  /** Along the given places, each with the way he faces there. Somebody standing in his road is looked at, and walked round. */
  const go = function* (...way) {
    const end = way[way.length - 1]; let t = 0, met = false;
    while (way.length) {
      const [x, z, yaw] = way[0], w = P.at(x, z); H.go(S, w[0], w[1], yaw);
      while (S.goal) { yield wait(0.05); const y = H.you, d = y ? Math.hypot(y.x - p.pos.x, y.z - p.pos.z) : 99; t = S.goal && d < 1.2 && Math.hypot(w[0] - p.pos.x, w[1] - p.pos.z) > 0.06 && (S.v ?? 0) < 0.05 && Math.abs(S.rate ?? 0) < 0.3 ? t + 0.05 : 0; if (t < 0.7) continue;
        t = 0; const u = here(y), folk = [[u[0], u[1], 0.56], ...H.crowd.list.filter(o => o !== p && !o.off && Math.hypot(o.pos.x - p.pos.x, o.pos.z - p.pos.z) < 6).map(o => [...here(o.pos), 0.44])], path = round(P, here(p.pos), end, folk), him = () => new V(H.you.x, EYE, H.you.z);
        if (path) { yield { d: 0.3, look: him, nod: 0.10 }; yield { d: 0.3, nod: 0 }; way = path.map((q, i) => { if (i === path.length - 1) return end; const f = P.at(...q), t = P.at(...path[i + 1]); return [...q, Math.atan2(t[0] - f[0], t[1] - f[1])]; }); break; }
        met = true; yield wait(1.2, { look: him }); }
      if (S.goal) { S.goal = null; yield { d: 0.05, look: null }; } else way = way.slice(1);
    }
    if (met) yield { d: 0.05, look: null };
  };
  const HOME = P.home, put = (o, v, yaw = 0) => { o.position.copy(v); o.quaternion.setFromAxisAngle(a.set(0, 1, 0), yaw); };
  let open = 0; K.far = 24; J.far = 30; J.level = 0.12; J.fit(); J.wet = 0;
  // where the jug is, by its foot: x, z in his own frame, y its foot, th how far it is tipped, w which way it looks
  const held = (foot, th = 0, w = 0) => { const c = Math.cos(th), s = Math.sin(th), e = [Math.sin(w), Math.cos(w)], o = [foot[0] - e[0] * JZ, foot[1] - JY, foot[2] - e[1] * JZ]; return tool(o, [e[0] * s, c, e[1] * s], [e[0] * c, -s, e[1] * c], 0.32, 1.02, 0.0105); };
  /** The same, by its lip: the ale leaves it there. */
  const lipAt = (L, th, w) => { const c = Math.cos(th), s = Math.sin(th), e = [Math.sin(w), Math.cos(w)], z = LIP[2] * c + LIP[1] * s, y = LIP[1] * c - LIP[2] * s; return tool([L[0] - e[0] * z, L[1] - y, L[2] - e[1] * z], [e[0] * s, c, e[1] * s], [e[0] * c, -s, e[1] * c], 0.32, 1.02, 0.0105); };
  A.wield('R', J, 0.32); const CARRY = () => held([-0.17, 0.99, 0.40], 0, 0.25), REST = [-0.04, BAR, 0.50], SIDE = [-0.36, BAR, 0.46], RAG = [0.36, BAR + 0.027, 0.47];
  A.after = () => { put(K, KEY, face.bar + open * PI / 2); };
  const wetAt = new V(), ragAt = new V(); { const c0 = P.at(...HOME); p.pos.x = c0[0]; p.pos.z = c0[1]; }
  { const m = new THREE.Matrix4().makeRotationY(face.bar).setPosition(p.pos); wetAt.set(...REST).applyMatrix4(m); wetAt.y += 0.0012; ragAt.set(...RAG).applyMatrix4(m); } put(N, wetAt); put(C, ragAt, face.bar);
  yield { d: 0.5, R: CARRY };
  for (;;) {
    // ---- at the cask
    yield* go([HOME[0], HOME[1], face.cask]); const o = own(OUT), under = [o[0], o[1] - 0.245, o[2] - 0.012], up = own(KEY), key0 = () => { const c = open * PI / 2; return hand([up[0] + 0.004, up[1] + 0.034, up[2] - 0.018], [-0.55, -0.42, 0.72], [-0.80 - 0.2 * c, 0.05, -0.58], 0.52, 0.007); };
    yield { d: 0.9, R: held(under), look: () => OUT, lean: 0.16 }; yield { d: 0.6, L: key0(), arc: 0.05 }; yield { d: 0.4, L: key0, ramp: 0.1, run: (t, dt, u) => { open = ease(u); } };
    H.noise(S, 'splash', 0.05, 1.7); W.gone = false; const f0 = J.level; let hiss = 0; yield { d: 5.2, look: () => J.position.clone().add(b.set(0, 0.06, 0)), run: (t, dt, u) => { J.level = mix(f0, 0.97, u); J.fit(); const y = i0.copy(J.ale.position).applyQuaternion(J.quaternion).add(J.position).y; W.position.copy(OUT); W.scale.y = Math.max(0.01, (OUT.y - y) * ease(t / 0.18)); if ((hiss -= dt) < 0) { hiss = 0.8; H.noise(S, 'drip', 0.10, 0.8 + u * 0.7); } } };
    yield { d: 0.35, L: key0, ramp: 0.1, run: (t, dt, u) => { open = 1 - ease(u); W.scale.x = W.scale.z = 1 - 0.7 * u; } }; W.gone = true; W.scale.x = W.scale.z = 1; yield wait(0.5); yield { d: 0.7, L: null, R: CARRY, lean: 0, look: null };
    // ---- round the end of the counter to the table
    yield* go(...ways(P.out)); G.host = H.face(p)(); yield* go(...ways(P.to));
    let guard = 0; while (!(G.still[0] && G.still[1]) && guard++ < 60) yield wait(0.2, { look: G.at[G.still[0] ? 1 : 0] });
    G.eye = H.face(p)(); p.speak = true; yield wait(0.8, { look: G.at[0] }); p.speak = false;
    for (const k of [1, 0]) { const m = G.mugs[k]; if (!m || !G.still[k] || m.level > 0.72) continue; const c = own(G.at[k]), w = Math.atan2(c[0] + 0.22, c[2] - 0.05), L = [c[0] - Math.sin(w) * 0.006, c[1] + 0.150, c[2] - Math.cos(w) * 0.006]; let th = 0.15; G.now = k; G.lip = G.at[k]; const tip = () => { const l = m.level, full = J.level; return 0.62 + 0.62 * (1 - full); };
      yield { d: 1.1, R: lipAt([L[0] - Math.sin(w) * 0.03, L[1] + 0.03, L[2] - Math.cos(w) * 0.03], 0.15, w), look: () => G.lip, lean: 0.39, twist: 0.13 + 0.42 * c[0] }; const need = tip(); yield { d: 0.6, R: () => lipAt(L, th, w), ramp: 0.2, run: (t, dt, u) => { th = mix(0.15, need, ease(u)); } };
      const l0 = m.level, j0 = J.level, d = 0.9 + (0.96 - l0) * 2.2, y0 = G.at[k].y; W.gone = false; H.noise(S, 'drip', 0.12, 0.9); hiss = 0.5; const lipNow = v => v.set(...LIP).applyQuaternion(J.quaternion).add(J.position);
      yield { d, R: () => lipAt(L, th, w), ramp: 0.05, run: (t, dt, u) => { m.level = mix(l0, 0.96, u); pour(m); J.level = j0 - (0.96 - l0) * 0.36 * u; J.fit(); th = tip() * 1; lipNow(W.position); W.scale.y = Math.max(0.01, (W.position.y - y0 - 0.012 - 0.060 * m.level) * ease(t / 0.15)); if ((hiss -= dt) < 0) { hiss = 0.6; H.noise(S, 'drip', 0.10, 1.0 + u * 0.7); } } };
      const t1 = th; yield { d: 0.45, R: () => lipAt(L, th, w), ramp: 0.05, run: (t, dt, u) => { th = mix(t1, 0.12, ease(u)); if (u > 0.25) W.gone = true; else { lipNow(W.position); W.scale.x = W.scale.z = 1 - 3 * u; } } }; W.gone = true; W.scale.x = W.scale.z = 1; G.thanks |= 1 << k; yield { d: 0.6, R: held([c[0] * 0.4 - 0.1, 1.02, 0.42], 0, w * 0.5), lean: 0.08, twist: 0 }; }
    G.now = -1; yield { d: 0.7, R: CARRY, lean: 0, look: () => G.at[0] }; G.host = false; yield wait(0.3);
    // ---- and back
    yield* go(...ways(P.back), [HOME[0], HOME[1], face.bar]);
    yield { d: 0.9, R: held([REST[0], REST[1] + 0.05, REST[2]]), look: REST, lean: 0.10 }; yield { d: 0.35, R: held(REST), arc: 0 }; H.noise(S, 'knock', 0.12, 1.4); N.material.opacity = 0.72; yield wait(0.2); A.drop('R'); { const w = J.quaternion.clone(); A.set3(J, [REST[0], REST[1] - JY, REST[2] - JZ], new Q()); } yield { d: 0.6, R: hand([-0.27, BAR + 0.006, 0.36], [0.30, 0.0, 0.95], [0.95, 0.02, -0.30], 0.14, 0), L: hand([0.20, BAR + 0.006, 0.33], [-0.30, 0.0, 0.95], [-0.95, 0.02, -0.30], 0.14, 0), look: [0.3, 1.45, 4], lean: 0.10 };
    for (let i = r.int(1, 3); i--;) { const y = H.you, d = y ? Math.hypot(y.x - p.pos.x, y.z - p.pos.z) : 99; if (d < 5 && P.inside(y)) { const v = new V(y.x, EYE, y.z); yield { d: 0.3, nod: 0.12, look: v }; yield { d: 0.5, nod: 0 }; yield wait(r.range(0.8, 1.6), { look: () => new V(H.you.x, EYE, H.you.z) }); } else yield wait(r.range(1.4, 2.8), { look: r.pick([[0.3, 1.45, 4], [1.9, 1.2, 2.4], [-0.8, 1.2, 4], [2.0, 1.2, 3.6]]) }); }
    // the jug moved over, and what it left is wiped away
    const grip = held(REST); yield { d: 0.6, R: { ...grip, at: [grip.at[0] - 0.03, grip.at[1], grip.at[2] - 0.05], curl: 0.35 }, look: REST, lean: 0.12 }; yield { d: 0.25, R: grip, arc: 0 }; A.wield('R', J, 0.32); yield { d: 0.3, R: held([REST[0], REST[1] + 0.03, REST[2]]), arc: 0 }; yield { d: 0.6, R: held([SIDE[0], SIDE[1] + 0.02, SIDE[2]]), look: REST }; yield { d: 0.25, R: held(SIDE), arc: 0 }; H.noise(S, 'knock', 0.08, 1.5); A.drop('R'); A.set3(J, [SIDE[0], SIDE[1] - JY, SIDE[2] - JZ], new Q());
    const paw = c => hand([c[0], c[1] + 0.020, c[2]], [-0.85, -0.36, 0.35], [-0.35, 0, -0.9], 0.6, 0.01); yield { d: 0.6, R: hand([-0.27, BAR + 0.006, 0.34], [0.30, 0.0, 0.95], [0.95, 0.02, -0.30], 0.14, 0), L: paw(RAG), look: RAG, lean: 0.16 }; A.grab('L', C); const Y = rot(); H.noise(S, 'slide', 0.05, 1.6);
    yield { d: 0.5, L: A.bring('L', [REST[0] + 0.05, RAG[1], REST[2]], Y), look: REST, lean: 0.20 }; yield { d: 3.4, ramp: 0.2, look: REST, run: (t, dt, u) => { N.material.opacity = 0.72 * (1 - ease(u * 1.15)); }, L: t => A.bring('L', [REST[0] + 0.01 + 0.085 * Math.cos(t * 5.2), RAG[1], REST[2] + 0.055 * Math.sin(t * 5.2)], rot(0, 0.25 * Math.cos(t * 2.6), 0)) }; N.material.opacity = 0; const far = r.range(0.1, 0.2); yield { d: 2.2, ramp: 0.3, lean: 0.14, look: [far, BAR, 0.5], L: t => A.bring('L', [far + 0.12 * Math.cos(t * 3.4), RAG[1], 0.46 + 0.05 * Math.sin(t * 6.8)], rot(0, 0.2, 0)) };
    yield { d: 0.6, L: A.bring('L', RAG, Y), look: RAG }; A.drop('L'); H.lay(S, C, RAG); yield { d: 0.6, L: null, R: null, lean: 0, look: [0.3, 1.45, 4] }; yield wait(r.range(3, 7), { look: r.pick([[0.3, 1.45, 4], [1.6, 1.2, 3.8]]) });
    const g2 = held(SIDE); yield { d: 0.7, R: { ...g2, at: [g2.at[0] - 0.03, g2.at[1], g2.at[2] - 0.05], curl: 0.35 }, look: SIDE, lean: 0.10 }; yield { d: 0.25, R: g2, arc: 0 }; A.wield('R', J, 0.32); yield { d: 0.7, R: CARRY, lean: 0, look: null };
  }
}
