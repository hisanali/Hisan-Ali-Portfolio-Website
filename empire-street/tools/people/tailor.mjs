// Turning the clothes' shapes into clean cloth: cut open where they end, with a turned edge of real thickness; and the small sewn-on things.
// Everything is made for the side of +x only and mirrored when it is worn, unless it says `whole`.
import { clamp, mix, step } from './sdf.mjs';
import { pack, skinOver, slope, thin } from './mesh.mjs';

const G = [0, 0, 0], C = [0, 0, 0];
const unit = v => { const l = Math.hypot(v[0], v[1], v[2]) || 1; v[0] /= l; v[1] /= l; v[2] /= l; return v; };
export const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];

/** One piece of cloth over the solid `f`, cut away wherever one of `cuts` is above zero. `hem` is how thick its edge is, `turn` how far that edge is turned in. */
/** A point of the middle seam that was left standing a little to one side would open a slit between the two halves. */
function shut(m) { const P = m.pos; for (const e of rim(m.tri)) for (const [v, u] of [e, [e[1], e[0]]]) { const x = P[v * 3]; if (x === 0 || Math.abs(x) > 5 || P[u * 3] !== 0) continue; if (Math.abs(x) < 0.2 * Math.hypot(P[v * 3 + 1] - P[u * 3 + 1], P[v * 3 + 2] - P[u * 3 + 2])) P[v * 3] = 0; } }
export function cloth({ f, cuts = [], box, h = 5, hem = 3.5, turn = 13, whole = false, loose = 2.2, fine = 2, error = 0.06, normal = 0.35 }) {
  const middle = x => -x, all = whole ? cuts : [middle, ...cuts], solid = (x, y, z) => { let d = f(Math.abs(x), y, z, x); for (const c of all) { const e = c === middle ? -x : c(Math.abs(x), y, z, x); if (e > d) d = e; } return d; }, at = (c, x, y, z) => c === middle ? -x : c(Math.abs(x), y, z, x), own = (x, y, z) => f(Math.abs(x), y, z, x);
  let m = skinOver(solid, whole ? box : [-h * 2.5, ...box.slice(1)], h, loose);
  const P = m.pos, tri = [];
  for (let i = 0; i < m.tri.length; i += 3) {
    const a = m.tri[i] * 3, b = m.tri[i + 1] * 3, c = m.tri[i + 2] * 3, x = (P[a] + P[b] + P[c]) / 3, y = (P[a + 1] + P[b + 1] + P[c + 1]) / 3, z = (P[a + 2] + P[b + 2] + P[c + 2]) / 3, d = own(x, y, z);
    if (all.every(q => at(q, x, y, z) <= d + 1e-3)) tri.push(m.tri[i], m.tri[i + 1], m.tri[i + 2]);
  }
  m = pack({ pos: P, nor: m.nor, tri: new Uint32Array(tri) });
  // The edge itself is drawn exactly where the cloth meets the cut.
  const edges = rim(m.tri), on = new Map(); for (const [a, b] of edges) for (const v of [a, b]) on.set(v, null);
  // Where an edge crosses the middle one point always lies on both, so the two halves meet without a nick.
  const corner = new Map(); if (!whole) for (const c of cuts) for (const s of [1, -1]) { let best = h * 1.6, who = -1; for (const v of on.keys()) { const q = [m.pos[v * 3], m.pos[v * 3 + 1], m.pos[v * 3 + 2]]; if ((q[2] + 10) * s < 0) continue; const d = Math.hypot(q[0], at(c, ...q)); if (d < best) { best = d; who = v; } } if (who >= 0) corner.set(who, c); }
  for (const v of on.keys()) {
    const p = [m.pos[v * 3], m.pos[v * 3 + 1], m.pos[v * 3 + 2]], near = all.map((c, i) => [Math.abs(at(c, ...p)), i]).sort((a, b) => a[0] - b[0]), use = corner.has(v) ? [middle, corner.get(v)] : near.filter(([d], i) => !i || d < h * 0.45).map(([, i]) => all[i]);
    for (let n = 0; n < 7; n++) {
      const d = own(...p); slope(own, ...p, 0.8, G); if (use.includes(middle)) G[0] = 0; let l = G[0] ** 2 + G[1] ** 2 + G[2] ** 2 || 1; const s = clamp(d / l, -h, h); for (let i = 0; i < 3; i++) p[i] -= G[i] * s;
      for (const c of use) { if (c === middle) { p[0] = 0; continue; } const e = at(c, ...p); slope((x, y, z) => at(c, x, y, z), ...p, 0.8, C); if (use.includes(middle)) C[0] = 0; l = C[0] ** 2 + C[1] ** 2 + C[2] ** 2 || 1; const q = clamp(e / l, -h, h); for (let i = 0; i < 3; i++) p[i] -= C[i] * q; }
    }
    m.pos.set(p, v * 3); on.set(v, all.indexOf(use.find(c => c !== middle) ?? middle));
  }
  for (let i = 0; i < m.pos.length; i += 3) { slope(own, m.pos[i], m.pos[i + 1], m.pos[i + 2], fine, G); if (m.pos[i] === 0 && !whole) G[0] = 0; unit(G); m.nor.set(G, i); }
  const lock = new Uint8Array(m.pos.length / 3); for (const v of corner.keys()) lock[v] = 1;
  return { full: m, f, own, at: async (count, edge = true) => { const t = count && count < m.tri.length / 3 ? await thin(m, count, { error, normal, lock }) : m; if (!whole) shut(t); return hem && edge ? edged(t, own, all, at, middle, hem, turn) : t; } };
}
/** Edges that belong to one triangle only. */
export function rim(tri) { const seen = new Map(); for (let i = 0; i < tri.length; i += 3) for (let k = 0; k < 3; k++) { const a = tri[i + k], b = tri[i + (k + 1) % 3], key = a < b ? a * 1e7 + b : b * 1e7 + a; if (seen.has(key)) seen.set(key, null); else seen.set(key, [a, b]); } return [...seen.values()].filter(Boolean); }
function edged(m, own, all, at, middle, hem, turn) {
  const pos = [...m.pos], nor = [...m.nor], tri = [...m.tri], made = new Map(), side = v => all.map((c, i) => [Math.abs(at(c, m.pos[v * 3], m.pos[v * 3 + 1], m.pos[v * 3 + 2])), i]).filter(([, i]) => all[i] !== middle).sort((a, b) => a[0] - b[0])[0];
  const row = v => {
    if (made.has(v)) return made.get(v); const p = [m.pos[v * 3], m.pos[v * 3 + 1], m.pos[v * 3 + 2]], n = [m.nor[v * 3], m.nor[v * 3 + 1], m.nor[v * 3 + 2]], s = side(v), c = all[s[1]];
    slope((x, y, z) => at(c, x, y, z), ...p, 0.8, C); const d = C[0] * n[0] + C[1] * n[1] + C[2] * n[2], g = unit(C.map((q, i) => q - n[i] * d)); if (p[0] === 0) g[0] = 0; const first = pos.length / 3, put = (a, b, q, r) => { pos.push(...p.map((e, i) => e + n[i] * a + g[i] * b)); nor.push(...unit(n.map((e, i) => e * q + g[i] * r))); };
    put(0, 0, 0.5, 0.9); put(-hem, 0, -0.5, 0.9); put(-hem - 1, -turn, -1, 0.1); made.set(v, first); return first;
  };
  for (const [a, b] of rim(m.tri)) { if (m.pos[a * 3] === 0 && m.pos[b * 3] === 0 && all.includes(middle)) continue; const s = side(a), t = side(b); if (!s || !t || s[0] > 3 || t[0] > 3) continue; const p = row(a), q = row(b); for (let i = 0; i < 2; i++) tri.push(q + i, p + i, p + i + 1, q + i, p + i + 1, q + i + 1); }
  return { pos: new Float32Array(pos), nor: new Float32Array(nor), tri: new Uint32Array(tri) };
}

