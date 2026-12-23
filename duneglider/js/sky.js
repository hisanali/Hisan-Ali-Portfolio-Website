// One atmosphere for everything: the sky dome, the haze that swallows distant dunes, and the light in the shade.
import * as THREE from '/templates/lib/three.module.min.js';
import { SUN } from './terrain.js?v=1';

const f = n => n.toFixed(5);
const flat = Math.hypot(SUN.x, SUN.z);
export const sunDir = new THREE.Vector3(SUN.x, SUN.y, SUN.z);
export const SUNLIGHT = new THREE.Color(3.45, 2.32, 1.3);

export const ATMOSPHERE = /* glsl */`
const vec3 SUN = vec3(${f(SUN.x)}, ${f(SUN.y)}, ${f(SUN.z)});
const vec2 SUNH = vec2(${f(SUN.x / flat)}, ${f(SUN.z / flat)});
vec3 hazeColor(vec3 d) {
  float m = dot(normalize(d.xz + 1e-5), SUNH) * .5 + .5;
  vec3 c = mix(vec3(.50, .50, .56), vec3(.86, .69, .54), m);
  return c + vec3(.62, .34, .12) * pow(m, 7.);
}
vec3 skyColor(vec3 d) {
  float y = max(d.y, 0.), mu = max(dot(d, SUN), 0.);
  vec3 c = mix(vec3(.075, .17, .40), vec3(.30, .42, .60), exp(-y * 3.4));
  c = mix(c, hazeColor(d), exp(-y * 8.5));
  return c + vec3(1., .66, .36) * (pow(mu, 7.) * .16 + pow(mu, 48.) * .32);
}
vec3 applyHaze(vec3 c, vec3 world, vec3 eye) {
  vec3 v = world - eye; float d = length(v), y = max(0., (world.y + eye.y) * .5 - 20.);
  float a = 1. - exp(-pow(d * .0004, 1.22) * (.55 + .75 * exp(-y / 60.)));
  a = max(a, smoothstep(4700., 6000., d));
  vec3 dir = v / d; dir.y = max(dir.y, 0.);
  return mix(c, mix(hazeColor(dir), skyColor(normalize(dir)), .5 * smoothstep(0., .2, dir.y)), a);
}`;

// Every stock material picks up the same haze through three's fog hooks.
THREE.ShaderChunk.fog_pars_vertex = 'varying vec3 vHaze;';
THREE.ShaderChunk.fog_vertex = `{ vec4 hz = vec4(transformed, 1.);
#ifdef USE_INSTANCING
hz = instanceMatrix * hz;
#endif
vHaze = (modelMatrix * hz).xyz; }`;
THREE.ShaderChunk.fog_pars_fragment = 'varying vec3 vHaze;\n' + ATMOSPHERE;
THREE.ShaderChunk.fog_fragment = 'gl_FragColor.rgb = applyHaze(gl_FragColor.rgb, vHaze, cameraPosition);';
// Fog has to be mixed in linear light, before tone mapping.
for (const lib of ['standard', 'physical', 'basic']) if (THREE.ShaderLib[lib]) {
  const s = THREE.ShaderLib[lib]; s.fragmentShader = s.fragmentShader.replace('#include <fog_fragment>', '').replace('#include <tonemapping_fragment>', '#ifdef USE_FOG\n' + THREE.ShaderChunk.fog_fragment + '\n#endif\n#include <tonemapping_fragment>');
}

export function makeSky(ground = false) {
  const m = new THREE.Mesh(new THREE.SphereGeometry(ground ? 50 : 9000, 48, 32), new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, depthTest: !ground, fog: false,
    uniforms: { uTime: { value: 0 } },
    vertexShader: 'varying vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.); gl_Position = p; }',
    fragmentShader: `varying vec3 vD; uniform float uTime; ${ATMOSPHERE}
      float h2(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
      float vn(vec2 p){ vec2 i = floor(p), u = fract(p); u = u*u*(3.-2.*u); return mix(mix(h2(i), h2(i+vec2(1,0)), u.x), mix(h2(i+vec2(0,1)), h2(i+vec2(1,1)), u.x), u.y); }
      float fbm(vec2 p){ float a = .5, s = 0.; for (int i = 0; i < 5; i++) { s += a * vn(p); p = mat2(1.6, 1.2, -1.2, 1.6) * p; a *= .5; } return s; }
      void main(){ vec3 d = normalize(vD); vec3 c = skyColor(d);
      ${ground ? 'c = d.y < 0. ? mix(hazeColor(d), vec3(.62, .37, .20), smoothstep(0., -.25, d.y)) : c; c += vec3(9., 6., 3.4) * pow(max(dot(d, SUN), 0.), 500.);' : `
        // High, thin cirrus combed out by the wind.
        if (d.y > .02) { vec2 p = d.xz / (d.y + .16); vec2 q = vec2(dot(p, vec2(.94, .34)), dot(p, vec2(-.34, .94))); q.x += uTime * .002;
          float w = fbm(q * vec2(.55, 1.5) + 3.), s = fbm(q * vec2(1.1, 6.5) + w * 2.4);
          float a = smoothstep(.46, .92, w * .62 + s * .52) * smoothstep(.03, .22, d.y) * .5;
          float mu = max(dot(d, SUN), 0.); c = mix(c, vec3(.92, .80, .72) + vec3(.9, .5, .22) * pow(mu, 6.), a); }
        // The Hajar mountains, a pale line on the horizon.
        float az = atan(d.z, d.x), ridge = (fbm(vec2(az * 7., 2.)) * .8 + fbm(vec2(az * 26., 9.)) * .25 - .34) * .052 * smoothstep(.15, .9, sin(az * 1. - 3.6) + .35);
        c = mix(c, hazeColor(d) * vec3(.80, .83, .92), smoothstep(.0012, -.0012, d.y - ridge) * smoothstep(-.004, .006, d.y) * .55);
        float mu = dot(d, SUN); c += vec3(24., 17., 9.) * smoothstep(.99984, .99999, mu) + vec3(3.4, 2.2, 1.1) * pow(max(mu, 0.), 900.);
        c += (h2(gl_FragCoord.xy) - .5) * .006;`}
        gl_FragColor = vec4(c, 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  }));
  m.frustumCulled = false; m.renderOrder = -10; return m;
}
