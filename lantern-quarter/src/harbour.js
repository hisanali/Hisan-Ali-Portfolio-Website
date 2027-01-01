// The Old Harbour: the way through from Clock Square, the stone quay with its houses and the long warehouse, and the basin where the ship lies.
import { addCollider, BASIN, rng } from './layout.js';
import { buildShip } from './ship.js';
import { tieUp } from './bank.js';

const PI = Math.PI, E = PI / 2, AMBER = 0xffb36c, IRON = 0x24242a, DARK = 0x857b6c, WET = 0x3c4230;
export const shade = (c, k) => ((Math.min(255, (c >> 16) * k) | 0) << 16) | ((Math.min(255, (c >> 8 & 255) * k) | 0) << 8) | (Math.min(255, (c & 255) * k) | 0);
/** Bollards along the edge of the quay: where they stand, and how high a rope goes round them. */
export const BOLLARDS = [100.6, 104.2, 108.4, 114.6, 119.4, 124.6, 128.6].map(z => [-20.05, z]);

export function buildHarbour(h) {
  const { K, scene, building, pave, lantern, wallLamp, solid, camBox, band, lamp, boxes, barrel, sacks } = h, q = rng(90137), pick = a => a[(q() * a.length) | 0], tint = (c, a = 0.86, b = 0.24) => shade(c, a + b * q());
  K.tag = 'harbour';
  /** Where in the picture of the stone one whole block lies, as on the bridge. */
  const cell = (w = 9, t = 9) => { const R = (q() * 8) | 0, C = (q() * 4) | 0, W = Math.min(0.216, w / 3), H = Math.min(0.094, t / 3), u = (C + (R & 1) * 0.5) / 4 + 0.017 + (0.216 - W) * q(), v = R / 8 + 0.0155 + (0.094 - H) * q(); return [u, v, u + W, v + H]; };
  /** A dressed stone with its upper edges worn off. */
  const block = (x0, z0, x1, z1, y0, y1, col, b = 0.022) => {
    const c = [[x0, z1], [x1, z1], [x1, z0], [x0, z0]], i = [[x0 + b, z1 - b], [x1 - b, z1 - b], [x1 - b, z0 + b], [x0 + b, z0 + b]];
    for (let s = 0; s < 4; s++) { const a = c[s], d = c[(s + 1) % 4], e = i[s], f = i[(s + 1) % 4], l = Math.hypot(d[0] - a[0], d[1] - a[1]); K.quad('stone', [a[0], y0, a[1]], [d[0], y0, d[1]], [d[0], y1 - b, d[1]], [a[0], y1 - b, a[1]], cell(l, y1 - y0), col, 0.7); K.quad('stone', [a[0], y1 - b, a[1]], [d[0], y1 - b, d[1]], [f[0], y1, f[1]], [e[0], y1, e[1]], cell(l, b), shade(col, 1.08)); }
    K.quad('stone', [i[0][0], y1, i[0][1]], [i[1][0], y1, i[1][1]], [i[2][0], y1, i[2][1]], [i[3][0], y1, i[3][1]], cell(x1 - x0, z1 - z0), col);
  };

  // ---- houses, left to right as seen from the quay
  const row = (ax, az, bx, bz, D, widths, floors) => { const L = Math.hypot(bx - ax, bz - az), rx = (bx - ax) / L, rz = (bz - az) / L, yaw = Math.atan2(-rz, rx), sum = widths.reduce((a, b) => a + b, 0); let x = 0; widths.forEach((v, i) => { const w = v / sum * L; K.frame(ax + rx * x, 0, az + rz * x, yaw); building(w, floors[i], 'court', yaw, { D, noShop: true }); K.box('brick', 0.012, 0, 0.012 - D, w - 0.024, 3.7, D - 0.024, 0x9a8478, { skip: 'fb', ao: 0.6 }); x += w; }); };
  row(-29.5, 97.9, -21, 97.9, 4.4, [1, 1.1], [3, 4]); row(-29.5, 87.6, -29.5, 93.4, 8.4, [1], [3]);
  row(-21, 99, -3.5, 99, 3.5, [5.6, 6.2, 5.7], [4, 3, 4]); K.frame(-3.5, 0, 99); building(7, 4, 'court', 0, { pass: [1.5, 5.5], D: 3.5, noShop: true }); row(3.5, 99, 24, 99, 3.5, [6.6, 7.2, 6.7], [3, 4, 3]);
  row(24, 99, 24, 113, 7, [6.8, 7.2], [4, 3]); row(-8, 130, -21, 130, 7, [6.2, 6.8], [3, 4]);

  // ---- the passage under the houses: brick sides on a stone foot, a boarded ceiling on beams, and two lamps hung from them
  K.frame(0, 0, 0); for (const s of [-1, 1]) { K.push(s * 2, 0, 95.5, -s * E); K.wall('brick', -3.3, 0.6, 3.3, 2.96, 0, 0x8f7c70, 0.4, 0.8); for (let x = -3.3; x < 3.85; x += 1.1) for (let j = 0; j < 2; j++) { const a = Math.max(-3.3, x - j * 0.5), b = Math.min(3.3, x - j * 0.5 + 1.1); if (b - a > 0.1) K.quad('stone', [a, j * 0.3, 0.04], [b, j * 0.3, 0.04], [b, j * 0.3 + 0.3, 0.04], [a, j * 0.3 + 0.3, 0.04], cell(b - a, 0.3), tint(DARK), j ? 0.85 : 0.6); } K.quad('stone', [-3.3, 0.6, 0.04], [3.3, 0.6, 0.04], [3.3, 0.6, 0], [-3.3, 0.6, 0], [0, 0, 2.2, 0.02], 0x9a9080); K.pop(); }
  for (let i = 0; i < 20; i++) K.box('wood', -2, 2.96, 92.05 + i * 0.345, 4, 0.03, 0.339, tint(0x6a5444), { swap: true, skip: 'tlr', clean: true, o: i * 0.2 % 1 + 0.02 }); K.box('plain', -2, 2.992, 92.05, 4, 0.01, 6.9, 0x0c0a08, { skip: 'tlr' });
  for (let i = 0; i < 5; i++) { const z = 92.75 + i * 1.375; K.box('wood', -2, 2.75, z - 0.09, 4, 0.21, 0.18, 0x5a4636, { swap: true, clean: true, o: 0.105 + i * 0.2, skip: 't' }); for (const s of [-1, 1]) { K.box('stone', s * 2 - (s > 0 ? 0.16 : 0), 2.56, z - 0.13, 0.16, 0.19, 0.26, DARK, { ao: 0.8 }); } }
  for (const z of [94.125, 96.875]) { K.frame(0, 0, z); K.lathe('metal', 0, 2.70, 0, [[0.001, 0], [0.035, 0], [0.045, 0.03], [0.045, 0.05]], 10, IRON); K.tube('metal', [[0, 2.72, 0], [0, 2.50, 0]], 0.008, 6, IRON); lantern(0, 2.30, 0, 0.17, AMBER, 0.9, 1.15); }
  addCollider({ x0: -2, x1: 2, z0: 92.05, z1: 98.95, y0: 2.74, y1: 20, body: false }); pave(-2, 92, 2, 99, 0);

  // ---- the ground, its edge of long stones, and the walls that go down into the water
  pave(-20.4, 99, 24, 113, 0); pave(-20.4, 113, -8, 130, 0); K.frame(0, 0, 0);
  for (let z = 99; z < 138;) { const n = Math.min(138, z + 1.05 + q() * 0.5), e = 138 - n < 0.7 ? 138 : n; block(-21.07, z + 0.004, -20.4, e - 0.004, -0.28, 0.028, tint(0xa89e8e)); z = e; }
  /** Coursed masonry down into the water, seen from its front: x along, y up. */
  const wall = (x, z, yaw, L, y1) => { K.frame(x, 0, z, yaw); let j = 0; for (let y = y1; y > -2.0; y -= 0.46, j++) for (let a = -(j & 1) * 0.7; a < L - 0.01;) { const b = Math.min(L, a + 1.0 + q() * 0.7), u = Math.max(0, a), m = y - 0.23, k = Math.min(1, Math.max(0, (m + 0.95) / 0.6)), c = tint(k < 0.5 ? 0x4c5240 : k < 1 ? 0x746c5e : 0x8c8272); if (b - u > 0.05) { const o = 0.012 * q(), e = cell(b - u, 0.46); K.quad('stone', [u + 0.006, y - 0.452, o], [b - 0.006, y - 0.452, o], [b - 0.006, y - 0.008, o], [u + 0.006, y - 0.008, o], e, c, k < 1 ? 0.8 : 0.92); } a = b; } K.box('plain', 0, -3, -0.05, L, y1 + 3, 0.045, 0x1a1a16, { skip: 'dlrb' }); };
  wall(-21, 99, -E, 39, -0.28); wall(-30.35, 99, 0, 9.35, -0.02); wall(-21, 138, PI, 9.35, -0.02);
  // the ledge before the two houses that stand on the water, with a rail; and the quay at the far end
  const coping = (x0, x1, z0, z1) => { for (let x = x0; x < x1 - 0.01;) { const n = Math.min(x1, x + 1.1 + q() * 0.4), e = x1 - n < 0.6 ? x1 : n; block(x + 0.004, z0, e - 0.004, z1, -0.24, 0.03, tint(0xa89e8e)); x = e; } };
  K.frame(0, 0, 0); coping(-29.86, -21, 98.45, 99.05); pave(-29.9, 97.5, -21, 98.45, 0.0); K.frame(0, 0, 0); coping(-29.86, -21, 137.95, 138.5); pave(-30, 138.5, -20.8, 141, 0);
  const rail = (ax, az, bx, bz, n, y = 0.03) => { const P = (i, d = 0) => [ax + (bx - ax) * i / n, d, az + (bz - az) * i / n]; K.frame(0, y, 0); for (let i = 0; i <= n; i++) { const p = P(i); K.lathe('metal', p[0], 0, p[2], [[0.055, 0], [0.055, 0.02], [0.030, 0.05], [0.024, 0.10], [0.022, 0.52], [0.032, 0.55], [0.022, 0.58], [0.021, 0.98], [0.036, 1.02], [0.036, 1.05], [0.018, 1.10], [0.001, 1.11]], 10, IRON); } for (const t of [0.55, 1.01]) K.tube('metal', [P(0, t), P(n, t)], 0.014, 8, IRON); };
  rail(-29.8, 98.75, -21.06, 98.75, 7); rail(-21.06, 98.75, -21.06, 99.0, 1); K.frame(0, 0, 0); addCollider({ x0: -29.9, x1: -21, z0: 98.7, z1: 98.8, y0: 0, y1: 1.1, cam: false });
  rail(-29.8, 138.2, -21.2, 138.2, 7); K.frame(0, 0, 0);

  // ---- along the edge: iron bollards, rings, and two ladders down to the water
  for (const [x, z] of BOLLARDS) { K.frame(x, 0, z); K.lathe('stone', 0, -0.02, 0, [[0.27, 0], [0.27, 0.045], [0.25, 0.06], [0.001, 0.061]], 20, 0x989080); K.lathe('metal', 0, 0.04, 0, [[0.19, 0, 0.7], [0.19, 0.03], [0.155, 0.06], [0.135, 0.12], [0.128, 0.36], [0.150, 0.43], [0.190, 0.475], [0.200, 0.52], [0.188, 0.565], [0.13, 0.60], [0.001, 0.612]], 22, 0x2c2a2a); solid(-0.19, -0.19, 0.38, 0.38, 0.66); }
  K.frame(0, 0, 0); for (const z of [102.6, 127.0]) { for (const s of [-0.2, 0.2]) { K.tube('metal', [[-20.86, 0.03, z + s], [-20.86, 0.12, z + s], [-21.13, 0.13, z + s], [-21.14, -0.05, z + s], [-21.14, -2.2, z + s]], 0.017, 8, 0x3a2e26); K.lathe('metal', -20.86, 0.027, z + s, [[0.045, 0], [0.045, 0.012], [0.02, 0.02]], 10, IRON); } for (let y = -0.22; y > -2; y -= 0.28) K.tube('metal', [[-21.14, y, z - 0.2], [-21.14, y, z + 0.2]], 0.012, 7, y < -0.6 ? 0x2a3024 : 0x3a2e26); }
  for (const z of [106.4, 117.2, 122.3]) { const y = -0.16; K.push(-21.075, y, z, -E); K.lathe('metal', 0, 0, 0, [[0.001, -0.001], [0.001, 0]], 6, IRON); K.box('metal', -0.05, -0.05, 0, 0.1, 0.1, 0.012, IRON); const p = []; for (let i = 0; i <= 20; i++) { const a = i / 20 * PI * 2; p.push([Math.sin(a) * 0.085, -0.085 + Math.cos(a) * 0.085, 0.03 + 0.012 * Math.cos(a)]); } K.tube('metal', p, 0.0115, 7, 0x3a2e26); K.tube('metal', [[-0.022, 0, 0.01], [-0.02, 0.005, 0.045], [0.02, 0.005, 0.045], [0.022, 0, 0.01]], 0.009, 7, IRON); K.pop(); }

  // ---- lamp posts, as in the square
  const lampPost = (x, z) => { K.frame(x, 0, z); K.lathe('stone', 0, 0, 0, [[0.27, 0], [0.27, 0.2], [0.21, 0.26], [0.001, 0.26]], 8, DARK); K.lathe('metal', 0, 0.25, 0, [[0.14, 0], [0.13, 0.10], [0.075, 0.28], [0.06, 0.9], [0.085, 0.95], [0.085, 1.0], [0.05, 1.06], [0.042, 2.9], [0.07, 2.94], [0.07, 3.0], [0.03, 3.06], [0.028, 3.12]], 12, IRON); lantern(0, 3.60, 0, 0.20, AMBER, 1.15, 1.2); K.lathe('metal', 0, 3.86, 0, [[0.10, -0.02], [0.05, 0.08], [0.018, 0.12], [0.001, 0.2]], 10, IRON); for (const s of [-1, 1]) K.tube('metal', [[s * 0.03, 3.30, 0], [s * 0.21, 3.42, 0], [s * 0.225, 3.62, 0], [s * 0.09, 3.87, 0]], 0.011, 6, IRON); solid(-0.2, -0.2, 0.4, 0.4, 3.4); };
  for (const [x, z] of [[-18.2, 102.2], [-18.2, 115.6], [-18.2, 126.2], [-6.5, 103.4], [6.5, 103.4], [18.5, 103.4]]) lampPost(x, z);

  warehouse();
  // ---- goods waiting on the stones, well clear of the edge and of the way
  K.frame(0, 0, 0); const C = (x, z, s, y = 0, yaw = 0) => crate(x, y, z, s, yaw); C(-10.2, 101.0, 1.0, 0, 0.06); C(-11.3, 100.9, 0.86, 0, -0.1); C(-10.3, 101.0, 0.78, 0.804, 0.2); C(-10.0, 102.0, 0.7, 0, 0.3); solid(-11.8, 100.3, 2.4, 2.1, 1.6);
  for (const [x, z] of [[10.6, 101.2], [11.4, 101.0], [11.0, 101.9]]) { K.frame(0, 0, 0); barrel(x, z, 1.05); } K.frame(0, 0, 0); barrel(-9.2, 127.6); barrel(-9.1, 128.5, 1.05); C(-9.3, 120.4, 0.95, 0, 0.04); C(-9.2, 121.5, 0.8, 0, -0.12); solid(-9.9, 119.9, 1.2, 2.1, 0.9);
  const ship = buildShip({ ...h, q: rng(90301), shade, tieUp, BOLLARDS });
  K.tag = 0; return { mats: ship.mats };

  /** A boarded crate with battens and nail heads. */
  function crate(x, y, z, s, yaw) { K.frame(x, y, z, yaw); const a = s / 2, H = s * 0.8, n = Math.round(H / 0.16), c = pick([0x9a7a54, 0x8a6c4a, 0xa4865e]); K.box('plain', -a + 0.015, 0.02, -a + 0.015, s - 0.03, H - 0.04, s - 0.03, 0x1c150e, { skip: 'b' }); for (let i = 0; i < 4; i++) { K.push(0, 0, 0, i * E); for (let j = 0; j < n; j++) K.box('wood', -a, j * H / n + 0.003, a - 0.022, s - 0.022, H / n - 0.006, 0.022, tint(c), { swap: true, clean: true, o: (i * 4 + j) * 0.2 % 2 + 0.02, e: q(), skip: 'd' }); for (const X of [-a - 0.001, a - 0.085]) K.box('wood', X, 0, a, 0.086, H, 0.022, shade(c, 0.86), { clean: true, o: q() }); K.pop(); } for (let j = 0, m = Math.round(s / 0.16); j < m; j++) K.box('wood', -a + j * s / m + 0.002, H - 0.004, -a, s / m - 0.005, 0.022, s, tint(c), { clean: true, o: 0.02 + j * 0.2 % 1 }); for (const Z of [-a + 0.06, a - 0.15]) K.box('wood', -a, H + 0.018, Z, s, 0.02, 0.09, shade(c, 0.86), { swap: true, clean: true, o: q() }); }

  /** The long warehouse: three gables to the quay, each with its column of loading doors under a hoist, and a plain side to the long quay. */
  function warehouse() {
    const W = 32, Z0 = 113, D = 17, B = W / 3, EAVE = 9.6, TOP = 13.4, BR = 0x94786a, ST = 0xa09584, mat = 'brick';
    const arched = (x, y, w, h2, z, lit) => { /* a small iron window in a stone surround */ h.glass(x, y, w, h2, z - 0.2, lit); for (let i = 1; i < 3; i++) K.box('metal', x + w * i / 3 - 0.012, y, z - 0.185, 0.024, h2, 0.03, IRON); for (let j = 1; j < 4; j++) K.box('metal', x, y + h2 * j / 4 - 0.012, z - 0.185, w, 0.024, 0.028, IRON); K.box('stone', x - 0.10, y - 0.13, z - 0.02, w + 0.2, 0.13, 0.12, ST); K.box('stone', x - 0.14, y + h2, z - 0.02, w + 0.28, 0.24, 0.06, ST); if (lit) lamp(x + w / 2, y + h2 * 0.5, z + 0.5, 0xffa050, 0.3, 4.5, 0); };
    const loading = (x, y, w, h2, z, big) => { /* two boarded leaves, shut and barred */ for (const s of [0, 1]) { const a = x + s * w / 2, n = Math.round(w / 2 / 0.17); for (let i = 0; i < n; i++) K.box('wood', a + i * w / 2 / n + 0.003, y + 0.02, z - 0.20, w / 2 / n - 0.006, h2 - 0.03, 0.04, tint(0x4e5a50, 0.8, 0.3), { clean: true, o: (i * 0.2 + s * 0.6) % 2 + 0.02, skip: 'd' }); for (const v of big ? [0.35, h2 / 2, h2 - 0.5] : [0.25, h2 - 0.42]) { K.box('wood', a + 0.03, y + v, z - 0.16, w / 2 - 0.06, 0.17, 0.035, 0x3e483e, { swap: true, clean: true, o: q() }); K.box('metal', s ? x + w - w * 0.38 : x + 0.01, y + v + 0.055, z - 0.126, w * 0.37, 0.06, 0.010, IRON); } } K.box('plain', x, y, z - 0.24, w, h2, 0.02, 0x0a0906, { skip: 'dlrtb' }); K.box('wood', x + w / 2 - 0.07, y + 0.02, z - 0.165, 0.11, h2 - 0.04, 0.03, 0x3e483e, { clean: true, o: 0.3 }); K.box('stone', x - 0.14, y - 0.16, z - 0.24, w + 0.28, 0.16, 0.36, ST); K.box('stone', x - 0.20, y + h2, z - 0.02, w + 0.4, 0.34, 0.07, ST); };
    const storeys = (w, c, holes, o) => [0, 4.1, 7.1, EAVE].forEach((y, i, Y) => { if (i < 3) band(mat, w, y, Y[i + 1], 0, c, holes.filter(h => h.y >= y && h.y < Y[i + 1]), o, i ? 1 : 0.5); });
    for (let g = 0; g < 3; g++) {
      K.frame(24 - g * B, 0, Z0, PI); const c = tint(BR, 0.92, 0.14), m = B / 2, holes = [], dw = 3.0, dh = 3.2;
      holes.push({ x: m - dw / 2, y: 0.02, w: dw, h: dh }); loading(m - dw / 2, 0.02, dw, dh, 0, true);
      for (const y of [4.45, 7.45]) { holes.push({ x: m - 0.75, y, w: 1.5, h: 2.05 }); loading(m - 0.75, y, 1.5, 2.05, 0); }
      for (const y of [1.35, 4.75, 7.75]) for (const s of [-1, 1]) for (const o of y < 2 ? [3.1] : [1.95, 3.75]) { const x = m + s * o - 0.45; holes.push({ x, y, w: 0.9, h: 1.35 }); arched(x, y, 0.9, 1.35, 0, q() < 0.4); }
      storeys(B, c, holes, g * 1.7);
      const gab = (a, b) => K.quad(mat, [a, EAVE, 0], [b, EAVE, 0], [m, TOP, 0], [m, TOP, 0], [0, EAVE / 3, B / 3, TOP / 3], c); gab(0, B); // the gable
      K.box('stone', 0, 0, 0, m - dw / 2 - 0.14, 0.55, 0.07, DARK, { ao: 0.5 }); K.box('stone', m + dw / 2 + 0.14, 0, 0, m - dw / 2 - 0.14, 0.55, 0.07, DARK, { ao: 0.5 }); for (const y of [3.95, 6.95]) K.box('stone', 0, y, 0, B, 0.16, 0.08, ST); for (const x of [0, B - 0.34]) K.box(mat, x, 0.5, 0, 0.34, EAVE - 0.5, 0.09, shade(c, 0.95));
      // the coping of the gable, and a round stone eye under the point
      for (const s of [-1, 1]) { const L = Math.hypot(m, TOP - EAVE), an = Math.atan2(TOP - EAVE, m); K.push(s < 0 ? 0 : B, EAVE, 0, 0, 0, s < 0 ? an : PI - an); K.box('stone', -0.25, s < 0 ? 0 : -0.16, -0.35, L + 0.28, 0.16, 0.50, ST); K.pop(); } K.box('stone', m - 0.3, TOP - 0.06, -0.37, 0.6, 0.42, 0.54, ST);
      K.push(m, 11.55, 0.0, 0, E); K.lathe('stone', 0, 0, 0, [[0.34, 0], [0.34, 0.03], [0.36, 0.05], [0.46, 0.05], [0.50, 0.02], [0.50, 0]], 24, ST); K.pop(); K.push(m, 11.55, 0.012, 0, E); K.disc('metal', 0, 0, 0, 0.345, 0.002, 0x0c0b0a); K.pop(); for (const s of [-0.12, 0, 0.12]) K.box('metal', m + s - 0.012, 11.23, 0.018, 0.024, 0.64, 0.02, IRON);
      // the hoist: a beam out of the wall on an iron brace, its wheel, and the rope made fast to a cleat beside the lowest door
      K.box('wood', m - 0.13, 9.92, -0.3, 0.26, 0.30, 1.75, 0x4e3e32, { swap: false, clean: true, o: 0.305 }); K.tube('metal', [[m, 9.35, 0.02], [m, 9.90, 1.05]], 0.028, 8, IRON); K.box('metal', m - 0.07, 9.25, 0, 0.14, 0.2, 0.03, IRON); K.box('wood', m - 0.5, 10.22, 0, 1.0, 0.06, 1.55, 0x5a4a3c, { swap: true }); K.tube('metal', [[m, 9.94, 1.2], [m, 9.72, 1.2]], 0.014, 7, IRON); K.push(m, 9.56, 1.2, 0, 0, E); K.lathe('wood', 0, -0.05, 0, [[0.03, 0], [0.13, 0], [0.15, 0.02], [0.12, 0.05], [0.15, 0.08], [0.13, 0.10], [0.03, 0.10]], 20, 0x5e4632); K.pop(); for (const s of [-1, 1]) K.tube('metal', [[m, 9.74, 1.2], [m + s * 0.07, 9.70, 1.2], [m + s * 0.07, 9.56, 1.2]], 0.010, 6, IRON);
      const cx = m + 1.78; K.tube('rope', [[m, 9.56, 1.355], [m, 8.0, 1.36], [m, 3.9, 1.36]], 0.016, 7, 0x8a7654); K.tube('metal', [[m, 3.92, 1.36], [m, 3.80, 1.36], [m + 0.07, 3.70, 1.36], [m + 0.05, 3.60, 1.36], [m - 0.03, 3.60, 1.36], [m - 0.06, 3.68, 1.36]], 0.016, 8, IRON); K.tube('rope', [[m, 9.56, 1.045], [m + 0.5, 7.2, 0.72], [cx - 0.1, 3.2, 0.22], [cx, 1.42, 0.07]], 0.014, 6, 0x8a7654); K.box('metal', cx - 0.03, 1.28, 0, 0.06, 0.16, 0.04, IRON); K.tube('metal', [[cx, 1.17, 0.05], [cx, 1.24, 0.06], [cx, 1.48, 0.06], [cx, 1.55, 0.05]], 0.014, 7, IRON); for (let i = 0; i < 4; i++) K.tube('rope', [[cx - 0.045, 1.28 + i * 0.008, 0.078], [cx, 1.35, 0.10 + i * 0.006], [cx + 0.045, 1.43 + i * 0.008, 0.078], [cx, 1.45, 0.05], [cx - 0.045, 1.43, 0.078], [cx, 1.35, 0.09], [cx + 0.045, 1.28, 0.078], [cx, 1.265, 0.05], [cx - 0.045, 1.28, 0.078]], 0.013, 6, 0x8a7654);
      wallLamp(m - 2.0, 3.35, 0.02, 1.25); wallLamp(m + 2.25, 3.35, 0.02, 1.0);
    }
    // the side along the long quay, seen from the ship
    K.frame(-8, 0, Z0, -E); const holes = []; for (let i = 0; i < 5; i++) for (const y of [1.35, 4.75, 7.75]) { const x = 1.5 + i * 3.25; if (y < 2 && i === 2) { holes.push({ x: x - 0.55, y: 0.02, w: 2.0, h: 2.6 }); loading(x - 0.55, 0.02, 2.0, 2.6, 0); continue; } holes.push({ x, y, w: 0.9, h: 1.35 }); arched(x, y, 0.9, 1.35, 0, q() < 0.4); }
    K.frame(-8, 0, Z0 + D, -E); K.frame(-8, 0, Z0, -E); storeys(D, BR, holes, 0.6); for (const y of [3.95, 6.95]) K.box('stone', 0, y, 0, D, 0.16, 0.08, ST); K.box('stone', 0, 0, 0, 7.3, 0.55, 0.07, DARK, { ao: 0.5 }); K.box('stone', 9.6, 0, 0, D - 9.6, 0.55, 0.07, DARK, { ao: 0.5 }); K.box('stone', 0, EAVE - 0.14, 0, D, 0.16, 0.12, ST); wallLamp(6.6, 3.1, 0.02, 1.0); wallLamp(13.3, 3.1, 0.02, 1.0);
    for (const x of [0.25, 16.5]) { K.lathe('metal', x, 0.25, 0.10, [[0.055, 0], [0.055, 9.2]], 10, 0x2e3230); for (const y of [0.9, 3.2, 5.6, 8.2]) K.box('metal', x - 0.08, y, 0, 0.16, 0.05, 0.17, 0x2e3230); K.tube('metal', [[x, 0.3, 0.10], [x, 0.18, 0.12], [x, 0.10, 0.24]], 0.052, 10, 0x2e3230); }
    // three roofs side by side, valleys between, and a plain back
    K.frame(0, 0, 0); for (let g = 0; g < 3; g++) { const x0 = 24 - (g + 1) * B, x1 = x0 + B, m = x0 + B / 2, z0 = Z0 + 0.1, z1 = Z0 + D + 0.2, o = g === 2 ? 0.35 : 0, s0 = o * (TOP - EAVE) / (B / 2), L = Math.hypot(B / 2, TOP - EAVE) / 2; K.quad('tile', [x0 - o, EAVE - s0 + 0.05, z0], [x0 - o, EAVE - s0 + 0.05, z1], [m, TOP + 0.05, z1], [m, TOP + 0.05, z0], [0, 0, D / 2, L], 0x544c46); K.quad('tile', [x1, EAVE + 0.05, z1], [x1, EAVE + 0.05, z0], [m, TOP + 0.05, z0], [m, TOP + 0.05, z1], [0, 0, D / 2, L], 0x544c46); K.tube('tile', [[m, TOP + 0.06, z0], [m, TOP + 0.06, z1]], 0.11, 8, 0x544c46);
      K.quad(mat, [x1, EAVE, Z0 + D], [x0, EAVE, Z0 + D], [m, TOP, Z0 + D], [m, TOP, Z0 + D], [0, 0, B / 3, 1.3], BR); } K.tube('metal', [[-8.33, EAVE - 0.12, Z0 + 0.1], [-8.33, EAVE - 0.16, Z0 + D + 0.1]], 0.07, 8, 0x2e3230); for (const z of [Z0 + 0.25, Z0 + 16.5]) K.tube('metal', [[-8.33, EAVE - 0.14, z], [-8.33, EAVE - 0.3, z], [-8.10, EAVE - 0.45, z], [-8.10, EAVE - 0.7, z]], 0.05, 9, 0x2e3230);
    K.quad(mat, [24, 0, Z0 + D], [-8, 0, Z0 + D], [-8, EAVE, Z0 + D], [24, EAVE, Z0 + D], [0, 0, W / 3, EAVE / 3], BR);
  }
}
