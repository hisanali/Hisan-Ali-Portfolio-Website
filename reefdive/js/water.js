import * as THREE from '/templates/lib/three.module.min.js';
import { SUN, X0, X1, Z0, Z1 } from './world.js?v=1';
// One model of the water for every surface: sunlight loses red first, everything far away dissolves into the colour of its depth.
export const shared = { uTime: { value: 0 }, uPing: { value: new THREE.Vector4(0, 0, 0, -1) }, uCaustic: { value: null }, uWorld: { value: null }, uDay: { value: 1 }, uWarm: { value: 0 }, uMurk: { value: 1 }, uLamp: { value: new THREE.Vector3() }, uLampDir: { value: new THREE.Vector3(0, 0, -1) }, uLampOn: { value: 0 } };
export const WATER = `
uniform float uTime, uDay, uWarm, uMurk, uLampOn; uniform vec4 uPing; uniform sampler2D uCaustic; uniform sampler2D uWorld; uniform vec3 uLamp, uLampDir;
const vec3 SUNV = vec3(${SUN.map(v => v.toFixed(4)).join()});
vec3 beer(float depth){ return exp(-(vec3(.0185,.0165,.0125) + vec3(.034,.003,0.) * smoothstep(4., 34., depth)) * max(depth, 0.)) * vec3(1.08,1.,.93) * mix(vec3(.05,.085,.15), mix(vec3(1.), vec3(1.05,.72,.6), uWarm), uDay); }
vec3 waterGlow(vec3 eye, vec3 dir){
  float depth = max(0., -(eye.y + dir.y * 21.));
  vec3 day = vec3(.018,.31,.40) * exp(-vec3(.062,.040,.0235) * depth);
  float s = max(dot(dir, SUNV), 0.); day += vec3(.10,.30,.29) * (pow(s, 5.) * .55 + pow(s, 28.) * .5) * exp(-vec3(.09,.055,.045) * max(-eye.y, 0.));
  return day * mix(vec3(.035,.055,.10), mix(vec3(1.), vec3(1.5,.66,.62), uWarm), uDay) + vec3(.00025,.0011,.0028); }
vec3 throughWater(vec3 c, vec3 p){ vec3 v = p - cameraPosition; float d = length(v); return c * exp(-vec3(.040,.0165,.0145) * uMurk * d) + waterGlow(cameraPosition, v / max(d, .001)) * (1. - exp(-.0178 * uMurk * d)); }
vec3 sonar(vec3 p){ if (uPing.w < 0.) return vec3(0.); float d = distance(p, uPing.xyz), e = uPing.w - d; float band = exp(-e * e * 1.6) + .22 * smoothstep(9., 0., e) * step(0., e); return vec3(.10,.75,.80) * band * exp(-d * .012) * smoothstep(150., 60., uPing.w); }
`;
const SHADE = `
  float depthHere = max(0., -vWp.y); vec4 place = texture2D(uWorld, (vWp.xz - vec2(${X0}., ${Z0}.)) / vec2(${X1 - X0}., ${Z1 - Z0}.));
  float sunHere = smoothstep(-1.2, 1.2, vWp.y - place.r), openHere = mix(place.g, 1., clamp((vWp.y - place.b) * .08, 0., 1.));
  vec2 cu = vWp.xz + SUNV.xz / SUNV.y * depthHere * -1.; float ca = min(texture2D(uCaustic, cu * .075 + vec2(uTime * .011, uTime * .007)).r, texture2D(uCaustic, cu * .062 - vec2(uTime * .009, -uTime * .012) + .37).r);
  float caustic = mix(1., .42 + ca * 5.4, exp(-depthHere * .045)); vec3 daylight = beer(depthHere) * sunHere * caustic, ambient = beer(depthHere) * openHere;
`;
export function water(m, o = {}) {
  m.fog = false;
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, shared, o.uniforms || {});
    s.vertexShader = 'varying vec3 vWp; varying vec3 vWn; uniform float uTime;\n' + (o.vertexHead || '') + '\n' + s.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>\n${o.vertex || ''}`)
      .replace('#include <project_vertex>', `vec4 wp4 = vec4(transformed, 1.); vec3 wn = objectNormal;
