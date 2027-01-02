// Al Ma'bela: where you begin, where the car stands, and how the sun lies over streets that do not run north and south.
import { ROOMS } from './lots.js';
// The optional Halban start faces the open path between the two staircase displays.
// The default and the player's home car remain at Bella.
const entrance = typeof location !== 'undefined' && new URLSearchParams(location.search).get('start');
export const HALBAN = entrance === 'halban', JUNCTION = entrance === 'junction', REAR = ['yard','cross','garage','workshops','safa','umarjan','route','shops'].includes(entrance) || entrance === 'rear' || entrance === 'wraps';
// Off the carriageway, between the Al Rokn landing and the side road.
export const START = entrance === 'yard' ? [-28,59,-Math.PI/2] : entrance === 'cross' ? [1227,87,0] : entrance === 'garage' ? [1203,68,1.57] : entrance === 'workshops' ? [1106,68,1.57] : entrance === 'shops' ? [215,-15,1.56] : entrance === 'safa' ? [1426,11,0] : entrance === 'umarjan' ? [1090,-10,Math.PI] : entrance === 'route' ? [313,-13,1.55] : entrance === 'wraps' ? [41, 33, Math.PI] : REAR ? [-19.58, 22.42, 1.14] : JUNCTION ? [97.8, -35.4, 2.5] : HALBAN ? [32.64, -18.25, 0] : [-5.65, -19.35, .14], HOME = entrance === 'shops' ? [219,-15,1.56] : entrance === 'route' ? [317,-13,1.55] : [1.2, -14.4, 0], SEASIDE = 0, PLACE = 'mabela', TILT = .05;
export const inside = P => ROOMS.some(r => P.x > r.x0 - .2 && P.x < r.x1 + .2 && P.z > r.z0 - .3 && P.z < r.z1);
export const sea = () => 0;
// the main street points 21.35 degrees east of north; east and south as they lie in the game's own axes
const E = [.364, .9314], S = [-.9314, .364];
export const compass = (e, s) => [e * E[0] + s * S[0], e * E[1] + s * S[1]];
export const sunward = v => { const [x, z] = compass(v.x, v.z); v.x = x; v.z = z; return v; };
/** said when the tank runs low */
export const PUMP = 'Fuel is low. You can fill up on the drive to Muttrah.';
