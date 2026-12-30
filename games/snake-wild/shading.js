import * as THREE from 'three';
import { random, TAU } from './util.js';

// One set of uniforms is shared by every material: canopy light, wind, the trail the python presses
// into the plants, the hawk's shadow, and the cut-away that keeps foliage from covering the camera.
export const WORLD = 201.5625, GRID = 345, LEVEL = -.24; // the stream's surface
export const POOL = { x: 20, z: -32, r: 9.2 }; // the clear pool, off the stream and well outside the Classic clearing
// Three places further out. The stream springs from a waterfall and ends in a swamp; a great fig stands on its own roots in the west.
export const FALL = { x: 13.6, z: -72.8, top: 6.7 }; // foot of the falling water, and the height it falls from
export const SWAMP = { x: 3, z: 67, a: 19, b: 12.5 };
export const CAVE = { x: -66, z: -4, r: 7.2, door: .1, gap: .40, tall: 3.3, floor: .42, dome: 4.7 }; // a room under the roots; `door` faces the forest
CAVE.dx = CAVE.x + Math.cos(CAVE.door) * CAVE.r; CAVE.dz = CAVE.z + Math.sin(CAVE.door) * CAVE.r; CAVE.sx = CAVE.x - 3.6; CAVE.sz = CAVE.z + 2.6;
export const heightUv = (p) => `(${p} / ${WORLD.toFixed(4)} + .5) * (${GRID - 1}. / ${GRID}.) + .5 / ${GRID}.`; // where a point of the ground lies in uHeight
export const SUN = new THREE.Vector3(-.42, 1, .34).normalize();
export const shared = {
  uTime: { value: 0 }, uGobo: { value: null }, uSun: { value: SUN }, uHawk: { value: new THREE.Vector4(0, 0, 0, 0) }, uWing: { value: new THREE.Vector4(1, .3, 3.6, .06) },
  uTrail: { value: null }, uFocus: { value: new THREE.Vector3(0, 0, -1) }, uCut: { value: 0 }, uClear: { value: .93 }, uOpen: { value: 0 }, uGulp: { value: new THREE.Vector4() }, uGulpAt: { value: new THREE.Vector3() }, uHeight: { value: null }, uDapple: { value: 1 },
  uCover: { value: new THREE.Vector4(0, 0, 0, 0) }, uRain: { value: 0 }, uSoak: { value: 0 }, uMist: { value: 0 }, // weather.js
  uPond: { value: null }, uPondAt: { value: new THREE.Vector3(1e6, 1e6, 1) }, // moving water near the python
  uTracks: { value: null }, uTracksAt: { value: new THREE.Vector4(0, 0, 1, 0) }, // marks pressed into the ground; w: size of one texel, 0 for none
  uPools: { value: Array.from({ length: 6 }, () => new THREE.Vector3(0, 0, 0)) }
};

// Canopy: overlapping soft discs of sun (each one is a pinhole image of the sun), with leaf-edged gaps.
export function canopyTexture() {
  const n = 512, c = document.createElement('canvas'), g = c.getContext('2d'), rnd = random(5);
  c.width = c.height = n;
  g.fillStyle = '#000'; g.fillRect(0, 0, n, n);
  g.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 26; i++) {
    const cx = rnd() * n, cy = rnd() * n, spread = rnd.range(14, 58), count = 5 + rnd() * 22;
    for (let k = 0; k < count; k++) {
      const a = rnd() * TAU, d = Math.sqrt(rnd()) * spread, r = rnd.range(3, 15), v = rnd.range(.25, .8);
      for (const dx of [-n, 0, n]) for (const dy of [-n, 0, n]) {
        const x = cx + Math.cos(a) * d + dx, y = cy + Math.sin(a) * d + dy;
        if (x < -20 || y < -20 || x > n + 20 || y > n + 20) continue;
        const f = g.createRadialGradient(x, y, 0, x, y, r);
        f.addColorStop(0, `rgba(255,255,255,${v})`); f.addColorStop(.55, `rgba(255,255,255,${v * .8})`); f.addColorStop(1, 'rgba(255,255,255,0)');
        g.fillStyle = f; g.beginPath(); g.ellipse(x, y, r, r * .8, a, 0, TAU); g.fill();
      }
    }
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4;
  return t;
}