#ifdef USE_INSTANCING
 wp4 = instanceMatrix * wp4; wn = mat3(instanceMatrix) * wn;
#endif
 wp4 = modelMatrix * wp4; vWn = mat3(modelMatrix) * wn; ${o.sway ? `{ float reach = max(0., position.y) * ${o.sway.toFixed(3)}; wp4.xz += vec2(sin(uTime * 1.1 + wp4.x * .35 + wp4.z * .2), cos(uTime * .9 + wp4.z * .3)) * reach * reach / (1. + reach); }` : ''}
 vWp = wp4.xyz; vec4 mvPosition = viewMatrix * wp4; gl_Position = projectionMatrix * mvPosition;`)
      .replace('#include <worldpos_vertex>', 'vec4 worldPosition = wp4;');
    let f = s.fragmentShader;
    f = f.replace('#include <lights_fragment_begin>', THREE.ShaderChunk.lights_fragment_begin.replace('getDirectionalLightInfo( directionalLight, directLight );', 'getDirectionalLightInfo( directionalLight, directLight ); directLight.color *= daylight;'))
      .replace('#include <lights_physical_fragment>', `${SHADE}\n#include <lights_physical_fragment>`)
      .replace('#include <lights_fragment_end>', `#include <lights_fragment_end>\n reflectedLight.indirectDiffuse *= ambient; reflectedLight.indirectSpecular *= ambient;`)
      .replace('#include <opaque_fragment>', `outgoingLight += sonar(vWp) * ${o.echo ?? 1}.; ${o.end || ''} outgoingLight = throughWater(outgoingLight, vWp);\n#include <opaque_fragment>`);
    if (o.color) f = f.replace('#include <map_fragment>', `#include <map_fragment>\n${o.color}`);
    if (o.normal) f = f.replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>\n${o.normal}`);
    if (o.rough) f = f.replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>\n${o.rough}`);
    s.fragmentShader = 'varying vec3 vWp; varying vec3 vWn;\n' + WATER + (o.head || '') + '\n' + f;
  };
  const id = [o.sway, o.vertexHead, o.vertex, o.color, o.normal, o.rough, o.head, o.end, o.echo].join('|'); m.customProgramCacheKey = () => id; return m;
}
export const TRIPLANAR = `
uniform sampler2D uRock, uSand, uCoral;
vec3 triWeights(vec3 n){ vec3 w = pow(abs(n), vec3(4.)); return w / (w.x + w.y + w.z); }
vec4 tri(sampler2D t, vec3 p, vec3 w){ return texture2D(t, p.zy) * w.x + texture2D(t, p.xz) * w.y + texture2D(t, p.xy) * w.z; }
vec3 triNormal(sampler2D t, vec3 p, vec3 n, vec3 w, float k){ vec2 a = (texture2D(t, p.zy).rg * 2. - 1.) * k, b = (texture2D(t, p.xz).rg * 2. - 1.) * k, c = (texture2D(t, p.xy).rg * 2. - 1.) * k; return normalize(n + vec3(0., a.y, a.x) * w.x + vec3(b.x, 0., b.y) * w.y + vec3(c.x, c.y, 0.) * w.z); }
`;

