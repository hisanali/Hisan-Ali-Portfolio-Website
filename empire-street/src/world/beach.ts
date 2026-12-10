// The public beach lane runs between the cinema and gym.
export const BEACH_LANE = 267;
export const beachLane = (x: number, z: number) => Math.abs(x - BEACH_LANE) < 1.85 && z >= -18.9;
const benchX = 272, benchZ = -21.5;
export const beachBenches = [benchX, benchX + 1.8, benchX + 3.6];
export function beachSeat(number: number) {
  const index = (number - 1) % 6;
  return { x: beachBenches[Math.floor(index / 2)] + (index % 2 ? .4 : -.4), z: benchZ };
}
export function onBeachSeat(x: number, z: number, number: number) {
  const seat = beachSeat(number);
  return Math.hypot(x - seat.x, z - seat.z) < .035;
}
