// Hands. How fingers lie when they hang, run, offer or close round something: five fingers, each [base bend, base spread, base roll, middle bend, tip bend] in degrees as a right hand has them.
import { qmul, qrot, qaxis } from './math.js';

const PI = Math.PI, R = PI / 180, X = [1, 0, 0], Y = [0, 1, 0], Z = [0, 0, 1], add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
export const NAMES = ['L', 'R'].flatMap(s => [0, 1, 2, 3, 4].flatMap(i => ['', '1', '2'].map(j => `${s}Finger${i}${j}`)));
export const REST = [[32, -24, -129, 26, 18], [18, 0, 0, 18, 14], [26, -3, 21, 9, 26], [24, -1, 32, 30, 21], [23, -7, 38, 24, 33]];
const bent = (B, th) => REST.map((r, i) => i ? [B[i - 1][0], r[1], r[2], B[i - 1][1], B[i - 1][2]] : th || r);
export const OPEN = bent([[6, 9, 6], [9, 10, 9], [10, 13, 9], [9, 12, 12]], [18, -30, -112, 12, 8]), RUN = bent([[30, 50, 28], [48, 46, 46], [52, 56, 42], [52, 50, 48]], [34, -20, -128, 24, 26]), OFFER = bent([[9, 14, 10], [13, 16, 12], [17, 18, 14], [22, 20, 14]], [8, -36, -104, 10, 10]);
/** fifteen turns, base to tip, thumb first */
export const turns = (F, s) => F.flatMap(([z, y, x, m, t]) => [qmul(qmul(qaxis(Z, z * R), qaxis(Y, y * s * R)), qaxis(X, x * s * R)), qaxis(Z, m * R), qaxis(Z, t * R)]);
// a right hand: where each finger starts, its three lengths and how thick it is
const AT = [[.0268, .0063, .032], [.0944, -.002, .0224], [.0956, -.0019, -.0015], [.0899, .0023, -.023], [.0802, .012, -.0397]], LEN = [[.0283, .031, .025], [.0313, .0238, .020], [.038, .0285, .021], [.0337, .0244, .019], [.0291, .0154, .016]], FAT = [[.014, .0112, .0088], [.0102, .0085, .0066], [.0106, .0087, .0068], [.0098, .0082, .0065], [.0085, .007, .0058]];
const chain = (i, f) => { const q = turns([f], 1), P = [AT[i]]; let w = q[0]; for (let j = 0; j < 3; j++) { P.push(add(P[j], qrot(w, X), LEN[i][j])); if (j < 2) w = qmul(w, q[j + 1]); } return P; };
/** how far the skin of one part of a finger is from the thing: x, y the middle of a bar lying across the hand, r its thickness, lean its slant towards the fingertips on the thumb side */
const gap = (o, p, f) => { const k = o.lean || 0, u = p[0] - o.x - p[2] * k, v = p[1] - o.y; return Math.hypot(u / Math.sqrt(1 + k * k), v) - o.r - f; };
const near = (o, P, i, j) => { let m = 1; for (const t of [.35, .7, 1]) m = Math.min(m, gap(o, P[j].map((v, c) => v + (P[j + 1][c] - v) * t), FAT[i][j])); return m; };
const kept = new Map();
/** a hand closed round a bar, a cup, a bottle: every part of every finger bends until it touches, the thumb comes round from the other side */
export function round(o) {
  const key = `${o.x},${o.y},${o.r},${o.lean || 0},${o.soft || 0}`; if (kept.has(key)) return kept.get(key); const F = [REST[0]];
  for (let i = 1; i < 5; i++) { const f = [-6, REST[i][1] * .5, REST[i][2] * .4, 2, 2], cap = [82, 98, 62], rate = [1, 1.1, .62], on = [0, 0, 0], slot = [0, 3, 4]; for (let n = 0; n < 120 && !(on[0] && on[1] && on[2]); n++) for (let j = 0; j < 3; j++) { if (on[j]) continue; const was = f[slot[j]]; f[slot[j]] += rate[j]; const P = chain(i, f); if (f[slot[j]] > cap[j]) { f[slot[j]] = was; on[j] = 1; continue; } for (let k = j; k < 3; k++) if (near(o, P, i, k) < 0) { f[slot[j]] = was; for (let q = 0; q <= j; q++) on[q] = 1; break; } } F.push(f); }
  const lo = [-5, -62, -150, 0, -4], hi = [78, 12, -78, 46, 42], wide = o.r > .03 ? 30 * R : PI / 4, goal = [o.x - (o.r + .009) * Math.cos(wide), o.y + (o.r + .009) * Math.sin(wide), .024], cost = f => { const P = chain(0, f), tip = P[3], g = gap(o, tip, FAT[0][2]); let c = g * g * 9 + .55 * ((tip[0] - goal[0]) ** 2 + (tip[1] - goal[1]) ** 2 + .5 * (tip[2] - goal[2]) ** 2); for (let j = 0; j < 3; j++) c += 40 * Math.min(0, near(o, P, 0, j)) ** 2; for (let i = 0; i < 5; i++) c += 2e-8 * (f[i] - REST[0][i]) ** 2; return c; };
  let f = REST[0].slice(), c = cost(f); // from the nearest of many ways to hold it, or the thumb settles lying along the thing instead of going round
  for (const z of [0, 20, 40, 58, 70]) for (const y of [-55, -35, -15, 5]) for (const x of [-145, -120, -95]) for (const m of [5, 25, 45]) for (const t of [5, 30]) { const g = [z, y, x, m, t], k = cost(g); if (k < c) { c = k; f = g; } }
  for (let s = 16; s > .4; s *= .7) for (let n = 0; n < 6; n++) for (let i = 0; i < 5; i++) for (const d of [-s, s]) { const g = f.slice(); g[i] = Math.max(lo[i], Math.min(hi[i], g[i] + d)); const k = cost(g); if (k < c) { c = k; f = g; } }
  F[0] = f; kept.set(key, F); return F;
}
/** the rim of a wheel, a door's handle, a rail */
export const BAR = { x: .086, y: .031, r: .0155, lean: .12 };
/** each thing that can be carried: how it lies in the hand */
export const HELD = { cup: { x: .084, y: .048, r: .032 }, juice: { x: .084, y: .049, r: .033 }, bottle: { x: .084, y: .0475, r: .0315 }, cone: { x: .084, y: .038, r: .022 }, corn: { x: .088, y: .038, r: .022 }, skewer: { x: .094, y: .021, r: .004 }, wrap: { x: .084, y: .042, r: .025 }, slice: { x: .090, y: .030, r: .013 }, fruit: { x: .096, y: .044, r: .026 }, piece: { x: .104, y: .036, r: .015 }, box: { x: .124, y: .030, r: .034, flat: 1 }, bag: { x: .092, y: .034, r: .016 } };
/** lying on the open hand, fingers under it and the thumb up along its side */
export const TRAY = [[10, -30, -112, 6, 6], [2, 3, 0, 5, 4], [3, 0, 0, 5, 4], [4, -3, 0, 6, 5], [8, -7, 0, 8, 6]];
/** the shape of the hand for a thing, and which way up the thing stands in it */
export const shape = kind => { const h = HELD[kind] || HELD.cup; return h.flat ? TRAY : round(h); };
export const upright = kind => HELD[kind]?.flat ? 0 : Math.PI / 2;
/** puts a thing where the right hand closes on it */
export const inHand = (m, kind) => { const h = HELD[kind] || HELD.cup; m.position.set(h.x, h.y, .008); };
