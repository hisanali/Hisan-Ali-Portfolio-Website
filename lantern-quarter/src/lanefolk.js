// Who lives over Needle Lane: one who makes a king dance on nine threads, one who gives the next king a face, a lodger with a concertina and a lodger with a pack of cards.
// Every script speaks in the person's own frame: x to their left, y up, z ahead. The rooms in lanerooms.js are furnished to the same numbers.
import * as THREE from '../vendor/three.module.js';
import { ease, hand, rot, tool } from './hands.js';
import { breather, mount } from './keep.js';
import { bristle } from './lofts.js';
import { box, grid, join, lathe, mesh, rod } from './wares.js';
import { randomLook } from './person.js';
import { fromShop, rng, UPS } from './layout.js';
import { card } from './night.js';
import { control, headOf, kneeBar, KNEES, LOOKS, Marionette, PARTS, resting, skull, TIES } from './marionette.js';
import { LODGERS, PUPPETS } from './lanerooms.js';

const V = THREE.Vector3, Q = THREE.Quaternion, PI = Math.PI, E = PI / 2, a = new V(), b = new V(), c = new V(), q = new Q(), q2 = new Q(), made = {}, once = (k, f) => made[k] ??= f(), mix = (x, y, t) => x + (y - x) * t, wait = (d, o) => ({ d, ...o });
const shade = (c, k) => new THREE.Color(c).multiplyScalar(k).getHex();

