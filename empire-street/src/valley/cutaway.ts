// Lets you see into the shop you are standing in. A wall between you and the lens drops to about
// waist height, with a solid-looking cut edge, and everything above the ground floor clears away.

import * as THREE from 'three';
import type { Placement } from '../world/placement';
import { levels } from '../world/shop-building';
import { fadeOut, SIGHT_CUT, sight } from './flock';

/** What is left of a wall you are looking over. */
const LOW = 0.95;
/** Things are built to the centimetre. Cutting this much higher keeps a level face from lying exactly in the cut, where it would blink. */
const OFF = '.0043';
const FULL = 60;
/** Metres further the lens must go before a wall comes back up. */
const SLACK = 0.9;
/** How far into the room a wall's shelves, frames and lamps reach. */
const REACH = 0.62;
/** Plants and counters stand lower than this against a wall, and stay whole. */
const STANDING = 1.62;

type Cut = '' | 'whole' | 'low';

export class Cutaway {
  /** The heights the west, east, back and front walls are cut at, in metres above the floor. */
  private readonly cut = { value: new THREE.Vector4(FULL, FULL, FULL, FULL) };
  /** Everything above this height is cleared away. */
  private readonly top = { value: FULL };
  /** Height of the storey someone is on. */
  private readonly base = { value: 0 };
  private readonly box = { value: new THREE.Vector4() };
  private readonly frame = { value: new THREE.Matrix4() };
  private readonly made = { '': new Map<THREE.Material, THREE.Material>(), whole: new Map<THREE.Material, THREE.Material>(), low: new Map<THREE.Material, THREE.Material>() };
  private readonly low = { value: FULL };
  private readonly amount = [0, 0, 0, 0, 0];
  private readonly wanted = [false, false, false, false, false];
  private within = false;
  /** Is anything cut at the moment? */
  private open = false;

  constructor(place: Placement, private bounds: { x0: number; x1: number; z0: number; z1: number }, private ceiling: number, private storeyHeight = levels[1]) {
    const g = place.frame();
    g.updateMatrixWorld(true);
    this.frame.value.copy(g.matrixWorld).invert();
    this.resize(bounds);
  }
  resize(b: { x0: number; x1: number; z0: number; z1: number }) { this.bounds = b; this.box.value.set(b.x0, b.x1, b.z0, b.z1); }

  /** Make everything in a group obey the cut. A mesh marked `cut: 'whole'` only goes with its storey; one marked `'low'` is a partition that is looked over upstairs. */
  dress(group: THREE.Object3D) {
    // Signs own their pictures, which go when a building is rebuilt.
    for (const made of Object.values(this.made)) for (const [m, own] of made) if (m.userData.ownTexture) { own.dispose(); made.delete(m); }
    const meshes: THREE.Mesh[] = [];
    group.traverse(o => { if ((o as THREE.Mesh).isMesh && !o.userData.cap) meshes.push(o as THREE.Mesh); });
    for (const mesh of meshes) {
      const how = (mesh.userData.cut ?? '') as Cut, one = mesh.material as THREE.Material, plain = !Array.isArray(mesh.material) && !(mesh as THREE.InstancedMesh).isInstancedMesh && !(mesh as THREE.SkinnedMesh).isSkinnedMesh;
      const closed = plain && !one.userData.cutaway && one.side === THREE.FrontSide && !one.transparent;
      mesh.material = Array.isArray(mesh.material) ? mesh.material.map(m => this.patch(m, how)) : this.patch(one, how);
      if (mesh.castShadow) mesh.customDepthMaterial ??= this.shade(how);
      if (!closed) continue;
      const cap = new THREE.Mesh(mesh.geometry, this.lining(how));
      cap.userData.cap = true; cap.raycast = () => {};
      // Some things change shape as they are built up or used; the lining keeps to whatever they are now.
      Object.defineProperty(cap, 'geometry', { get: () => mesh.geometry, set: () => {} });
      mesh.add(cap);
    }
  }

