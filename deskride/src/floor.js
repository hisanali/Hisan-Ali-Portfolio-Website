// Down off the desk: the ways to the floor and what stands on it. Fetched after the workstation; like world.js, one description for
// both picture and physics. `look` tells room.js what a thing is made of. World axes; y is measured from the desk top, H from the floor.
// It is handed world.js instead of importing it, so that the first download stays a single file.
export function layout({ bound, boxPts, cable, FLOOR: F, free, put, ROOM, tall }) {
const { sin, cos, asin, abs, max, min, exp, sqrt, PI, hypot } = Math, clamp = (v, a, b) => v < a ? a : v > b ? b : v;

let stage = 2; const made = [], add = (p, look) => { p.look = look; p.late = stage; bound(p); made.push(p); return p; };
// A box from its top face down. a, c half sizes; h its height
const box = (name, look, x, top, z, a, h, c, o = {}) => add(put('box', { a, b: h / 2, c, r: o.r ?? 0.15 }, x, top - h / 2, z, { yaw: o.yaw || 0, mu: o.mu ?? 0.8, name, reach: hypot(a, h / 2, c) + 0.1 }), look);
const bar = (name, look, a, b, r, mu = 0.6) => { const d = b.map((v, i) => v - a[i]), l = hypot(...d); return add(put('bar', { dx: d[0], dy: d[1], dz: d[2], len2: l * l, r }, ...a, { mu, name, reach: l + r }), look); };
const cyl = (name, look, x, y, z, r, h, mu = 0.6) => add(put('cyl', { r, h }, x, y - h / 2, z, { mu, name, reach: hypot(r, h) + 0.1 }), look);
const curve = (k, n = 5) => { const out = []; for (let i = 0; i < k.length - 1; i++) { const a = k[max(0, i - 1)], b = k[i], c = k[i + 1], d = k[min(k.length - 1, i + 2)]; for (let j = 0; j < n; j++) { const t = j / n; out.push(b.map((_, h) => 0.5 * (2 * b[h] + (c[h] - a[h]) * t + (2 * a[h] - 5 * b[h] + 4 * c[h] - d[h]) * t * t + (3 * b[h] - a[h] - 3 * c[h] + d[h]) * t * t * t))); } } out.push(k[k.length - 1]); return out; };
const wires = [];
const wire = (name, r, k, look = 'black') => { const p = curve(k); for (const q of p) if (q[1] < -20) q[1] = max(q[1], F + r); wires.push({ p, r, look }); for (let i = 0; i < p.length - 1; i++) bar(name, null, p[i], p[i + 1], r, 0.85); };

// A board from an edge at height `hi` down to `lo`. (x, z) is the middle of the edge, yaw the way down. Its underside rests on the edge and its lower corner on the surface below.
const boards = [];
function board(name, look, x, z, yaw, hi, lo, L, w, t, o = {}) {
  const e = o.e ?? 0.6, th = asin((hi - lo) / (L - e)), c = cos(th), s = sin(th), run = (L - e) * c, k = -run + L / 2 * c + t / 2 * s, cx = -k; // along the way down, from the edge
  const p = add(put('box', { a: L / 2, b: t / 2, c: w, r: 0.12 }, x + cos(yaw) * cx, lo + L / 2 * s + t / 2 * c + 0.01, z - sin(yaw) * cx, { yaw, pitch: -th, mu: o.mu ?? 0.86, name, reach: hypot(L / 2, w, t) }), look); boards.push({ p, x, z, yaw, hi, lo, run, th }); return p;
}
const STOOL = { x: 205, z: 32, a: 21, top: -40 }, A = { x: 205, z: 98.5, a: 20, top: F + 22.5 }, B = { x: 141, z: 106, a: 20, top: F + 11.5 };
board('plank', 'pine', 94, 32, 0, 0, STOOL.top, 104, 11, 1.4);
board('slat', 'pine', 93.35, 32, PI, 1.2, 0, 10, 11, 0.3, { e: 0 }); // butted against the plank's end, tops level: low cars get on, and nothing catches on the way back
box('stool', 'beech', STOOL.x, STOOL.top, STOOL.z, STOOL.a, 2.6, STOOL.a, { r: 0.5, mu: 0.85 });
for (const i of [-1, 1]) { for (const j of [-1, 1]) box('stool leg', 'beech', STOOL.x + i * 17.4, STOOL.top - 2.62, STOOL.z + j * 17.4, 1.7, STOOL.top - 2.62 - F, 1.7, { r: 0.4 });
  bar('stool rail', 'beech', [STOOL.x - 15.7, F + 13, STOOL.z + i * 17.4], [STOOL.x + 15.7, F + 13, STOOL.z + i * 17.4], 0.95); bar('stool rail', 'beech', [STOOL.x + i * 17.4, F + 18, STOOL.z - 15.7], [STOOL.x + i * 17.4, F + 18, STOOL.z + 15.7], 0.95); }
board('board', 'oak', 209, STOOL.z + STOOL.a, -PI / 2, STOOL.top, A.top, 32, 11, 1.2);
const pile = (P, list) => { let y = P.top; list.forEach(([h, a, c, yaw, col, dx = 0, dz = 0], i) => { box('books', { book: col, title: i }, P.x + dx, y, P.z + dz, a, h - 0.02, c, { yaw, r: 0.14, mu: 0.88 }); y -= h; }); };
pile(A, [[4.2, 20, 20, 0, 0x2f5a5c], [5, 20.4, 19, 0.05, 0xc4562b, 0.6, 0.5], [3.6, 19, 20.4, -0.04, 0xe0d6c0, -0.4, 0], [5.1, 20.6, 20, 0.03, 0x33373d, 0, 0.6], [4.6, 20.8, 20.4, -0.02, 0x7a3226]]);
board('board', 'pine', A.x - A.a, 106, PI, A.top, B.top, 30, 11, 1.2);
pile(B, [[3.7, 20, 20, 0, 0xb98a2f], [4.2, 20.2, 19.4, -0.05, 0x3f5d3c, 0.4], [3.6, 20.8, 20.4, 0.03, 0xd8cfc0]]);
board('board', 'oak', B.x - B.a, B.z, PI, B.top, F, 32, 11, 1.2);
board('slat', 'pine', 121.75, 106, 0, B.top + 0.88, B.top, 10, 9, 0.3, { e: 0 });

// The steep way: three drawers pulled out like stairs, papers and jumpers in them, a board from each to the next.
const DRAWERS = { x: -41, a: 19, z: 46, list: [[-4.4, 70], [-21.4, 97], [-38.4, 124]] };
box('drawers', 'paint', DRAWERS.x, -3.22, -3, DRAWERS.a, -3.22 - F, 49, { r: 0.3 });
DRAWERS.list.forEach(([y, z], i) => {
  const n = z - 1.6 - 46.05; box('drawer', { fill: i }, DRAWERS.x, y, 46.05 + n / 2, 17.4, 13.6, n / 2, { r: 0.3, mu: 0.92 });
  for (const s of [-1, 1]) box('drawer', 'ply', DRAWERS.x + s * 18.02, y + 0.5, 46.05 + n / 2, 0.6, 14.6, n / 2, { r: 0.1 }); box('drawer front', 'paint', DRAWERS.x, y + 0.6, z - 0.78, 19, 15.6, 0.78, { r: 0.25 }); add(put('ball', { r: 1.25 }, DRAWERS.x, y - 8, z + 1.1, { mu: 0.5, name: 'knob', reach: 1.3 }), 'brass');
  const q = DRAWERS.list[i + 1]; board('steep board', i & 1 ? 'pine' : 'oak', DRAWERS.x, z, -PI / 2, y + 0.6, q ? q[0] : F, q ? 30.2 : 63, 7.5, 1.1, { mu: 1.0 });
});
box('paper', { ream: 1 }, DRAWERS.x, -3.0, 55.9, 12, 1.38, 5.6, { mu: 0.95, r: 0.08, yaw: 0.02 }); box('paper', { ream: 2 }, DRAWERS.x + 0.6, -1.5, 53.1, 10.6, 1.48, 2.75, { mu: 0.95, r: 0.08 });

// Under the desk
for (const z of [-50, 44]) box('desk leg', 'steel', 90, -3.22, z, 2.2, -3.22 - F, 2.2, { r: 0.3 });
const PC = { x: 74.5, z: -26, a: 10.5, c: 22, h: 45, y: F + 1.5 };
box('computer', 'pc', PC.x, PC.y + PC.h, PC.z, PC.a, PC.h, PC.c, { r: 0.4 }); for (const i of [-1, 1]) for (const j of [-1, 1]) box('computer foot', 'rubber', PC.x + i * 8, F + 1.5, PC.z + j * 18, 1.4, 1.48, 2, { r: 0.2, mu: 1 });
const STRIP = { x: 16, z: -37 }; box('power strip', 'white', STRIP.x, F + 3.6, STRIP.z, 17, 3.6, 2.7, { r: 0.4, mu: 0.8 });
const plugs = [-11, -4, 3].map((d, i) => { box('plug', ['black', 'white', 'black'][i], STRIP.x + d, F + 6.2, STRIP.z, 1.7, 2.6, 1.9, { r: 0.35 }); return STRIP.x + d; });
box('adapter', 'black', 41, F + 3.1, -13, 5.6, 3.1, 2.9, { r: 0.4, yaw: 0.5, mu: 0.85 });
const r = 0.36, y = F + r;
wire('cable', r, [[plugs[0], F + 5.4, STRIP.z + 2.1], [plugs[0] - 0.5, F + 4.4, -31.6], [3, y, -28], [-5, y, -20], [-4, y, -8], [8, y, -4], [17, y, -12], [26, y, -17], [35.7, F + 1.6, -15.9]]);
wire('cable', r, [[46.3, F + 1.6, -10.1], [51, y, -7], [57, y, -14], [56, y, -30], [60, y, -45], [68, y, -51.6], [74, F + 5, -52], [76, F + 14, -49], [76, F + 15, -48.2]]);
wire('cable', r, [[plugs[2], F + 5.4, STRIP.z + 2.1], [plugs[2] + 1, F + 4.2, -31.8], [24, y, -27], [36, y, -30], [44, y, -40], [38, y, -50], [18, y, -55.6], [4, F + 1.2, -56.5], [1, F + 14, -56.6], [0, -20, -56.6], [0, -4, -56.6], [0, 1.5, -56.55]]);
wire('cable', r, [[STRIP.x - 17.4, F + 1.9, STRIP.z], [-5, F + 1, -38], [-11, y, -44], [-14, F + 1, -52], [-14, F + 14, -55.4], [-14, F + 20, -56.7]], 'white');
{ const e = cable[cable.length - 1]; wire('cable', 0.19, [e, [27, -24, -56.8], [40, -44, -56.6], [58, -49, -55], [70, -45, -51], [72, -44, -48.2]]); }

// The chair, a little turned away
const CHAIR = { x: 30, z: 107, yaw: 0.35, r: 30 };
cyl('chair', 'chrome', CHAIR.x, F + 10.4, CHAIR.z, 4.7, 5.6, 0.5); cyl('chair', 'black', CHAIR.x, F + 19, CHAIR.z, 2.9, 13, 0.5); cyl('chair', 'chrome', CHAIR.x, F + 25, CHAIR.z, 1.7, 36, 0.5); box('chair', 'black', CHAIR.x, F + 44.6, CHAIR.z, 9, 3.1, 11, { yaw: CHAIR.yaw });
const castors = [];
for (let i = 0; i < 5; i++) { const a = CHAIR.yaw + i / 5 * 2 * PI, c = cos(a), s = sin(a), q = [CHAIR.x + c * CHAIR.r, CHAIR.z + s * CHAIR.r], yaw = a * 2.3 + i * 1.7; bar('chair', 'chrome', [CHAIR.x + c * 5, F + 10.6, CHAIR.z + s * 5], [q[0], F + 8.6, q[1]], 1.55, 0.5); castors.push({ x: q[0], z: q[1], yaw });
  for (const k of [-1, 1]) add(put('disc', { r: 2.75, w: 0.85 }, q[0] + sin(yaw) * k * 1.35, F + 2.75, q[1] + cos(yaw) * k * 1.35, { yaw, mu: 0.8, name: 'chair wheel', reach: 3 }), 'castor'); cyl('chair wheel', 'black', q[0], F + 5, q[1], 0.5, 2.2); }
const SEAT = { y: F + 44.62, r: 24 }; // cushion and back are drawn far above any truck; the camera must know them
{ const p = cyl('chair seat', { seat: 1 }, CHAIR.x, SEAT.y + 4, CHAIR.z, SEAT.r, 8); p.high = true; }

// The rug: deep pile, its near edge pushed up into folds
const RUG = { x0: -20, x1: 160, z0: 180, z1: 300, h: 0.7 };
const bump = (v, w) => exp(-(v * v) / (2 * w * w));
function rugTop(x, z) { return RUG.h + 3.3 * bump(z - 187 - 1.6 * sin(x * 0.06), 2.5) * (0.28 + 0.72 * bump(x - 45, 26) + 0.55 * bump(x - 128, 14)) + 2.2 * bump(z - 198 - 2.2 * sin(x * 0.045 + 1), 2.7) * bump(x - 60, 34) + 0.25 * sin(x * 0.11) * sin(z * 0.09 + 1); }
{ const a = (RUG.x1 - RUG.x0) / 2, c = (RUG.z1 - RUG.z0) / 2, s = { a, c, sdf(s, x, y, z) { const d = max(abs(x) - a, abs(z) - c) + 0.35, v = (y - (y > 6 ? 5 : rugTop(x + 70, z + 240))) * 0.72 + 0.35; return hypot(max(d, 0), max(v, 0)) + min(max(d, v), 0) - 0.35; } };
  const p = add(put('rug', s, 70, F, 240, { mu: 1.0, name: 'rug', reach: hypot(a, c) + 5 }), { rug: 1 }); p.ext = [a, 5, c]; p.drag = 1; }
const CASE = { x: -146.5, z: 112, a: 13.4, c: 78, top: 122 }; // its second shelf has been cleared, from S0 up to S1
const S0 = F + 39.97, S1 = F + 68.73; box('bookcase', 'case', CASE.x, S0, CASE.z, CASE.a, S0 - F, CASE.c, { r: 0.2 }); box('bookcase', 'case', CASE.x, CASE.top, CASE.z, CASE.a, CASE.top - S1, CASE.c, { r: 0.2 }); box('bookcase', 'case', -159.4, S1, CASE.z, 0.5, S1 - S0, CASE.c, { r: 0.05 });
for (const s of [-1, 0, 1]) box('bookcase', 'case', CASE.x + 0.5, S1, CASE.z + s * (CASE.c - 1.2), CASE.a - 0.5, S1 - S0, 1.2, { r: 0.2 });
const LAMP2 = { x: 208, z: 296 }; cyl('floor lamp', 'black', LAMP2.x, F + 1, LAMP2.z, 13, 1.96); cyl('floor lamp', 'steel', LAMP2.x, F + 72, LAMP2.z, 1.1, 140);
const PALM = { x: 212, z: 212 }; cyl('big pot', 'pot', PALM.x, F + 15, PALM.z, 17, 29.9);
box('magazine', { mag: 1 }, -92, F + 0.62, 96, 10.5, 0.6, 14, { yaw: 0.5, r: 0.1, mu: 0.62 });

// Things that have rolled off the desk before you
const round = (name, r, m, x, z, look, grip = 0.5) => { const p = add(put('ball', { r }, x, F + r + (look.on || 0), z, { mu: 0.8, name, reach: r + 0.05 }), look), I = 0.4 * m * r * r * (look.hollow ? 1.5 : 1); return free(p, m, [I, I, I], [0, 0, 0], [[0, 0, 0]], grip); };
round('marble', 0.8, 5.4, 8, 62, { glass: 0x3b7fa8 }); round('marble', 0.8, 5.4, 52, 10, { glass: 0xc4562b }); round('marble', 1.1, 13, -98, 150, { glass: 0x4f8f5c });
round('paper ball', 3.1, 5, -8, 36, { crumple: 1, hollow: 1 }, 0.8); round('paper ball', 2.7, 4, 118, 60, { crumple: 2, hollow: 1 }, 0.8); round('paper ball', 3.3, 5, -112, 40, { crumple: 3, hollow: 1 }, 0.8);
for (const [i, x, z, R] of [[0, 30, -46, 1.7], [1, -12, -20, 1.4], [2, 58, 36, 1.5], [3, 48, -48, 1.9]]) round('dust', R, 1.2, x, z, { dust: i, hollow: 1 }, 0.9);
for (const [i, x, z, yaw] of [[6, 40, 22, 0.4], [7, -86, 120, 1]]) { const p = add(put('box', { a: 1.25, b: 1.25, c: 1.25, r: 0.1 }, x, F + 1.25, z, { yaw, mu: 0.8, name: 'block', reach: 2.18 }), { block: i }); p.tag = i; free(p, 11, [11.5, 11.5, 11.5], [0, 0, 0], boxPts(1.25, 1.25, 1.25), 0.5); delete p.ext; }

const placed = made; tall.push(...made.filter(p => !p.free && /stool$|books|drawer|leg|computer$|seat|plank|^chair$|bookcase|big pot|floor lamp/.test(p.name)));
return { kit: { add, bar, board, box, curve, cyl, round, wire, stage: n => { stage = n; return made.length; } }, S0, S1, ROOM, wires, boards, STOOL, DRAWERS, PC, STRIP, plugs, CHAIR, castors, SEAT, RUG, rugTop, CASE, LAMP2, PALM, placed, A, B };
}