// ---------------------------------------------------------------- the king on his threads
const KING = { ...LOOKS[2], coat: 0x9a3230, leg: 0xb8ac90 }, GO = { R: [0, 1.235, PUPPETS.stage.z + 0.01], L: [0, 1.215, PUPPETS.stage.z + 0.185] };
export function* dance(me, S) {
  const A = S.A, r = S.r, st = { x: 0, z: 0, yaw: 0, pitch: 0, roll: 0, up: 0, kn: 0, tip: 0 }, C = me.thing(S, mesh(once('control', control), 'wood', true)), N = me.thing(S, mesh(once('kneebar', kneeBar), 'wood', true)), P = new Marionette(KING, S.p.mesh.position.y + PUPPETS.stage.y); me.thing(S, P.g);
  const turn = (x, y, z) => { a.set(x, y, z).applyQuaternion(q.setFromEuler(new THREE.Euler(st.pitch, st.yaw, 0, 'YXZ'))); return a.toArray(); };
  const R = () => tool([GO.R[0] + st.x, GO.R[1] + st.up, GO.R[2] + st.z], turn(Math.sin(st.roll), Math.cos(st.roll), 0), turn(0, 0, 1), 0.42, 1.05, 0.0125);
  const L = () => { const k = GO.L[2] - GO.R[2]; return tool([GO.R[0] + st.x + Math.sin(st.yaw) * k, GO.L[1] + st.up + st.kn, GO.R[2] + st.z + Math.cos(st.yaw) * k], [-Math.cos(st.yaw) * Math.cos(st.tip), Math.sin(st.tip), Math.sin(st.yaw) * Math.cos(st.tip)], [Math.sin(st.yaw) * 0.97, -0.25, Math.cos(st.yaw) * 0.97], 0.42, 1.05, 0.010); };
  const ties = () => P.ties.forEach((n, i) => { const o = KNEES[n] ? N : C; P.A[i].set(...(KNEES[n] ?? TIES[n])).applyQuaternion(o.quaternion).add(o.position); });
  A.wield('R', C, 0.42); A.wield('L', N, 0.42); let on = false, gone = 0, feet = [0, 0];
  const stand = () => { ties(); me.world(S, [st.x, 0, GO.R[2] + st.z], b); P.stand(b.x, b.z, S.p.mesh.rotation.y + st.yaw, { Wl: 0.004, Wr: 0.004, Kl: 0.006, Kr: 0.006, P: 0.002, Sl: 0.001, Sr: 0.001 }); on = true; };
  A.after = dt => { if (!on) return; ties(); let far = 0; P.ties.forEach((n, i) => { far = Math.max(far, P.A[i].distanceTo(P.B[i])); }); if (far > 0.35) return stand(); P.step(dt); // the boards answer when a wooden shoe comes down on them
    for (const k of [0, 1]) { const y = P.P[k ? 17 : 10].y - P.floor; if (y < 0.026) { if (feet[k] > 0.040 && S.p.d < 9) me.noise(S, 'tick', 0.09, 0.62 + 0.1 * Math.random()); feet[k] = 0; } else feet[k] = Math.max(feet[k], y); } };
  const see = () => me.world(S, [st.x, PUPPETS.stage.y + 0.40, GO.R[2] + st.z], c).clone(), hold = { R, L, ramp: 0.05, arc: 0, look: see, lean: 0.10 };
  st.x = 0; yield { d: 1.0, R, L, look: see, lean: 0.10 }; yield wait(0.4, hold); stand(); yield wait(0.8, hold);
  /** n steps towards (x, z), turning to yaw as it goes: each end of the knee bar comes up in turn. */
  const walk = (n, x, z, yaw, T = 0.44) => { const f = { x: st.x, z: st.z, yaw: st.yaw }, s0 = r.chance(0.5) ? 1 : -1; return { ...hold, d: n * T, run: (t, dt, u) => { const k = Math.min(n - 1e-4, t / T), i = Math.floor(k), w = k - i, e = (i + ease(Math.min(1, w * 1.25))) / n; st.x = mix(f.x, x, e); st.z = mix(f.z, z, e); st.yaw = mix(f.yaw, yaw, e); const l = Math.pow(Math.sin(PI * w), 0.8); st.tip = 0.52 * l * (i % 2 ? s0 : -s0); st.kn = 0.012 * l; st.roll = -0.05 * l * (i % 2 ? s0 : -s0); st.up = 0.004 * l; } , end: () => { st.tip = st.kn = st.roll = st.up = 0; } }; };
  const to = (d, o, e = ease) => { let f; return { ...hold, d, start: () => { f = { ...st }; }, run: (t, dt, u) => { for (const k in o) st[k] = mix(f[k], o[k], e(u)); } }; };
  const hop = (h, T) => ({ ...hold, d: T, run: (t, dt, u) => { const l = Math.pow(Math.sin(PI * u), 1.4); st.up = h * l; st.kn = 0.035 * l; }, end: () => { st.up = st.kn = 0; } });
  for (;;) {
    for (let n = r.int(2, 3); n--;) { const x = r.range(-0.15, 0.15), z = r.range(-0.035, 0.05); yield walk(r.int(5, 8), x, z, r.range(-0.35, 0.35)); yield wait(r.range(0.3, 0.8), hold); }
    const k = r.int(0, 2);
    if (k === 0) { for (let i = 0; i < 3; i++) yield hop(0.045, 0.52); yield wait(0.5, hold); } // three small leaps
    else if (k === 1) { const y = st.yaw; yield walk(6, st.x, st.z, y > 0 ? y - 0.55 : y + 0.55, 0.36); yield walk(6, st.x, st.z, 0, 0.36); }
    else { yield to(0.5, { pitch: -0.30 }); for (let i = 0; i < 2; i++) { yield to(0.30, { roll: 0.20 }); yield to(0.30, { roll: -0.16 }); } yield to(0.5, { roll: 0, pitch: 0 }); } // both arms up to the gallery
    yield walk(4, 0, 0.02, 0); yield to(0.9, { pitch: 0.62, up: -0.020 }); yield wait(0.9, hold); yield to(0.9, { pitch: 0, up: 0 }); yield wait(0.6, hold);
    { const you = me.you, near = you && Math.hypot(you.x - S.p.pos.x, you.z - S.p.pos.z) < 4.5; yield wait(r.range(1.2, 2.4), { ...hold, lean: 0.04, look: near ? () => new V(you.x, you.y + 1.55, you.z) : see }); }
  }
}

