// The rooms behind three doors of the old quarter: where the walls, openings, furniture and seats are. Numbers only.
// They sit inside houses that already stand there, so nothing on the map moves. Measurements are from the room's own near left corner.
import { box, patch } from './ground.js';
const PI = Math.PI, E = PI / 2;
/** `at` finds the house; `top` is where the storeys above take over; walls are as thick as they are in mud and coral stone */
export const OLD = [
  { id: 'halwa', at: [-373.43, 67.2], top: 3.55, h: 3.3, x0: -373.0, x1: -364.4, z0: 67.65, z1: 74.6, door: [4.9, 6.8, 2.5], grid: [2, 1],
    wins: [[1.7, 3.5, .95, 2.2, 'hatch'], [7.55, 8.05, 1.75, 2.35, 'bars']],
    solid: [[0, 1.3, 2.0, 5.9, .72], [3.3, 6.3, 3.2, 3.85, .98], [2.3, 8.0, 6.45, 6.95, 2.2], [8.03, 8.6, .9, 3.4, .42], [7.42, 7.76, 1.98, 2.32, .42], [7.6, 8.6, 4.6, 6.2, .9], [.1, 1.3, .1, .85, .8]],
    spots: [{ do: 'buy', x: 4.75, z: 2.78, yaw: 0, label: 'Buy halwa and coffee', title: 'Halwa Bait al Falaj', sells: { halwa: 2.8, qahwa: .5, dates: 2.3, bukhoor: 3.5 } }, { do: 'sit', x: 8.26, z: 1.45, yaw: -E, h: .42, label: 'Sit on the bench' }, { do: 'sit', x: 8.26, z: 2.85, yaw: -E, h: .42, label: 'Sit on the bench' }],
    folk: [[1.82, 3.05, -E, 'serve', 1, 6, 23]] },
  { id: 'majlis', at: [-375.94, 116.4], top: 2.95, h: 2.82, x0: -375.5, x1: -367.9, z0: 116.85, z1: 123.0, door: [5.4, 6.7, 2.2], grid: [2, 1],
    wins: [[.85, 1.42, .55, 1.85, 'lattice'], [2.35, 2.92, .55, 1.85, 'lattice'], [3.75, 4.32, .62, 1.9, 'lattice']],
    solid: [[0, .74, .5, 5.41, .4], [0, 5.2, 5.41, 6.15, .4], [2.3, 3.2, 2.45, 3.25, .36], [6.95, 7.6, 1.9, 3.2, .75], [6.8, 7.5, 5.35, 6.1, 1.1]],
    spots: [{ do: 'sit', x: .43, z: 1.55, yaw: E, h: .4, label: 'Sit in the majlis' }, { do: 'sit', x: 1.75, z: 5.72, yaw: PI, h: .4, label: 'Sit in the majlis' }, { do: 'sit', x: 4.45, z: 5.72, yaw: PI, h: .4, label: 'Sit in the majlis' }],
    folk: [[.42, 3.35, E + .1, 'sit', 1, 8, 24], [3.1, 5.72, PI - .12, 'sit', .8, 15, 24]] },
  { id: 'silver', at: [-357.98, 18], top: 3.1, h: 2.98, x0: -357.6, x1: -350.95, z0: 18.45, z1: 25.2, door: [2.3, 3.75, 2.35], grid: [2, 2],
    wins: [[.45, 1.7, .75, 2.2, 'show'], [4.4, 6.15, .75, 2.2, 'show']],
    solid: [[1.55, 4.45, 3.35, 3.9, .96], [5.98, 6.65, 3.6, 5.8, .8], [.2, 4.6, 6.35, 6.75, 2.2], [0, .46, 1.3, 3.0, .9], [5.4, 6.65, 6.05, 6.75, 1.1], [.4, 1.8, 0, .4, .75], [4.35, 6.2, 0, .4, .75], [6.2, 6.65, 1.2, 2.6, .42]],
    spots: [{ do: 'buy', x: 2.95, z: 2.93, yaw: 0, label: 'Look at the silver', title: 'Old Muttrah Silver', high: .96, sells: { ring: 9, pot: 14, bangle: 18, bukhoor: 4 } }, { do: 'sit', x: 6.4, z: 1.9, yaw: -E, h: .42, label: 'Sit down' }],
    folk: [[5.46, 4.7, E, 'table', 1, 8, 23]] }
];
export const OLDSPOTS = [];
for (const R of OLD) {
  R.old = 1; R.kind = 'old'; R.z = R.at[1]; R.doors = [[R.x0 + R.door[0], R.x0 + R.door[1]]]; patch({ x0: R.x0 - .2, x1: R.x1 + .2, z0: R.z, z1: R.z1 + .2, y: 0, kind: 'tile' });
  for (const [a, b, c, d, h] of R.solid) box(R.x0 + a, R.x0 + b, R.z0 + c, R.z0 + d, h); for (const s of R.spots) OLDSPOTS.push({ ...s, x: R.x0 + s.x, z: R.z0 + s.z, room: R.id });
}
/** the house around a room, solid everywhere but the room and its door */
export function shell(p) {
  const R = OLD.find(r => r.at[1] === p.z0 && Math.abs(r.at[0] - p.x0) < .02); if (!R) return false; const h = (p.floors || 2) * 3.4, [a, b] = R.doors[0]; R.p = p; p.g = R.top; p.home = R;
  box(p.x0, R.x0, p.z0, p.z1, h); box(R.x1, p.x1, p.z0, p.z1, h); box(R.x0, R.x1, R.z1, p.z1, h); box(R.x0, a, p.z0, R.z0, h); box(b, R.x1, p.z0, R.z0, h); box(a, b, p.z0, R.z0, h, 0, R.door[2]); box(R.x0, R.x1, R.z0, R.z1, h, 0, R.h); return true;
}