  private readonly linings: Partial<Record<Cut, THREE.Material>> = {};
  /**
   * A cut wall is hollow. Its far faces are drawn flat, which reads as a clean solid edge. All of them
   * share one even colour and sit a hair further back than anything drawn in the same place, so
   * boxes that touch never flicker against each other.
   */
  private lining(how: Cut) {
    if (this.linings[how]) return this.linings[how]!;
    const mat = new THREE.MeshLambertMaterial({ color: 0x9d968a, side: THREE.BackSide, polygonOffset: true, polygonOffsetFactor: 1.5, polygonOffsetUnits: 24, alphaToCoverage: true });
    mat.userData.cutaway = true;
    mat.customProgramCacheKey = () => 'cutaway-lining-' + how;
    mat.onBeforeCompile = shader => {
      this.slice(mat, shader, how, 'if (cutLine > 50.) discard;');
      shader.fragmentShader = shader.fragmentShader.replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n  normal = normalize((viewMatrix * vec4(.35, 1., .25, 0.)).xyz);');
    };
    mat.visible = this.open;
    return this.linings[how] = mat;
  }

  private readonly shades: Partial<Record<Cut, THREE.Material>> = {};
  /** What has been cleared from overhead stops casting shadows as it goes, so daylight sweeps in with the cut and never jumps. */
  private shade(how: Cut) {
    if (this.shades[how]) return this.shades[how]!;
    const mat = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking }), slack = how === 'whole' ? ' + 1.25' : '';
    mat.customProgramCacheKey = () => 'cutaway-shade-' + how;
    mat.onBeforeCompile = shader => {
      Object.assign(shader.uniforms, { uCutTop: this.top, uCutFrame: this.frame });
      shader.vertexShader = 'varying float vCutY; uniform mat4 uCutFrame;\n' + shader.vertexShader.replace('#include <project_vertex>', `#include <project_vertex>
  #ifdef USE_INSTANCING
    vCutY = (uCutFrame * modelMatrix * instanceMatrix * vec4(transformed, 1.)).y;
  #else
    vCutY = (uCutFrame * modelMatrix * vec4(transformed, 1.)).y;
  #endif`);
      shader.fragmentShader = 'varying float vCutY; uniform float uCutTop;\n' + shader.fragmentShader.replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>
      if (vCutY > uCutTop${slack} + ${OFF}) discard;`);
    };
    return this.shades[how] = mat;
  }

  private patch(base: THREE.Material, how: Cut): THREE.Material {
    if (base.userData.cutaway) return base;
    const known = this.made[how].get(base);
    if (known) return known;
    const mat = base.clone(), key = base.customProgramCacheKey();
    // Panes are switched between solid and clear as the player comes and goes: the copy follows.
    if (base.transparent) Object.defineProperty(mat, 'depthWrite', { get: () => base.depthWrite, set: () => {} });
    if (!mat.transparent) mat.alphaToCoverage = true;
    mat.userData = { ...base.userData, cutaway: true };
    mat.customProgramCacheKey = () => key + '-cutaway-' + how;
    mat.onBeforeCompile = (shader, renderer) => { base.onBeforeCompile(shader, renderer); this.slice(mat, shader, how); };
    this.made[how].set(base, mat);
    return mat;
  }

  /** Leave out whatever is above the cut. */
  private slice(mat: THREE.Material, shader: THREE.WebGLProgramParametersWithUniforms, how: Cut, extra = '') {
    Object.assign(shader.uniforms, { uCut: this.cut, uCutTop: this.top, uCutBase: this.base, uCutLow: this.low, uCutBox: this.box, uCutFrame: this.frame, uEye: sight.eye, uWho: sight.who, uSight: sight.radius });
    shader.vertexShader = 'varying vec3 vCutW;\n' + shader.vertexShader.replace('#include <project_vertex>', `#include <project_vertex>
  #ifdef USE_INSTANCING
    vCutW = (modelMatrix * instanceMatrix * vec4(transformed, 1.)).xyz;
  #else
    vCutW = (modelMatrix * vec4(transformed, 1.)).xyz;
  #endif`);
    // Walls already open a hole in front of the player; that part is only added where it is missing.
    const reach = REACH.toFixed(2), sees = /uniform[^;]*\buEye\b/.test(shader.fragmentShader);
    shader.fragmentShader = 'varying vec3 vCutW; uniform vec4 uCut, uCutBox; uniform float uCutTop, uCutBase, uCutLow; uniform mat4 uCutFrame;\n' + (sees ? '' : 'uniform vec3 uEye, uWho; uniform float uSight;\n')
      + shader.fragmentShader.replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>
      vec3 cutAt = (uCutFrame * vec4(vCutW, 1.)).xyz;
      float cutLine = ${how === 'low' ? 'min(uCutTop, uCutLow)' : how === 'whole' ? 'uCutTop + 1.25' : 'uCutTop'};
      ${how === 'whole' ? '' : `// How far each wall's face is behind this point: the wall itself, then what hangs on it.
      vec4 cutIn = vec4(cutAt.x - uCutBox.x, uCutBox.y - cutAt.x, cutAt.z - uCutBox.z, uCutBox.w - cutAt.z);
      vec4 cutBy = mix(max(uCut, vec4(uCutBase + ${STANDING})), uCut, step(cutIn, vec4(.05)));
      cutBy = mix(vec4(1000.), cutBy, step(cutIn, vec4(${reach})));
      cutLine = min(cutLine, min(min(cutBy.x, cutBy.y), min(cutBy.z, cutBy.w)));`}
      if (cutAt.y > cutLine + ${OFF}) discard;
      ${extra}
      ${sees ? '' : SIGHT_CUT.replace(/vSnowW/g, 'vCutW')}`);
    if (!sees) fadeOut(mat, shader);
  }

  /** Is the player in the building? */
  get occupied() { return this.within; }
  /** Whether anything this high above the floor can be seen. */
  shows(y: number) { return this.top.value > y; }

  /** `who` and `eye` are in the shop's own frame, with heights above its floor. */
  update(dt: number, who: { x: number; z: number }, eye: { x: number; y: number; z: number }, over: boolean, storey = 0) {
    // Up on the roof there is nothing overhead to clear, and only a parapet round the edge.
    const roof = storey > 1;
    this.base.value = THREE.MathUtils.damp(this.base.value, storey ? this.storeyHeight : 0, 9, dt);
    // Lamps fade up at dusk on the shared material; the copies here follow it.
    for (const made of Object.values(this.made)) for (const [from, to] of made) if (from.transparent) { to.opacity = from.opacity; to.visible = from.visible; }
    const b = this.bounds, m = this.within ? 0.3 : 0, inside = this.within = who.x > b.x0 - 0.1 - m && who.x < b.x1 + 0.1 + m && who.z > b.z0 - 0.1 - m && who.z < b.z1 + 0.35 + m;
    const near = Math.max(b.x0 - who.x, who.x - b.x1, b.z0 - who.z, who.z - b.z1);
    // From overhead the roof lifts in the doorway, and not for someone who only walks along the wall.
    // What has been opened stays open until the lens is well past the wall, so nothing goes up and down on the spot.
    const was = this.wanted, slack = (i: number) => was[i] ? SLACK : 0;
    // Behind the player the walls stay whole: the lens keeps inside the room instead.
    const want = roof || !over ? [false, false, false, false, false] : [inside && eye.x < b.x0 + REACH + slack(0), inside && eye.x > b.x1 - REACH - slack(1), inside && eye.z < b.z0 + REACH + slack(2), inside && eye.z > b.z1 - REACH - slack(3), inside || (over && near < 0.15 + slack(4))];
    for (let i = 0; i < 5; i++) { was[i] = want[i]; const a = THREE.MathUtils.damp(this.amount[i], want[i] ? 1 : 0, 7, dt); this.amount[i] = want[i] && a > 0.996 ? 1 : !want[i] && a < 0.004 ? 0 : a; }
    const open = this.amount.some(a => a > 0);
    this.open = open;
    for (const m of Object.values(this.linings)) m.visible = open;
    this.low.value = !over ? FULL : THREE.MathUtils.lerp(FULL / 8, this.storeyHeight + 1.15, Math.min(1, this.base.value / this.storeyHeight));
    const base = this.base.value, line = (k: number) => k < 0.004 ? FULL : base + THREE.MathUtils.lerp(this.ceiling, LOW, k), a = this.amount;
    this.cut.value.set(line(a[0]), line(a[1]), line(a[2]), line(a[3]));
    this.top.value = a[4] < 0.004 ? FULL : THREE.MathUtils.lerp(this.ceiling + 11, this.ceiling - 0.03 + base * 0.92, a[4]);
    return inside;
  }
}