// ---------------------------------------------------------------- a face for the next one
const STICK = 0.160, GRIP = 0.112, HOLD = [0.060, 1.045, 0.385];
export function* facepaint(me, S) {
  const A = S.A, r = S.r, T = PUPPETS.T, K = PUPPETS.rack, B = me.thing(S, bristle()), BARE = [{ skin: 0xd8a884, hair: 0x5a3420 }, { skin: 0xc89470, hair: 0x28201c }, { skin: 0xe0b898, hair: 0xa88048 }, { skin: 0xd0a07c, hair: 0x8a8478 }].map((o, i) => ({ brow: PUPPETS.dyes[2], lip: PUPPETS.dyes[0], cheek: PUPPETS.dyes[1], eye: [0x3a5a70, 0x3a2c20, 0x4a6a4a, 0x4a4a5a][i], ...o }));
  const heads = BARE.map((L, i) => { const h = headOf(L, 0.8, false), g = new THREE.Group(), G = h.geo, done = i === 3; g.add(mesh(G, 'matte', true), mesh(h.rest, 'glaze'), mesh(once('dowel', () => join([rod([[0, -0.030, 0], [0, -0.060, 0]], u => 0.0125 - 0.002 * u, 0xb88c5c, 12, 3), rod([[0, -0.055, 0], [0, -0.10, 0], [0, -STICK, 0]], 0.0060, 0xa87c4c, 9, 3)])), 'matte')); const hl = { g, geo: G, at: h.at, L, done, slot: [K.x + (i & 1) * K.d, K.z + (i >> 1) * K.d] }; me.thing(S, g); return hl; });
  const col = new THREE.Color(), dab = (h, k, a0, e0, rad) => { const n = h.geo.attributes.color; let hit = false; h.at.forEach(([x, y], i) => { if (!PARTS[k](x, y) || Math.hypot(x - a0, y - e0) > rad) return; col.set(h.L[k]); if (k === 'cheek') col.lerp(c3.set(h.L.skin), Math.min(0.85, Math.hypot(Math.abs(x) - 0.66, (y + 0.22) * 1.15) / 0.185)); n.setXYZ(i, col.r, col.g, col.b); hit = true; }); if (hit) n.needsUpdate = true; }, c3 = new THREE.Color();
  for (const h of heads) if (h.done) for (const k in PARTS) dab(h, k, 0, 0, 9); const peg = h => [h.slot[0], T + 0.006 + STICK, h.slot[1]], facing = rot(0, PI + 0.35, 0), put = h => me.lay(S, h.g, peg(h), facing); heads.forEach(put); A.nib('R', B, 0.080, 0.115);
  let P = [...HOLD], F = rot(-0.34, PI + 0.16, 0); const at = (x, y, z) => { c.set(x, y, z).applyQuaternion(F); return [c.x + P[0], c.y + P[1], c.z + P[2]]; }, fist = (o, Z) => { c.set(0, 1, 0).applyQuaternion(Z); const d = c.toArray(); return tool([o[0] - d[0] * GRIP, o[1] - d[1] * GRIP, o[2] - d[2] * GRIP], d, [-0.55, 0, 0.83], 0.35, 1.12, 0.006); }, up = (o, y) => [o[0], o[1] + y, o[2]];
  const pan = (i, h = 0) => A.pinch('R', [PUPPETS.pans[i][0], T + 0.009 + h, PUPPETS.pans[i][1]], [0.10, 0.98, 0.12], [0.50, -0.45, 0.60], 0.115), aside = A.pinch('R', [-0.17, T + 0.22, 0.36], [0.05, 0.55, -0.83], [0.45, 0.30, 0.62], 0.115), face = () => at(0, -0.01, 0.02);
  const touch = (a0, e0, off) => { const p = skull(a0, e0), l = Math.hypot(...p), k = 1 + off / l; return A.pinch('R', at(p[0] * k, p[1] * k, p[2] * k), [0.02, 0.48, -0.88], [0.45, 0.30, 0.62], 0.115); };
  const LINES = { lip: [[[-0.27, -0.445], [-0.10, -0.385], [0, -0.40], [0.10, -0.385], [0.27, -0.445]], [[-0.22, -0.48], [0, -0.53], [0.22, -0.48]]], cheek: [[[0.56, -0.16], [0.72, -0.14], [0.76, -0.28], [0.60, -0.31], [0.64, -0.22]], [[-0.56, -0.16], [-0.72, -0.14], [-0.76, -0.28], [-0.60, -0.31], [-0.64, -0.22]]], brow: [[[0.13, 0.31], [0.30, 0.345], [0.45, 0.315], [0.62, 0.24]], [[-0.13, 0.31], [-0.30, 0.345], [-0.45, 0.315], [-0.62, 0.24]]] }, along = (l, u) => { const k = Math.min(l.length - 1.0001, u * (l.length - 1)), i = Math.floor(k), t = k - i; return [mix(l[i][0], l[i + 1][0], t), mix(l[i][1], l[i + 1][1], t)]; };
  let n = 0; yield { d: 0.8, R: aside, look: peg(heads[0]), lean: 0.10 };
  for (;;) {
    const h = heads[n++ % heads.length]; if (h.done && !(S.p.mesh.visible && S.p.d < 24)) { h.done = false; const f = headOf(h.L, 0.8, false).geo.attributes.color, k = h.geo.attributes.color; k.copyArray(f.array); k.needsUpdate = true; } if (h.done && heads.some(o => !o.done)) continue;
    const s = peg(h); yield { d: 0.9, L: fist(up(s, 0.004), facing), R: aside, look: s, lean: 0.14, twist: 0.10 }; mount(A, 'L', h.g, fist(s, facing), s, facing); yield { d: 0.4, arc: 0, L: A.bring('L', up(s, 0.14), facing) }; yield { d: 0.9, arc: 0.05, L: A.bring('L', P, F), look: face, lean: 0.08, twist: 0 };
    for (const [i, k] of [[1, 'cheek'], [0, 'lip'], [2, 'brow']]) for (const l of LINES[k]) {
      const side = Math.sign(l[1][0] + l[2][0]), F1 = rot(-0.34, PI + 0.16 - side * (k === 'cheek' ? 0.42 : k === 'brow' ? 0.22 : 0), 0); yield { d: 0.8, R: pan(i, 0.03), look: [PUPPETS.pans[i][0], T, PUPPETS.pans[i][1]] }; yield { d: 0.25, arc: 0, R: pan(i) }; yield { d: 0.35, arc: 0, R: pan(i, 0.004) }; yield { d: 0.3, arc: 0, R: pan(i, 0.04) }; F = F1; yield { d: 0.8, L: A.bring('L', P, F), R: touch(...l[0], 0.030), look: face, nod: 0.04 }; yield { d: 0.3, arc: 0, R: touch(...l[0], 0.001) };
      const D = k === 'cheek' ? 1.9 : 1.5; yield { d: D, ramp: 0.05, arc: 0, R: t => { const p = along(l, Math.min(1, t / D)); return touch(...p, 0.001); }, run: (t, dt, u) => dab(h, k, ...along(l, u), k === 'cheek' ? 0.13 : 0.11) }; yield { d: 0.25, arc: 0, R: touch(...l[l.length - 1], 0.035) }; if (r.chance(0.3)) yield wait(r.range(0.6, 1.3), { look: face, tilt: r.pick([-0.10, 0.10]) }); S.A.want.tilt = 0;
    }
    h.done = true; F = rot(-0.20, PI - 0.2, 0); P = up(HOLD, 0.05); yield { d: 0.9, arc: 0, L: A.bring('L', P, F), R: aside, look: face, lean: 0, nod: 0 }; yield wait(r.range(1.4, 2.4), { look: face, tilt: 0.08 }); P = [...HOLD]; F = rot(-0.34, PI + 0.16, 0); // at arm's length, to see who it is
    yield { d: 1.0, arc: 0.05, L: A.bring('L', up(s, 0.14), facing), look: s, lean: 0.14, twist: 0.10, tilt: 0 }; yield { d: 0.45, arc: 0, L: A.bring('L', s, facing) }; A.drop('L'); put(h); me.noise(S, 'tick', 0.06, 0.8); yield { d: 0.35, arc: 0, L: fist(up(s, 0.0), facing) }; if (r.chance(0.5)) yield* breather(me, S, { R: aside });
  }
}