// Gusts cross the forest as slow fronts: plants, canopy light and shadows all answer to the same one.
const GUST = /* glsl */`
const vec2 jWind = vec2(.83, .56);
float jGust(vec2 p) { float a = dot(p, jWind), b = dot(p, vec2(-.56, .83)); return smoothstep(.15, 1., sin(a * .15 - uTime * .85 + sin(b * .13 + uTime * .19) * 1.3) * .6 + sin(a * .06 - uTime * .37 + b * .05) * .5); }`;
// What a length of water does to light: the stream is brown-green and thick, the pool clear and faintly blue.
export const MURK = /* glsl */`vec3 jMurk(vec3 c, float path, float clear, float lit) { vec3 keep = exp(-mix(vec3(1.75, 1.05, 2.0), vec3(.27, .082, .120), clear) * path); return c * keep + mix(vec3(.034, .046, .022), vec3(.013, .066, .056), clear) * lit * (1. - keep); }`;
const COMMON = /* glsl */`
uniform float uTime, uCut, uClear, uOpen, uDapple, uRain, uSoak, uMist; uniform vec4 uCover;${GUST} uniform sampler2D uGobo; uniform vec3 uSun, uFocus; uniform vec4 uHawk, uWing; uniform vec3 uPools[6];
vec3 jWorld() { return transpose(mat3(viewMatrix)) * (-vViewPosition - viewMatrix[3].xyz); }
float jHawk(vec2 p) {
  if (uHawk.w <= 0.) return 1.;
  vec2 d = p - uHawk.xy; float c = cos(uHawk.z), s = sin(uHawk.z);
  d = vec2(c * d.x - s * d.y, s * d.x + c * d.y) / uWing.z; float e = uWing.w, open = uWing.x, k = mix(.34, 1., open), x = abs(d.x) / k; if (dot(d, d) > 1.6) return 1.;
  // Its real outline: a straight leading edge with the wrist forward, fingers at the tips, and a tail that fans.
  float y = d.y + (1. - open) * x * .85, lead = .135 + .09 * smoothstep(0., .42, x) - .30 * smoothstep(.45, 1.05, x) * smoothstep(.45, 1.05, x), chord = .37 * (1. - .20 * smoothstep(.5, 1., x)), mid = lead - chord * .5;
  vec2 w = vec2(x - .40, y - .16); float slot = smoothstep(.30, .55, length(w)) * smoothstep(-.35, .15, w.x) * (.5 - .5 * cos(atan(w.y, w.x) * 23.)) * smoothstep(.10, .03, e);
  float wing = smoothstep(e, -e, abs(y - mid) - chord * .5) * smoothstep(1. + e, 1. - e, x + max(0., .10 - y) * .10) * (1. - .85 * slot);
  float body = smoothstep(e, -e, length((d - vec2(0., .03)) * vec2(1., .30)) - .085), fan = .05 + max(0., -d.y - .22) * mix(.12, .85, uWing.y);
  float tail = smoothstep(e, -e, max(abs(d.x) - fan, max(length(d - vec2(0., -.2)) - .43, d.y + .2)));
  return 1. - max(wing, max(body, tail)) * uHawk.w;
}
float jPool(vec2 p) { return 1. - smoothstep(${(POOL.r+.4).toFixed(2)}, ${(POOL.r+2.4).toFixed(2)}, length(p - vec2(${POOL.x.toFixed(2)}, ${POOL.z.toFixed(2)}))); }
${MURK}
// Daylight under the great fig: strong at the door, fading inward, and one shaft through the roof.
float jIn = -1.; // set to 1 on what faces the room, 0 on what faces out
float jCave(vec3 w) {
  if (jIn == 0.) return 1.; vec2 d = w.xz - vec2(${CAVE.x.toFixed(2)}, ${CAVE.z.toFixed(2)}); float r = length(d); if (jIn < 0. && r > ${(CAVE.r+.9).toFixed(2)}) return 1.;
  float q = r / ${CAVE.r.toFixed(2)}, roof = ${CAVE.floor.toFixed(2)} + ${CAVE.dome.toFixed(2)} * sqrt(max(0., 1. - q * q)); if (jIn < 0. && w.y > max(roof, 1.) + .55) return 1.;
  float door = length(w.xz - vec2(${CAVE.dx.toFixed(2)}, ${CAVE.dz.toFixed(2)})), day = max(exp(-max(0., door - 1.6) * .27), smoothstep(${(CAVE.r-.6).toFixed(2)}, ${(CAVE.r+.7).toFixed(2)}, r) * step(door, 3.4));
  vec2 s = w.xz - uSun.xz / uSun.y * (w.y - ${CAVE.floor.toFixed(2)}) - vec2(${CAVE.sx.toFixed(2)}, ${CAVE.sz.toFixed(2)}); return mix(.17, 1., day) + 2.3 * uDapple * smoothstep(.95, .35, length(s)) + .20 * exp(-dot(s, s) * .16);
}
float jSwamp(vec2 p) { vec2 d = (p - vec2(${SWAMP.x.toFixed(1)}, ${SWAMP.z.toFixed(1)})) / vec2(${SWAMP.a.toFixed(1)}, ${SWAMP.b.toFixed(1)}); return 1. - smoothstep(.98, 1.32, length(d)); }
float jDapple(vec3 w) {
  vec2 p = w.xz - uSun.xz / uSun.y * w.y;
  vec2 sway = vec2(sin(uTime * .42 + p.y * .06), cos(uTime * .31 + p.x * .05)) * .32 + jWind * jGust(p) * .55;
  float a = texture2D(uGobo, (p + sway) / 38.).r, b = texture2D(uGobo, (p.yx - sway * 1.7) / 61. + .37).r;
  float d = smoothstep(.10, .62, a * .75 + b * .6);
  // A break in the canopy keeps prey readable without drawing a marker on it.
  for (int i = 0; i < 6; i++) d = max(d, uPools[i].z * smoothstep(1.5, .45, length(w.xz - uPools[i].xy + sway * .3)));
  d = max(d, .62 * jPool(w.xz)); // the canopy stands open over the pool
  return mix(1., mix(.16, 1.5, d), uDapple) * jHawk(p);
}
uniform sampler2D uPond; uniform vec3 uPondAt;
vec3 jPond(vec2 p) { vec2 u = (p - uPondAt.xy) / uPondAt.z; float k = smoothstep(.5, .42, max(abs(u.x), abs(u.y))); vec4 t = texture2D(uPond, u + .5); return k > 0. ? t.xyw * k : vec3(0.); }
vec2 jSwell(vec2 p) { float t = uTime; return vec2(sin(p.y * 3.1 - t * 1.9 + sin(p.x * 2.3 + t)) + .6 * sin(p.x * 5.3 + p.y * 2.1 - t * 2.7), cos(p.x * 2.7 + p.y * 1.4 - t * 1.6) + .6 * sin(p.y * 6.1 - t * 3.1)); }
// Net of light focused by the surface onto whatever lies below it.
float jCaustic(vec2 p) {
  p = mod(p * 1.9, 6.2831853) - 250.; vec2 i = p; float c = 1.;
  for (int n = 0; n < 3; n++) { float t = uTime * .8 * (1. - 3.5 / float(n + 1)); i = p + vec2(cos(t - i.x) + sin(t + i.y), sin(t - i.y) + cos(t + i.x)); c += 1. / length(vec2(p.x / (sin(i.x + t) * 200.), p.y / (cos(i.y + t) * 200.))); }
  c = 1.17 - pow(c / 3., 1.4); return min(pow(abs(c), 7.), 1.6);
}
float jHash(vec2 c) { return fract(sin(dot(c, vec2(12.9898, 78.233))) * 43758.5453); }
float jCloud(vec2 p) { float s = 0., a = .6; for (int n = 0; n < 2; n++) { vec2 c = floor(p), f = p - c; f = f * f * (3. - 2. * f); s += a * mix(mix(jHash(c), jHash(c + vec2(1., 0.)), f.x), mix(jHash(c + vec2(0., 1.)), jHash(c + 1.), f.x), f.y); p = mat2(.8, -.6, .6, .8) * p * 2.3 + 5.2; a = .4; } return s; }
// Rings where raindrops meet standing water: two scattered layers, each drop in a new place every time.
vec2 jRings(vec2 p) {
  vec2 sum = vec2(0.);
  for (int n = 0; n < 2; n++) { vec2 q = p * (n == 0 ? 2.1 : 3.3) + float(n) * 7.3, c = floor(q); float h = fract(sin(dot(c, vec2(12.9898, 78.233))) * 43758.5453), t = uTime * (.9 + h * .5) + h * 9.; float k = floor(t); t -= k;
    vec2 o = q - c - .5 - (vec2(fract(sin(k * 7.1 + h * 91.) * 437.5), fract(sin(k * 3.7 + h * 57.) * 731.3)) - .5) * .44; float d = length(o), r = d - t * .30; sum += o / max(d, .02) * sin(r * 60.) * smoothstep(.075, .0, abs(r)) * (1. - t) * (1. - t); }
  return sum;
}
float jDither(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(.06711056, .00583715)))); }
`;
const LIGHTS = THREE.ShaderChunk.lights_fragment_begin.replace(
  'getDirectionalLightInfo( directionalLight, directLight );',
  'getDirectionalLightInfo( directionalLight, directLight ); directLight.color *= jSunlight;');

