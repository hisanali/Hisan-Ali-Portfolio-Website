export const KITE_CART = { x: 196.65, z: 28.8 };
export const KITE_ENTRANCE = 199.5;
export const REEL_IN_MS = 1050;
export const KITE_MAST = { x: KITE_CART.x + 6.2, z: KITE_CART.z - 1.8 };
export const kiteStyles = ['coral', 'teal'] as const;
export type KiteStyle = (typeof kiteStyles)[number];
export interface BorrowedKite {
  style: KiteStyle;
  launched: number;
}

type GroundPoint = { x: number; y: number; z: number };
export function onKiteLawn(p: GroundPoint) {
  return Math.abs(p.y) < 0.8 && p.x >= 191.5 && p.x <= 218.5 && p.z >= 21.8 && p.z <= 45.5;
}
export function atKiteCart(p: GroundPoint) {
  return onKiteLawn(p) && Math.hypot(p.x - KITE_CART.x, p.z - KITE_CART.z) <= 3;
}
export function nextKite(held: ReadonlyArray<BorrowedKite | undefined>, x: number): KiteStyle | undefined {
  const nearest = x > KITE_CART.x + 0.4 ? 'teal' : 'coral';
  if (!held.some((k) => k?.style === nearest)) return nearest;
  return kiteStyles.find((style) => !held.some((k) => k?.style === style));
}
