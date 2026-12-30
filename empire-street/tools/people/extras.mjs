// What people wear on top: hats, glasses, a backpack, a scarf and a tie. Figure millimetres; hats in the head's own frame until the end.
import { bone, clamp, cloud, egg, join, mix, step } from './sdf.mjs';
import { HEAD_AT } from './body.mjs';
import { SIZE } from './head.mjs';
import { cloth, cord, cross, facing, normalAt, onto, sheet, unround } from './tailor.mjs';
import { OVER, SHIRTED } from './clothes.mjs';

const TAU = Math.PI * 2, unit = v => { const l = Math.hypot(...v) || 1; return v.map(e => e / l); };
/** Turns a sheet so that it faces away from `c`, wherever it was wound the other way. */
function away(m, c) {
  let s = 0; for (let i = 0; i < m.tri.length; i += 3) { const [a, b, d] = [m.tri[i] * 3, m.tri[i + 1] * 3, m.tri[i + 2] * 3], P = m.pos, n = cross([P[b] - P[a], P[b + 1] - P[a + 1], P[b + 2] - P[a + 2]], [P[d] - P[a], P[d + 1] - P[a + 1], P[d + 2] - P[a + 2]]); s += n[0] * (P[a] - c[0]) + n[1] * (P[a + 1] - c[1]) + n[2] * (P[a + 2] - c[2]); }
  if (s < 0) { for (let i = 0; i < m.tri.length; i += 3) { const t = m.tri[i + 1]; m.tri[i + 1] = m.tri[i + 2]; m.tri[i + 2] = t; } for (let i = 0; i < m.nor.length; i++) m.nor[i] *= -1; } return m;
}
const onHead = m => { for (let i = 0; i < m.pos.length; i += 3) { for (let k = 0; k < 3; k++) m.pos[i + k] = m.pos[i + k] * SIZE + HEAD_AT[k]; } return m; };
const MID = [0, 34, -8], seam = m => { for (let i = 0; i < m.pos.length; i += 3) if (Math.abs(m.pos[i]) < 0.02) { m.pos[i] = 0; m.nor[i] = 0; const l = Math.hypot(m.nor[i + 1], m.nor[i + 2]) || 1; m.nor[i + 1] /= l; m.nor[i + 2] /= l; } return m; };
/** One side of a hat, `at(a, v)` with a from the front (0) to the back (π). */
const side = (at, nu, nv, c = MID) => seam(onHead(away(sheet((u, v) => { const p = at(u * Math.PI, v); if (u === 0 || u === 1) p[0] = 0; return p; }, nu, nv), c)));
const FINE = [[26, 12], [14, 6], [8, 4]], made = (zone, make, upto = 2) => ({ zone, at: k => k <= upto ? make(k) : null });
/** A crown shaped to the head: `rim(a)` is how high its edge sits, `R` how wide, high and deep it is. */
const crown = (rim, R, more = () => 0, flat = 1) => (a, v) => { const y = rim(a), low = Math.asin(clamp((y - MID[1]) / R[1], -0.95, 0.95)), w = mix(low, Math.PI / 2, v), c = Math.cos(w) ** flat, k = 1 + more(a, v) / 90; return [R[0] * Math.sin(a) * c * k, MID[1] + R[1] * Math.sin(w) * (1 + more(a, v) * 0.004), MID[2] + R[2] * Math.cos(a) * c * k]; };
const edge = (at, turn = 5) => (a, v) => { if (v > 0) return at(a, v); const p = at(a, 0.001), q = [p[0] - MID[0], 0, p[2] - MID[2]], l = Math.hypot(...q) || 1; return [p[0] - q[0] / l * turn, p[1] + 1.5, p[2] - q[2] / l * turn]; };

