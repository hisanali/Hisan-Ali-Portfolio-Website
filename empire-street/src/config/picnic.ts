import { COAST_OFFSET } from './coast.ts';
// The pickup shelf stands against the bakery's street wall. The blanket is west of the family parasols.
export const picnicShelf = { x: 66.28, z: 0.32 };
export const picnicMat = { x: 250.55, z: -21.42-COAST_OFFSET, width: 2.58, depth: 1.72 };
export const picnicFootprint = {
  x: picnicMat.x,
  z: picnicMat.z,
  rot: 0,
  width: picnicMat.width / 2,
  length: picnicMat.depth / 2,
};
export const picnicBasket = { x: picnicMat.x + 1.04, z: picnicMat.z + 0.57 };

export type PicnicState = { packed: number[]; served: boolean };
export type PicnicAction = 'collect' | 'serve' | 'tidy';
export type PicnicPrompt = PicnicAction | 'find' | 'park';
export const picnicLabels: Record<PicnicPrompt, string> = {
  collect: 'Pick up picnic bag',
  serve: 'Lay out picnic',
  tidy: 'Pack up picnic',
  find: 'Find picnic bag',
  park: 'Move car off blanket',
};

export function picnicPrompt(
  p: { x: number; y: number; z: number },
  packed: boolean,
  served: boolean,
  occupied: boolean,
): PicnicPrompt | undefined {
  if (Math.abs(p.y) > 0.48) return;
  if (!served && !packed && p.z > -0.05 && Math.hypot(p.x - picnicShelf.x, p.z - picnicShelf.z) < 1.85)
    return 'collect';
  if (Math.abs(p.x - picnicMat.x) > 2.65 || Math.abs(p.z - picnicMat.z) > 2.6) return;
  if (!served && Math.hypot(p.x - picnicMat.x, p.z - picnicMat.z) < 2.65) return packed ? 'serve' : 'find';
  if (
    served &&
    !occupied &&
    p.x > picnicMat.x + 1.18 &&
    p.z > picnicMat.z + 0.3 &&
    Math.hypot(p.x - picnicBasket.x, p.z - picnicBasket.z) < 0.91
  )
    return 'tidy';
}
