import { MathUtils } from 'three';
import { ROAD } from '../config/road';

export const SHORE = { left: 244, right: 300.4 };
// The middle lane runs between the cinema and gym.
export const BEACH_LANE = 267;
const BEACH_WEST = 244.1;
const BEACH_EAST = 288.25;
export const BEACH_ACCESSES = [
  { x: BEACH_WEST, halfWidth: 2.22, name: 'West beach approach' },
  { x: BEACH_LANE, halfWidth: 1.85, name: 'Beach lane' },
  { x: BEACH_EAST, halfWidth: 2.22, name: 'East beach approach' },
];
export const beachLaneWidth = (z: number) => 1.85 + Math.max(0, Math.min(1, z / ROAD.near)) * 3.2;
// The two short lights frame the boardwalk toe and leave the service alley clear.
export const beachRampLights = [
  { x: BEACH_EAST - 1.85, z: -19.45 },
  { x: BEACH_EAST + 3.48, z: -19.45 },
];
// A turning pocket on the landward side of the beach, west of the lifeguard chair.
export const BEACH_TURN = { left: 260.55, right: 269.15, front: -13.45, back: -18.9 };

// The renderer and vehicles use the same cross-sections for the two sloping entries.
export type BeachSection = [depth: number, left: number, right: number];
const streetEnd = -ROAD.near - 0.5,
  curbDepth = 0.25 - ROAD.near;
export const westShape: BeachSection[] = [
  [streetEnd, -2.67, 2.67],
  [curbDepth, -2.67, 2.67],
  [0, -BEACH_ACCESSES[0].halfWidth, BEACH_ACCESSES[0].halfWidth],
  [9.2, -2.22, 2.22],
  [11.4, -2.48, 2.23],
  [12.45, -3.18, 2.34],
  [13.12, -4.19, 2.5],
  [13.5, -5.65, 2.62],
  [18.9, -5.65, 2.98],
  [19.32, -4.55, 2.86],
  [19.55, -3.55, 2.53],
];
export const eastShape: BeachSection[] = [
  [streetEnd, -2.67, 2.67],
  [curbDepth, -2.67, 2.67],
  [0, -BEACH_ACCESSES[2].halfWidth, BEACH_ACCESSES[2].halfWidth],
  [9, -2.22, 2.22],
  [11.4, -2.17, 2.34],
  [14, -1.93, 2.64],
  [16.4, -1.48, 2.92],
  [18.6, -1.25, 2.94],
];

export function beachRampY(depth: number) {
  if (depth < curbDepth) return MathUtils.lerp(-0.106, 0.059, (depth - streetEnd) / (curbDepth - streetEnd));
  return MathUtils.lerp(0.059, -0.067, MathUtils.clamp((depth - 10.6) / 8, 0, 1));
}

function rampEdges(shape: BeachSection[], depth: number): [number, number] {
  let row = 1;
  while (row < shape.length - 1 && shape[row][0] < depth) row++;
  const [d0, l0, r0] = shape[row - 1],
    [d1, l1, r1] = shape[row];
  const t = MathUtils.clamp((depth - d0) / (d1 - d0), 0, 1);
  return [MathUtils.lerp(l0, l1, t), MathUtils.lerp(r0, r1, t)];
}

function landingBow(shape: BeachSection[], u: number, depth: number) {
  return MathUtils.smoothstep(depth, 14, 19) * Math.sin(Math.PI * u) * (shape === westShape ? 0.84 : 0.38);
}

/** Positions across a flared access. The last courses bow seaward around the landing. */
export function beachRampPoint(
  shape: BeachSection[],
  centre: number,
  u: number,
  depth: number,
  lift = 0,
): [number, number, number] {
  const [left, right] = rampEdges(shape, depth);
  return [centre + MathUtils.lerp(left, right, u), beachRampY(depth) + lift, -depth - landingBow(shape, u, depth)];
}

/** Height under the wheels on either outer ramp, including the curved end of the landing. */
export function beachRampHeight(x: number, z: number) {
  const depth = -z;
  if (depth < streetEnd || depth > 20.4) return;
  const west = Math.abs(x - BEACH_WEST) < 6;
  if (!west && Math.abs(x - BEACH_EAST) >= 4) return;
  const shape = west ? westShape : eastShape,
    offset = x - (west ? BEACH_WEST : BEACH_EAST);
  const end = shape[shape.length - 1][0];
  let row = Math.min(depth, end);
  if (depth > 14) {
    for (let i = 0; i < 2; i++) {
      const [left, right] = rampEdges(shape, row);
      const u = MathUtils.clamp((offset - left) / (right - left), 0, 1);
      row = depth - landingBow(shape, u, row);
    }
  }
  const [left, right] = rampEdges(shape, row);
  if (row <= end && offset >= left && offset <= right) return beachRampY(row);
}

// The only break in the beach waterline. The buoy ropes mark its three offshore edges.
export const BEACH_SWIM = { x0: 250, x1: 291.8, z0: -43, z1: -24.25 };
