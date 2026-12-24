// Critical chunk: everything the first minute needs. The crew room, the service yard, tractor T-07
// and the carts on the dock. The aircraft arrives with the stand chunk, before the crew door opens. All positions come from data/a01.json, which is
// generated from the Phase 00 plan, so the grey-box and the drawings share one set of coordinates.
import { Kit, G } from './batch.js';
import { materials } from './materials.js';
import { tractorMesh, cartMesh } from './art.js';
import { front, crewRoom, facade, charger } from './dress.js';
import D from '../data/a01.json' with { type: 'json' };

export { materials };
export const DATA = D;
const S = D.stand;
export const BOUNDS = { x0: S.detail.x[0] - 8, x1: S.detail.x[1] + 8, z0: S.detail.z[0] - 4, z1: -306 };
export const ROOM = { x0: 58, x1: 78, z0: -330, z1: -312, h: 3.2, door: [69.2, 70.8] };

// A solid block that people and vehicles cannot pass through.
export function solid(b, solids, x0, y0, z0, x1, y1, z1, col, tag) { b.box(x0, y0, z0, x1, y1, z1, col); const s = { x0, x1, z0, z1, y0, y1, tag }; solids.push(s); return s; }

export function buildCritical(scene) {
  const kit = new Kit(), b = kit.matte, p = kit.paint, solids = [];
  const { x0, x1, z0, z1, h, door } = ROOM, dx0 = S.detail.x[0], dx1 = S.detail.x[1], fz = S.facadeZ;

  // ground the player can reach in the first minute
  b.box(dx0, -0.3, S.detail.z[0], dx1, 0, S.roadZ[0], G.concrete).box(dx0, -0.3, S.roadZ[0], dx1, 0, S.roadZ[1], G.asphalt).box(dx0, -0.3, S.roadZ[1], dx1, 0, fz, G.kerb);
  p.line(dx0, -339.75, dx1, -339.75, 0.15, G.white).line(dx0, -332.25, dx1, -332.25, 0.15, G.white).line(dx0, -336, dx1, -336, 0.12, G.white, 0.02, 3, 3);
  for (let z = -339.6; z < -332.4; z += 1) p.flat(68, z, 72, z + 0.5, G.white);
  for (let i = 0; i < 4; i++) { const x = 60 + i * 4; p.outline(x, -352, x + 4, -342, 0.14, G.white); solids.push({ x0: x + 1.5, x1: x + 2.5, z0: -353.3, z1: -352.4, y0: 0, y1: 1.6, tag: 'charger' }); charger(kit, x + 2, -352.85); }

  // terminal ground floor: facade, dock recess and the crew room
  const wall = (ax, az, bx, bz, y0 = 0, y1 = 6, col = G.wall) => solid(b, solids, Math.min(ax, bx) - 0.15, y0, Math.min(az, bz) - 0.15, Math.max(ax, bx) + 0.15, y1, Math.max(az, bz) + 0.15, col, 'wall');
  const WIN = [[60.4, 67.4], [72.6, 77]]; front(kit, solids, dx0, door[0], fz, WIN); front(kit, solids, door[1], S.dock.x[0], fz, WIN); wall(S.dock.x[1], fz, dx1, fz);
  b.box(door[0], 2.2, fz - 0.15, door[1], 6, fz + 0.15, G.wall); b.box(S.dock.x[0], 4.6, fz - 0.15, S.dock.x[1], 6, fz + 0.15, G.wall);
  wall(S.dock.x[0], fz, S.dock.x[0], S.dock.z[1]); wall(S.dock.x[0], S.dock.z[1], S.dock.x[1], S.dock.z[1]); wall(S.dock.x[1], S.dock.z[1], S.dock.x[1], fz);
  b.box(S.dock.x[0], -0.01, fz, S.dock.x[1], 0.01, S.dock.z[1], G.wallDark);
  wall(x0, fz, x0, z1, 0, h); wall(x1, S.dock.z[1], x1, z1, 0, h); wall(x0, z1, 66, z1, 0, h); wall(68, z1, x1, z1, 0, h);
  solid(b, solids, 66, 0, z1 - 0.08, 68, 2.1, z1 + 0.08, G.steel, 'inner-door'); b.box(66, 2.1, z1 - 0.15, 68, h, z1 + 0.15, G.wall);
  b.box(x0, 0, z0, x1, 0.02, z1, G.floor).box(x0, h, z0 - 0.15, x1, h + 0.2, z1, G.ceiling);
  // furniture: lockers, bench, table, wall board, charging dock
  solid(kit.metal, solids, x0 + 0.2, 0, -328.5, x0 + 0.9, 1.9, -318, 0x9aa3a8, 'lockers'); for (let z = -328.5; z < -318; z += 0.75) b.box(x0 + 0.9, 0.05, z - 0.01, x0 + 0.905, 1.85, z + 0.01, 0x5b6368); solid(b, solids, x0 + 1.9, 0, -326.5, x0 + 2.4, 0.45, -320, G.wood, 'bench');
  solid(b, solids, 72.2, 0.7, -320.5, 75.4, 0.78, -318.6, G.wood, 'table'); for (const [x, z] of [[72.3, -320.4], [75.2, -320.4], [72.3, -318.8], [75.2, -318.8]]) b.box(x, 0, z, x + 0.08, 0.7, z + 0.08, G.dark);
  b.box(71.6, 1.1, z1 - 0.2, 76.4, 2.3, z1 - 0.16, G.white).box(71.6, 2.3, z1 - 0.22, 76.4, 2.36, z1 - 0.16, G.teal);
  solid(b, solids, x1 - 0.6, 0.8, -324, x1 - 0.2, 1.2, -321, G.dark, 'charging-dock');
  kit.glow.box(69.2, 2.25, fz + 0.16, 70.8, 2.5, fz + 0.22, G.lampGreen); // exit sign above the crew door
  // facade: dark plinth, bronze band and a canopy over the dock
  b.box(dx0, 0, fz - 0.19, door[0], 0.45, fz - 0.15, G.wallDark).box(door[1], 0, fz - 0.19, S.dock.x[0], 0.45, fz - 0.15, G.wallDark).box(S.dock.x[1], 0, fz - 0.19, dx1, 0.45, fz - 0.15, G.wallDark);
  kit.metal.box(dx0, 4.9, fz - 0.2, dx1, 5.25, fz - 0.15, G.bronze).box(S.dock.x[0] - 0.4, 4.45, fz - 1.6, S.dock.x[1] + 0.4, 4.6, fz, G.bronze);

  const extras = []; crewRoom(kit, solids, ROOM, extras); facade(kit, solids, { dx0, dx1, fz, door, dock: S.dock }, extras);
  scene.add(...kit.meshes(materials)); for (const m of extras) scene.add(m);

  // the crew door: a real leaf that stays shut until the stand has streamed in
  const leaf = new Kit().gloss.box(0, 0, -0.04, 1.6, 2.2, 0.04, G.teal).box(1.3, 1.0, -0.09, 1.4, 1.1, 0.09, G.steel).mesh(materials.gloss);
  leaf.matrixAutoUpdate = true; leaf.position.set(door[0], 0, fz); scene.add(leaf);
  const doorSolid = { x0: door[0], x1: door[1], z0: fz - 0.2, z1: fz + 0.2, y0: 0, y1: 2.2, tag: 'crew-door' }; solids.push(doorSolid);

  const tractor = tractorMesh(), carts = S.dock.carts.map((_, i) => cartMesh(i)); scene.add(tractor, ...carts);
  // things overhead that a camera must not sit inside: the dock canopy, the wall above the openings, the crew-room ceiling
  const blockers = [{ x0: S.dock.x[0] - 0.4, x1: S.dock.x[1] + 0.4, z0: fz - 1.6, z1: fz, y0: 4.3, y1: 4.8 }, { x0: dx0, x1: dx1, z0: fz - 0.2, z1: fz + 0.2, y0: 2.2, y1: 6.2 },
    { x0, x1, z0: z0 - 0.2, z1, y0: h - 0.1, y1: 6.2 }, { x0: S.dock.x[0], x1: S.dock.x[1], z0: fz, z1: S.dock.z[1], y0: 4.4, y1: 6.2 }];
  return { blockers, solids, tractor, carts, door: { leaf, solid: doorSolid, open: 0, target: 0 }, triangles: kit.triangles + tractor.userData.triangles + carts.reduce((a, c) => a + c.userData.triangles, 0) };
}
