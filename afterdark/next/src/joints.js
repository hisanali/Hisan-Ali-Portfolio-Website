// Shoulders, elbows, wrists, hips and knees that keep their shape. Extra bones sit halfway inside every fold and along every twist; an arm is solved from the collarbone out, and the elbow bends only the way an elbow can.
import { qmul, qrot, qconj, qaxis, qnlerp, qlog, qexp, clamp, smooth } from './math.js';

const I = [0, 0, 0, 1], X = [1, 0, 0], Y = [0, 1, 0], Z = [0, 0, 1], add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k], sub = (a, b) => add(a, b, -1), dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], len = a => Math.hypot(a[0], a[1], a[2]), norm = a => { const l = len(a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
const mix = (a, b, t) => { const o = [0, 0, 0, 1]; qnlerp(o, 0, a, 0, b, 0, t); return o; }, half = q => mix(I, q, .5), about = q => { const l = Math.hypot(q[0], q[3]); return l < 1e-6 ? I : [q[0] / l, 0, 0, q[3] / l]; }; // the part of a turn that is about the bone's own length
/** a turn whose x runs along f and whose y leans towards n */
export const basis = (f, n) => { const x = norm(f), y = norm(add(n, x, -dot(n, x))), z = [x[1] * y[2] - x[2] * y[1], x[2] * y[0] - x[0] * y[2], x[0] * y[1] - x[1] * y[0]], m = [x[0], y[0], z[0], x[1], y[1], z[1], x[2], y[2], z[2]], t = m[0] + m[4] + m[8]; if (t > 0) { const s = Math.sqrt(t + 1) * 2; return [(m[7] - m[5]) / s, (m[2] - m[6]) / s, (m[3] - m[1]) / s, s / 4]; } if (m[0] > m[4] && m[0] > m[8]) { const s = Math.sqrt(1 + m[0] - m[4] - m[8]) * 2; return [s / 4, (m[1] + m[3]) / s, (m[2] + m[6]) / s, (m[7] - m[5]) / s]; } if (m[4] > m[8]) { const s = Math.sqrt(1 + m[4] - m[0] - m[8]) * 2; return [(m[1] + m[3]) / s, s / 4, (m[5] + m[7]) / s, (m[2] - m[6]) / s]; } const s = Math.sqrt(1 + m[8] - m[0] - m[4]) * 2; return [(m[2] + m[6]) / s, (m[5] + m[7]) / s, s / 4, (m[3] - m[1]) / s]; };

const ARM = ['Shoulder', 'Arm0', 'Arm1', 'Elbow', 'Fore1', 'Fore2', 'Wrist'], LEG = ['Hip', 'Knee'];
/** the in-between bones for a skeleton: names, whose child each is, where it hangs, and which bone it rests like. pos, rot: a bone's place and turn in its parent */
export function extras(bones, par, pos, rot) {
  const at = n => bones.indexOf(n), names = [], up = [], off = [], like = [], sets = [], n0 = bones.length;
  for (const s of 'LR') { const U = at(s + 'UpperArm'), F = at(s + 'Forearm'), H = at(s + 'Hand'), C = par[U]; ARM.forEach((n, i) => { names.push(s + n); up.push([C, C, C, U, F, F, F][i]); off.push([pos[U], pos[U], pos[U], pos[F], [0, 0, 0], [0, 0, 0], pos[H]][i]); like.push([U, U, U, F, F, F, H][i]); }); sets.push({ U, F, H, rU: rot[U], iU: qconj(rot[U]), rF: rot[F], iF: qconj(rot[F]), rH: rot[H], iH: qconj(rot[H]) }); }
  for (const s of 'LR') { const T = at(s + 'Thigh'), K = at(s + 'Calf'); LEG.forEach((n, i) => { names.push(s + n); up.push([par[T], T][i]); off.push(pos[[T, K][i]]); like.push([T, K][i]); }); sets.push({ T, K, rT: rot[T], iT: qconj(rot[T]), rK: rot[K], iK: qconj(rot[K]) }); }
  /** q(i): a real bone's turn in its parent; put(i, turn): the same for an extra one, counted after the real ones */
  const set = (q, put) => { let k = n0; for (const s of sets) if (s.U) {
    const d = qmul(s.iU, q(s.U)), T = about(d), sw = qmul(d, qconj(T)), a = qmul(s.rU, sw); put(k++, qmul(s.rU, half(sw))); put(k++, a); put(k++, qmul(a, half(T))); put(k++, qmul(s.rF, half(qmul(s.iF, q(s.F))))); const h = q(s.H), t = about(qmul(h, s.iH)); put(k++, half(t)); put(k++, t); put(k++, mix(qmul(t, s.rH), h, .5));
  } else { put(k++, qmul(s.rT, half(qmul(s.iT, q(s.T))))); put(k++, qmul(s.rK, half(qmul(s.iK, q(s.K))))); } };
  return { names, par: up, pos: off, like, set, n0 };
}
/** the skin over a shoulder answers to chest and arm by degrees, not along a line: weights spread to their neighbours near the joint. ix: the triangles */
export function soften(pos, si, sw, ix, spots, radius = .22, rounds = 10) {
  const n = pos.length / 3, id = new Int32Array(n), key = new Map(), g = []; for (let i = 0; i < n; i++) { let d = 1; for (const c of spots) d = Math.min(d, Math.hypot(pos[i * 3] - c[0], pos[i * 3 + 1] - c[1], pos[i * 3 + 2] - c[2]) / radius); if (d >= 1.3) { id[i] = -1; continue; } const k = `${Math.round(pos[i * 3] * 2e4)},${Math.round(pos[i * 3 + 1] * 2e4)},${Math.round(pos[i * 3 + 2] * 2e4)}`; let j = key.get(k); if (j === undefined) { j = g.length; key.set(k, j); const w = {}; for (let c = 0; c < 4; c++) if (sw[i * 4 + c]) w[si[i * 4 + c]] = (w[si[i * 4 + c]] || 0) + sw[i * 4 + c]; g.push({ w, by: new Set(), k: smooth(clamp((1 - d) * 2.2, 0, 1)) }); } id[i] = j; }
  for (let i = 0; i < ix.length; i += 3) for (let c = 0; c < 3; c++) { const a = id[ix[i + c]], b = id[ix[i + (c + 1) % 3]]; if (a >= 0 && b >= 0 && a !== b) { g[a].by.add(b); g[b].by.add(a); } }
  for (let r = 0; r < rounds; r++) { const next = g.map(v => { if (!v.k || !v.by.size) return v.w; const o = {}, m = .6 * v.k; for (const b in v.w) o[b] = v.w[b] * (1 - m); for (const j of v.by) for (const b in g[j].w) o[b] = (o[b] || 0) + g[j].w[b] * m / v.by.size; return o; }); g.forEach((v, i) => { v.w = next[i]; }); }
  for (let i = 0; i < n; i++) if (id[i] >= 0 && g[id[i]].k) { const t = Object.entries(g[id[i]].w).sort((a, b) => b[1] - a[1]).slice(0, 4), sum = t.reduce((a, b) => a + b[1], 0); let left = 255; for (let c = 3; c >= 0; c--) { const v = !t[c] ? 0 : c ? Math.round(t[c][1] / sum * 255) : left; left -= v; si[i * 4 + c] = t[c] ? +t[c][0] : 0; sw[i * 4 + c] = v; } }
}
/** a loose sleeve was made sagging to one side; whichever way the arm turns later, it should not carry that sag up in the air. Draws the cloth back round the bone, from the middle of the upper arm to above the wrist. */
export function centre(pos, si, sw, bones, W) {
  const n = pos.length / 3; for (const s of 'LR') { const at = k => bones.indexOf(s + k), own = [at('UpperArm'), at('Forearm'), at('Hand')], b = own.map(i => W[i][1]), l1 = len(sub(b[1], b[0])), l2 = len(sub(b[2], b[1])), N = 24, B = Array.from({ length: N + 1 }, () => [9, -9, 9, -9]), pts = [];
    for (let i = 0; i < n; i++) { let a = 0; for (let c = 0; c < 4; c++) if (own.includes(si[i * 4 + c])) a += sw[i * 4 + c]; if (a < 150) continue; const v = [pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2]], L = own.slice(0, 2).map((o, k) => qrot(qconj(W[o][0]), sub(v, b[k]))), k = L[1][0] > 0 ? 1 : 0, u = k ? 1 + L[1][0] / l2 : Math.min(1, L[0][0] / l1); if (u < .12 || u > 2) continue; pts.push([i, u, k, a]); const y = L[k][1], z = L[k][2], m = u / 2 * N; for (let j = Math.ceil(m - 1.6); j <= m + 1.6; j++) if (B[j]) { const t = B[j]; t[0] = Math.min(t[0], y); t[1] = Math.max(t[1], y); t[2] = Math.min(t[2], z); t[3] = Math.max(t[3], z); } }
    const C = B.map(t => { if (t[1] < t[0]) return [0, 0]; const y = (t[0] + t[1]) / 2, z = (t[2] + t[3]) / 2, l = Math.hypot(y, z), k = l > .012 ? (l - .012) / l : 0; return [y * k, z * k]; }), D = C.map((_, j) => [0, 1].map(k => (C[Math.max(0, j - 1)][k] + C[j][k] * 2 + C[Math.min(N, j + 1)][k]) / 4));
    for (const [i, u, k, a] of pts) { const m = u / 2 * N, j = Math.min(N - 1, Math.floor(m)), f = m - j, w = smooth(clamp((u - .16) / .44, 0, 1)) * smooth(clamp((1.9 - u) / .35, 0, 1)) * smooth(clamp((a - 150) / 90, 0, 1)), d = qrot(W[own[k]][0], [0, -w * (D[j][0] * (1 - f) + D[j + 1][0] * f), -w * (D[j][1] * (1 - f) + D[j + 1][1] * f)]); for (let c = 0; c < 3; c++) pos[i * 3 + c] += d[c]; } }
}
/** hand the skin round each joint over to the bones inside it. pos: points at rest, si/sw: four bones each, W: where each bone rests [quaternion, place] */
export function share(bones, E, pos, si, sw, W) {
  const B = bones, n = pos.length / 3, at = k => B.indexOf(k), kind = B.map(b => /Clavicle|Spine|Neck|Pelvis/.test(b) ? 1 : 0), N = B.length + E.names.length, w = new Float32Array(N), idx = k => B.length + E.names.indexOf(k), sides = ['L', 'R'].map(s => ({ U: at(s + 'UpperArm'), F: at(s + 'Forearm'), H: at(s + 'Hand'), T: at(s + 'Thigh'), K: at(s + 'Calf'), e: ARM.map(a => idx(s + a)), l: LEG.map(a => idx(s + a)) })), along = (b, i) => { const [q, p] = W[b]; return qrot(qconj(q), [pos[i * 3] - p[0], pos[i * 3 + 1] - p[1], pos[i * 3 + 2] - p[2]])[0]; }, L = sides.map(s => [len(sub(W[s.F][1], W[s.U][1])), len(sub(W[s.H][1], W[s.F][1]))]);
  const between = (a, b, h) => { const m = Math.min(w[a], w[b]); w[h] += 2 * m; w[a] -= m; w[b] -= m; };
  for (let i = 0; i < n; i++) {
    w.fill(0); let hit = 0; for (let c = 0; c < 4; c++) { const b = si[i * 4 + c], v = sw[i * 4 + c]; w[b] += v; if (v && (kind[b] === 0)) hit = 1; } if (!hit) continue;
    const body = () => { let t = 0; for (let b = 0; b < B.length; b++) if (kind[b]) t += w[b]; return t; }, take = (m, t) => { for (let b = 0; b < B.length; b++) if (kind[b]) w[b] *= 1 - m / t; };
    for (const [j, s] of sides.entries()) {
      if (w[s.U]) { const t = body(), m = Math.min(t, w[s.U]); if (m > 0) { take(m, t); w[s.U] -= m; w[s.e[0]] += 2 * m; } }
      if (w[s.F]) { between(s.U, s.F, s.e[3]); between(s.F, s.H, s.e[6]); }
      if (w[s.U]) { const u = along(s.U, i) / L[j][0], v = w[s.U], a = clamp((u - .12) / .36, 0, 1), b = clamp((u - .48) / .38, 0, 1); w[s.e[1]] += v * (1 - a); w[s.e[2]] += v * a * (1 - b); w[s.U] = v * a * b; }
      if (w[s.F]) { const u = along(s.F, i) / L[j][1], v = w[s.F], a = clamp((u - .10) / .40, 0, 1), b = clamp((u - .50) / .40, 0, 1); w[s.F] = v * (1 - a); w[s.e[4]] += v * a * (1 - b); w[s.e[5]] += v * a * b; }
    }
    const legs = w[sides[0].T] + w[sides[1].T]; if (legs) { const t0 = body(); for (const s of sides) if (w[s.T]) { const t = t0 * w[s.T] / legs, m = Math.min(t, w[s.T]), now = body(); if (m > 0) { take(m, now); w[s.l[0]] += 2 * m; w[s.T] -= m; } } }
    for (const s of sides) if (w[s.T] && w[s.K]) between(s.T, s.K, s.l[1]);
    const top = []; for (let b = 0; b < N; b++) if (w[b] > .5) top.push(b); top.sort((a, b) => w[b] - w[a]); top.length = Math.min(4, top.length); let sum = 0; for (const b of top) sum += w[b]; let left = 255; for (let c = 3; c >= 0; c--) { const b = top[c], v = b === undefined ? 0 : c ? Math.round(w[b] / sum * 255) : left; left -= v; si[i * 4 + c] = b ?? 0; sw[i * 4 + c] = v; }
  }
}

/** What one arm is made of: side (left 1, right -1), where the shoulder hangs on the collarbone, the two lengths, how the hand rests on the forearm. */
export const armOf = (side, up, fore, hand, rH) => ({ side, up, l1: len(fore), l2: len(hand), rH, iH: qconj(rH) });
const twist = (A, qF, qH) => { const r = qmul(qmul(qconj(qF), qH), A.iH); let a = 2 * Math.atan2(r[0], r[3]); if (a > Math.PI) a -= 2 * Math.PI; if (a < -Math.PI) a += 2 * Math.PI; return [a, 2 * Math.acos(Math.min(1, Math.hypot(r[0], r[3]))), r]; };
/** Bring a hand to a place. qC: the collarbone's turn as it is, pC its root, chest: how far the chest has turned from rest, qH: how the hand should lie, grab: the point that should be in it, off: where in the hand that is, pole: where the elbow likes to be. */
export function arm(A, { qC, pC, chest, qH, grab, off, pole }) {
  const ic = qconj(chest); let S, r, hand = qH; const mx = (A.l1 + A.l2) * .992;
  const fold = (T, a) => { let d = sub(T, S); const l0 = len(d) || 1e-6, u = d.map(v => v / l0), l = Math.min(l0, mx); d = u.map(v => v * l); let p = norm(add(pole, u, -dot(pole, u))); if (a) p = qrot(qaxis(u, a), p); const x = (A.l1 * A.l1 - A.l2 * A.l2 + l * l) / (2 * l), h = Math.sqrt(Math.max(1e-8, A.l1 * A.l1 - x * x)), K = add(add(S, u, x), p, h), E = add(S, d); return { K, E, miss: l0 - l, qU: basis(sub(K, S), p), qF: basis(sub(E, K), p) }; };
  const best = T => { let n = 0, t = 0, c0 = 1e9; const C = []; for (let k = -6; k <= 6; k++) { const a = k * .2, f = fold(T, a), [tw, sw] = twist(A, f.qF, hand), e = qrot(ic, sub(f.K, S))[0] * A.side, c = 3 * Math.max(0, Math.abs(tw) - .95) ** 2 + 3 * Math.max(0, sw - .7) ** 2 + .30 * a * a + 30 * Math.max(0, .02 - e) ** 2; C.push([a, c]); c0 = Math.min(c0, c); } for (const [a, c] of C) { const g = Math.exp((c0 - c) / .035); n += g; t += g * a; } return fold(T, t / n); }; // turn the elbow out or in until the wrist is comfortable
  const reach = () => { const T = sub(grab, qrot(hand, off)); return best(T); };
  S = add(pC, qrot(qC, A.up)); r = reach();
  const d = qrot(ic, norm(sub(r.K, S))), g = qrot(ic, sub(r.E, S)), lift = Math.acos(clamp(-d[1], -1, 1)), far = clamp(len(g) / mx, 0, 1), el = clamp((lift - .5) * .30, 0, .52), fw = clamp(g[2] / mx, -1, 1), ac = clamp(-g[0] * A.side / mx, -1, 1), pr = clamp(.30 * fw * far + .30 * Math.max(0, ac) * Math.max(.3, fw) - (lift > 1.4 ? .10 * (lift - 1.4) : 0), -.22, .38);
  const q = qmul(chest, qmul(qmul(qaxis(Z, A.side * el), qaxis(Y, -A.side * pr)), ic)); qC = qmul(q, qC); S = add(pC, qrot(qC, A.up)); r = reach();
  for (let k = 0; k < 2; k++) { const [tw, sw, rel] = twist(A, r.qF, hand), lim = 1.0; if (sw < lim && Math.abs(tw) < 1.65) break; const t = qaxis(X, clamp(tw, -1.65, 1.65)), rest = qmul(qconj(about(rel)), rel), v = qlog(rest), s = Math.min(1, lim / (sw || 1)); hand = qmul(qmul(r.qF, qmul(t, qexp(v.map(n => n * s)))), A.rH); r = reach(); } // a wrist goes only so far
  return { qC, qU: r.qU, qF: r.qF, qH: hand, S, K: r.K, E: r.E, miss: r.miss };
}
/** from the body's own arm to a solved one: w 0..1 */
export const ease = w => smooth(clamp(w * 2.5, 0, 1));