// o: { sway, leaf, cut, tag, uniforms, vertexHead, vertex, fragmentHead, color, normal, rough, end }
// Animals out in the rain: how much darker their coat turns, how glossy, and how large the drops are that stand on it, in the measure each was modelled in (0 where the skin has no such measure).
const COATS = { frog: [.60, .06, 60], rat: [.50, .34, 0], tail: [.72, .22, 0], lizard: [.50, .09, 110], bird: [.56, .26, 0], hawk: [.56, .28, 0], deer: [.50, .36, 0], monkey: [.52, .34, 0], crab: [.66, .10, 120], feather: [.58, .26, 0], croc: [.66, .16, 110], turtle: [.70, .14, 260], giant: [.80, .24, 300], python: [.80, .13, 0], head: [.80, .13, 0], moult: [.86, .16, 0] };
export function jungle(material, o = {}) {
  const coat = COATS[o.tag];
  const patch = (shader, shadowPass) => {
    Object.assign(shader.uniforms, shared, o.uniforms);
    const plant = o.sway ? /* glsl */`
      #ifdef USE_INSTANCING
        vec3 jo = instanceMatrix[3].xyz; float js = length(instanceMatrix[0].xyz);
      #else
        vec3 jo = jOrigin; float js = 1.;
      #endif
      vec4 jw = vec4(transformed, 1.);
      #ifdef USE_INSTANCING
        jw = instanceMatrix * jw;
      #endif
      float jh = max(0., jw.y - jo.y), jt = uTime + jo.x * .7 + jo.z * .53;
      float jg = jGust(jo.xz);
      vec3 jp = vec3(sin(jt * 1.1) + .45 * sin(jt * 2.7 + jh), 0., cos(jt * .9) + .4 * sin(jt * 3.1 + jh)) * jh * ${o.sway.toFixed(3)} * (.6 + .9 * jg);
      jp.xz += jWind * jg * jh * ${(o.sway * 2.4).toFixed(3)};
      // Each leaf trembles on its own, most at the tips and when the wind is up.
      jp += vec3(sin(uTime * 6.3 + dot(jw.xyz, vec3(4.1, 2.3, 3.7))), .8 * sin(uTime * 7.9 + dot(jw.xyz, vec3(3.1, 1.7, 4.9))), cos(uTime * 5.7 + dot(jw.xyz, vec3(2.9, 3.3, 4.3)))) * min(jh, 2.) * (.15 + jg) * ${Math.min(.011, o.sway * .32).toFixed(4)};
      // Drops knock the leaves down one after another; each springs back up.
      if (uRain > 0.) { float a = sin(atan(jw.z - jo.z, jw.x - jo.x) * 2. + jo.x * 5.) * .8 + jo.z * 3.3, q = fract(uTime * .62 + a); jp.y -= uRain * exp(-q * 6.) * sin(q * 24.) * min(jh, 1.2) * smoothstep(.0, .5, length(jw.xz - jo.xz)) * .055; }
      vec4 jtr = texture2D(uTrail, jw.xz / ${WORLD.toFixed(4)} + .5);
      float jb = jtr.b * smoothstep(.05, .5, jh); jb += jb * (1. - jb) * .4 * sin(uTime * 8.5 + jo.x * 3. + jo.z * 2.); // springs back with a quiver
      jp.xz += (jtr.rg * 2. - 1.) * jb * min(jh, 1.6) * .95; jp.y -= jb * min(jh, 1.4) * .5;
      #ifdef USE_INSTANCING
        jp = (transpose(mat3(instanceMatrix)) * jp) / (js * js);
      #endif
      transformed += jp;` : '';
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', `#include <common>\nuniform float uTime, uRain; uniform sampler2D uTrail, uHeight; vec3 jOrigin = vec3(0.);\n${GUST}\n${o.vertexHead || ''}`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>\n${o.vertex || ''}\n${plant}`);
    if (shadowPass) return;
    if (o.vertexNormal) shader.vertexShader = shader.vertexShader.replace('#include <beginnormal_vertex>', `#include <beginnormal_vertex>\n${o.vertexNormal}`);
    let f = shader.fragmentShader
      .replace('#include <common>', `#include <common>\n${o.fragmentHead || ''}`)
      .replace('void main() {', `${COMMON}\nvoid main() {`)
      .replace('#include <lights_fragment_begin>', `float jSunlight = jDapple(jWorld());\n${LIGHTS}`);
    if (/^(hawk|feather)$/.test(o.tag)) f = f.replace('if (uHawk.w <= 0.) return 1.;', 'return 1.;'); // it does not stand in its own shadow
    // Prey already inside the snake's mouth is out of sight.
    if (o.gulp) f = f.replace('void main() {', 'uniform vec4 uGulp; uniform vec3 uGulpAt;\nvoid main() {').replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>
      if (uGulp.w > 0.) { vec3 gv = jWorld() - uGulpAt; float gd = dot(gv, uGulp.xyz); if (gd > 0. && length(gv - uGulp.xyz * gd) < .75 && gd < 2.) discard; if (length(gv) < .8) diffuseColor.rgb *= mix(.16, 1., smoothstep(-.02, -.30, gd)); }`);
    if (o.cut) f = f.replace('#include <clipping_planes_fragment>', /* glsl */`#include <clipping_planes_fragment>
      { vec3 v = -vViewPosition; float along = dot(v, uFocus) / dot(uFocus, uFocus);
        float keep = smoothstep(1.2, 3.4, length(v));
        ${o.tag === 'log' ? '// lying logs are too low to hide anything, and a turtle may be sitting on one\n        if (false)' : 'if (along < uClear)'} keep = min(keep, mix(1., smoothstep(mix(.9, 1.7, uOpen), mix(2.6, 2.5, uOpen), length(v - uFocus * along)), uCut));
        if (keep < .98 && jDither(gl_FragCoord.xy) > keep) discard; }`);
    // Rain soaks in and darkens what is porous, glosses the leaves, and stands in shallow puddles on level ground.
    const soak = /^(ground|rock|log|stump|bark|litter|vine|root)/.test(o.tag) ? '.56' : /^(fern|leaves|crown|grass|drift)/.test(o.tag) ? '.84' : '';
    const wetColor = soak ? `diffuseColor.rgb *= mix(1., ${soak}, uSoak);${o.tag === 'ground' ? /* glsl */`
      if (uSoak > 0.) { vec3 w = jWorld(); float level = step(1., jCave(w)) * smoothstep(.965, .99, dot(normalize(vNormal), normalize(viewMatrix[1].xyz))); jPuddle = smoothstep(.64, .74, jCloud(w.xz * .55 + 3.7) + (.12 - dot(diffuseColor.rgb, vec3(.5))) * .9) * level * smoothstep(.02, .10, w.y - ${LEVEL}) * smoothstep(.35, .9, uSoak); vec2 ring = uRain > 0. ? jRings(w.xz) * uRain : vec2(0.);
        // Clear water over the leaves, with a broken reflection of canopy and sky that strengthens at a glance.
        vec3 look = normalize(cameraPosition - w); float graze = pow(1. - max(0., look.y), 2.5), gap = smoothstep(.42, .72, jCloud((w.xz - look.xz / max(.25, look.y) * 5. + ring * .5) * vec2(.9, .55)));
        diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * .6 + vec3(.050, .066, .060) * ((.12 + .9 * graze) * (.25 + gap) + max(0., dot(ring, vec2(.75, .65))) * .55), jPuddle); }` : ''}` : '';
    const wetRough = /^(fern|leaves|crown)/.test(o.tag) ? 'roughnessFactor = mix(roughnessFactor, .2, uSoak);' : soak ? `roughnessFactor = mix(roughnessFactor, ${o.tag === 'ground' ? '.55' : '.42'}, uSoak * .9);${o.tag === 'ground' ? ' roughnessFactor = mix(roughnessFactor, .07, jPuddle);' : ''}` : '';
    if (o.tag === 'ground') f = f.replace('void main() {', 'float jPuddle = 0.;\nvoid main() {');
    if (o.color || wetColor) f = f.replace('#include <map_fragment>', `#include <map_fragment>\n${o.color || ''}\n${wetColor}`);
    if (o.normal) f = f.replace('#include <normal_fragment_maps>', o.normal + (o.tag === 'ground' ? /* glsl */`
      if (jPuddle > 0.) { vec2 r = uRain > 0. ? jRings(jWorld().xz) * uRain * .5 : vec2(0.); normal = normalize(mix(normal, (viewMatrix * vec4(-r.x, 1., -r.y, 0.)).xyz, jPuddle * .94)); }` : ''));
    // Rain runs off the back and leaves the belly drier; it stands in drops and trickles down the sides.
    const rest = coat && coat[2], skinWet = coat ? /* glsl */`
      if (uSoak > 0.) { vec3 up = transpose(mat3(viewMatrix)) * normalize(vNormal); jDamp = uSoak * mix(.45, 1., smoothstep(-.55, .30, up.y))${o.vertexHead && o.vertexHead.includes('vKind') ? ' * (vKind.x > .5 && vKind.x < 1.5 ? 0. : 1.)' : ''};
        ${rest ? `if (jDamp > .0) { float near = aFine(${(rest * 1.6).toFixed(0)}.); vec3 q = vRest * ${rest}., c = floor(q); float h = aHash(c), r = mix(.16, .44, fract(h * 37.)); vec3 d = fract(q) - .5 - (vec3(fract(h * 57.), fract(h * 113.), fract(h * 91.)) - .5) * .5; jDrop = step(.42, h) * smoothstep(r, r * .1, length(d)) * near;
          float side = 1. - abs(up.y), w = aNoise(vec3(vRest.x * ${(rest * .5).toFixed(1)}, vRest.y * ${(rest * .10).toFixed(1)} + uTime * .8, vRest.z * ${(rest * .5).toFixed(1)})); jRun = smoothstep(.55, .85, w) * smoothstep(.35, .8, side) * uSoak * aFine(${(rest * .6).toFixed(0)}.); }` : ''}
        diffuseColor.rgb *= mix(1., ${coat[0]}, jDamp) * (1. - .16 * jRun); roughnessFactor = mix(roughnessFactor, min(roughnessFactor, ${coat[1]}), jDamp); roughnessFactor = mix(roughnessFactor, .05, max(jDrop, jRun * .8) * jDamp); }` : '';
    if (coat) f = f.replace('void main() {', 'float jDamp = 0., jDrop = 0., jRun = 0.;\nvoid main() {');
    if (rest) f = f.replace('float jSunlight = jDapple(jWorld());', `if (jDamp > 0.) normal = aBump(normal, (jDrop * ${(.35 / rest).toFixed(5)} + jRun * ${(.05 / rest).toFixed(5)}) * jDamp * ${o.tag === 'giant' ? '3.2' : o.tag === 'croc' ? '1.4' : '1.'});\nfloat jSunlight = jDapple(jWorld());`);
    if (o.rough || wetRough || skinWet) f = f.replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>\n${o.rough || ''}\n${wetRough}\n${skinWet}`);
    // Morning mist lies low, thickest over the stream, and drifts in banks.
    f = f.replace('#include <fog_fragment>', /* glsl */`#include <fog_fragment>
      #ifdef USE_FOG
      if (uMist > 0. && cameraPosition.y > ${LEVEL}) { vec3 w = jWorld(); float bank = jCloud(w.xz * .115 + uTime * vec2(.075, .05)); float m = uMist * exp(-max(0., w.y + .1) * .62) * (1. - exp(-max(0., vFogDepth - 3.) * .055)) * (.30 + .95 * smoothstep(.28, .78, bank)); m = min(m, .82);
        gl_FragColor = mix(gl_FragColor, vec4(fogColor * 1.12 + .05, 1.), m); }${o.tag === 'water-swamp' ? ' gl_FragColor *= mix(1., smoothstep(0., .11, jDepth), smoothstep(54., 58., jWorld().z)); // still water thins to nothing on the mud\n' : ''}
      #endif`);
    const glow = o.leaf ? /* glsl */`
      { float through = max(0., dot(-normal, directLight.direction)); float look = pow(max(0., dot(normalize(-vViewPosition), directLight.direction)), 3.);
        reflectedLight.directDiffuse += diffuseColor.rgb * vec3(1.05, 1.25, .35) * directLight.color * (through * .34 + look * .12) * ${o.leaf.toFixed(2)}; }` : '';
    // The hawk's shadow is the warning, so it dims sky light as well as sun; otherwise it would vanish in the shade.
    if (!/^(water|pool)/.test(o.tag)) f = f.replace('#include <opaque_fragment>', `{ vec3 jw = jWorld(); float jsub = ${LEVEL.toFixed(2)} - jw.y;
      float below = ${LEVEL.toFixed(2)} - cameraPosition.y; vec3 to = cameraPosition - jw;
      if (jsub > 0. && jsub < 4.5) { // under water: light nets, then the water swallowing what is deep
        float clear = jPool(jw.xz), path = below > 0. ? length(to) : jsub * (1. + length(to) / max(.3, to.y)) * .62;
        outgoingLight *= 1. + jCaustic((jw.xz + jSwell(jw.xz) * .02 + jPond(jw.xz).xy * .25 - uSun.xz * jsub) * mix(1., .62, clear)) * (.18 + jSunlight * 1.3) * smoothstep(0., .12, jsub) * exp(-jsub * mix(.9, .16, clear)) * ${o.tag === 'ground' || o.tag === 'rock' ? '1.' : 'mix(1., .3, clear)'};
        outgoingLight = jMurk(outgoingLight, path, clear, .45 + .55 * jSunlight);${o.tag === 'ground' ? ' outgoingLight *= mix(1., mix(.62, 1., smoothstep(0., .34, jsub)), smoothstep(54., 58., jw.z));' : ''} }
      else if (below > 0.) outgoingLight = jMurk(outgoingLight, length(to) * min(1., below / max(.01, below - jsub)), 1., .85);
      else outgoingLight *= mix(${o.tag === 'ground' || o.tag === 'rock' ? '.62' : '1.'}, 1., smoothstep(-.02, .24, -jsub - .02 * sin(uTime * 1.15 + jw.z * .9)));
      ${o.tag.startsWith('fig-wall') ? 'jIn = gl_FrontFacing ? 0. : 1.;' : o.tag.startsWith('fig.') ? 'jIn = length(jw.xz - vec2(' + CAVE.x.toFixed(2) + ', ' + CAVE.z.toFixed(2) + ')) > ' + (CAVE.r * .955).toFixed(2) + ' || jw.y > 2.4 ? 0. : 1.;' : ''}
      outgoingLight *= mix(1., jHawk(jw.xz - uSun.xz / uSun.y * jw.y), .88) * jCave(jw);
      // While a hawk is about, sun breaks through onto the nearest thicket that hides the python.
      if (uCover.w > 0.) { float d = length(jw.xz - uCover.xy) / uCover.z; outgoingLight += (diffuseColor.rgb * 1.5 + vec3(.012, .02, .004)) * vec3(1., .95, .45) * uCover.w * (1. - smoothstep(.45, 1.15, d)) * (.62 + .38 * sin(uTime * 4.2)); } }\n#include <opaque_fragment>`);
    f = f.replace('#include <lights_fragment_end>', `#include <lights_fragment_end>\n${glow}\n${o.end || ''}`);
    shader.fragmentShader = f;
  };
  material.onBeforeCompile = (s) => patch(s, false);
  const key = `jungle-${o.tag || ''}-${o.sway || 0}-${o.leaf || 0}-${o.cut ? 1 : 0}`;
  material.customProgramCacheKey = () => key;
  if (o.sway || o.vertex) {
    const depth = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: material.map, alphaTest: material.alphaTest, side: material.side });
    depth.onBeforeCompile = (s) => patch(s, true);
    depth.customProgramCacheKey = () => key + '-depth';
    material.userData.depth = depth;
  }
  return material;
}

