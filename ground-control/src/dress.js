// Set dressing for the first minute: the crew room, the terminal's ground-floor wall and the charging bays.
// None of it changes where the walls, doors or bays are; those still come from the plan data.
import { G, ringY, ringZ, rrY, rrZ } from './batch.js';
import { lettering, decal } from './materials.js';

const caps = { capA: true, capB: true };
// A flat sign. `face` is the way it faces: 'N' (toward -Z), 'S', 'E' (toward +X) or 'W'.
function sign(out, tex, cx, cy, cz, w, h, face) {
  const a = face === 'S' || face === 'W' ? -w / 2 : w / 2, P = (k, y) => face === 'N' || face === 'S' ? [cx + a * k, y, cz] : [cx, y, cz + a * k];
  const m = decal([[P(1, cy - h / 2), P(-1, cy - h / 2)], [P(1, cy + h / 2), P(-1, cy + h / 2)]], tex); if (m) out.push(m);
}
const board = (text, o = {}) => lettering(text, { w: 512, h: 160, color: '#ffffff', bg: '#0f7c82', font: '700 64px system-ui, Arial, sans-serif', ...o });

/** A stretch of the terminal's north wall along z = fz, with window openings [xa, xb] between sill and head. */
export function front(kit, solids, xa, xb, fz, windows, top = 6, col = G.wall) {
  solids.push({ x0: xa - 0.15, x1: xb + 0.15, z0: fz - 0.15, z1: fz + 0.15, y0: 0, y1: top, tag: 'wall' });
  const b = kit.matte, SILL = 1.0, HEAD = 2.45; let x = xa;
  for (const [wa, wb] of windows.filter(w => w[0] >= xa && w[1] <= xb)) {
    b.box(x - (x === xa ? 0.15 : 0), 0, fz - 0.15, wa, top, fz + 0.15, col).box(wa, 0, fz - 0.15, wb, SILL, fz + 0.15, col).box(wa, HEAD, fz - 0.15, wb, top, fz + 0.15, col);
    kit.metal.box(wa, SILL, fz - 0.2, wb, SILL + 0.05, fz + 0.2, 0x4a5257).box(wa, HEAD - 0.05, fz - 0.17, wb, HEAD, fz + 0.17, 0x4a5257);
    for (let m = wa; m <= wb + 0.01; m += (wb - wa) / Math.round((wb - wa) / 1.4)) kit.metal.box(m - 0.03, SILL, fz - 0.06, m + 0.03, HEAD, fz + 0.06, 0x4a5257);
    kit.glass.quad([wa, SILL, fz], [wb, SILL, fz], [wb, HEAD, fz], [wa, HEAD, fz], G.glass); kit.glass.quad([wb, SILL, fz], [wa, SILL, fz], [wa, HEAD, fz], [wb, HEAD, fz], G.glass);
    x = wb; }
  b.box(x - (x === xa ? 0.15 : 0), 0, fz - 0.15, xb + 0.15, top, fz + 0.15, col);
}

