// The engine's smoke and steam. Every billow belongs to a moment: it leaves the chimney hot, tight and
// grey with the beat of the wheels, tears, swells, whitens and leans away on the wind, and thins out to
// nothing. Where each one is follows from the clock alone, so everybody in a room sees the same plume.

import * as THREE from 'three';
import { air, gustAt } from './air';

/** What a billow is asked to look like, and where: filled in by whoever owns the engine. */
export interface Billow { x: number; y: number; z: number; /** Half its width, in metres. */ r: number; /** 0 at birth, 1 when it is gone. */ age: number; seed: number; /** How thick it is, and how sooty. */ thick: number; soot: number }

/** Soft clouded noise that repeats at its edges: large shapes in red, torn edges in green. */
function clouds() {
  const N = 128, data = new Uint8Array(N * N * 4), grid = (n: number, seed: number) => { let s = seed; return Float32Array.from({ length: n * n }, () => (s = (s * 16807) % 2147483647) / 2147483647); };
  const layers = [4, 8, 16, 32, 64].map((n, i) => ({ n, v: grid(n, 7919 * (i + 3)) }));
  const at = ({ n, v }: { n: number; v: Float32Array }, x: number, y: number) => {
    const u = x * n / N, w = y * n / N, i = Math.floor(u), j = Math.floor(w), a = u - i, b = w - j, f = a * a * (3 - 2 * a), g = b * b * (3 - 2 * b), q = (p: number, r: number) => v[(r % n) * n + p % n];
    return (q(i, j) * (1 - f) + q(i + 1, j) * f) * (1 - g) + (q(i, j + 1) * (1 - f) + q(i + 1, j + 1) * f) * g;
  };
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const [a, b, c, d, e] = layers.map(l => at(l, x, y)), k = (y * N + x) * 4;
    data[k] = 255 * (a * 0.5 + b * 0.3 + c * 0.2); data[k + 1] = 255 * (b * 0.3 + c * 0.35 + d * 0.22 + e * 0.13); data[k + 3] = 255;
  }
  const t = new THREE.DataTexture(data, N, N); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.needsUpdate = true; return t;
}

