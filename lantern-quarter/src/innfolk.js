// The people of the Last Lantern: the innkeeper with the jug, two friends over their ale, one at supper, one with a pipe on the settle, and the cook.
import * as THREE from '../vendor/three.module.js';
import { ease, hand, rot, tool } from './hands.js';
import { Curry, box, join, knife, lathe, mesh, rod } from './wares.js';
import { mount } from './keep.js';
import { drink, host, table } from './host.js';
import { HALL, rng } from './layout.js';
import { randomLook } from './person.js';
import { ROOM } from './rooms.js';
import { patch } from './gfx.js';

const PI = Math.PI, V = THREE.Vector3, Q = THREE.Quaternion, a = new V(), b = new V(), q = new Q(), wait = (d, o) => ({ d, ...o }), mix = (x, y, t) => x + (y - x) * t;
/** From the house plan (along the front, back from it) to the world. */
const at = (x, z) => [HALL.ox + z, HALL.oz - x], OUT = PI / 2, IN = -PI / 2, EAST = PI, WEST = 0; // the four ways to face: to the front door, from it, to the kitchen, to the great fire
const TBL = [5.12, -4.02], AISLE = 7.56, FL = 0.052, F = HALL.y + 0.022;
const PLACE = {
  at, here: v => [HALL.oz - v.z, v.x - HALL.ox], y: F, w: ROOM.part[0], d: HALL.D, face: { bar: WEST, cask: EAST, table: IN }, tap: [8.058, 1.015, -5.57], dir: [-1, 0], bar: ROOM.bar.y - FL, home: [AISLE, -5.67],
  out: [[AISLE, -4.6, 'bar'], [AISLE, -2.36, 'bar']], to: [[5.75, -2.62, 'table'], [TBL[0] + 0.08, TBL[1] + 0.625, 'table']], back: [[5.75, -2.62, 'cask'], [AISLE, -2.36, 'cask']], inside: v => v.x < HALL.ox - ROOM.x0 && v.z > HALL.oz - ROOM.part[0],
};

export function innFolk(crowd) {
  const H = crowd.habits, r = rng(6127), G = table(), add = (o, x, z, yaw) => { const w = at(x, z), p = crowd.add({ ...randomLook(r, [o.as]), coat: 0, ...o }, w[0], w[1], yaw); p.fixed = p.solid = true; p.sight = 34; return p; }, sit = (as, x, z, yaw, o) => { const p = add({ as, act: 'sit', height: 0.97, ...o }, x, z, yaw); p.d = 99; return p; };
  const A = sit('otto', TBL[0] + 0.78, TBL[1], WEST), B = sit('finn', TBL[0] - 0.78, TBL[1], EAST, { hat: '' }); H.give(A, s => drink(H, s, G, 0, B)); H.give(B, s => drink(H, s, G, 1, A));
  const N = sit('nadia', 2.92, -0.79, IN); H.give(N, s => H.supper(s)); const E = sit('emil', 1.62, -2.60, IN, { hat: 'cap' }); H.give(E, s => H.pipe(s));
  const K = add({ as: 'bram', apron: 0x5a4a3a, act: 'listen', hat: '' }, ...PLACE.home, WEST); H.give(K, s => host(H, s, G, PLACE));
  const C = add({ as: 'june', apron: 0xa09882, act: 'listen', hat: '' }, ...POT.stand, WEST); H.give(C, s => cook(H, s)); return crowd.lantern = { G, A, B, N, E, K, C };
}

