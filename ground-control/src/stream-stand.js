// Streamed after control: the rest of Stand A01. Markings, slab joints, the full aircraft, boarding
// bridge, belt loader, catering truck, floodlight masts and the lounge shell.
import { Kit, G, ringY } from './batch.js';
import { DATA as D, materials, solid } from './world.js';
import { aster } from './aster.js';
import { personMesh } from './art.js';
import { lettering, decal } from './materials.js';

export function build(scene, solids) {
  const S = D.stand, A = D.aircraft, [nx, nz] = D.gate.nose, kit = new Kit(), b = kit.matte, p = kit.paint, g = kit.glass, w = kit.gloss;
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
  aster(kit, solids, nx, nz, { full: true, scene });

  // boarding bridge: fixed link from the lounge, rotunda on its column, tunnel down to door L1
  const [rx, rz] = S.rotunda, [cx, cz] = S.cab;
  w.beam([rx, 7.2, S.facadeZ], [rx, 5.6, rz + 2.6], 2.6, 2.8, G.white); solid(kit.metal, solids, rx - 0.8, 0, rz - 0.8, rx + 0.8, 4.0, rz + 0.8, G.steel, 'rotunda-column');
  w.loft([ringY(rx, 4.0, rz, 3, 3, 24), ringY(rx, 7.2, rz, 3, 3, 24)], G.white, { capA: true, capB: 0xd9d8d2 }).beam([rx - 2.2, 5.5, rz - 2], [cx + 1.6, 4.75, cz + 0.4], 2.5, 2.7, G.white).box(cx - 1.4, 3.3, cz - 1.7, cx + 1.9, 6.1, cz + 1.7, 0xc9ccce);
  w.beam([rx - 2.2, 4.45, rz - 2], [cx + 1.6, 3.7, cz + 0.4], 2.54, 0.3, G.teal); g.beam([rx - 2.2, 5.9, rz - 2], [cx + 1.6, 5.15, cz + 0.4], 2.56, 0.9, G.glass); kit.matte.box(cx - 1.75, 3.3, cz - 1.5, cx - 1.4, 5.9, cz + 1.5, 0x2a2f33); // cab bellows
  kit.matte.wheel(cx + 2.9, 0.45, cz + 1.8, 0.45, 0.3).wheel(cx + 3.9, 0.45, cz + 1.8, 0.45, 0.3);
  solid(kit.metal, solids, cx + 2.2, 0.5, cz + 1.2, cx + 4.6, 3.4, cz + 2.4, G.steel, 'bridge-bogie').y0 = 0; w.box(cx + 2.6, 3.4, cz + 1.5, cx + 4.2, 3.6, cz + 2.1, G.yellow);

  // belt loader at the aft hold, catering truck at door R1
  const L = S.loader, C = S.catering;
  b.beam([L.rear[0], 1.0, L.rear[1]], [L.tip[0], 2.05, L.tip[1]], 0.9, 0.22, 0x24282b); kit.metal.beam([L.rear[0], 1.14, L.rear[1] - 0.47], [L.tip[0], 2.19, L.tip[1] - 0.47], 0.05, 0.1, G.steel).beam([L.rear[0], 1.14, L.rear[1] + 0.47], [L.tip[0], 2.19, L.tip[1] + 0.47], 0.05, 0.1, G.steel);
  solid(w, solids, L.rear[0], 0.35, L.rear[1] - 1.0, L.rear[0] + 5.4, 1.0, L.rear[1] + 1.0, G.white, 'belt-loader').y0 = 0; for (const dx of [0.9, 4.5]) for (const k of [-1, 1]) kit.matte.wheel(L.rear[0] + dx, 0.36, L.rear[1] + k * 0.85, 0.36, 0.26);
  w.box(L.rear[0], 0.5, L.rear[1] - 1.005, L.rear[0] + 5.4, 0.58, L.rear[1] + 1.005, G.teal);
  w.box(L.rear[0] + 0.3, 1.0, L.rear[1] + 0.2, L.rear[0] + 1.5, 1.9, L.rear[1] + 0.95, G.teal);
  solid(kit.matte, solids, C.rear[0], 0.5, C.rear[1] - 1.25, C.tip[0] - 0.4, 1.3, C.rear[1] + 1.25, 0x3b4247, 'catering-truck').y0 = 0; w.box(C.rear[0], 1.3, C.rear[1] - 1.1, C.rear[0] + 2, 2.7, C.rear[1] + 1.1, G.white); g.box(C.rear[0] - 0.02, 1.9, C.rear[1] - 0.95, C.rear[0] + 0.9, 2.55, C.rear[1] + 0.95, G.glass);
  for (const dx of [1.1, 6.6]) for (const k of [-1, 1]) kit.matte.wheel(C.rear[0] + dx, 0.5, C.rear[1] + k * 1.08, 0.5, 0.32);
  w.box(C.rear[0] + 2.3, 3.3, C.rear[1] - 1.25, C.tip[0] - 0.1, 5.7, C.rear[1] + 1.25, G.white).box(C.rear[0] + 2.3, 5.7, C.rear[1] - 1.25, C.tip[0] - 0.1, 5.82, C.rear[1] + 1.25, G.teal).box(C.rear[0] + 2.29, 3.3, C.rear[1] - 1.26, C.tip[0] - 0.09, 3.6, C.rear[1] + 1.26, G.teal);
  for (const k of [-1, 1]) kit.metal.beam([C.rear[0] + 3, 1.4, C.rear[1] + k], [C.tip[0] - 1, 3.2, C.rear[1] + k], 0.12, 0.12, G.steel).beam([C.tip[0] - 1, 1.4, C.rear[1] + k], [C.rear[0] + 3, 3.2, C.rear[1] + k], 0.12, 0.12, G.steel);

  // masts, ground power, hydrant, cones, chocks and three standing figures for scale
  for (const [x, z] of S.masts) { kit.metal.loft([ringY(x, 0, z, 0.32, 0.32, 10), ringY(x, 25, z, 0.16, 0.16, 10)], G.steel, {}); solids.push({ x0: x - 0.3, x1: x + 0.3, z0: z - 0.3, z1: z + 0.3, y0: 0, y1: 25, tag: 'mast' }); b.box(x - 1.6, 25, z - 1.4, x + 1.6, 25.5, z + 0.4, 0x2a2f33); for (let i = 0; i < 4; i++) kit.glow.box(x - 1.45 + i * 0.75, 24.94, z - 1.3, x - 0.85 + i * 0.75, 25, z - 0.5, G.lamp); }
  solid(w, solids, S.gpu[0] - 1.1, 0.25, S.gpu[1] - 0.7, S.gpu[0] + 1.1, 1.3, S.gpu[1] + 0.7, G.yellow, 'ground-power').y0 = 0; for (const dx of [-0.75, 0.75]) for (const k of [-1, 1]) kit.matte.wheel(S.gpu[0] + dx, 0.2, S.gpu[1] + k * 0.6, 0.2, 0.14); b.cyl(S.hydrant[0], S.hydrant[1], 0.55, 0, 0.03, G.dark);
  for (const [x, z] of [[nx - 17.7, nz - 25.3], [nx + 17.7, nz - 25.3], [nx, nz - 40.2], [nx - 5.8, nz - 10.6], [nx + 5.8, nz - 10.6]]) { b.box(x - 0.19, 0, z - 0.19, x + 0.19, 0.03, z + 0.19, 0x24282b); w.loft([ringY(x, 0.03, z, 0.15, 0.15, 10), ringY(x, 0.3, z, 0.09, 0.09, 10), ringY(x, 0.36, z, 0.078, 0.078, 10), ringY(x, 0.56, z, 0.03, 0.03, 10)], (r) => r === 1 || r === 2 ? G.white : G.hi, { capB: true }); }
  b.box(nx - 0.5, 0, nz - A.noseGear - 0.75, nx + 0.5, 0.2, nz - A.noseGear - 0.45, G.yellow).box(nx - 0.5, 0, nz - A.noseGear + 0.45, nx + 0.5, 0.2, nz - A.noseGear + 0.75, G.yellow);
  const crew = [[nx + 1.2, nz + 6, 0.4], [L.rear[0] + 2, L.rear[1] + 1.8, -1.2], [nx - 17, nz - 22.6, 2.4]].map(([x, z, face]) => { const m = personMesh(); m.position.set(x, 0, z); m.rotation.y = face; scene.add(m);
    solids.push({ x0: x - 0.25, x1: x + 0.25, z0: z - 0.25, z1: z + 0.25, y0: 0, y1: 1.7, tag: 'crew' }); return m; });

  // lounge above the ground floor: floor slab, glazing behind bronze fins, and a deep roof with a thin white edge
  b.box(dx0, 6, S.facadeZ - 0.4, dx1, 6.4, -306, G.roof).box(dx0, 15.3, S.facadeZ - 5, dx1, 15.9, -306, 0xe9e6dc); w.box(dx0, 15.9, S.facadeZ - 5.4, dx1, 16.05, -306, G.white); kit.metal.box(dx0, 15.2, S.facadeZ - 5, dx1, 15.3, S.facadeZ - 0.4, G.bronze);
  for (let x = dx0; x <= dx1; x += 6) kit.metal.box(x - 0.06, 6.4, S.facadeZ - 0.28, x + 0.06, 15.2, S.facadeZ - 0.12, 0x5b6368);
  for (let x = dx0 + 1.5; x < dx1; x += 3) { if (Math.abs(x - nx) < 2) continue; kit.metal.box(x - 0.05, 6.4, S.facadeZ - 0.95, x + 0.05, 15.2, S.facadeZ - 0.3, G.bronze); }
  kit.metal.box(dx0, 10.7, S.facadeZ - 0.26, dx1, 10.8, S.facadeZ - 0.12, 0x5b6368);
  g.box(dx0, 6.4, S.facadeZ - 0.2, dx1, 15.2, S.facadeZ - 0.14, G.glass);
  b.box(dx0, 6.4, -329.6, dx1, 15.2, -329.4, 0x3a332b); // dim interior behind the glass
  b.box(nx - 1.6, 9.5, S.facadeZ - 0.62, nx + 1.6, 11.3, S.facadeZ - 0.3, 0x12303a);
  const sign = decal([[[nx + 1.5, 9.6, S.facadeZ - 0.63], [nx - 1.5, 9.6, S.facadeZ - 0.63]], [[nx + 1.5, 11.2, S.facadeZ - 0.63], [nx - 1.5, 11.2, S.facadeZ - 0.63]]], lettering('A01', { w: 384, h: 205, color: '#f2c230', font: '700 150px system-ui, Arial, sans-serif', sub: 'GATE' })); if (sign) scene.add(sign);

  scene.add(...kit.meshes(materials));
  // moving parts: bags riding the belt up to the aft hold, the crew shifting their weight, the aircraft beacon
  const bags = [0x1f3b5c, 0xa23a2e, 0x2f6b4a, 0x6b4a2f].map(col => { const k2 = new Kit(); k2.matte.box(-0.3, 0, -0.22, 0.3, 0.3, 0.22, col).box(-0.07, 0.3, -0.03, 0.07, 0.34, 0.03, 0x1d2023); const m = k2.meshes(materials, { auto: true })[0]; scene.add(m); return m; });
  const strobe = new Kit(); strobe.glow.box(nx - 0.09, 5.76, nz - 16 - 0.13, nx + 0.09, 5.84, nz - 16 + 0.13, G.lampRed); const beacon = strobe.meshes(materials)[0]; scene.add(beacon);
  const slope = Math.atan2(2.05 - 1.0, L.tip[0] - L.rear[0]);
  const update = time => {
    bags.forEach((m, i) => { const u = (time * 0.11 + i / bags.length) % 1; m.position.set(L.rear[0] + 0.5 + (L.tip[0] - L.rear[0] - 0.9) * u, 1.12 + (2.05 - 1.0) * u, L.rear[1]); m.rotation.z = slope; m.visible = u < 0.97; });
    crew.forEach((m, i) => { m.rotation.z = Math.sin(time * 0.5 + i * 2.1) * 0.02; m.rotation.x = Math.sin(time * 0.37 + i) * 0.015; });
    beacon.visible = time % 1.2 < 0.12;
  };
  return { update, crew, triangles: kit.triangles + crew.reduce((a, m) => a + m.userData.triangles, 0) + bags.length * 20 };
}
