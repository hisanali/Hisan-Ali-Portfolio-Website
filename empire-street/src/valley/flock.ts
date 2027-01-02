// Thousands of houses, trees and lamps from a few dozen shapes. Each shape is drawn once for all of
// its copies in view: in full detail nearby, as a simpler shape farther off. One melts into the other
// over a few metres, and so does the last of it into the distance, so nothing ever pops up.

import * as THREE from 'three';
import { LOOKS, surround } from '../gfx/finish';
import { lightStreetSurfaces, nightLens } from '../gfx/night';
import { waterClock } from '../gfx/open-water';
import { LEAF_GLSL, LEAF_LIT, LEAF_TILT, leafTile } from './foliage';
import { AJAR_CUT, AJAR_IS, AJAR_PARS, AJAR_VERT, ajar } from './ajar';
import { AIR_PARS, AIR_UNIFORMS, CLOUD_SHADE, GUST, snowOn } from './air';

/** Whatever stands between the lens and the player is thinned out, so the player is never lost. */
export const sight = { eye: { value: new THREE.Vector3() }, who: { value: new THREE.Vector3() }, radius: { value: 0 }, /** Leaves open wider than walls do: a crown between the lens and the player hides the whole of them. */ leaves: { value: 0 } };

/**
 * How much of a dot is there, given how far it is from an edge that fades. Every dot is made of four parts, and the
 * graphics side leaves out as many of them as it should (`alphaToCoverage`), so a fade is smooth and never a pattern of dots.
 */
export function fadeOut(mat: THREE.Material, shader: { fragmentShader: string }, left = 'sightLeft') {
  if (!mat.transparent) mat.alphaToCoverage = true;
  shader.fragmentShader = shader.fragmentShader.replace('#include <opaque_fragment>', `#include <opaque_fragment>
      gl_FragColor.a ${mat.transparent || mat.alphaTest > 0 ? '*=' : '='} ${left};`);
}

/** Opens a soft round gap in whatever stands between the lens and the player. It leaves how much remains in `sightLeft`. */
export const SIGHT_CUT = `
      float sightLeft = 1.;
      if (uSight > 0.) {
        vec3 ray = uWho - uEye; float reach = length(ray); ray /= reach;
        vec3 rel = vSnowW - uEye; float along = dot(rel, ray);
        if (along > 0. && along < reach - .9 && vSnowW.y > uWho.y - .5) {
          float off = length(rel - ray * along) / (uSight * (.35 + .65 * along / reach));
          sightLeft = smoothstep(.72, 1.22, off);
          if (sightLeft < .02) discard;
        }
      }`;

/** Washing on a line: a normal longer than six marks cloth, and how much longer says how loosely that corner hangs. */
const FLUTTER = (at: string) => `
        float hang = length(normal) - 6.;
        if (hang > .01) {
          float gust = gustAt(${at}, uBreeze), push = uGust * (.35 + gust), beat = uBreeze * (2.2 + 2.6 * uGust) + (${at}).x * .7 + position.x * 1.9;
          transformed.z += hang * (push * (.42 + .24 * sin(beat)) + .03 * sin(beat * .6)); transformed.y += hang * push * (.16 + .10 * sin(beat + 1.1)); transformed.x += hang * push * .06 * sin(beat * 1.3 + position.y * 4.);
        }`;

/** How far each thing is from the player, for the melting: `aBand` is where a shape begins, and where it ends (from, to). */
const BAND_PARS = 'attribute vec4 aBand; varying float vIn, vOut;\n';
const BAND = (at: string) => `
        float away = distance(${at}, uWho.xz);
        vIn = aBand.x > 0. ? smoothstep(aBand.x, aBand.y, away) : 1.;
        vOut = aBand.z > 0. ? smoothstep(aBand.z, aBand.w, away) : 0.;`;
const MELT = `
      float melt = vIn * (1. - vOut);
      if (melt < 1.) {
        // Evens out the steps between one part of a dot and the next.
        melt += (fract(52.9829189 * fract(dot(floor(gl_FragCoord.xy), vec2(.06711056, .00583715)))) - .5) * .12 * min(1., 8. * melt * (1. - melt));
        if (melt < .02) discard;
      }`;