export function cap() {
  const rim = a => mix(40, 6, step(0.5, 2.5, a)), R = [94, 95, 110], groove = a => -1.6 * Math.exp(-(((a % 1.0472) / 0.06) ** 2)) - 1.6 * Math.exp(-(((1.0472 - a % 1.0472) / 0.06) ** 2)), at = crown(rim, R, (a, v) => groove(a) * step(0, 0.1, v) + 5 * Math.cos(a) * Math.sin(Math.PI * Math.min(1, v * 1.4)) * step(1.6, 0.2, a));
  const wide = 1.2, brim = (u, v) => { const a = u * wide, p = at(a, 0.02), reach = 80 * Math.sqrt(Math.max(0, 1 - (a / wide) ** 2)) ** 0.75, k = v < 0.5 ? v * 2 : (1 - v) * 2, x = p[0] * (1 + 0.1 * k), curl = (x / 70) ** 2; return [x, p[1] + 1 - 16 * curl * (0.35 + 0.65 * k) - 7 * k * k + (v < 0.5 ? 1.8 : -1.8), p[2] - 3 + reach * k + (k < 0.01 ? -4 : 0)]; };
  return [made(0, k => side(edge(at), FINE[k][0], FINE[k][1])), made(1, k => { const m = sheet((u, v) => { const p = brim(u, v); if (u === 0) p[0] = 0; return p; }, [14, 8, 5][k], [10, 6, 4][k], { soft: false }); return seam(onHead(away(m, [0, 34, 90]))); }), made(0, k => side((a, v) => { const w = v * 1.5; return [Math.sin(a) * 7 * Math.sin(w), MID[1] + R[1] + 0.5 + 4 * Math.cos(w), MID[2] + Math.cos(a) * 7 * Math.sin(w)]; }, 6, 3), 0)];
}
export function beanie() {
  const rim = a => mix(40, -10, step(0.3, 2.4, a)), R = [95, 105, 111], rib = k => k ? () => 0 : (a, v) => 1.7 * Math.abs(Math.sin(a * 20)) * (1 - v * v), top = k => crown(rim, R, rib(k), 0.9), cuff = k => (a, v) => { const w = [[0, -4], [0, 5], [0.12, 8], [0.42, 8], [0.5, 5], [0.49, -1]][Math.round(v * 5)], p = top(k)(a, w[0] * 0.62), q = [p[0], 0, p[2] - MID[2]], l = Math.hypot(...q) || 1; return [p[0] + q[0] / l * w[1], p[1], p[2] + q[2] / l * w[1]]; };
  return [made(0, k => side(top(k), [64, 14, 8][k], FINE[k][1])), made(1, k => side(cuff(k), [64, 14, 8][k], 5))];
}
export function swimcap() { const rim = a => a < 1.5 ? mix(46, 8, step(0.5, 1.5, a)) : mix(8, -34, step(1.6, 2.6, a)), at = crown(rim, [85, 84, 99]); return [made(0, k => side(edge(at, 3), FINE[k][0], FINE[k][1]))]; }
export function chef() {
  const base = crown(a => mix(42, 24, step(0.4, 2.6, a)), [91, 93, 107]), ring = (a, y, r, pleat) => { const p = base(a, 0.01), k = r * (1 + pleat * Math.sin(a * 13)); return [p[0] * k, y + (p[1] - 34) * 0.5, MID[2] + (p[2] - MID[2]) * k]; };
  const rows = [[34, 0.96, 0], [34, 1.02, 0], [86, 1.05, 0], [90, 1.03, 0], [98, 1.15, 0.03], [122, 1.31, 0.045], [148, 1.34, 0.05], [166, 1.16, 0.045], [175, 0.72, 0.04], [172, 0.3, 0.02], [170, 0, 0]];
  return [made(0, k => side((a, v) => { const s = v * (rows.length - 1), i = Math.min(rows.length - 2, Math.floor(s)), t = s - i, r = rows[i].map((e, j) => mix(e, rows[i + 1][j], t)); return ring(a, r[0], r[1], r[2] * (k < 2 ? 1 : 0)); }, [52, 26, 8][k], 10))];
}
export function sunhat() {
  const rim = () => 36, R = [93, 82, 108], at = crown(rim, R, () => 0, 0.72), wave = (a, k) => 36 - 16 * k * k - 9 * k * Math.cos(2 * a) + 3 * k * Math.sin(5 * a);
  return [made(0, k => side(at, FINE[k][0], FINE[k][1])), made(0, k => side((a, v) => { const j = v < 0.5 ? v * 2 : (1 - v) * 2, p = at(a, 0), e = 76 + 5 * Math.cos(3 * a), l = Math.hypot(p[0], p[2] - MID[2]) || 1, s = (l - 5 + e * j) / l; return [p[0] * s, wave(a, j) + (v < 0.5 ? 1.6 : -1.6), MID[2] + (p[2] - MID[2]) * s]; }, [30, 16, 10][k], [8, 6, 4][k], [0, 36, -7])), made(1, k => side((a, v) => { const [h, o] = [[0, 0], [0, 3], [0.24, 3], [0.24, 0]][Math.round(v * 3)], p = at(a, h), l = Math.hypot(p[0], p[2] - MID[2]) || 1; return [p[0] * (1 + o / l), p[1], MID[2] + (p[2] - MID[2]) * (1 + o / l)]; }, FINE[k][0], 3))];
}
export function beret() {
  const rows = [[42, 0.97, 0], [46, 1.0, 0], [54, 1.18, 0.4], [66, 1.34, 0.8], [80, 1.36, 1], [96, 1.16, 1], [106, 0.78, 1], [110, 0.36, 1], [111, 0, 1]], base = crown(a => 42 - 16 * step(0.5, 2.6, a), [92, 93, 108]);
  const at = (a, v) => { const s = v * (rows.length - 1), i = Math.min(rows.length - 2, Math.floor(s)), t = s - i, [y, r, k] = rows[i].map((e, j) => mix(e, rows[i + 1][j], t)), q = Math.abs(a > Math.PI ? a - TAU : a), p = base(q, 0.01), x = a > Math.PI ? -p[0] : p[0]; return [x * r + 17 * k, y + (p[1] - 40) * (1 - k * 0.7) - x * r * 0.2 * k, MID[2] + (p[2] - MID[2]) * r - 12 * k]; };
  return [{ zone: 0, whole: true, at: k => onHead(away(sheet((u, v) => at(u * TAU, v), [40, 22, 12][k], [16, 8, 5][k], { round: true }), [0, 60, -7])) }];
}
const lens = (w, h, n) => Array.from({ length: n + 1 }, (_, i) => { const a = i / n * TAU, c = Math.cos(a), s = Math.sin(a), k = (Math.abs(c) ** 2.3 + Math.abs(s) ** 2.3) ** (-1 / 2.3), x = 35.4 + c * k * w, y = -1.5 + s * k * h; return [x, y, 101.5 - 0.0048 * x * x + 0.05 * y]; });
/** A lens catches the light as one gentle curve. */
const even = m => { m.nor = new Float32Array(m.pos.length); for (let i = 0; i < m.pos.length; i += 3) { const x = (m.pos[i] / SIZE - 35.4) * 0.011 + 0.14, y = ((m.pos[i + 1] - HEAD_AT[1]) / SIZE + 1.5) * 0.011, l = Math.hypot(x, y, 1); m.nor.set([x / l, y / l, 1 / l], i); } return m; };
const frames = dark => [made(0, k => seam(onHead(cord(lens(25.6, dark ? 20 : 22.5, [26, 14][k]), 2.7, 6))), 1), made(0, k => seam(onHead(cord([[0, 5, 103.5], [5, 5, 102.9], [11.4, 3, 100.5]], 2.5, 5))), 1), made(0, k => seam(onHead(cord([[60.6, 4, 83.6], [71, 5.4, 67], [77, 7, 40], [82, 8.4, 10], [80.4, 3.4, -8], [77.4, -5, -14]], 2.3, 4))), 1), ...(dark ? [made(1, k => { const n = [8, 4][k]; return even(seam(onHead(away(sheet((a, b) => { const u = 2 * a - 1, v = 2 * b - 1, X = u * Math.sqrt(1 - v * v / 2), Y = v * Math.sqrt(1 - u * u / 2), r = Math.hypot(X, Y), q = r < 1e-6 ? 1 : (Math.abs(X / r) ** 2.3 + Math.abs(Y / r) ** 2.3) ** (-1 / 2.3), x = 35.4 + X * q * 24.6, y = -1.5 + Y * q * 19; return [x, y, 101.5 - 0.0048 * x * x + 0.05 * y + 2 * (1 - r * r)]; }, n, n), [34, 0, 0])))); }, 1)] : [])];
export const glasses = () => frames(false), shades = () => frames(true);

