import { Builder } from '../gfx/builder';

export const gardenBay = { left: 65, right: 75, front: 12.45, back: 21.6 };
export const gardenGates = [0, 26, 61];
export const gardenClearances: [number, number][] = [
  ...gardenGates.map(x => [x - 1.8, x + 1.8] as [number, number]),
  [gardenBay.left - .6, gardenBay.right + .6],
];

export function buildGardenAccess(b: Builder) {
  // The front pavement links the three shop doors. The rear walk and green cycle strip
  // run behind their back walls, with connections through the gaps between lots.
  const gravel = 0xdcc8a2, trim = 0xb98e64;
  b.box(73, .045, 2.15, gravel, 35.5, -.085, 27.25);
  b.box(73, .045, 1.35, 0x69968c, 35.5, -.085, 29);
  b.box(73, .055, .09, trim, 35.5, -.083, 26.16);
  for (let x = 1; x < 72; x += 5) b.box(.8, .015, .055, 0xdbe5cc, x, -.035, 29);
  for (const x of gardenGates) {
    b.box(2, .045, 10.6, gravel, x, -.08, 20.88);
    for (const side of [-1, 1]) b.box(.09, .045, 10.55, trim, x + side, -.075, 20.88);
  }
  const bay = gardenBay, width = bay.right - bay.left, x = (bay.right + bay.left) / 2;
  b.box(width, .055, bay.back - bay.front, 0x596565, x, .002, (bay.back + bay.front) / 2);
  // Paired rubber marks curve into the centre bay and fade before the crossing.
  for (const offset of [-0.7, 0.7]) for (let i = 0; i < 6; i++) {
    const turn = (i + 0.5) * 0.13;
    const radius = 4 + offset;
    b.box(0.13, 0.009, radius * 0.12, i < 3 ? 0x545f60 : 0x515d5e,
      x + 4 - Math.cos(turn) * radius, 0.061, 16.85 - Math.sin(turn) * radius, { ry: -turn });
  }
  // Footway crossing over the driveway; leave the turn and both sides of each car clear.
  for (let dx = -4.4; dx < 5; dx += .88) b.box(.46, .012, 1.55, 0xe2ddc5, x + dx, .064, 14.35);
  for (const dx of [-4.65, -1.55, 1.55, 4.65]) b.box(.09, .012, 4.8, 0xe2ddc5, x+dx, .064, 19);
  for (const dx of [-3.1, 0, 3.1]) b.box(1.45, .13, .22, 0xc0ae81, x+dx, .065, 21.35);
  b.box(2, .045, 4.6, gravel, x, -.08, 23.9);
}
