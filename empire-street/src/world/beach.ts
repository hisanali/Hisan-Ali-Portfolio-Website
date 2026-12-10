// The public beach lane runs between the cinema and gym.
export const BEACH_LANE = 267;
// The gap between buildings stays narrow; the apron fans out across the pavement.
export const beachLaneWidth = (z: number) => 1.85 + Math.max(0, Math.min(1, z / 3.3)) * 3.2;
// A turning pocket on the landward side of the beach, west of the lifeguard chair.
export const BEACH_TURN = { left: 260.55, right: 269.15, front: -13.45, back: -18.9 };

/** Zero on the marked surface. Outside, this decreases as a wheel returns to the lane or pocket. */
export function beachRoadOverrun(x: number, z: number) {
  const lane = Math.max(0, Math.abs(x - BEACH_LANE) - beachLaneWidth(z), BEACH_TURN.back - z);
  const pocket = Math.max(0, BEACH_TURN.left - x, x - BEACH_TURN.right, z - BEACH_TURN.front, BEACH_TURN.back - z);
  return Math.min(lane, pocket);
}

// The only break in the beach waterline. The buoy ropes mark its three offshore edges.
export const BEACH_SWIM = { x0: 250, x1: 291.8, z0: -43, z1: -24.25 };
