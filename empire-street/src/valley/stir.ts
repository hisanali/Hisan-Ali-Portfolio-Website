// What touches water shows on it: rain draws small rings on every pool, and whoever swims, floats
// or steams past leaves wider ones behind. One short list, shared by the water and the wet streets.

import * as THREE from 'three';
import { waterClock } from '../gfx/open-water';

const MOST = 10, LASTS = 4.5;
const list = Array.from({ length: MOST }, () => new THREE.Vector4(0, 0, -99, 0));
export const STIR = { uStir: { value: list }, uStirs: { value: 0 }, uDrops: { value: 0 }, uStirTime: waterClock.seconds };
let at = 0;

/** Something moved the water here; `much` is 1 for a swimmer. */
export function stir(x: number, z: number, much: number) { list[at].set(x, z, waterClock.seconds.value, much); at = (at + 1) % MOST; }
/** Once a frame: how hard it rains, and whether anything is still spreading. */
export function settle(rain: number) { STIR.uDrops.value = rain; STIR.uStirs.value = list.some(v => waterClock.seconds.value - v.z < LASTS) ? 1 : 0; }

export const STIR_GLSL = /* glsl */`
uniform vec4 uStir[${MOST}]; uniform float uStirs, uDrops, uStirTime;
vec2 stirHash(vec2 p) { vec3 a = fract(vec3(p.xyx) * vec3(.1031, .1030, .0973)); a += dot(a, a.yzx + 33.33); return fract((a.xx + a.yz) * a.zy); }
/** How rain tilts the surface: rings that open from each drop and are gone in a second. */
vec2 dropRings(vec2 w) {
  vec2 s = vec2(0.);
  for (int k = 0; k < 2; k++) {
    float f = float(k); vec2 g = w * (2.3 + 1.7 * f) + f * 17.3, c = floor(g), h = stirHash(c);
    float u = uStirTime * (1.05 + .35 * f) + h.x, n = floor(u), a = u - n; vec2 d = g - c - .5 - .16 * (stirHash(c + n * 7.1) - .5);
    if (h.y > uDrops) continue;
    float r = length(d) + 1e-4, front = r - a * .4;
    s += d / r * sin(front * 58.) * exp(-front * front * 260.) * (1. - a) * (1. - a);
  }
  return s;
}
vec2 stirred(vec2 w) {
  vec2 s = vec2(0.); if (uStirs < .5) return s;
  for (int i = 0; i < ${MOST}; i++) {
    vec4 v = uStir[i]; float age = uStirTime - v.z; if (age > ${LASTS.toFixed(1)} || age < 0.) continue;
    vec2 d = w - v.xy; float r = length(d) + .02, front = r - age * .95;
    s += d / r * cos(front * 8.) * exp(-front * front * 3.2) * v.w * exp(-age * .9) / (1. + r * .45);
  }
  return s;
}
`;