export function crewRoom(kit, solids, R, extras) {
  const b = kit.matte, m = kit.metal, { x0, x1, z0, z1, h, door } = R, S = (x0_, y0, z0_, x1_, y1, z1_, col, tag, batch = b) => { batch.box(x0_, y0, z0_, x1_, y1, z1_, col); solids.push({ x0: x0_, x1: x1_, z0: z0_, z1: z1_, y0, y1, tag }); };
  // ceiling grid, light panels and vents; floor tile joints and a marked walkway to the apron door
  for (let x = x0 + 1.2; x < x1; x += 1.2) b.box(x - 0.012, h - 0.012, z0, x + 0.012, h - 0.002, z1, 0xb9b6ac);
  for (let z = z0 + 1.2; z < z1; z += 1.2) b.box(x0, h - 0.012, z - 0.012, x1, h - 0.002, z + 0.012, 0xb9b6ac);
  for (let i = 0; i < 5; i++) for (let j = 0; j < 4; j++) { const x = x0 + 2.4 + i * 3.6, z = z0 + 2.4 + j * 3.6; kit.glow.box(x - 0.55, h - 0.03, z - 0.28, x + 0.55, h - 0.006, z + 0.28, 0xffffff); b.box(x - 0.6, h - 0.026, z - 0.33, x + 0.6, h - 0.004, z - 0.28, 0xd6d8d6).box(x - 0.6, h - 0.026, z + 0.28, x + 0.6, h - 0.004, z + 0.33, 0xd6d8d6); }
  for (const [x, z] of [[x0 + 4.2, z0 + 4.2], [x1 - 4.2, z1 - 4.2], [x0 + 4.2, z1 - 4.2]]) { m.box(x - 0.3, h - 0.03, z - 0.3, x + 0.3, h - 0.004, z + 0.3, 0xcfd2d0); for (let k = 0; k < 4; k++) b.box(x - 0.24, h - 0.034, z - 0.2 + k * 0.12, x + 0.24, h - 0.03, z - 0.16 + k * 0.12, 0x6c757b); }
  for (let x = x0 + 2; x < x1; x += 2) b.box(x - 0.006, 0.02, z0, x + 0.006, 0.023, z1, 0xaaa392);
  for (let z = z0 + 2; z < z1; z += 2) b.box(x0, 0.02, z - 0.006, x1, 0.023, z + 0.006, 0xaaa392);
  kit.paint.flat(door[0] - 0.15, z0 + 0.2, door[1] + 0.15, z0 + 6.5, 0x2f8f6a, 0.024).line(door[0] - 0.15, z0 + 0.2, door[0] - 0.15, z0 + 6.5, 0.08, G.yellow, 0.026).line(door[1] + 0.15, z0 + 0.2, door[1] + 0.15, z0 + 6.5, 0.08, G.yellow, 0.026);
  // skirting and a teal band round the walls
  for (const [ax, az, bx, bz] of [[x0 + 0.15, z0 + 0.15, x1 - 0.15, z0 + 0.17], [x0 + 0.15, z1 - 0.17, x1 - 0.15, z1 - 0.15], [x0 + 0.15, z0 + 0.15, x0 + 0.17, z1 - 0.15], [x1 - 0.17, z0 + 0.15, x1 - 0.15, z1 - 0.15]]) {
    b.box(ax, 0, az, bx, 0.12, bz, 0x4a4f52); b.box(ax, 1.02, az, bx, 1.1, bz, G.teal); }
  // the apron door: steel frame, exit sign, push bar, and the notices beside it
  m.box(door[0] - 0.1, 0, z0 + 0.15, door[0], 2.3, z0 + 0.22, 0x4a5257).box(door[1], 0, z0 + 0.15, door[1] + 0.1, 2.3, z0 + 0.22, 0x4a5257).box(door[0] - 0.1, 2.2, z0 + 0.15, door[1] + 0.1, 2.3, z0 + 0.22, 0x4a5257);
  sign(extras, board('AIRSIDE · APRON A01', { sub: 'High-visibility vest, radio and tablet beyond this door' }), (door[0] + door[1]) / 2, 2.78, z0 + 0.17, 2.6, 0.62, 'S');
  sign(extras, board('STOP · CHECK · GO', { bg: '#f2c230', color: '#1d2023', sub: 'Aircraft always have priority' }), door[1] + 1.25, 1.75, z0 + 0.17, 1.5, 0.48, 'S');
  // fire point and first aid by the door
  m.loft([ringY(door[0] - 0.7, 0.35, z0 + 0.32, 0.07, 0.07, 10), ringY(door[0] - 0.7, 0.85, z0 + 0.32, 0.07, 0.07, 10), ringY(door[0] - 0.7, 0.92, z0 + 0.32, 0.03, 0.03, 10)], 0xc0362b, caps); b.box(door[0] - 0.82, 1.05, z0 + 0.16, door[0] - 0.58, 1.35, z0 + 0.18, 0xc0362b);
  b.box(door[0] - 1.6, 1.3, z0 + 0.16, door[0] - 1.15, 1.75, z0 + 0.26, 0xf1f0ea).box(door[0] - 1.43, 1.42, z0 + 0.262, door[0] - 1.32, 1.63, z0 + 0.266, 0x2f9d57).box(door[0] - 1.48, 1.47, z0 + 0.262, door[0] - 1.27, 1.58, z0 + 0.266, 0x2f9d57);
  // kit wall on the east side: shelf of tablets and radios on charge, vests on pegs
  const ex = x1 - 0.2; b.box(ex - 0.42, 1.2, -324.05, ex, 1.24, -320.95, 0x30363a).box(ex - 0.06, 1.24, -324, ex, 1.7, -321, 0x23272a);
  for (let i = 0; i < 6; i++) { const z = -323.8 + i * 0.5; b.box(ex - 0.3, 1.24, z, ex - 0.26, 1.46, z + 0.3, 0x1b1e21); kit.glow.box(ex - 0.305, 1.27, z + 0.03, ex - 0.3, 1.43, z + 0.27, i % 3 ? 0x2c6f8f : 0x3f8f86);
    b.box(ex - 0.16, 1.24, z + 0.06, ex - 0.1, 1.42, z + 0.12, 0x1b1e21).box(ex - 0.14, 1.42, z + 0.08, ex - 0.13, 1.52, z + 0.09, 0x1b1e21); kit.glow.box(ex - 0.165, 1.36, z + 0.075, ex - 0.16, 1.38, z + 0.105, G.lampGreen); }
  sign(extras, board('KIT ON CHARGE', { sub: 'Radio · tablet · vest' }), ex - 0.02, 2.15, -322.5, 2.2, 0.55, 'W');
  m.box(ex - 0.05, 1.86, -327.6, ex, 1.9, -325, 0x8e979d);
  for (let i = 0; i < 5; i++) { const z = -327.4 + i * 0.5; m.box(ex - 0.12, 1.8, z + 0.12, ex, 1.83, z + 0.15, 0x8e979d); b.box(ex - 0.11, 1.05, z, ex - 0.04, 1.8, z + 0.3, G.hi).box(ex - 0.115, 1.3, z, ex - 0.11, 1.36, z + 0.3, G.silver).box(ex - 0.115, 1.5, z, ex - 0.11, 1.56, z + 0.3, G.silver); }
  // locker fronts: vents, handles and numbers' plates
  for (let z = -328.5, n = 0; z < -318.01; z += 0.75, n++) { m.box(x0 + 0.905, 1.0, z + 0.58, x0 + 0.93, 1.14, z + 0.61, 0x4a5257); for (let k = 0; k < 3; k++) b.box(x0 + 0.902, 1.6 + k * 0.05, z + 0.2, x0 + 0.906, 1.62 + k * 0.05, z + 0.55, 0x5b6368); b.box(x0 + 0.902, 1.42, z + 0.28, x0 + 0.906, 1.5, z + 0.47, 0xe9e7df); }
  // south wall: shift board contents, clock, flight screen; kitchen corner, vending machine and water cooler
  sign(extras, lettering('SHIFT B · STAND A01', { w: 1024, h: 256, color: '#12303a', font: '700 74px system-ui, Arial, sans-serif', sub: 'NR 204 on stand · bags to hold 2 · pushback 13:10 · tractor T-07 bay B2' }), 74, 1.72, z1 - 0.215, 4.4, 1.0, 'N');
  b.loft([ringZ(70.2, 2.3, z1 - 0.2, 0.24, 0.24, 20), ringZ(70.2, 2.3, z1 - 0.16, 0.24, 0.24, 20)], 0xf1f0ea, { capA: 0xf1f0ea }).box(70.19, 2.3, z1 - 0.21, 70.21, 2.48, z1 - 0.2, 0x1d2023).box(70.2, 2.29, z1 - 0.21, 70.34, 2.31, z1 - 0.2, 0x1d2023);
  b.box(60.2, 1.5, z1 - 0.22, 62.2, 2.6, z1 - 0.16, 0x16191b); sign(extras, lettering('NR 204   A01   ON STAND', { w: 1024, h: 512, color: '#f2c230', bg: '#0b1d24', font: '700 78px ui-monospace, Menlo, Consolas, monospace', sub: 'NR 118  A03  12:55     NR 331  A02  13:20     NR 207  A01  14:05' }), 61.2, 2.05, z1 - 0.225, 1.9, 1.0, 'N');
  S(63.2, 0, z1 - 0.8, 67.4 - 1.6, 0.9, z1 - 0.15, 0xe6e2d6, 'counter'); b.box(63.15, 0.9, z1 - 0.84, 65.85, 0.94, z1 - 0.15, 0x3b4247);
  m.box(63.5, 0.945, z1 - 0.62, 64.1, 0.95, z1 - 0.28, 0xb9bec2).beam([63.8, 0.95, z1 - 0.26], [63.8, 1.2, z1 - 0.26], 0.03, 0.03, 0xb9bec2); m.cyl(63.8, z1 - 0.26, 0.015, 0.94, 1.2, 0xb9bec2, 6).beam([63.8, 1.2, z1 - 0.26], [63.8, 1.2, z1 - 0.42], 0.03, 0.03, 0xb9bec2);
  b.box(64.5, 0.94, z1 - 0.6, 65.05, 1.24, z1 - 0.2, 0x2b2f33).box(65.3, 0.94, z1 - 0.5, 65.5, 1.2, z1 - 0.3, 0xf1f0ea); kit.glass.box(64.52, 0.98, z1 - 0.602, 64.9, 1.2, z1 - 0.6, 0x16232b);
  for (let x = 63.3; x < 65.7; x += 0.62) b.box(x, 1.55, z1 - 0.5, x + 0.58, 2.25, z1 - 0.15, 0xe6e2d6);
  S(58.5, 0, z1 - 0.95, 59.5, 1.95, z1 - 0.15, 0x1f3b5c, 'vending', kit.gloss); kit.glow.box(58.58, 0.7, z1 - 0.96, 59.2, 1.8, z1 - 0.95, 0x9fd8e6); b.box(59.25, 0.9, z1 - 0.96, 59.44, 1.5, z1 - 0.95, 0x16191b).box(58.6, 0.2, z1 - 0.96, 59.4, 0.45, z1 - 0.95, 0x16191b);
  S(59.75, 0, z1 - 0.6, 60.1, 1.05, z1 - 0.18, 0xf1f0ea, 'cooler'); kit.glass.loft([ringY(59.925, 1.05, z1 - 0.39, 0.14, 0.14, 12), ringY(59.925, 1.45, z1 - 0.39, 0.14, 0.14, 12), ringY(59.925, 1.5, z1 - 0.39, 0.06, 0.06, 12)], 0x9fd0e6, { capB: true });
  // seating: sofas round a low table in the south-west corner, chairs at the briefing table, a plant, a bin
  const sofa = (xa, za, xb, zb, back) => { S(xa, 0, za, xb, 0.42, zb, 0x3d5a66, 'sofa'); const bx = back === 'W' ? [xa, xa + 0.22] : back === 'E' ? [xb - 0.22, xb] : [xa, xb], bz = back === 'S' ? [zb - 0.22, zb] : back === 'N' ? [za, za + 0.22] : [za, zb];
    b.loft([rrY(bx[0], bz[0], bx[1], bz[1], 0.42, 0.06, 2), rrY(bx[0], bz[0], bx[1], bz[1], 0.86, 0.08, 2)], 0x35505b, { capB: true }); b.loft([rrY(xa + 0.02, za + 0.02, xb - 0.02, zb - 0.02, 0.4, 0.08, 2), rrY(xa + 0.04, za + 0.04, xb - 0.04, zb - 0.04, 0.5, 0.1, 2)], 0x456673, { capB: true }); };
  sofa(59, -317.4, 59.9, -314.8, 'W'); sofa(60.4, -314.2, 63, -313.3, 'S'); S(60.6, 0, -316.6, 62.2, 0.36, -315.4, G.wood, 'low-table'); b.box(60.9, 0.36, -316.3, 61.3, 0.375, -316, 0xe9e7df).box(61.6, 0.36, -316, 61.68, 0.45, -315.92, 0xf1f0ea);
  const chair = (x, z, ry) => { const c = Math.cos(ry), s = Math.sin(ry), P = (lx, lz) => [x + lx * c - lz * s, z + lx * s + lz * c];
    const seat = [[-0.22, -0.22], [0.22, -0.22], [0.22, 0.22], [-0.22, 0.22]].map(q => P(...q)); b.prism(seat, 0.44, 0.48, 0x2f6b7a); const back = [[-0.22, 0.2], [0.22, 0.2], [0.22, 0.24], [-0.22, 0.24]].map(q => P(...q)); b.prism(back, 0.48, 0.92, 0x2f6b7a);
    for (const q of [[-0.2, -0.2], [0.2, -0.2], [0.2, 0.2], [-0.2, 0.2]]) { const [px, pz] = P(...q); m.cyl(px, pz, 0.013, 0, 0.44, 0x8e979d, 5); } };
  for (const x of [72.8, 73.8, 74.8]) chair(x, -318.25, 0); chair(71.85, -319.55, Math.PI / 2); chair(75.75, -319.55, -Math.PI / 2); for (const x of [73.1, 74.5]) chair(x, -320.75, Math.PI);
  b.box(73.0, 0.78, -320.1, 73.5, 0.79, -319.75, 0xf1f0ea).box(74.2, 0.78, -319.6, 74.55, 0.8, -319.1, 0x1b1e21).loft([ringY(74.9, 0.78, -319.9, 0.04, 0.04, 8), ringY(74.9, 0.88, -319.9, 0.045, 0.045, 8)], 0xf1f0ea, {});
  b.loft([ringY(x0 + 0.7, 0, z1 - 0.7, 0.22, 0.22, 10), ringY(x0 + 0.7, 0.45, z1 - 0.7, 0.26, 0.26, 10)], 0x8a6a4a, { capB: 0x3a2c20 }); for (let k = 0; k < 7; k++) { const a = k * 0.9; b.beam([x0 + 0.7, 0.45, z1 - 0.7], [x0 + 0.7 + Math.cos(a) * 0.45, 1.25 + (k % 3) * 0.2, z1 - 0.7 + Math.sin(a) * 0.45], 0.16, 0.02, k % 2 ? 0x2f7d4a : 0x3b9159); }
  b.loft([ringY(68.6, 0, z1 - 0.45, 0.17, 0.17, 10), ringY(68.6, 0.62, z1 - 0.45, 0.2, 0.2, 10)], 0x4a5257, { capB: 0x1b1e21 });
}

