// Sky, sunlight and haze.
//
// One single-scattering model does three jobs: it is drawn into a small panorama each frame
// (the sky you see, the haze colour of far terrain and what the sea reflects), and the same
// maths runs here in JS for the colour of direct sunlight and of the light from the open sky.

import * as THREE from '/evermile/vendor/three.module.js';

const RE = 6371e3, RA = 6371e3 + 60e3;
const HR = 8000, HM = 1300;
const BETA_R = [5.8e-6, 13.5e-6, 33.1e-6];
const BETA_M = 16e-6;
const BETA_O = [0.65e-6, 1.88e-6, 0.085e-6];   // ozone, strongest 15-35 km up
const G = 0.78;
const SUN_POWER = 20;

export const SKY_GLSL = /* glsl */`
const float RE = 6371e3, RA = 6431e3, HR = 8000.0, HM = 1300.0;
const vec3 BETA_R = vec3(5.8e-6, 13.5e-6, 33.1e-6);
const float BETA_M = 16e-6;
const vec3 BETA_O = vec3(0.65e-6, 1.88e-6, 0.085e-6);
const float PI = 3.14159265;

float raySphere(vec3 o, vec3 d, float r) {
  float b = dot(o, d), c = dot(o, o) - r * r, h = b * b - c;
  return h < 0.0 ? -1.0 : -b + sqrt(h);
}
vec3 density(float h) {
  return vec3(exp(-h / HR), exp(-h / HM), max(0.0, 1.0 - abs(h - 25000.0) / 15000.0));
}
// Panorama rows crowd toward the horizon, where the sky changes fastest.
vec2 skyUv(vec3 d) {
  float el = asin(clamp(d.y, -1.0, 1.0));
  float v = sqrt(clamp((el + 0.2618) / 1.8326, 0.0, 1.0));
  return vec2(atan(d.x, -d.z) / (2.0 * PI) + 0.5, v);
}
`;

const LUT_FRAG = /* glsl */`
precision highp float;
${SKY_GLSL}
uniform vec3 uSun;
uniform float uAltitude;
varying vec2 vUv;

vec3 scatter(vec3 dir) {
  vec3 o = vec3(0.0, RE + max(uAltitude, 2.0), 0.0);
  float tMax = raySphere(o, dir, RA);
  float b = dot(o, dir), c = dot(o, o) - RE * RE, h = b * b - c;
  if (h > 0.0 && -b - sqrt(h) > 0.0) tMax = -b - sqrt(h);        // the ray reaches the ground
  const int STEPS = 20;
  float seg = tMax / float(STEPS);
  vec3 od = vec3(0.0), sumR = vec3(0.0), sumM = vec3(0.0);
  for (int i = 0; i < STEPS; i++) {
    // Samples bunch near the eye, where the air is thickest along a level ray.
    float f0 = float(i) / float(STEPS), f1 = float(i + 1) / float(STEPS);
    float t0 = tMax * f0 * f0, t1 = tMax * f1 * f1;
    float ds = t1 - t0;
    vec3 p = o + dir * (t0 + t1) * 0.5;
    float hgt = length(p) - RE;
    vec3 dn = density(hgt) * ds;
    od += dn;
    float tl = raySphere(p, uSun, RA);
    float bl = dot(p, uSun), hl = bl * bl - (dot(p, p) - RE * RE);
    float shadow = (hl > 0.0 && -bl - sqrt(hl) > 0.0) ? 0.0 : 1.0;
    vec3 odl = vec3(0.0);
    float segl = tl / 6.0;
    for (int j = 0; j < 6; j++) {
      vec3 q = p + uSun * segl * (float(j) + 0.5);
      odl += density(length(q) - RE) * segl;
    }
    vec3 tau = BETA_R * (od.x + odl.x) + BETA_M * 1.1 * (od.y + odl.y) + BETA_O * (od.z + odl.z);
    vec3 att = exp(-tau) * shadow;
    sumR += att * dn.x;
    sumM += att * dn.y;
  }
  float mu = dot(dir, uSun);
  float phaseR = 3.0 / (16.0 * PI) * (1.0 + mu * mu);
  float g = ${G.toFixed(2)};
  float phaseM = 3.0 / (8.0 * PI) * ((1.0 - g * g) * (1.0 + mu * mu)) / ((2.0 + g * g) * pow(1.0 + g * g - 2.0 * g * mu, 1.5));
  return ${SUN_POWER.toFixed(1)} * (sumR * BETA_R * phaseR + sumM * BETA_M * phaseM);
}

void main() {
  float az = (vUv.x - 0.5) * 2.0 * PI;
  float el = vUv.y * vUv.y * 1.8326 - 0.2618;
  vec3 dir = vec3(sin(az) * cos(el), sin(el), -cos(az) * cos(el));
  vec3 c = scatter(dir);
  // Single scattering leaves the low sky by a low sun too green; the real one is peach.
  float low = (1.0 - smoothstep(0.0, 0.3, uSun.y)) * smoothstep(-0.2, 0.0, uSun.y) * (1.0 - smoothstep(0.0, 0.55, dir.y));
  c *= mix(vec3(1.0), vec3(1.06, 0.87, 0.98), low);
  // A trace of light at night so the land never falls to pure black.
  c += vec3(0.0007, 0.0012, 0.0026) * (0.6 + 0.4 * dir.y);
  gl_FragColor = vec4(c, 1.0);
}`;

