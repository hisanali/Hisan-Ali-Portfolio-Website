// The valley's buses and what stands at their stops: an open-topped bus, shelters, flags and the taxi ranks' posts.

import * as THREE from 'three';
import { Builder, MAT } from '../gfx/builder';
import { signMesh } from '../gfx/labels';
import { apartmentLights } from '../gfx/night';
import { carGroundShadow } from '../gfx/car-shadow';

type B = Builder;

const IVORY = 0xfff1d2, GLASS = 0x21394b, DARK = 0x2b343b, WOOD = 0x8c5b38, BRASS = 0xd9ad58;
/** Where the top deck's floor is, and its seats: across and along, the first of them the front one by the kerb. */
export const TOP = 1.95, SEATS: [number, number][] = [[0.52, 1.35], [-0.52, 1.35], [0.52, 0.42], [-0.52, 0.42], [0.52, -0.51], [-0.52, -0.51], [0.52, -1.44], [-0.52, -1.44]];
/** The way in, on the kerb side. */
export const DOOR = { x: 1.06, z: 0.38 };

const shells = new Map<number, THREE.BufferGeometry>();
function body(color: number) {
  const known = shells.get(color); if (known) return known;
  const b = new Builder();
  b.box(2.02, 1.5, 5.3, IVORY, 0, 0.4, 0, { r: 0.15 }); b.box(2.06, 0.66, 5.34, color, 0, 0.38, 0, { r: 0.1 }); b.box(2.08, 0.16, 5.36, color, 0, 1.8, 0, { r: 0.05 });
  for (const s of [-1, 1]) {
    // Wheels under rounded arches.
    for (const z of [-1.65, 1.65]) { b.cyl(0.41, 0.41, 0.26, 0x1f2226, s * 0.94, 0.28, z, { rz: Math.PI / 2, seg: 16 }); b.cyl(0.2, 0.2, 0.03, BRASS, s * 1.08, 0.395, z, { rz: Math.PI / 2, seg: 12 }); b.box(0.05, 0.07, 1.06, IVORY, s * 1.03, 0.84, z, { r: 0.02 }); }
    for (let i = 0; i < 5; i++) { if (s > 0 && (i === 2 || i === 3)) continue; b.box(0.04, 0.58, 0.86, GLASS, s * 1.012, 1.16, -2 + i, { r: 0.02 }); b.box(0.06, 0.05, 0.88, WOOD, s * 1.026, 1.12, -2 + i, { r: 0.015 }); }
    b.box(0.03, 0.05, 5.0, BRASS, s * 1.04, 1.045, 0);
    // The side of the top deck: a painted panel under a wooden rail.
    b.box(0.06, 0.46, 4.9, color, s * 0.99, TOP, -0.1, { r: 0.02 }); b.box(0.02, 0.06, 4.6, IVORY, s * 1.025, TOP + 0.26, -0.1); b.box(0.1, 0.05, 4.96, WOOD, s * 0.99, TOP + 0.46, -0.1, { r: 0.02 });
    for (const z of [-2.4, -0.8, 0.8, 2.3]) b.cyl(0.022, 0.022, 0.2, BRASS, s * 0.99, TOP + 0.5, z, { seg: 6 }); b.cyl(0.02, 0.02, 4.72, BRASS, s * 0.99, TOP + 0.71 - 2.36, -0.05, { rx: Math.PI / 2, seg: 6 });
    b.sphere(0.16, 0xfff3c4, s * 0.72, 0.86, 2.63, { sz: 0.5, seg: 12 }); b.cyl(0.19, 0.19, 0.05, BRASS, s * 0.72, 0.835, 2.63, { rx: Math.PI / 2, seg: 14 });
    b.box(0.2, 0.34, 0.04, 0xe74940, s * 0.84, 0.62, -2.67); b.box(0.12, 0.24, 0.14, DARK, s * 1.14, 1.32, 2.36, { r: 0.03 });
  }
  b.box(1.78, 0.62, 0.05, GLASS, 0, 1.12, 2.64, { r: 0.03 }); b.box(0.05, 0.62, 0.06, IVORY, 0, 1.12, 2.655); b.box(1.5, 0.5, 0.05, GLASS, 0, 1.2, -2.64, { r: 0.03 });
  for (let i = 0; i < 4; i++) b.box(0.78, 0.035, 0.05, DARK, 0, 0.6 + i * 0.075, 2.675); b.box(2.06, 0.14, 0.14, DARK, 0, 0.3, 2.62, { r: 0.05 }); b.box(2.06, 0.14, 0.14, DARK, 0, 0.3, -2.62, { r: 0.05 });
  // Folding doors with a bright step.
  for (const z of [0.08, 0.68]) { b.box(0.05, 1.34, 0.56, DARK, 1.02, 0.42, z); b.box(0.03, 1.0, 0.44, 0x47697a, 1.045, 0.64, z); } b.box(0.14, 0.07, 1.26, BRASS, 1.04, 0.34, 0.38);
  // The top deck: boards, benches, and a curved stair at the back with its own rail.
  b.box(1.92, 0.05, 4.9, 0xb08a5e, 0, TOP - 0.05, -0.05); b.box(1.96, 0.62, 0.06, color, 0, TOP, 2.34, { r: 0.02 }); b.box(2.02, 0.05, 0.1, WOOD, 0, TOP + 0.62, 2.34, { r: 0.02 }); b.box(1.96, 0.62, 0.06, color, 0, TOP, -2.54, { r: 0.02 }); b.box(2.02, 0.05, 0.1, WOOD, 0, TOP + 0.62, -2.54, { r: 0.02 });
  for (const [x, z] of SEATS) { b.box(0.78, 0.07, 0.42, WOOD, x, TOP + 0.34, z, { r: 0.02 }); b.box(0.78, 0.36, 0.05, WOOD, x, TOP + 0.42, z - 0.24, { rx: -0.12, r: 0.02 }); for (const u of [-0.3, 0.3]) b.box(0.05, 0.34, 0.3, DARK, x + u, TOP, z); }
  b.box(0.8, 0.02, 0.62, DARK, -0.5, TOP + 0.005, -2.12); for (let i = 0; i < 3; i++) b.box(0.7, 0.03, 0.16, BRASS, -0.5, TOP + 0.012 - i * 0.004, -1.94 - i * 0.18);
  b.cyl(0.02, 0.02, 0.62, BRASS, -0.08, TOP, -1.82, { seg: 6 }); b.cyl(0.02, 0.02, 0.62, BRASS, -0.08, TOP, -2.42, { seg: 6 }); b.cyl(0.02, 0.02, 0.6, BRASS, -0.08, TOP + 0.62 - 0.3, -2.12, { rx: Math.PI / 2, seg: 6 });
  const g = b.geometry(); shells.set(color, g); return g;
}
/** The lower deck's lamps after dark: a warm pane over every window, with the seats and a few heads against it. */
let warm: THREE.BufferGeometry | undefined;
function saloon() {
  if (warm) return warm;
  const b = new Builder(), LIT = 0xe8b768, HIGH = 0xffdc9a, SHADE = 0x6d4a33;
  for (const s of [-1, 1]) for (let i = 0; i < 5; i++) {
    const door = s > 0 && (i === 2 || i === 3); if (door) continue;
    const x = s * 1.036, z = -2 + i; b.box(0.006, 0.34, 0.8, LIT, x, 1.2, z); b.box(0.006, 0.16, 0.8, HIGH, x, 1.54, z); b.box(0.004, 0.16, 0.36, SHADE, x + s * 0.004, 1.2, z - 0.12); if ((i + (s > 0 ? 1 : 0)) % 2) b.sphere(0.1, SHADE, x + s * 0.004, 1.44, z - 0.1, { sx: 0.04, seg: 10, rings: 6 });
  }
  b.box(1.4, 0.4, 0.006, LIT, 0, 1.25, -2.668); warm = b.geometry(); return warm;
}

