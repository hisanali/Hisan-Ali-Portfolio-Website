// The world as numbers: one height field and one list of solid things, shared by feet, tyres, traffic, the camera and the scenery.
// +x runs east along the corniche, -z is the sea, +z inland. Metres. No renderer in here.
import { rng } from './build-rng.js';
export const STAIR = { x0: 10.4, x1: 14, z0: -3.4, z1: 1.4, n: 10, run: .36, rise: .15 };
export const TERRACE = { x0: 14, x1: 24, z0: -5, z1: 3, y: 1.5 };
export const RAMP = { x0: 24, x1: 36, z0: -3.4, z1: 1.4 };
export const CURB = { z0: 5, z1: 12, y: -.14 };
export const STREET = { x0: -250, x1: 250 }, FRONT = 18; // building line on the town side
export const BEACH = { x0: 84, x1: 246, z0: -44, z1: -5.4 };
export const LIMIT = { x0: -908, x1: 960, z0: -61.5, z1: 880 };
/** every stretch of open sand; the first is the harbour one */
export const BEACHES = [BEACH, { x0: -688, x1: -462, z0: -44, z1: -5.4 }];
const ins = (r, x, z) => x >= r.x0 && x <= r.x1 && z >= r.z0 && z <= r.z1;

// ---- a coarse grid, so asking about one spot never looks at the whole city
const CELL = 24, grid = new Map(), key = (a, b) => a * 4096 + b, G = v => Math.floor(v / CELL) + 2048, NONE = { flat: [], box: [], post: [] };
const at = (x, z) => grid.get(key(G(x), G(z))) || NONE, owned = new Map();
function put(kind, o, x0, x1, z0, z1, owner) { for (let a = G(x0); a <= G(x1); a++) for (let b = G(z0); b <= G(z1); b++) { const k = key(a, b); let c = grid.get(k); if (!c) grid.set(k, c = { flat: [], box: [], post: [] }); c[kind].push(o); } if (owner) { if (!owned.has(owner)) owned.set(owner, new Set()); owned.get(owner).add(o); } return o; }
/** a level or sloping patch: {x0,x1,z0,z1,y} or with {y1,axis} rising along x or z. `road` marks tarmac; later patches win. */
export const patch = (r, owner) => put('flat', r, r.x0, r.x1, r.z0, r.z1, owner);
export const road = (x0, x1, z0, z1, owner, y = CURB.y) => patch({ x0, x1, z0, z1, y, road: 1 }, owner);
/** something solid; h is its top, so the camera can look over low walls */
export const box = (x0, x1, z0, z1, h = 9, owner, y = 0) => put('box', { x0, x1, z0, z1, h, y }, x0 - 1.4, x1 + 1.4, z0 - 1.4, z1 + 1.4, owner);
export const post = (x, z, r, owner) => put('post', { x, z, r }, x - r - 1.4, x + r + 1.4, z - r - 1.4, z + r + 1.4, owner);
export function release(owner) { const s = owned.get(owner); if (!s) return; for (const c of grid.values()) for (const k of ['flat', 'box', 'post']) if (c[k].some(o => s.has(o))) c[k] = c[k].filter(o => !s.has(o)); owned.delete(owner); }
/** things that move: {x,z,yaw,hw,hl} for vehicles, {x,z,r} for people */
export const MOVING = new Set();
/** shaped land outside the level city: each is {x0,x1,z0,z1,y(x,z)} */
export const LAND = BEACHES.map(B => ({ ...B, y: (x, z) => { const d = -5.4 - z, e = Math.min(1, Math.max(0, Math.min(x - B.x0, B.x1 - x) / 3)); return e * (-.02 - Math.max(0, d - .5) * .048 + .035 * Math.sin(x * .31 + z * .2) * Math.min(1, d / 4)); }, sand: 1 }));

