// Sky, sun, air and materials. Day, sunset and night were rendered offline from this same site and are blended here.
import * as THREE from 'three';

// The picture's contrast curve, added inside the standard film response.
const T = 'tonemapping_pars_fragment';
THREE.ShaderChunk[T] = THREE.ShaderChunk[T].replace('color = agxDefaultContrastApprox( color );', 'color = agxDefaultContrastApprox( color ); { color = pow(max(color, 0.0), vec3(1.22)) * 1.05; float g = dot(color, vec3(0.2126, 0.7152, 0.0722)); color = mix(vec3(g), color, 1.24); color = max(color, 0.0); }');

export const U = { // shared by every material
  uNight: {value: 0}, uTime: {value: 0}, uWave: {value: new THREE.Vector2(-99, 0)}, uHaze: {value: new THREE.Color()}, uGlow: {value: new THREE.Color()}, uSunDir: {value: new THREE.Vector3(0, 1, 0)}, uAir: {value: 0.00088},
  uCol: {value: null}, uNor: {value: null}, uShade: {value: null}, uShadeM: {value: new THREE.Matrix4()}, uLoad: {value: new THREE.Vector4(0, 0, 0, 0)}, uLoadY: {value: 999}, uFlash: {value: 0}, uCity: {value: new THREE.Vector2(0, 0)},
};
const AIR = 'uniform vec3 uHaze, uGlow, uSunDir; uniform float uAir;';
// Distance fades into the sky's own horizon colour, warmer toward the sun, thinner higher up.
const FOG = `{ vec3 ray = vW - cameraPosition; float dist = length(ray); vec3 r = ray / dist; float dens = uAir * exp(-max(0.0, (vW.y + cameraPosition.y) * 0.5) * 0.006); float f = 1.0 - exp(-dist * dens); float s = pow(max(0.0, dot(r, uSunDir)), 6.0); gl_FragColor.rgb = mix(gl_FragColor.rgb, uHaze + uGlow * s, f); }`;
const airy = (sh) => {
  Object.assign(sh.uniforms, U);
  sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vW;').replace('#include <project_vertex>', '#include <project_vertex>\n{ vec4 w4 = vec4(transformed, 1.0);\n#ifdef USE_INSTANCING\nw4 = instanceMatrix * w4;\n#endif\nvW = (modelMatrix * w4).xyz; }');
  sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vW; ${AIR}`).replace('#include <opaque_fragment>', `#include <opaque_fragment>\n${FOG}`);
};
// Sun shadow over the whole city, drawn once for each position of the sun.
const CITYSUN = 'uniform highp sampler2D uShade; uniform mat4 uShadeM; float citySun(vec3 w, vec3 n) { vec4 q = uShadeM * vec4(w + n * 0.5, 1.0); vec3 s = q.xyz * 0.5 + 0.5; if (s.x < 0.0 || s.x > 1.0 || s.y < 0.0 || s.y > 1.0) return 1.0; vec2 px = 1.0 / vec2(textureSize(uShade, 0)); vec2 f = fract(s.xy / px - 0.5); vec2 b = (floor(s.xy / px - 0.5) + 0.5) * px; float z = s.z - 0.0009; vec4 t = vec4(step(z, texture2D(uShade, b).r), step(z, texture2D(uShade, b + vec2(px.x, 0.0)).r), step(z, texture2D(uShade, b + vec2(0.0, px.y)).r), step(z, texture2D(uShade, b + px).r)); return mix(mix(t.x, t.y, f.x), mix(t.z, t.w, f.x), f.y); }';
const LIGHTS = () => THREE.ShaderChunk.lights_fragment_begin.replace('getDirectionalLightInfo( directionalLight, directLight );', 'getDirectionalLightInfo( directionalLight, directLight ); directLight.color *= sunShade;');

const shared = (m, key, fn) => { m.onBeforeCompile = (sh) => { airy(sh); fn(sh); }; m.customProgramCacheKey = () => key; return m; };