const DOME_FRAG = /* glsl */`
precision highp float;
${SKY_GLSL}
uniform sampler2D uSky;
uniform vec3 uSun, uSunColor;
uniform float uNight, uTime;
varying vec3 vDir;

float hash(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }

void main() {
  vec3 d = normalize(vDir);
  // Below eye level the far haze takes over, so the sky there simply continues the horizon.
  vec3 c = texture2D(uSky, skyUv(normalize(vec3(d.x, max(d.y, 0.012), d.z)))).rgb;
  float mu = dot(d, uSun);
  // The disc, softened at its edge, and a tight glare around it.
  float disc = smoothstep(0.99996, 0.999985, mu);
  c += uSunColor * disc * 60.0;
  c += uSunColor * pow(max(mu, 0.0), 900.0) * 0.6;
  if (uNight > 0.001 && d.y > -0.05) {
    vec3 g = d * 240.0, cell = floor(g);
    float h = hash(cell);
    float star = step(0.985, h) * smoothstep(0.42, 0.0, length(fract(g) - 0.5 - (vec3(hash(cell + 3.1), hash(cell + 7.7), hash(cell + 1.3)) - 0.5) * 0.5));
    float twinkle = 0.75 + 0.25 * sin(uTime * (2.0 + h * 5.0) + h * 40.0);
    c += vec3(0.9, 0.95, 1.0) * star * twinkle * uNight * (0.25 + 2.0 * fract(h * 91.7)) * smoothstep(-0.05, 0.12, d.y) * 0.05;
  }
  gl_FragColor = vec4(c, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

function density(h) {
  return [Math.exp(-h / HR), Math.exp(-h / HM), Math.max(0, 1 - Math.abs(h - 25000) / 15000)];
}
function raySphere(ox, oy, oz, dx, dy, dz, r) {
  const b = ox * dx + oy * dy + oz * dz, c = ox * ox + oy * oy + oz * oz - r * r, h = b * b - c;
  return h < 0 ? -1 : -b + Math.sqrt(h);
}
function hitsGround(ox, oy, oz, dx, dy, dz) {
  const b = ox * dx + oy * dy + oz * dz, h = b * b - (ox * ox + oy * oy + oz * oz - RE * RE);
  return h > 0 && -b - Math.sqrt(h) > 0;
}
function opticalDepth(ox, oy, oz, dx, dy, dz, steps) {
  const t = raySphere(ox, oy, oz, dx, dy, dz, RA), seg = t / steps;
  const od = [0, 0, 0];
  for (let i = 0; i < steps; i++) {
    const s = seg * (i + 0.5), x = ox + dx * s, y = oy + dy * s, z = oz + dz * s;
    const d = density(Math.hypot(x, y, z) - RE);
    od[0] += d[0] * seg; od[1] += d[1] * seg; od[2] += d[2] * seg;
  }
  return od;
}

// Colour of the direct sun after its path through the air (linear RGB, about 0..1.2).
export function sunTransmittance(sun, altitude, out) {
  const od = opticalDepth(0, RE + Math.max(altitude, 2), 0, sun.x, Math.max(sun.y, -0.02), sun.z, 40);
  for (let k = 0; k < 3; k++) out[k] = Math.exp(-(BETA_R[k] * od[0] + BETA_M * 1.1 * od[1] + BETA_O[k] * od[2]));
  return out;
}

// Sky radiance toward a direction: the JS twin of the panorama shader.
export function skyRadiance(dir, sun, altitude, out) {
  const oy = RE + Math.max(altitude, 2);
  let tMax = raySphere(0, oy, 0, dir.x, dir.y, dir.z, RA);
  if (hitsGround(0, oy, 0, dir.x, dir.y, dir.z)) {
    const b = oy * dir.y; tMax = -b - Math.sqrt(b * b - (oy * oy - RE * RE));
  }
  const STEPS = 12;
  const od = [0, 0, 0], sumR = [0, 0, 0], sumM = [0, 0, 0];
  for (let i = 0; i < STEPS; i++) {
    const f0 = i / STEPS, f1 = (i + 1) / STEPS, t0 = tMax * f0 * f0, t1 = tMax * f1 * f1, ds = t1 - t0, tm = (t0 + t1) / 2;
    const px = dir.x * tm, py = oy + dir.y * tm, pz = dir.z * tm;
    const dn = density(Math.hypot(px, py, pz) - RE);
    od[0] += dn[0] * ds; od[1] += dn[1] * ds; od[2] += dn[2] * ds;
    if (hitsGround(px, py, pz, sun.x, sun.y, sun.z)) continue;
    const odl = opticalDepth(px, py, pz, sun.x, sun.y, sun.z, 5);
    for (let k = 0; k < 3; k++) {
      const att = Math.exp(-(BETA_R[k] * (od[0] + odl[0]) + BETA_M * 1.1 * (od[1] + odl[1]) + BETA_O[k] * (od[2] + odl[2])));
      sumR[k] += att * dn[0] * ds; sumM[k] += att * dn[1] * ds;
    }
  }
  const mu = dir.x * sun.x + dir.y * sun.y + dir.z * sun.z;
  const pR = 3 / (16 * Math.PI) * (1 + mu * mu);
  const pM = 3 / (8 * Math.PI) * ((1 - G * G) * (1 + mu * mu)) / ((2 + G * G) * Math.pow(1 + G * G - 2 * G * mu, 1.5));
  for (let k = 0; k < 3; k++) out[k] = SUN_POWER * (sumR[k] * BETA_R[k] * pR + sumM[k] * BETA_M * pM) + [0.0007, 0.0012, 0.0026][k];
  return out;
}

export class Atmosphere {
  constructor(renderer) {
    this.renderer = renderer;
    const half = renderer.capabilities.isWebGL2 && (renderer.extensions.has('EXT_color_buffer_float') || renderer.extensions.has('EXT_color_buffer_half_float'));
    this.target = new THREE.WebGLRenderTarget(256, 128, {
      type: half ? THREE.HalfFloatType : THREE.UnsignedByteType, format: THREE.RGBAFormat,
      minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: false,
      wrapS: THREE.RepeatWrapping, wrapT: THREE.ClampToEdgeWrapping,
    });
    this.texture = this.target.texture;
    this.sun = new THREE.Vector3(0, 1, 0);
    this.sunColor = new THREE.Color();      // direct light, linear
    this.skyColor = new THREE.Color();      // light from the open sky on a level surface
    this.groundColor = new THREE.Color();
    this.night = 0;
    this.exposure = 1;
    this.lutScene = new THREE.Scene();
    this.lutCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    this.lutMaterial = new THREE.ShaderMaterial({
      uniforms: { uSun: { value: this.sun }, uAltitude: { value: 1000 } },
      vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
      fragmentShader: LUT_FRAG, depthTest: false, depthWrite: false, toneMapped: false,
    });
    this.lutScene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.lutMaterial));
    this.domeMaterial = new THREE.ShaderMaterial({
      uniforms: { uSky: { value: this.texture }, uSun: { value: this.sun }, uSunColor: { value: new THREE.Color() }, uNight: { value: 0 }, uTime: { value: 0 } },
      vertexShader: /* glsl */`varying vec3 vDir; void main(){ vDir = position; vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0); gl_Position = p.xyww; }`,
      fragmentShader: DOME_FRAG, side: THREE.BackSide, depthWrite: false, depthTest: false,
    });
    this.dome = new THREE.Mesh(new THREE.IcosahedronGeometry(1, 3), this.domeMaterial);
    this.dome.frustumCulled = false;
    this.dome.renderOrder = -1000;
    this._key = '';
    this._tmp = [0, 0, 0];
  }

  // Call when the sun or the eye's height changes; cheap enough to call every frame.
  update(sun, altitude, time) {
    this.domeMaterial.uniforms.uTime.value = time;
    const key = sun.x.toFixed(4) + sun.y.toFixed(4) + sun.z.toFixed(4) + Math.round(altitude / 150);
    if (key === this._key) return;
    this._key = key;
    this.sun.copy(sun);
    this.lutMaterial.uniforms.uAltitude.value = altitude;
    const r = this.renderer, prev = r.getRenderTarget();
    r.setRenderTarget(this.target);
    r.render(this.lutScene, this.lutCamera);
    r.setRenderTarget(prev);

    const t = sunTransmittance(sun, altitude, this._tmp);
    const up = THREE.MathUtils.smoothstep(sun.y, -0.035, 0.012);     // fades as the disc sets
    this.sunColor.setRGB(t[0] * 3.1 * up, t[1] * 3.1 * up, t[2] * 3.1 * up);
    // Warm grazing sunlight and cooler skylight on shaded plaster.
    const gold = THREE.MathUtils.smoothstep(sun.y,0,0.095) * (1-THREE.MathUtils.smoothstep(sun.y,0.16,0.52));
    this.sunColor.r *= 1 + 0.14*gold;
    this.sunColor.g *= 1 - 0.06*gold;
    this.sunColor.b *= 1 - 0.25*gold;
    this.domeMaterial.uniforms.uSunColor.value.setRGB(t[0] * up, t[1] * up, t[2] * up);

    // Light from the open sky: a cosine-weighted handful of directions.
    const acc = [0, 0, 0], d = new THREE.Vector3(), c = [0, 0, 0];
    let wsum = 0;
    for (let i = 0; i < 4; i++) for (let j = 0; j < 8; j++) {
      const el = (i + 0.5) / 4 * Math.PI / 2, az = (j + 0.5) / 8 * Math.PI * 2;
      d.set(Math.sin(az) * Math.cos(el), Math.sin(el), -Math.cos(az) * Math.cos(el));
      skyRadiance(d, sun, altitude, c);
      const w = Math.sin(el) * Math.cos(el);
      acc[0] += c[0] * w; acc[1] += c[1] * w; acc[2] += c[2] * w; wsum += w;
    }
    const k = Math.PI / wsum;
    this.skyColor.setRGB(acc[0] * k, acc[1] * k, acc[2] * k);
    this.skyColor.r *= 1 - 0.15*gold;
    this.skyColor.g *= 1 - 0.09*gold;
    this.groundColor.setRGB(0.42, 0.34, 0.26).multiplyScalar(0.22 * (this.sunColor.g * Math.max(sun.y, 0) + this.skyColor.g));
    this.night = 1 - THREE.MathUtils.smoothstep(sun.y, -0.2, -0.04);
    // Open the "aperture" through dusk so twilight and moonless night stay readable.
    const dayness = THREE.MathUtils.smoothstep(sun.y, -0.12, 0.25);
    this.exposure = THREE.MathUtils.lerp(8.5, 0.62, Math.pow(dayness, 0.55)) * (1 - 0.34 * gold);
    this.exposure *= 1 - 0.14 * THREE.MathUtils.smoothstep(sun.y, 0.3, 0.7);     // bare limestone at midday is very bright
    this.domeMaterial.uniforms.uNight.value = this.night;
  }
}
