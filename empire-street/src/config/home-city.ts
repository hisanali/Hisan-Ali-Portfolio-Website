// The player's house as it stands in the city: a large gabled lodge on the same plot and drive as the
// house on the original street, with a double-height great room, a gallery and a garden behind it. The
// pieces, prices and names of the seats are shared; only where things stand is different.

import { HOME, type HomePiece, type HomeShape } from './home';
import type { RestSpot } from './rest';

export const LODGE: HomeShape & { rise: number } = {
  ...HOME,
  z0: -28.2, hz0: -19.6,
  storey: 3.3, upperWall: 2.6,
  /** Up the west wall, from the front of the house to the gallery. The foot is at the larger z. */
  stairs: { x0: -26.78, x1: -25.4, z0: -11.4, z1: -6.0 },
  balcony: { x0: -23.7, x1: -16.3, z1: -2.2 },
  /** How far the ridge stands above the eaves. */
  rise: 3.8,
};
/** The line between the two halves of the house, under the ridge. */
export const SPINE = -20;
/** The great room is open to the rafters: from the back wall to the edge of the gallery. */
export const GALLERY = -13;
/** Where the walls round the bedroom and the bathroom stand, and the doorways in them. */
export const BED_WALL = { z: -11.9, a: -19.35, b: -18.1 }, BATH_WALL = { x: -17.2, a: -9.5, b: -8.3 };
/** The garden doors in the back wall. One half slides over the other; `a`…`b` is the way through. */
export const GARDEN_DOOR = { a: -22.6, b: -20.9, x0: -24.3, high: 2.5 };
/** The paved terrace behind the house. */
export const TERRACE = { x0: -27, x1: -13, z0: -23.8, z1: -19.6 };

const PADS: Partial<Record<string, [number, number]>> = {
  kitchen: [-18.4, -8.8], living: [-22.6, -13.9], dining: [-16.6, -13.3], stairs: [-23.5, -5.3], upper: [-25.75, -5.0],
  bedroom: [-18.7, -10.6], bathroom: [-18.4, -6.7], study: [-22.6, -9.2], balcony: [-20.6, -5.2],
};
export const lodgePad = (p: HomePiece): readonly [number, number] => PADS[p.id] ?? p.pad;

export const HEARTH = -16.2, SOFA = -22.9, TABLE = { x: -16.6, z: -15.8 }, BED = { x: -16.5, pillow: LODGE.hz0 + 0.57 };
export const lodgeSofa: RestSpot[] = [-1, 1].map(side => ({
  id: side < 0 ? 'sofa-left' : 'sofa-right', group: 'sofa', kind: 'living', label: 'Watch TV',
  x: SOFA, y: 0.09, z: HEARTH + side * 0.55, rot: -Math.PI / 2 - side * 0.14, exitX: SOFA + 1.46, exitZ: HEARTH + side * 0.58,
}));
export const lodgeDinner: RestSpot[] = [-1, 1].flatMap(row => [-1, 1].map((side): RestSpot => ({
  id: 'dinner-' + row + '-' + side, group: 'dinner', kind: 'dining', label: 'Have dinner',
  x: TABLE.x + side * 0.45, y: 0.075, z: TABLE.z + row * 0.78, rot: row > 0 ? Math.PI : 0, exitX: TABLE.x + side * 0.45, exitZ: TABLE.z + row * 1.62,
})));
export const lodgeBeds: RestSpot[] = [-1, 1].map(side => ({
  id: side < 0 ? 'bed-left' : 'bed-right', group: 'double-bed', kind: 'bed', label: 'Lie down',
  x: BED.x + side * 0.45, y: LODGE.storey + 0.66, z: BED.pillow + 1.57, rot: 0, exitX: BED.x + side * 1.75, exitZ: BED.pillow + 1.6,
}));
export const lodgeToilet: RestSpot = {
  id: 'home-toilet', group: 'toilet', kind: 'toilet', label: 'Sit on the toilet',
  x: LODGE.hx1 - 0.8, y: LODGE.storey + 0.12, z: -10.9, rot: -Math.PI / 2, exitX: LODGE.hx1 - 1.78, exitZ: -10.9,
};
const SEATS = [...lodgeSofa, ...lodgeDinner, ...lodgeBeds, lodgeToilet];
export const lodgeSeat = (id: string) => SEATS.find(s => s.id === id);
/** Whether somebody standing there, `y` above the ground floor, can take the seat. */
export function lodgeReach(p: { x: number; y: number; z: number }, s: RestSpot) {
  const d = Math.hypot(p.x - s.x, p.z - s.z);
  if (s.kind === 'living' || s.kind === 'dining') return Math.abs(p.y) < 0.35 && d < 2.05;
  if (Math.abs(p.y - LODGE.storey) > 0.6) return false;
  return s.kind === 'bed' ? p.x > SPINE && p.z < BED_WALL.z && d < 2.4 : p.x > BATH_WALL.x && p.z > BED_WALL.z && d < 1.6;
}
