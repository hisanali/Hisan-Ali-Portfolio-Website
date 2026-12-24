// Streamed after control: the rest of Stand A01. Markings, slab joints, the full aircraft, boarding
// bridge, belt loader, catering truck, floodlight masts and the lounge shell.
import { Batch, G } from './batch.js';
import { DATA as D, materials, solid, aircraft } from './world.js';

export function build(scene, solids) {
  const S = D.stand, A = D.aircraft, [nx, nz] = D.gate.nose, b = new Batch(), p = new Batch(), g = new Batch();
  const dx0 = S.detail.x[0], dx1 = S.detail.x[1], dz0 = S.detail.z[0];

  // 5 m slabs with a heavier expansion joint every 25 m
  for (let x = dx0; x <= dx1; x += 5) p.line(x, dz0, x, S.roadZ[0], x % 25 === 0 ? 0.12 : 0.05, G.joint, 0.012);
  for (let z = dz0 + 4; z < S.roadZ[0]; z += 5) p.line(dx0, z, dx1, z, (z + 430) % 25 === 0 ? 0.12 : 0.05, G.joint, 0.012);

  // stand markings, as dimensioned on sheet GC-00-A01
  p.line(dx0, S.taxilaneZ, dx1, S.taxilaneZ, 0.18, G.yellow).line(nx, -404, nx, S.stop[1] + 1.2, 0.18, G.yellow).line(nx - 3, S.stop[1], nx + 3, S.stop[1], 0.3, G.yellow).line(nx - 2, S.stop[1] - 3.2, nx + 2, S.stop[1] - 3.2, 0.16, G.yellow);
  for (const sx of [118, 162]) for (let i = 0; i < 10; i++) { const q = t => [(1 - t) * (1 - t) * sx + 2 * t * (1 - t) * nx + t * t * nx, (1 - t) * (1 - t) * S.taxilaneZ + 2 * t * (1 - t) * S.taxilaneZ + t * t * -403], a = q(i / 10), c = q((i + 1) / 10); p.line(a[0], a[1], c[0], c[1], 0.18, G.yellow); }
  p.flat(nx - 3.6, -412.6, nx + 3.6, -408.8, G.dark, 0.015).outline(nx - 3.6, -412.6, nx + 3.6, -408.8, 0.14, G.yellow);
  p.outline(119, -396, 161, -346, 0.22, G.red).line(dx0, S.rear, dx1, S.rear, 0.2, G.red, 0.02, 1.2, 0.8);
  const [l0, l1] = S.lane;
  p.line(l0, -340.4, l0, -394, 0.14, G.white, 0.02, 1.5, 1).line(l1, -340.4, l1, -388, 0.14, G.white, 0.02, 1.5, 1);
  const arc = (cx, cz, r) => { for (let i = 0; i < 16; i++) { const a0 = Math.PI + i / 16 * Math.PI, a1 = Math.PI + (i + 0.6) / 16 * Math.PI; p.line(cx + Math.cos(a0) * r, cz + Math.sin(a0) * r, cx + Math.cos(a1) * r, cz + Math.sin(a1) * r, 0.14, G.white); } };
  arc((l0 + 130.1) / 2, -394, (130.1 - l0) / 2); arc((l1 + 125.6) / 2, -394, (125.6 - l1) / 2);
  const cb = S.cartBox;
  p.flat(cb.x[0], cb.z[0], cb.x[1], cb.z[1], 0xc9cbc6, 0.014).outline(cb.x[0], cb.z[0], cb.x[1], cb.z[1], 0.16, G.white);
  for (const [x, z, sx, sz] of [[cb.x[0], cb.z[0], 1, 1], [cb.x[1], cb.z[0], -1, 1], [cb.x[0], cb.z[1], 1, -1], [cb.x[1], cb.z[1], -1, -1]]) p.line(x, z + sz * 1.1, x, z, 0.3, G.yellow, 0.024).line(x, z, x + sx * 1.1, z, 0.3, G.yellow, 0.024);
  p.line(cb.x[0] - 0.5, -376.9, cb.x[1] + 0.5, -376.9, 0.22, G.yellow, 0.024).line(cb.x[0] - 2.2, -375.7, cb.x[1] + 2.2, -375.7, 0.26, G.red, 0.024);
  p.outline(145.9, -350, 149.1, -347, 0.13, G.white);
  for (let i = 0; i < 8; i++) p.line(151.5 + i * 1.6, -341.5, 147 + i * 1.6, -351, 0.18, G.red); // bridge keep-clear zone

  // the rest of the aircraft
  aircraft(b, solids, nx, nz, { detail: true, body: false });

  // boarding bridge: fixed link from the lounge, rotunda on its column, tunnel down to door L1
  const [rx, rz] = S.rotunda, [cx, cz] = S.cab;
  b.beam([rx, 7.2, S.facadeZ], [rx, 5.6, rz + 2.6], 2.6, 2.8, G.white); solid(b, solids, rx - 0.8, 0, rz - 0.8, rx + 0.8, 4.0, rz + 0.8, G.steel, 'rotunda-column');
  b.cyl(rx, rz, 3, 4.0, 7.2, G.white, 16).beam([rx - 2.2, 5.5, rz - 2], [cx + 1.6, 4.75, cz + 0.4], 2.5, 2.7, G.white).box(cx - 1.4, 3.3, cz - 1.7, cx + 1.9, 6.1, cz + 1.7, G.aircraftDark);
  solid(b, solids, cx + 2.2, 0, cz + 1.2, cx + 4.6, 3.4, cz + 2.4, G.steel, 'bridge-bogie'); b.box(cx + 2.6, 3.4, cz + 1.5, cx + 4.2, 3.6, cz + 2.1, G.yellow);

  // belt loader at the aft hold, catering truck at door R1
  const L = S.loader, C = S.catering;
  b.beam([L.rear[0], 1.0, L.rear[1]], [L.tip[0], 2.05, L.tip[1]], 0.9, 0.22, G.dark); solid(b, solids, L.rear[0], 0.3, L.rear[1] - 1.0, L.rear[0] + 5.4, 1.0, L.rear[1] + 1.0, G.white, 'belt-loader');
  b.box(L.rear[0] + 0.3, 1.0, L.rear[1] + 0.2, L.rear[0] + 1.5, 1.9, L.rear[1] + 0.95, G.teal);
  solid(b, solids, C.rear[0], 0.4, C.rear[1] - 1.25, C.tip[0] - 0.4, 1.3, C.rear[1] + 1.25, G.white, 'catering-truck'); b.box(C.rear[0], 1.3, C.rear[1] - 1.1, C.rear[0] + 2, 2.7, C.rear[1] + 1.1, G.white);
  b.box(C.rear[0] + 2.3, 3.3, C.rear[1] - 1.25, C.tip[0] - 0.1, 5.7, C.rear[1] + 1.25, G.white).box(C.rear[0] + 2.3, 5.7, C.rear[1] - 1.25, C.tip[0] - 0.1, 5.82, C.rear[1] + 1.25, G.teal);
  for (const k of [-1, 1]) b.beam([C.rear[0] + 3, 1.4, C.rear[1] + k], [C.tip[0] - 1, 3.2, C.rear[1] + k], 0.12, 0.12, G.steel).beam([C.tip[0] - 1, 1.4, C.rear[1] + k], [C.rear[0] + 3, 3.2, C.rear[1] + k], 0.12, 0.12, G.steel);

  // masts, ground power, hydrant, cones, chocks and three standing figures for scale
  for (const [x, z] of S.masts) { solid(b, solids, x - 0.3, 0, z - 0.3, x + 0.3, 25, z + 0.3, G.steel, 'mast'); b.box(x - 1.6, 25, z - 1.4, x + 1.6, 25.5, z + 0.4, G.dark); }
  solid(b, solids, S.gpu[0] - 1.1, 0, S.gpu[1] - 0.7, S.gpu[0] + 1.1, 1.3, S.gpu[1] + 0.7, G.yellow, 'ground-power'); b.cyl(S.hydrant[0], S.hydrant[1], 0.55, 0, 0.03, G.dark);
  for (const [x, z] of [[nx - 17.7, nz - 25.3], [nx + 17.7, nz - 25.3], [nx, nz - 40.2], [nx - 5.8, nz - 10.6], [nx + 5.8, nz - 10.6]]) b.cyl(x, z, 0.18, 0, 0.55, G.hi, 8);
  b.box(nx - 0.5, 0, nz - A.noseGear - 0.75, nx + 0.5, 0.2, nz - A.noseGear - 0.45, G.yellow).box(nx - 0.5, 0, nz - A.noseGear + 0.45, nx + 0.5, 0.2, nz - A.noseGear + 0.75, G.yellow);
  for (const [x, z, c] of [[nx + 1.2, nz + 6, G.hi], [L.rear[0] + 2, L.rear[1] + 1.8, G.hi], [nx - 17, nz - 22.6, G.yellow]]) { b.cyl(x, z, 0.24, 0, 1.45, G.dark, 8).cyl(x, z, 0.27, 0.95, 1.45, c, 8).cyl(x, z, 0.13, 1.47, 1.72, G.wood, 8); solids.push({ x0: x - 0.25, x1: x + 0.25, z0: z - 0.25, z1: z + 0.25, y0: 0, y1: 1.7, tag: 'crew' }); }

  // lounge shell above the ground floor: floor slab, glass wall, roof with its overhang
  b.box(dx0, 6, S.facadeZ - 0.4, dx1, 6.4, -306, G.roof).box(dx0, 15.2, S.facadeZ - 5, dx1, 15.9, -306, G.roof);
  for (let x = dx0; x <= dx1; x += 6) b.box(x - 0.1, 6.4, S.facadeZ - 0.3, x + 0.1, 15.2, S.facadeZ - 0.1, G.steel);
  g.box(dx0, 6.4, S.facadeZ - 0.2, dx1, 15.2, S.facadeZ - 0.14, G.glass);
  b.box(nx - 1.4, 9.6, S.facadeZ - 0.5, nx + 1.4, 11.2, S.facadeZ - 0.3, G.dark).box(nx - 1.2, 9.8, S.facadeZ - 0.55, nx + 1.2, 11.0, S.facadeZ - 0.5, G.yellow); // gate sign position

  const mesh = b.mesh(materials.solid), paint = p.mesh(materials.paint, { shadow: false }), glass = g.mesh(materials.glass, { shadow: false, receive: false });
  scene.add(mesh, paint, glass);
  return { triangles: b.triangles + p.triangles + g.triangles };
}