/** An open-topped bus with its line and destination on the front, back and kerb side. */
export function openBus(color: number, title: string) {
  const m = new THREE.Mesh(body(color), MAT.solid); m.castShadow = m.receiveShadow = true;
  const front = signMesh(title, '#182c3d', '#ffcf67', 1.7, 0.28), rear = signMesh(title, '#182c3d', '#ffcf67', 1.5, 0.25), side = signMesh(title, '#fff1d2', '#33424c', 1.9, 0.2);
  front.position.set(0, TOP + 0.32, 2.38); rear.position.set(0, TOP + 0.32, -2.58); rear.rotation.y = Math.PI; side.position.set(1.045, TOP + 0.13, -1.1); side.rotation.y = Math.PI / 2;
  const shade = carGroundShadow(); shade.scale.set(1.18, 1, 1.45); m.add(front, rear, side, shade, new THREE.Mesh(saloon(), apartmentLights[0])); return m;
}

/** A timber and glass shelter 2.7 m wide, open towards the road (+z), with a bench along the back. */
export function shelter(b: B, lit: B, color: number) {
  b.box(2.9, 0.62, 1.2, 0xc9bda8, 0, -0.59, 0, { r: 0.03 });
  for (const x of [-1.3, 1.3]) { b.box(0.09, 2.2, 0.09, color, x, 0, -0.42); b.box(0.07, 2.24, 0.07, color, x, 0, 0.36); b.box(0.04, 1.25, 0.6, 0xa9c8cc, x, 0.55, -0.04); b.box(0.06, 0.06, 0.76, WOOD, x, 0.5, -0.03); }
  b.box(2.6, 0.62, 0.06, color, 0, 0.08, -0.43, { r: 0.02 }); b.box(2.5, 0.95, 0.03, 0xa9c8cc, 0, 0.78, -0.43); b.box(0.05, 0.95, 0.05, color, 0, 0.78, -0.43); b.box(2.7, 0.07, 0.07, WOOD, 0, 1.74, -0.43);
  b.box(3.0, 0.08, 1.22, color, 0, 2.24, -0.02, { rx: 0.07, r: 0.03 }); b.box(3.04, 0.12, 0.05, IVORY, 0, 2.14, 0.6, { r: 0.02 });
  for (let i = 0; i < 9; i++) b.fin([[-0.15, 0], [0.15, 0], [0, -0.12]], 0.02, i % 2 ? IVORY : BRASS, -1.32 + i * 0.33, 2.15, 0.63);
  b.box(1.8, 0.06, 0.34, WOOD, -0.25, 0.42, -0.2, { r: 0.02 }); for (const x of [-1, 0.5]) b.box(0.06, 0.42, 0.28, DARK, x, 0, -0.2);
  b.box(0.52, 0.7, 0.03, IVORY, 0.92, 0.85, -0.385); for (let i = 0; i < 4; i++) b.box(0.36, 0.03, 0.01, i % 2 ? 0x2f7f7a : 0xc9583f, 0.92, 1.0 + i * 0.13, -0.366);
  lit.box(1.5, 0.04, 0.07, 0xffe0a0, 0, 2.12, 0.1);
}
/** The flag that marks where a bus stops. The name board itself is painted by the signs. */
export function flag(b: B, lit: B, colors: number[]) {
  b.cyl(0.1, 0.13, 0.1, DARK, 0, 0, 0, { seg: 10 }); b.cyl(0.035, 0.045, 2.75, 0x34545a, 0, 0.08, 0, { seg: 8 }); b.sphere(0.07, BRASS, 0, 2.86, 0, { seg: 10 });
  for (const s of [-1, 1]) { b.cyl(0.27, 0.27, 0.03, IVORY, 0, 2.42, s * 0.05, { rx: s * Math.PI / 2, seg: 20 }); lit.cyl(0.2, 0.2, 0.012, 0xffe7ae, 0, 2.42, s * 0.084, { rx: s * Math.PI / 2, seg: 20 }); }
  // A little bus in outline, readable from down the street.
  for (const s of [-1, 1]) { const z = s * 0.1; b.box(0.24, 0.12, 0.01, colors[0], 0, 2.38, z); b.box(0.2, 0.03, 0.01, WOOD, 0, 2.5, z); b.cyl(0.026, 0.026, 0.01, DARK, -0.06, 2.37, z, { rx: s * Math.PI / 2, seg: 10 }); b.cyl(0.026, 0.026, 0.01, DARK, 0.06, 2.37, z, { rx: s * Math.PI / 2, seg: 10 }); }
  b.box(1.5, 0.23, 0.045, 0x34545a, 0, 1.86, 0, { r: 0.02 });
  colors.forEach((c, i) => b.box(0.3, 0.13, 0.05, c, (i - (colors.length - 1) / 2) * 0.36, 1.67, 0, { r: 0.02 }));
}
/** The post at the head of a taxi rank, with a lamp that shows from afar. */
export function rank(b: B, lit: B) {
  b.cyl(0.1, 0.13, 0.1, DARK, 0, 0, 0, { seg: 10 }); b.cyl(0.035, 0.045, 2.2, DARK, 0, 0.08, 0, { seg: 8 }); b.box(0.86, 0.34, 0.16, 0xf0b93c, 0, 2.2, 0, { r: 0.05 }); lit.box(0.76, 0.24, 0.18, 0xffe6a0, 0, 2.25, 0, { r: 0.02 });
  for (let i = 0; i < 8; i++) b.box(0.1, 0.05, 0.17, i % 2 ? DARK : IVORY, -0.35 + i * 0.1, 2.13, 0);
  b.box(0.3, 0.42, 0.14, 0xf0b93c, 0, 1.05, 0.06, { r: 0.03 }); b.box(0.09, 0.22, 0.05, DARK, 0, 1.15, 0.15, { r: 0.02 });
}