export function facade(kit, solids, { dx0, dx1, fz, door, dock }, extras) {
  const b = kit.matte, m = kit.metal, z = fz - 0.15;
  // panel joints, wall lamps, downpipes
  for (let x = Math.ceil(dx0 / 3) * 3; x < dx1; x += 3) if (x < dock.x[0] - 0.5 || x > dock.x[1] + 0.5) b.box(x - 0.012, 0.45, z - 0.012, x + 0.012, 4.9, z, 0x8f8876);
  for (const [xa, xb] of [[dx0, dock.x[0]], [dock.x[1], dx1]]) b.box(xa, 2.62, z - 0.012, xb, 2.645, z, 0x8f8876);
  for (let x = Math.ceil(dx0 / 9) * 9 + 4.5; x < dx1; x += 9) if (x < dock.x[0] - 1 || x > dock.x[1] + 1) { m.box(x - 0.16, 3.9, z - 0.16, x + 0.16, 4.02, z, 0x4a5257); kit.glow.box(x - 0.13, 3.8, z - 0.14, x + 0.13, 3.9, z - 0.01, G.lamp); }
  for (const x of [dx0 + 0.6, dock.x[0] - 0.7, dock.x[1] + 0.7, dx1 - 0.6]) m.cyl(x, z - 0.09, 0.06, 0, 5.2, 0x6c757b, 8);
  // crew door outside: frame, small canopy, lamp, sign, kick plate and two bollards
  m.box(door[0] - 0.1, 0, z - 0.07, door[0], 2.3, z, 0x4a5257).box(door[1], 0, z - 0.07, door[1] + 0.1, 2.3, z, 0x4a5257).box(door[0] - 0.1, 2.2, z - 0.07, door[1] + 0.1, 2.3, z, 0x4a5257);
  m.box(door[0] - 0.5, 2.5, z - 1.1, door[1] + 0.5, 2.58, z, 0x4a5257); kit.glow.box(door[0] + 0.5, 2.46, z - 0.7, door[1] - 0.5, 2.5, z - 0.5, G.lamp);
  sign(extras, board('CREW ROOM', { sub: 'Noor Ground Services · staff only' }), (door[0] + door[1]) / 2, 3.05, z - 0.02, 2.2, 0.62, 'N');
  sign(extras, board('A01 SERVICE YARD', { bg: '#f2f2ee', color: '#12303a', sub: 'Tractor bays B1 to B4 · speed limit 25 km/h' }), door[1] + 4, 3.3, z - 0.02, 3.4, 0.85, 'N');
  for (const x of [door[0] - 0.55, door[1] + 0.55]) { kit.gloss.loft([ringY(x, 0, z - 0.9, 0.075, 0.075, 10), ringY(x, 0.95, z - 0.9, 0.075, 0.075, 10), ringY(x, 1.0, z - 0.9, 0.04, 0.04, 10)], (r) => r === 1 ? G.yellow : G.yellow, { capB: true }); b.box(x - 0.08, 0.6, z - 0.98, x + 0.08, 0.72, z - 0.82, 0x1d2023); solids.push({ x0: x - 0.08, x1: x + 0.08, z0: z - 0.98, z1: z - 0.82, y0: 0, y1: 1, tag: 'bollard' }); }
  // baggage dock: shutters on the back wall, bay numbers, a hazard edge, strip lights under the canopy, canopy posts
  const zb = dock.z[1] - 0.15, n = 3, w = (dock.x[1] - dock.x[0]) / n;
  for (let i = 0; i < n; i++) { const xa = dock.x[0] + i * w + 0.9, xb = dock.x[0] + (i + 1) * w - 0.9; m.box(xa, 0, zb - 0.06, xb, 3.4, zb, 0x9aa3a8); for (let y = 0.15; y < 3.4; y += 0.16) b.box(xa, y, zb - 0.068, xb, y + 0.02, zb - 0.06, 0x6c757b);
    m.box(xa - 0.12, 0, zb - 0.1, xa, 3.5, zb, 0x4a5257).box(xb, 0, zb - 0.1, xb + 0.12, 3.5, zb, 0x4a5257).box(xa - 0.12, 3.4, zb - 0.1, xb + 0.12, 3.55, zb, 0x4a5257);
    sign(extras, lettering(String(i + 1), { w: 128, h: 128, color: '#12303a', bg: '#f2c230', font: '700 100px system-ui, Arial, sans-serif' }), (xa + xb) / 2, 3.95, zb - 0.02, 0.5, 0.5, 'N');
    kit.glow.box((xa + xb) / 2 - 1.2, 4.4, fz - 1.0, (xa + xb) / 2 + 1.2, 4.44, fz - 0.8, G.lamp); }
  for (let x = dock.x[0]; x < dock.x[1] - 0.01; x += 1) kit.paint.flat(x, fz - 0.45, x + 0.5, fz - 0.15, G.yellow, 0.03);
  kit.paint.flat(dock.x[0], fz - 0.47, dock.x[1], fz - 0.45, 0x1d2023, 0.031);
  for (const x of [dock.x[0] - 0.25, dock.x[1] + 0.25]) m.cyl(x, fz - 1.45, 0.07, 0, 4.45, 0x6f5a36, 8);
}

