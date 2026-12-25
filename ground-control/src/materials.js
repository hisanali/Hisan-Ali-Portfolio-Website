// Surfaces. Six materials cover the whole stand, so a chunk costs at most six draw calls.
// Ground and walls use scanned surfaces from Poly Haven (CC0, see assets/ASSETS.md), laid out by world
// position at their true 3 m size, so nothing needs texture coordinates. Larger-scale wear and stains
// are added in the shader. Until the scans arrive, the shader-made grain stands in.
import { MeshStandardMaterial, MeshLambertMaterial, MeshBasicMaterial, CanvasTexture, SRGBColorSpace, NoColorSpace, RepeatWrapping, TextureLoader, BufferGeometry, Float32BufferAttribute, Mesh } from 'three';
import { LOW } from './quality.js';

const make = (pbr, extra = {}) => LOW ? new MeshLambertMaterial({ vertexColors: true, ...extra }) : new MeshStandardMaterial({ vertexColors: true, ...pbr, ...extra });

const NOISE = `
varying vec3 gcW; varying vec3 gcN;
float gcH(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
uniform sampler2D gcC0, gcC1, gcC2, gcN0, gcN1, gcN2; uniform float gcOn, gcNrm;
vec3 gcBump = vec3(0.); float gcRough = -1.;
// a scan sampled twice at different sizes and angles, so the 3 m tile does not show as a grid
vec3 gcScan(sampler2D t, vec2 uv){ return mix(texture2D(t, uv).rgb, texture2D(t, vec2(uv.y, -uv.x) * 0.37 + 0.31).rgb, 0.35); }
float gcNoise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(gcH(i), gcH(i + vec2(1., 0.)), f.x), mix(gcH(i + vec2(0., 1.)), gcH(i + vec2(1., 1.)), f.x), f.y); }`;
// Weathering for concrete, asphalt, paint and walls: slab-scale mottling, stains, fine grain and rain streaks.
const scans = { gcOn: { value: 0 }, gcNrm: { value: 0 } }; for (const k of ['gcC0', 'gcC1', 'gcC2', 'gcN0', 'gcN1', 'gcN2']) scans[k] = { value: null };
function weather(m, strength = 1) {
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, scans);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 gcW; varying vec3 gcN;')
      .replace('#include <project_vertex>', '#include <project_vertex>\ngcW = (modelMatrix * vec4(transformed, 1.)).xyz; gcN = normalize(mat3(modelMatrix) * objectNormal);');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>' + NOISE)
      .replace('#include <color_fragment>', `#include <color_fragment>
  float gcK = ${strength.toFixed(2)}, gcFade = 1. - smoothstep(60., 260., length(gcW - cameraPosition)), gcGrain = 1. - gcOn;
  float gcWet = 0.;
  if (gcN.y > 0.7) {
    float a = gcNoise(gcW.xz * 0.21), b = gcNoise(gcW.xz * 1.9 + 3.1), c = gcNoise(gcW.xz * 23.);
    float stain = smoothstep(0.58, 0.82, gcNoise(gcW.xz * 0.07 + 11.)) * smoothstep(0.35, 0.7, b);
    gcWet = stain;
    diffuseColor.rgb *= 1. + gcK * ((a - 0.5) * 0.22 + (b - 0.5) * 0.12 * gcFade * gcGrain + (c - 0.5) * 0.16 * gcFade * gcGrain - stain * 0.2);
    if (gcOn > 0. && gcW.y < 0.2) { vec2 uv = gcW.xz / 3.; float road = step(dot(diffuseColor.rgb, vec3(0.33)), 0.1);
      vec3 scan = mix(gcScan(gcC0, uv) / vec3(0.0915, 0.0926, 0.0871), gcScan(gcC1, uv) / vec3(0.1022, 0.1007, 0.0882), road);
      diffuseColor.rgb *= mix(vec3(1.), clamp(scan, 0.3, 2.2), gcOn);
      if (gcNrm > 0.) { vec3 n = mix(texture2D(gcN0, uv).rgb, texture2D(gcN1, uv).rgb, road); gcBump = vec3(n.x * 2. - 1., 0., 1. - n.y * 2.) * (0.9 * gcFade); gcRough = n.b; } }
  } else if (abs(gcN.y) < 0.4) {
    float u = abs(gcN.z) > abs(gcN.x) ? gcW.x : gcW.z;
    float streak = gcNoise(vec2(u * 1.7, gcW.y * 0.12)), grain = gcNoise(vec2(u, gcW.y) * 19.);
    diffuseColor.rgb *= 1. + gcK * ((streak - 0.5) * 0.14 + (grain - 0.5) * 0.07 * gcFade * gcGrain - smoothstep(0.5, 0., gcW.y) * 0.07);
    if (gcOn > 0.) { vec2 uv = vec2(u, gcW.y) / 3.;
      diffuseColor.rgb *= mix(vec3(1.), clamp(gcScan(gcC2, uv) / vec3(0.3473, 0.2673, 0.1905), 0.5, 1.6), gcOn);
      if (gcNrm > 0.) { vec3 n = texture2D(gcN2, uv).rgb; vec3 along = abs(gcN.z) > abs(gcN.x) ? vec3(1., 0., 0.) : vec3(0., 0., 1.); gcBump = (along * (n.x * 2. - 1.) + vec3(0., 1., 0.) * (n.y * 2. - 1.)) * (0.8 * gcFade); gcRough = n.b; } }
  }`)
      .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n  if (gcNrm > 0.) normal = normalize(normal + mat3(viewMatrix) * gcBump);')
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n  if (gcRough >= 0.) roughnessFactor = mix(roughnessFactor, gcRough, 0.8);\n  roughnessFactor = clamp(roughnessFactor - gcWet * 0.35, 0.05, 1.);');
  };
  return m;
}

