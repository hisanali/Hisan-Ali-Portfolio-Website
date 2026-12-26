// The body as something solid: how far skin and clothes stand out from the bones, all the way round, measured from each person's own figure,
// so that no arm, sleeve or hand goes where the belly, the hips, the thighs or the knees already are.
import * as THREE from '../vendor/three.module.js';

const V = THREE.Vector3, Q = THREE.Quaternion, PI = Math.PI, clamp = THREE.MathUtils.clamp, NA = 24, UP = new V(0, 1, 0);
const a = new V(), b = new V(), c = new V(), d = new V(), g = new V(), u = new V(), v = new V(), q = new Q(), q1 = new Q();
const SLEEVE = 6, TRUNK = ['Pelvis', 'Spine', 'Spine1', 'Spine2', 'Neck'], LEGS = [['LThigh', 'LCalf'], ['LCalf', 'LFoot'], ['RThigh', 'RCalf'], ['RCalf', 'RFoot']], made = new Map(), ids = new WeakMap(); let next = 1;
const id = g => { let i = ids.get(g); if (!i) ids.set(g, i = next++); return i; };

/** One length of the body: `n` rings from y0 up by `dy`, each with its middle and its reach at NA angles, in the pose it was made in. */
class Rings {
  constructor(n, y0, dy) { this.n = n; this.y0 = y0; this.dy = dy; this.R = new Float32Array(n * NA); this.C = new Float32Array(n * 2); }
  fill(P) { // P: [x, y, z] of the surface, flat
    const { n, y0, dy, R, C } = this, lo = Array.from({ length: n }, () => [1e9, -1e9, 1e9, -1e9]), ring = y => clamp(Math.round((y - y0) / dy), 0, n - 1);
    for (let i = 0; i < P.length; i += 3) { const l = lo[ring(P[i + 1])]; l[0] = Math.min(l[0], P[i]); l[1] = Math.max(l[1], P[i]); l[2] = Math.min(l[2], P[i + 2]); l[3] = Math.max(l[3], P[i + 2]); }
    for (let i = 0; i < n; i++) { let l = lo[i]; if (l[0] > l[1]) l = lo.slice(i).find(x => x[0] <= x[1]) || lo.slice(0, i).reverse().find(x => x[0] <= x[1]) || [0, 0, 0, 0]; C[i * 2] = (l[0] + l[1]) / 2; C[i * 2 + 1] = (l[2] + l[3]) / 2; }
    for (let i = 0; i < P.length; i += 3) { const f = (P[i + 1] - y0) / dy; for (const r of [Math.floor(f), Math.ceil(f)]) { if (r < 0 || r >= n) continue; const x = P[i] - C[r * 2], z = P[i + 2] - C[r * 2 + 1], k = r * NA + (Math.round(Math.atan2(x, z) / (2 * PI) * NA) + NA) % NA; R[k] = Math.max(R[k], Math.hypot(x, z)); } }
    for (let r = 0; r < n; r++) { const o = r * NA, s = R.slice(o, o + NA); if (!s.some(x => x)) { this.C[r * 2] = NaN; continue; } for (let k = 0; k < NA; k++) if (!s[k]) { let i = 1, j = 1; while (!s[(k - i + NA) % NA]) i++; while (!s[(k + j) % NA]) j++; R[o + k] = (s[(k - i + NA) % NA] * j + s[(k + j) % NA] * i) / (i + j); } }
    for (let r = 0; r < n; r++) if (this.C[r * 2] !== this.C[r * 2]) { this.C[r * 2] = 0; for (let k = 0; k < NA; k++) R[r * NA + k] = 0; }
    return this;
  }
  /** How deep a point lies under the surface (negative: outside), and out which way (into `out`, same pose). */
  at(x, y, z, out) {
    const f = (y - this.y0) / this.dy; if (f < -0.5 || f > this.n - 0.5) return -1; const i = clamp(Math.floor(f), 0, this.n - 1), j = Math.min(i + 1, this.n - 1), t = clamp(f - i, 0, 1), C = this.C, R = this.R, cx = C[i * 2] + (C[j * 2] - C[i * 2]) * t, cz = C[i * 2 + 1] + (C[j * 2 + 1] - C[i * 2 + 1]) * t, dx = x - cx, dz = z - cz, r = Math.sqrt(dx * dx + dz * dz); if (r > 0.34) return -1;
    const w = (Math.atan2(dx, dz) / (2 * PI) * NA + NA) % NA, k = Math.floor(w) % NA, l = (k + 1) % NA, s = w - Math.floor(w), r0 = R[i * NA + k] * (1 - s) + R[i * NA + l] * s, r1 = R[j * NA + k] * (1 - s) + R[j * NA + l] * s; if (out) { if (r < 1e-4) out.set(0, 0, 1); else out.set(dx / r, 0, dz / r); } return r0 + (r1 - r0) * t - r;
  }
}

