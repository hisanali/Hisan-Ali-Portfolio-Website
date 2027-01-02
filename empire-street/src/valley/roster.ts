// Who of all the people about is in the picture. There is room for so many; whoever is in it stays in it until
// somebody is clearly nearer, and comes and goes by degrees, so that nobody at the edge of the count blinks.

/** What the roster keeps about somebody. */
export interface Listed {
  /** How much of them is there, 0 to 1. */
  there?: number;
  /** Were they in view when last looked at? */
  viewed?: boolean;
}
/** Metres of favour for somebody already shown, and against somebody outside the frame, who costs nothing until the camera turns. */
const KEPT = 9, ASIDE = 45, PACE = 2.6;

/**
 * Puts in order, and cuts to those to be drawn. `far` is where they thin out with distance.
 * Out of view they change at once; in view they fade.
 */
export function roster<T>(list: T[], of: (t: T) => Listed, d: (t: T) => number, room: number, cost: (t: T) => number, sees: (t: T) => boolean, far: number, dt: number) {
  const rank = new Map<T, number>();
  for (const t of list) { const o = of(t), seen = sees(t); if (!seen || !o.viewed) o.there = o.there ? 1 : 0; rank.set(t, d(t) + (seen ? 0 : ASIDE) - (o.there ? KEPT : 0)); }
  list.sort((a, b) => rank.get(a)! - rank.get(b)!);
  let n = 0;
  for (const t of list) {
    const o = of(t), want = room > 0 ? Math.min(1, Math.max(0, (far - d(t)) / 5)) : 0, seen = sees(t); if (want) room -= cost(t);
    const was = o.there ?? 0; o.there = seen && o.viewed ? was + Math.max(-PACE * dt, Math.min(PACE * dt, want - was)) : want; o.viewed = seen;
    if (o.there > 0.01) list[n++] = t;
  }
  list.length = n;
}
