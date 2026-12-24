// People who are neither selling nor passing: customers with a list or a palm full of coins, pairs in conversation, sitters with something in their hands.
import * as THREE from '../vendor/three.module.js';
import { hand, ease } from './hands.js';
import { mesh, rod, lathe, join, grid } from './wares.js';
import { employ, mount } from './keep.js';
import { rng } from './layout.js';

const V = THREE.Vector3, Q = THREE.Quaternion, PI = Math.PI, a = new V(), made = {}, once = (k, f) => made[k] ??= f(), wait = (d, o) => ({ d, ...o }), mix = (x, y, t) => x + (y - x) * t;

// ---- what they carry
/** A slip of paper with lines of writing, folded once across: the middle at the origin, its top along +z, face up. */
const slip = (w = 0.050, h = 0.082) => mesh(once('slip' + w, () => { const lay = s => (u, v) => { const z = (v - 0.5) * 2 * h; return [(u - 0.5) * 2 * w, s * 0.0004 + 0.006 * Math.abs(z / h) + 0.004 * Math.pow(u * 2 - 1, 2) + 0.0006 * Math.sin(u * 9 + v * 7), z]; }, ink = (u, v) => { const row = (1 - v) * 13, k = Math.floor(row), len = 0.34 + 0.46 * Math.abs(Math.sin(k * 2.7 + 1)), x = 0.92 - u, y = row % 1, line = 0.70 + 0.13 * Math.sin(x * 150 + k * 3) * (0.6 + 0.4 * Math.sin(x * 47 + k)), gap = Math.sin(x * 34 + k * 9) > 0.86; return v < 0.94 && v > 0.10 && k !== 1 && x > 0 && x < len && !gap && Math.abs(y - line) < 0.10 + 0.05 * Math.sin(x * 90 + k) ? 0x3c342c : Math.abs(v - 0.5) < 0.006 ? 0x94886c : [0xa89c82, 0x988b70, 0.5 + 0.5 * Math.sin(u * 7 + v * 5) * Math.sin(v * 11)]; }; return join([grid(72, 130, lay(1), ink), grid(8, 16, (u, v) => lay(-1)(1 - u, v), 0x9a8e74)]); }), 'matte', true);
const COPPER = [0x9a5a34, 0xa8743c, 0x8c8a84, 0xb0843c, 0x8a5030, 0x98948a], bit = i => mesh(once('bit' + i, () => { const R = [0.0125, 0.0115, 0.0105][i % 3]; return lathe([[0.0002, 0], [R * 0.96, 0], [R, 0.0004], [R, 0.0015], [R * 0.92, 0.0018], [R * 0.88, 0.0015], [0.0002, 0.0015]], 22, COPPER[i % 6]); }), 'steel');

// ---- how hands rest while somebody listens
const h = p => p.h ?? 1, FOLD = p => ({ L: hand([0.012, 1.020 * h(p), 0.200], [-0.86, -0.34, 0.30], [-0.28, 0.93, 0.20], 0.34, 0.008), R: hand([-0.018, 1.022 * h(p), 0.232], [0.88, -0.32, 0.12], [0.28, 0.93, 0.12], 0.42, 0.010) }); /* one hand laid in the other */
const point = (at, d, up = [0.45, 0.89, 0]) => ({ ...hand(at, d, up, 0.95, 0.004), one: 0.06 });
const DOWN = { L: null, R: null };
const eyes = (H, p, o) => H.face(o);
/** Which of n to do next: never the same twice running. */
const next = (S, n) => { let k; do k = S.r.int(0, n - 1); while (k === S.was && n > 1); return S.was = k; };