// Wear for paint, bare metal and soft parts (rubber, seats, bags). A real surface is never one colour with one
// shine: the paint film is slightly uneven, dust settles on top faces, rain leaves streaks down the sides and
// the lowest parts carry road grime. The pattern is fixed to the object, so it travels with a vehicle.
const SURF = `
varying vec3 gcO; varying vec3 gcW; varying vec3 gcN;
float gcH(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float gcNoise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(gcH(i), gcH(i + vec2(1., 0.)), f.x), mix(gcH(i + vec2(0., 1.)), gcH(i + vec2(1., 1.)), f.x), f.y); }
float gcN3(vec3 p){ return (gcNoise(p.xy) + gcNoise(p.yz + 7.3) + gcNoise(p.zx + 13.7)) / 3.; }
vec3 gcBump = vec3(0.); float gcRo = 0.;`;
function surface(m, kind) {
  m.onBeforeCompile = s => {
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 gcO; varying vec3 gcW; varying vec3 gcN;')
      .replace('#include <project_vertex>', '#include <project_vertex>\ngcO = transformed; gcW = (modelMatrix * vec4(transformed, 1.)).xyz; gcN = normalize(mat3(modelMatrix) * objectNormal);');
    const body = kind === 'paint' ? `
    diffuseColor.rgb *= 1. + ((big - 0.5) * 0.14 + (mid - 0.5) * 0.07) * gcMid - streak * 0.13 * gcMid - low * (0.12 + 0.2 * mid);
    diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.46, 0.40, 0.32), dust * 0.13);
    gcRo = (big - 0.5) * 0.3 + streak * 0.3 + dust * 0.35 + low * 0.4 + (fine - 0.5) * 0.14 * gcNear;
    ${LOW ? '' : 'gcBump = (vec3(gcN3(gcO * 7.), gcN3(gcO * 7. + 31.), gcN3(gcO * 7. + 57.)) - 0.5) * 0.05 * gcMid;'}`
      : kind === 'metal' ? `
    float brush = gcNoise(vec2(u * 110., gcO.y * 4.));
    diffuseColor.rgb *= 0.84 + big * 0.26 + (brush - 0.5) * 0.16 * gcNear - streak * 0.1 - low * 0.2;
    diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.40, 0.35, 0.28), dust * 0.2);
    gcRo = (big - 0.5) * 0.45 + (brush - 0.5) * 0.3 * gcNear + dust * 0.4 + low * 0.3;
    ${LOW ? '' : 'gcBump = (vec3(gcN3(gcO * 19.), gcN3(gcO * 19. + 31.), gcN3(gcO * 19. + 57.)) - 0.5) * 0.06 * gcNear;'}`
      : `
    float dark = 1. - smoothstep(0.02, 0.2, dot(diffuseColor.rgb, vec3(0.3, 0.6, 0.1)));
    diffuseColor.rgb *= 1. + (fine - 0.5) * 0.3 * gcNear + (mid - 0.5) * 0.18 + (big - 0.5) * 0.1;
    diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.36, 0.32, 0.27), dust * (0.14 + dark * 0.2) + low * dark * 0.25 + dark * 0.07);
    gcRo = 0.06 + (mid - 0.5) * 0.2;
    ${LOW ? '' : 'gcBump = (vec3(gcN3(gcO * 61.), gcN3(gcO * 61. + 31.), gcN3(gcO * 61. + 57.)) - 0.5) * 0.3 * gcNear;'}`;
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>' + SURF)
      .replace('#include <color_fragment>', `#include <color_fragment>
  { float gcD = length(gcW - cameraPosition), gcNear = 1. - smoothstep(5., 40., gcD), gcMid = 1. - smoothstep(80., 400., gcD) * 0.6;
    float big = gcN3(gcO * 0.55), mid = gcN3(gcO * 3.7 + 2.), fine = gcN3(gcO * 43.);
    float up = smoothstep(0.35, 0.9, gcN.y), side = 1. - smoothstep(0.25, 0.7, abs(gcN.y));
    float u = abs(gcN.z) > abs(gcN.x) ? gcO.x : gcO.z;
    float streak = smoothstep(0.42, 0.85, gcNoise(vec2(u * 4.3, gcO.y * 0.3))) * side * (0.5 + 0.5 * mid);
    float dust = up * (0.3 + 0.7 * mid), low = smoothstep(0.6, 0.05, gcW.y) * (1. - up * 0.5);${body} }`)
      .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n  normal = normalize(normal + gcBump);')
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n  roughnessFactor = clamp(roughnessFactor + gcRo, 0.1, 1.);');
  };
  m.customProgramCacheKey = () => 'gc-surface-' + kind;
  return m;
}