/** The figure someone has with these clothes on: worked out once and shared by all who wear the same. */
function figure(p) {
  const ms = [...p.near, ...p.both], key = ms.map(m => id(m.geometry)).join(); let F = made.get(key); if (F) return F; const rig = p.rig, names = rig.names, trunk = [], legs = LEGS.map(() => []), thick = Array.from({ length: SLEEVE }, () => []), fore = ['L', 'R'].map(k => names.map(n => n.startsWith(k + 'Fore'))), of = names.map(n => TRUNK.includes(n) ? 0 : LEGS.findIndex(l => l[0] === n) + 1 || -1);
  const low = rig.restW.map(m => new V().setFromMatrixPosition(m)), top = low[rig.at.Neck].y - 0.02, at = LEGS.map(l => { const o = low[rig.at[l[0]]], e = low[rig.at[l[1]]], dir = e.clone().sub(o), len = dir.length(); return { o, len, q: new Q().setFromUnitVectors(dir.divideScalar(len), UP) }; });
  const arm = ['L', 'R'].map(k => { const o = low[rig.at[k + 'Forearm']], dir = low[rig.at[k + 'Hand']].clone().sub(o), len = dir.length(); return { o, len, dir: dir.divideScalar(len) }; });
  for (const m of ms) { const G = m.geometry, P = G.attributes.position, J = G.attributes.skinIndex, W = G.attributes.skinWeight; if (!J) continue; for (let i = 0; i < P.count; i++) { let n = 0, w = 0; for (let k = 0; k < 4; k++) { const x = W.getComponent(i, k); if (x > w) { w = x; n = J.getComponent(i, k); } } const s = of[n]; if (s === undefined) continue; if (s < 0) { const k = fore[0][n] ? 0 : fore[1][n] ? 1 : -1; if (k < 0) continue; const L = arm[k]; a.fromBufferAttribute(P, i).applyMatrix4(m.bindMatrix).sub(L.o); const t = a.dot(L.dir); a.addScaledVector(L.dir, -t); thick[clamp(Math.round(t / L.len * (SLEEVE - 1)), 0, SLEEVE - 1)].push(a.length()); continue; } a.fromBufferAttribute(P, i).applyMatrix4(m.bindMatrix); if (!s) { if (a.y < top) trunk.push(a.x, a.y, a.z); } else { const L = at[s - 1]; g.copy(a); a.sub(L.o).applyQuaternion(L.q); if (s % 2 && a.y < 0.10) trunk.push(g.x, g.y, g.z); /* the hem of a vest hangs from the thighs */ if (s % 2 && a.y < 0.03) continue; legs[s - 1].push(a.x, a.y, a.z); } } }
  const y0 = low[rig.at.Pelvis].y - 0.12; F = { sleeve: thick.map(l => l.length ? clamp(l.sort((x, y) => x - y)[l.length * 0.85 | 0], 0.028, 0.072) : 0.035), trunk: new Rings(Math.ceil((top - y0) / 0.03) + 1, y0, 0.03).fill(trunk), legs: legs.map((l, i) => Object.assign(new Rings(Math.ceil(at[i].len / 0.04) + 1, 0, 0.04).fill(l), at[i])) }; made.set(key, F); return F;
}

