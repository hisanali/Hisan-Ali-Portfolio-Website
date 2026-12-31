// Valley Rescue, piece by piece: the station with its hose tower, and the fire engine and patrol car
// that share it with the city's ambulance.

import * as THREE from 'three';
import { Builder, MAT, shade } from '../gfx/builder';
import { grille, headlamps, runningGear } from '../gfx/coach-trim';
import { house } from '../gfx/car-styles';
import { carGroundShadow } from '../gfx/car-shadow';
import { carMesh, vanMesh } from '../gfx/models';
import { NightBuilder } from '../gfx/night';

type B = Builder;
const TAU = Math.PI * 2, HALF = Math.PI / 2;
const RED = 0xb8402f, CREAM = 0xf3e6c9, BRICK = 0xa9614a, STONE = 0xcbbd9f, SLATE = 0x4d5f66, IRON = 0x2f3a3c, OAK = 0x8a5d3b, BRASS = 0xd3a24c, GLASS = 0x33454f, WARM = 0xffd38a, TEAL = 0x2f6f73, LEAF = 0x5d8250;

/** A high-shouldered pump engine with its ladders on the roof and a brass bell. Faces +z, 6 m long. */
export function fireEngine(): THREE.Mesh {
  const b = new Builder();
  b.box(2.16, 0.3, 5.86, 0x30333d, 0, 0.42, 0, { r: 0.06 });
  // Cab, with a rounded roof and a tall split windscreen.
  b.box(2.18, 1.2, 1.96, RED, 0, 0.56, 1.95, { r: 0.2 });
  house(b, CREAM, { y0: 1.7, y1: 2.5, z0: 1.0, z1: 2.88, r0: 1.04, r1: 2.6, wb: 1.05, wr: 0.98, roof: RED, crown: 0.19, sides: [[0.06, 0.4], [0.45, 0.94]], screens: [[0.05, 0.49], [0.51, 0.95]] });
  for (const s of [-1, 1]) {
    b.box(0.05, 1.02, 0.03, 0x7c2a20, s * 1.075, 0.62, 1.7); b.box(0.09, 0.05, 0.2, BRASS, s * 1.09, 1.22, 1.9); b.box(0.19, 0.38, 0.14, IRON, s * 1.2, 1.7, 2.62, { r: 0.05 });
    // The body: lockers with ribbed shutters, a brass rail and a gold line.
    for (let i = 0; i < 3; i++) { const z = 0.4 - i * 1.06; b.box(0.06, 0.92, 0.94, CREAM, s * 1.075, 0.82, z, { r: 0.02 }); for (let k = 0; k < 6; k++) b.box(0.075, 0.035, 0.84, 0xc9bb9b, s * 1.08, 0.9 + k * 0.135, z); b.box(0.1, 0.05, 0.3, BRASS, s * 1.085, 0.84, z); }
    b.box(0.05, 0.05, 3.6, BRASS, s * 1.13, 1.86, -0.9); for (const z of [0.7, -0.3, -1.4, -2.5]) b.box(0.1, 0.05, 0.05, BRASS, s * 1.09, 1.86, z);
    b.box(0.04, 0.05, 5.5, BRASS, s * 1.095, 0.62, -0.05);
  }
  b.box(2.12, 1.36, 3.86, RED, 0, 0.56, -0.98, { r: 0.1 }); b.box(1.94, 0.16, 3.6, 0x8d8f8a, 0, 1.9, -1.0, { r: 0.03 });
  // Two ladders on a rack, and a hose wound on its drum behind the cab.
  for (const [x, y] of [[-0.48, 2.22], [0.48, 2.22]]) { for (const s of [-1, 1]) b.box(0.07, 0.1, 4.3, 0xc99a5e, x + s * 0.24, y, -0.9); for (let i = 0; i < 12; i++) b.box(0.44, 0.05, 0.05, 0xe0b878, x, y + 0.03, -2.86 + i * 0.36); }
  for (const z of [0.55, -2.5]) { b.box(1.72, 0.08, 0.1, IRON, 0, 2.14, z); for (const s of [-1, 1]) b.box(0.08, 0.2, 0.1, IRON, s * 0.8, 1.98, z); }
  // The back: a pump panel with its dials and valves, and a rolled hose on each side.
  b.box(1.5, 1.0, 0.06, 0xcfc9b8, 0, 0.78, -2.92, { r: 0.03 }); for (const x of [-0.45, 0, 0.45]) { b.cyl(0.13, 0.13, 0.05, BRASS, x, 1.5, -2.96, { rx: HALF, seg: 14 }); b.cyl(0.1, 0.1, 0.055, CREAM, x, 1.5, -2.965, { rx: HALF, seg: 14 }); }
  for (const x of [-0.42, 0.42]) { b.cyl(0.14, 0.14, 0.14, BRASS, x, 1.02, -2.98, { rx: HALF, seg: 12 }); b.torus(0.12, 0.025, RED, x, 1.02 + 0.1, -3.08, { seg: 12, rings: 5 }); }
  for (const s of [-1, 1]) { b.box(0.14, 0.32, 0.05, 0xe5484d, s * 0.92, 0.72, -2.94, { r: 0.02 }); b.box(0.14, 0.13, 0.05, 0xffb347, s * 0.92, 1.08, -2.94, { r: 0.02 }); b.torus(0.2, 0.075, 0xd8c79c, s * 0.62, 1.6, -2.95, { seg: 14, rings: 6 }); }
  runningGear(b, RED, 1.15, 0.45, [-1.72, 1.86], true); grille(b, 2.94, 1.2, 1.0, 0.62, true); headlamps(b, 0.78, 0.98, 2.93, 0.19);
  b.box(2.2, 0.17, 0.2, 0xe0d9c6, 0, 0.42, 2.95, { r: 0.07 }); b.lathe([[0.19, 0], [0.16, 0.06], [0.11, 0.2], [0.05, 0.25], [0.01, 0.27]], BRASS, 0.92, 1.36, 2.98, { seg: 14 }); b.box(0.05, 0.05, 0.24, IRON, 0.92, 1.64, 2.88);
  const m = new THREE.Mesh(b.geometry(), MAT.solid); m.castShadow = true; const s = carGroundShadow(); s.scale.set(1.3, 1, 1.62); m.add(s); m.userData.lampKind = 'engine'; return m;
}

