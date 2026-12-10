import { ROAD } from '../config/road';

export const SHORE = { left: 244, right: 300.4 };
// The middle lane runs between the cinema and gym.
export const BEACH_LANE = 267;
const BEACH_WEST = 244.1;
const BEACH_EAST = 288.25;
export const BEACH_ACCESSES = [
  {x: BEACH_WEST, halfWidth: 2.22, name: 'West beach approach'},
  {x: BEACH_LANE, halfWidth: 1.85, name: 'Beach lane'},
  {x: BEACH_EAST, halfWidth: 2.22, name: 'East beach approach'},
];
export const beachLaneWidth = (z: number) => 1.85 + Math.max(0, Math.min(1, z / ROAD.near)) * 3.2;
// A turning pocket on the landward side of the beach, west of the lifeguard chair.
export const BEACH_TURN = { left: 260.55, right: 269.15, front: -13.45, back: -18.9 };

// The only break in the beach waterline. The buoy ropes mark its three offshore edges.
export const BEACH_SWIM = { x0: 250, x1: 291.8, z0: -43, z1: -24.25 };
