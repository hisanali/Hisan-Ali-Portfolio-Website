// What each real outline in the block is. The place, the footprint and the streets are the real ones; `sure` says how the kind and height are known:
// 2 from photographs of that very building, 1 from the map and open listings, 0 approximate (no photograph we may look at was found yet).
import { OUTLINES, pairs, near, toSeg, ring, wall, post, WAYS, within } from './ground.js';
import { rng } from '../build-rng.js';
const PI = Math.PI, T = {}; const set = (kind, o, ...ids) => { for (const i of ids) T[i] = { kind, ...o }; };
set('bella', { h: 12.41, sure: 2 }, 0); set('mosque', { h: 8.5, sure: 2 }, 5); set('hotel', { floors: 10, h: 34.4, sure: 2 }, 3);
// along the main street and round Bella: shops below, flats or offices above
set('mixed', { floors: 5, h: 18.6, crest: 1, sure: 1 }, 1); set('mixed', { floors: 2, sure: 1 }, 2, 4); set('mixed', { floors: 2 }, 15, 9); set('mixed', { floors: 3 }, 8, 72); set('mixed', { floors: 2 }, 11, 97, 48); set('mixed', { floors: 3 }, 6, 26, 78); set('mixed', { floors: 2 }, 109, 34, 35, 21); set('mixed', { floors: 2, sure: 1 }, 44); set('row', { floors: 1 }, 7, 101, 38); set('mixed', { floors: 3 }, 12, 40, 14); set('mixed', { floors: 2 }, 31, 41, 23, 29, 55, 64, 52, 30);
set('row', { floors: 1 }, 54, 131, 149, 156, 145, 70, 104); set('row', { floors: 1, sure: 1 }, 88); set('row', { floors: 2 }, 46, 16);
// the workshops west of the second cross street, and the big sheds south of the roundabout
set('work', { floors: 1 }, 56, 76, 81, 113, 133, 140, 143, 208, 203, 150, 220, 235, 239, 84); set('shed', { h: 8.2 }, 115, 139, 221); set('yard', { floors: 1 }, 60, 66, 77, 110, 96, 100, 123, 126, 141, 207, 61, 83, 231, 218);
set('twin', { floors: 2 }, 65, 98, 43, 63, 108, 130, 213);
// Real buildings the open map does not have, traced from the lie of the shops: opposite Bella, the City Lock block, the wing on the hotel's north side, the low restaurant behind Bella; then low rows where real shops are pinned but no outline exists (approximate).
const R4 = (x0, x1, z0, z1) => [x0, z0, x1, z0, x1, z1, x0, z1], MORE = [[300, R4(-1.6, 19.1, -62.6, -39.4)], [301, [22.8, -86.3, 41, -86.3, 41, -81.3, 44.5, -81.3, 45.6, -41.8, 22.8, -41.1]], [302, R4(33.9, 48.7, 13.5, 23.4)], [303, R4(-18.5, -11.1, 24.5, 33.9)],
  [304, R4(59.5, 77.5, -10.6, 6)], [305, R4(87, 96.5, -9.5, 11)], [306, R4(48, 97.5, 54, 66)], [307, R4(74, 96, 20, 33)], [308, R4(-149.5, -127, -10, 7)], [310, R4(-149, -127.5, 40, 66)], [311, R4(-26, -4, 101, 116)], [312, R4(-25, -9.6, 124, 146.5)], [313, R4(120, 168, 198, 212)], [314, R4(-16, 4, 56, 78)], [316, R4(-64, -45, 196.5, 211)], [317, R4(-45.4, -38.7, 16, 32.5)]];
