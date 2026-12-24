// Critical chunk: everything the first minute needs. The crew room, the service yard, tractor T-07,
// the carts on the dock and a mid-detail aircraft. All positions come from data/a01.json, which is
// generated from the Phase 00 plan, so the grey-box and the drawings share one set of coordinates.
import { Group, MeshLambertMaterial } from 'three';
import { Batch, G } from './batch.js';
import D from '../data/a01.json' with { type: 'json' };

export const DATA = D;
const S = D.stand, A = D.aircraft, [nx, nz] = D.gate.nose;
export const BOUNDS = { x0: S.detail.x[0] - 8, x1: S.detail.x[1] + 8, z0: S.detail.z[0] - 4, z1: -306 };
export const ROOM = { x0: 58, x1: 78, z0: -330, z1: -312, h: 3.2, door: [69.2, 70.8] };

export const materials = {
  solid: new MeshLambertMaterial({ vertexColors: true }),
  paint: new MeshLambertMaterial({ vertexColors: true, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }),
  glass: new MeshLambertMaterial({ color: G.glass, transparent: true, opacity: 0.32, depthWrite: false })
};

// A solid block that people and vehicles cannot pass through.
export function solid(b, solids, x0, y0, z0, x1, y1, z1, col, tag) { b.box(x0, y0, z0, x1, y1, z1, col); const s = { x0, x1, z0, z1, y0, y1, tag }; solids.push(s); return s; }

// The Aster 360 as blocks. detail=false is the critical mid-detail body; detail=true adds the rest.
export function aircraft(b, solids, x, z, { detail = false, body = true } = {}) {
  const t = d => z - d; // distance back from the nose, the aircraft points south
  if (body) {
    b.tube(x, [[t(0), 3.3, 0.15], [t(0.9), 3.45, 0.95], [t(2.6), 3.65, 1.6], [t(5.5), 3.7, 1.95], [t(25.5), 3.7, 1.95], [t(31), 4.1, 1.5], [t(36), 4.75, 0.75], [t(A.length), 5.0, 0.3]], G.aircraft, 16);
    for (const k of [1, -1]) b.prism([[x + k * 1.9, t(14.2)], [x + k * 17, t(22.3)], [x + k * A.span / 2, t(24)], [x + k * 6.5, t(22.4)], [x + k * 1.9, t(22.8)]], 2.7, 3.05, G.aircraftDark);
    b.prism([[x - 0.16, t(30.2)], [x + 0.16, t(30.2)], [x + 0.16, t(38.4)], [x - 0.16, t(38.4)]], 5.2, 7.4, G.teal);
    b.prism([[x - 0.14, t(34.2)], [x + 0.14, t(34.2)], [x + 0.14, t(38.6)], [x - 0.14, t(38.6)]], 7.4, A.height, G.teal);
    solids.push({ x0: x - 1.95, x1: x + 1.95, z0: t(A.length), z1: t(0.4), y0: 1.75, y1: 5.7, tag: 'fuselage' });
  }
  if (detail) {
    for (const k of [1, -1]) {
      b.tube(x + k * 5.8, [[t(11.6), 1.75, 0.95], [t(12.4), 1.75, 1.08], [t(15.4), 1.75, 1.0], [t(16.4), 1.8, 0.55]], G.aircraftDark, 12);
      solids.push({ x0: x + k * 5.8 - 1.1, x1: x + k * 5.8 + 1.1, z0: t(16.4), z1: t(11.6), y0: 0.65, y1: 2.85, tag: 'engine' });
      b.prism([[x + k * 0.5, t(33.4)], [x + k * 6.2, t(37.3)], [x + k * 6.2, t(38.3)], [x + k * 0.5, t(37.5)]], 4.85, 5.05, G.aircraftDark);
      solid(b, solids, x + k * 3.8 - 0.45, 0, t(A.mainGear) - 0.6, x + k * 3.8 + 0.45, 2.7, t(A.mainGear) + 0.6, G.dark, 'gear');
    }
    solid(b, solids, x - 0.3, 0, t(A.noseGear) - 0.4, x + 0.3, 1.9, t(A.noseGear) + 0.4, G.dark, 'gear');
    // door and hold outlines as raised panels, so the working points can be found by eye
    b.box(x + 1.93, 3.4, t(A.doorL1) - 0.45, x + 1.99, 5.3, t(A.doorL1) + 0.45, G.teal).box(x - 1.99, 3.4, t(A.doorL1) - 0.45, x - 1.93, 5.3, t(A.doorL1) + 0.45, G.teal);
    for (const d of [A.holdFwd, A.holdAft]) b.box(x - 1.86, 2.0, t(d) - 0.9, x - 1.78, 3.2, t(d) + 0.9, G.dark);
  }
}

