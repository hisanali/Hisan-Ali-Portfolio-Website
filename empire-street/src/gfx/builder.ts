import * as THREE from 'three';
import { mergeGeometries, mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

// Every prop is assembled from primitives into ONE vertex-coloured geometry, so a whole
// shop interior costs a couple of draw calls and all props share a single material.

export const MAT = {
  solid: new THREE.MeshLambertMaterial({ vertexColors: true }),
  glow: new THREE.MeshBasicMaterial({ vertexColors: true }),
  glass: new THREE.MeshLambertMaterial({ color: 0xbfe6f5, transparent: true, opacity: 0.38, depthWrite: false }),
  instanced: new THREE.MeshLambertMaterial({ color: 0xffffff }),
  instancedVC: new THREE.MeshLambertMaterial({ vertexColors: true }),
};

const tmpColor = new THREE.Color();
const tmpMat = new THREE.Matrix4();
const tmpQuat = new THREE.Quaternion();
const tmpEuler = new THREE.Euler();
const tmpPos = new THREE.Vector3();
const tmpScale = new THREE.Vector3();

// Reuse indexed corners and normals across props. A narrow bevel needs just one
// segment around the corner at the distance of the street camera.
function boxTemplate(segments: number) {
  const unit = new RoundedBoxGeometry(1, 1, 1, segments, 0.25);
  unit.deleteAttribute('uv');
  return new THREE.BufferGeometry().copy(mergeVertices(unit));
}

const smallBevel = boxTemplate(1);
const wideBevel = boxTemplate(2);

function roundedBox(w: number, h: number, d: number, r: number) {
  const geometry = (r <= 0.07 ? smallBevel : wideBevel).clone();
  const pos = geometry.getAttribute('position');
  const normal = geometry.getAttribute('normal');
  for (let i = 0; i < pos.count; i++) {
    pos.setXYZ(i,
      Math.sign(pos.getX(i)) * (w / 2 - r) + normal.getX(i) * r,
      Math.sign(pos.getY(i)) * (h / 2 - r) + normal.getY(i) * r,
      Math.sign(pos.getZ(i)) * (d / 2 - r) + normal.getZ(i) * r);
  }
  return geometry;
}

export interface PartOpts {
  /** Corner radius (boxes only). */
  r?: number;
  rx?: number;
  ry?: number;
  rz?: number;
  /** Non-uniform scale applied before rotation. */
  sx?: number;
  sy?: number;
  sz?: number;
  seg?: number;
  /** Rings from pole to pole on a sphere, or along each round end of a capsule. Fewer is cheaper. */
  rings?: number;
}

export class Builder {
  private parts: THREE.BufferGeometry[] = [];
  private stack: THREE.Matrix4[] = [];
  private cur = new THREE.Matrix4();

  /** Push a local frame: subsequent parts are placed relative to it. */
  push(x: number, y: number, z: number, ry = 0, s = 1): this {
    this.stack.push(this.cur.clone());
    tmpMat.compose(tmpPos.set(x, y, z), tmpQuat.setFromEuler(tmpEuler.set(0, ry, 0)), tmpScale.set(s, s, s));
    this.cur.multiply(tmpMat);
    return this;
  }

  pop(): this {
    const m = this.stack.pop();
    if (m) this.cur.copy(m);
    return this;
  }

  private add(geo: THREE.BufferGeometry, color: number | null, x: number, y: number, z: number, o?: PartOpts): this {
    geo.deleteAttribute('uv');
    const g = geo.index ? geo : mergeVertices(geo);
    if (g !== geo) geo.dispose();
    tmpMat.compose(
      tmpPos.set(x, y, z),
      tmpQuat.setFromEuler(tmpEuler.set(o?.rx ?? 0, o?.ry ?? 0, o?.rz ?? 0)),
      tmpScale.set(o?.sx ?? 1, o?.sy ?? 1, o?.sz ?? 1),
    );
    g.applyMatrix4(tmpMat.premultiply(this.cur));
    if (color !== null) {
      const n = g.getAttribute('position').count;
      const colors = new Float32Array(n * 3);
      tmpColor.set(color);
      for (let i = 0; i < n; i++) {
        colors[i * 3] = tmpColor.r;
        colors[i * 3 + 1] = tmpColor.g;
        colors[i * 3 + 2] = tmpColor.b;
      }
      g.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    }
    this.parts.push(g);
    return this;
  }

  /** Box whose base sits at y. */
  box(w: number, h: number, d: number, color: number, x: number, y: number, z: number, o?: PartOpts): this {
    const r = o?.r ?? 0;
    const geo = r > 0
      ? roundedBox(w, h, d, Math.min(r, w / 2, h / 2, d / 2))
      : new THREE.BoxGeometry(w, h, d);
    return this.add(geo, color, x, y + h / 2, z, o);
  }

  /** Cylinder whose base sits at y. */
  cyl(rTop: number, rBot: number, h: number, color: number, x: number, y: number, z: number, o?: PartOpts): this {
    return this.add(new THREE.CylinderGeometry(rTop, rBot, h, o?.seg ?? 14), color, x, y + h / 2, z, o);
  }

  /** Sphere centred at (x, y, z). */
  sphere(r: number, color: number, x: number, y: number, z: number, o?: PartOpts): this {
    return this.add(new THREE.SphereGeometry(r, o?.seg ?? 12, o?.rings ?? Math.max(6, Math.round((o?.seg ?? 12) * 0.7))), color, x, y, z, o);
  }

  /** Top cap of a sphere, open at the bottom (hair, awnings, domes). */
  dome(r: number, color: number, x: number, y: number, z: number, theta: number, o?: PartOpts): this {
    const seg = o?.seg ?? 12;
    return this.add(new THREE.SphereGeometry(r, seg, Math.max(5, Math.round(seg * 0.6)), 0, Math.PI * 2, 0, theta), color, x, y, z, o);
  }

  cone(r: number, h: number, color: number, x: number, y: number, z: number, o?: PartOpts): this {
    return this.add(new THREE.ConeGeometry(r, h, o?.seg ?? 12), color, x, y + h / 2, z, o);
  }

  torus(r: number, tube: number, color: number, x: number, y: number, z: number, o?: PartOpts): this {
    return this.add(new THREE.TorusGeometry(r, tube, o?.rings ?? 6, o?.seg ?? 16), color, x, y, z, o);
  }

  /** Pill centred at (x, y, z), standing upright; `len` is the straight part between the round ends. */
  capsule(r: number, len: number, color: number, x: number, y: number, z: number, o?: PartOpts): this {
    return this.add(new THREE.CapsuleGeometry(r, len, o?.rings ?? 3, o?.seg ?? 8), color, x, y, z, o);
  }

  /** A profile of [radius, height] points, bottom to top, spun around the vertical axis. */
  lathe(profile: [number, number][], color: number, x: number, y: number, z: number, o?: PartOpts): this {
    return this.add(new THREE.LatheGeometry(profile.map(([r, h]) => new THREE.Vector2(r, h)), o?.seg ?? 14), color, x, y, z, o);
  }

  /** A curved panel: part of a cylinder wall facing +z, `arc` radians wide, base at y. */
  panel(r: number, h: number, arc: number, color: number, x: number, y: number, z: number, o?: PartOpts): this {
    return this.add(new THREE.CylinderGeometry(r, r, h, o?.seg ?? 8, 1, true, -arc / 2, arc), color, x, y + h / 2, z, o);
  }

  /** Any geometry, centred at (x, y, z) before the frame is applied. The geometry is consumed; pass null to keep its vertex colours. */
  custom(geo: THREE.BufferGeometry, color: number | null, x: number, y: number, z: number, o?: PartOpts): this {
    return this.add(geo, color, x, y, z, o);
  }

  /**
   * A flat slab seen from above: `pts` are [x, z] corners, the slab runs from y up by `h`.
   * Wings, tailplanes and anything else shaped like a cut-out.
   */
  slab(pts: [number, number][], h: number, color: number, x: number, y: number, z: number, o?: PartOpts): this {
    const shape = new THREE.Shape(pts.map(([px, pz]) => new THREE.Vector2(px, -pz)));
    const geo = new THREE.ExtrudeGeometry(shape, { depth: h, bevelEnabled: false });
    geo.rotateX(-Math.PI / 2);
    return this.custom(geo, color, x, y, z, o);
  }

  /** A flat cut-out standing upright: `pts` are [x, y] corners, `t` thick, centred on z (a tail fin). */
  fin(pts: [number, number][], t: number, color: number, x: number, y: number, z: number, o?: PartOpts): this {
    const shape = new THREE.Shape(pts.map(([px, py]) => new THREE.Vector2(px, py)));
    const geo = new THREE.ExtrudeGeometry(shape, { depth: t, bevelEnabled: false });
    geo.translate(0, 0, -t / 2);
    return this.custom(geo, color, x, y, z, o);
  }

  get empty(): boolean { return this.parts.length === 0; }

  geometry(): THREE.BufferGeometry {
    if (this.parts.length === 0) return new THREE.BufferGeometry();
    const merged = mergeGeometries(this.parts, false)!;
    for (const p of this.parts) p.dispose();
    this.parts = [];
    return merged;
  }

  /** Batch nearby scenery together so both the view and the shadow pass can skip distant pieces. */
  addSpatialMeshes(parent: THREE.Object3D, cellSize: number, shadows = true) {
    const cells = new Map<string, Builder>();
    for (const part of this.parts) {
      part.computeBoundingBox();
      const centre = part.boundingBox!.getCenter(tmpPos);
      const key = Math.floor(centre.x / cellSize) + ',' + Math.floor(centre.z / cellSize);
      let cell = cells.get(key);
      if (!cell) { cell = new Builder(); cells.set(key, cell); }
      cell.parts.push(part);
    }
    this.parts = [];
    for (const cell of cells.values()) parent.add(cell.mesh(MAT.solid, shadows));
  }

  mesh(material: THREE.Material = MAT.solid, shadows = true): THREE.Mesh {
    const mesh = new THREE.Mesh(this.geometry(), material);
    mesh.castShadow = shadows;
    mesh.receiveShadow = true;
    return mesh;
  }
}

export function disposeObject(obj: THREE.Object3D) {
  obj.traverse((o) => {
    const m = o as THREE.Mesh;
    if (m instanceof THREE.InstancedMesh) m.dispose();
    if (m.geometry) m.geometry.dispose();
    const mat = m.material as THREE.Material | undefined;
    const tex = (mat as any)?.map as THREE.Texture | undefined;
    if (tex && (mat as any).userData?.ownTexture) { tex.dispose(); mat!.dispose(); }
  });
  obj.removeFromParent();
}

/** Shade a colour toward black (t < 0) or white (t > 0). */
export function shade(color: number, t: number): number {
  const c = new THREE.Color(color);
  if (t < 0) c.multiplyScalar(1 + t);
  else c.lerp(new THREE.Color(0xffffff), t);
  return c.getHex();
}