// ---------------------------------------------------------------- the cook
const POT = { stand: [9.99, -4.42], x: 9.28, z: ROOM.cook, y: 0.50 }, BLOCK = { stand: [10.30, -3.62], y: 0.80 }, ORANGE = 0xb4622a, CORE = 0xcf8a42, ENDS = [0.20, 0, 0.72]; // the bowl for the ends, from the block
const R = t => { const P = [[0, 0.0150], [0.10, 0.0178], [0.35, 0.0168], [0.60, 0.0128], [0.85, 0.0070], [1, 0.0012]]; let i = 0; while (i < P.length - 2 && t > P[i + 1][0]) i++; const k = (t - P[i][0]) / (P[i + 1][0] - P[i][0]); return mix(P[i][1], P[i + 1][1], k); }; // a carrot, crown to tip
const LONG = 0.205, CUT = [0, 0.26, 0.345, 0.43, 0.515, 0.60, 0.69, 0.79, 1]; // where the knife goes through it
/** The piece of a carrot from t0 to t1, along x with the crown at +x, its middle at the origin. */
function piece(t0, t1) {
  const x = t => (0.5 - t) * LONG, m = (x(t0) + x(t1)) / 2, n = Math.max(3, Math.ceil((t1 - t0) * 24)), side = []; for (let i = 0; i <= n; i++) { const t = mix(t1, t0, i / n); side.push([R(t) * (1 + 0.025 * Math.sin(t * 61)), x(t) - m]); }
  const cap = (t, up) => { const k = R(t), y = x(t) - m, c = [[k, y], [k * 0.52, y + (up ? 0.0003 : -0.0003)], [k * 0.44, y], [0.0004, y]]; return lathe(up ? c : c.reverse(), 18, (u, v, i) => (up ? i > 1 : i < 2) ? CORE : t < 0.001 ? 0x7a5a34 : 0xc87434); };
  return join([lathe(side, 18, (u, v, i) => [ORANGE, 0x8a4820, 0.25 + 0.25 * Math.sin(i * 4.7 + v * 5)]), cap(t0, true), cap(t1, false)]).rotateZ(-PI / 2);
}
/** An iron ladle for a pot on the fire: held at the origin, its bowl straight down the shaft, set to lie level when that leans back by LEAN. */
const REACH = 0.37, LEAN = 0.60;
const dipper = () => mesh(join([lathe([[0.001, -0.024], [0.018, -0.022], [0.032, -0.012], [0.038, 0.004], [0.0355, 0.0045], [0.030, -0.010], [0.017, -0.019], [0.001, -0.021]], 22, 0x54524e).rotateX(LEAN).translate(0, -REACH, 0), rod([[0, -REACH + 0.018, -0.030], [0, -REACH + 0.07, -0.012], [0, -0.20, 0], [0, 0, 0], [0, 0.10, 0], [0, 0.128, 0.004], [0, 0.136, 0.018], [0, 0.122, 0.026]], u => u < 0.4 ? 0.0048 : 0.0062, 0x4a4844, 8, 30)]), 'steel', true);
/** A paddle of a chopping board: its handle in the fist at the origin, the board beyond it along y, its face to +x. */
const paddle = () => { const T = 0.010, s = 0.0015, o = mesh(join([box(-T, 0.066, -0.098, 2 * T - s, 0.300, 0.196, 0x9c8258), box(-T + s, 0.068, -0.096, 2 * T - s, 0.296, 0.192, 0xa88e62), rod([[0, 0.075, 0], [0, 0.035, 0], [0, 0, 0], [0, -0.045, 0], [0, -0.058, 0]], u => 0.0125 + 0.004 * Math.max(0, 0.3 - u) - 0.004 * Math.max(0, u - 0.9) * 10, 0x967a50, 12, 16)]), 'matte', true); return o; }, FACE = 0.0108;
const aim = (d, e) => { const y = new V(...d).normalize(), z = new V(...e); z.addScaledVector(y, -z.dot(y)).normalize(); return new Q().setFromRotationMatrix(new THREE.Matrix4().makeBasis(new V().crossVectors(y, z), y, z)); };

