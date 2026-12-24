// The net-mender: one twine, knotted mesh by mesh across a real hole in the net on the rack.
import * as THREE from '../vendor/three.module.js';
import { hand, tool, ease } from './hands.js';
import { mesh, rod, join } from './wares.js';

const V = THREE.Vector3, PI = Math.PI, TWINE = 0xd6c69a, SLACK = 0.33, TIP = 0.125; // how much twine hangs free; from the grip to the point of the needle
/** The hole, in half meshes: columns from m, rows from h. N across and R down, N odd so the twine turns at a knot of the old net. */
export const HOLE = { m: 38, h: 17, N: 9, R: 6, pts: null };
export const inHole = (i, j) => i > HOLE.m / 2 && i < (HOLE.m + HOLE.N) / 2 && j > HOLE.h / 2 && j < (HOLE.h + HOLE.R) / 2;
/** at(i, j): a knot of the net in the world. The run of the twine: to and fro, row under row. */
export function setHole(at) {
  const { m, h, N, R } = HOLE, l = []; for (let r = 0; r < R; r++) for (let k = r ? 1 : 0; k <= N; k++) { const c = m + (r & 1 ? N - k : k), y = h + r + ((c + h + r) & 1), v = at(c / 2, y / 2); v.tie = y === h + r || k === N; l.push(v); } HOLE.pts = l;
}

/** Netting needle: a flat wooden shuttle with twine wound along it, its point up +y. */
const needle = () => mesh(join([rod([[0, -0.085, 0], [0, 0, 0], [0, TIP, 0]], u => 0.0125 * Math.min(1, 0.55 + u * 6, (1 - u) * 4.2 + 0.08), 0xa8824e, 10, 26).scale(0.26, 1, 1), rod([[0, -0.070, 0], [0, 0.065, 0]], u => 0.0095 * Math.min(1, 0.5 + Math.min(u, 1 - u) * 5), TWINE, 10, 14).scale(0.46, 1, 1)]), 'wood', true);

/** A twine that follows a line of points. */
export class Twine {
  constructor(n, r = 0.0017) { this.n = n; this.r = r; this.at = Array.from({ length: n }, () => new V()); const g = new THREE.BufferGeometry(), c = new Float32Array(n * 12), C = new THREE.Color(TWINE), I = []; for (let i = 0; i < n * 4; i++) c.set([C.r, C.g, C.b], i * 3); for (let i = 0; i < n - 1; i++) for (let k = 0; k < 4; k++) { const a = i * 4 + k, b = i * 4 + (k + 1) % 4; I.push(a, b, a + 4, b, b + 4, a + 4); } g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 12), 3)); g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(n * 12), 3)); g.setAttribute('color', new THREE.BufferAttribute(c, 3)); g.setIndex(I); this.mesh = mesh(g, 'matte'); this.mesh.frustumCulled = false; }
  fit() { const { at, n, r } = this, P = this.mesh.geometry.attributes.position, N = this.mesh.geometry.attributes.normal, t = new V(), a = new V(), b = new V(); for (let i = 0; i < n; i++) { t.subVectors(at[Math.min(n - 1, i + 1)], at[Math.max(0, i - 1)]); if (t.lengthSq() < 1e-10) t.set(0, 1, 0); t.normalize(); a.set(0.31, 0.2, 1); a.addScaledVector(t, -a.dot(t)).normalize(); b.crossVectors(t, a); for (let k = 0; k < 4; k++) { const c = [1, 0, -1, 0][k], s = [0, 1, 0, -1][k], x = a.x * c + b.x * s, y = a.y * c + b.y * s, z = a.z * c + b.z * s; N.setXYZ(i * 4 + k, x, y, z); P.setXYZ(i * 4 + k, at[i].x + x * r, at[i].y + y * r, at[i].z + z * r); } } P.needsUpdate = N.needsUpdate = true; }
}