// ---------------------------------------------------------------- a concertina
const HEX = (R, y = 0) => Array.from({ length: 6 }, (_, i) => [Math.cos(i * PI / 3 + PI / 6) * R, y, Math.sin(i * PI / 3 + PI / 6) * R]);
/** One end of it: a six-sided box, its outer face at the origin looking along -y (towards the palm), buttons and a strap on that side. */
const endOf = () => { const R = 0.082, prism = (rs, c) => grid(rs.length - 1, 6, (u, v, i, j) => { const [k, y] = rs[i], p = HEX(k)[j % 6]; return [p[0], y, p[2]]; }, c).toNonIndexed(), l = [], g = prism([[0.0005, 0], [R - 0.003, 0], [R, 0.003], [R, 0.030], [R - 0.004, 0.034]].reverse(), (u, v, i) => i >= 3 ? 0x4a2818 : 0x5a3220); g.computeVertexNormals(); l.push(g); for (let i = 0; i < 6; i++) { const A1 = HEX(R - 0.014)[i], B1 = HEX(R - 0.014)[(i + 1) % 6]; l.push(rod([[A1[0], -0.0006, A1[2]], [(A1[0] + B1[0]) / 2, -0.0006, (A1[2] + B1[2]) / 2], [B1[0], -0.0006, B1[2]]], 0.0012, 0xb08a40, 5, 2)); } for (let i = 0; i < 10; i++) l.push(lathe([[0.0005, -0.0085], [0.0030, -0.0080], [0.0034, -0.006], [0.0034, 0]], 9, 0xd8d0bc).translate(0.030 - Math.abs(i % 5 - 2) * 0.003 + (i > 4 ? 0.016 : 0), 0, (i % 5 - 2) * 0.0155)); l.push(rod([[-0.040, 0.001, -0.056], [-0.040, -0.020, -0.056], [-0.036, -0.043, -0.030], [-0.034, -0.049, 0], [-0.036, -0.043, 0.030], [-0.040, -0.020, 0.056], [-0.040, 0.001, 0.056]], 0.0032, 0x2a1a12, 6, 30), rod([[-0.028, 0.001, -0.056], [-0.028, -0.020, -0.056], [-0.024, -0.043, -0.030], [-0.022, -0.049, 0], [-0.024, -0.043, 0.030], [-0.028, -0.020, 0.056], [-0.028, 0.001, 0.056]], 0.0032, 0x2a1a12, 6, 30), rod([[-0.034, 0.001, -0.056], [-0.034, -0.020, -0.056], [-0.030, -0.043, -0.030], [-0.028, -0.049, 0], [-0.030, -0.043, 0.030], [-0.034, -0.020, 0.056], [-0.034, 0.001, 0.056]], 0.0040, 0x3a2418, 6, 30)); return join(l.map(x => x.index ? x.toNonIndexed() : x)); };
const FOLDS = 9;
/** The leather between: a zigzag of six sides, drawn again every frame between its two ends. */
class Bellows {
  constructor() { const n = FOLDS * 2 + 1; this.n = n; this.p = new Float32Array((n - 1) * 6 * 6 * 3); const col = new Float32Array(this.p.length), A = new THREE.Color(0x3a5048), B = new THREE.Color(0x1c2824), D = new THREE.Color(0xa88c58), C = new THREE.Color(); let k = 0; for (let i = 0; i < n - 1; i++) for (let j = 0; j < 6; j++) for (const e of (i % 2 ? [1, 0, 0, 1, 0, 1] : [0, 1, 1, 0, 1, 0])) { C.copy(e ? (i + j) % 2 && 0 ? D : A : B); col[k++] = C.r; col[k++] = C.g; col[k++] = C.b; } const g = this.g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(this.p, 3)); g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(this.p.length), 3)); g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(this.p.length / 3 * 2), 2)); this.ring = Array.from({ length: n }, () => Array.from({ length: 6 }, () => new V())); this.m = mesh(g, 'matte', true); this.m.frustumCulled = false; }
  /** From one end's inner face to the other's. A is the right hand's. */
  draw(A, B) {
    const Y = new V(), o = new V(), p0 = a.set(0, 0.032, 0).applyQuaternion(A.quaternion).add(A.position).clone(), p1 = b.set(0, 0.032, 0).applyQuaternion(B.quaternion).add(B.position).clone(), n = this.n, t0 = Y.set(0, 1, 0).applyQuaternion(A.quaternion).clone(), t1 = Y.set(0, 1, 0).applyQuaternion(B.quaternion).negate().clone(), L = p0.distanceTo(p1), q1 = A.quaternion.clone(), qb = B.quaternion.clone().multiply(q.setFromAxisAngle(a.set(1, 0, 0), PI));
    for (let i = 0; i < n; i++) { const t = i / (n - 1), h1 = t * t * (3 - 2 * t), m0 = t * (1 - t) * (1 - t), m1 = -t * t * (1 - t); o.lerpVectors(p0, p1, h1).addScaledVector(t0, m0 * L).addScaledVector(t1, m1 * L); q2.slerpQuaternions(q1, qb, h1); const R = i % 2 ? 0.0815 : 0.0660 + 0.006 * Math.min(1, L / 0.3); HEX(R).forEach((h, j) => { this.ring[i][j].set(...h).applyQuaternion(q2).add(o); }); }
    let k = 0; const P = this.p, w = v => { P[k++] = v.x; P[k++] = v.y; P[k++] = v.z; }; for (let i = 0; i < n - 1; i++) for (let j = 0; j < 6; j++) { const a0 = this.ring[i][j], a1 = this.ring[i][(j + 1) % 6], b0 = this.ring[i + 1][j], b1 = this.ring[i + 1][(j + 1) % 6]; w(a0); w(b0); w(b1); w(a0); w(b1); w(a1); } this.g.attributes.position.needsUpdate = true; this.g.computeVertexNormals(); this.g.attributes.normal.needsUpdate = true;
  }
}
/** A slow waltz of its own: [steps above the D, beats], a null is a breath. */
const TUNE = [[0, 1], [3, 1], [7, 1], [8, 2], [7, 1], [5, 1], [3, 1], [2, 1], [3, 3], [5, 1], [7, 1], [8, 1], [10, 2], [8, 1], [7, 1], [5, 1], [2, 1], [0, 3], [12, 2], [10, 1], [8, 1], [7, 1], [8, 1], [10, 2], [7, 1], [5, 3], [3, 1], [5, 1], [7, 1], [8, 1], [5, 1], [2, 1], [3, 1], [2, 1], [-1, 1], [0, 3]], BASS = [0, -4, -2, 3, -7, -2, -5, 0, -4, 0, -2, -7, 0, -7, -5, 0];
export function* squeeze(me, S) {
  const A = S.A, r = S.r, X = me.thing(S, mesh(once('cend', endOf), 'matte', true)), Y = me.thing(S, mesh(once('cend', endOf), 'matte', true)), B = new Bellows(); me.thing(S, B.m); let w = 0.10, sway = 0, lift = 0, press = [0, 0];
  const C0 = [0, 0.765, 0.335], half = () => w / 2 + 0.034, bow = () => 0.10 + (w - 0.1) * 1.1, pose = k => { const s = k === 'R' ? -1 : 1, h = half(), t = bow() * 0.5; return hand([s * h + sway * 0.3, C0[1] + lift - s * sway * 0.5 - t * 0.02, C0[2] + 0.02 * s * sway], [s * -Math.sin(t) * 0.5, -0.10, 1], [s * Math.sin(t) * 0.55, 1, 0.08], 0.30 + 0.10 * press[k === 'R' ? 0 : 1], 0.0105); }, R = () => pose('R'), L = () => pose('L');
  const tie = () => { for (const [k, o, s] of [['R', X, -1], ['L', Y, 1]]) { const h = pose(k); /* the box's +y looks inwards, its +z up, its +x towards the finger ends */ mount(A, k, o, h, [h.at[0] - s * 0.0105, h.at[1], h.at[2] + 0.012], new Q().setFromRotationMatrix(new THREE.Matrix4().makeBasis(a.set(0, 0, 1), b.set(-s, 0, 0), c.set(0, -s, 0)))); } };
  tie(); A.after = () => B.draw(X, Y); const eyes = [[0, 0.55, 0.9], [0.6, 1.0, 2.0], [-0.5, 1.1, 2.2]]; yield { d: 0.9, R, L, lean: 0.05, look: C0 }; const beat = 0.50;
  for (;;) {
    let bar = 0, out = true, at = 0; for (const [n, l] of TUNE) { if (at % 3 === 0) { const i = at / 3; if (i % 2 === 0) out = i % 4 === 0; if (S.p.mesh.visible && S.p.d < 16) me.reed(S, 146.83 * 2 ** (BASS[i % 16] / 12), beat * 2.6, 0.085); }
      const w0 = w, k = n & 1, s0 = sway, l0 = lift, gain = (out ? 1 : -1) * l * 0.0335, s1 = 0.05 * Math.sin((at + l) * 0.52), l1 = 0.008 * Math.sin((at + l) * 0.9); if (S.p.mesh.visible && S.p.d < 16) me.reed(S, 293.66 * 2 ** (n / 12), beat * l * 0.94, 0.16); const t0 = at;
      yield { d: beat * l, ramp: 0.05, arc: 0, R, L, look: eyes[(t0 / 12 | 0) % 3], lean: 0.05 + 0.03 * Math.sin(t0 * 0.5), tilt: 0.05 * Math.sin(t0 * 0.35), nod: at % 3 === 0 ? 0.05 : 0, run: (t, dt, u) => { w = Math.max(0.085, Math.min(0.36, w0 + gain * u)); sway = mix(s0, s1, u); lift = mix(l0, l1, u); press = [0, 0]; press[k] = Math.sin(PI * Math.min(1, u * 1.1)); } }; at += l; }
    { const w0 = w, s0 = sway, l0 = lift; yield { d: 1.4, ramp: 0.05, arc: 0, R, L, look: C0, lean: 0.06, tilt: 0, nod: 0, run: (t, dt, u) => { const e = ease(u); w = mix(w0, 0.088, e); sway = s0 * (1 - e); lift = l0 * (1 - e); press = [0, 0]; } }; w = 0.088; } // lets the last of the air out
    yield* breather(me, S, { R, L }); yield wait(r.range(3, 7), { R, L, ramp: 0.05, arc: 0 });
  }
}