set('row', { floors: 1, h: 6, sure: 1, bays: 4 }, 300); set('row', { floors: 1, sure: 1, bays: 3 }, 317); set('mixed', { floors: 2, sure: 1, bays: 5 }, 301); set('row', { floors: 1, sure: 1 }, 302, 303); set('row', { floors: 1 }, 304, 306, 307, 310, 311, 312, 314, 17); set('mixed', { floors: 3 }, 308, 70); set('work', { floors: 1 }, 313, 316, 23); set('row', { floors: 1, sure: 1 }, 11); set('mixed', { floors: 2, h: 8.6, sure: 1 }, 305); set('mixed', { floors: 6, h: 22.2, sure: 1 }, 26); set('mixed', { floors: 3, sure: 1 }, 6, 8);
const cen = p => { let a = 0, x = 0, z = 0; for (let i = 0; i < p.length; i++) { const [ax, az] = p[i], [bx, bz] = p[(i + 1) % p.length], c = ax * bz - bx * az; a += c; x += (ax + bx) * c; z += (az + bz) * c; } return [x / 3 / a, z / 3 / a, Math.abs(a) / 2]; };
/** every building: outline, middle, kind, height, and for each wall its outward side, the street it looks at, and whether a neighbour stands close */
export const PLOTS = [...OUTLINES, ...MORE].map(([id, f]) => {
  const p = pairs(f), [x, z, area] = cen(p), t = T[id] || (area < 72 ? { kind: 'hut', floors: 1 } : z > 95 || z > -100 ? { kind: 'mixed', floors: 2 } : { kind: 'villa', floors: 2 }), r = rng(id * 131 + 7), floors = t.floors || 1;
  if (t.kind === 'villa' && r() < .13) t.floors = 3; const fh = t.kind === 'work' || t.kind === 'yard' ? r.r(4.3, 5.6) : t.kind === 'row' && floors === 1 ? r.r(4.4, 5.2) : t.kind === 'hut' ? r.r(2.7, 3.3) : t.kind === 'mixed' || t.kind === 'row' ? 4.3 : 3.55, h = t.h || fh + ((t.floors || floors) - 1) * 3.4 + (t.kind === 'hut' ? .2 : r.r(.8, 1.25));
  return { id, p, x, z, area, seed: id * 131 + 7, sure: 0, ...t, floors: t.floors || floors, fh, h };
});
for (const L of PLOTS) L.r = Math.max(...L.p.map(q => Math.hypot(q[0] - L.x, q[1] - L.z)));
for (const L of PLOTS) { L.near = PLOTS.filter(o => o !== L && Math.hypot(o.x - L.x, o.z - L.z) < o.r + L.r + 9);
  L.edges = L.p.map((a, i) => { const b = L.p[(i + 1) % L.p.length], len = Math.hypot(b[0] - a[0], b[1] - a[1]), n = [(b[1] - a[1]) / len, -(b[0] - a[0]) / len], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; if (within(L.p, m[0] + n[0] * .05, m[1] + n[1] * .05)) { n[0] = -n[0]; n[1] = -n[1]; }
    // the street in front, looked for straight out from the wall
    let rd = 99, cls = ''; for (let d = 1; d < 26; d += 1.5) { const q = near(m[0] + n[0] * d, m[1] + n[1] * d); if (q.d < .4) { rd = d; cls = q.s.k; break; } } let gap = 99; for (const o of L.near) if (o.id !== 5 || L.id !== 317) for (let d = .4; d < 12; d += .8) if (within(o.p, m[0] + n[0] * d, m[1] + n[1] * d)) { gap = Math.min(gap, d); break; }
    if (gap < rd) { rd = 99; cls = ''; } return { a, b, len, n, m, rd, cls, gap }; });
  const w = { t: 0, s: 0, r: 4, v: 9, k: 14 }; let best = null; for (const e of L.edges) { e.score = e.cls && e.len > 3 ? e.rd + w[e.cls] - Math.min(12, e.len) * .3 : 99; if (!best || e.score < best.score) best = e; } if (best.score > 98) best = [...L.edges].sort((a, b) => Math.min(b.gap, 12) + b.len * .3 - Math.min(a.gap, 12) - a.len * .3)[0]; best.front = 1; L.front = best;
}
export const byId = new Map(PLOTS.map(L => [L.id, L]));
// Bella is walked into, so her walls are laid by the room itself; the mosque stands inside its own court
const [B, M] = [byId.get(0), byId.get(5)]; void B;
for (const L of PLOTS) if (L.kind !== 'bella' && L.kind !== 'mosque') ring(L.p, L.h);
/** Al Shurah mosque. Its shape was worked out from two photographs of December 2024 together with the open map: sizes in metres east (e) and north (n) of the hall's south-west corner. It is turned some 25 degrees from the street, to face the way of prayer; only the low women's room in front stands square to the street. */
const MO = [-78.8, 2.5], ME = [.4163, .9092], MN = [.9092, -.4163]; export const masjid = (e, n) => [MO[0] + e * ME[0] + n * MN[0], MO[1] + e * ME[1] + n * MN[1]];
/** e0, e1, n0, n1, underside of the moulding */
export const MOSQUE = { hall: [0, 24.6, 0, 22.2, 6.9], stone: [12, 24.6, -9, 0, 5.35], entry: [9.6, 19.6, 22.2, 31, 5.35], side: [19.6, 24.6, 22.2, 29, 5.35], niche: [-1.78, 0, 7.8, 14, 5.35], women: [-81.5, -75.8, 8.3, 16, 3.56], minaret: [16.2, 24.1, 1.13], bay: [-1.78, 10.9, 2.1], porch: [8, 19.6, 31, 33, 1.04], over: .37 };
{ const q = MOSQUE, R = ([a, c, e, f], h) => ring([[a, e], [c, e], [c, f], [a, f]].map(v => masjid(...v)), h), [be, bn, br] = q.bay; for (const k of ['hall', 'stone', 'entry', 'side', 'niche']) R(q[k], q[k][4] + 1.6); R(q.porch, 1.04); R([8, 9.6, 22.2, 31], 1.04); R([-.4, 0, 2.6, 5.45], 4); R([-.4, 0, 16.3, 19.1], 4); R([-1.25, -.4, 2.7, 4.3], .6); ring(Array.from({ length: 13 }, (_, i) => masjid(be - Math.sin(i * PI / 12) * br, bn - Math.cos(i * PI / 12) * br)), 5.6); const [a, c, e, f, h] = q.women; ring([[a, e], [c, e], [c, f], [a, f]], h + 1.6); wall([-80.4, 16], [-80.4, 17.1], .2, 2); }
/** raised beds with low palms and flowers in front of the west wall: e, n, length, width */
export const BEDS = [[-6.4, 15.6, 4.6, 2.6], [-6.9, 21.2, 4.2, 2.3], [-7.0, 26.4, 3.8, 2.2], [-6.6, 31.2, 3.2, 2]]; for (const [e, n, l, w] of BEDS) ring(Array.from({ length: 12 }, (_, i) => masjid(e + Math.cos(i * PI / 6) * w / 2, n + Math.sin(i * PI / 6) * l / 2)), .5);
export const STOP = [-88.6, -17.7]; post(...STOP, .06);
/** boundary walls of the homes: a ring set out from the house towards its streets and halfway to its neighbours, with a car gate and a door gate */
export const YARDS = [];
{ const homes = PLOTS.filter(L => L.kind === 'villa' || L.kind === 'twin'), take = homes.map(L => { let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (const [x, z] of L.p) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); z0 = Math.min(z0, z); z1 = Math.max(z1, z); } return { L, x0, x1, z0, z1 }; });
  const clear = (q, side) => { let g = 3.2; const o = { x0: q.x0, x1: q.x1, z0: q.z0, z1: q.z1 }; for (; g > .5; g -= .3) { const s = { ...o }; s[side] += side.endsWith('0') ? -g : g; let ok = 1; for (let i = 0; i <= 8 && ok; i++) { const u = i / 8, x = side[0] === 'x' ? s[side] : s.x0 + (s.x1 - s.x0) * u, z = side[0] === 'z' ? s[side] : s.z0 + (s.z1 - s.z0) * u; if (near(x, z).d < 1.6) ok = 0; for (const n of q.L.near) if (ok && (within(n.p, x, z) || n.p.some((a, k) => toSeg(x, z, a, n.p[(k + 1) % n.p.length])[0] < 1.1))) ok = 0; } if (ok) return g; } return .35; };
  for (const q of take) { const g = {}; for (const s of ['x0', 'x1', 'z0', 'z1']) g[s] = clear(q, s); const Y = { L: q.L, id: q.L.id, x0: q.x0 - g.x0, x1: q.x1 + g.x1, z0: q.z0 - g.z0, z1: q.z1 + g.z1 }; YARDS.push(Y); }
  // a wall between two yards is one wall: pull back whichever overlaps
  for (const A of YARDS) for (const B2 of YARDS) if (A !== B2 && A.x0 < B2.x1 && A.x1 > B2.x0 && A.z0 < B2.z1 && A.z1 > B2.z0) { const ox = Math.min(A.x1, B2.x1) - Math.max(A.x0, B2.x0), oz = Math.min(A.z1, B2.z1) - Math.max(A.z0, B2.z0); if (ox < oz) { if (A.x0 < B2.x0) { const m = (Math.max(...A.L.p.map(p => p[0])) + Math.min(...B2.L.p.map(p => p[0]))) / 2; A.x1 = m; B2.x0 = m; } } else if (A.z0 < B2.z0) { const m = (Math.max(...A.L.p.map(p => p[1])) + Math.min(...B2.L.p.map(p => p[1]))) / 2; A.z1 = m; B2.z0 = m; } }
  for (const Y of YARDS) { const r = rng(Y.L.seed + 5), C = [[Y.x0, Y.z0], [Y.x1, Y.z0], [Y.x1, Y.z1], [Y.x0, Y.z1]], n = Y.L.front.n; Y.h = r.r(1.9, 2.7); Y.sides = C.map((a, i) => { const b = C[(i + 1) % 4], N = [[0, -1], [1, 0], [0, 1], [-1, 0]][i]; return { a, b, n: N, len: Math.hypot(b[0] - a[0], b[1] - a[1]), dot: N[0] * n[0] + N[1] * n[1] }; });
    const f = Y.sides.reduce((a, b) => b.dot > a.dot ? b : a); f.front = 1; const car = r.r(3.4, 4.2), door = 1.15, flip = r() < .5, u0 = r.r(1.2, 2.2); f.gate = flip ? [f.len - u0 - car, f.len - u0] : [u0, u0 + car]; const d0 = flip ? f.gate[0] - r.r(2, 3.5) - door : f.gate[1] + r.r(2, 3.5); f.door = [d0, d0 + door]; Y.open = r() < .16;
    for (const s of Y.sides) { const at = u => [s.a[0] + (s.b[0] - s.a[0]) * u / s.len, s.a[1] + (s.b[1] - s.a[1]) * u / s.len]; if (s.gate && Y.open) { wall(at(0), at(s.gate[0]), .2, Y.h); wall(at(s.gate[1]), at(s.len), .2, Y.h); } else wall(s.a, s.b, .2, Y.h); } }
}
/** paved forecourts where cars stand nose-in: a rectangle in front of a wall, out to the tarmac */
export const COURTS = [];
{ const no = new Set(['villa', 'twin', 'hut', 'mosque', 'bella', 'shed']); for (const L of PLOTS) { if (no.has(L.kind)) continue; const r = rng(L.seed + 11); for (const e of L.edges) { if (!e.cls || e.len < 7 || e.rd < 3.5 || e.rd > 22) continue; if (!e.front && !(e.cls === 't' || r() < .4)) continue; COURTS.push({ L, e, d: Math.min(e.rd - .3, 13), mat: L.id === 300 || L.id === 301 ? 'red' : L.kind === 'work' || L.kind === 'yard' ? r.pick(['concrete', 'dirt', 'concrete']) : r.pick(['grey', 'red', 'grey', 'mix', 'concrete']) }); } } }
export { WAYS };
