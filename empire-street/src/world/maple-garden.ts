import { ROAD } from '../config/road';
import type { GardenPaving } from '../gfx/garden-paving';
import { Builder } from '../gfx/builder';

export const gardenBay = { left: 65, right: 75, front: ROAD.far - .15, back: 21.6 };
export const gardenGates = [0, 26, 61];
export const gardenClearances: [number, number][] = [
  ...gardenGates.map(x => [x - 1.8, x + 1.8] as [number, number]),
  [gardenBay.left - .6, gardenBay.right + .6],
];

export function buildGardenAccess(b: Builder, paving: GardenPaving) {
  // The front pavement links the three shop doors. The rear walk and green cycle strip
  // run behind their back walls, with connections through the gaps between lots.
  paving.rect(35.5, 27.25, 73, 1.62);
  // Both ends curve into the pavers. The cycle surfacing and its paint run below
  // their top face, so the pedestrian crossings continue across at every spur.
  const left: [number, number][] = [], right: [number, number][] = [];
  const centre = (x: number) => {
    const t = Math.min(1, Math.max(0, Math.min(x, 71-x) / 6));
    return 27.25 + 1.75 * t*t*(3-2*t);
  };
  for (let x = 0; x <= 71; x++) {
    const slope = (centre(x+.05)-centre(x-.05))/.1, n = .675/Math.hypot(1,slope);
    left.push([x-slope*n, centre(x)+n]);
    right.push([x+slope*n, centre(x)-n]);
  }
  b.slab([...left, ...right.reverse()], .014, 0x69968c, 0, -.090, 0);
  for (let x = 3; x < 69; x += 5) {
    const angle = -Math.atan2(centre(x+.4)-centre(x-.4), .8);
    b.box(.70, .006, .055, 0xdbe5cc, x, -.072, centre(x), {ry: angle});
  }
  for (const x of gardenGates) paving.rect(x, 21.5, 1.54, 11.5);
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
  paving.rect(x, 24.4, 1.48, 5.6);
}