// ---------------------------------------------------------------- patience
const PACK = (() => { const l = []; for (let n = 1; n <= 9; n++) for (const k of [0, 2, 3, 1]) l.push([n, k]); l.length = 35; const r = rng(4451); for (let i = l.length - 1; i > 0; i--) { const j = r.int(0, i); [l[i], l[j]] = [l[j], l[i]]; } return l; })(), TH = 0.00046, HALF = 0.046;
export function* patience(me, S) {
  const A = S.A, r = S.r, T = LODGERS.T, N = 27, cards = Array.from({ length: N }, (_, i) => { const o = me.thing(S, card(i, PACK)); o.n = i; return o; }), deck = [...cards], dk = new THREE.Object3D(), tip = new THREE.Object3D(), UPF = rot(-E, 0, 0).premultiply(rot(0, PI, 0)); /* face up, its top edge away from him */
  const DF = [-0.42, 0.10, 0.90], DS = [0.90, 0.10, 0.42], DP = [0.150, T + 0.085, 0.375], DQ = rot(0.10, -0.42, 0).multiply(UPF), L0 = hand(DP, DF, DS, 0.06, 0.004); mount(A, 'L', dk, L0, [DP[0] - 0.006, DP[1] + 0.008, DP[2] + 0.016], DQ); A.nib('R', tip, 0, 0);
  const col = j => 0.150 - j * 0.080, rowz = i => 0.625 - i * 0.030, spot = (j, i) => [col(j), T + 0.0012 + i * TH * 2.2, rowz(i)], piles = [[], [], [], [], []], inDeck = (i, o) => { o.quaternion.copy(dk.quaternion); o.position.set(0.0006 * Math.sin(i * 7), 0.0006 * Math.cos(i * 5), i * TH).applyQuaternion(dk.quaternion).add(dk.position); };
  let car = null; // what the right hand has: cards, and how they lie from the first of them
  A.after = dt => { deck.forEach((o, i) => inDeck(i, o)); if (car) { car.t = Math.min(1, car.t + dt / car.d); const u = ease(car.t); q.slerpQuaternions(car.q0, car.q1, u); a.set(...car.g).applyQuaternion(q).negate().add(tip.position); if (car.end && car.t > 0.55) a.lerp(car.end, ease((car.t - 0.55) / 0.45)); car.l.forEach((e, i) => { e.o.quaternion.copy(q); b.copy(e.p).lerp(e.to, u).applyQuaternion(q); e.o.position.copy(a).add(b); }); } };
  const edge = [-0.027, -0.012, 0.0006], wq = Z => A.mq.clone().multiply(Z), grip = (p, up = 0, k = 0) => A.pinch('R', [p[0], p[1] + up, p[2]], [-0.74, 0.60, -0.30 + k], [0.38, -0.44, 0.80], 0, 0.62), local = (w, o = new V()) => o.copy(w).applyMatrix4(c4.copy(A.m).invert()).toArray(), c4 = new THREE.Matrix4();
  /** Where the fingers take a card that lies like o: by its right-hand edge. */
  const hold = o => local(a.set(...edge).applyQuaternion(o.quaternion).add(o.position)), lay = (p, Z = UPF) => { a.set(...edge).applyQuaternion(Z); return [p[0] + a.x, p[1] + a.y, p[2] + a.z]; }, top = () => deck[deck.length - 1], rest = hand([-0.170, T + 0.010, 0.400], [0.46, 0.02, 0.88], [0.88, 0.05, -0.46], 0.18, 0), mid = [0, T, 0.58];
  const swift = d => ({ d, arc: 0 }), carry = (l, Z, d) => { const o = l[0]; car = { l: l.map(x => ({ o: x, p: x.position.clone().sub(o.position).applyQuaternion(q.copy(o.quaternion).invert()).clone(), to: new V() })), q0: o.quaternion.clone(), q1: wq(Z), g: edge, t: 0, d }; car.l.forEach((e, i) => e.to.copy(e.p)); return car; };
  yield { d: 0.9, L: L0, R: rest, look: mid, lean: 0.12 }; yield wait(0.3);
  for (;;) {
    for (let i = 0; i < 4; i++) for (let j = 0; j < 5; j++) { // the next card off the pack, looked at, and put where it goes
      const o = top(), p = spot(j, i); yield { d: 0.45, L: L0, R: () => grip(hold(o), 0.020), ramp: 0.42, look: () => o.position.clone(), nod: 0 }; yield { ...swift(0.20), ramp: 0.18, R: () => grip(hold(o)) }; deck.pop(); carry([o], UPF, 0.75); yield { ...swift(0.22), R: grip(hold(o), 0.030) }; if (r.chance(0.25)) yield wait(r.range(0.5, 1.4), { look: r.chance(0.5) ? mid : () => o.position.clone() });
      yield { d: 0.55, arc: 0.06, R: grip(lay(p), 0.022), look: p }; car.q0.copy(car.q1); car.t = 0; car.d = 0.24; car.end = me.world(S, p, new V()).clone(); yield { ...swift(0.24), R: grip(lay(p)) }; me.lay(S, o, p, UPF); car = null; piles[j].push(o); me.noise(S, 'page', 0.045, 1.5); yield { ...swift(0.16), R: grip(lay(p), 0.030) }; if (r.chance(0.18)) yield wait(r.range(0.8, 2), { R: rest, look: [col(r.int(0, 4)), T, 0.56] });
    }
    yield { d: 0.8, R: rest, look: mid }; { const chin = () => { const m = A.mouth(); return hand([m[0] - 0.010, m[1] - 0.050, m[2] + 0.012], [0.72, 0.62, -0.22], [-0.60, 0.78, 0.10], 0.62, 0.004); }; yield { d: 0.9, R: chin, ramp: 0.85, lean: 0.16, look: mid }; yield wait(r.range(2.5, 5), { look: [0.1, T, 0.56] }); yield wait(r.range(1, 2), { look: [-0.1, T, 0.56] }); yield { d: 0.8, R: rest, lean: 0.12 }; } // it has not come out
    for (let j = 4; j >= 0; j--) { // each row pushed together, and back on the pack
      const l = piles[j].splice(0).reverse(), o = l[0], e = hold(o); yield { d: 0.5, R: grip(e, 0.02), look: [col(j), T, 0.56] }; yield { ...swift(0.18), R: grip(e) }; const k = carry(l, UPF, 0.45); k.l.forEach((x, i) => x.to.set(0, 0, -i * TH)); k.end = null; yield { ...swift(0.45), R: grip([e[0], e[1] + 0.003, e[2] + 0.030]) }; yield { ...swift(0.2), R: grip([e[0], e[1] + 0.045, e[2] + 0.02]) };
      const g = () => { const d = (deck.length + l.length - 1) * TH; a.set(edge[0], edge[1], edge[2] + d).applyQuaternion(dk.quaternion).add(dk.position); return local(a); }; car.q0.copy(car.q1); car.q1 = dk.quaternion.clone(); car.t = 0; car.d = 0.75; car.l.forEach(x => x.p.copy(x.to)); yield { d: 0.6, arc: 0.06, R: () => grip(g(), 0.022), ramp: 0.55, look: () => dk.position.clone() }; car.t = 0; car.d = 0.22; car.q0.copy(car.q1); car.end = a.set(0, 0, (deck.length + l.length - 1) * TH).applyQuaternion(dk.quaternion).add(dk.position).clone(); yield { ...swift(0.22), ramp: 0.2, R: () => grip(g()) }; car = null; deck.push(...l.reverse()); me.noise(S, 'page', 0.05, 1.2); yield { ...swift(0.16), R: grip(g(), 0.03) };
    }
    { const n = r.int(6, 12); for (let i = 0; i < 3; i++) deck.splice(0, 0, ...deck.splice(deck.length - n)); } yield { d: 0.7, R: rest, look: mid }; yield* breather(me, S, { R: rest });
  }
}

