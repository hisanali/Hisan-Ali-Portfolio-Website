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

export const materials = {
  matte: weather(make({ roughness: 0.92, metalness: 0 })),                                      // concrete, asphalt, walls, rubber
  gloss: make({ roughness: 0.3, metalness: 0, envMapIntensity: 1 }),                             // aircraft and vehicle paint
  metal: make({ roughness: 0.42, metalness: 0.9 }),                                              // bare steel and aluminium
  paint: weather(make({ roughness: 0.75, metalness: 0 }, { polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }), 1.6), // ground markings
  glass: LOW ? new MeshLambertMaterial({ color: 0x7fb4c4, transparent: true, opacity: 0.4, depthWrite: false })
    : new MeshStandardMaterial({ color: 0x9fc3cc, roughness: 0.05, metalness: 1, transparent: true, opacity: 0.62, depthWrite: false, emissive: 0xffc98a, emissiveIntensity: 0 }),
  glow: new MeshBasicMaterial({ vertexColors: true })                                            // lamps and beacons
};
materials.solid = materials.matte; // name used by the Phase 01 code
materials.soft = make({ roughness: 0.85, metalness: 0 }); // matte parts of things that move: no world-fixed scan on them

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