/** The plain shape waits just behind the rich one, so the two never flicker while both are there. */
const BEHIND = `
      if (aBand.x > 0.) { vec4 back = projectionMatrix * (mvPosition + vec4(0., 0., -.3, 0.)); gl_Position.z = back.z / back.w * gl_Position.w; }`;

function flockMaterial(sway: number) {
  const mat = new THREE.MeshLambertMaterial({ vertexColors: true, alphaToCoverage: true });
  mat.customProgramCacheKey = () => 'valley-flock-' + (sway > 0);
  mat.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, { uEye: sight.eye, uWho: sight.who, uSight: sway > 0 ? sight.leaves : sight.radius, uBreeze: waterClock.seconds, uGust: waterClock.wind, ...AIR_UNIFORMS, ...(sway > 0 ? {} : ajar) });
    const vary = 'varying vec3 vSnowW; varying vec3 vSnowN;\n' + (sway > 0 ? 'varying vec4 vLeaf;\n' : 'varying vec4 vSkin;\n');
    shader.vertexShader = vary + (sway > 0 ? '' : AJAR_VERT) + BAND_PARS + 'uniform float uBreeze, uGust; uniform vec3 uWho;\n' + GUST + shader.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
      #ifdef USE_INSTANCING
        ${sway > 0 ? `{
          vec3 root = instanceMatrix[3].xyz;
          float reach = max(0., position.y - .5), phase = uBreeze * 1.15 + root.x * .19 + root.z * .13;
          float lean = (sin(phase) * .6 + sin(phase * 2.3 + position.x) * .25 + .35) * (.008 + .034 * uGust * (.35 + gustAt(root.xz, uBreeze))) * reach;
          transformed.x += lean; transformed.z += lean * .6;
        }` : FLUTTER('(modelMatrix * instanceMatrix[3]).xz')}
        vSnowW = (modelMatrix * instanceMatrix * vec4(transformed, 1.)).xyz;${BAND('(modelMatrix * instanceMatrix[3]).xz')}
      #else${sway > 0 ? '' : FLUTTER('(modelMatrix * vec4(position, 1.)).xz')}
        vSnowW = (modelMatrix * vec4(transformed, 1.)).xyz;${BAND('vSnowW.xz')}
      #endif
      vSnowN = normalize(objectNormal);${sway > 0 ? ' vLeaf' : ' vSkin'} = vec4(position, length(normal));${sway > 0 ? '' : AJAR_IS}`).replace('#include <project_vertex>', '#include <project_vertex>' + BEHIND);
    shader.fragmentShader = vary + (sway > 0 ? '' : AJAR_PARS) + AIR_PARS + `uniform vec3 uEye, uWho; uniform float uSight; varying float vIn, vOut;
      ` + shader.fragmentShader.replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>
${sway > 0 ? '' : AJAR_CUT('vSnowW')}${MELT}${SIGHT_CUT}`);
    fadeOut(mat, shader, sway > 0 ? 'sightLeft * melt * leafLeft' : 'sightLeft * melt');
    shader.fragmentShader = shader.fragmentShader.replace('void main() {', `
      float kHash(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5453); }
      float kNoise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f);
        return mix(mix(kHash(i), kHash(i+vec2(1,0)), f.x), mix(kHash(i+vec2(0,1)), kHash(i+vec2(1,1)), f.x), f.y); }
      void main() {`).replace('#include <color_fragment>', `#include <color_fragment>${sway > 0 ? LEAF_GLSL : SKINS}${CLOUD_SHADE}${snowOn(sway > 0 ? '.8' : '1.', 'kNoise')}`);
    lightStreetSurfaces(shader);
    if (sway > 0) {
      surround(shader); shader.uniforms.uLeaves = { value: leafTile() };
      shader.fragmentShader = shader.fragmentShader.replace('#include <common>', `#include <common>\nuniform sampler2D uLeaves; uniform vec4 uLookSun; uniform vec3 uLookGlow; float leafLeft = 1., leafy = 0.; vec3 leafTilt = vec3(0.);`)
        .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>' + LEAF_TILT).replace('#include <opaque_fragment>', LEAF_LIT + '\n#include <opaque_fragment>');
      return;
    }
    // Lamplight reaches a wall from the pavement in front of it, not from the line it stands on.
    shader.fragmentShader = shader.fragmentShader.replace('float spill = texture2D(uSpill, (vSnowW.xz - uBounds.xy) * uBounds.zw).r;', `vec2 front = inverseTransformDirection(normal, viewMatrix).xz, side = vec2(-front.y, front.x); float spill = 0.;
        for (int i = 0; i < 5; i++) spill += .2 * texture2D(uSpill, (vSnowW.xz + front * 1.1 + side * (float(i) - 2.) * .55 - uBounds.xy) * uBounds.zw).r;`);
    surround(shader);
    shader.fragmentShader = shader.fragmentShader.replace('#include <common>', `#include <common>\n${LOOKS}\nfloat wallRise = 0., wallGlass = 0., coated = 0.;`)
      .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>' + RELIEF).replace('#include <opaque_fragment>', PANES + '\n#include <opaque_fragment>');
  };
  return mat;
}
/** A pane in a wall shows the street and the sky, and only a little of the dark room behind it. */
const PANES = `
      if (coated > .5) outgoingLight += bodyLook(vSnowW, inverseTransformDirection(normal, viewMatrix), normalize(cameraPosition - vSnowW), coated < 1.5 ? vec3(.10) : coated < 2.5 ? vec3(.77) : vec3(.16), .55 + .45 * smoothstep(-.9, .3, inverseTransformDirection(normal, viewMatrix).y));
      if (wallGlass > .5) {
        vec3 see = normalize(vSnowW - cameraPosition), n = inverseTransformDirection(normal, viewMatrix); vec4 roll = texture2D(uNap, vSnowW.xy * .23 + vSnowW.zx * .19);
        n = normalize(n + (roll.r - .5) * vec3(.08, .05, -.08)); vec3 r = reflect(see, n), look = skyLook(r, .04); float nv = max(0., -dot(n, see));
        vec4 seen = lastLook(vSnowW + n * .06, r, 14.); look = mix(look, seen.rgb, seen.a);
        outgoingLight = outgoingLight * .42 + look * min(1., .20 + pow(1. - nv, 4.)) + uLookGlow * uLookSun.w * pow(max(0., dot(r, uLookSun.xyz)), 700.) * 2.;
      }`;
