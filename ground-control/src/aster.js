// The Aster 360, Noor Airways' fictional single-aisle jet. Built from the dimensions on sheet GC-00-D1:
// 38.6 m long, 35.4 m span, 12.1 m tall. It points south; d is metres back from the nose.
import { G, ringZ } from './batch.js';
import { materials, lettering, decal } from './materials.js';

const ST = [[0, 3.22, 0.06], [0.2, 3.27, 0.4], [0.6, 3.36, 0.8], [1.1, 3.46, 1.12], [1.5, 3.53, 1.3], [2.0, 3.6, 1.49], [2.55, 3.65, 1.64], [3.4, 3.69, 1.8], [4.4, 3.7, 1.9], [5.6, 3.7, 1.95],
  [10, 3.7, 1.95], [15, 3.7, 1.95], [20, 3.7, 1.95], [24.5, 3.7, 1.95], [26.5, 3.8, 1.88], [28.5, 3.95, 1.72], [30, 4.08, 1.55], [31.5, 4.22, 1.36], [33, 4.4, 1.14], [34.5, 4.58, 0.9], [36, 4.76, 0.66], [37.5, 4.92, 0.42], [38.6, 5.02, 0.2]];
const at = d => { let k = 0; while (k < ST.length - 2 && ST[k + 1][0] < d) k++; const a = ST[k], b = ST[k + 1], t = Math.max(0, Math.min(1, (d - a[0]) / (b[0] - a[0]))); return [a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; };
// Aerofoil ring: leading edge at distance le back from the nose, chord c, thickness t, at span position x and height y.
const foil = (x, y, z, le, c, t) => [[0, 0], [0.04, 0.55], [0.16, 0.95], [0.36, 1], [0.62, 0.7], [0.86, 0.3], [1, 0.03], [0.86, -0.12], [0.62, -0.3], [0.36, -0.45], [0.16, -0.42], [0.04, -0.3]].map(([u, v]) => [x, y + v * t / 2, z - le - u * c]);
const finFoil = (x, y, z, le, c, t) => [[0, 0], [0.05, 0.6], [0.2, 1], [0.45, 0.9], [0.75, 0.45], [1, 0.04], [0.75, -0.45], [0.45, -0.9], [0.2, -1], [0.05, -0.6]].map(([u, v]) => [x + v * t / 2, y, z - le - u * c]);

// kit: the batches to draw into. full: cabin windows, gear, lights and lettering as well as the airframe.
export function aster(kit, solids, x, z, { full = true, scene = null } = {}) {
  const b = kit.gloss, seg = full ? 28 : 12, t = d => z - d, WHITE = 0xf3f3ef, BELLY = 0xc9cdd0, TEAL = G.teal, GLASS = 0x16232b;
  const stations = full ? ST : ST.filter((_, i) => i % 2 === 0 || i === ST.length - 1);
  b.loft(stations.map(s => ringZ(x, s[1], t(s[0]), s[2], s[2], seg)), (k, i) => { const s = Math.sin(i / seg * 2 * Math.PI), d = stations[k][0];
    return d > 31.4 - s * 2.6 ? TEAL : s < -0.7 ? BELLY : WHITE; }, { capA: true, capB: true });
  // on the surface at distance d and ring angle a (degrees, 0 = east side, 90 = top)
  const surf = (d, a, lift = 0.02) => { const [cy, r] = at(d), q = a * Math.PI / 180; return [x + Math.cos(q) * (r + lift), cy + Math.sin(q) * (r + lift), t(d)]; };
  const patch = (dA, dB, a0, a1, col, n = 2) => { const m = Math.max(1, Math.ceil((dB - dA) / 0.26)); for (let j = 0; j < m; j++) { const d0 = dA + (dB - dA) * j / m, d1 = dA + (dB - dA) * (j + 1) / m;
    for (let i = 0; i < n; i++) { const p = a0 + (a1 - a0) * i / n, q = a0 + (a1 - a0) * (i + 1) / n, A = surf(d0, p), B = surf(d0, q), C = surf(d1, q), D = surf(d1, p); b.quad(A, B, C, D, col); b.quad(D, C, B, A, col); } } };
  // flight deck glazing, six panes
  for (const [a0, a1] of [[24, 47], [50, 71], [74, 89], [91, 106], [109, 130], [133, 156]]) patch(1.56, 2.46, a0, a1, GLASS, 3);
  if (full) {
    for (let d = 6.6; d < 29.2; d += 0.53) { if (Math.abs(d - 17.3) < 0.5) continue; for (const a of [16, 164]) patch(d, d + 0.25, a - 5.2, a + 5.2, GLASS, 1); }
    // doors and hold doors as fine outlines
    const frame = (d, w, a0, a1, col) => { patch(d - w / 2, d - w / 2 + 0.035, a0, a1, col); patch(d + w / 2 - 0.035, d + w / 2, a0, a1, col); patch(d - w / 2, d + w / 2, a0, a0 + 1.2, col, 1); patch(d - w / 2, d + w / 2, a1 - 1.2, a1, col, 1); };
    for (const d of [5.5, 31.2]) { frame(d, 0.86, -8, 44, 0x8c9498); frame(d, 0.86, 136, 188, 0x8c9498); }
    for (const d of [9.5, 28.5]) frame(d, 1.8, 196, 228, 0x8c9498);
  }
  // wings: root, kink and tip sections, then the winglet
  for (const k of [1, -1]) {
    const W = [foil(x + k * 1.5, 2.72, z, 13.6, 9.3, 1.05), foil(x + k * 6.3, 3.0, z, 17.2, 5.3, 0.62), foil(x + k * 17.2, 3.75, z, 22.25, 1.75, 0.2)];
    b.loft(W, 0xe6e8e8, { capA: true });
    b.loft([foil(x + k * 17.2, 3.75, z, 22.25, 1.75, 0.2), foil(x + k * 17.62, 4.3, z, 22.7, 1.35, 0.14), foil(x + k * 17.7, 5.75, z, 23.7, 0.6, 0.08)], (r) => r === 0 ? 0xe6e8e8 : TEAL, { capB: true });
    // tailplane
    b.loft([foil(x + k * 0.5, 4.75, z, 33.3, 4.3, 0.34), foil(x + k * 6.2, 5.2, z, 37.0, 1.35, 0.12)], 0xe6e8e8, { capB: true });
    // engine: nacelle, intake, spinner, exhaust and pylon
    const ex = x + k * 5.8, ey = 1.78, es = full ? 18 : 10;
    b.loft([[11.5, 1.0], [11.62, 1.09], [12.1, 1.15], [13.4, 1.15], [14.8, 1.04], [15.7, 0.86]].map(([d, r]) => ringZ(ex, ey, t(d), r, r, es)), (r) => r < 2 ? 0xc2c7ca : WHITE, {});
    kit.matte.loft([ringZ(ex, ey, t(11.56), 1.0, 1.0, es), ringZ(ex, ey, t(12.3), 0.92, 0.92, es)], 0x2a2f33, { capB: 0x15181a });
    kit.metal.loft([[12.28, 0.3], [11.95, 0.2], [11.75, 0.04]].map(([d, r]) => ringZ(ex, ey, t(d), r, r, 8)), 0xd0d4d6, { capB: true });
    kit.metal.loft([[15.7, 0.86], [16.2, 0.62], [16.2, 0.5], [17.1, 0.1]].map(([d, r]) => ringZ(ex, ey, t(d), r, r, es)), 0x6f757a, { capB: true });
    b.prism([[ex - 0.14, t(12.4)], [ex + 0.14, t(12.4)], [ex + 0.14, t(17)], [ex - 0.14, t(17)]], 2.6, 3.02, WHITE);
    if (solids) solids.push({ x0: ex - 1.1, x1: ex + 1.1, z0: t(16.4), z1: t(11.6), y0: 0.65, y1: 2.85, tag: 'engine' });
    // main gear leg and two wheels
    const gx = x + k * 3.8, gz = t(18.6);
    kit.metal.box(gx - 0.09, 0.5, gz - 0.09, gx + 0.09, 2.75, gz + 0.09, 0xb9bec2); kit.matte.wheel(gx - 0.36, 0.56, gz, 0.56, 0.38).wheel(gx + 0.36, 0.56, gz, 0.56, 0.38);
    if (solids) solids.push({ x0: gx - 0.45, x1: gx + 0.45, z0: gz - 0.6, z1: gz + 0.6, y0: 0, y1: 2.7, tag: 'gear' });
    if (full) { const c = k > 0 ? G.lampGreen : G.lampRed; kit.glow.box(x + k * 17.2 - 0.06, 3.72, t(22.5) - 0.2, x + k * 17.2 + 0.06, 3.8, t(22.5), c); }
  }
  // fin and rudder line
  b.loft([finFoil(x, 5.0, z, 29.6, 8.6, 0.42), finFoil(x, 8.6, z, 33.0, 5.2, 0.3), finFoil(x, 12.1, z, 36.0, 2.7, 0.16)], TEAL, { capB: true });
  // nose gear
  const nz = t(5);
  kit.metal.box(x - 0.07, 0.4, nz - 0.07, x + 0.07, 1.95, nz + 0.07, 0xb9bec2); kit.matte.wheel(x - 0.2, 0.4, nz, 0.4, 0.22).wheel(x + 0.2, 0.4, nz, 0.4, 0.22);
  if (solids) { solids.push({ x0: x - 0.3, x1: x + 0.3, z0: nz - 0.4, z1: nz + 0.4, y0: 0, y1: 1.9, tag: 'gear' }); solids.push({ x0: x - 1.95, x1: x + 1.95, z0: t(38.6), z1: t(0.4), y0: 1.75, y1: 5.7, tag: 'fuselage' }); }
  if (full) {
    kit.glow.box(x - 0.08, 5.66, t(16) - 0.12, x + 0.08, 5.76, t(16) + 0.12, G.lampRed).box(x - 0.05, 4.95, t(38.62), x + 0.05, 5.05, t(38.5), G.lamp);
    if (scene) { // airline titles on both sides, read from outside
      const tex = lettering('NOOR AIRWAYS', { w: 1024, h: 128, spacing: 8, font: '700 104px system-ui, "Helvetica Neue", Arial, sans-serif' });
      for (const k of [1, -1]) { const rows = [0, 1, 2, 3].map(r => Array.from({ length: 9 }, (_, i) => { const u = i / 8, d = k > 0 ? 7.4 + u * 9.6 : 17 - u * 9.6, a = 30 + r * 7; return surf(d, k > 0 ? a : 180 - a, 0.02); }));
        const m = decal(rows, tex); if (m) scene.add(m); }
      const logo = lettering('N', { w: 128, h: 128, color: '#e5c476', font: '700 110px Georgia, "Times New Roman", serif' });
      for (const k of [1, -1]) { const m = decal([0, 1].map(r => [0, 1].map(i => [x + k * 0.24, 7.6 + r * 2.4, t(k > 0 ? 34.4 + i * 2.4 : 36.8 - i * 2.4) + (r ? -0.9 : 0)])), logo); if (m) scene.add(m); }
    }
  }
}
export { materials };
