// The valley's buses and what stands at their stops: an open-topped bus, shelters, flags and the taxi ranks' posts.

import * as THREE from 'three';
import { Builder, MAT, crafted, finished } from '../gfx/builder';
import { OPEN_BOARDS, litSaloon, openDeckBus, windscreen } from '../gfx/coachwork';
import { signMesh } from '../gfx/labels';
import { apartmentLights } from '../gfx/night';
import { carGroundShadow } from '../gfx/car-shadow';

type B = Builder;

const IVORY = 0xfff1d2, DARK = 0x2b343b, WOOD = 0x8c5b38, BRASS = 0xd9ad58;
/** Where the top deck's floor is, and its seats: across and along, the first of them the front one by the kerb. */
export const TOP = 1.95, SEATS: [number, number][] = [[0.52, 1.35], [-0.52, 1.35], [0.52, 0.42], [-0.52, 0.42], [0.52, -0.51], [-0.52, -0.51], [0.52, -1.44], [-0.52, -1.44]];
/** The way in, on the kerb side. */
export const DOOR = { x: 1.06, z: 0.38 };

const shells = new Map<number, THREE.BufferGeometry>();
function body(color: number) { let g = shells.get(color); if (!g) shells.set(color, g = crafted('body', () => { const b = new Builder(); openDeckBus(b, color, SEATS); return b.geometry(); })); return g; }
let warm: THREE.BufferGeometry | undefined, clear: THREE.BufferGeometry | undefined;

/** An open-topped bus with its line and destination on the front, back and kerb side. */
export function openBus(color: number, title: string) {
  if (!warm) { const lit = new Builder(), pane = new Builder(); litSaloon(lit); windscreen(pane); warm = lit.geometry(); clear = pane.geometry(); }
  const m = finished(new THREE.Mesh(body(color), MAT.solid)), at = OPEN_BOARDS; m.castShadow = m.receiveShadow = true;
  const front = signMesh(title, '#182c3d', '#ffcf67', 1.24, 0.21), rear = signMesh(title, '#182c3d', '#ffcf67', 1.24, 0.21), side = signMesh(title, '#fff1d2', '#33424c', 1.9, 0.2);
  front.position.set(0, at.front.y, at.front.z); front.rotation.x = at.front.lean; rear.position.set(0, at.rear.y, at.rear.z); rear.rotation.set(-at.rear.lean, Math.PI, 0); side.position.set(at.side.x, at.side.y, -1.1); side.rotation.y = Math.PI / 2;
  const shade = carGroundShadow(); shade.scale.set(1.18, 1, 1.45); m.add(front, rear, side, shade, new THREE.Mesh(warm, apartmentLights[0]), new THREE.Mesh(clear, MAT.glass)); return m;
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
