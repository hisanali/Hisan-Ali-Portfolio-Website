// How the park's moving things move, as plain functions of time, so that a swing and whoever sits on
// it are always in step.

import { POND } from './parkland';

/** The park's games are for dry days. */
export const playtime = (evening: number, wet: boolean) => !wet && evening < 0.6;
export const swingAngle = (t: number, i: number) => 0.42 * Math.sin(t * 2.35 + i * 1.9);
export const seesawTilt = (t: number) => 0.19 * Math.sin(t * 1.5);

export interface Spot { x: number; y: number; z: number; ry: number }
/** The boat that is always out on the pond. It eases along as the oars pull. */
export function rowing(t: number, out: Spot) {
  const a = t * 0.075 + 0.035 * Math.sin(t * 1.7), rx = 4.3, rz = 2.5;
  out.x = POND.x + 2 + rx * Math.cos(a); out.z = POND.z + 0.6 + rz * Math.sin(a); out.y = POND.level + 0.02 * Math.sin(t * 1.3);
  out.ry = Math.atan2(-rx * Math.sin(a), rz * Math.cos(a));
  return out;
}
const ease = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
/** A pair of oars: `pull` from 0 at the catch to 1 at the finish, `yaw` the blade from the bow to the stern, `dip` how far it points down. */
export const OARLOCK = { x: 0.62, y: 0.42, z: -0.17 }, GRIP = 0.38;
export function oars(t: number, out: { pull: number; yaw: number; dip: number }) {
  const n = t * 0.27, u = n - Math.floor(n); out.pull = ease(0.02, 0.44, u) - ease(0.52, 0.99, u);
  out.yaw = -0.52 + 0.95 * out.pull; out.dip = 0.05 + 0.17 * (ease(-0.04, 0.05, u) - ease(0.42, 0.50, u) + ease(0.96, 1.05, u)); return out;
}

/** One turn on the slide: up the steps, along the platform, down, and round the back again. Local to the tower. */
export function sliding(t: number, out: Spot & { sit: boolean; walk: boolean }) {
  const legs: [number, number, number, number][] = [[0, 0, -2.7, 0], [2.6, 1.4, -0.55, 0], [3.6, 1.4, 0, 0.7], [4.4, 1.36, 0, 1.05], [5.7, 0.24, 0, 3.3], [6.5, 0.24, 0, 3.4], [7.1, 0, -0.5, 3.75], [8.7, 0, -2.6, 2.7], [10.6, 0, -2.75, 0.1], [11, 0, -2.7, 0]];
  const u = ((t % 11) + 11) % 11; let i = 0; while (i < legs.length - 2 && u > legs[i + 1][0]) i++;
  const a = legs[i], b = legs[i + 1], k = Math.min(1, Math.max(0, (u - a[0]) / (b[0] - a[0]))), glide = i === 3 ? k * k : k;
  out.y = a[1] + (b[1] - a[1]) * (i === 3 ? 1 - (1 - glide) ** 1.25 : k); out.z = a[2] + (b[2] - a[2]) * glide; out.x = a[3] + (b[3] - a[3]) * glide;
  out.sit = i >= 3 && i <= 4; out.walk = !out.sit; out.ry = i === 0 ? 0 : out.sit || i === 2 ? Math.PI / 2 : Math.atan2(b[3] - a[3], b[2] - a[2]);
  return out;
}

/** Where the kite rides, given the hand that holds it. */
export function kiteAt(t: number, hand: { x: number; y: number; z: number }, out: { x: number; y: number; z: number }) {
  out.x = hand.x - 6.5 + 1.7 * Math.sin(t * 0.43); out.y = hand.y + 10.5 + 0.9 * Math.sin(t * 0.71 + 1); out.z = hand.z - 5.5 + 1.1 * Math.sin(t * 0.37 + 2);
  return out;
}

/** Where the four at the volleyball net stand, and the ball's way between them, local to the net. */
export const VOLLEY: [number, number][] = [[-2, -3], [2.1, -2.7], [-1.9, 2.8], [2, 3.1]];
const RALLY = [0, 2, 1, 3, 2, 0, 3, 1];
export function volleyAt(t: number, out: { x: number; y: number; z: number; from: number; to: number; u: number; low: boolean; was: boolean }) {
  const n = t / 1.55, i = Math.floor(n), u = n - i; out.from = RALLY[((i % 8) + 8) % 8]; out.to = RALLY[(((i + 1) % 8) + 8) % 8]; out.u = u;
  const a = VOLLEY[out.from], b = VOLLEY[out.to]; out.x = a[0] + (b[0] - a[0]) * u; out.z = a[1] + (b[1] - a[1]) * u; // A ball from over the net is dug up low with both arms; one from a team mate is met overhead.
  const last = VOLLEY[RALLY[(((i - 1) % 8) + 8) % 8]]; out.low = a[1] * b[1] < 0; out.was = last[1] * a[1] < 0;
  const y0 = out.was ? 1.08 : 2.02, y1 = out.low ? 1.08 : 2.02; out.y = y0 + (y1 - y0) * u + 6.8 * u * (1 - u);
  return out;
}