export function makeBackdrop() {
  const make = (geo, vertex, fragment, extra = {}) => { const m = new THREE.Mesh(geo, new THREE.ShaderMaterial({ uniforms: { ...shared, ...(extra.uniforms || {}) }, vertexShader: vertex, fragmentShader: `varying vec3 vP;\n${WATER}\n${fragment}`, side: THREE.DoubleSide, depthWrite: false, fog: false, ...extra.params })); m.frustumCulled = false; return m; };
  const dome = make(new THREE.SphereGeometry(400, 24, 16), 'varying vec3 vP; void main(){ vP = (modelMatrix * vec4(position, 1.)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.); }', 'void main(){ gl_FragColor = vec4(waterGlow(cameraPosition, normalize(vP - cameraPosition)), 1.);\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}'); dome.renderOrder = -10;
  // The surface from below: bright sky inside the critical angle, a mirror of the reef outside it.
  const top = make(new THREE.PlaneGeometry(520, 520).rotateX(Math.PI / 2), 'varying vec3 vP; void main(){ vP = (modelMatrix * vec4(position, 1.)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vP, 1.); }', `
void main(){ vec3 v = normalize(vP - cameraPosition); float far = length(vP - cameraPosition); vec2 p = vP.xz; float calm = 1. / (1. + far * .02);
  vec2 g = vec2(0.); g += vec2(cos(p.x * .31 + uTime * .9 + sin(p.y * .17)), cos(p.y * .27 - uTime * .7)) * .10; g += vec2(cos(p.x * .9 + p.y * .5 + uTime * 1.6), cos(p.y * 1.1 - p.x * .4 + uTime * 1.3)) * .085;
  g += (texture2D(uCaustic, p * .06 + uTime * .012).rg - .24) * .6 * vec2(1., -.8) * calm; vec3 n = normalize(vec3(g.x, -1., g.y)); float c = clamp(dot(v, -n), 0., 1.);
  float window = smoothstep(.58, .74, c); vec3 r = refract(v, n, 1.33); float s = max(dot(normalize(r + 1e-4), SUNV), 0.);
  vec3 sky = (vec3(.30,.62,.72) + vec3(2.6,2.4,2.) * pow(s, 60.) + vec3(.9,.9,.75) * pow(s, 6.)) * mix(vec3(.03,.05,.11), mix(vec3(1.), vec3(1.5,.7,.5), uWarm), uDay);
  vec3 under = waterGlow(vec3(cameraPosition.x, -1., cameraPosition.z), vec3(v.x, -v.y, v.z)) * (.9 + g.x * 2.5); gl_FragColor = vec4(throughWater(mix(under, sky, window), vP), 1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`); top.renderOrder = -9;
  // Shafts: tall soft cards leaning along the sun, only near the light.
  const n = 26, quad = new THREE.PlaneGeometry(1, 1, 1, 6), geo = new THREE.InstancedBufferGeometry(); geo.index = quad.index; geo.setAttribute('position', quad.attributes.position); const seed = new Float32Array(n * 4); for (let i = 0; i < n * 4; i++) seed[i] = Math.abs(Math.sin(i * 91.7 + 3) * 43758.5) % 1; geo.setAttribute('seed', new THREE.InstancedBufferAttribute(seed, 4)); geo.instanceCount = n;
  const shafts = make(geo, `attribute vec4 seed; varying vec3 vP; varying vec2 vQ; varying float vA; uniform float uTime;
void main(){ vec3 sun = vec3(${SUN.map(v => v.toFixed(4)).join()}); vec2 cell = vec2(90.); vec2 at = (seed.xy - .5) * cell + vec2(uTime * .25, 0.); at = mod(at - cameraPosition.xz + cell * .5, cell) - cell * .5; vec3 base = vec3(at.x + cameraPosition.x, 0., at.y + cameraPosition.z);
  float len = 24. + seed.z * 14., w = 1.2 + seed.w * 3.6; vec3 c = base - sun * len * (.5 - position.y); vec3 side = normalize(cross(sun, c - cameraPosition)); vec3 p = c + side * position.x * w * (1. + (.5 - position.y) * .9);
  vP = p; vQ = vec2(position.x * 2., .5 - position.y); float d = length(p - cameraPosition); vA = smoothstep(46., 26., length(at)) * smoothstep(3., 13., d) * (.45 + .55 * sin(uTime * (.25 + seed.x * .5) + seed.y * 40.)); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,
  `varying vec2 vQ; varying float vA; void main(){ float a = pow(max(0., 1. - vQ.x * vQ.x), 2.) * smoothstep(0., .06, vQ.y) * pow(1. - vQ.y, 1.4) * max(vA, 0.) * .065 * uDay; gl_FragColor = vec4(mix(vec3(.55,.95,.9), vec3(1.,.72,.5), uWarm) * a * exp(cameraPosition.y * .045), 1.);\n#include <colorspace_fragment>\n}`, { params: { blending: THREE.AdditiveBlending, transparent: true } }); shafts.renderOrder = 8;
  const group = new THREE.Group(); group.add(dome, top, shafts); group.follow = c => { dome.position.copy(c.position); top.position.set(c.position.x, 0, c.position.z); shafts.visible = c.position.y > -42 && shared.uDay.value > 0.2; }; return group;
}
