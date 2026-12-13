export const summit = { x: -149, z: -2, height: 8 };
export function ridgeHeight(x: number) {
  const t = Math.max(0, Math.min(1, (-80-x)/56));
  return summit.height*t*t*(3-2*t);
}
export const ridgeSlope = (x: number) => Math.atan((ridgeHeight(x+1)-ridgeHeight(x-1))/2);
