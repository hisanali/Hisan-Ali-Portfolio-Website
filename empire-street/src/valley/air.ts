// The air over the valley: one wind that everything leans in, mist that settles low, sunlight in the
// haze, the shade of passing clouds, puddles and snow. The numbers live here and every material reads them.

import * as THREE from 'three';
import type { WeatherKind } from '../config/types';
import { coastZ } from './terrain';

/** Plain objects, not vectors: three copies vectors for each material but hands these on as they are, so all of them share one. */
const low = { x: 1.5, y: 1 / 9, z: 0, w: 0 }, ray = { x: 0, y: 1, z: 0 }, glow = { r: 0, g: 0, b: 0 };

export const air = {
  /** How hard it blows, 0 to 1, and the clock the gusts travel by. */
  wind: { value: 0.2 },
  field: { value: null as THREE.Texture | null }, drift: { value: new THREE.Vector4() },
  snow: { value: 0 }, wet: { value: 0 },
  /** The floor that has a roof over it while the player is under that roof: middle, turn, half sizes. */
  dry: { value: new THREE.Vector4() }, dryHalf: { value: new THREE.Vector2() },
  sky: { value: new THREE.Color() },
};

/** A gust as it passes over a spot, 0 to 1. The shaders work out the same one. */
export const gustAt = (x: number, z: number, t: number) => 0.5 + 0.5 * Math.sin(x * 0.045 + z * 0.026 - t * 0.7 + 1.7 * Math.sin(z * 0.015 + t * 0.11));
export const GUST = 'float gustAt(vec2 p, float t) { return .5 + .5 * sin(p.x * .045 + p.y * .026 - t * .7 + 1.7 * sin(p.y * .015 + t * .11)); }\n';

export const AIR_UNIFORMS = { uSkyField: air.field, uSkyDrift: air.drift, uSnowLie: air.snow, uDry: air.dry, uDryHalf: air.dryHalf };
export const AIR_PARS = 'uniform sampler2D uSkyField; uniform vec4 uSkyDrift, uDry; uniform float uSnowLie; uniform vec2 uDryHalf;\n';
/** The shade of a cloud passing over, laid where the sun would have fallen. */
export const CLOUD_SHADE = `
      if (uSkyDrift.w > .001) {
        vec2 shadeUV = (vSnowW.xz - uSkyDrift.xy * vSnowW.y) / 155. + vec2(1., .36) * uSkyDrift.z;
        diffuseColor.rgb *= 1. - vec3(1., .90, .73) * uSkyDrift.w * smoothstep(.42, .67, texture2D(uSkyField, shadeUV).r);
      }`;
/** Snow lies on whatever faces the sky: `most` is how deep it may get there, and `noise` a value noise in the shader. */
export const snowOn = (most: string, noise: string) => `
      if (uSnowLie > .001) {
        vec2 off = vSnowW.xz - uDry.xy; off = abs(vec2(off.x * uDry.z - off.y * uDry.w, off.x * uDry.w + off.y * uDry.z));
        if (off.x > uDryHalf.x || off.y > uDryHalf.y) {
          float grain = ${noise}(vSnowW.xz * .9) * .6 + ${noise}(vSnowW.xz * 3.7) * .4;
          float lie = clamp(uSnowLie * (${most}) * 1.35 - grain * .35, 0., 1.) * smoothstep(.42, .8, normalize(vSnowN).y);
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.80, .86, .93) * (.94 + .06 * grain), lie);
        }
      }`;

let laid = false;
/** Thickens the ordinary distance fog towards the ground and warms it towards the sun, in every material at once. */
export function thickenAir() {
  if (laid) return; laid = true;
  const c = THREE.ShaderChunk;
  c.fog_pars_vertex = c.fog_pars_vertex.replace('varying float vFogDepth;', 'varying float vFogDepth;\n varying vec3 vFogWay;');
  c.fog_vertex = c.fog_vertex.replace('vFogDepth = - mvPosition.z;', 'vFogDepth = - mvPosition.z;\n vFogWay = transpose(mat3(viewMatrix)) * mvPosition.xyz;');
  c.fog_pars_fragment = c.fog_pars_fragment.replace('varying float vFogDepth;', 'varying float vFogDepth;\n varying vec3 vFogWay; uniform vec4 uLow; uniform vec3 uRay, uGlow;');
  c.fog_fragment = `#ifdef USE_FOG
    float fogFactor = smoothstep(fogNear, fogFar, vFogDepth), wayOff = length(vFogWay);
    if (uLow.z > 0.) {
      // How much mist the line of sight passes through, when it thins out evenly with height.
      float from = (cameraPosition.y - uLow.x) * uLow.y, rise = vFogWay.y * uLow.y;
      float mean = exp(-max(from, -.4)) * (abs(rise) < .02 ? 1. - rise * .5 : (1. - exp(-max(rise, -30.))) / rise);
      fogFactor = 1. - (1. - fogFactor) * exp(-min(uLow.z * wayOff * mean, 9.));
    }
    float sunward = max(0., dot(vFogWay / max(wayOff, .01), uRay));
    gl_FragColor.rgb = mix(gl_FragColor.rgb, fogColor + uGlow * (.35 * sunward * sunward + .65 * pow(sunward, 9.)), fogFactor);
  #endif`;
  for (const lib of Object.values(THREE.ShaderLib) as { uniforms: Record<string, THREE.IUniform> }[]) if (lib.uniforms?.fogColor) Object.assign(lib.uniforms, { uLow: { value: low }, uRay: { value: ray }, uGlow: { value: glow } });
}