/* near things: concrete, steel, timber and glass from one texture stack */
export const siteMaterial = (opts = {}) => shared(new THREE.MeshStandardMaterial({vertexColors: true, roughness: 1, metalness: 1, ...opts}), `site${JSON.stringify(opts)}`, (sh) => {
  sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 aMat; flat varying vec4 vMat; varying vec2 vU; varying vec3 vN2;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvMat = aMat; vU = uv;').replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\n{ vec3 q = objectNormal;\n#ifdef USE_INSTANCING\nq = mat3(instanceMatrix) * q;\n#endif\nvN2 = mat3(modelMatrix) * q; }').replace('#include <uv_pars_vertex>', '');
  sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>
precision highp sampler2DArray; uniform sampler2DArray uCol, uNor; flat varying vec4 vMat; varying vec2 vU; varying vec3 vN2;
uniform float uNight, uTime, uLoadY, uFlash; uniform vec2 uWave; uniform vec4 uLoad; vec3 gTex; vec4 gInfo; float gLay;
float h21(vec2 p) { p = fract(p * vec2(123.34, 345.45)); p += dot(p, p + 34.345); return fract(p.x * p.y); }`)
    .replace('#include <color_fragment>', `gLay = floor(vMat.x + 0.5); vec3 glow = vec3(0.0); float rough = vMat.y, metal = vMat.z; gTex = vec3(0.5, 0.5, 0.7);
diffuseColor.rgb = vColor;
if (gLay < 5.5) { float sc = gLay < 0.5 ? 0.333 : gLay < 1.5 ? 0.41667 : gLay < 2.5 ? 0.6667 : gLay < 3.5 ? 1.6667 : gLay < 4.5 ? 0.41667 : 0.16667; vec2 q = vU * sc + vMat.w * vec2(0.37, 0.61);
  vec3 c = texture(uCol, vec3(q, gLay)).rgb; gTex = texture(uNor, vec3(q, gLay)).rgb; c = c * c * 4.6; if (gLay < 1.5) { float big = texture(uCol, vec3(vU * 0.071 + vMat.w * 0.13, 0.0)).g; c *= 0.55 + big * 0.95; } diffuseColor.rgb *= c; rough *= gTex.b; if (gLay > 1.5 && gLay < 2.5 && c.r < 0.35) metal *= 0.3; }
else if (gLay < 6.5) { // glass: a dark room behind, lit at night
  vec2 cell = floor(vU / vec2(1.5, 3.4)); float h = h21(cell + vMat.w * 17.0); float on = step(0.42, h) * uNight; vec2 f = fract(vU / vec2(1.5, 3.4)); vec3 warm = mix(vec3(1.0, 0.62, 0.30), vec3(1.0, 0.80, 0.55), fract(h * 7.0)); float drape = smoothstep(0.24, 0.26, abs(f.x - 0.5)) * step(0.7, fract(h * 13.0)); glow = warm * on * (0.55 + 0.6 * f.y) * (1.0 - 0.45 * drape) * 1.5; float w = exp(-abs(vW.y - uWave.x) * 0.55) * uWave.y; glow += vec3(1.0, 0.72, 0.32) * w * 3.2; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.30, 0.28, 0.25), drape * 0.5); rough = 0.06; }