/** A sheet given point by point: `at(u, v)` for u, v in 0..1. `round` joins its last u to its first; `flat` keeps x = 0 at the ends of u. */
export function sheet(at, nu, nv, { round = false, flip = false, ends = false, soft = true } = {}) {
  const pos = [], tri = [], w = round ? nu : nu + 1; for (let j = 0; j <= nv; j++) for (let i = 0; i < w; i++) pos.push(...at(i / nu, j / nv));
  for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = j * w + i, b = j * w + (i + 1) % w, c = a + w, d = b + w; if (flip) tri.push(a, c, b, b, c, d); else tri.push(a, b, c, b, d, c); }
  const m = { pos: new Float32Array(pos), tri: new Uint32Array(tri) }; m.nor = facing(m, soft); if (ends) for (let i = 0; i < m.pos.length; i += 3) if (Math.abs(m.pos[i]) < 0.01) { m.pos[i] = 0; m.nor[i] = 0; const l = Math.hypot(m.nor[i + 1], m.nor[i + 2]) || 1; m.nor[i + 1] /= l; m.nor[i + 2] /= l; }
  return m;
}
/** Normals from the triangles; points in the same place share theirs. */
export function facing(m, weld = true) {
  const N = new Float32Array(m.pos.length), P = m.pos, same = new Map(), to = new Uint32Array(P.length / 3); for (let i = 0; i < to.length; i++) { const k = weld ? `${Math.round(P[i * 3] * 20)},${Math.round(P[i * 3 + 1] * 20)},${Math.round(P[i * 3 + 2] * 20)}` : i; if (!same.has(k)) same.set(k, i); to[i] = same.get(k); }
  for (let i = 0; i < m.tri.length; i += 3) { const [a, b, c] = [m.tri[i] * 3, m.tri[i + 1] * 3, m.tri[i + 2] * 3], n = cross([P[b] - P[a], P[b + 1] - P[a + 1], P[b + 2] - P[a + 2]], [P[c] - P[a], P[c + 1] - P[a + 1], P[c + 2] - P[a + 2]]); for (let k = 0; k < 3; k++) { const v = to[m.tri[i + k]] * 3; N[v] += n[0]; N[v + 1] += n[1]; N[v + 2] += n[2]; } }
  for (let i = 0; i < to.length; i++) { const v = to[i] * 3, l = Math.hypot(N[v], N[v + 1], N[v + 2]) || 1; if (to[i] !== i) for (let k = 0; k < 3; k++) N[i * 3 + k] = N[v + k] / l; } for (let i = 0; i < to.length; i++) if (to[i] === i) { const l = Math.hypot(N[i * 3], N[i * 3 + 1], N[i * 3 + 2]) || 1; for (let k = 0; k < 3; k++) N[i * 3 + k] /= l; }
  return N;
}
/** Along a line of points: a band whose cut through is `profile` = [[out, up], …], out along the surface's normal and up along `rise`. */
export function band(line, profile, { round = false, loop = false, ends = true } = {}) {
  const n = line.length - (loop ? 0 : 1), k = profile.length - (round ? 0 : 1);
  return sheet((u, v) => { const l = line[Math.round(u * n) % line.length], [o, r] = profile[Math.round(v * k) % profile.length]; return l.at.map((e, i) => e + l.out[i] * o + l.up[i] * r); }, n, k, { ends, round: loop, flip: true });
}
/** Where the surface of `f` lies, going straight back from the front (or forward from behind). */
export function onto(f, x, y, back = false, off = 0) { let a = back ? -260 : 260, b = 0; for (let i = 0; i < 40; i++) { const m = (a + b) / 2; if (f(Math.abs(x), y, m, x) > off) a = m; else b = m; } return (a + b) / 2; }
export function normalAt(f, p) { slope((x, y, z) => f(Math.abs(x), y, z, x), ...p, 2, G); return unit([...G]); }
/** Rings round a limb: `frame(t)` gives the middle and the two ways across, `rows` = [[t, how far off the cloth], …]. `half` goes round the front only from x = 0 to x = 0. */
export function around(f, frame, rows, n, { half = false, flip = false, arc = half ? Math.PI : Math.PI * 2 } = {}) {
  const far = (c, d) => { let r = 0; while (r < 300 && f(Math.abs(c[0] + d[0] * r), c[1] + d[1] * r, c[2] + d[2] * r, c[0] + d[0] * r) < 0) r += 5; let a = Math.max(0, r - 5), b = r; for (let i = 0; i < 14; i++) { const m = (a + b) / 2; if (f(Math.abs(c[0] + d[0] * m), c[1] + d[1] * m, c[2] + d[2] * m, c[0] + d[0] * m) < 0) a = m; else b = m; } return (a + b) / 2; };
  return sheet((u, v) => { const [t, off, fixed] = rows[Math.round(v * (rows.length - 1))], { c, a, b } = frame(t), w = u * arc, d = a.map((e, i) => e * Math.cos(w) + b[i] * Math.sin(w)); if (half && (u > 1 - 1e-6 || u < 1e-6 && arc > 3.14)) d[0] = 0; const s = fixed ? frame(fixed) : null, r = s ? far(s.c, d) : far(c, d); return c.map((e, i) => e + d[i] * (r + off)); }, n, rows.length - 1, { round: !half, ends: half, flip });
}
/** A cord laid along points. */
export function cord(points, r, sides = 5) { const n = points.length - 1; return sheet((u, v) => { const i = Math.round(v * n), a = points[Math.max(0, i - 1)], b = points[Math.min(n, i + 1)], d = unit([b[0] - a[0], b[1] - a[1], b[2] - a[2]]), p = unit(cross(Math.abs(d[1]) > 0.8 ? [0, 0, 1] : [0, 1, 0], d)), q = cross(d, p), w = u * Math.PI * 2, k = r * (i === 0 || i === n ? 0.6 : 1); return points[i].map((e, j) => e + (p[j] * Math.cos(w) + q[j] * Math.sin(w)) * k); }, sides, n, { round: true, flip: true }); }
/** A patch laid on the cloth: `shape(u, v)` gives its x and y, it stands `high` proud and has a turned edge. */
export function patch(f, shape, nu, nv, { back = false, high = 2.6, puff = 0 } = {}) {
  const N = nu + 2, M = nv + 2, uu = i => clamp((i - 1) / nu, 0, 1), top = (u, v) => { const [x, y] = shape(u, v), z = onto(f, x, y, back), n = normalAt(f, [x, y, z]); return { p: [x, y, z], n }; };
  return sheet((a, b) => { const i = Math.round(a * N), j = Math.round(b * M), rim = i === 0 || j === 0 || i === N || j === M, u = uu(i), v = clamp((j - 1) / nv, 0, 1), { p, n } = top(u, v), o = rim ? -1.5 : high + puff * Math.sin(Math.PI * u) * Math.sin(Math.PI * v); return p.map((e, k) => e + n[k] * o); }, N, M, { flip: back, soft: false });
}
/** A round button on the front. */
export function stud(f, x, y, r, high = 3, back = false, sides = 9) {
  const z = onto(f, x, y, back), p = [x, y, z], n = normalAt(f, p), a = unit(cross(Math.abs(n[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0], n)), b = cross(n, a), ring = [[r, -1.5], [r, high * 0.7], [r * 0.72, high], [0, high * 0.8]];
  return sheet((u, v) => { const [q, o] = ring[Math.round(v * 3)], t = u * Math.PI * 2; return p.map((e, i) => e + n[i] * o + (a[i] * Math.cos(t) + b[i] * Math.sin(t)) * q); }, sides, 3, { round: true });
}

// ---- round the neck -------------------------------------------------------------------------
/** Height over the collar's own slanting plane, distance out, and the way round from the front (0) to the nape (pi). */
export const round = (ax, y, z, out) => { const p = y - 1336, q = z + 20, f = -p * 0.4226 + q * 0.9063; out[0] = p * 0.9063 + q * 0.4226; out[1] = Math.hypot(ax, f * 1.06); out[2] = Math.atan2(ax, f); return out; };
export const unround = (h, r, a) => { const f = r * Math.cos(a) / 1.06; return [r * Math.sin(a), 1336 + 0.9063 * h - 0.4226 * f, 0.4226 * h + 0.9063 * f - 20]; };
export const AXIS = [0, 0.9063, 0.4226];
/** The lowest the neck hole may go at a place round the neck: deep in front, only just below the nape behind. */
export const floorAt = (a, deep = 64, nape = 13) => -mix(deep, nape, step(1.45, 2.5, a));
/** The edge of the neck hole on the cloth: straight out from the neck along the hole's floor, then up its side. */
export function neckline(f, wide, n, from = 0, to = Math.PI, deep, nape = true, low = 13) {
  const w = typeof wide === 'function' ? wide : () => wide, line = Array.from({ length: n + 1 }, (_, i) => {
    const a = mix(from, to, i / n), r = w(a), h0 = floorAt(a, deep, low), on = s => s < r ? unround(h0, s, a) : unround(h0 + s - r, r, a); let lo = 0, hi = 0; while (hi < r + 200) { const p = on(hi); if (f(p[0], p[1], p[2], p[0]) > 0) break; lo = hi; hi += 4; }
    for (let k = 0; k < 14; k++) { const m = (lo + hi) / 2, p = on(m); if (f(p[0], p[1], p[2], p[0]) > 0) hi = m; else lo = m; }
    const s = (lo + hi) / 2, at = on(s), out = unit([Math.sin(a), -0.4226 * Math.cos(a), 0.9063 * Math.cos(a)]); if (a < 1e-6 || a > Math.PI - 1e-6) { at[0] = 0; out[0] = 0; } return { at, out, up: AXIS, h: s < r ? h0 : h0 + s - r, r: Math.min(s, r), a };
  });
  // Behind, the line bridges the hollow of the nape instead of dipping into it.
  if (nape && to > Math.PI - 1e-6) for (let pass = 0; pass < 4; pass++) { const was = line.map(l => [...l.at, l.h]); for (let i = 1; i <= n; i++) { const k = 0.5 * step(2.1, 2.6, line[i].a), b = was[i - 1], c = was[i], d = i < n ? was[i + 1] : [-b[0], b[1], b[2], b[3]]; for (let q = 0; q < 3; q++) line[i].at[q] = mix(c[q], (b[q] + d[q]) / 2, k); line[i].h = mix(c[3], (b[3] + d[3]) / 2, k); if (i === n) line[i].at[0] = 0; } }
  return line;
}
const S = [0, 0, 0];
/** The hole for the neck. */
export const neckHole = (wide, deep, low = 13) => (ax, y, z) => { round(ax, y, z, S); return Math.min((typeof wide === 'function' ? wide(S[2]) : wide) - S[1], S[0] - floorAt(S[2], deep, low)); };
/** A ribbed band standing in the neck hole. */
export const crewBand = (f, wide, tall = 13, thick = 4.5, lean = 0.32) => { const line = neckline(f, wide, 18); return band(line, [[4, -8], [thick * 0.9 + 1, 0], [thick * 0.8 - tall * lean * 0.5, tall * 0.55], [-tall * lean + thick * 0.4, tall], [-tall * lean - thick * 0.3, tall], [-tall * lean * 0.6 - thick * 0.6, tall * 0.5], [-thick * 0.7, -8]], { ends: true }); };
/** A stand with two leaves folded over it, open at the throat. */
export function shirtCollar(f, wide, { stand = 24, fall = 36, point = 26, gap = 0.26, leaf = 20, thick = 3, n = 16, rise = 0 } = {}) {
  const line = neckline(f, wide, n, gap, Math.PI), top = i => { const s = i / n; return stand * (0.72 + 0.28 * step(0, 0.35, s)) + rise; }, clear = (p, by) => { for (let i = 0; i < 6; i++) { const d = f(p[0], p[1], p[2], p[0]); if (d >= by) break; slope((x, y, z) => f(Math.abs(x), y, z, x), ...p, 2, G); unit(G); if (p[0] === 0) G[0] = 0; for (let k = 0; k < 3; k++) p[k] += G[k] * (by - d) * 0.9; } return p; };
  const shape = (u, v) => {
    const i = Math.round(u * n), l = line[i], s = i / n, t = top(i), put = (o, h) => l.at.map((e, k) => e + l.out[k] * o + l.up[k] * h); if (v <= 0.301) { const q = v / 0.3; return put(1.5 - 2.5 * q, mix(-8, t, q)); }
    const q = (v - 0.3) / 0.7, low = t - fall - point * step(0.34, 0, s), h = q < 0.18 ? t + 2.4 * Math.sin(q / 0.18 * Math.PI * 0.5) : mix(t + 2.4, low, (q - 0.18) / 0.82), o = q < 0.18 ? mix(-1, thick + 1, q / 0.18) : thick + 1 + (leaf + 8 * step(0.4, 0, s)) * Math.pow((q - 0.18) / 0.82, 0.85), p = put(o, h);
    // The front edge leans outward toward its point.
    if (s < 0.4 && q > 0.18) { const w = step(0.4, 0, s) * (q - 0.18) / 0.82; p[0] += 13 * w; p[2] += 3 * w; } if (q > 0.3) clear(p, 2.6 + 1.2 * step(1, 0.6, q)); if (l.a > Math.PI - 1e-6) p[0] = 0; return p;
  };
  return sheet(shape, n, 11, { ends: true, flip: true });
}

// ---- together -------------------------------------------------------------------------------
/** How much light reaches each point: less in the folds and under the edges. */
export function shade(m, f, reach = 26, much = 1) {
  const out = new Float32Array(m.pos.length / 3), P = m.pos, N = m.nor, steps = [0.22, 0.5, 1];
  for (let i = 0; i < out.length; i++) { let o = 0; for (const s of steps) { const d = reach * s, x = P[i * 3] + N[i * 3] * d, e = f(Math.abs(x), P[i * 3 + 1] + N[i * 3 + 1] * d, P[i * 3 + 2] + N[i * 3 + 2] * d, x); o += clamp((d - e) / d, 0, 1.6) * 0.42; } out[i] = clamp(1 - o * much, 0.18, 1); }
  return out;
}
/** Several pieces as one, each with its own colour zone. */
export function gather(list) {
  const n = list.reduce((s, m) => s + m.pos.length / 3, 0), t = list.reduce((s, m) => s + m.tri.length, 0), out = { pos: new Float32Array(n * 3), nor: new Float32Array(n * 3), tri: new Uint32Array(t), zone: new Uint8Array(n), light: new Float32Array(n).fill(1) }; let a = 0, b = 0;
  for (const m of list) { const k = m.pos.length / 3; out.pos.set(m.pos, a * 3); out.nor.set(m.nor, a * 3); if (m.zoneOf) out.zone.set(m.zoneOf, a); else out.zone.fill(m.zone ?? 0, a, a + k); if (m.light) out.light.set(m.light, a); for (let i = 0; i < m.tri.length; i++) out.tri[b + i] = m.tri[i] + a; a += k; b += m.tri.length; }
  return out;
}
export function mirrored(m) { const n = m.pos.length / 3, out = { ...m, pos: new Float32Array(n * 6), nor: new Float32Array(n * 6), tri: new Uint32Array(m.tri.length * 2) }; out.pos.set(m.pos); out.nor.set(m.nor); out.tri.set(m.tri); for (let i = 0; i < n * 3; i++) { const s = i % 3 ? 1 : -1; out.pos[n * 3 + i] = m.pos[i] * s; out.nor[n * 3 + i] = m.nor[i] * s; } for (let i = 0; i < m.tri.length; i += 3) out.tri.set([m.tri[i] + n, m.tri[i + 2] + n, m.tri[i + 1] + n], m.tri.length + i); for (const k of ['zone', 'light', 'col']) if (m[k]) { const w = m[k].length; out[k] = new m[k].constructor(w * 2); out[k].set(m[k]); out[k].set(m[k], w); } return out; }
