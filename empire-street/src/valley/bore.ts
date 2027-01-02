// Inside the mountain: the brick-lined tunnel of the valley railway, its ribs, lamps, cable and track. It is
// put up only for somebody on the train. From outside, each mouth is closed by the dark.

import * as THREE from 'three';
import { Builder, MAT, shade } from '../gfx/builder';
import { railY, type RailPlan } from './plan';
import * as K from './rail-kit';
import { G } from './garage-plan';

/** Half the width inside, where the vault springs from, and the metres from one lamp to the next. */
const R = 2.3, SPRING = 2.35, LAMPS = 6, SIDES = 18;
/** The pit under the airport car park, and the hollow cut through the ground while somebody rides: the middle of the track, the tunnel's face, the top, and whether it is open. */
export const hollow = { uBore: { value: new THREE.Vector4(0, 0, 0, 0) } };
export const HOLLOW_GLSL = `uniform vec4 uBore; bool hollowed(vec3 p) { if (p.x > ${G.x0 + 0.2} && p.x < ${G.x1 - 0.2} && p.z > ${(G.z0 + 0.2).toFixed(1)} && p.z < ${G.z1 - 0.9}) return true; return uBore.w > .5 && abs(p.x - uBore.x) < 2.55 && p.z < uBore.y - .2 && p.z > uBore.y - 130. && p.y < uBore.z; }\n`;

const warm = new THREE.Color(0xffb765);