export class Steam {
  readonly mesh: THREE.InstancedMesh;
  private at: Float32Array; private look: Float32Array; private spot: THREE.InstancedBufferAttribute; private nature: THREE.InstancedBufferAttribute;
  private list: (Billow & { far: number })[] = []; private used = 0;
  private sun = { value: new THREE.Vector3(0, 1, 0) }; private lit = { value: new THREE.Color() }; private shade = { value: new THREE.Color() };
  constructor(private readonly most: number) {
    const geo = new THREE.PlaneGeometry(2, 2);
    this.spot = new THREE.InstancedBufferAttribute(this.at = new Float32Array(most * 4), 4).setUsage(THREE.DynamicDrawUsage); this.nature = new THREE.InstancedBufferAttribute(this.look = new Float32Array(most * 4), 4).setUsage(THREE.DynamicDrawUsage);
    geo.setAttribute('aSpot', this.spot); geo.setAttribute('aNature', this.nature);
    const mat = new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, fog: true });
    mat.customProgramCacheKey = () => 'engine-steam';
    mat.onBeforeCompile = shader => {
      Object.assign(shader.uniforms, { uCloud: { value: clouds() }, uSunWay: this.sun, uSunlit: this.lit, uShaded: this.shade });
      shader.vertexShader = 'attribute vec4 aSpot, aNature; varying vec2 vAt; varying vec4 vNature; varying vec3 vSide, vUp, vOut; varying float vClose;\n' + shader.vertexShader.replace('#include <project_vertex>', `
        vAt = position.xy; vNature = aNature;
        vSide = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]); vUp = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]); vOut = vec3(viewMatrix[0][2], viewMatrix[1][2], viewMatrix[2][2]);
        vec4 mvPosition = viewMatrix * vec4(aSpot.xyz, 1.); vClose = smoothstep(1.2, 4.5, -mvPosition.z);
        mvPosition.xy += position.xy * aSpot.w; gl_Position = projectionMatrix * mvPosition;`);
      shader.fragmentShader = 'uniform sampler2D uCloud; uniform vec3 uSunWay, uSunlit, uShaded; varying vec2 vAt; varying vec4 vNature; varying vec3 vSide, vUp, vOut; varying float vClose;\n' + shader.fragmentShader.replace('#include <color_fragment>', `
        {
          // (age, seed, thickness, soot)
          float age = vNature.x, turn = vNature.y * 6.283 + (fract(vNature.y * 7.) - .5) * age * 2.4, c = cos(turn), s = sin(turn), far = length(vAt);
          if (far > 1.) discard;
          vec2 p = mat2(c, s, -s, c) * vAt, from = vec2(vNature.y * 3.7, vNature.y * 9.1);
          // It rolls over itself: the large shapes turn inside out while the small ones tear at the rim.
          vec2 roll = (texture2D(uCloud, p * .16 + from + age * .11).rg - .5) * .55;
          float big = texture2D(uCloud, (p + roll) * .21 + from).r, fine = texture2D(uCloud, (p + roll * 1.6) * .46 + from.yx - age * .16).g;
          float body = big * .62 + fine * .38, torn = .30 + .55 * age;
          float left = smoothstep(.0, .34 + .30 * age, (1. - far) * 1.15 + (body - .56) * (1. + torn) * 1.5 - .06 * age) * smoothstep(1., .72, far);
          diffuseColor.a = left * vNature.z * vClose;
          if (diffuseColor.a < .004) discard;
          // Round like a cushion, and lumpy: each lump has its own lit side and its own shade.
          float e = .035; vec2 bump = vec2(texture2D(uCloud, (p + roll + vec2(e, 0.)) * .21 + from).r - big, texture2D(uCloud, (p + roll + vec2(0., e)) * .21 + from).r - big);
          bump += .55 * vec2(texture2D(uCloud, (p + roll * 1.6 + vec2(e, 0.)) * .46 + from.yx - age * .16).g - fine, texture2D(uCloud, (p + roll * 1.6 + vec2(0., e)) * .46 + from.yx - age * .16).g - fine);
          bump = mat2(c, -s, s, c) * bump; vec2 n2 = vAt * .82 - bump * 7.; vec3 n = normalize(vSide * n2.x + vUp * n2.y + vOut * sqrt(max(.08, 1. - dot(n2, n2))));
          float day = dot(n, uSunWay), through = pow(max(0., -dot(vOut, uSunWay)), 3.) * (1. - left * .7);
          float light = smoothstep(-.55, .95, day) * (.72 + .28 * smoothstep(.34, .62, body)) + through * .5;
          vec3 smoke = mix(vec3(.93, .925, .91), vec3(.33, .315, .30), vNature.w * (1. - .35 * body));
          diffuseColor.rgb = smoke * (uShaded * (.78 + .22 * n.y) + uSunlit * light);
        }`);
    };
    this.mesh = new THREE.InstancedMesh(geo, mat, most); this.mesh.name = 'engine smoke'; this.mesh.frustumCulled = false; this.mesh.renderOrder = 6; this.mesh.count = 0; this.mesh.visible = false;
  }
  begin() { this.used = 0; }
  add(x: number, y: number, z: number, r: number, age: number, seed: number, thick: number, soot = 0) {
    if (this.used >= this.most || age >= 1 || thick < 0.01) return;
    const b = this.list[this.used] ??= { x: 0, y: 0, z: 0, r: 0, age: 0, seed: 0, thick: 0, soot: 0, far: 0 }; this.used++;
    b.x = x; b.y = y; b.z = z; b.r = r; b.age = age; b.seed = seed - Math.floor(seed); b.thick = thick; b.soot = soot;
  }
  /** The farthest first, so that the nearer ones lie over them. */
  end(eye: THREE.Vector3, sun: THREE.Vector3, glow: THREE.Color, night: number, cover: number) {
    const n = this.used; this.mesh.count = n; this.mesh.visible = n > 0; if (!n) return;
    for (let i = 0; i < n; i++) { const b = this.list[i]; b.far = (b.x - eye.x) ** 2 + (b.y - eye.y) ** 2 + (b.z - eye.z) ** 2; }
    for (let i = n; i < this.list.length; i++) this.list[i].far = -1;
    this.list.sort((a, b) => b.far - a.far);
    for (let i = 0; i < n; i++) { const b = this.list[i], k = i * 4; this.at[k] = b.x; this.at[k + 1] = b.y; this.at[k + 2] = b.z; this.at[k + 3] = b.r; this.look[k] = b.age; this.look[k + 1] = b.seed; this.look[k + 2] = b.thick; this.look[k + 3] = b.soot; }
    this.spot.needsUpdate = this.nature.needsUpdate = true;
    const up = THREE.MathUtils.smoothstep(sun.y, -0.06, 0.14) * (1 - 0.8 * cover); this.sun.value.copy(sun).normalize(); if (sun.y < 0) this.sun.value.set(0.2, 0.96, 0.2);
    this.lit.value.copy(glow).multiplyScalar(0.62 * up + 0.05 * night); this.shade.value.setRGB(0.5, 0.55, 0.62).multiplyScalar(0.98 - 0.80 * night + 0.25 * cover * (1 - night));
  }
}