/** How hard each kind of weather blows, and how much mist it leaves lying in the low ground. */
const BLOW: Record<WeatherKind, [number, number]> = {
  sunny: [0.2, 0], heat: [0.1, 0.0004], cloudy: [0.42, 0.0005], mist: [0.06, 0.012], drizzle: [0.34, 0.003], rain: [0.58, 0.0025], squall: [1, 0.002], snow: [0.3, 0.004],
};
const bump = (h: number, a: number, b: number, c: number, d: number) => THREE.MathUtils.smoothstep(h, a, b) * (1 - THREE.MathUtils.smoothstep(h, c, d));

export class Air {
  /** 0..1: what blows here and now, gust included. */
  here = 0.2;
  /** 0..1: how plainly the sun can shine low through the trees. */
  shafts = 0;
  /** 0..1: a rainbow stands against the last of the rain. */
  bow = 0;
  private base = 0.2; private mist = 0; private raining = 0; private fair = 1;

  /** `snow` starts the season off with what has already fallen. */
  start(winter: boolean) { air.snow.value = winter ? 1 : 0; this.fresh = true; }
  private fresh = true;

  update(s: { dt: number; time: number; hour: number; night: number; sky: WeatherKind; wet: number; winter: boolean; x: number; y: number; z: number; sun: THREE.Vector3; behind: boolean; background: THREE.Color; dry?: { x: number; z: number; ry: number; hw: number; hd: number } }) {
    const [blow, damp] = BLOW[s.sky], ease = 1 - Math.exp(-s.dt / 5), t = s.time, dt = this.fresh ? 0 : s.dt; this.fresh = false;
    // Every spell has its lulls. High ground and the open shore catch more of it.
    const lull = 0.78 + 0.28 * Math.sin(t * 0.071) + 0.18 * Math.sin(t * 0.193 + 2), open = 0.3 * THREE.MathUtils.smoothstep(s.y, 14, 62) + 0.14 * THREE.MathUtils.smoothstep(s.z - coastZ(s.x), -46, 0);
    this.base += (Math.min(1, Math.max(0.03, blow * lull + open * (0.4 + blow))) - this.base) * (dt ? ease : 1);
    air.wind.value = this.base; this.here = Math.min(1, this.base * (0.55 + 0.9 * gustAt(s.x, s.z, t)));
    // Mist gathers over the river before dawn and lifts as the sun climbs, and a little of it comes back at dusk.
    const h = s.hour, dry = s.sky === 'sunny' || s.sky === 'heat' || s.sky === 'cloudy';
    const rest = (dry ? 0.0105 * bump(h, 4, 6, 7.6, 9.6) + 0.0036 * bump(h, 17.5, 19.2, 21, 23.5) + 0.0008 : 0) + damp;
    this.mist += (rest - this.mist) * (dt ? 1 - Math.exp(-dt / 9) : 1);
    // Looked at from overhead the play area stays clear.
    low.z = this.mist * (s.behind ? 1 : 0.3);
    const up = s.sun.y, clear = Math.max(0, 1 - s.wet * 1.4) * (s.sky === 'mist' ? 0.35 : s.sky === 'cloudy' ? 0.45 : dry ? 1 : 0.12); this.fair += (clear - this.fair) * (dt ? 1 - Math.exp(-dt / 6) : 1);
    ray.x = s.sun.x; ray.y = s.sun.y; ray.z = s.sun.z;
    const shine = this.fair * THREE.MathUtils.smoothstep(up, -0.1, 0.06) * (1 - 0.72 * THREE.MathUtils.smoothstep(up, 0.2, 0.75)), warm = 1 - THREE.MathUtils.smoothstep(up, 0.08, 0.5);
    glow.r = 0.26 * shine; glow.g = (0.2 - 0.09 * warm) * shine; glow.b = (0.1 - 0.13 * warm) * shine;
    this.shafts = this.fair * THREE.MathUtils.smoothstep(up, 0.06, 0.2) * (1 - THREE.MathUtils.smoothstep(up, 0.55, 0.85));
    // While the street is still wet and the sun is out again, there it stands.
    const rain = s.sky === 'rain' || s.sky === 'drizzle' || s.sky === 'squall'; this.raining += ((rain ? 1 : 0) - this.raining) * (dt ? 1 - Math.exp(-dt / (rain ? 12 : 30)) : 1);
    this.bow = rain ? 0 : Math.min(1, this.raining * 1.6) * this.fair * THREE.MathUtils.smoothstep(up, 0.05, 0.16) * (1 - THREE.MathUtils.smoothstep(up, 0.5, 0.66));
    const snowing = s.sky === 'snow';
    air.snow.value = Math.min(1, Math.max(0, air.snow.value + (snowing ? dt / 35 : s.winter ? dt / 140 : -dt / 50)));
    air.wet.value = s.wet; air.sky.value.copy(s.background);
    if (s.dry) { air.dry.value.set(s.dry.x, s.dry.z, Math.cos(s.dry.ry), Math.sin(s.dry.ry)); air.dryHalf.value.set(s.dry.hw, s.dry.hd); } else air.dryHalf.value.set(0, 0);
  }
  /** For tests: how much mist lies in the low ground. */
  get lying() { return this.mist; }
}