const DOES = {
  /** A list in the hand: read, a finger down the lines, a look at what is laid out, and a word with the seller. */
  *list(H, S, other) {
    const A = S.A, p = S.p, r = S.r, him = eyes(H, p, other), O = H.thing(S, slip()), o = new V(0.045, 1.155 * h(p), 0.315), turn = new Q().setFromEuler(new THREE.Euler(-0.66, PI, 0, 'YXZ')), on = (x, y, z) => new V(x, y, z).applyQuaternion(turn).add(o), u0 = on(-0.004, -0.012, -0.070), L = hand(u0.toArray(), [-0.30, 0.50, 0.81], [0.93, 0.05, 0.30], 0.16, 0.003);
    mount(A, 'L', O, L, o.toArray(), turn); const see = () => O.position.clone(), low = hand([0.13, 0.98 * h(p), 0.27], [-0.42, 0.28, 0.86], [0.88, 0.10, 0.44], 0.16, 0.003), line = k => { const v = on(0.030 - 0.004 * (k % 3), 0.020, 0.058 - k * 0.0125); return point([v.x - 0.055, v.y - 0.010, v.z - 0.062], [0.62, 0.02, 0.78], [-0.30, 0.90, 0.22]); };
    yield { d: 0.8, L, look: see, lean: 0.03, nod: 0.12 };
    for (;;) {
      yield wait(r.range(1.8, 3.5), { look: see, nod: 0.12, lean: 0.03 });
      if (r.chance(0.6)) { let k = r.int(0, 3); yield { d: 0.7, R: line(k), look: see }; for (let n = r.int(2, 4); n--;) { yield wait(r.range(0.5, 1.1)); k++; yield { d: 0.35, R: line(k), arc: 0 }; } yield { d: 0.7, R: null }; }
      const x = r.range(-0.35, 0.35), G = [x, 0.98, 0.95]; yield { d: 0.6, L: low, look: G, nod: 0.05, lean: 0.10 }; yield wait(r.range(1.2, 2.6), { look: G }); const k = next(S, 3);
      if (k === 0) { yield { d: 0.75, R: point([-0.20 + x * 0.35, 1.10 * h(p), 0.40], [x * 0.7 + 0.12, -0.22, 0.95]), look: G }; p.speak = true; yield wait(r.range(0.9, 1.5), { look: him, nod: 0 }); yield { d: 0.7, R: null }; yield wait(r.range(0.6, 1.4)); p.speak = false; yield wait(r.range(1, 2), { look: him, lean: 0 }); yield { d: 0.3, nod: 0.12 }; yield { d: 0.35, nod: 0 }; }
      else if (k === 1) { const g2 = [-x * 0.8 + 0.1, 0.98, 0.95]; yield wait(r.range(1.4, 2.6), { look: g2, lean: 0.14, tilt: r.range(-0.05, 0.05) }); yield { d: 0.8, tilt: 0, lean: 0.03, R: () => { const m = A.mouth(); return hand([m[0] - 0.012, m[1] - 0.050, m[2] + 0.018], [0.45, 0.85, -0.2], [-0.8, 0.5, 0.3], 0.62, 0.004); }, ramp: 0.75 }; yield wait(r.range(1.2, 2.2), { look: G }); yield { d: 0.7, R: null }; }
      else { p.speak = true; yield wait(r.range(1.4, 2.8), { look: him, lean: 0, nod: 0 }); p.speak = false; yield wait(r.range(1.2, 2.4), { look: him, tilt: r.range(-0.05, 0.05) }); yield { d: 0.25, nod: 0.10 }; yield { d: 0.3, nod: 0, tilt: 0 }; }
      yield { d: 0.7, L, look: see, lean: 0.03, nod: 0.12 };
    }
  },
  /** Counting out money: coins in the hollow of one hand, pushed across one by one with a finger of the other. */
  *coins(H, S, other) {
    const A = S.A, p = S.p, r = S.r, him = eyes(H, p, other), N = 6, G = H.thing(S, new THREE.Group()), c = Array.from({ length: N }, (_, i) => { const o = bit(i); G.add(o); return o; }), o = [0.050, 1.085 * h(p), 0.315], L = hand(o, [-0.42, 0.10, 0.90], [0.86, 0.30, 0.40], 0.34, 0.0), PALM = (s, k, i) => [-0.016 + s * 0.0125 + 0.0028 * Math.sin(i * 5), (s < 0 ? -0.0025 : 0.0030) + k * 0.0019, 0.021 + 0.0028 * Math.cos(i * 3)];
    const turn = new Q().setFromUnitVectors(new V(0, 1, 0), new V(-0.02, 0.96, -0.12).normalize()).multiply(new Q().setFromAxisAngle(new V(0, 1, 0), -0.44)); G.children.forEach((k, i) => { k.position.set(...PALM(1, i, i)); k.rotation.y = i; }); mount(A, 'L', G, L, [o[0], o[1] - 0.004, o[2]], turn); const see = () => G.position.clone(), over = (s, up) => point([o[0] - 0.080 + s * 0.0125, o[1] + 0.044 + up, o[2] + 0.002], [0.44, -0.74, 0.50], [-0.10, 0.52, 0.85]);
    let side = 1; const at = c.map((_, i) => i); yield { d: 0.9, L, look: see, lean: 0.03, nod: 0.12 };
    for (;;) {
      yield wait(r.range(0.6, 1.5), { look: see, nod: 0.12, lean: 0.03 }); yield { d: 0.6, R: over(side, 0.022) };
      for (let i = 0; i < N; i++) { const j = N - 1 - i, k = c[at[j]], f = PALM(side, j, at[j]), t = PALM(-side, i, at[j]); yield { d: 0.22, R: over(side, 0.0019 * j), arc: 0 }; p.speak = i % 2 === 0; yield { d: 0.32, R: over(-side, 0.0019 * i + 0.001), arc: 0, run: (_, dt, u) => { const e = ease(u); k.position.set(mix(f[0], t[0], e), mix(f[1], t[1], e) + 0.0035 * Math.sin(PI * e), mix(f[2], t[2], e)); } }; yield { d: 0.20, R: over(0, 0.022), arc: 0 }; if (r.chance(0.2)) yield wait(0.5); }
      at.reverse(); p.speak = false; side = -side; yield { d: 0.7, R: null }; const G2 = [r.range(-0.3, 0.3), 0.98, 0.95]; yield wait(r.range(1.2, 2.4), { look: G2, nod: 0.03, lean: 0.06 }); p.speak = true; yield wait(r.range(1.2, 2.4), { look: him, nod: 0, lean: 0 }); p.speak = false; yield wait(r.range(1.5, 3), { look: him, tilt: r.range(-0.05, 0.05) }); yield { d: 0.3, nod: 0.12, tilt: 0 }; yield { d: 0.35, nod: 0 }; if (r.chance(0.5)) yield wait(r.range(1.5, 4), { look: r.pick([[1.4, 1.4, 3], [-1.4, 1.4, 3], G2]) });
    }
  },
  /** One of two in conversation. Hands speak when it is their turn and rest when it is not. */
  *gossip(H, S, other, chat) {
    const A = S.A, p = S.p, r = S.r, him = eyes(H, p, other), mine = () => chat.p[chat.who] === p, y = h(p); let fold = r.chance(0.5); yield { d: 0.6, look: him };
    const open = s => hand([s * 0.215, 1.045 * y, 0.300], [s * 0.18, 0.18, 0.96], [s * 0.86, 0.46, -0.10], 0.22, 0.0), show = s => hand([s * 0.265, 1.085 * y, 0.330], [s * 0.36, 0.26, 0.90], [s * 0.80, 0.52, -0.24], 0.12, 0.0);
    for (;;) {
      if (mine()) {
        fold = false; const k = next(S, 4);
        if (k === 0) { yield { d: 0.6, R: open(-1), L: open(1), look: him, tilt: 0, lean: 0.02 }; for (let n = r.int(1, 3); n--;) { yield { d: 0.34, R: show(-1), L: show(1), nod: 0.04 }; yield { d: 0.40, R: open(-1), L: open(1), nod: 0 }; yield wait(r.range(0.2, 0.7)); } yield { d: 0.8, ...DOWN }; }
        else if (k === 1) { const s = r.chance(0.5) ? 1 : -1, far = [s * 2.6 - 0.6, 1.35, 1.6]; yield { d: 0.75, look: far, R: point([-0.22 + s * 0.12, 1.16 * y, 0.38], [s * 0.72 - 0.10, 0.06, 0.70]) }; yield wait(r.range(0.7, 1.3)); yield { d: 0.8, R: null, look: him }; }
        else if (k === 2) { yield { d: 0.7, R: hand([-0.030, 1.235 * y, 0.155], [0.90, 0.36, -0.10], [-0.36, 0.92, 0.12], 0.14, 0.006), look: him, tilt: 0.05 }; yield wait(r.range(0.9, 1.8), { nod: 0.05 }); yield { d: 0.7, R: null, tilt: 0, nod: 0 }; }
        else { const f = j => ({ ...hand([-0.115, 1.14 * y, 0.315], [0.68, 0.30, 0.66], [-0.20, 0.92, -0.30], 0.9, 0.004), one: 0.25 + 0.2 * j }); yield { d: 0.6, L: open(1), R: f(0), look: him }; for (let n = 3; n--;) { yield { d: 0.22, R: f(1), nod: 0.05 }; yield { d: 0.30, R: f(0), nod: 0 }; } yield { d: 0.8, ...DOWN }; }
        yield wait(r.range(0.5, 1.3), { look: him });
      } else {
        if (!fold && r.chance(0.55)) { fold = true; yield { d: 0.95, ...FOLD(p), look: him }; } const k = next(S, 4);
        if (k === 0) { for (let n = r.int(1, 2); n--;) { yield { d: 0.24, nod: 0.12, look: him }; yield { d: 0.28, nod: 0 }; } }
        else if (k === 1) { yield { d: 0.5, nod: -0.06, look: him, run: (t, dt, u) => { p.gape = 0.28 * ease(u); } }; for (let i = 0; i < 4; i++) yield { d: 0.16, lean: i % 2 ? 0.0 : 0.035, nod: i % 2 ? -0.05 : -0.02 }; yield { d: 0.6, nod: 0, lean: 0, run: (t, dt, u) => { p.gape = 0.28 * (1 - ease(u)); }, end: () => { p.gape = 0; } }; }
        else if (k === 2) { yield wait(r.range(0.8, 1.6), { look: r.pick([[1.6, 1.4, 3], [-1.6, 1.4, 3]]) }); yield wait(0.4, { look: him }); }
        else yield wait(r.range(0.8, 1.8), { tilt: r.range(-0.07, 0.07), look: him });
        yield wait(r.range(0.4, 1.4), { look: him }); if (fold && mine()) yield { d: 0.8, ...DOWN };
      }
    }
  },
  /** Standing by the organ: the head keeps time, and there is clapping when he looks up. */
  *music(H, S, other) {
    const A = S.A, p = S.p, r = S.r, him = eyes(H, p, other), y = h(p), B = 0.56, clap = g => ({ R: hand([-0.012 - g, 1.175 * y, 0.330], [0.42, 0.52, 0.74], [-0.42, 0.84, -0.34], 0.10, 0.0), L: hand([0.012 + g, 1.165 * y, 0.330], [-0.36, 0.62, 0.70], [0.46, 0.77, -0.44], 0.10, 0.0) });
    yield { d: 0.9, ...FOLD(p), look: him };
    for (;;) {
      for (let n = r.int(12, 22); n--;) { yield { d: B * 0.45, nod: 0.075, tilt: n & 2 ? 0.025 : -0.025, look: him }; yield { d: B * 0.55, nod: 0.0 }; }
      yield { d: 0.8, ...clap(0.10), nod: 0, tilt: 0 }; for (let n = r.int(6, 10); n--;) { yield { d: 0.13, ramp: 0.12, arc: 0, ...clap(0.004), end: () => H.noise(S, 'knock', 0.05, 2.4) }; yield { d: 0.19, ramp: 0.18, arc: 0, ...clap(0.085) }; } p.speak = true; yield wait(1.2, { look: him, ...DOWN, ramp: 0.8 }); p.speak = false; yield wait(r.range(2, 5), { look: r.pick([him, [1.5, 1.4, 4], [-1.5, 1.4, 4]]) }); yield { d: 0.9, ...FOLD(p), look: him };
    }
  },
};