/** Cream over teal, with a chequered band along the doors. */
export function patrolCar(): THREE.Mesh {
  const m = carMesh(0x2f6f73), b = new Builder();
  for (const s of [-1, 1]) for (let i = 0; i < 10; i++) for (let k = 0; k < 2; k++) if ((i + k) % 2) b.box(0.012, 0.07, 0.125, CREAM, s * 0.899, 0.55 + k * 0.07, -0.63 + i * 0.125);
  b.box(0.86, 0.05, 0.2, IRON, 0, 1.345, -0.2, { r: 0.02 }); m.add(b.mesh()); return m;
}

export interface Beacons { group: THREE.Group; set(on: boolean, time: number, night: number): void }
/** Lamps that swell and fade in turn from one side to the other. No flashing: they breathe about once a second. */
export function beacons(spots: { x: number; y: number; z: number; w: number }[], colors: [number, number], still: boolean): Beacons {
  const group = new THREE.Group(), sides = [-1, 1].map((s, n) => {
    const b = new Builder(), halo = new NightBuilder(), lens = new THREE.MeshBasicMaterial({ color: colors[n] });
    for (const p of spots) { b.box(p.w * 0.46, 0.15, 0.24, 0xffffff, p.x + s * p.w * 0.26, p.y, p.z, { r: 0.05 }); halo.halo(p.x + s * p.w * 0.26, p.y + 0.08, p.z, 0.9, colors[n], 0.85); }
    halo.pool(s * 1.2, 0.3, 2, colors[n], { y: 0.03, strength: 0.24 });
    const glow = halo.build(); group.add(b.mesh(lens, false), glow);
    return { s, lens, glow, color: new THREE.Color(colors[n]), tint: glow.children.map(c => { const a = (c as THREE.Mesh).geometry.getAttribute('color') as THREE.BufferAttribute; return { a, base: a.array.slice() }; }) };
  });
  return {
    group, set(on, time, night) {
      const wave = still ? 0 : Math.sin(time * 5.8);
      for (const { s, lens, glow, color, tint } of sides) {
        const pulse = on ? (1 + wave * s) / 2 : 0; lens.color.copy(color).multiplyScalar(on ? 0.45 + 1.35 * pulse : 0.38); glow.visible = on && night > 0.2;
        if (glow.visible) for (const { a, base } of tint) { for (let i = 0; i < base.length; i++) a.array[i] = base[i] * (0.1 + 0.9 * pulse); a.needsUpdate = true; }
      }
    },
  };
}
export const ambulance = () => vanMesh(0xd6422e, true);