/** The solid body of one person, in the pose they are in at the moment. */
export class Solid {
  constructor(p) {
    this.p = p; this.F = figure(p); this.sleeve = this.F.sleeve; const R = p.rig; this.t = TRUNK.map(n => R.at[n]); this.B = this.t.map(i => ({ i, q0: new Q().setFromRotationMatrix(R.restW[i]), p0: new V().setFromMatrixPosition(R.restW[i]), T: new Float32Array(12), I: new Float32Array(12) })); this.L = LEGS.map((l, k) => { const i = R.at[l[0]]; return { i, r: new Q().setFromRotationMatrix(R.restW[i]).premultiply(this.F.legs[k].q), q: new Q(), iq: new Q(), o: new V(), F: this.F.legs[k] }; }); this.way = new V(); this.w = new V(); this.block = { t: -1 }; this.mem = { L: { t: -9, g: 0, q: new Q() }, R: { t: -9, g: 0, q: new Q() } };
  }
  /** Take the pose from the joints as they stand in `p.W`. */
  pose() {
    const W = this.p.W; for (const B of this.B) { const w = W[B.i]; q.copy(w.q).multiply(q1.copy(B.q0).invert()); /* from the pose it was made in to this one */ B.q = (B.q || new Q()).copy(q); B.iq = (B.iq || new Q()).copy(q).invert(); B.p = w.p; }
    for (const L of this.L) { const w = W[L.i]; L.o.copy(w.p); L.q.copy(w.q).multiply(q1.copy(L.r).invert()); L.iq.copy(L.q).invert(); } const lo = this.B[0].p, hi = this.B[4].p; this.lo = Math.min(lo.y, hi.y) - 0.12; this.hi = Math.max(lo.y, hi.y); return this;
  }
  /** Depth of a point below the clothes (own space); the way out is left in `way`. Legs too, unless told otherwise. */
  deep(x, y, z, way = true) {
    let best = -1; const B = this.B; if (y > this.lo && y < this.hi + 0.02) {
      let s = 0, t = 0, low = 1e9; for (let i = 0; i < 4; i++) { const p = B[i].p, e = B[i + 1].p, ex = e.x - p.x, ey = e.y - p.y, ez = e.z - p.z, k = ((x - p.x) * ex + (y - p.y) * ey + (z - p.z) * ez) / (ex * ex + ey * ey + ez * ez), h = i === 0 ? Math.min(1, k) : k < 0 ? 0 : k > 1 ? 1 : k, dx = p.x + ex * h - x, dy = p.y + ey * h - y, dz = p.z + ez * h - z, D = dx * dx + dy * dy + dz * dz; if (D < low) { low = D; s = i; t = h; } }
      if (low < 0.13) { const o = t < 0.5 ? Math.max(0, s - 1) : Math.min(3, s + 1), k = o === s ? 0 : Math.abs(t - 0.5), M = B[s], N = B[o]; v.set(x - M.p.x, y - M.p.y, z - M.p.z).applyQuaternion(M.iq).add(M.p0); if (k > 0.01) { u.set(x - N.p.x, y - N.p.y, z - N.p.z).applyQuaternion(N.iq).add(N.p0); v.lerp(u, k); } best = this.F.trunk.at(v.x, v.y, v.z, way ? this.w : null); if (way && best > -1) this.way.copy(this.w).applyQuaternion(M.q); }
    }
    for (const L of this.L) { const dx = x - L.o.x, dy = y - L.o.y, dz = z - L.o.z; if (dx * dx + dy * dy + dz * dz > 0.36) continue; v.set(dx, dy, dz).applyQuaternion(L.iq); const e = L.F.at(v.x, v.y, v.z, way ? this.w : null); if (e > best) { best = e; if (way) this.way.copy(this.w).applyQuaternion(L.q); } }
    if (way && this.block.t === this.p.t) { /* a post they work at is no softer than they are */ const K = this.block, h = K.y - y; if (h > 0) { const dx = x - K.x, dz = z - K.z, D = Math.hypot(dx, dz) || 1e-6, R = h < 0.13 ? K.r : h < 0.21 ? K.r + (K.neck - K.r) * (h - 0.13) / 0.08 : K.neck, e = Math.min(R - D, h); if (e > best) { best = e; if (h < R - D) this.way.set(0, 1, 0); else this.way.set(dx / D, 0, dz / D); } } }
    return best;
  }
}

// Where an arm is thick: along the upper arm (2), the forearm (0) and the hand (1), and by how much
const ARM = [[2, 0.5, 0.004], [2, 0.68, 0.014], [2, 0.85, 0.026], [0, 0, 0], [0, 0.2, 1], [0, 0.4, 2], [0, 0.6, 3], [0, 0.85, 4], [1, 0.1, 0.030], [1, 0.6, 0.032], [1, 1, 0.028], [1, 1.7, 0.018]], S0 = new V(), H0 = new V(), P = new V(), X = new V();
const spot = (o, S, E, H, K, s, t) => s > 1 ? o.lerpVectors(S, E, t) : s ? o.lerpVectors(H, K, t) : o.lerpVectors(E, H, t);
/** Move an arm that has got into the body out of it: first the elbow, round the line from shoulder to wrist, which leaves the hand where it works; then, if that is not enough, the whole arm.
 *  What it did a moment ago it goes on from, so that nothing jumps. `work`: how busy the hand is (1: only the hand itself may push it away from what it does).
 *  `give`: how much of the thickness of the sleeve may be pressed in. Returns how far the hand had to move. */
