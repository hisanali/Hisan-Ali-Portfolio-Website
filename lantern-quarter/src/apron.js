// Apron straps. The bib is one pattern for everybody, but shoulders and shirts are not: each wearer's straps are laid over what that person has on,
// from the corners of the bib over the shoulders, crossing between the shoulder blades and in under the band at the back.
import * as THREE from '../vendor/three.module.js';

const V = THREE.Vector3, PI = Math.PI, HALF = 0.0135, THICK = 0.0032, N = 52, LIFT = 0.0055, DONE = new Map();
const ease = t => t * t * (3 - 2 * t), clamp = (x, a, b) => Math.min(b, Math.max(a, x));

/** Pieces of the pattern, by which vertices hang together. */
function pieces(g) {
  const n = g.attributes.position.count, up = Int32Array.from({ length: n }, (_, i) => i), I = g.index.array, root = i => { while (up[i] !== i) i = up[i] = up[up[i]]; return i; };
  for (let i = 0; i < I.length; i += 3) { up[root(I[i])] = root(I[i + 1]); up[root(I[i + 1])] = root(I[i + 2]); }
  const m = new Map(); for (let i = 0; i < n; i++) { const r = root(i); if (!m.has(r)) m.set(r, []); m.get(r).push(i); } return [...m.values()];
}

/** Vertices of every piece that is not a garment: what grows from the head, and what is tied to nothing firmly (the tips of long hair). */
function locks(g, A) {
  const J = g.attributes.skinIndex, W = g.attributes.skinWeight, n = J.count, up = Int32Array.from({ length: n }, (_, i) => i), root = i => { while (up[i] !== i) i = up[i] = up[up[i]]; return i; }, I = g.index.array, got = new Uint8Array(n);
  for (let i = 0; i < I.length; i += 3) { up[root(I[i])] = root(I[i + 1]); up[root(I[i + 1])] = root(I[i + 2]); }
  for (let i = 0; i < n; i++) for (let k = 0; k < 4; k++) { const j = J.getComponent(i, k), w = W.getComponent(i, k), r = root(i); if (j === A.Head && w > 0.8) got[r] |= 1; if ((w > 0.3 && (j === A.Pelvis || j === A.LUpperArm || j === A.LForearm || j === A.RUpperArm)) || (w > 0.95 && (j === A.Spine2 || j === A.Spine1 || j === A.Spine))) got[r] |= 2; }
  return Uint8Array.from({ length: n }, (_, i) => +(got[root(i)] !== 2));
}