/** Brick and stone by lamplight. The light is worked out once for every corner, so the lining costs next to nothing to draw. */
const sky = { value: 1 };
const lining = new THREE.MeshBasicMaterial({ vertexColors: true, fog: false });
lining.customProgramCacheKey = () => 'rail-lining';
lining.onBeforeCompile = shader => {
  shader.uniforms.uSky = sky;
  shader.vertexShader = 'attribute vec3 course; attribute float open; uniform float uSky; varying vec3 vCourse; varying float vAway;\n' + shader.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\n vCourse = course; vAway = -mvPosition.z; vColor += vec3(.81, .89, .95) * open * uSky;');
  shader.fragmentShader = `varying vec3 vCourse; varying float vAway;
    float bHash(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5453); }
    ` + shader.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
    {
      bool rib = vCourse.z > .5; vec2 size = rib ? vec2(.72, .42) : vec2(.44, .15), p = vCourse.xy / size;
      float row = floor(p.y); p.x += .5 * mod(row, 2.); vec2 cell = vec2(floor(p.x), row), f = fract(p), e = min(f, 1. - f) * size;
      float px = max(fwidth(vCourse.x), fwidth(vCourse.y)), near = 1. - smoothstep(.03, .13, px);
      float joint = 1. - smoothstep(.008, .016 + px, min(e.x, e.y)), tone = bHash(cell + 3.);
      vec3 c = rib ? vec3(.50, .45, .38) : mix(vec3(.36, .17, .11), vec3(.47, .26, .17), tone);
      c *= 1. + near * .22 * (tone - .5); c = mix(c, rib ? vec3(.25, .22, .19) : vec3(.40, .35, .30), joint * near * .7);
      // Soot overhead, damp near the ground.
      c *= 1. - .45 * smoothstep(3.6, 5.2, vCourse.y); c *= .72 + .28 * smoothstep(0., .9, vCourse.y);
      diffuseColor.rgb *= c; diffuseColor.rgb *= exp(-vAway * vAway * .00075);
    }`);
};
const flame = new THREE.MeshBasicMaterial({ color: 0xffdf9f, fog: false });
const halo = (() => {
  const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d')!, f = g.createRadialGradient(32, 32, 1, 32, 32, 32);
  f.addColorStop(0, 'rgba(255,214,140,.85)'); f.addColorStop(0.25, 'rgba(255,184,96,.3)'); f.addColorStop(1, 'rgba(255,160,70,0)'); g.fillStyle = f; g.fillRect(0, 0, 64, 64);
  return new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
})();

/** One end of the tunnel, `long` metres from its face into the hill. */
export class Bore {
  readonly group = new THREE.Group();
  private mouth: THREE.Mesh<THREE.ShapeGeometry, THREE.MeshBasicMaterial>; private shut: THREE.Mesh; private y: number; private inner = new THREE.Group();
  constructor(private r: RailPlan, private face: number, long: number) {
    const y = this.y = railY(r, r.portal), from = face - 0.4, to = face - long, lamps: [number, number][] = [];
    for (let z = face - 4, i = 0; z > to; z -= LAMPS, i++) lamps.push([z, i % 2 ? 1 : -1]);
    // The lining: up one wall, round the vault and down the other, with a stone rib half way between the lamps.
    const pos: number[] = [], col: number[] = [], course: number[] = [], open: number[] = [], idx: number[] = [], arc = Math.PI * R + 2 * SPRING + 0.6, zs: [number, boolean][] = [];
    for (let z = from; z > to; z -= 0.5) zs.push([z, false]);
    for (const [z] of lamps) { const m = z - LAMPS / 2; if (m - 0.3 > to) zs.push([m + 0.31, false], [m + 0.3, true], [m, true], [m - 0.3, true], [m - 0.31, false]); }
    const rows = zs.filter(([z, rib]) => rib || !lamps.some(([l]) => Math.abs(z - l + LAMPS / 2) < 0.305)).sort((a, b) => b[0] - a[0]), light = new THREE.Color();
    for (const [z, rib] of rows) {
      const radius = rib ? R - 0.13 : R;
      for (let i = 0; i <= SIDES; i++) {
        // Three steps up each wall, the rest round the vault.
        const u = i <= 3 ? i / 3 * (SPRING + 0.3) : i >= SIDES - 3 ? arc - (SIDES - i) / 3 * (SPRING + 0.3) : SPRING + 0.3 + (i - 3) / (SIDES - 6) * Math.PI * R, a = (u - SPRING - 0.3) / R;
        const wall = a <= 0 ? -1 : a >= Math.PI ? 1 : 0, x = wall ? wall * radius : -Math.cos(a) * radius, h = wall < 0 ? u - 0.3 : wall > 0 ? arc - u - 0.3 : SPRING + Math.sin(a) * radius;
        const nx = wall ? -wall : Math.cos(a), ny = wall ? 0 : -Math.sin(a); let k = 0;
        for (const [l, side] of lamps) { const dz = l - z; if (Math.abs(dz) > 9) continue; const dx = side * (R - 0.42) - x, dy = 2.55 - h, d = dx * dx + dy * dy + dz * dz, facing = (dx * nx + dy * ny) / Math.sqrt(d); k += (0.18 + 0.82 * Math.max(0, facing)) * 3.1 / (1 + 0.85 * d); }
        open.push(0.75 * Math.exp(-(face - z) / 2.6)); light.setRGB(0.13 + warm.r * k, 0.11 + warm.g * k, 0.115 + warm.b * k);
        pos.push(x, h, z); col.push(light.r, light.g, light.b); course.push(rib ? u : z, rib ? z : h > SPRING ? u > arc / 2 ? arc - u - 0.3 : u - 0.3 : h, rib ? 1 : 0);
      }
    }
    const n = SIDES + 1; for (let j = 0; j + 1 < rows.length; j++) for (let i = 0; i < SIDES; i++) { const a = j * n + i; idx.push(a, a + n, a + 1, a + 1, a + n, a + n + 1); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setAttribute('course', new THREE.Float32BufferAttribute(course, 3)); g.setAttribute('open', new THREE.Float32BufferAttribute(open, 1)); g.setIndex(idx);
    const walls = new THREE.Mesh(g, lining); this.inner.add(walls);
    // Lamps on brackets, a cable from one to the next, the track, and the dark at the far end.
    const b = new Builder(), lit = new Builder();
    for (const [z, s] of lamps) {
      b.box(0.5, 0.05, 0.05, 0x2b2f31, s * (R - 0.25), 2.805, z); b.box(0.1, 0.36, 0.16, 0x2b2f31, s * (R - 0.06), 2.52, z, { r: 0.02 }); b.box(0.2, 0.05, 0.2, 0x2b2f31, s * (R - 0.36), 2.76, z, { r: 0.02 }); b.box(0.16, 0.04, 0.16, 0x2b2f31, s * (R - 0.36), 2.42, z, { r: 0.01 });
      for (const [u, v] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) b.box(0.014, 0.32, 0.014, 0x2b2f31, s * (R - 0.36) + u * 0.075, 2.45, z + v * 0.075);
      lit.box(0.1, 0.24, 0.1, 0xffffff, s * (R - 0.36), 2.48, z, { r: 0.04 });
      const glow = new THREE.Sprite(halo); glow.position.set(s * (R - 0.45), 2.6, z); glow.scale.setScalar(0.85); this.inner.add(glow);
    }
    for (const s of [-1, 1]) for (let z = from; z - 3 > to; z -= 3) { if (s > 0) { b.box(0.022, 0.022, 3, 0x3a3029, s * (R - 0.14), 1.9, z - 1.5); b.box(0.15, 0.05, 0.05, 0x5a4a3c, s * (R - 0.075), 1.885, z - 1.5); } b.box(0.7, 0.34, 2.97, shade(0x6f665c, 0.08 * Math.sin(z)), s * (R - 0.35), -0.36, z - 1.5, { r: 0.03 }); }
    b.box(2 * R, 0.1, face - to, 0x4b453e, 0, -0.16, (face + to) / 2); b.box(2 * R, 6, 0.1, 0x020202, 0, -0.5, to + 0.1);
    this.inner.add(b.mesh(MAT.solid, false)); this.inner.add(new THREE.Mesh(lit.geometry(), flame));
    const rails = new Builder(); K.track(rails, r, to, r.portal - 5); const bed = rails.mesh(MAT.solid, false); bed.position.set(-r.x, -y, 0); this.inner.add(bed);
    // Daylight at the way out: from deep inside it is too bright to see what lies beyond.
    const arch = new THREE.Shape(); arch.moveTo(-2, -0.3); arch.lineTo(-2, SPRING); arch.absarc(0, SPRING, 2, Math.PI, 0, true); arch.lineTo(2, -0.3);
    this.mouth = new THREE.Mesh(new THREE.ShapeGeometry(arch, 16), new THREE.MeshBasicMaterial({ color: 0xf7f0df, transparent: true, depthWrite: false, fog: false, side: THREE.BackSide })); this.mouth.position.z = face - 0.5; this.inner.add(this.mouth);
    const dark = new Builder(); K.gloom(dark); this.shut = dark.mesh(MAT.solid, false); this.shut.position.z = face;
    this.group.position.set(r.x, y, 0); this.group.add(this.inner, this.shut); this.inner.visible = false;
  }
  /** Open it up for a passenger at `z`, or close it. */
  open(on: boolean, z: number, dark: number) {
    this.inner.visible = on; this.shut.visible = !on; if (!on) return;
    hollow.uBore.value.set(this.r.x, this.face, this.y + 4.75, 1);
    sky.value = 1 - 0.88 * dark;
    const k = THREE.MathUtils.smoothstep(this.face - z, 7, 22) * (1 - 0.72 * dark); this.mouth.material.opacity = 0.94 * k; this.mouth.visible = k > 0.01;
  }
  get lined() { return this.inner.visible; }
  /** How near the closest lamp is to somebody at `z`, from 0 to 1. */
  lamplight(z: number) { const d = Math.abs(((this.face - 4 - z) % LAMPS + LAMPS * 1.5) % LAMPS - LAMPS / 2); return 1 - d / (LAMPS / 2); }
  /** As high as the eye may go, and how far to either side. */
  get room() { return { x: this.r.x, wide: R - 0.55, top: this.y + 3.85 }; }
}
