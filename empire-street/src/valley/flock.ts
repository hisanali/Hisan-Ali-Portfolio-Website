// Thousands of houses, trees and lamps from a few dozen shapes. Each shape is drawn once for all of
// its copies in view: in full detail nearby, as a simpler shape farther off.

import * as THREE from 'three';
import { lightStreetSurfaces, nightLens } from '../gfx/night';
import { waterClock } from '../gfx/open-water';

/** Whatever stands between the lens and the player is thinned out, so the player is never lost. */
export const sight = { eye: { value: new THREE.Vector3() }, who: { value: new THREE.Vector3() }, radius: { value: 0 } };

function flockMaterial(sway: number) {
  const mat = new THREE.MeshLambertMaterial({ vertexColors: true });
  mat.customProgramCacheKey = () => 'valley-flock-' + (sway > 0);
  mat.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, { uEye: sight.eye, uWho: sight.who, uSight: sight.radius, uBreeze: waterClock.seconds, uGust: waterClock.wind });
    const vary = 'varying vec3 vSnowW; varying vec3 vSnowN;\n';
    shader.vertexShader = vary + 'uniform float uBreeze, uGust;\n' + shader.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
      #ifdef USE_INSTANCING
        ${sway > 0 ? `{
          vec3 root = instanceMatrix[3].xyz;
          float reach = max(0., position.y - .5), phase = uBreeze * 1.15 + root.x * .19 + root.z * .13;
          float lean = (sin(phase) * .6 + sin(phase * 2.3 + position.x) * .25 + .35) * (.010 + .022 * uGust) * reach;
          transformed.x += lean; transformed.z += lean * .6;
        }` : ''}
        vSnowW = (modelMatrix * instanceMatrix * vec4(transformed, 1.)).xyz;
      #else
        vSnowW = (modelMatrix * vec4(transformed, 1.)).xyz;
      #endif
      vSnowN = objectNormal;`);
    shader.fragmentShader = vary + `uniform vec3 uEye, uWho; uniform float uSight;
      ` + shader.fragmentShader.replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>
      if (uSight > 0.) {
        vec3 ray = uWho - uEye; float reach = length(ray); ray /= reach;
        vec3 rel = vSnowW - uEye; float along = dot(rel, ray);
        if (along < reach - .9 && vSnowW.y > uWho.y - .5) {
          float off = length(rel - ray * along) / (uSight * (.35 + .65 * along / reach));
          float grain = fract(52.9829189 * fract(dot(floor(gl_FragCoord.xy), vec2(.06711056, .00583715))));
          if (off < .72 + .5 * grain) discard;
        }
      }`);
    lightStreetSurfaces(shader);
  };
  return mat;
}
export const wallMaterial = flockMaterial(0), leafMaterial = flockMaterial(1);

export interface Kind {
  near: THREE.BufferGeometry; far?: THREE.BufferGeometry; lit?: THREE.BufferGeometry;
  nearRange: number; farRange: number; radius: number; leaf?: boolean; shadow?: boolean;
}
interface Item { x: number; y: number; z: number; m: THREE.Matrix4; tint?: THREE.Color }
interface Group extends Kind { items: Item[]; nearMesh?: THREE.InstancedMesh; farMesh?: THREE.InstancedMesh; litMesh?: THREE.InstancedMesh }

const up = new THREE.Vector3(0, 1, 0);

export class Flock {
  readonly group = new THREE.Group();
  private kinds = new Map<string, Group>();
  private at = new THREE.Vector4(NaN, 0, 0, 0);
  /** How much of the near range to use; lower on phones. */
  detail = 1;