/** Sets Needle Lane's upstairs going, after everybody else: crowd.add draws from its own dice. */
export function laneFolk(crowd, shops) {
  const H = crowd.habits, r = rng(7733), out = {}, of = k => UPS.find(s => s.up.key === k), roomOf = k => shops.find(r => r.up?.key === k && r.up.part === 'room');
  const sit = (key, as, x, z, yaw, o) => { const s = of(key), u = s.up, w = fromShop(s, x, z + u.z), p = crowd.add({ ...randomLook(r, [as]), coat: 0, act: 'sit', height: 0.97, hat: '', y: u.y, ...o }, w[0], w[1], yaw + Math.atan2(s.nx, s.nz)); p.fixed = p.solid = true; p.shop = roomOf(key); p.d = 99; return p; };
  out.play = sit('wicks-up', 'bram', ...PUPPETS.play, { act: 'listen' }); H.give(out.play, s => dance(H, s)); out.paint = sit('wicks-up', 'june', ...PUPPETS.paint, { apron: 0x6a7068 }); H.give(out.paint, s => facepaint(H, s));
  out.squeeze = sit('rooms-up', 'emil', ...LODGERS.play); H.give(out.squeeze, s => squeeze(H, s)); out.cards = sit('rooms-up', 'karl', ...LODGERS.cards); H.give(out.cards, s => patience(H, s));
  const R = PUPPETS.rail, G = new THREE.Group(); for (let i = 0; i < R.n; i++) { const L = LOOKS[i], m = mesh(resting(i === 2 ? { ...L, coat: 0x45607c } : L, i + 1), 'matte', true), g = new THREE.Group(); g.add(m); g.position.set(R.x, R.y + 0.0125, mix(R.z0 + 0.26, R.z1 - 0.20, i / (R.n - 1))); g.rotation.y = E + 0.16 * Math.sin(i * 2.7); G.add(g); } roomOf('wicks-up').g.add(G);
  return crowd.lane = out;
}
