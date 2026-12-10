import type * as THREE from 'three';
import type { AABB } from './nav';

export interface Body { x: number; z: number; rot: number; width: number; length: number }
export const carBody = (x: number, z: number, rot: number): Body => ({x,z,rot,width:.92,length:1.86});
export function boxBody(b: AABB): Body {
  return { x:(b.x0+b.x1)/2, z:(b.z0+b.z1)/2, rot:0, width:(b.x1-b.x0)/2, length:(b.z1-b.z0)/2 };
}
export function meshBody(mesh: THREE.Mesh, x: number, z: number, rot: number): Body {
  if (!mesh.geometry.boundingBox) mesh.geometry.computeBoundingBox();
  const { min, max } = mesh.geometry.boundingBox!;
  const cx=(min.x+max.x)/2, cz=(min.z+max.z)/2;
  return {x:x+cx*Math.cos(rot)+cz*Math.sin(rot), z:z-cx*Math.sin(rot)+cz*Math.cos(rot),
    rot,width:(max.x-min.x)/2,length:(max.z-min.z)/2};
}

// Minimum translation distance on the four separating axes of two oriented rectangles.
function penetration(a: Body, b: Body) {
  const dx=a.x-b.x, dz=a.z-b.z;
  if (Math.max(Math.abs(dx),Math.abs(dz)) > a.width+a.length+b.width+b.length) return 0;
  const c=Math.abs(Math.cos(a.rot-b.rot)), s=Math.abs(Math.sin(a.rot-b.rot));
  const depth=(u: Body,v: Body) => Math.min(
    u.width+v.width*c+v.length*s-Math.abs(dx*Math.cos(u.rot)-dz*Math.sin(u.rot)),
    u.length+v.width*s+v.length*c-Math.abs(dx*Math.sin(u.rot)+dz*Math.cos(u.rot)));
  return Math.max(0,Math.min(depth(a,b),depth(b,a)));
}
export function blocksMove(next: Body, other: Body, from?: Body) {
  const depth=penetration(next,other);
  if (depth <= 0) return false;
  if (!from) return true;
  const before = penetration(from,other);
  if (depth < before - 1e-8) return false;
  if (depth > before + 1e-8 || before === 0) return true;
  // A long parallel scrape can keep the same side penetration for several frames.
  // Let the car slide toward the nearest end without pushing farther into the body.
  const away = (next.x-from.x)*(from.x-other.x) + (next.z-from.z)*(from.z-other.z);
  return away <= 0;
}