const RELIEF = `
      if (wallRise != 0.) {
        vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition), a = cross(sy, normal), b = cross(normal, sx); float det = dot(sx, a);
        normal = normalize(abs(det) * normal - sign(det) * (dFdx(wallRise) * a + dFdy(wallRise) * b));
      }`;
const SKINS = `
      {
        // Bricks, boards, tiles and limewash follow the wall they are on; see texture() in details.ts.
        int skin = int(vSkin.w + .5);
        if (skin == 6 && vSkin.w < 6.01) wallGlass = 1.;
        // The parts of a parked car: paint, bright trim, windows and lamps, on panels that all swell a little.
        if (vSkin.w > 1.1 && vSkin.w < 1.499) {
          coated = floor((vSkin.w - 1.1) * 10. + .001) + 1.; vec3 c = diffuseColor.rgb, q = vSkin.xyz - vec3(0., .8, 0.);
          if (coated < 1.5) { diffuseColor.rgb = mix(vec3(dot(c, vec3(.3, .6, .1))), c, 1.12) * .92; wallRise = -.045 * dot(q, q); }
          else if (coated < 2.5) diffuseColor.rgb = mix(c, vec3(.80, .81, .82), .75) * .28;
          else if (coated < 3.5) { diffuseColor.rgb = c * .22; wallRise = -.08 * dot(q, q); }
          else diffuseColor.rgb = mix(vec3(.62, .65, .67), c, .35);
        }
        if (skin > 1 && skin < 6) {
          vec3 n = abs(normalize(vSnowN));
          vec2 q = vec2(n.x > n.z ? vSkin.z : vSkin.x, vSkin.y);
          float px = max(fwidth(q.x), fwidth(q.y)), fine = 1. - smoothstep(.02, .11, px), mid = 1. - smoothstep(.15, .8, px);
          float cloud = kNoise(q * .8 + vSkin.xz * .1) - .5, grain = kNoise(q * 11.) - .5;
          vec3 c = diffuseColor.rgb;
          if (skin == 2) {
            vec2 r = q / vec2(.34, .125); r.x += .5 * mod(floor(r.y), 2.);
            vec2 id = floor(r), f = abs(fract(r) - .5);
            float joint = smoothstep(.40, .47, max(f.x + .05, f.y)) ;
            c *= 1. + (kHash(id) - .5) * .34 * fine + .16 * cloud * mid;
            c = mix(c, c * 1.28 + .03, joint * fine * .75); wallRise = -.007 * joint * fine + .003 * grain * fine;
            float soot = smoothstep(.56, .82, kNoise(vec2(q.x * 1.9, q.y * .28) + 3.)); c *= 1. - .20 * soot * mid;
          } else if (skin == 3) {
            float r = (n.y > .7 ? vSkin.z : q.x) / .17, id = floor(r);
            wallRise = -.006 * smoothstep(.42, .49, abs(fract(r) - .5)) * fine;
            c *= (1. + (kHash(vec2(id, 3.)) - .5) * .16 * fine) * (1. - .26 * smoothstep(.42, .49, abs(fract(r) - .5)) * fine) * (1. + .1 * grain * fine);
          } else if (skin == 4) {
            vec2 r = vec2(q.x / .3, vSkin.y * (n.y > .3 ? 1.25 / max(.35, sqrt(1. - n.y * n.y)) : 1.) / .24); r.x += .5 * mod(floor(r.y), 2.);
            vec2 id = floor(r), f = fract(r);
            float lip = smoothstep(.0, .3, f.y + .22 * cos((f.x - .5) * 3.1416) - .2); wallRise = .012 * lip * fine;
            c = mix(c, c * vec3(.72, .80, .56), .45 * smoothstep(.62, .8, kNoise(vSkin.xz * .7 + 5.) + .1 * grain) * mid);
            c *= (1. + (kHash(id) - .5) * .26 * fine) * mix(1., .72 + .34 * lip, fine) * (1. + .2 * cloud * mid);
          } else {
            c *= 1. + .15 * cloud * mid + .07 * grain * fine;
            float damp = smoothstep(1.5, .3, vSkin.y + 1.1 * (kNoise(vec2(q.x * 1.7, 2.)) - .5));
            c *= 1. - .17 * damp * mid;
            // Rain has run down it for years, and here and there the last coat has worn through to the one before.
            float run = smoothstep(.55, .86, kNoise(vec2(q.x * 4.6, q.y * .3) + 7.)) * smoothstep(.3, .6, kNoise(q * .6 + 2.)), worn = smoothstep(.70, .735, kNoise(q * .62 + 19.) + .09 * grain);
            c = mix(c * (1. - .15 * run * mid), c * vec3(.90, .87, .82) + .035, worn * .55 * mid);
            wallRise = (.004 * (kNoise(q * 6.) - .5) - .0035 * worn) * fine;
          }
          diffuseColor.rgb = c;
        }
      }`;