export function tractorMesh() {
  const b = new Batch(); // local frame: front is -Z, centre on the ground
  b.box(-0.72, 0.32, -1.6, 0.72, 0.92, 1.6, G.white).box(-0.75, 0.3, -1.66, 0.75, 0.62, -1.5, G.yellow).box(-0.6, 0.92, -1.5, 0.6, 1.12, -0.55, G.white);
  b.box(-0.55, 0.92, 0.15, 0.55, 1.02, 0.85, G.teal).box(-0.55, 1.02, 0.75, 0.55, 1.5, 0.87, G.teal).box(-0.05, 0.92, -0.5, 0.05, 1.3, -0.42, G.dark).box(-0.2, 1.26, -0.52, 0.2, 1.34, -0.36, G.dark);
  for (const [x, z] of [[-0.68, -0.5], [0.64, -0.5], [-0.68, 1.02], [0.64, 1.02]]) b.box(x, 0.92, z, x + 0.04, 1.88, z + 0.04, G.dark);
  b.box(-0.72, 1.88, -0.55, 0.72, 1.95, 1.1, G.white).box(-0.1, 1.95, 0.2, 0.1, 2.08, 0.4, G.hi).box(-0.08, 0.42, 1.6, 0.08, 0.5, 1.82, G.dark);
  for (const [x, z] of [[-0.75, -0.95], [0.55, -0.95], [-0.75, 0.95], [0.55, 0.95]]) b.box(x, 0, z - 0.3, x + 0.2, 0.6, z + 0.3, G.dark);
  const g = new Group(); const m = b.mesh(materials.solid); m.matrixAutoUpdate = true; g.add(m); g.userData.triangles = b.triangles; return g;
}

export function cartMesh(i) { // local frame: front is -Z, centre on the ground, drawbar reaching forward
  const b = new Batch(), c = D.cart, w = c.width / 2, l = c.length / 2;
  b.box(-w, 0.45, -l, w, 0.6, l, G.steel).box(-w, 1.78, -l, w, c.height, l, G.white);
  for (const [x, z] of [[-w, -l], [w - 0.06, -l], [-w, l - 0.06], [w - 0.06, l - 0.06]]) b.box(x, 0.6, z, x + 0.06, 1.78, z + 0.06, G.steel);
  for (const [x, z] of [[-w, -l + 0.3], [w - 0.18, -l + 0.3], [-w, l - 0.8], [w - 0.18, l - 0.8]]) b.box(x, 0, z, x + 0.18, 0.45, z + 0.5, G.dark);
  const bags = [G.teal, G.wood, G.red, G.dark, G.green, G.steel];
  for (let k = 0; k < 5; k++) b.box(-w + 0.12, 0.6, -l + 0.15 + k * 0.56, w - 0.12, 1.0 + ((k * 7 + i * 3) % 5) * 0.14, -l + 0.62 + k * 0.56, bags[(k + i * 2) % 6]);
  b.box(-0.04, 0.42, -l - 0.9, 0.04, 0.5, -l, G.dark).box(-0.09, 0.4, -l - 0.9, 0.09, 0.52, -l - 0.78, G.yellow);
  const g = new Group(), m = b.mesh(materials.solid); m.matrixAutoUpdate = true; g.add(m); g.userData.triangles = b.triangles; return g;
}