const slope = (r, x, z) => r.f ? r.f(x, z) : r.axis === 'x' ? r.y + (r.y1 - r.y) * (x - r.x0) / (r.x1 - r.x0) : r.axis === 'z' ? r.y + (r.y1 - r.y) * (z - r.z0) / (r.z1 - r.z0) : r.y;
export function height(x, z) {
  if (x > 10 && x < 37 && z < 3.2) {
    if (ins(STAIR, x, z)) return Math.min(STAIR.n, Math.floor((x - STAIR.x0) / STAIR.run + 1e-6) + 1) * STAIR.rise;
    if (ins(TERRACE, x, z)) return TERRACE.y;
    if (ins(RAMP, x, z)) return TERRACE.y * (RAMP.x1 - x) / (RAMP.x1 - RAMP.x0);
  }
  const f = at(x, z).flat; for (let i = f.length - 1; i >= 0; i--) if (ins(f[i], x, z)) return slope(f[i], x, z);
  for (const l of LAND) if (ins(l, x, z)) return l.y(x, z);
  return 0;
}
export const surface = (x, z) => { const f = at(x, z).flat; for (let i = f.length - 1; i >= 0; i--) if (ins(f[i], x, z)) return f[i].f ? f[i].f(x, z) < -.05 ? 'road' : 'pave' : f[i].road ? 'road' : f[i].kind || 'pave'; for (const l of LAND) if (ins(l, x, z)) return l.sand ? 'sand' : l.road?.(x, z) ? 'road' : 'earth'; return 'pave'; };
export function normal(x, z) {
  if (onStairs(x, z)) return [0, 1, 0]; const h = height(x, z), e = .12, a = height(x + e, z), b = height(x - e, z), c = height(x, z + e), d = height(x, z - e);
  let sx = Math.abs(a - h) > Math.abs(b - h) ? (h - b) / e : (a - h) / e, sz = Math.abs(c - h) > Math.abs(d - h) ? (h - d) / e : (c - h) / e; if (Math.abs(sx) > .7) sx = 0; if (Math.abs(sz) > .7) sz = 0; // an edge is not a slope
  const l = Math.hypot(sx, 1, sz); return [-sx / l, 1 / l, -sz / l];
}
export const onStairs = (x, z, m = 0) => x > STAIR.x0 - m && x < STAIR.x1 + m && z > STAIR.z0 && z < STAIR.z1;
/** Move a landing ball-of-foot to where a whole shoe fits on one tread, or fully before/after a kerb edge. */
export function foothold(x, z, fx, fz) {
  const s = STAIR;
  if (z > s.z0 && z < s.z1 && x > s.x0 - .3 && x < s.x1 + .3 && Math.abs(fx) > .35) {
    const k = Math.floor((x - s.x0) / s.run), edge = s.x0 + k * s.run;
    if (k >= 0 && k < s.n) return [edge + s.run * .5 + (fx > 0 ? .06 : -.08), z];
    if (k < 0) return [fx > 0 ? Math.min(x, s.x0 - .12) : Math.min(x, s.x0 - .24), z];
    return [fx > 0 ? Math.max(x, s.x1 + .2) : Math.max(x, s.x1 + .1), z];
  }
  for (const r of at(x, z).flat) {
    if (r.f) continue;
    if (x < r.x0 - .3 || x > r.x1 + .3 || z < r.z0 - .3 || z > r.z1 + .3) continue;
    for (const [ax, e, low] of [[1, r.z0, 1], [1, r.z1, -1], [0, r.x0, 1], [0, r.x1, -1]]) {
      const p = ax ? z : x, f = ax ? fz : fx, d = p - e; if (Math.abs(d) > .2) continue;
      const A = ax ? height(x, e - .05) : height(e - .05, z), B = ax ? height(x, e + .05) : height(e + .05, z); if (Math.abs(A - B) < .05) continue; // flush: no edge here
      const lowSide = A < B ? -1 : 1, set = v => ax ? [x, v] : [v, z];
      if (Math.abs(f) > .4) { const g = Math.sign(f); if (d * g > -.11 && d * g < .19) return set(e + g * (d * g < .04 ? -.11 : .19)); } // ball sits .09 behind the toe tip and .17 in front of the heel
      else if (Math.abs(d) < .10) return set(e - lowSide * .10); // walking along a kerb: keep the whole shoe on top
    }
  }
  return [x, z];
}
const B = (...a) => box(...a);
for (const [a, b, c, d] of [[14, 24, -5.6, -4.75], [14, 24, 2.75, 3.4], [10.2, 14, -3.75, -3.3], [10.2, 14, 1.3, 1.75], [24, 36.2, -3.75, -3.3], [24, 36.2, 1.3, 1.75], [13.75, 14.3, -5, -3.3], [13.75, 14.3, 1.3, 3], [23.7, 24.25, -5, -3.3], [23.7, 24.25, 1.3, 3]]) B(a, b, c, d, 2.3); // parapets
for (const [z0, z1] of [[-4.75, -4.28], [2.28, 2.75]]) { B(15.9, 18.1, z0, z1, 1.95); B(19.9, 22.1, z0, z1, 1.95); } for (const x of [15.1, 22.9]) for (const z of [-4.38, 2.38]) post(x, z, .26);
// ---- the corniche, 500 m of it
road(-258, 258, CURB.z0, CURB.z1);
export const BAYS = [[-206, -164], [-118, -76], [-34, 8], [58, 100], [142, 184]]; // parking pockets on the town side
for (const [a, b] of BAYS) road(a, b, CURB.z1, CURB.z1 + 2.6);
export const CROSS = [-140, -48, 44, 122, 204]; // zebra crossings, with kerbs dropped flush for wheels
for (const x of CROSS) { patch({ x0: x - 1.8, x1: x + 1.8, z0: CURB.z0 - 1.3, z1: CURB.z0, y: 0, y1: CURB.y + .015, axis: 'z', kind: 'pave' }); patch({ x0: x - 1.8, x1: x + 1.8, z0: CURB.z1, z1: CURB.z1 + 1.3, y: CURB.y + .015, y1: 0, axis: 'z', kind: 'pave' }); }
box(-259, BEACH.x0, -6.4, -5.4, .46, 0, -9); box(BEACH.x1, 259, -6.4, -5.4, .46, 0, -9);
/** skiffs drawn up on the sand: kind, x, z, yaw */
export const BEACHED = [['s1', 97, -15.5, .16], ['s0', 101.4, -17, -.05], ['s2', 105.6, -15.8, .10], ['s0', 163, -18, -.22], ['s1', 167.4, -16.4, .05], ['s2', -655, -17, .1], ['s1', -650.6, -18.4, -.06], ['s0', -492, -17.4, .14]];
for (const [, x, z] of BEACHED) box(x - .95, x + .95, z - 3.2, z + 3.6, .5);
export const BENCHES = [], LAMPS = [], PALMS = [[-23, -3.2], [7.2, -4], [39, -3.4]], KIOSK = [-23, 2.5];
{ const r = rng(2024), clear = x => !CROSS.some(c => Math.abs(c - x) < 3); let gap = 0; for (let x = -246; x < 250; x += 16) { if (x > 6 && x < 38) continue; if (clear(x)) LAMPS.push([x, 4.1]); // lamps are set out with a tape; nothing else is
    const e = x + 8 + r.r(-2.6, 2.6), k = r(); if (clear(e) && (k > .16 || gap)) { gap = 0; PALMS.push([e, 3.4 + r.r(-.22, .22)]); if (k > .74) { const q = e + (r() < .5 ? -1 : 1) * r.r(2.4, 3.6); if (clear(q) && Math.abs(q - x) > 1.6 && Math.abs(q - x - 16) > 1.6) PALMS.push([q, 3.4 + r.r(-.22, .22)]); } } else gap = 1;
    const b = x + 3 + r.r(-1.1, 1.3), z = e < BEACH.x0 ? -4.05 : -3.9, u = r(); if (u < .17) continue; BENCHES.push([b, z, +(r() < .68), +(r() < .34)]); if (u > .8) BENCHES.push([b + r.r(2.5, 3.4), z, +(r() < .68), 0]); } }
