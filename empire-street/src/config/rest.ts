import { SKYLINE } from './airfield';
import { HOME } from './home';
import { picnicMat } from './picnic';
import { STUDIO, STUDIO_MARKS } from './sunprint';

export interface RestSpot {
  id: string;
  group: string;
  kind: 'beach' | 'picnic' | 'bed' | 'toilet' | 'portrait' | 'terrace';
  label: string;
  x: number;
  y: number;
  z: number;
  rot: number;
  exitX: number;
  exitZ: number;
}

export const beachBenches = [272, 273.8, 275.6];
export const beachBenchZ = -21.5;
export const beachSeats: RestSpot[] = beachBenches.flatMap((x, i) =>
  [-1, 1].map((side) => ({
    id: 'beach-' + i + '-' + (side < 0 ? 'left' : 'right'),
    group: 'bench-' + i,
    kind: 'beach',
    label: 'Sit by the sea',
    x: x + side * 0.4,
    y: 0,
    z: beachBenchZ,
    rot: Math.PI,
    exitX: x + side * 0.4,
    exitZ: beachBenchZ + 0.85,
  })),
);
export const picnicSeats: RestSpot[] = [-1, 1].map(side => ({
  id: side < 0 ? 'picnic-left' : 'picnic-right', group: 'shore-picnic', kind: 'picnic',
  label: 'Sit for a picnic', x: picnicMat.x + side*.60, y: 0, z: picnicMat.z + .13,
  rot: Math.PI + side * .91,
  exitX: picnicMat.x + side * .55, exitZ: picnicMat.z + 1.28,
}));
export const bedX = -24.2,
  bedPillowZ = HOME.hz0 + 0.57;
export const bedSpots: RestSpot[] = [-1, 1].map((side) => ({
  id: side < 0 ? 'bed-left' : 'bed-right',
  group: 'double-bed',
  kind: 'bed',
  label: 'Lie down',
  x: bedX + side * 0.45,
  y: HOME.storey + 0.66,
  z: bedPillowZ + 1.57,
  rot: 0,
  exitX: bedX + side * 0.48,
  exitZ: -9.93,
}));
export const toiletSpot: RestSpot = {
  id: 'home-toilet',
  group: 'toilet',
  kind: 'toilet',
  label: 'Sit on the toilet',
  x: HOME.hx1 - 0.8,
  y: HOME.storey + 0.12,
  z: -8.35,
  rot: -Math.PI / 2,
  exitX: HOME.hx1 - 1.78,
  exitZ: -8.35,
};
export const portraitSpots: RestSpot[] = STUDIO_MARKS.map((dx, i) => ({
  id: 'sunprint-' + i, group: 'sunprint', kind: 'portrait', label: 'Pose for postcard',
  x: STUDIO.x + dx, z: STUDIO.z, y: 0, rot: -.11 * dx,
  exitX: STUDIO.x + dx, exitZ: STUDIO.z + 1.15,
}));
export const terraceSeats: RestSpot[] = SKYLINE.seats.map((offset, index) => ({
  id: 'skyline-seat-' + index, group: 'skyline-deck', kind: 'terrace', label: 'Sit by the runway',
  x: SKYLINE.terrace.x + offset, z: SKYLINE.terrace.z, y: .055, rot: Math.PI,
  exitX: SKYLINE.terrace.x + offset, exitZ: SKYLINE.terrace.z + 1.15,
}));
export const sharedSpots = [...beachSeats, ...picnicSeats, ...bedSpots, toiletSpot, ...portraitSpots, ...terraceSeats];
export const restById = (id: unknown) => sharedSpots.find((spot) => spot.id === id);
export const onBeachSeat = (x: number, z: number) =>
  Math.abs(z - beachBenchZ) < 0.035 && beachSeats.some((seat) => Math.abs(seat.x - x) < 0.035);

export const restExit = (s: RestSpot) => ({ x: s.exitX, y: s.kind === 'bed' || s.kind === 'toilet' ? HOME.storey : 0, z: s.exitZ });

export function canReachSpot(p: { x: number; y: number; z: number }, s: RestSpot) {
  if (s.kind === 'portrait') return Math.abs(p.y) < .48 && Math.hypot(p.x - s.x, p.z - s.z) < 2.85;
  if (s.kind === 'picnic') return Math.abs(p.y) < .48 && Math.hypot(p.x - s.x, p.z - s.z) < 2.65;
  if (s.kind === 'terrace' || s.kind === 'beach') return Math.abs(p.y) < 0.5 && Math.hypot(p.x - s.x, p.z - s.z) < 2.65;
  if (p.y < HOME.storey - 0.24 || p.y > HOME.storey + 0.9) return false;
  if (s.kind === 'bed' && p.x >= -22.31) return false;
  if (s.kind === 'toilet' && (p.x <= -16.02 || p.z < -9.56)) return false;
  return Math.hypot(p.x - s.x, p.z - s.z) < (s.kind === 'bed' ? 2.24 : 1.5);
}

export function closestSpot(spots: readonly RestSpot[], x: number, z: number, taken: (s: RestSpot) => boolean) {
  let closest: RestSpot | undefined,
    distance = Infinity;
  for (const s of spots) {
    const d = (x - s.x) ** 2 + (z - s.z) ** 2;
    if (d < distance && !taken(s)) {
      closest = s;
      distance = d;
    }
  }
  return closest;
}