  kind(name: string, k: Kind) { this.kinds.set(name, { ...k, items: [] }); }
  has(name: string) { return this.kinds.has(name); }
  add(name: string, x: number, y: number, z: number, ry = 0, scale = 1, tint?: number, tall = scale) {
    const m = new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromAxisAngle(up, ry), new THREE.Vector3(scale, tall, scale));
    this.kinds.get(name)!.items.push({ x, y, z, m, tint: tint === undefined ? undefined : new THREE.Color(tint) });
  }
  count(prefix = '') { let n = 0; for (const [k, g] of this.kinds) if (k.startsWith(prefix)) n += g.items.length; return n; }

  /** Create the batches once everything is placed. */
  finish() {
    for (const [name, g] of this.kinds) {
      if (!g.items.length) continue;
      const make = (geo: THREE.BufferGeometry, mat: THREE.Material, shadow: boolean) => {
        const mesh = new THREE.InstancedMesh(geo, mat, g.items.length);
        mesh.name = name; mesh.count = 0; mesh.visible = false; mesh.frustumCulled = false;
        mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
        if (g.items.some(i => i.tint)) mesh.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(g.items.length * 3).fill(1), 3);
        mesh.castShadow = shadow; mesh.receiveShadow = mat !== nightLens;
        this.group.add(mesh);
        return mesh;
      };
      const mat = g.leaf ? leafMaterial : wallMaterial;
      g.nearMesh = make(g.near, mat, g.shadow !== false);
      if (g.far) g.farMesh = make(g.far, mat, false);
      if (g.lit) { g.litMesh = make(g.lit, nightLens, false); g.litMesh.renderOrder = 2; g.litMesh.instanceColor = null; }
    }
  }

  /** Choose what is drawn, and how finely, for this view. Cheap enough to repeat as the camera turns. */
  update(camera: THREE.PerspectiveCamera, focusX: number, focusZ: number, force = false) {
    const e = camera.matrixWorld.elements, fx = -e[8], fz = -e[10], flat = Math.hypot(fx, fz) || 1;
    const ux = fx / flat, uz = fz / flat, yaw = Math.atan2(ux, uz), x = camera.position.x, z = camera.position.z;
    if (!force && Math.hypot(x - this.at.x, z - this.at.y) < 2.5 && Math.abs(Math.atan2(Math.sin(yaw - this.at.z), Math.cos(yaw - this.at.z))) < 0.09 && this.at.w === camera.fov) return;
    this.at.set(x, z, yaw, camera.fov);
    // Looking steeply down, the frame reaches round the player rather than away from the lens.
    const steep = Math.min(1, Math.max(0, -e[9] === 0 ? 0 : (Math.abs(e[9]) - 0.35) * 3));
    const spread = Math.tan(camera.fov * Math.PI / 360) * Math.max(1, camera.aspect) + 0.2 + steep * 0.5;
    for (const g of this.kinds.values()) {
      if (!g.nearMesh) continue;
      const near = g.nearRange * this.detail, far = g.far ? g.farRange : 0, r = g.radius + 5;
      let n = 0, f = 0, l = 0;
      for (const item of g.items) {
        const dx = item.x - x, dz = item.z - z, d = Math.hypot(item.x - focusX, item.z - focusZ);
        if (d > Math.max(near, far)) continue;
        const along = dx * ux + dz * uz, across = Math.abs(dz * ux - dx * uz);
        const seen = along > -r && across < Math.max(0, along) * spread + r;
        // Things just outside the frame still throw shadows into it.
        if (!seen && d > 24) continue;
        if (d < near) { g.nearMesh.setMatrixAt(n, item.m); if (item.tint) g.nearMesh.setColorAt(n, item.tint); n++; }
        else if (g.farMesh) { g.farMesh.setMatrixAt(f, item.m); if (item.tint) g.farMesh.setColorAt(f, item.tint); f++; }
        if (g.litMesh && seen) g.litMesh.setMatrixAt(l++, item.m);
      }
      for (const [mesh, count] of [[g.nearMesh, n], [g.farMesh, f], [g.litMesh, l]] as const) {
        if (!mesh) continue;
        mesh.count = count; mesh.visible = count > 0;
        if (!count) continue;
        mesh.instanceMatrix.clearUpdateRanges(); mesh.instanceMatrix.addUpdateRange(0, count * 16); mesh.instanceMatrix.needsUpdate = true;
        if (mesh.instanceColor) { mesh.instanceColor.clearUpdateRanges(); mesh.instanceColor.addUpdateRange(0, count * 3); mesh.instanceColor.needsUpdate = true; }
      }
    }
  }
}
