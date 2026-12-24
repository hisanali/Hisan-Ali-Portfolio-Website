// The shape of Harbour Wharf: the quay, where the crane and the ship lie, and the way a lorry takes through
// the yard. Shape only, like coast.ts: the land, the map, the scenery and the working port read these numbers.

import { deck, type Deck } from './deck';

/** The quay's walking surface, z 168.5 to 195. */
export const WHARF = { x: 239, z: 181.75, y: 2.55, hw: 32, hd: 13.25 };
/** The crane stands still over one hold; its legs span the lorries' lane. */
export const CRANE = { x: 219.5, z: 186.6, halfX: 3.6, halfZ: 6, boom: 10.2 };
/** The coaster lies alongside, bow towards the west. */
export const SHIP = { x: 231, z: 200.4, long: 25, beam: 4.4, deck: 2.55 };
/** A container, and the rows across the ship that the crane works. */
export const BOX = { w: 2.25, h: 2.2, l: 4.8 }, ROWS_Z = [197.7, 200.4, 203.1], TIER = SHIP.deck + 0.5 + BOX.h;
/** Lorries come in off Cargo Road, stop under the crane, and climb back to the road farther along. */
export const BAY = { x: 218.6, z: 184 }, PAD_Z = 188.7;
export const YARD_IN: [number, number][] = [[232.5, 136], [232.5, 141.5], [231.3, 149], [229.8, 158], [229.5, 167], [229, 174.6], [226.4, 181], [222.8, 183.7]];
export const YARD_OUT: [number, number][] = [[215.6, 183.8], [213, 181.2], [212, 176], [211.4, 169.4], [210.8, 163.6], [209.6, 159.6]];
export const GATE_IN = 57, GATE_OUT = 19;

/** Ground kept clear for the works buildings: centre, half width and half depth. No house or garden takes it. */
export const STORE_AT = { x: 259.2, z: 104, ry: -Math.PI / 2 }, TIMBER_AT = { x: 263, z: 135, ry: -Math.PI / 2 };
export const JOINERY_AT = { x: 148, z: 127, ry: Math.PI }, COOPER_AT = { x: 146.5, z: 111.4, ry: 0 };
const WORKS = [[259, 104, 14, 16], [258, 135, 18, 13], [148, 126, 11, 7], [146.5, 113, 8, 8], [230, 168, 26, 14]];
export const inWorks = (x: number, z: number) => WORKS.some(([cx, cz, hw, hd]) => Math.abs(x - cx) < hw && Math.abs(z - cz) < hd);

/** How far a spot is from where the lorries turn in and out of the port. */
export const lorryway = (x: number, z: number) => Math.min(...[YARD_IN, YARD_OUT].flatMap(way => way.slice(1).map(([bx, bz], i) => {
  const [ax, az] = way[i], dx = bx - ax, dz = bz - az, k = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz)));
  return Math.hypot(x - ax - dx * k, z - az - dz * k);
})));

export const PORT_DECKS: Deck[] = [deck('wharf', 'quay', WHARF.x, WHARF.z, 0, WHARF.hw, WHARF.hd, { y: WHARF.y })];
