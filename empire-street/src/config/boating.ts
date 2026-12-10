export const POND = { x: 227.6, z: 35.2, rx: 8.6, rz: 6.2 };
export const DOCK = { x: 225.55, z: 29.5, half: 0.78, end: 32.12, top: 0.17 };
export const MOORING = { x: 227.12, z: 31.55, rot: 0 };
export const STROKE_MS = 940;
type Point = { x: number; z: number };
export type BoatPose = Point & { rot: number };
export type BoatAction = 'board' | 'row' | 'dock' | 'leave';
export interface BoatState {
  revision: number;
  seats: [number, number];
  helm: number;
  last: [number, number];
  mode: 'moored' | 'glide' | 'return';
  from: BoatPose;
  to: BoatPose;
  start: number;
  end: number;
}
export const freshBoat = (): BoatState => ({
  revision: 0,
  seats: [0, 0],
  helm: 0,
  last: [0, 0],
  mode: 'moored',
  from: { ...MOORING },
  to: { ...MOORING },
  start: 0,
  end: 0,
});
const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));
const turn = (a: number, b: number) => Math.atan2(Math.sin(b - a), Math.cos(b - a));
export function shoreScale(a: number) {
  return 1 + 0.044 * Math.sin(3 * a + 0.4) + 0.025 * Math.sin(5 * a - 0.7);
}
export function pondFraction(x: number, z: number) {
  const dx = (x - POND.x) / POND.rx,
    dz = (z - POND.z) / POND.rz;
  return Math.hypot(dx, dz) / shoreScale(Math.atan2(dz, dx));
}
export function onDock(x: number, z: number) {
  return Math.abs(x - DOCK.x) <= DOCK.half && z >= 26.95 && z <= DOCK.end;
}
export function nearBoat(p: Point & { y: number }) {
  return Math.abs(p.y) < 0.8 && onDock(p.x, p.z) && p.z >= 29.05;
}
export function boatExit(seat: number) {
  return { x: DOCK.x + (seat === 1 ? 0.27 : -0.27), z: 31.18, y: DOCK.top, rot: Math.PI, stride: 0 };
}
export const moored = (s: BoatState, now: number) => s.mode === 'moored' || (s.mode === 'return' && now >= s.end);
export function boatPose(s: BoatState, now: number): BoatPose {
  if (now >= s.end || moored(s, now)) return { ...s.to };
  const u = clamp((now - s.start) / (s.end - s.start), 0, 1);
  if (s.mode === 'return') {
    const f = u * u * (3 - 2 * u),
      a = 1 - f;
    const cz = Math.max(s.from.z, MOORING.z + 1.25);
    return {
      x: a * a * s.from.x + 2 * a * f * MOORING.x + f * f * MOORING.x,
      z: a * a * s.from.z + 2 * a * f * cz + f * f * MOORING.z,
      rot: s.from.rot + turn(s.from.rot, 0) * f,
    };
  }
  const f = 1 - (1 - u) * (1 - u);
  return {
    x: s.from.x + (s.to.x - s.from.x) * f,
    z: s.from.z + (s.to.z - s.from.z) * f,
    rot: s.from.rot + turn(s.from.rot, s.to.rot) * Math.min(1, f * 1.75),
  };
}
function returnBoat(s: BoatState, now: number) {
  if (moored(s, now) || s.mode === 'return') return false;
  s.from = boatPose(s, now);
  s.to = { ...MOORING };
  s.mode = 'return';
  s.start = now;
  s.end = now + Math.max(1300, 510 * Math.hypot(s.from.x - MOORING.x, s.from.z - MOORING.z));
  return true;
}
// A rider who disconnects steps onto dry planks. The remaining rider can take the helm.
export function unseatBoat(s: BoatState, n: number, now: number) {
  const slot = s.seats.indexOf(n);
  if (n <= 0 || slot < 0) return false;
  s.seats[slot] = 0;
  s.last[slot] = 0;
  if (s.helm === n) s.helm = s.seats[0] || s.seats[1];
  if (!s.helm) returnBoat(s, now);
  s.revision++;
  return true;
}
export function boatAction(s: BoatState, action: BoatAction, n: number, now: number, heading?: number) {
  if (!Number.isSafeInteger(n) || n <= 0) return false;
  const slot = s.seats.indexOf(n);
  if (action === 'board') {
    const spare = s.seats.indexOf(0);
    if (slot >= 0 || spare < 0 || !moored(s, now)) return false;
    s.seats[spare] = n;
    s.last[spare] = 0;
    s.helm ||= n;
  } else {
    if (slot < 0) return false;
    if (action === 'leave') return moored(s, now) && unseatBoat(s, n, now);
    if (action === 'dock') {
      if (!returnBoat(s, now)) return false;
    } else if (action === 'row') {
      if (
        (s.mode === 'return' && !moored(s, now)) ||
        now - s.last[slot] < STROKE_MS ||
        (heading !== undefined && !Number.isFinite(heading))
      )
        return false;
      const current = boatPose(s, now),
        prior = moored(s, now) ? 0 : Math.hypot(s.to.x - current.x, s.to.z - current.z);
      const desired = n === s.helm && heading !== undefined ? heading : s.to.rot;
      const rot = current.rot + clamp(turn(current.rot, desired), -1.38, 1.38);
      const travel = 1.56 + Math.min(1.22, prior * 0.85);
      let dx = current.x + Math.sin(rot) * travel - POND.x,
        dz = current.z + Math.cos(rot) * travel - POND.z;
      const bound = Math.max(1, Math.hypot(dx / (POND.rx - 1.9), dz / (POND.rz - 1.74)));
      dx /= bound;
      dz /= bound;
      let x = POND.x + dx,
        z = POND.z + dz;
      // Keep the hull outside the pier, including the swept line between strokes.
      if (
        Math.min(current.z, z) < DOCK.end + 1.34 &&
        Math.min(current.x, x) < DOCK.x + DOCK.half + 0.94 &&
        Math.max(current.x, x) > DOCK.x - DOCK.half - 0.94
      ) {
        if (current.z >= DOCK.end + 1.34) z = Math.max(z, DOCK.end + 1.34);
        else if (current.x >= DOCK.x) x = Math.max(x, DOCK.x + DOCK.half + 0.94);
        else x = Math.min(x, DOCK.x - DOCK.half - 0.94);
      }
      s.from = current;
      s.to = { x, z, rot };
      s.start = now;
      s.end = now + 1510;
      s.mode = 'glide';
      s.last[slot] = now;
    } else return false;
  }
  s.revision++;
  return true;
}
export function strokePull(last: number, now: number) {
  const f = clamp((now - last) / STROKE_MS, 0, 1);
  return !last || f >= 1 ? 0 : Math.sin(Math.PI * 2 * f - Math.PI / 2) * 0.5 + 0.5;
}
