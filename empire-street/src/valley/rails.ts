// The railway's timetable and shape: pure arithmetic, so that everyone sees the same train at the same moment.
// One train goes to and fro between two stations, through the mountain.

import { deck, type Deck } from './deck';
import { RAILS, railY, type RailPlan } from './plan';
import { PLATFORM } from './rail-kit';

/** Every platform is on the eastern side of its track. */
export const EDGE = 1.55, WIDE = 2.2, RAMP = 1.6;
const deckOf = (r: RailPlan): Deck[] => {
  const x = r.x + EDGE + WIDE, [z0, z1] = r.platform, y = railY(r, z1) + PLATFORM, drop = r.key === 'airport' ? 0.68 : 0.42;
  return [deck('rail-' + r.key, 'platform', x, (z0 + z1) / 2, 0, WIDE, (z1 - z0) / 2, { y }), deck('ramp-' + r.key, 'platform', x, z1 + RAMP - 0.02, 0, WIDE, RAMP, { y: y - drop / 2, fall: drop })];
};
export const RAIL_DECKS: Deck[] = RAILS.flatMap(deckOf);

/** Seconds at the platform, on the way out, inside the mountain and on the way in. */
export const LEG = { dwell: 26, out: 16, under: 5, in: 15 }, HALF = LEG.dwell + LEG.out + LEG.under + LEG.in;
/** Where the middle of the train stands at each station, where the tunnel's face is, and where the train is out of sight. */
export const REST = [1, -6.6], FACE = [-75.3, -43.3], GONE = [-91, -58];
/** Inside, the train runs on under the airport's side of the mountain. The line joins the other side at the far end of that. */
export const DEEP = 30;
/** Which way the engine points: into the mountain at the airport, out of it at Westgate. */
export const AHEAD = [-1, 1] as const;

export interface Train { at: 0 | 1; z: number; doors: number; under: boolean; phase: number; speed: number; trip: number }
/** Gently away, and gently to a stop. */
const pull = (u: number) => u * u * (2 - u) , pace = (u: number) => u * (4 - 3 * u);
export function trainAt(t: number, out: Train = { at: 0, z: 0, doors: 0, under: false, phase: 0, speed: 0, trip: 0 }): Train {
  const n = Math.floor(t / HALF), u = t - n * HALF, here = (((n % 2) + 2) % 2) as 0 | 1, there = (1 - here) as 0 | 1;
  out.phase = u; out.trip = n; out.doors = 0; out.under = false; out.speed = 0; out.at = here;
  if (u < LEG.dwell) { out.z = REST[here]; out.doors = Math.max(0, Math.min(1, (u - 0.8) / 1.1, (LEG.dwell - 1.6 - u) / 1.1)); }
  else if (u < LEG.dwell + LEG.out) { const k = (u - LEG.dwell) / LEG.out; out.z = REST[here] + (GONE[here] - REST[here]) * pull(k); out.speed = Math.abs(GONE[here] - REST[here]) / LEG.out * pace(k); }
  else if (u < LEG.dwell + LEG.out + LEG.under) { const k = (u - LEG.dwell - LEG.out) / LEG.under; out.under = true; out.at = 0; out.z = GONE[0] - DEEP * (here ? 1 - k : k); out.speed = DEEP / LEG.under; }
  else { const k = (HALF - u) / LEG.in; out.at = there; out.z = REST[there] + (GONE[there] - REST[there]) * pull(k); out.speed = Math.abs(GONE[there] - REST[there]) / LEG.in * pace(k); }
  return out;
}
/** Seconds to or from the moment the line joins the other side. */
export function seam(tr: Train) { return Math.abs(tr.phase - LEG.dwell - LEG.out - (tr.trip % 2 ? 0 : LEG.under)); }
/** Seconds until the train next opens its doors at a station. Zero while it stands there. */
export function due(t: number, at: number) { const u = ((t % (2 * HALF)) + 2 * HALF) % (2 * HALF), from = at * HALF; return u >= from && u < from + LEG.dwell - 3 ? 0 : (from - u + 2 * HALF) % (2 * HALF); }
export const stationName = (at: number) => RAILS[at].name;
