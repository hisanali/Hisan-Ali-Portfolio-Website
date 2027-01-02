// What belongs to this one place and to no other: where you begin, where the car is left, whether there is a sea. A second place brings its own copy of this file.
import { ROOMS } from './lots.js';
import { OLD } from './oldplan.js';
import { clamp } from './math.js';
export const START = [-14, 15.9, Math.PI / 2], HOME = [-9, 13.32, Math.PI / 2], SEASIDE = 1, PLACE = 'muttrah', TILT = .09;
const IN = ROOMS.concat(OLD);
export const inside = P => IN.some(r => P.x > r.x0 - .2 && P.x < r.x1 + .2 && P.z > r.z0 - .3 && P.z < r.z1);
/** how loud the sea is here */
export const sea = P => clamp(1 - (P.z + 5) / 40, 0, 1);
/** the way the sun is turned against the axes of the place */
export const sunward = v => v;
/** said when the tank runs low */
export const PUMP = 'Fuel is low. The station is at the west end of the corniche.';
export const warehouseGuide = () => null;