export function strapped(who, body, geo, rig) {
  if (DONE.has(who)) return DONE.get(who);
  const P = geo.attributes.position, A = rig.at, box = l => { const b = new THREE.Box3(), v = new V(); for (const i of l) b.expandByPoint(v.fromBufferAttribute(P, i)); return b; }, parts = pieces(geo).map(l => ({ l, b: box(l) })), stubs = parts.filter(p => p.l.length < 40 && p.b.min.y > 1.25), band = parts.find(p => p.b.max.y - p.b.min.y < 0.08 && p.l.length > 40), sheets = parts.filter(p => !stubs.includes(p) && p !== band);
  const top = Math.max(...sheets.map(p => p.b.max.y)), belt = (band.b.min.y + band.b.max.y) / 2, wide = Math.max(...sheets.flatMap(p => p.l.filter(i => P.getY(i) > top - 0.012).map(i => Math.abs(P.getX(i))))), man = top < 1.345;
  // what the straps lie on: the clothes, and the bib itself
  const tri = [], on = (g, keep) => { const p = g.attributes.position, j = g.attributes.skinIndex, w = g.attributes.skinWeight, I = g.index.array; for (let i = 0; i < I.length; i += 3) { const t = [I[i], I[i + 1], I[i + 2]]; if (!keep(t, p, j, w)) continue; const [a, b, c] = t.map(k => new V().fromBufferAttribute(p, k)); if (Math.max(a.y, b.y, c.y) < belt - 0.05 || Math.min(Math.abs(a.x), Math.abs(b.x), Math.abs(c.x)) > 0.2) continue; tri.push({ a, e: b.sub(a), f: c.sub(a), t, j, w }); } };
  const hair = locks(body, A); on(body, (t, p, j, w) => !hair[t[0]] && t.every(i => { for (let k = 0; k < 4; k++) if (j.getComponent(i, k) === A.Head && w.getComponent(i, k) > 0.25) return false; return true; })); // hair falls over the straps, they do not lie on it
  const cloth = new Set(sheets.flatMap(p => p.l)); on(geo, t => cloth.has(t[0]));
  const h = new V(), s = new V(), q = new V(), probe = (o, d, lim = 0.4) => { let far = -1, best = null; for (const T of tri) { h.crossVectors(d, T.f); const k = T.e.dot(h); if (Math.abs(k) < 1e-10) continue; s.subVectors(o, T.a); const u = s.dot(h) / k; if (u < -1e-4 || u > 1.0001) continue; q.crossVectors(s, T.e); const v = d.dot(q) / k; if (v < -1e-4 || u + v > 1.0001) continue; const r = T.f.dot(q) / k; if (r > far && r < lim) { far = r; best = [T, 1 - u - v, u, v]; } } return best && { r: far, best }; };
  const bind = ([T, ...b]) => { const m = new Map(); T.t.forEach((i, k) => { for (let c = 0; c < 4; c++) { const w = T.w.getComponent(i, c) * b[k]; if (w > 0) { const n = T.j.getComponent(i, c); m.set(n, (m.get(n) || 0) + w); } } }); return m; };
  const at = n => new V().setFromMatrixPosition(rig.restW[A[n]]), ys = at('LUpperArm').y - 0.045, z0 = at('LUpperArm').z, x0 = Math.min(wide - HALF - 0.006, man ? 0.092 : 0.070), xs = man ? 0.098 : 0.082, xb = man ? 0.085 : 0.066, y0 = top - 0.040;
  // the band goes round what is worn, not through it
  const bandAt = new Map(); for (const i of band.l) { const x = P.getX(i), y = P.getY(i), z = P.getZ(i), dir = new V(x, 0, z - z0 * 0.4), r = dir.length(); dir.divideScalar(r); const g = probe(new V(0, y, z0 * 0.4), dir), out = g ? Math.max(r, g.r + 0.010 + LIFT) : r; bandAt.set(i, [out * dir.x, y, z0 * 0.4 + out * dir.z]); }
  const o2 = new V(), v2 = new V(), l1 = Math.max(0.02, ys - y0), l2 = PI * 0.10, l3 = ys - belt, L = l1 + l2 + l3, pos = [], nor = [], si = [], sw = [], idx = [];
  for (const sg of [1, -1]) {
    const C = [], S = [], D = [], W = [], G = [], O = [];
    for (let i = 0; i <= N; i++) { const l = i / N * L, o = new V(0, 0, z0), d = new V(); if (l < l1) { o.y = y0 + l; d.set(0, 0, 1); } else if (l < l1 + l2) { const a = (l - l1) / l2 * PI; o.y = ys; d.set(0, Math.sin(a), Math.cos(a)); } else { o.y = ys - (l - l1 - l2); d.set(0, 0, -1); }
      const u = clamp(l / (l1 + l2 * 0.5), 0, 1), v = clamp((l - l1 - l2 * 0.62) / (l3 + l2 * 0.38), 0, 1), x = sg * (x0 + (xs - x0) * ease(u) - (xs + xb) * v ** 1.12), hit = e => { o.x = x + e * HALF; const g = probe(o, d); return g && { o: o.clone(), p: o.clone().addScaledVector(d, g.r + LIFT), w: bind(g.best) }; }, m = hit(0), a = hit(-1), b = hit(1); if (!m) { if (i) { C.push(C[i - 1].clone()); G.push(G[i - 1]); O.push(O[i - 1]); S.push(S[i - 1].clone()); D.push(d); W.push(W[i - 1]); } continue; }
      if (a && b) { const lift = (a.p.clone().add(b.p).multiplyScalar(0.5).sub(m.p)).dot(d); if (lift > 0) m.p.addScaledVector(d, lift); } C.push(m.p.clone()); G.push(m.p); O.push(o.clone()); S.push(a && b ? b.p.sub(a.p).normalize() : new V(1, 0, 0)); D.push(d); W.push([(a || m).w, m.w, (b || m).w]); }
    // drawn tight: it runs straight across a hollow, and never sinks into the cloth
    const n = C.length, t = new V(); for (let k = 0; k < 60; k++) for (let i = 1; i < n - 1; i++) { t.copy(C[i - 1]).add(C[i + 1]).multiplyScalar(0.5); C[i].lerp(t, 0.6); const dip = t.subVectors(C[i], G[i]).dot(D[i]); if (dip < 0) C[i].addScaledVector(D[i], -dip); }
    for (let k = 0; k < 10; k++) for (let i = 1; i < n - 1; i++) S[i].multiplyScalar(2).add(S[i - 1]).add(S[i + 1]).normalize();
    // and its edges clear the cloth as well as its middle
    const face = i => { const run = new V().subVectors(C[Math.min(n - 1, i + 1)], C[Math.max(0, i - 1)]).normalize(), side = S[i].clone().addScaledVector(run, -S[i].dot(run)).normalize(), out = new V().crossVectors(side, run); if (out.dot(D[i]) < 0) out.negate(); return [side, out]; };
    for (let k = 0; k < 4; k++) { const F = C.map((c, i) => face(i)), up = C.map((c, i) => { let need = 0; const [side, out] = F[i]; for (const f of i < n - 1 ? [0, 0.5] : [0]) for (const e of [-1, -0.5, 0, 0.5, 1]) { v2.copy(c); if (f) v2.lerp(C[i + 1], f); v2.addScaledVector(side, e * HALF); o2.copy(v2).addScaledVector(out, -0.04); const g = probe(o2, out, 0.075); if (g) need = Math.max(need, g.r - 0.04 + LIFT); } return need; }), hi = up.map((u, i) => Math.max(u, up[i - 1] ?? 0, up[i + 1] ?? 0)); C.forEach((c, i) => c.addScaledVector(F[i][1], (hi[Math.max(0, i - 1)] + 2 * hi[i] + hi[Math.min(n - 1, i + 1)]) / 4)); }
    const base = P.count + pos.length / 3, out = new V(), side = new V(), run = new V(), v = new V(), w5 = [[-1, 0, -0.9, 0.4], [-0.9, 1, -0.35, 0.94], [0, 1.15, 0, 1], [0.9, 1, 0.35, 0.94], [1, 0, 0.9, 0.4]];
    for (let i = 0; i < n; i++) { run.subVectors(C[Math.min(n - 1, i + 1)], C[Math.max(0, i - 1)]).normalize(); side.copy(S[i]).addScaledVector(run, -S[i].dot(run)).normalize(); out.crossVectors(side, run); if (out.dot(D[i]) < 0) out.negate(); const own = W[i].map(w => { const l = [...w].sort((a, b) => b[1] - a[1]).slice(0, 4), t = l.reduce((a, b) => a + b[1], 0) || 1; return l.map(([b, x]) => [b, x / t]); });
      for (const [a, b, c, d] of w5) { v.copy(C[i]).addScaledVector(side, a * HALF).addScaledVector(out, b * THICK - (b ? 0 : 0.003)); pos.push(v.x, v.y, v.z); v.copy(side).multiplyScalar(c).addScaledVector(out, d).normalize(); nor.push(v.x, v.y, v.z); const w = own[a < 0 ? 0 : a > 0 ? 2 : 1]; for (let k = 0; k < 4; k++) { si.push(w[k]?.[0] ?? 0); sw.push(w[k]?.[1] ?? 0); } } }
    const flip = new V().crossVectors(new V(...pos.slice(-15, -12)).sub(new V(...pos.slice(-30, -27))), new V(...pos.slice(-12, -9)).sub(new V(...pos.slice(-15, -12)))).dot(new V(...nor.slice(-9, -6))) > 0;
    for (let i = 0; i < n - 1; i++) for (let k = 0; k < 4; k++) { const a = base + i * 5 + k, b = a + 5; idx.push(...(flip ? [a, b, a + 1, a + 1, b, b + 1] : [a, a + 1, b, a + 1, b + 1, b])); }
  }
  const o = new THREE.BufferGeometry(), more = pos.length / 3, gone = new Set(stubs.flatMap(p => p.l)), old = stubs[0].l[0], add = { position: pos, normal: nor, skinIndex: si, skinWeight: sw };
  for (const k in geo.attributes) { const a = geo.attributes[k], z = a.itemSize, r = new (k === 'position' || k === 'normal' || k === 'skinWeight' ? Float32Array : a.array.constructor)((P.count + more) * z); for (let i = 0; i < P.count; i++) for (let c = 0; c < z; c++) r[i * z + c] = k === 'position' || k === 'normal' || k === 'skinWeight' ? a.getComponent(i, c) : a.array[i * z + c]; if (k === 'position') for (const [i, q] of bandAt) r.set(q, i * 3); if (add[k]) r.set(add[k], P.count * z); else for (let i = 0; i < more; i++) for (let c = 0; c < z; c++) r[(P.count + i) * z + c] = a.array[old * z + c]; o.setAttribute(k, new THREE.BufferAttribute(r, z, add[k] ? false : a.normalized)); }
  const I = geo.index.array, keep = []; for (let i = 0; i < I.length; i += 3) if (!gone.has(I[i])) keep.push(I[i], I[i + 1], I[i + 2]); o.setIndex([...keep, ...idx]); DONE.set(who, o); return o;
}
