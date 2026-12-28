// One mooring line that people handle: it runs from its cleat to a post, winds round it, and the rest hangs, trails over the boards or lies in a coil.
// It keeps its length, whatever is done with it.
import * as THREE from '../vendor/three.module.js';
import { heightAt, onStage } from './layout.js';

const V = THREE.Vector3, Q = THREE.Quaternion, PI = Math.PI, TAU = PI * 2, clamp = THREE.MathUtils.clamp, lerp = THREE.MathUtils.lerp;
export const THICK = 0.0145, LOOP = 0.92; // half thickness; the rope in one loop of a coil
const PITCH = THICK * 2.05, R = 8, MAX = 420, K = 20, STEP = 1 / 120;
const a = new V(), b = new V(), t = new V(), n = new V(), s = new V(), e = new V(), w = new V(), g0 = new V(), q = new Q(), UP = new V(0, 1, 0);

export class Rope {
  constructor(scene, mat, color) {
    const N = MAX * (R + 1), i = []; this.p = new Float32Array(N * 3); this.nr = new Float32Array(N * 3); this.uv = new Float32Array(N * 2); const c = new Float32Array(N * 3), col = new THREE.Color(color);
    for (let k = 0; k < MAX; k++) for (let j = 0; j <= R; j++) { const v = k * (R + 1) + j; c.set([col.r, col.g, col.b], v * 3); this.uv[v * 2] = j / R; if (k < MAX - 1 && j < R) i.push(v, v + 1, v + R + 1, v + 1, v + R + 2, v + R + 1); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(this.p, 3).setUsage(THREE.DynamicDrawUsage)); g.setAttribute('normal', new THREE.BufferAttribute(this.nr, 3).setUsage(THREE.DynamicDrawUsage)); g.setAttribute('uv', new THREE.BufferAttribute(this.uv, 2).setUsage(THREE.DynamicDrawUsage)); g.setAttribute('color', new THREE.BufferAttribute(c, 3).setUsage(THREE.DynamicDrawUsage)); g.setIndex(i); this.cl = c; this.col = col; this.dark = new THREE.Color(0x6a5438);
    this.m = new THREE.Mesh(g, mat); this.m.frustumCulled = false; this.m.castShadow = this.m.receiveShadow = true; this.m.name = 'rope'; scene.add(this.m);
    this.C = new V(); this.post = { x: 0, y: 0, z: 0, r: 0.1, top: 1 }; this.dir = 1; this.th0 = 0; this.n = 0; this.on = false; this.lock = 0; this.hand = null; this.k = 1; this.loops = 0; this.st = 0; this.coil = { p: new V(), q: new Q(), flat: 0, at: null }; this.total = 4; this.pull = null; this.pts = []; this.used = 0; this.phase = 0;
    this.T = Array.from({ length: K }, () => ({ p: new V(), o: new V() })); this.E = new V();
  }
  /** Radius the rope runs at, on the post. */
  get rad() { return this.post.r + THICK; }
  /** Where the line meets the post; k goes from 0, still in the air beside it, to 1, drawn round it. */
  touch(to, o) { const P = this.post; this.at(this.th0, P.y, o); if (this.k < 1) { const f = this.C, dx = to.x - f.x, dz = to.z - f.z, u = clamp(((P.x - f.x) * dx + (P.z - f.z) * dz) / (dx * dx + dz * dz || 1), 0.05, 0.95), h = clamp(this.k / 0.55, 0, 1), v = clamp((this.k - 0.45) / 0.55, 0, 1); w.lerpVectors(f, to, u); const y = w.y; o.x = lerp(w.x, o.x, h * h * (3 - 2 * h)); o.z = lerp(w.z, o.z, h * h * (3 - 2 * h)); o.y = lerp(y, o.y, v * v * (3 - 2 * v)); } return o; }
  /** How thick the post is at that height: a bollard has a head. */
  girth(y) { const P = this.post; return P.r + (P.head ? 0.040 * clamp((y - P.head) / 0.078, 0, 1) * clamp((P.top - y) / 0.05, 0, 1) : 0); }
  /** Pushed out of the post, if it is in it. */
  clear(o) { const P = this.post, dx = o.x - P.x, dz = o.z - P.z, r = Math.hypot(dx, dz) || 1e-6, m = this.girth(o.y) + THICK; if (r < m) { o.x = P.x + dx / r * m; o.z = P.z + dz / r * m; } return o; }
  /** Where the hitch sits, on the standing part. */
  knot(o) { return this.along(0.115, o); }
  /** Which way round, and where the straight part from the cleat first touches. */
  lead(dir = this.dir) { this.dir = dir; const P = this.post, dx = this.C.x - P.x, dz = this.C.z - P.z, d = Math.hypot(dx, dz), al = Math.atan2(dz, dx); return this.th0 = al + dir * Math.acos(clamp(this.rad / d, 0, 1)); }
  at(th, y, o, r = this.rad) { return o.set(this.post.x + Math.cos(th) * r, y, this.post.z + Math.sin(th) * r); }
  /** Where a hand has to be, going round over the top at radius ro, for n turns to be on. */
  round(k, ro) { return this.th0 + this.dir * (k * TAU + Math.acos(clamp(this.rad / ro, 0, 1))); }
  /** The point on the standing part, d metres from the post. */
  along(d, o) { const y = this.post.y; this.at(this.th0, y, a); b.copy(this.C).sub(a); const L = b.length(); return o.copy(a).addScaledVector(b, d / L).setY(a.y + b.y * d / L - this.droop * 4 * (d / L) * (1 - d / L)); }
  /** Point on the hanging end, that far along it. */
  tail(d, o) { let l = 0; for (let i = 1; i < K; i++) { const A = this.T[i - 1].p, B = this.T[i].p, g = A.distanceTo(B); if (l + g >= d) return o.lerpVectors(A, B, (d - l) / (g || 1)); l += g; } return o.copy(this.T[K - 1].p); }
  /** The hanging end is taken hold of d metres along: what is before the hand is no longer part of it. */
  cut(d) { const L = this.T.reduce((x, n, i) => i ? x + n.p.distanceTo(this.T[i - 1].p) : 0, 0), P = this.T.map((_, i) => this.tail(d + (L - d) * i / (K - 1), new V())); this.T.forEach((n, i) => { n.p.copy(P[i]); n.o.copy(P[i]); }); this.E0 = null; }
  /** Point on the coil, u turns along: from the fist it hangs in long loops, on the boards it lies round, one turn on another, and the line runs into it along the edge. */
  turn(u, L, o) {
    const C = this.coil, f = C.flat, hang = 1 - f, rx = lerp(0.082, 0.145, f), ry = lerp(0.198, 0.145, f), g = u * TAU + this.phase * f, k = 1 + 0.055 * Math.sin(u * 2.4 + 1), z = 1 - f * 0.09 * (1 - Math.cos(u * 1.9));
    return o.set(Math.sin(g) * rx * k * z, (Math.cos(g) - hang) * ry * k * z + ry * hang * (k - 1), ((u - L / 2) * 0.021 + Math.sin(g * 0.5) * 0.004) * hang + f * (THICK + u * PITCH * 0.55)).applyQuaternion(C.q).add(C.p);
  }
  /** Which side of a lying coil the line comes in on. */
  enter() { const C = this.coil; if (C.flat < 0.02) { this.phase = 0; this.phased = false; return; } const F = a.copy(this.C).sub(C.p).applyQuaternion(q.copy(C.q).invert()), g = Math.atan2(F.x, F.y) + Math.acos(clamp(0.152 / (Math.hypot(F.x, F.y) || 1), 0, 1)), x = this.phased ? this.phase : 0; this.phase = x + Math.atan2(Math.sin(g - x), Math.cos(g - x)); this.phased = true; }
  /** Where the line comes in over the edge of the boards it bears on that edge: both parts run straight to it, with no corner of timber inside the rope. */
  brink(i0, i1) {
    const P = this.pts, up = (x, z) => heightAt(x, z), wet = (x, z) => !onStage(x, z); if (wet(P[i1].x, P[i1].z) || !wet(P[i0].x, P[i0].z)) return; let k = i0; while (k < i1 && wet(P[k + 1].x, P[k + 1].z)) k++; let lo = 0, hi = 1; for (let i = 0; i < 12; i++) { const m = (lo + hi) / 2; if (wet(lerp(P[k].x, P[k + 1].x, m), lerp(P[k].z, P[k + 1].z, m))) lo = m; else hi = m; }
    b.lerpVectors(P[k], P[k + 1], hi); const y = up(b.x, b.z) + THICK * 1.25; if (b.y >= y) return; const u = (k - i0 + hi) / (i1 - i0), A = P[i0], B = P[i1], lift = y - b.y;
    for (let i = i0 + 1; i < i1; i++) { const v = (i - i0) / (i1 - i0), p = P[i]; if (v < u) p.y += lift * (v / u); else p.y = Math.max(p.y, up(p.x, p.z) + THICK); }
    const near = v => Math.abs((v - i0) / (i1 - i0) - u), j = near(k) < near(k + 1) && k > i0 ? k : Math.min(k + 1, i1 - 1); if (j > i0) P[j].set(b.x, y, b.z); /* the bend sits on the edge itself */
  }
  /** Through a closed fist the rope lies along the knuckles: in at one side, out at the other, and only there does it bend. */
  mouth(at, axis, o) { o.copy(at); if (axis) { g0.set(0, axis[1], 0).applyQuaternion(axis[0]); o.addScaledVector(g0, 0.062); o.y -= 0.014; } return o; }
  fist(at, axis, put, E) { if (!axis) { put(at); return E.copy(at); } g0.set(0, axis[1], 0).applyQuaternion(axis[0]); for (const d of [0.052, 0.030, 0, -0.030, -0.052]) { w.copy(at).addScaledVector(g0, d); w.y -= 0.010 * (d / 0.052) ** 2; put(w); } return E.copy(w); }
  settle(k = 260) { this.fresh = true; this.st = 0; for (let i = 0; i < k; i++) this.update(1 / 60, false); }
  update(dt, draw = true) {
    const P = this.pts, C = this.coil; let c = 0; const put = v => (P[c] ||= new V()).copy(v) && c++; this.lead();
    // ---- the standing part, slack or in hand
    if (C.at) C.at(C); const from = this.C, held = this.hand; this.enter(); const laid = this.loops > 0 && !held, to = this.on ? this.touch(held || C.p, e) : held ? this.mouth(held, this.grasp, e) : this.loops > 0.02 ? this.turn(0, this.loops, e) : e.copy(C.p), d = from.distanceTo(to), aim = laid && !this.on ? Math.max(d * 1.10, d + 0.14) : d * (1.012 + 0.05 * (this.on ? 1 - this.lock : 1)) + 0.02; this.slack = this.st ? this.slack + (aim - d - this.slack) * (1 - Math.exp(-5 * dt)) : aim - d; const st = this.st = d + Math.max(0.004, this.slack); this.droop = Math.sqrt(Math.max(0, 0.375 * d * (st - d)));
    const S = 18; for (let i = 0; i <= S; i++) { const u = i / S; w.lerpVectors(from, to, u); w.y -= this.droop * 4 * u * (1 - u); if (i && i < S) { const f = heightAt(w.x, w.z); if (f > to.y - 1.6 && w.y < f + THICK && (w.x > -35.02 || w.x < -71.98 || laid)) w.y = f + THICK; } put(w); }
    this.brink(c - S - 1, c - 1);
    let used = st; const E = this.E.copy(to);
    // ---- the turns
    if (this.on) { const k = Math.max(0, this.n), m = Math.ceil(k * 18); for (let i = 1; i <= m; i++) { const u = k * i / m; put(this.at(this.th0 + this.dir * u * TAU, this.post.y + u * PITCH, E)); } used += k * TAU * this.rad;
      if (this.lock) { // the end is taken round the standing part and lies jammed under itself
        this.along(0.075, a); this.along(0.13, b); b.sub(a).normalize(); s.set(-b.z, 0, b.x).normalize(); n.crossVectors(b, s).normalize(); if (n.y < 0) n.negate(); const x = THICK * 2.05; for (let i = 0; i <= 14; i++) { const u = i / 14, g = PI * 0.5 - this.dir * u * TAU * 1.05; w.copy(a).addScaledVector(b, 0.055 * u - 0.01).addScaledVector(n, Math.sin(g) * x).addScaledVector(s, Math.cos(g) * x); put(w); } E.copy(w); used += 0.26; }
      if (held && !this.lock) { const M = this.mouth(held, this.grasp, a); used += E.distanceTo(M); for (let i = 1; i < 8; i++) { w.lerpVectors(E, M, i / 8); if (w.y < this.post.top + THICK * 2) this.clear(w); put(w); } this.fist(held, this.grasp, put, E); } }
    else if (held) this.fist(held, this.grasp, put, E);
    // ---- what is left over
    const loose = Math.max(0.12, this.total - used); this.loose = loose; this.used = used; let rest = loose;
    const most = Math.max(0, loose - 0.12) / LOOP, loops = Math.min(most, this.loops > 0.5 ? lerp(this.loops, most, C.flat) : this.loops); if (loops > 0.02) { const m = Math.max(2, Math.ceil(loops * 18)); for (let i = 0; i <= m; i++) put(this.turn(loops * i / m, loops, w)); E.copy(w); rest = Math.max(0.1, loose - loops * LOOP); }
    if (this.pull) { // from hand to hand it leaves the way it lies, hangs by its weight, and goes straight into the other fist
      const l = this.pull.len, A = a.copy(E), B = this.mouth(this.pull.p, this.pull.axis, b), t0 = t.set(0, 0, 0), t1 = s.set(0, 0, 0); if (c > 1) t0.subVectors(P[c - 1], P[c - 2]).normalize(); if (this.pull.axis) t1.copy(g0); const M = 16, bow = (k, u, o) => { const v = 1 - u, h = Math.min(k, 0.07), p1 = 3 * v * v * u, p2 = 3 * v * u * u; o.set(0, 0, 0).addScaledVector(A, v * v * v + p1).addScaledVector(B, u * u * u + p2).addScaledVector(t0, p1 * h).addScaledVector(t1, p2 * h); o.y -= (p1 + p2) * Math.max(0, k - 0.03); return o; };
      let lo = 0, hi = l; for (let q = 0; q < 9; q++) { const k = (lo + hi) / 2; let g = 0; n.copy(A); for (let i = 1; i <= M; i++) { bow(k, i / M, w); g += w.distanceTo(n); n.copy(w); } if (g < l) lo = k; else hi = k; }
      for (let i = 1; i <= M; i++) if (i < M || !this.pull.axis) put(bow(lo, i / M, w)); if (this.pull.axis) this.fist(this.pull.p, this.pull.axis, put, E); else E.copy(B); rest = Math.max(0.1, rest - l); }
    this.hang(dt, E, rest); for (let i = 1; i < K; i++) { const A = this.T[i - 1].p, B = this.T[i].p, Z = this.T[Math.max(0, i - 2)].p, Y = this.T[Math.min(K - 1, i + 1)].p; for (const u of [0.5, 1]) { w.set(0, 0, 0).addScaledVector(Z, -0.5 * u + u * u - 0.5 * u ** 3).addScaledVector(A, 1 - 2.5 * u * u + 1.5 * u ** 3).addScaledVector(B, 0.5 * u + 2 * u * u - 1.5 * u ** 3).addScaledVector(Y, -0.5 * u * u + 0.5 * u ** 3); put(w); } }
    this.count = c; if (draw) this.skin(c);
  }
  /** The free end: a chain with weight, that lies where it falls. */
  hang(dt, E, L) {
    const T = this.T, l = L / (K - 1), P = this.post; if (this.fresh) { this.fresh = false; this.E0 = null; T.forEach((n, i) => { n.p.copy(E); n.p.y -= Math.min(i * l, Math.max(0, E.y - heightAt(E.x, E.z) - THICK)); n.p.x += 0.002 * i; n.o.copy(n.p); }); }
    const m0 = (this.E0 ||= new V().copy(E)), N = Math.min(12, Math.max(1, Math.round(dt / STEP))), h = Math.min(0.05, dt) / N, k = h / (this.h || h || 1), air = 0.968 ** (h / STEP); if (dt > 0) { this.h = h; for (let c = 1; c <= N; c++) { /* every frame is worked out to its very end, however long it was: with steps left over the end twitched against whatever it hung from */
      for (let i = 1; i < K; i++) { const n = T[i], y = n.p.y; w.subVectors(n.p, n.o).multiplyScalar(air * (c === 1 ? k : 1)); if (w.length() > 3.2 * h) w.setLength(3.2 * h); n.o.copy(n.p); n.p.add(w); n.p.y -= 9.8 * h * h; }
      for (let k = 0; k < 10; k++) { T[0].p.lerpVectors(m0, E, c / N); for (let i = 1; i < K; i++) { const A = T[i - 1].p, B = T[i].p; w.subVectors(B, A); const g = w.length() || 1e-6, x = (g - l) / g * (i === 1 ? 1 : 0.5); if (i > 1) A.addScaledVector(w, x); B.addScaledVector(w, -x); } for (let i = 2; i < K; i++) { const A = T[i - 2].p, B = T[i].p; w.subVectors(B, A); const g = w.length() || 1e-6, lo = l * 1.5; if (g < lo) { const x = (lo - g) / g * 0.12; A.addScaledVector(w, -x); B.addScaledVector(w, x); } } /* rope does not fold flat */ }
      for (let i = 1; i < K; i++) { const n = T[i], f = heightAt(n.p.x, n.p.z) + THICK; if (n.p.y < f && n.p.y > f - 0.35) { n.p.y = Math.min(f, Math.max(n.p.y, n.o.y) + 0.010); n.o.y = n.p.y; n.o.x += (n.p.x - n.o.x) * 0.72; n.o.z += (n.p.z - n.o.z) * 0.72; } /* lifted onto the boards, never thrown there */ const dx = n.p.x - P.x, dz = n.p.z - P.z, r = Math.hypot(dx, dz), m = this.girth(n.p.y) + THICK; if (r < m && n.p.y < P.top) { const out = Math.min(m, r + 0.012) / (r || 1e-6), px = n.p.x, pz = n.p.z; n.p.x = P.x + dx * out; n.p.z = P.z + dz * out; n.o.x += (n.p.x - px) * 0.9; n.o.z += (n.p.z - pz) * 0.9; } if (P.foot && r < P.foot && r >= m - 0.002) { const y = heightAt(P.x, P.z) + 0.045 + THICK; if (n.p.y < y) n.p.y = n.o.y = y; } } } } T[0].p.copy(E); m0.copy(E);
  }
  /** What lies in a boat goes with the boat: the loose end is moved as she moved, and only then left to itself. */
  carry(M) { for (const n of this.T) { n.p.applyMatrix4(M); n.o.applyMatrix4(M); } this.E0?.applyMatrix4(M); }
  skin(c) {
    const P = this.pts, W = R + 1, { p, nr, uv } = this; c = Math.min(c, MAX - 6); const { col, dark, cl } = this; if (this.last) for (let i = this.last - 1; i < this.last + 6; i++) for (let j = 0; j < W; j++) cl.set([col.r, col.g, col.b], (i * W + j) * 3); n.set(0, 1, 0); let l = 0; for (let i = 0; i < c; i++) { const A = P[Math.max(0, i - 1)], B = P[Math.min(c - 1, i + 1)]; t.subVectors(B, A); if (t.lengthSq() < 1e-10) t.set(0, -1, 0); t.normalize(); n.addScaledVector(t, -n.dot(t)); if (n.lengthSq() < 1e-6) n.set(t.y, t.z, t.x).cross(t); n.normalize(); s.crossVectors(t, n); if (i) l += P[i].distanceTo(P[i - 1]); const r = THICK;
      for (let j = 0; j <= R; j++) { const g = j / R * TAU, x = Math.cos(g), y = Math.sin(g), v = (i * W + j) * 3, X = n.x * x + s.x * y, Y = n.y * x + s.y * y, Z = n.z * x + s.z * y; p[v] = P[i].x + X * r; p[v + 1] = P[i].y + Y * r; p[v + 2] = P[i].z + Z * r; nr[v] = X; nr[v + 1] = Y; nr[v + 2] = Z; uv[(i * W + j) * 2 + 1] = l / 0.17; } }
    // the end is bound with twine, so that it does not fray, and cut square
    const Z = w.copy(P[c - 1]), x0 = c - 1; [[-0.001, 1.13, 1], [0.024, 1.13, 1], [0.0245, 0.98, 0], [0.034, 0.86, 0], [0.034, 0, 0]].forEach(([d, m, k], q) => { const i = c + q, u = k ? dark : col; for (let j = 0; j < W; j++) { const o = (x0 * W + j) * 3, v = (i * W + j) * 3; for (const [e, f, g] of [[0, Z.x, t.x], [1, Z.y, t.y], [2, Z.z, t.z]]) { p[v + e] = f + g * d + nr[o + e] * THICK * m; nr[v + e] = m ? nr[o + e] : g; } uv[(i * W + j) * 2 + 1] = (l + d) / 0.17; cl[v] = u.r; cl[v + 1] = u.g; cl[v + 2] = u.b; } }); this.last = c; c += 5;
    const g = this.m.geometry; g.attributes.color.needsUpdate = true; g.setDrawRange(0, Math.max(0, (c - 1) * R * 6)); g.attributes.position.needsUpdate = g.attributes.normal.needsUpdate = g.attributes.uv.needsUpdate = true;
  }
}