/** A charging post at the head of a tractor bay, standing where the plan puts the charger. */
export function charger(kit, x, z) {
  const b = kit.matte;
  b.box(x - 0.55, 0, z - 0.5, x + 0.55, 0.1, z + 0.5, 0x8d8b84);
  kit.gloss.loft([rrY(x - 0.3, z - 0.18, x + 0.3, z + 0.22, 0.1, 0.05, 2), rrY(x - 0.3, z - 0.18, x + 0.3, z + 0.22, 1.5, 0.05, 2), rrY(x - 0.27, z - 0.15, x + 0.27, z + 0.19, 1.56, 0.05, 2)], (r) => r >= 1 ? G.teal : 0xeeeee8, { capB: G.teal });
  b.box(x - 0.2, 1.0, z + 0.22, x + 0.2, 1.32, z + 0.228, 0x16191b); kit.glow.box(x - 0.17, 1.03, z + 0.228, x + 0.17, 1.29, z + 0.232, 0x2c8f6a).box(x - 0.2, 1.4, z + 0.222, x + 0.2, 1.43, z + 0.23, G.lampGreen);
  b.box(x - 0.34, 0.62, z - 0.05, x - 0.3, 0.86, z + 0.1, 0x1d2023);
  for (let k = 0; k < 6; k++) { const a = k / 6 * Math.PI * 2, a2 = (k + 1) / 6 * Math.PI * 2; b.beam([x - 0.36, 0.62 + Math.sin(a) * 0.14, z + 0.02 + Math.cos(a) * 0.14], [x - 0.36, 0.62 + Math.sin(a2) * 0.14, z + 0.02 + Math.cos(a2) * 0.14], 0.035, 0.035, 0x1d2023); }
  for (const s of [-1, 1]) kit.gloss.loft([ringY(x + s * 0.47, 0.1, z + 0.42, 0.05, 0.05, 8), ringY(x + s * 0.47, 0.8, z + 0.42, 0.05, 0.05, 8)], G.yellow, { capB: true });
}