// The pressed-down trail: direction in RG, strength in B, over the whole world.
export class Trail {
  constructor(n = GRID - 1) {
    this.n = n; this.data = new Uint8Array(n * n * 4);
    for (let i = 0; i < n * n; i++) { this.data[i * 4] = this.data[i * 4 + 1] = 128; }
    this.level = new Float32Array(n * n);
    this.live = new Set();
    this.texture = new THREE.DataTexture(this.data, n, n, THREE.RGBAFormat);
    this.texture.minFilter = this.texture.magFilter = THREE.LinearFilter; this.texture.needsUpdate = true;
    shared.uTrail.value = this.texture;
  }
  press(x, z, radius, strength) {
    const n = this.n, k = n / WORLD, cx = (x / WORLD + .5) * n - .5, cz = (z / WORLD + .5) * n - .5, r = radius * k;
    for (let j = Math.max(0, Math.ceil(cz - r)); j <= Math.min(n - 1, cz + r); j++) for (let i = Math.max(0, Math.ceil(cx - r)); i <= Math.min(n - 1, cx + r); i++) {
      const dx = i - cx, dz = j - cz, d = Math.hypot(dx, dz) / r;
      if (d >= 1) continue;
      const at = j * n + i, v = strength * (1 - d * d);
      if (v < this.level[at]) continue;
      this.level[at] = v; this.live.add(at);
      const l = Math.hypot(dx, dz) || 1;
      this.data[at * 4] = 128 + dx / l * 120; this.data[at * 4 + 1] = 128 + dz / l * 120; this.data[at * 4 + 2] = v * 255;
    }
  }
  update(dt) {
    if (!this.live.size) return;
    const keep = Math.exp(-dt * .55);
    for (const at of this.live) {
      const v = this.level[at] *= keep;
      if (v < .012) { this.level[at] = 0; this.live.delete(at); }
      this.data[at * 4 + 2] = this.level[at] * 255;
    }
    this.texture.needsUpdate = true;
  }
  clear() { this.live.clear(); this.level.fill(0); for (let i = 0; i < this.level.length; i++) this.data[i * 4 + 2] = 0; this.texture.needsUpdate = true; }
}
