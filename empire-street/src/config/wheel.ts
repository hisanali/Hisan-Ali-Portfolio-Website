export const wheel = { x: -69, z: -9, radius: 6.4, count: 8, interval: 4, hub: 8.25 };
export function wheelPhase(seconds: number) {
  const stop = Math.floor(seconds / wheel.interval);
  const t = Math.max(0, (seconds % wheel.interval - 1.5) / 2.5);
  return stop + t*t*(3-2*t);
}