/** One and the same `aBand` for everything a mesh draws. Without it a shape is simply there. */
export function bandOf(geo: THREE.BufferGeometry) {
  const a = new THREE.InstancedBufferAttribute(new Float32Array(4), 4, false, 1 << 20);
  geo.setAttribute('aBand', a);
  return (from: number, begun: number, fading: number, gone: number) => {
    if (a.getX(0) === Math.fround(from) && a.getY(0) === Math.fround(begun) && a.getZ(0) === Math.fround(fading) && a.getW(0) === Math.fround(gone)) return;
    a.setXYZW(0, from, begun, fading, gone); a.needsUpdate = true;
  };
}
export const wallMaterial = flockMaterial(0), leafMaterial = flockMaterial(1);

/** No two rooms are lit alike: some burn low, some are cooler, and none is even from corner to corner. */
nightLens.onBeforeCompile = (shader) => {
  Object.assign(shader.uniforms, ajar);
  shader.vertexShader = 'varying vec3 vRoomAt;\n' + AJAR_VERT + shader.vertexShader.replace('#include <project_vertex>', `#include <project_vertex>
    { vec4 at = vec4(transformed, 1.);
    #ifdef USE_INSTANCING
      at = instanceMatrix * at;
    #endif
    vRoomAt = (modelMatrix * at).xyz; }${AJAR_IS}`);
  shader.fragmentShader = AJAR_PARS + `varying vec3 vRoomAt;
    float roomHash(vec3 p) { return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
    float roomNoise(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); vec2 e = vec2(0., 1.);
      return mix(mix(mix(roomHash(i), roomHash(i + e.yxx), f.x), mix(roomHash(i + e.xyx), roomHash(i + e.yyx), f.x), f.y), mix(mix(roomHash(i + e.xxy), roomHash(i + e.yxy), f.x), mix(roomHash(i + e.xyy), roomHash(i + e.yyy), f.x), f.y), f.z); }
    ` + shader.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
    ${AJAR_CUT('vRoomAt')}
    { float whose = roomNoise(vRoomAt * vec3(.42, .3, .42)), within = roomNoise(vRoomAt * 1.7 + 9.);
      diffuseColor.rgb *= mix(.5, 1.12, smoothstep(.22, .72, whose)) * (.72 + .5 * within); diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(.86, 1.02, 1.32), smoothstep(.62, .8, roomNoise(vRoomAt * .31 + 40.))); }`);
};

export interface Kind {
  near: THREE.BufferGeometry; far?: THREE.BufferGeometry; lit?: THREE.BufferGeometry;
  nearRange: number; farRange: number; radius: number; leaf?: boolean; shadow?: boolean;
}
interface Item { x: number; y: number; z: number; m: THREE.Matrix4; tint?: THREE.Color }
interface Group extends Kind { items: Item[]; nearMesh?: THREE.InstancedMesh; farMesh?: THREE.InstancedMesh; litMesh?: THREE.InstancedMesh; nearBand?: ReturnType<typeof bandOf>; farBand?: ReturnType<typeof bandOf> }
/** Metres over which one shape melts into the next. */
const melt = (range: number) => Math.max(5, range * 0.13);
/** Small shapes cost little and show from far off; the richest hand over to their plain ones sooner. */
const eager = (k: Kind) => {
  const size = (k.near.index ?? k.near.getAttribute('position')).count / 3;
  return k.far ? size < 1000 ? 1.6 : size < 9000 ? 1.45 : 1.2 : size < 400 ? 2.1 : size < 1000 ? 1.8 : 1.45;
};

const up = new THREE.Vector3(0, 1, 0), dim = new THREE.Matrix4(), size = new THREE.Vector3();

export class Flock {
  readonly group = new THREE.Group();
  readonly kinds = new Map<string, Group>();
  private at = new THREE.Vector4(NaN, 0, 0, 0);
  /** How much of the near range to use; lower on phones. */
  detail = 1;

  kind(name: string, k: Kind) { this.kinds.set(name, { ...k, nearRange: k.nearRange * eager(k), farRange: k.farRange * 1.3, items: [] }); }
  has(name: string) { return this.kinds.has(name); }
  add(name: string, x: number, y: number, z: number, ry = 0, scale = 1, tint?: number, tall = scale) {
    const m = new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromAxisAngle(up, ry), new THREE.Vector3(scale, tall, scale));
    this.kinds.get(name)!.items.push({ x, y, z, m, tint: tint === undefined ? undefined : new THREE.Color(tint) });
  }
  /** The same, sheared to follow a slope: `px` and `pz` are its rise along the piece and across it. Uprights stay upright. */
  lay(name: string, x: number, y: number, z: number, ry: number, long = 1, tall = 1, px = 0, pz = 0, tint?: number) {
    const c = Math.cos(ry), s = Math.sin(ry);
    const m = new THREE.Matrix4().set(c * long, 0, s, x, px * long, tall, pz, y, -s * long, 0, c, z, 0, 0, 0, 1);
    this.kinds.get(name)!.items.push({ x, y, z, m, tint: tint === undefined ? undefined : new THREE.Color(tint) });
  }
  /** Where the last of these was put. */
  placed(name: string) { const l = this.kinds.get(name)!.items; return l[l.length - 1].m; }
  /** Take away the one that stands here. */
  remove(name: string, x: number, z: number) {
    const g = this.kinds.get(name), i = g ? g.items.findIndex(o => Math.hypot(o.x - x, o.z - z) < 0.05) : -1; if (i < 0) return;
    g!.items.splice(i, 1); this.at.x = NaN;
  }
  /** Look again at what there is to draw. */
  refresh() { this.at.x = NaN; }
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
      g.nearBand = bandOf(g.near);
      if (g.far) { g.farMesh = make(g.far = g.far.clone(), mat, false); g.farBand = bandOf(g.far); }
      if (g.lit) { g.litMesh = make(g.lit, nightLens, false); g.litMesh.renderOrder = 2; g.litMesh.instanceColor = null; }
    }
  }

  /** From high ground the far shapes show from further away. */
  reach = 1;
  /** How far they do show: it follows `reach` a few steps at a time, so that no belt of trees comes or goes at once. */
  private wide = 1;

  /** Choose what is drawn, and how finely, for this view. Cheap enough to repeat as the camera turns. */
  update(camera: THREE.PerspectiveCamera, focusX: number, focusZ: number, force = false) {
    const e = camera.matrixWorld.elements, fx = -e[8], fz = -e[10], flat = Math.hypot(fx, fz) || 1;
    const ux = fx / flat, uz = fz / flat, yaw = Math.atan2(ux, uz), x = camera.position.x, z = camera.position.z;
    const moved = Math.hypot(x - this.at.x, z - this.at.y);
    if (!force && this.wide === this.reach && moved < 2.5 && Math.abs(Math.atan2(Math.sin(yaw - this.at.z), Math.cos(yaw - this.at.z))) < 0.09 && this.at.w === camera.fov) return;
    this.wide = force || moved > 60 ? this.reach : this.wide + Math.max(-0.012, Math.min(0.012, this.reach - this.wide));
    this.at.set(x, z, yaw, camera.fov);
    // Looking steeply down, the frame reaches round the player rather than away from the lens.
    const steep = Math.min(1, Math.max(0, -e[9] === 0 ? 0 : (Math.abs(e[9]) - 0.35) * 3));
    const spread = Math.tan(camera.fov * Math.PI / 360) * Math.max(1, camera.aspect) + 0.36 + steep * 0.5;
    for (const g of this.kinds.values()) {
      if (!g.nearMesh) continue;
      const near = g.nearRange * this.detail, far = g.far ? g.farRange * this.wide : 0, r = g.radius + 5, last = Math.max(near, far), over = melt(near), end = melt(last);
      if (far > near) { // First the plain shape comes in behind, then the rich one goes: something whole is always there.
        g.nearBand!(0, 0, near - over / 2, near); g.farBand!(near - over, near - over / 2, last - end, last); } else g.nearBand!(0, 0, near - end, near);
      // How near something must be to throw its shadow where the shadows are drawn: the larger, the further off.
      const cast = g.shadow === false ? 12 : 20 + g.radius * 2;
      let n = 0, f = 0, l = 0;
      for (const item of g.items) {
        const dx = item.x - x, dz = item.z - z, d = Math.hypot(item.x - focusX, item.z - focusZ);
        // A little more than the shader shows, as this is only done again after a few steps.
        if (d > last + 3) continue;
        const along = dx * ux + dz * uz, across = Math.abs(dz * ux - dx * uz);
        const seen = along > -r && across < Math.max(0, along) * spread + r;
        // Things just outside the frame still throw shadows into it.
        if (!seen && d > cast) continue;
        if (d < near + 3) { g.nearMesh.setMatrixAt(n, item.m); if (item.tint) g.nearMesh.setColorAt(n, item.tint); n++; }
        if (g.farMesh && d > near - over - 3) { g.farMesh.setMatrixAt(f, item.m); if (item.tint) g.farMesh.setColorAt(f, item.tint); f++; }
        if (g.litMesh && seen && d < last) {
          // Its light grows with it.
          const s = Math.min(1, (last - d) / end);
          g.litMesh.setMatrixAt(l++, s < 1 ? dim.copy(item.m).scale(size.setScalar(s)) : item.m);
        }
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
