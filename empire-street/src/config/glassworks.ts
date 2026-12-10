export const GLASSWORKS = { x: 183, z: 29 };
export const glassColors = {
  sea: { label: 'Sea glass', body: 0x3da99b, rim: 0x94e1c6 },
  honey: { label: 'Honey amber', body: 0xcf8138, rim: 0xffdda0 },
  blue: { label: 'Cobalt blue', body: 0x416eae, rim: 0x9ac7e3 },
};
export type GlassColor = keyof typeof glassColors;
export type GlassAction = GlassColor | 'shape' | 'cool' | 'display';
export type GlassState = {
  revision: number;
  phase: 'idle' | 'gather' | 'shape' | 'cool';
  color: GlassColor;
  since: number;
  shelf: GlassColor[];
  made: number;
};
export const glassTimes = { idle: 0, gather: 1500, shape: 3000, cool: 2400 };
export const freshGlass = (): GlassState => ({
  revision: 0,
  phase: 'idle',
  color: 'sea',
  since: 0,
  shelf: [],
  made: 0,
});
const color = (c: unknown): c is GlassColor =>
  typeof c === 'string' && Object.prototype.hasOwnProperty.call(glassColors, c);
export function validGlass(s: any): s is GlassState {
  return (
    !!s &&
    ['idle', 'gather', 'shape', 'cool'].includes(s.phase) &&
    color(s.color) &&
    [s.revision, s.since, s.made].every((n) => Number.isSafeInteger(n) && n >= 0) &&
    Array.isArray(s.shelf) &&
    s.shelf.length === Math.min(6, s.made) &&
    s.shelf.every(color)
  );
}
export const glassBench = { x: GLASSWORKS.x + 0.25, z: GLASSWORKS.z + 2.48 };
export function atGlassBench(p: { x: number; y: number; z: number }) {
  return Math.abs(p.y) < 0.8 && Math.hypot(p.x - glassBench.x, p.z - glassBench.z) < 3.65;
}
export function makeGlass(s: GlassState, action: GlassAction, now: number) {
  if (now < s.since + glassTimes[s.phase]) return false;
  if (s.phase === 'idle' && color(action)) {
    s.phase = 'gather';
    s.color = action;
  } else if (s.phase === 'gather' && action === 'shape') s.phase = 'shape';
  else if (s.phase === 'shape' && action === 'cool') s.phase = 'cool';
  else if (s.phase === 'cool' && action === 'display') {
    s.shelf.push(s.color);
    if (s.shelf.length > 6) s.shelf.shift();
    s.made++;
    s.phase = 'idle';
  } else return false;
  s.revision++;
  s.since = now;
  return true;
}