else if (gLay < 7.5) glow = vColor * (0.4 + 9.0 * uNight);
else if (gLay < 8.5) glow = vColor * (1.0 + 9.0 * step(0.55, fract(uTime * 0.7)));
else { float w = exp(-abs(vW.y - uWave.x) * 0.5) * uWave.y; glow = vColor * (0.55 + 1.5 * uNight + 5.0 * w); }`)
    .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = clamp(rough, 0.04, 1.0);').replace('#include <metalnessmap_fragment>', 'float metalnessFactor = metal;')
    .replace('#include <normal_fragment_maps>', `if (gLay < 5.5) { vec3 dpx = dFdx(-vViewPosition), dpy = dFdy(-vViewPosition); vec2 dux = dFdx(vU), duy = dFdy(vU); vec3 t1 = cross(dpy, normal), t2 = cross(normal, dpx); vec3 tt = t1 * dux.x + t2 * duy.x, bb = t1 * dux.y + t2 * duy.y; float inv = inversesqrt(max(max(dot(tt, tt), dot(bb, bb)), 1e-12)); vec2 nn = (gTex.rg * 2.0 - 1.0) * 1.1; normal = normalize(tt * inv * nn.x + bb * inv * nn.y + normal); }`)
    .replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance += glow;')
    .replace('#include <aomap_fragment>', `{ // the hanging floor shuts out part of the sky; undersides see little of it
  vec3 wn = normalize(vN2); float ao = 1.0; float up = uLoadY - vW.y; if (up > 0.02) { vec2 d = max(abs(vW.xz - uLoad.xy) - uLoad.zw, 0.0); float far = length(d); ao *= 1.0 - 0.72 * max(0.0, wn.y * 0.6 + 0.4) * exp(-far / (0.5 + up * 0.8)) / (1.0 + up * 0.10); }
  ao *= mix(1.0, 0.55, max(0.0, -wn.y)); reflectedLight.indirectDiffuse *= ao; reflectedLight.indirectSpecular *= ao; }`);
});

/* city and yard */
export const cityMaterial = () => shared(new THREE.MeshStandardMaterial({vertexColors: true, roughness: 1, metalness: 1}), 'city', (sh) => {
  sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute vec2 aKind; flat varying vec2 vKind; varying vec2 vU; varying vec3 vN2;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvKind = aKind; vU = uv;').replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\nvN2 = objectNormal;');
  sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>
precision highp sampler2DArray; uniform sampler2DArray uCol; flat varying vec2 vKind; varying vec2 vU; varying vec3 vN2; uniform float uNight; uniform vec2 uCity; ${CITYSUN} float sunShade = 1.0;
float h21(vec2 p) { p = fract(p * vec2(123.34, 345.45)); p += dot(p, p + 34.345); return fract(p.x * p.y); }
float band(float x, float half_, float w) { return smoothstep(-w, w, half_ - abs(x)); }`)
    .replace('#include <color_fragment>', `vec3 wn = normalize(vN2); sunShade = citySun(vW, wn); vec3 glow = vec3(0.0); float rough = 0.85, metal = 0.0, occ = 1.0; diffuseColor.rgb = vColor; float code = floor(vKind.x + 0.5); float lay = floor(code / 16.0); float kind = code - lay * 16.0;
if (kind > 0.5 && kind < 3.5) {
  vec2 cell = kind < 1.5 ? vec2(3.2, 3.3) : kind < 2.5 ? vec2(1.8, 3.5) : vec2(4.4, 3.2); vec2 open_ = kind < 1.5 ? vec2(0.26, 0.275) : kind < 2.5 ? vec2(0.41, 0.35) : vec2(0.33, 0.24);
  vec2 g = vU / cell; vec2 id = floor(g); vec2 f = fract(g) - vec2(0.5, 0.52); vec2 w = max(fwidth(g), 1e-4); float dist = length(vW - cameraPosition);
  vec3 ray = normalize(vW - cameraPosition); vec3 tx = normalize(vec3(wn.z, 0.0, -wn.x)); float into = max(0.12, -dot(ray, wn)); vec2 par = vec2(dot(ray, tx), ray.y) / into * 0.28 / cell; par *= smoothstep(260.0, 60.0, dist); // the wall's thickness
  float win = band(f.x, open_.x, w.x) * band(f.y, open_.y, w.y); vec2 fi = f + par; float pane = band(fi.x, open_.x, w.x) * band(fi.y, open_.y, w.y) * win; float reveal = win - pane;
  float mull = kind > 1.5 ? 0.0 : band(fi.x, 0.012, w.x) * pane; float r = h21(id + vKind.y * 3.17), r2 = fract(r * 57.3);
  float dirt = texture(uCol, vec3(vU * 0.045 + vKind.y * 0.17, 0.0)).g; float fall = texture(uCol, vec3(vU * vec2(0.09, 0.05), 1.0)).g; vec3 wall = vColor * (0.45 + dirt * 1.1) * (0.6 + fall * 0.8); float sill = band(f.y + open_.y + 0.025, 0.018, w.y) * band(f.x, open_.x + 0.03, w.x) * (1.0 - win); wall *= 1.0 + 0.30 * sill;
  vec3 room = mix(vec3(0.030, 0.038, 0.044), vec3(0.20, 0.19, 0.17), step(0.62, r2) * smoothstep(-open_.y, open_.y, fi.y + (r - 0.35))); 
  diffuseColor.rgb = mix(mix(wall, wall * 0.62, reveal), room, pane * (1.0 - mull * 0.8)); rough = mix(0.88, 0.10, pane); metal = 0.0; occ = 1.0 - 0.35 * reveal; sunShade *= 1.0 - reveal * 0.6;
  float lit = step(0.66, r) * step(fract(vKind.y * 0.37), 0.9); vec3 warm = mix(vec3(1.0, 0.56, 0.24), vec3(0.92, 0.86, 0.72), step(0.55, r2)); glow = warm * lit * pane * uNight * (0.35 + 1.5 * r2 * r2) * (0.65 + 0.7 * smoothstep(-open_.y, open_.y, fi.y));
  float ring = length(vW.xz) - uCity.x; glow += vec3(1.0, 0.66, 0.28) * pane * uCity.y * (ring > 0.0 ? exp(-ring * 0.09) : exp(ring * 0.022)) * (0.4 + r) * (1.6 - uNight * 0.6);
} else {
  vec3 c = mix(texture(uCol, vec3(vU * (lay > 4.5 ? 0.12 : lay > 1.5 && lay < 2.5 ? 0.5 : 0.21), lay)).rgb, texture(uCol, vec3(mat2(0.8, 0.6, -0.6, 0.8) * vU * 0.083, lay)).rgb, 0.5); c = mix(vec3(0.5), c, lay > 4.5 ? 1.0 : 0.6); float big = texture(uCol, vec3(vW.xz * 0.011 + vKind.y * 0.3, 0.0)).g; diffuseColor.rgb *= c * c * 4.2 * (0.6 + 0.8 * big);
  if (kind > 3.5 && kind < 4.5) { glow = vec3(1.0, 0.66, 0.33) * uNight * 1.6; rough = 0.2; } else if (kind > 4.5 && kind < 5.5) rough = 0.08; else if (kind > 5.5) glow = vec3(1.0, 0.92, 0.78) * (0.3 + 14.0 * uNight);
  if (vW.y < 0.4) { // street lamps make pools along the roads at night
    vec2 q = vec2(abs(fract(vW.x / 22.0) - 0.5) * 22.0, min(abs(vW.z - 37.0), abs(vW.z + 41.0)) - 6.0); float lamp = 1.0 / (1.0 + dot(q, q) * 0.035); vec2 q2 = vec2(abs(fract(vW.z / 24.0) - 0.5) * 24.0, min(abs(vW.x - 42.0), abs(vW.x + 46.0)) - 6.0); lamp += 1.0 / (1.0 + dot(q2, q2) * 0.035); glow += diffuseColor.rgb * vec3(1.0, 0.56, 0.24) * lamp * uNight * 1.9; }
}`)
    .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = rough;').replace('#include <metalnessmap_fragment>', 'float metalnessFactor = metal;').replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance += glow;')
    .replace('#include <lights_fragment_begin>', LIGHTS()).replace('#include <aomap_fragment>', 'occ *= mix(0.62, 1.0, clamp(vW.y / 22.0 + wn.y * 0.3, 0.0, 1.0)); reflectedLight.indirectDiffuse *= occ; reflectedLight.indirectSpecular *= occ;');
});
// Trees and cars: ordinary materials that share the city's sun and air.
export const plainMaterial = (opts, key, extra) => shared(new THREE.MeshStandardMaterial(opts), key, (sh) => {
  sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>\nuniform float uNight; ${CITYSUN} float sunShade = 1.0;`).replace('#include <lights_fragment_begin>', `sunShade = citySun(vW, vec3(0.0, 1.0, 0.0));\n${LIGHTS()}`);
  extra?.(sh);
});
export const airOnly = (m, key, extra) => shared(m, key, extra ?? (() => {}));

export const makeLight = async (renderer, scene, base) => {
  const info = await (await fetch(`${base}light.json`)).json(); const names = ['day', 'gold', 'night'];
  const tl = new THREE.TextureLoader(); const tex = (n) => tl.loadAsync(`${base}${n}.webp`).then((t) => { t.colorSpace = THREE.NoColorSpace; t.wrapS = THREE.RepeatWrapping; t.generateMipmaps = false; t.minFilter = THREE.LinearFilter; return t; });
  const [skies, envs] = await Promise.all([Promise.all(names.map((n) => tex(`sky-${n}`))), Promise.all(names.map((n) => tex(`env-${n}`)))]);
  const mix = {value: new THREE.Vector3(1, 0, 0)}; const V = (a) => new THREE.Vector3(...a);
  // One full-screen blend of the three surroundings, then filtered for reflections.
  const rt = new THREE.WebGLRenderTarget(512, 256, {type: THREE.HalfFloatType, depthBuffer: false}); rt.texture.mapping = THREE.EquirectangularReflectionMapping;
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({depthTest: false, toneMapped: false, uniforms: {a: {value: envs[0]}, b: {value: envs[1]}, c: {value: envs[2]}, m: mix, k: {value: V(names.map((n) => info[n].env * (n === 'gold' ? 0.82 : 1)))}},
    vertexShader: 'varying vec2 u; void main() { u = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }', fragmentShader: 'varying vec2 u; uniform sampler2D a, b, c; uniform vec3 m, k; void main() { vec3 x = texture2D(a, u).rgb, y = texture2D(b, u).rgb, z = texture2D(c, u).rgb; gl_FragColor = vec4(x * x * k.x * m.x + y * y * k.y * m.y + z * z * k.z * m.z, 1.0); }'}));
  quad.frustumCulled = false; const flat = new THREE.Scene(); flat.add(quad); const flatCam = new THREE.Camera(); const pmrem = new THREE.PMREMGenerator(renderer); let env = null;
  const sky = new THREE.Mesh(new THREE.SphereGeometry(900, 48, 24), new THREE.ShaderMaterial({side: THREE.BackSide, depthWrite: false, uniforms: {a: {value: skies[0]}, b: {value: skies[1]}, c: {value: skies[2]}, m: mix, k: {value: V(names.map((n) => info[n].sky))}, t: U.uTime},
    vertexShader: 'varying vec3 d; void main() { d = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); gl_Position.z = gl_Position.w * 0.99999; }',
    fragmentShader: `varying vec3 d; uniform sampler2D a, b, c; uniform vec3 m, k; uniform float t; float h(vec3 p) { return fract(sin(dot(p, vec3(12.9898, 78.233, 37.719))) * 43758.5453); }
void main() { vec3 r = normalize(d); vec2 u = vec2(atan(r.x, -r.z) / 6.2831853 + 0.5, 1.0 - (acos(clamp(r.y, -1.0, 1.0)) / 3.14159265) * (768.0 / 408.0)); u.y = clamp(u.y, 0.07, 0.999);
vec3 x = textureLod(a, u, 0.0).rgb, y = textureLod(b, u, 0.0).rgb, z = textureLod(c, u, 0.0).rgb; vec3 col = x * x * k.x * m.x + y * y * k.y * m.y + z * z * k.z * m.z;
vec3 g = r * 160.0; vec3 ci = floor(g); float s = step(0.9965, h(ci)); float dd = length(fract(g) - 0.5); col += vec3(0.75, 0.85, 1.0) * s * smoothstep(0.32, 0.0, dd) * m.z * m.z * smoothstep(0.05, 0.4, r.y) * 0.5; gl_FragColor = vec4(col, 1.0);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}));
  sky.frustumCulled = false; sky.renderOrder = -10; scene.add(sky);
  const sun = new THREE.DirectionalLight(0xffffff, 1); scene.add(sun, sun.target); sun.castShadow = true;
  const keys = names.map((n) => { const e = info[n]; const up = Math.max(0.05, e.dir[1]); return {dir: V(e.dir), col: V(e.sun).multiplyScalar(Math.PI / up), haze: V(e.haze)}; });
  keys[2] = {dir: new THREE.Vector3(0.45, 0.62, 0.64).normalize(), col: new THREE.Vector3(0.10, 0.14, 0.24), haze: V(info.night.haze)}; // a little moon, from over the shoulder
  keys[1].dir.set(-0.93, 0.27, 0.42).normalize(); keys[1].col.multiplyScalar(1.55).multiply(new THREE.Vector3(1.05, 0.9, 0.72));
  keys[0].haze.set(0.86, 1.02, 1.22); keys[1].haze.set(0.50, 0.40, 0.38); keys[2].haze.multiplyScalar(0.55);
  const a = new THREE.Vector3(); let last = -1; let shown = new THREE.Vector3(-1, 0, 0);
  // hour: 0 day, 1 sunset, 2 night, 3 day again
  const set = (hour) => {
    if (Math.abs(hour - last) < 0.002) return false; last = hour;
    const h = ((hour % 3) + 3) % 3; const i = Math.floor(h); const f = h - i; const j = (i + 1) % 3; mix.value.set(0, 0, 0); mix.value.setComponent(i, 1 - f); mix.value.setComponent(j, mix.value.getComponent(j) + f);
    const A = keys[i]; const B = keys[j];
    if (i === 0) { a.copy(A.dir).lerp(B.dir, f).normalize(); sun.color.setRGB(...a.clone().copy(A.col).lerp(B.col, f * f * 0.35 + f * 0.65).toArray()); a.copy(A.dir).lerp(B.dir, f).normalize(); } else { // one light sinks, the other rises
      const K = f < 0.5 ? A : B; const s = Math.abs(1 - 2 * f); a.copy(K.dir); if (K === A && i === 1) a.y -= f * 0.12; a.normalize(); sun.color.setRGB(K.col.x * s, K.col.y * s, K.col.z * s); }
    U.uSunDir.value.copy(a); U.uNight.value = Math.min(1, Math.max(0, (h - 0.93) / 0.62)) * (h > 2 ? Math.max(0, 1 - (h - 2) / 0.6) : 1);
    U.uHaze.value.setRGB(...A.haze.clone().lerp(B.haze, f).toArray()); const g = i === 0 ? f : i === 1 ? 1 - f : 0; U.uGlow.value.setRGB(1.9 * g + 0.25 * (1 - g) * (1 - U.uNight.value), 0.95 * g + 0.22 * (1 - g) * (1 - U.uNight.value), 0.30 * g + 0.15 * (1 - g) * (1 - U.uNight.value));
    if (shown.distanceTo(mix.value) > 0.02) { shown.copy(mix.value); renderer.setRenderTarget(rt); renderer.render(flat, flatCam); renderer.setRenderTarget(null); env?.dispose(); env = pmrem.fromEquirectangular(rt.texture); scene.environment = env.texture; }
    return true;
  };
  return {set, sun, sky, exposure: () => mix.value.x * 0.92 + mix.value.y * 1.55 + mix.value.z * 1.75};
};

export const loadTextures = async (renderer, base, size) => {
  const get = async (n) => { const im = new Image(); im.src = `${base}${n}.webp`; await im.decode(); const c = document.createElement('canvas'); c.width = c.height = size; const x = c.getContext('2d', {willReadFrequently: true}); x.drawImage(im, 0, 0, size, size); return x.getImageData(0, 0, size, size).data; };
  const stack = async (k) => { const all = await Promise.all([0, 1, 2, 3, 4, 5].map((i) => get(k + i))); const d = new Uint8Array(size * size * 4 * 6); all.forEach((a, i) => d.set(a, i * size * size * 4)); const t = new THREE.DataArrayTexture(d, size, size, 6); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter; t.generateMipmaps = true; t.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy()); t.needsUpdate = true; return t; };
  [U.uCol.value, U.uNor.value] = await Promise.all([stack('c'), stack('n')]);
};
