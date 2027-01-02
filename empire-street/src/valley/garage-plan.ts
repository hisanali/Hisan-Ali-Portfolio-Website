// Skyline Parking beside the airport: where its walls, ramps and floors are. Cars stand on the roof and under
// the ground, so within its walls one spot on the map has more than one floor. Which one is meant follows from
// the height of whoever asks.

/** Height of whoever is being moved just now: the player, or a car while it is being set down. */
export const level = { y: NaN };
/** Do something at another height. */
export function at<T>(y: number, f: () => T): T { const was = level.y; level.y = y; try { return f(); } finally { level.y = was; } }

/** The outer walls, and the heights of the street in front, the cars under the ground and the cars on the roof. */
export const G = { x0: 216, x1: 245, z0: -24, z1: 14, street: 4.72, below: 0.9, roof: 9.3, wall: 0.4 };
/** The two ramps run side by side, from the front to the turning room at the back. */
export const RAMP = { up: [216.4, 221], down: [221.4, 226], z0: -9, z1: 13 } as const;
/** The glass lift in the corner by the station square. Its doors: to the street in front, and to the cars behind. */
export const LIFT = { x0: 240.9, x1: 244.2, z0: 10.7, z1: 14, door: 0.8, x: 242.55, z: 12.35 };
/** Where the cab is. The floor in the shaft is the floor of the cab. */
export const cab = { y: G.street };

export const inGarage = (x: number, z: number, grow = 0) => x > G.x0 - grow && x < G.x1 + grow && z > G.z0 - grow && z < G.z1 + grow;
export const inLift = (x: number, z: number) => x > LIFT.x0 && x < LIFT.x1 && z > LIFT.z0 && z < LIFT.z1;
const along = (z: number) => Math.max(0, Math.min(1, (RAMP.z1 - z) / (RAMP.z1 - RAMP.z0)));
/** A ramp starts and ends gently, so that no bumper touches. */
const ease = (u: number) => { const e = 0.1; return u < e ? u * u / (2 * e) / (1 - e) : u > 1 - e ? 1 - (1 - u) ** 2 / (2 * e) / (1 - e) : (u - e / 2) / (1 - e); };
export const upRamp = (z: number) => G.street + (G.roof - G.street) * ease(along(z));
export const downRamp = (z: number) => G.street + (G.below - G.street) * ease(along(z));

const MID = [(RAMP.up[1] + RAMP.down[0]) / 2, (RAMP.down[1] + 226.4) / 2];
/** The floor somebody at the height of `level` stands on here, or nothing outside the walls. */
export function garageFloor(x: number, z: number): number | undefined {
  if (!inGarage(x, z)) return undefined;
  if (inLift(x, z)) return cab.y;
  let low: number = G.below;
  if (z > RAMP.z0) {
    if (x < MID[0]) return upRamp(z);
    if (x < MID[1]) low = downRamp(z);
  }
  return level.y < G.roof - 1.3 ? low : G.roof;
}
/** Somebody down with the cars under the ground, or on the way there. */
export const under = (x: number, y: number, z: number) => inGarage(x, z) && !inLift(x, z) && y < G.street - 0.05 && !(z > RAMP.z0 && x < MID[0]);
/** Is this thing on another floor than the one `level` is on? */
export const apart = (o: { x: number; y: number; z: number }) => inGarage(o.x, o.z) && Math.abs(o.y - level.y) > 2.4;

/** Bays, by the middle of each and the way the nose points. */
export interface Bay { x: number; z: number; rot: number }
const row = (x: number, rot: number, z0: number, n: number): Bay[] => Array.from({ length: n }, (_, i) => ({ x, z: z0 - 2.9 * i, rot }));
const back = Array.from({ length: 5 }, (_, i) => ({ x: 230 + 2.9 * i, z: -21, rot: Math.PI }));
export const BAYS = {
  below: [...row(229.1, -Math.PI / 2, 11.6, 7), ...row(242, Math.PI / 2, 6.9, 6), ...back],
  roof: [...row(229.1, -Math.PI / 2, 11.6, 7), ...row(242, Math.PI / 2, 6.9, 6), ...back],
};