/** A flat strip lying on the cloth, through points with the way out at each. */
function ribbon(at, n, wide, thick) {
  const mid = Array.from({ length: n + 1 }, (_, i) => at(i / n)), off = [[-0.5, -2], [-0.5, thick * 0.6], [-0.36, thick], [0.36, thick], [0.5, thick * 0.6], [0.5, -2]];
  return sheet((u, v) => { const i = Math.round(v * n), a = mid[Math.max(0, i - 1)].p, b = mid[Math.min(n, i + 1)].p, { p, n: o } = mid[i], w = unit(cross(unit([b[0] - a[0], b[1] - a[1], b[2] - a[2]]), o)), [s, h] = off[Math.round(u * 5)], k = typeof wide === 'function' ? wide(i / n) : wide; return p.map((e, j) => e + w[j] * s * k + o[j] * h); }, 5, n, { soft: false });
}
const slab = (x, y, z, a, b, c, r) => { const p = Math.abs(x) - a + r, q = Math.abs(y) - b + r, s = Math.abs(z) - c + r; return Math.hypot(Math.max(p, 0), Math.max(q, 0), Math.max(s, 0)) + Math.min(0, Math.max(p, q, s)) - r; };
export function backpack() {
  const f = (ax, y, z) => { let d = slab(ax, y - 1120 - 10 * step(60, 0, Math.abs(z + 190)), z + 186, 128 - 12 * step(1180, 1310, y), 186, 58, 50); d += 2.4 * (cloud(ax / 60 + 3, y / 60, z / 60) - 0.5); d = join(d, slab(ax, y - 1040, z + 246, 98, 86, 26, 24), 5); return Math.max(d, -Math.max(slab(ax, y - 1240, z + 250, 200, 2.2, 14, 1), -999)); };
  const chest = OVER, path = t => { if (t < 0.6) { const w = mix(2.45, 0, t / 0.6), c = [mix(70, 92, step(0, 0.4, t)), 1212, -18], d = [0.12 * Math.sin(Math.min(w, Math.PI - w)), Math.sin(w), Math.cos(w)]; return [c, unit(d)]; } const k = (t - 0.6) / 0.4, w = k * 2.55; return [[mix(92, 36, step(0, 1, k)), mix(1212, 986, k), -18], unit([Math.sin(w), -0.12 * (1 - k), Math.cos(w)])]; };
  const lie = t => { const [c, d] = path(t); let a = 0, b = 320; while (b - a > 0.3) { const m = (a + b) / 2, p = c.map((e, i) => e + d[i] * m); if (chest(Math.abs(p[0]), p[1], p[2], p[0]) < 0) a = m; else b = m; } const p = c.map((e, i) => e + d[i] * a), n = normalAt(chest, p); return { p: p.map((e, i) => e + n[i] * 1.5), n }; };
  return [{ zone: 0, f, at: (c => async k => c.at([1100, 300, 90][k], false))(cloth({ f, cuts: [], box: [-10, 900, -300, 160, 1330, -110], h: 6, turn: 9 })) }, { zone: 1, strap: true, at: k => { const m = ribbon(lie, [26, 14, 9][k], t => mix(36, 20, step(0.62, 0.76, t)), 4.5); return away(m, [70, 1200, -18]); } }, { zone: 1, at: k => k ? null : cord([[0, 1328, -176], [16, 1328, -176], [24, 1318, -176], [27, 1300, -176]], 5, 6) }];
}
export function scarf() {
  // It lies on the shoulders, however they slope: never lower than what is worn there.
  const resting = new Map(), lies = (r, a) => { const key = r + ':' + a.toFixed(4); let h = resting.get(key); if (h === undefined) { h = -90; for (let q = 40; q > -90; q -= 1.5) { const p = unround(q, r, a); if (OVER(Math.abs(p[0]), p[1], p[2], p[0]) < 0) { h = q; break; } } resting.set(key, h); } return h; };
  const roll = (h0, r0, wide, tall, from) => (a, w) => { const fold = 3.2 * Math.sin(w * 4 + a * 1.6 + from) + 4 * (cloud(Math.cos(a) * 2 + 5, Math.sin(a) * 2 + 8, w + from) - 0.5), lap = 5 * Math.sin(a * 1 + from), half = a > Math.PI ? TAU - a : a, low = lies(r0, half) + 0.5 * tall, plain = h0 - 9 * Math.cos(a) + lap, h = plain + Math.max(0, low - plain) * step(0.35, 0.9, half) * step(3.1, 2.6, half), p = unround(h + Math.sin(w) * (tall + fold), r0 + Math.cos(w) * (wide + fold), half); if (a > Math.PI) p[0] *= -1; return p; };
  const end = (x0, x1, y1, off) => t => { const y = mix(1300, y1, t), x = mix(x0, x1, t) + 2.5 * Math.sin(t * 6 + x1), z = onto(OVER, x, y) + 7 * step(0, 0.12, t) + off + 1.5 * Math.sin(t * 9 + x0), n = normalAt(OVER, [x, y, z]); return { p: [x, y, z], n }; }, tail = end(38, 46, 1086, 8), short = end(22, 14, 1150, 1.5);
  return [{ zone: 0, whole: true, at: k => { const m = sheet((u, v) => roll(-2, 90, 21, 22, 0)(u * TAU, v * TAU), [40, 20, 11][k], [14, 8, 6][k], { round: true }); return away(m, [0, 1336, -20]); } }, { zone: 0, whole: true, at: k => { const m = sheet((u, v) => roll(20, 79, 17, 18, 2)(u * TAU, v * TAU), [36, 18, 10][k], [12, 7, 5][k], { round: true }); return away(m, [0, 1356, -20]); } }, { zone: 0, whole: true, strap: true, at: k => away(ribbon(tail, [16, 8, 3][k], t => 50 + 8 * t, 6), [40, 1200, 0]) }, { zone: 0, whole: true, strap: true, at: k => k > 1 ? null : away(ribbon(short, [12, 6][k], t => 48 + 8 * t, 6), [20, 1200, 0]) }, { zone: 1, whole: true, strap: true, at: k => { if (k) return null; const bits = []; for (let i = 0; i < 9; i++) { const x = 46 + (i - 4) * 6.6, p = y => [x + (y < 1080 ? (i % 3 - 1) * 2 : 0), y, onto(OVER, x, 1086) + 14 - (1086 - y) * 0.06]; bits.push(cord([p(1088), p(1074), p(1058)], 2.6, 4)); } const n = bits.reduce((s, m) => s + m.pos.length / 3, 0), out = { pos: new Float32Array(n * 3), nor: new Float32Array(n * 3), tri: [] }; let at = 0; for (const m of bits) { out.pos.set(m.pos, at * 3); out.nor.set(m.nor, at * 3); for (const v of m.tri) out.tri.push(v + at); at += m.pos.length / 3; } out.tri = new Uint32Array(out.tri); return out; } }];
}
export function tie() {
  const f = SHIRTED, wide = v => v < 0.12 ? mix(34, 24, v / 0.12) : v < 0.16 ? mix(24, 30, (v - 0.12) / 0.04) : v < 0.9 ? mix(30, 76, (v - 0.16) / 0.74) : 76 * (1 - v) / 0.1 + 1, high = v => v < 0.12 ? 11 : 6;
  return [{ zone: 0, whole: true, strap: true, at: k => { const n = [22, 10, 6][k], m = sheet((u, v) => { const y = mix(1312, 952, v), w = wide(v), s = [-0.5, -0.46, 0, 0.46, 0.5][Math.round(u * 4)], x = s * w, z = onto(f, x, y), q = normalAt(f, [x, y, z]), h = Math.abs(s) > 0.49 ? 1 : high(v); return [x, y + q[1] * h, z + q[2] * h]; }, 4, n, { soft: false }); return away(m, [0, 1150, -20]); } }];
}
export const EXTRAS = { cap, beanie, swimcap, chefHat: chef, sunhat, beret, glasses, shades, backpack, scarf, tie };