let n = 0; const S0 = i => S => { S.r = rng(7300 + i * 37); }, face = (p, o, k = 0) => { p.yaw = Math.atan2(o.pos.x - p.pos.x, o.pos.z - p.pos.z) + k; p.mesh.rotation.y = p.yaw; }, does = (H, p, what, ...o) => { const i = n++; p.act = 'listen'; return H.give(p, S => { S0(i)(S); return DOES[what](H, S, ...o); }); };
/** Two who have something to tell each other. */
export function pair(H, P, R, one = 'gossip', two = 'gossip') { if (!P || !R) return; const chat = { who: 0, t: 2 + n % 3, p: [P, R] }; H.chat.push(chat); face(P, R, -0.16); face(R, P, 0.14); for (const [p, o, w] of [[P, R, one], [R, P, two]]) { if (w === 'smoke') { p.act = 'listen'; H.give(p, S => H.smoke(S, chat, o)); } else does(H, p, w, o, chat); } }
/** Finds everyone the plan put down without a purpose, and gives them one. */
export function company(H, crowd, city) {
  n = 0; const near = (x, z) => crowd.list.find(p => !p.job && !p.trade && Math.hypot(p.pos.x - x, p.pos.z - z) < 0.15);
  city.vendors.forEach((v, i) => { const p = v.buyer; if (p && !p.job && !p.trade && !v.seller.trade) { p.buyer = v.seller; face(p, v.seller, [-0.12, 0.10, 0][n % 3]); does(H, p, n % 2 ? 'coins' : 'list', v.seller); } });
  pair(H, near(-22, -3.4), near(-21.2, -4.2), 'smoke'); pair(H, near(-3, -34.5), near(-2.0, -34.2)); pair(H, near(27.9, 53.0), near(27.2, 52.2));
  const at = (x, z, f) => { const p = near(x, z); if (p) f(p); }, organ = crowd.list.find(p => Math.hypot(p.pos.x + 19.4, p.pos.z - 38.9) < 0.15), weigh = crowd.list.find(p => Math.hypot(p.pos.x - 22, p.pos.z - 44.55) < 0.15);
  if (organ) at(-20.6, 36.9, p => { face(p, organ); does(H, p, 'music', organ); }); if (weigh) at(23.3, 43.9, p => { face(p, weigh, 0.1); does(H, p, 'coins', weigh); });
  at(-27.42, 16.7, p => employ(H, p, 'read', 39));
  // the benches and the last of the tables
  const sit = crowd.list.filter(p => p.act === 'sit' && !p.job && p.fixed), DO = ['read', 'sew', 'bread', 'pipe', 'read', 'tea']; sit.forEach((p, i) => { const w = DO[i % DO.length]; if (w === 'read' || w === 'sew') employ(H, p, w, 40 + i, 0.31); else H.give(p, S => H[w](S)); });
}
export { DOES };