export function clearArm(p, k, work = 0, give = 0.006) {
  const W = p.W, A = p.rig.at, bn = p.bones, par = p.rig.par, iU = A[k + 'UpperArm'], iF = A[k + 'Forearm'], iH = A[k + 'Hand'], iK = A[k + 'Finger2'], S = W[iU].p, body = p.body ||= new Solid(p), M = body.mem[k], gone = p.t - M.t, dt = gone < 0 || gone > 0.25 ? 0 : gone; body.pose(); M.t = p.t;
  if (dt) { const e = Math.exp(-5 * dt); M.g *= e; M.q.slerp(NONE, 1 - e); } else { M.g = 0; M.q.identity(); }
  const pk = p.pocket && p.pocket.k === k && p.t < p.pocket.t; /* a hand in its own pocket is behind the cloth */
  const worst = from => { let m = 0; for (let i = from; i < ARM.length; i++) { const [s, t, w] = ARM[i]; if (pk && (s === 1 || (!s && t > 0.55))) continue; const r = s ? w : body.sleeve[w]; spot(P, S, W[iF].p, W[iH].p, W[iK].p, s, t); const e = body.deep(P.x, P.y, P.z) + r - give; if (e > m) { m = e; X.copy(P); d.copy(body.way); } } return m; };
  const spin = keep => { g0.copy(W[iU].q).premultiply(q); f0.copy(W[iF].q).premultiply(q); h0.copy(W[iH].q); if (!keep) h0.premultiply(q); for (const i of [iF, iH]) W[i].p.sub(S).applyQuaternion(q).add(S); W[iU].q.copy(g0); W[iF].q.copy(f0); W[iH].q.copy(h0); W[iK].p.copy(bn[iK].position).applyQuaternion(h0).add(W[iH].p); };
  const swing = w => { c.subVectors(W[iH].p, S).normalize(); q.setFromAxisAngle(c, w); spin(true); }; H0.copy(W[iH].p); const was = Math.abs(M.g) > 1e-3 || M.q.w < 0.999999; if (was) { swing(M.g); q.copy(M.q); spin(false); }
  let m = worst(0); if (m < 0.002 && !was) return 0; let left = dt ? 6 * dt : 9; for (let n = 0; n < 5 && m > 0.002 && left > 1e-3; n++) { // the elbow
    c.subVectors(W[iH].p, S).normalize(); b.subVectors(X, S); b.addScaledVector(c, -b.dot(c)); const r = b.length(); if (r < 0.03) break; g.crossVectors(c, b).divideScalar(r); const s = g.dot(d); if (Math.abs(s) < 0.15) break; let w = clamp(m / (r * s) * 0.8, -0.4, 0.4); w = clamp(w, -left, left); if (Math.abs(M.g + w) > 1.1) break; M.g += w; left -= Math.abs(w); swing(w); m = worst(0); }
  const from = work > 0.5 ? 7 : 0; m = worst(from); left = dt ? 3.5 * dt : 9; for (let n = 0; n < 7 && m > 0.002 && left > 1e-3; n++) { b.subVectors(X, S); const r = b.length(); a.crossVectors(b, d); const s = a.length(); if (s < 0.05 * r) break; a.divideScalar(s); const w = Math.min(0.35, left, m / Math.max(0.08, r) * 0.95); left -= w; q.setFromAxisAngle(a, w); M.q.premultiply(q); spin(false); m = worst(from); }
  bn[iU].quaternion.copy(q1.copy(W[par[iU]].q).invert()).multiply(W[iU].q); bn[iF].quaternion.copy(q1.copy(W[iU].q).invert()).multiply(W[iF].q); bn[iH].quaternion.copy(q1.copy(W[iF].q).invert()).multiply(W[iH].q); p.fk(); return H0.distanceTo(W[iH].p);
}
const NONE = new Q(), g0 = new Q(), f0 = new Q(), h0 = new Q();