function* cook(H, S) {
  const A = S.A, p = S.p, r = S.r, base = p.pos.y, frame = (s, yaw) => { const w = at(...s); return new THREE.Matrix4().makeRotationY(yaw).setPosition(w[0], base, w[1]); }, MP = frame(POT.stand, WEST), MB = frame(BLOCK.stand, EAST), qP = new Q().setFromAxisAngle(new V(0, 1, 0), WEST), qB = new Q().setFromAxisAngle(new V(0, 1, 0), EAST);
  const put = (o, M, v, r = new Q()) => { o.position.set(...v).applyMatrix4(M); o.quaternion.copy(M === MP ? qP : qB).multiply(r); }, go = function* (s, yaw) { const w = at(...s); H.go(S, w[0], w[1], yaw, 0.9); yield* H.gone(S); };
  const L = H.thing(S, dipper()), K = H.thing(S, knife()), B = H.thing(S, paddle()), P = [POT.z - POT.stand[1], POT.y + 0.184, POT.stand[0] - POT.x]; // the pot from where the cook stands
  const pot = new Curry(0.121); H.thing(S, pot.o); pot.o.material = patch(new THREE.MeshStandardMaterial({ map: pot.o.material.map, vertexColors: true, color: 0xa88458, roughness: 0.36 }), { key: 'ware', wrap: '0.3' }); put(pot.o, MP, P);
  // ---- the ladle: by where its bowl is and how far it leans back
  const LQ = th => rot(-th, 0.42, 0), grip = (c, th) => { const o = new V(0, -REACH, 0).applyQuaternion(LQ(th)); return [c[0] - o.x, c[1] - o.y, c[2] - o.z]; }, fist = (c, th) => { const Z = LQ(th); return tool(grip(c, th), new V(0, 1, 0).applyQuaternion(Z).toArray(), [0.30, 0, 0.95], 0.30, 0.95, 0.0085); };
  const round = t => [P[0] + 0.050 * Math.cos(t), P[1] - 0.012, P[2] - 0.012 + 0.050 * Math.sin(t)], LEFT = [P[0] - 0.012, P[1] - 0.070, P[2] - 0.030], SET = 0.90; let ang = 0, stir = 0, near = false;
  put(L, MP, grip(LEFT, SET), LQ(SET));
  // ---- the block: the board on it, the knife beside it, the carrots in a heap, a bowl for the ends
  const T = BLOCK.y, BZ = 0.42, BG = [0.250, T + 0.0125, BZ], BQ = aim([-1, 0, 0], [0, 0, 1]), KN = [-0.235, T + 0.0135, 0.36], KD = [0.25, 0, 1], KE = [-1, 0, 0.25], KG = 0.92, TOP = BG[1] + FACE, CZ = BZ + 0.012;
  put(B, MB, BG, BQ); put(K, MB, KN, aim(KD, KE)); const NR = 5, whole = piece(0, 1), heap = [], HEAP = [[0.462, 0.304], [0.468, 0.340], [0.458, 0.376], [0.465, 0.322], [0.462, 0.358]].map(([x, z], i) => [x, T + 0.0172 + (i > 2 ? 0.0285 : 0), z]);
  for (let i = 0; i < NR; i++) { const m = H.thing(S, mesh(whole, 'wet', true)); m.turn = rot(0, 0.05 * (i % 3 - 1), 0).multiply(rot(i * 1.3, 0, 0)); put(m, MB, HEAP[i], m.turn); heap.push(m); } let have = NR;
  const bits = CUT.slice(1).map((t, i) => { const m = H.thing(S, mesh(piece(CUT[i], t), 'wet', true)); m.gone = true; m.visible = false; m.x = (0.5 - (CUT[i] + t) / 2) * LONG; m.r = R((CUT[i] + t) / 2); m.w = (t - CUT[i]) * LONG; m.st = 0; m.v = new V(); m.spin = new V(); return m; }), CROWN = 0;
  const ends = Array.from({ length: NR }, (_, i) => { const m = H.thing(S, mesh(piece(CUT[0], CUT[1]), 'wet', true)); put(m, MB, [ENDS[0] + 0.022 * Math.cos(i * 2.4), T + 0.026 + 0.010 * i, ENDS[2] + 0.022 * Math.sin(i * 2.4)], rot(0.3 * i, i * 1.9, 0.25)); m.gone = true; m.visible = false; return m; });
  // what lies on the board goes where the board goes; what leaves it falls into the pot
  const on = m => { m.quaternion.copy(B.quaternion).multiply(m.lq); m.position.copy(m.lp).applyQuaternion(B.quaternion).add(B.position); }, level = new V(...P).applyMatrix4(MP); let sweep = -1, plop = 0;
  const fall = (m, dt) => { m.v.y -= 9.8 * dt; m.position.addScaledVector(m.v, dt); m.quaternion.premultiply(q.setFromAxisAngle(a.copy(m.spin).normalize(), m.spin.length() * dt)); if (m.position.y < level.y - 0.010) { m.st = 0; m.gone = true; m.visible = false; if (!plop++ || plop % 3 === 0) H.noise(S, 'drip', 0.10, 0.8 + 0.3 * Math.random()); } };
  A.after = dt => {
    dt = Math.min(dt, 0.05); a.set(0, -REACH, 0).applyQuaternion(L.quaternion).add(L.position).sub(pot.o.position).applyQuaternion(q.copy(qP).invert()); near = Math.hypot(a.x, a.z) < 0.115 && a.y < 0.03; pot.update(dt, near ? [a.x, a.z] : null, stir); 
    for (const m of bits) { if (m.st === 1) { if (sweep > 0 && m.lp.y < sweep + m.r) { m.lp.y = sweep + m.r; m.lq.premultiply(q.setFromAxisAngle(a.set(1, 0, 0), dt * 1.2 * (m.i % 2 ? 1 : -1))); if (m.lp.y > 0.372) { m.st = 2; on(m); m.v.set(0, 0.42, 0).applyQuaternion(B.quaternion); m.spin.set(4 * Math.random() - 2, 1, 5 * Math.random() - 2.5); } } if (m.st === 1) on(m); } else if (m.st === 2) fall(m, dt); }
    if (p.mesh.visible && p.d < 14 && (S.stm = (S.stm ?? 0) - dt) < 0) { S.stm = 0.4; H.sp.set((Math.random() - 0.5) * 0.03, 0.20, -0.05); a.copy(pot.o.position); a.x += (Math.random() - 0.5) * 0.14; a.z += (Math.random() - 0.5) * 0.14; a.y += 0.02; H.puffs.add(a, H.sp, 1.8, 0.03, 0.17, 0.05); }
    if (!p.mesh.visible && have < NR && S.away !== false) S.away = true;
  };
  const claw = (c, k, f = [0.18, -0.62, 0.76]) => hand(c, f, [-1, 0.06, 0.24], k, 0.017), REST = hand([0.17, T + 0.016, 0.345], [-0.55, 0.0, 0.83], [-0.83, 0.02, -0.55], 0.16, 0);
  const blade = (x, y, z = CZ, lean = 0) => tool([x, y, z - 0.150], [0.02, -0.10 + lean, 1], [0, -1, -0.10 + lean], KG), kn = () => tool(KN, KD, KE, KG);
  const hip = hand([0.235, 0.985, 0.085], [-0.80, -0.35, 0.45], [-0.40, -0.10, -0.90], 0.5, 0.02), carry = { at: [0.165, 1.030, 0.38], d: [-0.80, -0.06, 0.58], e: [0.58, 0, 0.80] }, over = { at: [P[0] + 0.268, 1.060, P[2] - 0.250], d: [-0.62, -0.46, 0.63], e: [0.71, 0, 0.70] }, boardAt = o => tool(o.at, o.d, o.e, 0.22, 0.92, 0.0125), KC = tool([-0.255, 0.90, 0.23], [-0.06, -0.22, 0.97], [0.05, -1, -0.22], KG);
  let first = true;
  for (;;) {
    // ---- at the pot: round and round, a pause to look and smell
    yield* go(POT.stand, WEST); { const h = fist(LEFT, SET), h0 = fist([LEFT[0], LEFT[1] + 0.02, LEFT[2] - 0.05], SET); yield { d: 0.7, R: { ...h0, curl: 0.4 }, look: P, lean: 0.16 }; yield { d: 0.3, R: h, arc: 0 }; mount(A, 'R', L, h, grip(LEFT, SET), LQ(SET)); }
    ang = 0.6; yield { d: 0.7, R: fist(round(ang), LEAN), arc: 0, look: P, lean: 0.17 };
    for (let n = first ? 1 : r.int(1, 2); n--;) { stir = 1.5; yield { d: r.range(4, 7), ramp: 0.05, arc: 0, R: () => fist(round(ang), LEAN), look: P, run: (t, dt) => { ang += dt * 1.6 * ease(t / 0.5); } }; stir = 0; const y = H.you, d = y ? Math.hypot(y.x - p.pos.x, y.z - p.pos.z) : 99; if (d < 3.4) { const v = () => new V(H.you.x, base + 1.55, H.you.z); yield { d: 0.35, nod: 0.10, look: v }; p.speak = true; yield { d: 0.5, nod: 0 }; p.speak = false; yield wait(r.range(0.6, 1.2), { look: v }); } else yield wait(r.range(0.6, 1.4), { look: r.chance(0.5) ? P : [1.4, 1.2, 1.6], lean: 0.20 }); }
    first = false; yield { d: 0.6, R: fist(LEFT, SET), arc: 0, look: P }; H.noise(S, 'tink', 0.05, 0.6); A.drop('R'); put(L, MP, grip(LEFT, SET), LQ(SET)); { const h = fist([LEFT[0], LEFT[1] + 0.02, LEFT[2] - 0.05], SET); yield { d: 0.25, R: { ...h, curl: 0.3 }, arc: 0 }; } yield { d: 0.6, R: null, lean: 0.02, look: null };
    if (!have) { if (S.away) { for (let i = 0; i < NR; i++) { heap[i].gone = false; ends[i].gone = true; ends[i].visible = false; put(heap[i], MB, HEAP[i], heap[i].turn); } have = NR; S.away = undefined; } else { yield wait(r.range(1.5, 3), { L: hip, look: [0, 1.0, 1.2] }); yield { d: 0.5, L: null }; continue; } }
    // ---- at the block: one carrot off the heap, across the board, and sliced towards the hand that holds it
    yield* go(BLOCK.stand, EAST); const i = --have, C = heap[i], g0 = HEAP[i], pick = (c, k) => claw([c[0] + 0.052, c[1] + 0.004, c[2] - 0.004], k), LIE = [0.028, TOP + 0.0165, CZ];
    yield { d: 0.8, L: pick([g0[0], g0[1] + 0.07, g0[2] - 0.02], 0.25), R: { ...kn(), curl: 0.4 }, look: g0, lean: 0.17, twist: 0.14 }; yield { d: 0.3, L: pick(g0, 0.62), R: kn(), arc: 0 }; mount(A, 'L', C, pick(g0, 0.62), g0, C.turn); A.wield('R', K, KG);
    yield { d: 0.6, L: A.bring('L', [LIE[0] + 0.05, LIE[1] + 0.09, LIE[2]], C.turn, 0.62, 0.017), R: blade(-0.12, T + 0.13), look: LIE, twist: 0, lean: 0.15 }; yield { d: 0.35, L: A.bring('L', LIE, C.turn, 0.62, 0.017), arc: 0 }; A.drop('L'); C.gone = true; C.visible = false; H.noise(S, 'knock', 0.04, 1.6);
    bits.forEach((m, j) => { m.i = j; m.gone = false; m.st = 1; m.lq = BQ.clone().invert().multiply(C.turn); m.lp = new V(LIE[0] + m.x, LIE[1], LIE[2]).sub(a.set(...BG)).applyQuaternion(q.copy(BQ).invert()); m.lp = m.lp.clone(); });
    const hold = x => claw([x, LIE[1] + 0.006, LIE[2] - 0.004], 0.66), local = v => new V(...v).sub(a.set(...BG)).applyQuaternion(q.copy(BQ).invert());
    for (let j = bits.length - 1; j > 0; j--) { const m = bits[j], cut = LIE[0] + (0.5 - CUT[j]) * LONG, hx = Math.max(cut + 0.036, LIE[0] + 0.062), up = TOP + 0.072, dn = TOP + 0.0305; let y = up;
      yield { d: 0.34, R: () => blade(cut, up), L: hold(hx), arc: 0, look: [cut, TOP, CZ] }; yield { d: 0.20, ramp: 0.05, arc: 0, R: () => blade(cut, y, CZ + 0.018 * (up - y) / 0.042), run: (t, dt, u) => { y = mix(up, dn, ease(u)); } }; H.noise(S, 'knock', 0.05 + 0.02 * r(), 1.5 + 0.2 * r());
      const k = bits.length - 1 - j, p0 = m.lp.clone(), q0 = m.lq.clone(), p1 = local([cut - (j === bits.length - 1 ? 0.034 : 0.022 + 0.004 * (k % 2)), TOP + (j === bits.length - 1 ? m.r * 0.9 : m.w / 2 + 0.0006), CZ + (k % 2 ? 0.020 : -0.020) + 0.006 * (r() - 0.5)]), q1 = BQ.clone().invert().multiply(j === bits.length - 1 ? rot(0.4, 0.35, 0) : rot(0, r() * 6, 0).multiply(rot(0, 0, -PI / 2))); // it tips off the blade onto its side
      yield { d: 0.24, ramp: 0.05, arc: 0, R: () => blade(cut - 0.004 * Math.min(1, (y - dn) / 0.01), y), run: (t, dt, u) => { y = mix(dn, up, ease(u)); const e = ease(u * 1.3); m.lp.lerpVectors(p0, p1, e); m.lp.x += 0.008 * Math.sin(PI * e); m.lq.slerpQuaternions(q0, q1, e); } }; m.lp.copy(p1); m.lq.copy(q1); }
    // the end of it into the bowl with the others
    const E = bits[CROWN], e0 = [LIE[0] + E.x, LIE[1], LIE[2]], EH = c => claw([c[0] + 0.012, c[1] + 0.006, c[2] - 0.004], 0.72); yield { d: 0.3, L: EH(e0), R: blade(-0.14, T + 0.12), arc: 0 }; E.st = 3; mount(A, 'L', E, EH(e0), e0, C.turn); const drop = [ENDS[0], T + 0.115, ENDS[2]];
    yield { d: 0.6, L: A.bring('L', drop, C.turn, 0.72, 0.017), look: drop, lean: 0.22 }; yield { d: 0.15, L: { ...A.bring('L', drop, C.turn, 0.30, 0.017) }, arc: 0 }; A.drop('L'); { const to = ends[i], s = E.position.clone(), sq = E.quaternion.clone(); yield { d: 0.16, run: (t, dt, u) => { E.position.lerpVectors(s, to.position, u * u); E.quaternion.slerpQuaternions(sq, to.quaternion, u); } }; E.gone = true; E.visible = false; E.st = 0; to.gone = false; to.visible = true; H.noise(S, 'cup', 0.06, 1.5); }
    // ---- board and all across to the pot, and the slices scraped off the end of it
    const bg = tool(BG, [-1, 0, 0], [0, 0, 1], 0.22, 0.92, 0.0125); yield { d: 0.6, L: { ...bg, at: [BG[0] + 0.02, BG[1] + 0.012, BG[2] - 0.05], curl: 0.35 }, R: KC, look: BG, lean: 0.15 }; yield { d: 0.3, L: bg, arc: 0 }; A.wield('L', B, 0.22); yield { d: 0.7, L: boardAt(carry), look: [0, 0.95, 0.5], lean: 0.02 };
    yield* go(POT.stand, WEST); yield { d: 0.8, L: boardAt(over), look: P, lean: 0.15 };
    const D = new V(...over.d).normalize(), W = new V(...over.e).addScaledVector(D, -D.dot(b.set(...over.e))).normalize(), U = new V().crossVectors(D, W), scrape = (s, h) => { const o = new V(...over.at).addScaledVector(D, s).addScaledVector(U, FACE + 0.030 + h).addScaledVector(W, -0.170); return tool(o.toArray(), W.toArray(), U.clone().multiplyScalar(-1).addScaledVector(D, 0.25).toArray(), KG); }; let s = 0.085;
    yield { d: 0.6, R: scrape(s, 0.03) }; yield { d: 0.2, R: scrape(s, 0), arc: 0 }; H.noise(S, 'slide', 0.06, 1.9); plop = 0; yield { d: 1.5, ramp: 0.05, arc: 0, R: () => scrape(s, 0), run: (t, dt, u) => { s = mix(0.085, 0.352, ease(u)); sweep = s + 0.004; } }; yield wait(0.35); sweep = -1; for (const m of bits) if (m.st === 1) m.st = 2;
    yield { d: 0.5, R: KC, L: boardAt(carry), lean: 0.04, look: P }; yield* go(BLOCK.stand, EAST); yield { d: 0.7, L: tool([BG[0], BG[1] + 0.03, BG[2]], [-1, 0, 0], [0, 0, 1], 0.22, 0.92, 0.0125), look: BG, lean: 0.15 }; yield { d: 0.3, L: bg, arc: 0 }; H.noise(S, 'knock', 0.10, 1.1); A.drop('L'); put(B, MB, BG, BQ); yield { d: 0.6, L: { ...bg, at: [BG[0] + 0.02, BG[1] + 0.02, BG[2] - 0.06], curl: 0.3 }, R: { ...kn(), at: [KN[0], KN[1] + 0.03, KN[2]] }, look: KN, arc: 0.03 }; yield { d: 0.3, R: kn(), L: null, arc: 0 }; A.drop('R'); put(K, MB, KN, aim(KD, KE)); H.noise(S, 'tink', 0.05, 0.8); yield { d: 0.5, R: null, lean: 0.02, look: null };
  }
}