export const materials = {
  matte: weather(make({ roughness: 0.92, metalness: 0 })),                                      // concrete, asphalt, walls, rubber
  gloss: surface(make({ roughness: 0.34, metalness: 0, envMapIntensity: 1 }), 'paint'),                             // aircraft and vehicle paint
  metal: surface(make({ roughness: 0.45, metalness: 0.85 }), 'metal'),                                              // bare steel and aluminium
  paint: weather(make({ roughness: 0.75, metalness: 0 }, { polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }), 1.6), // ground markings
  glass: LOW ? new MeshLambertMaterial({ color: 0x7fb4c4, transparent: true, opacity: 0.4, depthWrite: false })
    : new MeshStandardMaterial({ color: 0x9fc3cc, roughness: 0.05, metalness: 1, transparent: true, opacity: 0.62, depthWrite: false, emissive: 0xffc98a, emissiveIntensity: 0 }),
  glow: new MeshBasicMaterial({ vertexColors: true })                                            // lamps and beacons
};
materials.solid = materials.matte; // name used by the Phase 01 code
materials.soft = surface(make({ roughness: 0.85, metalness: 0 }), 'soft'); // matte parts of things that move: no world-fixed scan on them

// Fetch the scans after the player has control. Colour only on the low tier; normals and roughness as well above it.
export function loadSurfaces(renderer, base = 'assets/textures/') {
  const loader = new TextureLoader(), aniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  const get = (file, colour) => new Promise((ok, fail) => loader.load(base + file, t => { t.wrapS = t.wrapT = RepeatWrapping; t.colorSpace = colour ? SRGBColorSpace : NoColorSpace; t.anisotropy = aniso; ok(t); }, undefined, fail));
  const names = ['concrete', 'asphalt', 'wall'];
  return Promise.all([...names.map(n => get(n + (LOW ? '-c-512.webp' : '-c.webp'), true)), ...(LOW ? [] : names.map(n => get(n + '-nr.webp', false)))]).then(t => {
    t.forEach((tex, i) => { scans[(i < 3 ? 'gcC' : 'gcN') + i % 3].value = tex; }); scans.gcNrm.value = LOW ? 0 : 1; scans.gcOn.value = 1; return t.length; });
}

// Lettering drawn on a canvas at run time: fleet numbers, gate signs, airline titles. Latin only for now;
// Arabic lettering waits for the reviewer named in the open decisions.
export function lettering(text, { w = 512, h = 128, color = '#0f7c82', bg = '', font = '700 92px system-ui, "Helvetica Neue", Arial, sans-serif', spacing = 0, sub = '' } = {}) {
  if (typeof document === 'undefined') return null;
  const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d');
  if (bg) { g.fillStyle = bg; g.fillRect(0, 0, w, h); }
  g.fillStyle = color; g.font = font; g.textAlign = 'center'; g.textBaseline = 'middle'; if ('letterSpacing' in g) g.letterSpacing = spacing + 'px';
  g.fillText(text, w / 2, sub ? h * 0.42 : h / 2 + 4, w * 0.94);
  if (sub) { g.font = '600 ' + Math.round(h * 0.17) + 'px system-ui, Arial, sans-serif'; g.fillText(sub, w / 2, h * 0.82, w * 0.94); }
  const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace; t.anisotropy = 4; return t;
}
// A lettered patch over a grid of points (rows bottom to top, each left to right as read).
export function decal(rows, texture) {
  if (!texture) return null;
  const p = [], uv = [], idx = [], R = rows.length, N = rows[0].length;
  rows.forEach((row, r) => row.forEach((q, i) => { p.push(q[0], q[1], q[2]); uv.push(i / (N - 1), r / (R - 1)); }));
  for (let r = 0; r < R - 1; r++) for (let i = 0; i < N - 1; i++) { const a = r * N + i, b = a + 1, c = a + N, d = c + 1; idx.push(a, b, d, a, d, c); }
  const g = new BufferGeometry(); g.setAttribute('position', new Float32BufferAttribute(p, 3)); g.setAttribute('uv', new Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
  const opts = { map: texture, transparent: true, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 };
  const m = new Mesh(g, LOW ? new MeshLambertMaterial(opts) : new MeshStandardMaterial({ ...opts, roughness: 0.4 })); m.matrixAutoUpdate = false; return m;
}
