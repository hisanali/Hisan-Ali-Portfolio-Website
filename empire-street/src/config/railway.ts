// Distances run clockwise from the western tangent of the garden line, in world metres.
export const RAIL = {
  x: 120,
  z: 31,
  radius: 4.7,
  half: 8.25,
  extension: 21,
  home: 11.1,
  second: 19,
  fare: 15,
  hire: 60,
  upgrade: 150,
  dwell: 20000,
  speed: 4.5,
  ramp: 1.8,
};
export type RailAction = 'drive' | 'ride' | 'leave' | 'tickets' | 'depart' | 'hire' | 'extend' | 'collect';
export interface RailwayState {
  revision: number;
  stop: 0 | 1;
  start: number;
  next: number;
  driver: number;
  riders: number[];
  tickets: number;
  boardAt: number;
  arrived: number;
  lastFare: number;
  trips: number;
  till: number;
  withdrawn: number;
  hired: boolean;
  extended: boolean;
}
export function freshRailway(): RailwayState {
  return {
    revision: 0,
    stop: 0,
    start: 0,
    next: 0,
    driver: 0,
    riders: Array(8).fill(0),
    tickets: 0,
    boardAt: 0,
    arrived: 0,
    lastFare: 0,
    trips: 0,
    till: 0,
    withdrawn: 0,
    hired: false,
    extended: false,
  };
}
export function validRailway(s: any): s is RailwayState {
  if (!s || typeof s !== 'object' || !Array.isArray(s.riders) || s.riders.length !== 8) return false;
  const whole = (v: unknown) => typeof v === 'number' && Number.isSafeInteger(v) && v >= 0;
  return (
    [
      s.revision,
      s.start,
      s.next,
      s.driver,
      ...s.riders,
      s.tickets,
      s.boardAt,
      s.arrived,
      s.lastFare,
      s.trips,
      s.till,
      s.withdrawn,
    ].every(whole) &&
    (s.stop === 0 || (s.stop === 1 && s.extended)) &&
    typeof s.hired === 'boolean' &&
    typeof s.extended === 'boolean' &&
    new Set([s.driver, ...s.riders].filter(Boolean)).size === [s.driver, ...s.riders].filter(Boolean).length &&
    s.tickets <= 4 &&
    s.riders.filter(Boolean).length + s.tickets <= 8
  );
}
export function trackLength(extended: boolean) {
  return 4 * RAIL.half + 2 * Math.PI * RAIL.radius + (extended ? 2 * RAIL.extension : 0);
}
export interface RailPoint {
  x: number;
  z: number;
  dx: number;
  dz: number;
}
export function railPath(distance: number, extended: boolean): RailPoint {
  const { half: a, radius: r } = RAIL,
    extra = extended ? RAIL.extension : 0,
    line = 2 * a + extra,
    arc = Math.PI * r,
    len = trackLength(extended);
  let u = ((distance % len) + len) % len;
  if (u < line) return { x: -a + u, z: -r, dx: 1, dz: 0 };
  u -= line;
  if (u < arc) {
    const t = u / r - Math.PI / 2;
    return { x: a + extra + r * Math.cos(t), z: r * Math.sin(t), dx: -Math.sin(t), dz: Math.cos(t) };
  }
  u -= arc;
  if (u < line) return { x: a + extra - u, z: r, dx: -1, dz: 0 };
  const t = Math.PI / 2 + (u - line) / r;
  return { x: -a + r * Math.cos(t), z: r * Math.sin(t), dx: -Math.sin(t), dz: Math.cos(t) };
}
export function segmentLength(s: RailwayState) {
  if (!s.extended) return trackLength(false);
  return s.stop === 0 ? RAIL.second : trackLength(true) - RAIL.second;
}
export function tripMs(s: RailwayState) {
  return Math.ceil((segmentLength(s) / RAIL.speed + RAIL.ramp) * 1000);
}
export function distanceAt(s: RailwayState, now: number) {
  const start = RAIL.home + (s.stop ? RAIL.second : 0);
  if (!s.start) return start;
  const t = Math.max(0, (now - s.start) / 1000),
    length = segmentLength(s),
    total = length / RAIL.speed + RAIL.ramp;
  if (t >= total) return start + length;
  if (t < RAIL.ramp) return start + (RAIL.speed * t * t) / (2 * RAIL.ramp);
  if (t > total - RAIL.ramp) return start + length - (RAIL.speed * (total - t) ** 2) / (2 * RAIL.ramp);
  return start + RAIL.speed * (t - RAIL.ramp / 2);
}
export function platform(stop: number) {
  return { x: RAIL.x + stop * RAIL.second, z: RAIL.z - 6.55 };
}
export function atPlatform(p: { x: number; y: number; z: number }, stop: number) {
  const c = platform(stop);
  return Math.abs(p.y) < 0.85 && p.x >= c.x - 8.1 && p.x <= c.x + 5.4 && Math.abs(p.z - c.z) < 2.6;
}
export function railSeat(s: RailwayState, n: number) {
  if (!n) return undefined;
  if (s.driver === n) return -1;
  const seat = s.riders.indexOf(n);
  return seat < 0 ? undefined : seat;
}
export function guestSeats(s: RailwayState) {
  const seats: number[] = [];
  for (let i = 7; i >= 0 && seats.length < s.tickets; i--) if (!s.riders[i]) seats.push(i);
  return seats;
}
export const coachOffsets = [0, 2.96, 5.64];
export function seatOnTrack(seat: number, path: RailPoint[]) {
  const driver = seat < 0,
    p = path[driver ? 0 : 1 + Math.floor(seat / 4)],
    fore = driver ? -0.85 : seat % 4 < 2 ? 0.47 : -0.54,
    side = driver ? 0 : seat % 2 ? 0.24 : -0.24;
  return {
    x: RAIL.x + p.x + p.dx * fore - p.dz * side,
    y: driver ? 0.27 : 0.29,
    z: RAIL.z + p.z + p.dz * fore + p.dx * side,
    rot: Math.atan2(p.dx, p.dz),
  };
}
export function clearRailSeat(s: RailwayState, id: number) {
  if (s.driver === id) {
    s.driver = 0;
    return true;
  }
  const i = s.riders.indexOf(id);
  if (i < 0) return false;
  s.riders[i] = 0;
  return true;
}
// One clock transition per call. A room reopened after days can settle only its outstanding trip.
export function advanceRailway(s: RailwayState, now: number, staffed: boolean) {
  if (s.start && now >= s.start + tripMs(s)) {
    s.lastFare = s.tickets * RAIL.fare;
    s.till += s.lastFare;
    s.trips++;
    s.tickets = 0;
    s.start = 0;
    s.arrived = now;
    if (s.extended) s.stop = s.stop ? 0 : 1;
    s.next = staffed && s.hired && !s.driver ? now + RAIL.dwell : 0;
  } else if (!s.start && s.next && now >= s.next) {
    s.next = 0;
    if (staffed && s.hired && !s.driver) {
      s.tickets = Math.max(s.tickets, Math.min(4, s.riders.filter((n) => !n).length));
      s.start = now;
    }
  } else return false;
  s.revision++;
  return true;
}
export function railAction(s: RailwayState, a: RailAction, id: number, now: number) {
  const mine = railSeat(s, id);
  if (s.start) return false;
  switch (a) {
    case 'drive':
      if (mine !== undefined || s.driver) return false;
      s.driver = id;
      s.next = 0;
      break;
    case 'ride': {
      if (mine !== undefined) return false;
      const booked = guestSeats(s),
        i = s.riders.findIndex((n, seat) => !n && !booked.includes(seat));
      if (i < 0) return false;
      s.riders[i] = id;
      break;
    }
    case 'leave':
      if (!clearRailSeat(s, id)) return false;
      if (s.hired && !s.driver && !s.next) s.next = now + RAIL.dwell;
      break;
    case 'tickets': {
      const free = Math.min(4, 8 - s.riders.filter(Boolean).length) - s.tickets;
      if (free <= 0) return false;
      s.tickets += Math.min(2, free);
      s.boardAt = now;
      break;
    }
    case 'depart':
      if ((!s.driver && !s.hired) || (!s.tickets && !s.riders.some(Boolean) && !s.driver)) return false;
      s.start = now;
      s.next = 0;
      break;
    case 'hire':
      if (s.hired || s.till < RAIL.hire) return false;
      s.till -= RAIL.hire;
      s.hired = true;
      if (!s.driver) s.next = now + RAIL.dwell;
      break;
    case 'extend':
      if (s.extended || s.till < RAIL.upgrade) return false;
      s.till -= RAIL.upgrade;
      s.extended = true;
      break;
    case 'collect':
      if (s.till <= 0) return false;
      s.withdrawn += s.till;
      s.till = 0;
      break;
    default:
      return false;
  }
  s.revision++;
  return true;
}
export function railExit(s: RailwayState, number: number) {
  const c = platform(s.stop);
  return { x: c.x - 2.55 + (number % 6) * 0.63, z: c.z + 0.55, y: 0, rot: 0, stride: 0 };
}