for (let x = -238; x < 250; x += 16) if (!CROSS.some(c => Math.abs(c - x) < 3) && !BAYS.some(([a, b]) => x > a - 1 && x < b + 1)) LAMPS.push([x, 12.9]);
for (const [x, z] of LAMPS) post(x, z, .13); for (const [x, z] of PALMS) post(x, z, .3);
for (const [x, z] of BENCHES) box(x - .95, x + .95, z - .3, z + .3, .5); box(-24.2, -21.8, 1.6, 3.4, 2.6); for (const x of [-23.8, -23, -22.2]) box(x - .17, x + .17, .91, 1.25, .74);

const out = [0, 0];
/** push a circle out of everything solid */
export function collide(x, z, r = .27, self, y = 0) {
  x = Math.min(LIMIT.x1, Math.max(LIMIT.x0, x)); z = Math.min(LIMIT.z1, Math.max(LIMIT.z0, z));
  for (const l of LAND) if (l.clamp && ins(l, x, z)) { const q = l.clamp(x, z, r); if (q) [x, z] = q; } else if (l.sand && z < -36 && ins(l, x, z)) z = -36;
  for (let n = 0; n < 2; n++) {
    const c = at(x, z);
    for (const b of c.box) {
      if (b.y > 1.9) continue; const px = Math.min(b.x1, Math.max(b.x0, x)), pz = Math.min(b.z1, Math.max(b.z0, z)); let dx = x - px, dz = z - pz; const l = Math.hypot(dx, dz); if (l >= r) continue;
      if (l > 1e-5) { x = px + dx / l * r; z = pz + dz / l * r; }
      else { const e = [x - b.x0, b.x1 - x, z - b.z0, b.z1 - z], m = e.indexOf(Math.min(...e)); if (m === 0) x = b.x0 - r; else if (m === 1) x = b.x1 + r; else if (m === 2) z = b.z0 - r; else z = b.z1 + r; }
    }
    for (const p of c.post) { const dx = x - p.x, dz = z - p.z, l = Math.hypot(dx, dz) || 1e-4; if (l < r + p.r) { x = p.x + dx / l * (r + p.r); z = p.z + dz / l * (r + p.r); } }
    for (const m of MOVING) if (m !== self && !(m.r && self?.hl) && Math.abs(m.x - x) < 5 && Math.abs(m.z - z) < 5) { [x, z] = push(m, x, z, r); }
  }
  return [x, z];
}
/** one moving thing against a circle */
export function push(m, x, z, r) {
  if (m.r) { const dx = x - m.x, dz = z - m.z, l = Math.hypot(dx, dz) || 1e-4, q = r + m.r; return l < q ? [m.x + dx / l * q, m.z + dz / l * q] : [x, z]; }
  const s = Math.sin(m.yaw), c = Math.cos(m.yaw), dx = x - m.x, dz = z - m.z; let a = dx * c - dz * s, b = dx * s + dz * c; // across, along
  const px = Math.min(m.hw, Math.max(-m.hw, a)), pz = Math.min(m.hl, Math.max(-m.hl, b)), l = Math.hypot(a - px, b - pz); if (l >= r) return [x, z];
  if (l > 1e-5) { a = px + (a - px) / l * r; b = pz + (b - pz) / l * r; } else if (m.hw - Math.abs(a) < m.hl - Math.abs(b)) a = Math.sign(a || 1) * (m.hw + r); else b = Math.sign(b || 1) * (m.hl + r);
  return [m.x + a * c + b * s, m.z - a * s + b * c];
}
/** is this point inside something the camera should not enter? */
export function solid(x, y, z) { for (const b of at(x, z).box) if (y < b.h && y > b.y - .1 && x > b.x0 - .12 && x < b.x1 + .12 && z > b.z0 - .12 && z < b.z1 + .12) return true; return y < height(x, z) + .14; }