export function buildCritical(scene) {
  const b = new Batch(), p = new Batch(), solids = [];
  const { x0, x1, z0, z1, h, door } = ROOM, dx0 = S.detail.x[0], dx1 = S.detail.x[1], fz = S.facadeZ;

  // ground the player can reach in the first minute
  b.box(dx0, -0.3, S.detail.z[0], dx1, 0, S.roadZ[0], G.concrete).box(dx0, -0.3, S.roadZ[0], dx1, 0, S.roadZ[1], G.asphalt).box(dx0, -0.3, S.roadZ[1], dx1, 0, fz, G.kerb);
  p.line(dx0, -339.75, dx1, -339.75, 0.15, G.white).line(dx0, -332.25, dx1, -332.25, 0.15, G.white).line(dx0, -336, dx1, -336, 0.12, G.white, 0.02, 3, 3);
  for (let z = -339.6; z < -332.4; z += 1) p.flat(68, z, 72, z + 0.5, G.white);
  for (let i = 0; i < 4; i++) { const x = 60 + i * 4; p.outline(x, -352, x + 4, -342, 0.14, G.white); solid(b, solids, x + 1.5, 0, -353.3, x + 2.5, 1.3, -352.4, G.green, 'charger'); }

  // terminal ground floor: facade, dock recess and the crew room
  const wall = (ax, az, bx, bz, y0 = 0, y1 = 6, col = G.wall) => solid(b, solids, Math.min(ax, bx) - 0.15, y0, Math.min(az, bz) - 0.15, Math.max(ax, bx) + 0.15, y1, Math.max(az, bz) + 0.15, col, 'wall');
  wall(dx0, fz, door[0], fz); wall(door[1], fz, S.dock.x[0], fz); wall(S.dock.x[1], fz, dx1, fz);
  b.box(door[0], 2.2, fz - 0.15, door[1], 6, fz + 0.15, G.wall); b.box(S.dock.x[0], 4.6, fz - 0.15, S.dock.x[1], 6, fz + 0.15, G.wall);
  wall(S.dock.x[0], fz, S.dock.x[0], S.dock.z[1]); wall(S.dock.x[0], S.dock.z[1], S.dock.x[1], S.dock.z[1]); wall(S.dock.x[1], S.dock.z[1], S.dock.x[1], fz);
  b.box(S.dock.x[0], -0.01, fz, S.dock.x[1], 0.01, S.dock.z[1], G.wallDark);
  wall(x0, fz, x0, z1, 0, h); wall(x1, S.dock.z[1], x1, z1, 0, h); wall(x0, z1, 66, z1, 0, h); wall(68, z1, x1, z1, 0, h);
  solid(b, solids, 66, 0, z1 - 0.08, 68, 2.1, z1 + 0.08, G.steel, 'inner-door'); b.box(66, 2.1, z1 - 0.15, 68, h, z1 + 0.15, G.wall);
  b.box(x0, 0, z0, x1, 0.02, z1, G.floor).box(x0, h, z0 - 0.15, x1, h + 0.2, z1, G.ceiling);
  // furniture: lockers, bench, table, wall board, charging dock
  solid(b, solids, x0 + 0.2, 0, -328.5, x0 + 0.9, 1.9, -318, G.steel, 'lockers'); solid(b, solids, x0 + 1.9, 0, -326.5, x0 + 2.4, 0.45, -320, G.wood, 'bench');
  solid(b, solids, 72.2, 0.7, -320.5, 75.4, 0.78, -318.6, G.wood, 'table'); for (const [x, z] of [[72.3, -320.4], [75.2, -320.4], [72.3, -318.8], [75.2, -318.8]]) b.box(x, 0, z, x + 0.08, 0.7, z + 0.08, G.dark);
  b.box(71.6, 1.1, z1 - 0.2, 76.4, 2.3, z1 - 0.16, G.white).box(71.6, 2.3, z1 - 0.22, 76.4, 2.36, z1 - 0.16, G.teal);
  solid(b, solids, x1 - 0.6, 0.8, -324, x1 - 0.2, 1.2, -321, G.dark, 'charging-dock');
  b.box(69.2, 2.25, fz + 0.16, 70.8, 2.5, fz + 0.22, G.green); // exit sign above the crew door

  // aircraft at mid detail; the carts are separate meshes because they move
  aircraft(b, solids, nx, nz);

  const mesh = b.mesh(materials.solid), paint = p.mesh(materials.paint, { shadow: false });
  scene.add(mesh, paint);

  // the crew door: a real leaf that stays shut until the stand has streamed in
  const leaf = new Batch().box(0, 0, -0.04, 1.6, 2.2, 0.04, G.teal).box(1.3, 1.0, -0.09, 1.4, 1.1, 0.09, G.steel).mesh(materials.solid);
  leaf.matrixAutoUpdate = true; leaf.position.set(door[0], 0, fz); scene.add(leaf);
  const doorSolid = { x0: door[0], x1: door[1], z0: fz - 0.2, z1: fz + 0.2, y0: 0, y1: 2.2, tag: 'crew-door' }; solids.push(doorSolid);

  const tractor = tractorMesh(), carts = S.dock.carts.map((_, i) => cartMesh(i)); scene.add(tractor, ...carts);
  return { solids, tractor, carts, door: { leaf, solid: doorSolid, open: 0, target: 0 }, triangles: b.triangles + p.triangles + tractor.userData.triangles + carts.reduce((a, c) => a + c.userData.triangles, 0) };
}