/** The script. me: the habits, S: this person's work. */
export function* mend(me, S) {
  const A = S.A, p = S.p, r = S.r, W = HOLE.pts, inv = S.A.m.clone().invert(), O = W.map(w => w.clone().applyMatrix4(inv)), SEG = 10, SIDES = 5; let n = 0;
  // the new meshes, laid out in the order he makes them, and shown as far as he has got
  const strands = [], turned = v => [v.x, v.y, v.z]; for (let i = 1; i < W.length; i++) { const a = W[i - 1], b = W[i], c = a.clone().lerp(b, 0.5); strands.push(rod([turned(a), turned(c), turned(b)], u => 0.0023 + 0.0026 * Math.max(0, 1 - Math.min(u, 1 - u) * 16), TWINE, SIDES, SEG)); }
  const laid = me.thing(S, mesh(join(strands), 'matte')), each = laid.geometry.attributes.position.count / strands.length, show = () => laid.geometry.setDrawRange(0, n * each); laid.frustumCulled = false; laid.far = 30;
  const line = new Twine(18), N = me.thing(S, needle()); me.thing(S, line.mesh); A.wield('R', N, 0.7);
  const next = i => { let k = i + 1; while (k < W.length - 1 && !W[k].tie) k++; return k; }, ties = W.map((w, i) => i).filter(i => W[i].tie), T = new V(), D = new V(0.42, 0.16, 0.89).normalize(), tip = new V(), pre = new V(), post = new V(), knot = new V(), mid = new V(); let hook = 0, draw = 0, goal = 1;
  const hang = (o, a, b, u, L) => { o.lerpVectors(a, b, u); const d = a.distanceTo(b); o.y -= 4 * u * (1 - u) * 0.48 * Math.sqrt(Math.max(0, L * L - d * d)); return o; };
  A.after = () => { // from the last knot, round the mesh he is making, to the needle
    N.updateMatrixWorld(); tip.set(0, TIP - 0.035, 0).applyMatrix4(N.matrixWorld); const a = W[n], b = W[goal], c = W[Math.max(n, goal - 1)], K = 15; mid.lerpVectors(a, b, 0.5).lerp(c, draw); for (let i = 0; i < 18; i++) { const u = i / 17; hang(pre, a, tip, u, SLACK); if (i === 0) post.copy(a); else if (i === 1) post.lerpVectors(a, mid, 0.5); else if (i === 2) post.copy(mid); else hang(post, b, tip, (i - 3) / (K - 1), SLACK); line.at[i].lerpVectors(pre, post, hook); } line.fit();
  };
  const grip = () => tool([T.x - D.x * TIP, T.y - D.y * TIP, T.z - D.z * TIP], [D.x, D.y, D.z], [0.55, -0.75, 0], 0.7, 0.92, 0.009), pinch = i => { const o = O[i]; return hand([o.x + 0.040, o.y + 0.002, o.z - 0.062], [-0.42, 0.10, 0.90], [-0.15, 0.97, -0.18], 0.80, 0.008); }, eyes = () => W[goal].clone();
  const from = new V(), path = (dx, dy, dz, arc = 0) => ({ start: () => from.copy(T), run: (t, dt, u) => { const k = ease(u), o = O[goal]; T.set(from.x + (o.x + dx - from.x) * k, from.y + (o.y + dy - from.y) * k + Math.sin(PI * u) * arc, from.z + (o.z + dz - from.z) * k); } });
  const reset = k => { n = ties[k]; goal = next(n); hook = draw = 0; show(); }; reset(r.int(5, 12)); T.set(O[n].x - 0.24, O[n].y - 0.08, O[n].z - 0.15); yield { d: 0.9, R: grip, L: pinch(goal), look: eyes, lean: 0.10 };
  for (;;) {
    while (n < W.length - 1) {
      goal = next(n); hook = draw = 0; const s = r.range(0.92, 1.12);
      yield { d: 0.62 * s, L: pinch(goal), ramp: 0.5, look: eyes, twist: -0.05, ...path(-0.040, -0.034, -0.050, 0.015) };
      yield { d: 0.34 * s, ...path(0.012, -0.014, 0.034) }; // up through the old mesh
      { const g = path(-0.036, -0.020, -0.062); yield { d: 0.36 * s, start: g.start, run: (t, dt, u) => { hook = ease(u); g.run(t, dt, u); }, end: () => { hook = 1; } }; }
      { const g = path(-0.255, -0.075, -0.165); yield { d: 0.85 * s, twist: 0.05, start: g.start, run: (t, dt, u) => { draw = ease(u); g.run(t, dt, u); }, end: () => { draw = 1; } }; } // the twine runs through until the new mesh is the size of the rest
      { const at = new V(); yield { d: 0.75 * s, start: () => at.copy(T), run: (t, dt, u) => { const w = u * PI * 2, k = Math.sin(PI * u); T.set(at.x + 0.10 * k, at.y + 0.055 * k + 0.030 * Math.sin(w), at.z + 0.075 * k); } }; } // a hitch thrown over it
      yield { d: 0.22 * s, ...path(-0.275, -0.095, -0.175), end: () => { n = goal; hook = draw = 0; show(); } }; yield { d: 0.14 };
      if (r.chance(0.10)) { yield { d: 0.8, lean: 0.02, look: r.pick([[1.8, 1.5, 4], [-2.2, 1.4, 3], [0.4, 2.2, 5]]) }; yield { d: r.range(1.4, 3.2) }; yield { d: 0.4, lean: 0.10, look: eyes }; }
    }
    // the hole is closed: he looks it over, the needle still on its twine, until nobody is about to see the next one begun
    goal = W.length - 1; yield { d: 1.0, lean: 0.02, twist: 0, L: null, look: [0.05, 1.2, 0.6], ...path(-0.22, -0.16, -0.17) };
    do { yield { d: r.range(3, 6), look: r.pick([[1.8, 1.5, 4], [-2.2, 1.4, 3], [0, 1.2, 0.6], [0, 1.0, 0.6]]) }; } while (p.mesh.visible && p.d < 30); reset(0); yield { d: 0.8, L: pinch(goal), look: eyes, lean: 0.10 };
  }
}
