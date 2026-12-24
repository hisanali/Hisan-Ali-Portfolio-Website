// Lets you see into the shop you are standing in. A wall between you and the lens drops to about
// waist height, with a solid-looking cut edge, and everything above the ground floor clears away.

import * as THREE from 'three';
import type { Placement } from '../world/placement';
import { levels } from '../world/shop-building';
import { SIGHT_CUT, sight } from './flock';

/** What is left of a wall you are looking over. */
const LOW = 0.95;
const FULL = 60;
/** How far into the room a wall's shelves, frames and lamps reach. */
const REACH = 0.62;
/** Plants and counters stand lower than this against a wall, and stay whole. */
const STANDING = 1.62;

export class Cutaway {
  /** The heights the west, east, back and front walls are cut at, in metres above the floor. */
  private readonly cut = { value: new THREE.Vector4(FULL, FULL, FULL, FULL) };
  /** Everything above this height is cleared away. */
  private readonly top = { value: FULL };
  /** Height of the storey someone is on. */
  private readonly base = { value: 0 };
  private readonly box = { value: new THREE.Vector4() };
  private readonly frame = { value: new THREE.Matrix4() };
  private readonly made = new Map<THREE.Material, THREE.Material>();
  private readonly amount = [0, 0, 0, 0, 0];

  constructor(place: Placement, private bounds: { x0: number; x1: number; z0: number; z1: number }, private ceiling: number, private storeyHeight = levels[1]) {
    const g = place.frame();
    g.updateMatrixWorld(true);
    this.frame.value.copy(g.matrixWorld).invert();
    this.resize(bounds);
  }
  resize(b: { x0: number; x1: number; z0: number; z1: number }) { this.bounds = b; this.box.value.set(b.x0, b.x1, b.z0, b.z1); }

  /** Make everything in a group obey the cut. */
  dress(group: THREE.Object3D) {
    // Signs own their pictures, which go when a building is rebuilt.
    for (const [m, own] of this.made) if (m.userData.ownTexture) { own.dispose(); this.made.delete(m); }
    group.traverse(o => {
      const mesh = o as THREE.Mesh;
      if (!mesh.isMesh) return;
      mesh.material = Array.isArray(mesh.material) ? mesh.material.map(m => this.patch(m)) : this.patch(mesh.material);
    });
  }

  private patch(base: THREE.Material): THREE.Material {
    if (base.userData.cutaway) return base;
    const known = this.made.get(base);
    if (known) return known;
    const mat = base.clone(), key = base.customProgramCacheKey(), closed = base.side === THREE.FrontSide && !base.transparent;
    // A cut wall is hollow. Its far faces are painted flat, which reads as a clean solid edge.
    if (closed) { mat.shadowSide = base.shadowSide ?? THREE.BackSide; mat.side = THREE.DoubleSide; }
    mat.userData = { ...base.userData, cutaway: true };
    mat.customProgramCacheKey = () => key + '-cutaway-' + closed;
    mat.onBeforeCompile = (shader, renderer) => {
      base.onBeforeCompile(shader, renderer);
      Object.assign(shader.uniforms, { uCut: this.cut, uCutTop: this.top, uCutBase: this.base, uCutBox: this.box, uCutFrame: this.frame, uEye: sight.eye, uWho: sight.who, uSight: sight.radius });
      shader.vertexShader = 'varying vec3 vCutW;\n' + shader.vertexShader.replace('#include <project_vertex>', `#include <project_vertex>
  #ifdef USE_INSTANCING
    vCutW = (modelMatrix * instanceMatrix * vec4(transformed, 1.)).xyz;
  #else
    vCutW = (modelMatrix * vec4(transformed, 1.)).xyz;
  #endif`);
      // Walls already open a hole in front of the player; that part is only added where it is missing.
      const reach = REACH.toFixed(2), sees = /uniform[^;]*\buEye\b/.test(shader.fragmentShader);
      shader.fragmentShader = 'varying vec3 vCutW; uniform vec4 uCut, uCutBox; uniform float uCutTop, uCutBase; uniform mat4 uCutFrame;\n' + (sees ? '' : 'uniform vec3 uEye, uWho; uniform float uSight;\n')
        + shader.fragmentShader.replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>
      vec3 cutAt = (uCutFrame * vec4(vCutW, 1.)).xyz;
      float cutLine = uCutTop;
      // How far each wall's face is behind this point: the wall itself, then what hangs on it.
      vec4 cutIn = vec4(cutAt.x - uCutBox.x, uCutBox.y - cutAt.x, cutAt.z - uCutBox.z, uCutBox.w - cutAt.z);
      vec4 cutBy = mix(max(uCut, vec4(uCutBase + ${STANDING})), uCut, step(cutIn, vec4(.05)));
      cutBy = mix(vec4(1000.), cutBy, step(cutIn, vec4(${reach})));
      cutLine = min(cutLine, min(min(cutBy.x, cutBy.y), min(cutBy.z, cutBy.w)));
      if (cutAt.y > cutLine) discard;
      ${closed ? 'if (!gl_FrontFacing && cutLine > 50.) discard;' : ''}
      ${sees ? '' : SIGHT_CUT.replace(/vSnowW/g, 'vCutW')}`)
          .replace('#include <opaque_fragment>', closed ? 'if (!gl_FrontFacing) outgoingLight = vec3(.62, .47, .34) * (.35 + .65 * clamp(dot(outgoingLight, vec3(.7)), 0., 1.));\n#include <opaque_fragment>' : '#include <opaque_fragment>');
    };
    this.made.set(base, mat);
    return mat;
  }

  /** `who` and `eye` are in the shop's own frame, with heights above its floor. */
  update(dt: number, who: { x: number; z: number }, eye: { x: number; y: number; z: number }, over: boolean, storey = 0) {
    // Up on the roof there is nothing overhead to clear, and only a parapet round the edge.
    const roof = storey > 1;
    this.base.value = THREE.MathUtils.damp(this.base.value, storey ? this.storeyHeight : 0, 9, dt);
    // Lamps fade up at dusk on the shared material; the copies here follow it.
    for (const [from, to] of this.made) if (from.transparent) { to.opacity = from.opacity; to.visible = from.visible; }
    const b = this.bounds, inside = who.x > b.x0 - 0.1 && who.x < b.x1 + 0.1 && who.z > b.z0 - 0.1 && who.z < b.z1 + 0.35;
    const near = Math.max(b.x0 - who.x, who.x - b.x1, b.z0 - who.z, who.z - b.z1);
    // From overhead the roof also lifts for someone right beside the building.
    const want = roof ? [false, false, false, false, false] : [inside && eye.x < b.x0 + REACH, inside && eye.x > b.x1 - REACH, inside && eye.z < b.z0 + REACH, inside && eye.z > b.z1 - REACH, inside || (over && near < 3.5)];
    for (let i = 0; i < 5; i++) this.amount[i] = THREE.MathUtils.damp(this.amount[i], want[i] ? 1 : 0, 9, dt);
    const base = this.base.value, line = (k: number) => k < 0.004 ? FULL : base + THREE.MathUtils.lerp(this.ceiling, LOW, k), a = this.amount;
    this.cut.value.set(line(a[0]), line(a[1]), line(a[2]), line(a[3]));
    this.top.value = a[4] < 0.004 ? FULL : THREE.MathUtils.lerp(this.ceiling + 11, this.ceiling - 0.03 + base * 0.92, a[4]);
    return inside;
  }
}