// ---- the station --------------------------------------------------------------------------------------
export const HALL = { x0: -8.1, x1: 4.6, top: 4.1, open: 3.36, tall: 3.05 };
/** A pane with glazing bars in a stone surround, lit from inside at night. */
function pane(b: B, lit: B, x: number, y: number, z: number, w: number, h: number, bars = 2, ry = 0) {
  b.push(x, y, z, ry); lit.push(x, y, z, ry);
  b.box(w + 0.24, h + 0.2, 0.08, STONE, 0, -0.1, 0); b.box(w, h, 0.1, GLASS, 0, 0, 0.01); lit.box(w - 0.06, h - 0.06, 0.115, WARM, 0, 0.03, 0.01);
  for (let i = 1; i < bars; i++) b.box(0.05, h, 0.14, CREAM, -w / 2 + w * i / bars, 0, 0.01); b.box(w, 0.05, 0.14, CREAM, 0, h * 0.58, 0.01); b.box(w + 0.34, 0.09, 0.26, STONE, 0, -0.15, 0.07, { r: 0.02 });
  b.pop(); lit.pop();
}
/** The station in the plot's own frame: `face` is the line of its front, `back` the line of its rear wall. */
export function station(b: B, lit: B, bays: number[], face: number, back: number) {
  const { x0, x1, top, open, tall } = HALL, w = x1 - x0, mid = (x0 + x1) / 2, d = face - back, zm = (face + back) / 2;
  // The engine hall: three side walls, piers between the bays, and arched heads over them.
  b.box(w, top, 0.36, BRICK, mid, -0.3, back + 0.18); b.box(0.36, top, d, BRICK, x0 + 0.18, -0.3, zm);
  b.box(w - 0.7, 0.03, d - 0.4, 0x8d877b, mid, -0.005, zm); for (const x of bays) for (const s of [-1, 1]) b.box(0.09, 0.012, d - 0.6, 0xe6c15a, x + s * 1.45, 0.026, zm);
  const piers = [x0, ...bays.slice(0, -1).map((x, i) => (x + bays[i + 1]) / 2), x1];
  for (const [i, x] of piers.entries()) {
    const wide = i === 0 ? bays[0] - open / 2 - x0 : i === piers.length - 1 ? x1 - bays[bays.length - 1] - open / 2 : bays[i] - bays[i - 1] - open, at = i === 0 ? x0 + wide / 2 : i === piers.length - 1 ? x1 - wide / 2 : x;
    b.box(wide, top - 0.3, 0.5, BRICK, at, 0, face - 0.25); b.box(wide + 0.1, 0.55, 0.62, STONE, at, -0.05, face - 0.25, { r: 0.04 }); b.box(wide + 0.08, 0.16, 0.6, STONE, at, tall - 0.12, face - 0.25, { r: 0.03 });
    b.cyl(0.05, 0.08, 0.12, IRON, at, 2.5, face + 0.1, { seg: 8 }); b.box(0.05, 0.05, 0.3, IRON, at, 2.62, face + 0.1); b.lathe([[0.16, 0], [0.15, 0.06], [0.04, 0.2], [0.01, 0.24]], IRON, at, 2.42, face + 0.24, { seg: 10 }); lit.sphere(0.09, WARM, at, 2.4, face + 0.24, { seg: 9, rings: 6 });
  }
  b.box(w, top - tall - 0.3 + 0.02, 0.5, BRICK, mid, tall, face - 0.25);
  for (const x of bays) { for (let i = -5; i <= 5; i++) { const a = i / 5 * 0.62, r = open / 2 / Math.sin(0.62); b.box(0.36, 0.34, 0.1, i ? shade(STONE, i % 2 ? -0.05 : 0.04) : CREAM, x + Math.sin(a) * r, tall + (Math.cos(a) - Math.cos(0.62)) * r * 0.55 + 0.02, face + 0.02, { rz: -a * 0.62 }); } b.box(open, 0.1, 0.3, 0x74302a, x, tall - 0.08, face - 0.3); }
  // A string course, the parapet and a row of brick dentils under it.
  b.box(w + 0.16, 0.14, 0.6, STONE, mid, top - 0.3, face - 0.23, { r: 0.03 }); for (let i = 0, n = Math.round(w / 0.42); i < n; i++) b.box(0.2, 0.14, 0.12, shade(BRICK, -0.06), x0 + 0.24 + i * (w - 0.48) / (n - 1), top - 0.44, face + 0.05);
  // Lantern roof over the hall, slate with a glazed ridge.
  const rise = 1.35, run = d / 2 + 0.32, l = Math.hypot(run, rise) + 0.06, a = Math.atan2(rise, run);
  b.box(w + 0.1, 0.1, d, 0x8f8069, mid, top - 0.28, zm); b.box(w, 0.7, 0.36, BRICK, mid, top - 0.2, face - 0.24); b.box(w + 0.2, 0.12, 0.52, STONE, mid, top + 0.5, face - 0.24, { r: 0.03 });
  for (const s of [-1, 1]) { b.box(w + 0.36, 0.14, l, SLATE, mid, top + rise / 2 - 0.24, zm + s * run / 2, { rx: s * a }); for (let k = 1; k < 6; k++) b.box(w + 0.38, 0.04, 0.08, shade(SLATE, k % 2 ? 0.08 : -0.1), mid, top - 0.14 + rise * k / 6, zm + s * run * (1 - k / 6), { rx: s * a }); b.fin([[-run + 0.2, 0], [run - 0.2, 0], [0, rise - 0.05]], 0.3, BRICK, s > 0 ? x1 - 0.2 : x0 + 0.2, top - 0.24, zm, { ry: HALF }); }
  b.box(w - 2.6, 0.62, 1.1, CREAM, mid, top + rise - 0.4, zm); b.box(w - 2.8, 0.34, 1.16, GLASS, mid, top + rise - 0.22, zm); lit.box(w - 2.9, 0.28, 1.18, WARM, mid, top + rise - 0.19, zm); for (let i = 0; i <= 8; i++) b.box(0.08, 0.36, 1.2, CREAM, mid - (w - 2.8) / 2 + i * (w - 2.8) / 8, top + rise - 0.23, zm); b.box(w - 2.2, 0.12, 1.5, SLATE, mid, top + rise + 0.2, zm, { r: 0.04 });
  // Inside: lockers and helmets along the back wall, a workbench, hoses hung up, a pole for the crew.
  for (let i = 0; i < 9; i++) { const x = x0 + 1.1 + i * 1.32; b.box(1.1, 1.9, 0.34, [0x7c9a92, 0x86a39a][i % 2], x, 0, back + 0.52); b.box(0.04, 1.7, 0.02, IRON, x, 0.1, back + 0.7); b.sphere(0.16, i % 3 ? RED : BRASS, x - 0.25, 1.98, back + 0.55, { seg: 9, rings: 6, sy: 0.8 }); b.box(0.3, 0.62, 0.12, 0x3a4048, x + 0.2, 1.2, back + 0.74, { r: 0.04 }); b.box(0.31, 0.06, 0.125, 0xe6d27a, x + 0.2, 1.4, back + 0.742); }
  for (const z of [-5.2, -7.4]) { b.torus(0.34, 0.09, 0xd8c79c, x0 + 0.46, 1.9, z, { ry: HALF, seg: 16, rings: 6 }); b.torus(0.34, 0.09, 0xc9b27e, x0 + 0.46, 1.1, z + 0.7, { ry: HALF, seg: 16, rings: 6 }); }
  for (const x of bays) { for (const u of [-0.45, 0.45]) b.box(0.03, 0.4, 0.03, IRON, x + u, 3.55, zm); b.box(1.2, 0.08, 0.3, IRON, x, 3.5, zm); lit.box(1.1, 0.06, 0.24, 0xffe7b4, x, 3.44, zm); }
  // The crew room: a gable towards the street, with a bay window, a green door and window boxes.
  const c0 = x1, c1 = 9.4, cm = (c0 + c1) / 2, cw = c1 - c0, cf = face + 0.5, cd = cf - back, cz = (cf + back) / 2, eaves = 5.4, peak = 7.6;
  b.box(cw, eaves + 0.3, cd, CREAM, cm, -0.3, cz); b.box(cw + 0.1, 0.9, cd + 0.1, BRICK, cm, -0.3, cz); b.box(cw + 0.18, 0.12, cd + 0.18, STONE, cm, 0.58, cz, { r: 0.03 });
  const cr = cw / 2 + 0.34, cl = Math.hypot(cr, peak - eaves) + 0.1, ca = Math.atan2(peak - eaves, cr);
  b.fin([[-cw / 2, 0], [cw / 2, 0], [0, peak - eaves - 0.12]], cd, CREAM, cm, eaves - 0.02, cz);
  for (const s of [-1, 1]) { b.box(cl, 0.14, cd + 0.7, RED, cm + s * cr / 2, (eaves + peak) / 2 - 0.05, cz, { rz: -s * ca }); for (let k = 0; k < 6; k++) b.box(0.08, 0.04, cd + 0.72, shade(RED, k % 2 ? 0.08 : -0.1), cm + s * cr * (1 - (k + 0.5) / 6), eaves + (peak - eaves) * (k + 0.5) / 6 + 0.08, cz, { rz: -s * ca }); b.box(cl, 0.24, 0.1, OAK, cm + s * cr / 2, (eaves + peak) / 2 - 0.16, cf + 0.32, { rz: -s * ca }); }
  b.box(0.3, 0.14, cd + 0.76, shade(RED, -0.15), cm, peak + 0.02, cz, { r: 0.04 }); b.box(1.0, 3.2, 0.8, BRICK, c1 - 0.9, eaves, back + 1.2); b.box(1.16, 0.16, 0.96, STONE, c1 - 0.9, eaves + 3.2, back + 1.2); for (const s of [-1, 1]) b.cyl(0.14, 0.17, 0.4, 0xc4714c, c1 - 0.9 + s * 0.24, eaves + 3.34, back + 1.2, { seg: 9 });
  b.box(1.12, 2.2, 0.1, OAK, c0 + 1.05, 0, cf + 0.03); b.box(0.92, 2.04, 0.13, TEAL, c0 + 1.05, 0, cf + 0.04); lit.box(0.6, 0.5, 0.145, WARM, c0 + 1.05, 1.42, cf + 0.04); b.sphere(0.05, BRASS, c0 + 1.38, 1.02, cf + 0.13, { seg: 7, rings: 5 }); b.box(1.5, 0.16, 0.8, STONE, c0 + 1.05, -0.06, cf + 0.4, { r: 0.03 }); b.box(1.6, 0.1, 0.9, SLATE, c0 + 1.05, 2.42, cf + 0.42, { rx: 0.18, r: 0.03 }); for (const s of [-1, 1]) b.box(0.06, 0.5, 0.06, OAK, c0 + 1.05 + s * 0.66, 2.02, cf + 0.3, { rx: -0.8 });
  b.box(2.0, 0.75, 0.5, BRICK, cm + 1.05, 0, cf + 0.2, { r: 0.02 }); pane(b, lit, cm + 1.05, 0.9, cf + 0.4, 1.7, 1.35, 3); b.box(2.1, 0.14, 0.7, SLATE, cm + 1.05, 2.4, cf + 0.24, { r: 0.04 }); b.box(1.9, 1.6, 0.36, CREAM, cm + 1.05, 0.75, cf + 0.18);
  for (const x of [cm - 1.1, cm + 1.1]) { pane(b, lit, x, 3.35, cf + 0.01, 1.05, 1.35, 2); b.box(1.2, 0.22, 0.28, OAK, x, 3.02, cf + 0.2); for (let i = 0; i < 6; i++) { b.sphere(0.11, LEAF, x - 0.45 + i * 0.18, 3.28, cf + 0.22, { seg: 6, rings: 4 }); b.sphere(0.055, [0xe07a5f, 0xf0c04c, 0xf3e6c9][i % 3], x - 0.44 + i * 0.18, 3.4, cf + 0.28, { seg: 5, rings: 4 }); } }
  // Round the back: high windows into the hall, two more for the crew, a water butt and a bench in the sun.
  for (const x of [-4.2, -1.4, 1.4]) pane(b, lit, x, 2.25, back - 0.01, 1.5, 0.95, 3, Math.PI);
  for (const y of [1.0, 3.35]) pane(b, lit, cm + 0.6, y, back - 0.01, 1.1, 1.25, 2, Math.PI);
  b.cyl(0.36, 0.32, 0.95, OAK, x1 - 0.5, -0.05, back - 0.42, { seg: 12 }); for (const y of [0.12, 0.7]) b.cyl(0.375, 0.365, 0.06, IRON, x1 - 0.5, y, back - 0.42, { seg: 12 }); b.cyl(0.05, 0.05, 3.1, IRON, x1 - 0.5, 0.85, back - 0.1, { seg: 7 });
  // A round clock in the gable.
  b.cyl(0.56, 0.56, 0.1, OAK, cm, 5.9, cf + 0.05, { rx: HALF, seg: 24 }); b.cyl(0.47, 0.47, 0.12, 0xfff6de, cm, 5.89, cf + 0.06, { rx: HALF, seg: 24 }); for (let i = 0; i < 12; i++) b.box(0.035, i % 3 ? 0.07 : 0.12, 0.02, IRON, cm + Math.sin(i * TAU / 12) * 0.38, 5.95 + Math.cos(i * TAU / 12) * 0.38 - (i % 3 ? 0.035 : 0.06), cf + 0.125, { rz: -i * TAU / 12 }); b.box(0.045, 0.3, 0.02, IRON, cm + 0.08, 5.93, cf + 0.13, { rz: -0.6 }); b.box(0.035, 0.4, 0.02, IRON, cm - 0.08, 5.92, cf + 0.14, { rz: 0.4 });
  for (const z of [cz + 1.6, cz - 1.8]) { pane(b, lit, c1 + 0.01, 1.0, z, 1.1, 1.25, 2, HALF); pane(b, lit, c1 + 0.01, 3.35, z, 1.0, 1.25, 2, HALF); }
  // The tower where the hoses hang to dry, with a bell under its little roof.
  const tx = x0 + 1.35, tz = back + 1.35, th = 9.2;
  b.box(2.5, th, 2.5, BRICK, tx, -0.3, tz); for (const [y, o] of [[4.6, 0.14], [th - 0.5, 0.26]]) b.box(2.5 + o, 0.2, 2.5 + o, STONE, tx, y, tz, { r: 0.04 });
  for (const s of [-1, 1]) for (const [ry, x, z] of [[0, tx, tz + 1.26], [-HALF, tx - 1.26, tz], [Math.PI, tx, tz - 1.26]] as const) if (s > 0) { b.push(x, 0, z, ry); lit.push(x, 0, z, ry); b.box(0.62, 2.5, 0.07, STONE, 0, 5.4, 0); b.box(0.44, 2.3, 0.09, GLASS, 0, 5.5, 0); lit.box(0.4, 2.2, 0.1, WARM, 0, 5.55, 0); for (let k = 1; k < 4; k++) b.box(0.44, 0.05, 0.12, CREAM, 0, 5.5 + k * 0.57, 0); b.pop(); lit.pop(); }
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) b.box(0.24, 1.35, 0.24, CREAM, tx + sx * 1.05, th - 0.32, tz + sz * 1.05); b.box(2.2, 0.14, 2.2, OAK, tx, th - 0.36, tz);
  b.lathe([[0.44, 0], [0.38, 0.08], [0.26, 0.46], [0.14, 0.6], [0.02, 0.64]], BRASS, tx, th + 0.1, tz, { seg: 16 }); b.box(2.0, 0.1, 0.12, OAK, tx, th + 0.71, tz); for (const s of [-1, 1]) b.box(0.12, 0.12, 2.1, OAK, tx + s * 1.0, th + 0.7, tz);
  b.box(2.72, 0.07, 2.72, OAK, tx, th + 0.96, tz); b.lathe([[1.98, 0], [1.9, 0.14], [0.2, 1.7], [0.02, 1.8]], RED, tx, th + 0.98, tz, { seg: 4, ry: Math.PI / 4 }); b.sphere(0.12, BRASS, tx, th + 2.84, tz, { seg: 9, rings: 6 }); b.cyl(0.03, 0.03, 1.0, IRON, tx, th + 2.8, tz, { seg: 5 });
  // Hoses looped over the tower's side.
  for (let i = 0; i < 3; i++) b.box(0.12, 3.3 - i * 0.35, 0.07, [0xd8c79c, 0xc9b27e, 0xb85a42][i], tx - 0.4 + i * 0.4, 1.1 + i * 0.35 + 4.0 - 4.0, tz + 1.3 + 0.0);
}
/** A slatted door that rolls down over an empty bay. Its foot is at y 0. */
export function shutter(b: B) { const { open, tall } = HALL; b.box(open - 0.06, tall, 0.07, 0xc85a44, 0, 0, 0); for (let i = 0; i < 12; i++) b.box(open - 0.04, 0.05, 0.1, i % 2 ? 0xa94532 : 0xd8705a, 0, 0.12 + i * tall / 12, 0); b.box(1.5, 0.4, 0.11, CREAM, 0, 1.62, 0); b.box(open, 0.12, 0.13, IRON, 0, 0, 0); }
/** The yellow box in front of the doors that everyone else keeps off. */
export function keepClear(b: B, w: number, d: number) {
  const Y = 0xe3bb52; for (const s of [-1, 1]) { b.box(w, 0.02, 0.12, Y, 0, 0, s * d / 2); b.box(0.12, 0.02, d, Y, s * w / 2, 0, 0); }
  for (let i = 0, n = Math.floor(w / d); i < n; i++) { const x = -w / 2 + (i + 0.5) * w / n, l = Math.hypot(w / n, d), a = Math.atan2(d, w / n); b.box(l - 0.1, 0.018, 0.09, Y, x, 0, 0, { ry: a }); b.box(l - 0.1, 0.017, 0.09, Y, x, 0, 0, { ry: -a }); }
}
export function flagpole(b: B) { b.cyl(0.05, 0.08, 6.4, 0xf3ead6, 0, 0, 0, { seg: 8 }); b.sphere(0.11, BRASS, 0, 6.4, 0, { seg: 8, rings: 6 }); b.cyl(0.4, 0.5, 0.3, STONE, 0, -0.1, 0, { seg: 12 }); }
export function hydrant(b: B) { b.lathe([[0.17, 0], [0.17, 0.08], [0.12, 0.1], [0.12, 0.52], [0.16, 0.56], [0.14, 0.66], [0.04, 0.76], [0.01, 0.78]], RED, 0, 0, 0, { seg: 12 }); for (const s of [-1, 1]) b.cyl(0.06, 0.06, 0.12, BRASS, s * 0.16, 0.34, 0, { rz: HALF, seg: 8 }); }
