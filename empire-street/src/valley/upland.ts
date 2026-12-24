// The shape of the mountain's stopping places: the lookout at the top, the platform by the falls, the
// clearing in the forest and the village green. Shape only, like coast.ts: other files read these numbers.

import { deck, type Deck } from './deck';

export const OUTLOOK = { x: -58, z: -276.6, hw: 8.6, hd: 5.4 };
export const HUT = { x: -47.5, z: -301.6, hw: 3.1, hd: 2.3 };
export const GLADE = { x: -50, z: -154, r: 13.5 };
/** The village green: its middle is grass, with the inn on the uphill side and the chapel to the west. */
export const GREEN = { x: 161, z: -122.5, inn: { x: 164.6, z: -126.9, hw: 5, hd: 3.2 }, chapel: { x: 151.5, z: -123.6, hw: 2.4, hd: 3.6 }, lime: { x: 157.2, z: -117.6 }, well: { x: 171.2, z: -118.4 } };

export const UPLAND_DECKS: Deck[] = [
  deck('outlook', 'quay', OUTLOOK.x, OUTLOOK.z, 0, OUTLOOK.hw, OUTLOOK.hd, { from: [OUTLOOK.x, OUTLOOK.z - OUTLOOK.hd], lift: 0.12 }),
  deck('falls-stand', 'pier', 1.7, -253.2, 2.6, 2.5, 2.3, { from: [-0.4, -250.6], lift: 0.16 }),
];

/** Woods keep out of the clearings and of the views from them. */
const VIEWS = [
  { x: OUTLOOK.x, z: OUTLOOK.z + 3, dx: 0, dz: 1, long: 40, wide: 0.95, from: 9 },
  { x: 0, z: -250, dx: 0.5, dz: -0.866, long: 48, wide: 0.24, from: 3.4 },
  { x: 11, z: -246, dx: 0.23, dz: -0.973, long: 44, wide: 0.16, from: 4 },
];
export function openGround(x: number, z: number) {
  if (z > -90) return false;
  if (Math.hypot(x - GLADE.x, z - GLADE.z) < GLADE.r) return true;
  for (const v of VIEWS) {
    const dx = x - v.x, dz = z - v.z, on = dx * v.dx + dz * v.dz;
    if (on > -2 && on < v.long && Math.abs(dx * v.dz - dz * v.dx) < v.from + on * v.wide) return true;
  }
  return false;
}