const BEAT = 0.075, LIFE = 6.6, SIDE = 0.14, SIDE_LIFE = 2.1;
/** How many billows the longest plume has. */
export const BILLOWS = Math.ceil(LIFE / BEAT) + 2 * Math.ceil(SIDE_LIFE / SIDE) + 4;
const some = (n: number, k: number) => { const v = Math.sin(n * 127.1 + k * 311.7) * 43758.5453; return v - Math.floor(v); };
export interface Firing { x: number; y: number; z: number; speed: number; /** Metres along the line, for the beat of the wheels. */ along: number; /** How hard the engine is pulling away, 0 to 1. */ pull: number; open: boolean }

/** Everything that hangs in the air behind the engine at this moment. `when` says where its chimney was at any time. */
export function plume(steam: Steam, t: number, when: (born: number) => Firing, cylinders: { x: number; y: number; z: number }, half: number) {
  const wind = 0.35 + 1.9 * air.wind.value;
  for (let i = 0, first = Math.floor(t / BEAT); i * BEAT < LIFE; i++) {
    const id = first - i, born = id * BEAT, s = t - born, f = when(born); if (!f.open || s < 0) continue;
    const moving = Math.min(1, f.speed / 3), beat = 0.5 + 0.5 * Math.cos(f.along * Math.PI * 2 / half), a = some(id, 1), b = some(id, 2), c = some(id, 3);
    // Standing still, only a thin breath of it now and then.
    const life = LIFE * (f.speed < 0.15 ? 0.42 : 0.62 + 0.38 * moving) * (0.82 + 0.18 * c), age = s / life; if (age >= 1) continue;
    const thick = (f.speed < 0.15 ? 0.26 * (0.35 + 0.65 * Math.max(0, Math.sin(born * 0.9))) : 0.50 + 0.34 * f.pull + 0.16 * beat) * Math.min(1, s * 14) * (1 - age) ** 1.15;
    const blast = f.speed < 0.15 ? 0.9 : 2.1 + 1.5 * f.pull + 0.5 * beat, up = blast * (1 - Math.exp(-s * 1.9)) / 1.25 + 0.42 * s, lean = wind * Math.max(0, s - 0.35 * (1 - Math.exp(-s * 2.8))) * (0.75 + 0.5 * gustAt(f.x, f.z, born)), wide = 0.10 + 0.26 * s;
    steam.add(f.x + lean * 0.94 + (a - 0.5) * wide * 1.1 + 0.16 * s * Math.sin(s * 1.7 + a * 6), f.y + up + (b - 0.5) * wide * 0.8, f.z + lean * 0.34 + (c - 0.5) * wide * 1.1,
      (0.20 + 0.62 * Math.sqrt(s) * (0.72 + 0.28 * moving) + 0.10 * s) * (0.84 + 0.32 * b), age, a + id * 0.61803, thick, Math.min(0.9, (0.28 + 0.42 * f.pull + 0.12 * beat) * Math.exp(-s * 0.75)));
  }
  // White jets from the cylinders as it pulls away, low and to either side.
  for (let i = 0, first = Math.floor(t / SIDE); i * SIDE < SIDE_LIFE; i++) {
    const id = first - i, born = id * SIDE, s = t - born, f = when(born), k = f.open ? f.pull * Math.max(0, 1 - f.speed / 3.2) : 0; if (k < 0.05 || s < 0) continue;
    const age = s / SIDE_LIFE; for (const side of [-1, 1]) {
      const a = some(id, side + 5), out = 1.5 * (1 - Math.exp(-s * 2.6)) * (0.8 + 0.4 * a);
      steam.add(f.x + side * (cylinders.x + out) + wind * 0.5 * s, f.y + cylinders.y + 0.34 * s * s + 0.2 * a * s, f.z + cylinders.z + (a - 0.5) * 0.8 * s, 0.12 + 0.55 * Math.sqrt(s), age, a, 0.95 * k * Math.min(1, s * 12) * (1 - age) ** 1.3);
    }
  }
}
