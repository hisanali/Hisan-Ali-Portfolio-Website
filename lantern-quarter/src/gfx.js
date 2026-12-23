// Render core: baked light volume, material patching, sky, planar wet reflections, post.
import * as THREE from '../vendor/three.module.js';
import { isOpen, blocksLight, heightAt } from './layout.js';

export const SUN = new THREE.Vector3(-0.93, 0.17, -0.32).normalize();   // afterglow over the water
const WEST = 'vec3(-0.9455,0.0,-0.3253)';

export const U = {   // shared by every patched material
  uVolIrr: { value: null }, uVolDir: { value: null },
  uVolMin: { value: new THREE.Vector3(-37, -1, -52) }, uVolInv: { value: new THREE.Vector3() },
  uLamp: { value: 1 }, uTime: { value: 0 }, uGard: { value: 1 }, uWind: { value: 1 }, // uGard: how far the garden lamps are up
  uRefl: { value: null }, uReflM: { value: new THREE.Matrix4() }, uReflOn: { value: 0 },
};

// ---- lamps -----------------------------------------------------------------
export const lamps = [], PAPER = new THREE.Color(0xffe2c0); // lamplight leans towards white so timber and brick keep their own colours
export function addLamp(x, y, z, color = 0xffa050, power = 1, radius = 8, halo = 1) {
  lamps.push({ x, y, z, c: new THREE.Color(color).lerp(PAPER, 0.24), power, radius, halo });
}
const IRR_SCALE = 7;

/** One volume holds lamp irradiance (rgb) + sky visibility (a); the other holds dominant direction + strength. */
export async function bakeVolume(rooms = []) {
  const cs = 0.75, csy = 0.8, nx = 100, ny = 20, nz = 152, N = nx * ny * nz, o = U.uVolMin.value;
  U.uVolInv.value.set(1 / (nx * cs), 1 / (ny * csy), 1 / (nz * cs));
  const irr = new Float32Array(N * 3), dir = new Float32Array(N * 3);
  const V = (i, a) => a + i;
  // visibility on the plan; low awnings and stalls are left to shadow maps and vertex AO
  const vis = (ax, az, bx, bz) => {
    const d = Math.hypot(bx - ax, bz - az), n = Math.ceil(d / 0.45);
    for (let i = 1; i < n; i++) { const t = i / n; if (blocksLight(ax + (bx - ax) * t, az + (bz - az) * t)) return false; }
    return true;
  };
  for (const L of lamps) {
    const R = L.radius;
    const i0 = Math.max(0, Math.floor((L.x - R - o.x) / cs)), i1 = Math.min(nx - 1, Math.ceil((L.x + R - o.x) / cs));
    const j0 = Math.max(0, Math.floor((L.y - R - o.y) / csy)), j1 = Math.min(ny - 1, Math.ceil((L.y + R - o.y) / csy));
    const k0 = Math.max(0, Math.floor((L.z - R - o.z) / cs)), k1 = Math.min(nz - 1, Math.ceil((L.z + R - o.z) / cs));
    for (let k = k0; k <= k1; k++) for (let i = i0; i <= i1; i++) {
      const x = o.x + (i + 0.5) * cs, z = o.z + (k + 0.5) * cs, h2 = (x - L.x) ** 2 + (z - L.z) ** 2;
      if (h2 > R * R) continue;
      const roof = L.y > 8;
      if (!roof && (blocksLight(x, z) || !vis(L.x, L.z, x, z))) continue;
      for (let j = j0; j <= j1; j++) {
        const y = o.y + (j + 0.5) * csy, d2 = h2 + (y - L.y) ** 2; if (d2 > R * R) continue;
        const w = 1 - d2 / (R * R), e = L.power * w * w * 3.4 / (d2 + 0.55), d = Math.sqrt(d2) + 1e-3, p = ((k * ny + j) * nx + i) * 3;
        irr[p] += L.c.r * e; irr[p + 1] += L.c.g * e; irr[p + 2] += L.c.b * e;
        const s = (L.c.r + L.c.g + L.c.b) / 3 * e / d;
        dir[p] += (L.x - x) * s; dir[p + 1] += (L.y - y) * s; dir[p + 2] += (L.z - z) * s;
      }
    }
  }
  await new Promise(r => setTimeout(r));
  // sky openness: horizon scan over the plan with ~11 m rooflines
  const sky = new Float32Array(nx * ny * nz), DIRS = 12;
  for (let k = 0; k < nz; k++) for (let i = 0; i < nx; i++) {
    const x = o.x + (i + 0.5) * cs, z = o.z + (k + 0.5) * cs;
    if (blocksLight(x, z)) { for (let j = 0; j < ny; j++) sky[(k * ny + j) * nx + i] = -1; continue; }
    const dist = [];
    for (let a = 0; a < DIRS; a++) {
      const ca = Math.cos(a / DIRS * 6.2832), sa = Math.sin(a / DIRS * 6.2832); let t = 0.5;
      while (t < 26 && !blocksLight(x + ca * t, z + sa * t)) t += 0.7;
      dist.push(t);
    }
    for (let j = 0; j < ny; j++) {
      const y = o.y + (j + 0.5) * csy; let s = 0;
      for (const t of dist) { const h = Math.max(0, 11 + Math.min(3, heightAt(x, z)) - y); s += t >= 26 ? 1 : 1 - h / Math.hypot(h, t); }
      sky[(k * ny + j) * nx + i] = s / DIRS;
    }
  }
  // shop rooms: the people inside are lit by that room's own two lamps
  for (const s of rooms) {
    const a = new THREE.Vector3(0.1, 0, -s.D).applyMatrix4(s.frame), b = new THREE.Vector3(s.w - 0.1, s.GH, -0.9).applyMatrix4(s.frame), L = s.lamps.map(l => [new THREE.Vector3(...l).applyMatrix4(s.frame), l[3]]), lo = a.clone().min(b), hi = a.clone().max(b), idx = (v, c) => Math.ceil((v - c) / cs - 0.5);
    for (let k = idx(lo.z, o.z); o.z + (k + 0.5) * cs < hi.z; k++) for (let i = idx(lo.x, o.x); o.x + (i + 0.5) * cs < hi.x; i++) for (let j = 0; j < ny; j++) {
      const y = o.y + (j + 0.5) * csy; if (y < lo.y - 0.6 || y > hi.y + 0.4) continue; const x = o.x + (i + 0.5) * cs, z = o.z + (k + 0.5) * cs, c = (k * ny + j) * nx + i; if (i < 0 || k < 0 || i >= nx || k >= nz) continue; irr.fill(0, c * 3, c * 3 + 3); dir.fill(0, c * 3, c * 3 + 3); sky[c] = 0.14;
      for (const [p, w] of L) { const d2 = (p.x - x) ** 2 + (p.y - y) ** 2 + (p.z - z) ** 2, e = w * 1.5 / (d2 + 0.6), d = Math.sqrt(d2) + 1e-3, t = (s.light.r + s.light.g + s.light.b) / 3 * e / d; irr[c * 3] += s.light.r * (e + 0.35); irr[c * 3 + 1] += s.light.g * (e + 0.35); irr[c * 3 + 2] += s.light.b * (e + 0.35); dir[c * 3] += (p.x - x) * t; dir[c * 3 + 1] += (p.y - y) * t; dir[c * 3 + 2] += (p.z - z) * t; }
    }
  }
  // bleed open values one cell into walls so filtering never picks up black
  const A = new Uint8Array(N * 4), B = new Uint8Array(N * 4), nb = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, 1], [1, -1], [-1, -1]];
  for (let k = 0; k < nz; k++) for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
    const c = (k * ny + j) * nx + i; let r = irr[c * 3], g = irr[c * 3 + 1], b = irr[c * 3 + 2], x = dir[c * 3], y = dir[c * 3 + 1], z = dir[c * 3 + 2], s = sky[c];
    if (s < 0) {
      let n = 0; s = 0;
      for (const [a, d] of nb) {
        const I = i + a, K = k + d; if (I < 0 || K < 0 || I >= nx || K >= nz) continue;
        const q = (K * ny + j) * nx + I; if (sky[q] < 0) continue;
        r += irr[q * 3]; g += irr[q * 3 + 1]; b += irr[q * 3 + 2]; x += dir[q * 3]; y += dir[q * 3 + 1]; z += dir[q * 3 + 2]; s += sky[q]; n++;
      }
      if (n) { r /= n; g /= n; b /= n; x /= n; y /= n; z /= n; s /= n; } else s = j > 13 ? 0.9 : 0.5;
    }
    const m = Math.max((r + g + b) / 3, 1e-4), p = c * 4, enc = v => Math.min(255, Math.sqrt(v / IRR_SCALE) * 255);
    A[p] = enc(r); A[p + 1] = enc(g); A[p + 2] = enc(b); A[p + 3] = Math.min(1, s) * 255;
    B[p] = (x / m * 0.5 + 0.5) * 255; B[p + 1] = (y / m * 0.5 + 0.5) * 255; B[p + 2] = (z / m * 0.5 + 0.5) * 255; B[p + 3] = 255;
  }
  const mk = d => { const t = new THREE.Data3DTexture(d, nx, ny, nz); t.format = THREE.RGBAFormat; t.minFilter = t.magFilter = THREE.LinearFilter; t.unpackAlignment = 1; t.needsUpdate = true; return t; };
  U.uVolIrr.value = mk(A); U.uVolDir.value = mk(B);
}

// ---- shared GLSL -------------------------------------------------------------
export const VOL_GLSL = /* glsl */`
precision highp sampler3D;
uniform sampler3D uVolIrr, uVolDir; uniform vec3 uVolMin, uVolInv; uniform float uLamp, uTime, uGard;
vec4 volIrr(vec3 p){ vec4 a = texture(uVolIrr, (p-uVolMin)*uVolInv); float gd = smoothstep(-13.0,-14.5,p.x)*smoothstep(20.0,22.0,p.z); return vec4(a.rgb*a.rgb*${IRR_SCALE}.0*uLamp*mix(1.0,uGard,gd), a.a); }
vec3 airColor(vec3 d){
  float w = max(dot(normalize(vec3(d.x,0.0,d.z)+1e-4), ${WEST}), 0.0);
  vec3 c = mix(vec3(0.036,0.056,0.098), vec3(0.062,0.080,0.118), clamp(1.0-abs(d.y)*2.0,0.0,1.0));
  return c + vec3(0.20,0.085,0.05)*pow(w,6.0)*exp(-max(d.y,0.0)*5.0);
}
vec3 applyAir(vec3 col, vec3 wp){
  vec3 v = wp-cameraPosition; float d = length(v); v /= max(d,1e-3);
  float hgt = exp(-max((wp.y+cameraPosition.y)*0.5-1.0,0.0)*0.05);
  float f = 1.0-exp(-pow(d*0.0125*hgt,1.45));
  vec3 mid = cameraPosition+v*min(d*0.6,16.0);
  vec3 glow = volIrr(mid).rgb*0.0042 + volIrr(cameraPosition+v*min(d*0.9,30.0)).rgb*0.0034;
  return mix(col, airColor(v), f) + glow*(1.0-exp(-d*0.05));
}
`;

/** Teach a standard material about the light volume and the atmosphere. */
export function patch(mat, opt = {}) {
  mat.onBeforeCompile = s => {
    for (const k in U) s.uniforms[k] = U[k];
    if (opt.uniforms) Object.assign(s.uniforms, opt.uniforms);
    s.vertexShader = s.vertexShader
      .replace('#include <common>', `#include <common>\nvarying vec3 vWP; uniform float uTime; ${opt.wind ? 'attribute float aWind; uniform float uWind;' : ''}\n${opt.vpars || ''}`)
      .replace('#include <project_vertex>', `
        ${opt.wind ? `{ vec3 q = (modelMatrix*vec4(transformed,1.0)).xyz; float t = uTime; // the same gusts that move the coats, see windAt in cloth.js
          float gu = max(0.0, sin(t*0.43+q.x*0.06-q.z*0.04)*0.7+sin(t*0.97+q.z*0.11)*0.45), s = (0.45+gu*gu*2.6)*uWind;
          float g = sin(t*1.3+q.x*0.6+q.z*0.5)+0.5*sin(t*2.7+q.x*1.7+q.y*2.0)+0.3*sin(t*5.3+q.x*2.3+q.z*1.9)*min(s,1.6);
          transformed += (vec3(0.93,0.0,0.35)*s*0.020+vec3(0.05,0.015,0.045)*g*(0.45+0.4*min(s,2.5)))*aWind*${opt.amp || '1.0'}; }` : ''}
        ${opt.vmain || ''}
        #include <project_vertex>
        { vec4 q = vec4(transformed,1.0);
        #ifdef USE_INSTANCING
          q = instanceMatrix*q;
        #endif
          vWP = (modelMatrix*q).xyz; }`);
    let f = s.fragmentShader
      .replace('#include <common>', `#include <common>\nvarying vec3 vWP;\n${VOL_GLSL}\n${opt.pars || ''}`)
      .replace('#include <tonemapping_fragment>', `gl_FragColor.rgb = applyAir(gl_FragColor.rgb, vWP);`)
      .replace('#include <colorspace_fragment>', '');
    if (mat.isMeshStandardMaterial) f = f.replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
      {
        vec3 wN = inverseTransformDirection(normal, viewMatrix), gN = inverseTransformDirection(nonPerturbedNormal, viewMatrix);
        vec3 sp = vWP + gN*0.55; vec4 A = volIrr(sp); vec3 dv = texture(uVolDir,(sp-uVolMin)*uVolInv).xyz*2.0-1.0;
        float dl = clamp(length(dv),0.0,1.0); vec3 L = dv/max(dl,1e-3); float nl = dot(wN,L);
        float wrap = ${opt.wrap || '0.18'};
        float w = mix(0.42, clamp((nl+wrap)/(1.0+wrap),0.0,1.0)*1.25, dl*dl);
        reflectedLight.directDiffuse += A.rgb*w*material.diffuseContribution*0.56;
        vec3 vw = normalize(cameraPosition-vWP), Hh = normalize(L+vw); float nh = max(dot(wN,Hh),0.0);
        float a2 = max(pow(material.roughness,4.0),0.004), dd = nh*nh*(a2-1.0)+1.0;
        float fr = 0.04+0.96*pow(1.0-max(dot(vw,Hh),0.0),5.0);
        vec3 F0 = mix(vec3(fr), material.diffuseColor, material.metalness);
        reflectedLight.directSpecular += A.rgb*F0*min(a2/(3.1416*dd*dd),14.0)*max(nl,0.0)*dl*0.32;
        float ao = mix(0.10,1.0,A.a);
        reflectedLight.indirectDiffuse *= ao; reflectedLight.indirectSpecular *= ao;
        reflectedLight.indirectSpecular += A.rgb*F0*0.10*(1.0-material.roughness);
        ${opt.lit || ''}
      }`);
    if (opt.normal) f = f.replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>\n${opt.normal}`);
    if (opt.rough) f = f.replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>\n${opt.rough}`);
    if (opt.color) f = f.replace('#include <color_fragment>', `#include <color_fragment>\n${opt.color}`);
    if (opt.end) f = f.replace('#include <opaque_fragment>', `${opt.end}\n#include <opaque_fragment>`);
    s.fragmentShader = f;
  };
  mat.customProgramCacheKey = () => JSON.stringify([opt.key || '', !!opt.wind, mat.type, !!mat.alphaTest]);
  mat.toneMapped = false;
  return mat;
}

// Wet paving: puddles from noise, rough reflections from a mip-mapped mirror pass.
const WET = {
  pars: /* glsl */`
uniform sampler2D uRefl; uniform mat4 uReflM; uniform float uReflOn;
float h2(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
float vn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y); }
float gWet, gPud;`,
  color: `{ float n = vn(vWP.xz*0.45)*0.6+vn(vWP.xz*1.3)*0.28+vn(vWP.xz*4.0)*0.12; gPud = smoothstep(0.53,0.70,n)*step(vWP.y,0.05); gWet = smoothstep(0.22,0.62,n);
    float grime = vn(vWP.xz*0.23+9.0); diffuseColor.rgb *= mix(1.0,0.56,gWet)*(0.72+0.5*grime); }`,
  rough: `roughnessFactor = mix(roughnessFactor, mix(0.40,0.06,gPud), gWet*0.85);`,
  normal: `{ float r = gPud; normal = normalize(mix(normal, nonPerturbedNormal, r*0.93)); }`,
  lit: `if (uReflOn > 0.5 && vWP.y < 0.04) {
      vec4 rc = uReflM*vec4(vWP,1.0); vec2 ruv = rc.xy/rc.w + wN.xz*vec2(0.10,0.05);
      float lod = mix(4.2, 0.6, gPud); vec3 rcol = vec3(0.0);
      for (int i=0;i<5;i++){ float o = (float(i)-2.0); rcol += textureLod(uRefl, ruv+vec2(0.0,o*mix(0.030,0.004,gPud)), lod).rgb; }
      rcol *= 0.2; float fz = 0.045+0.955*pow(1.0-max(dot(vw,mix(wN,vec3(0,1,0),0.75)),0.0),4.0);
      float k = clamp(fz*mix(0.75,1.35,gPud)*(0.35+0.65*gWet),0.0,0.9);
      reflectedLight.indirectSpecular = mix(reflectedLight.indirectSpecular, rcol, k); reflectedLight.directDiffuse *= 1.0-k*0.6; }`,
};
export function patchWet(mat) { return patch(mat, { key: 'wet', ...WET }); }
export function makeWater() {
  const m = new THREE.MeshStandardMaterial({ color: 0x070d10, roughness: 0.08, metalness: 0 });
  return patch(m, { key: 'water', pars: WET.pars,
    normal: `{ vec2 p = vWP.xz; float t = uTime*0.5; float a = vn(p*1.1+t)-vn(p*1.1+vec2(0.3,0.0)+t), b = vn(p*1.3-t*0.8)-vn(p*1.3+vec2(0.0,0.3)-t*0.8);
      float c = vn(p*3.6+t*1.6)-vn(p*3.6+vec2(0.2,0.1)+t*1.6); normal = normalize((viewMatrix*vec4(normalize(vec3(a*0.55+c*0.25,1.0,b*0.55+c*0.25)),0.0)).xyz); }`,
    lit: `if (uReflOn > 0.5) { vec4 rc = uReflM*vec4(vWP.x,0.0,vWP.z,1.0); vec2 ruv = rc.xy/rc.w + wN.xz*vec2(0.35,0.5);
      float fz = 0.04+0.96*pow(1.0-max(dot(vw,wN),0.0),4.0); vec3 c = vec3(0.0); for(int i=0;i<4;i++) c += textureLod(uRefl, ruv+vec2(0.0,(float(i)-1.5)*0.012), 1.6).rgb;
      reflectedLight.indirectSpecular = mix(reflectedLight.indirectSpecular, c*0.25, clamp(fz*1.2,0.0,1.0)); }` });
}

// ---- sky ---------------------------------------------------------------------
const SKY_FRAG = /* glsl */`
varying vec3 vD; uniform float uTime; uniform float uEnv;
float h2(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
float vn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y); }
float fbm(vec2 p){ float a=0.5,s=0.0; for(int i=0;i<5;i++){ s+=a*vn(p); p=p*2.03+vec2(1.7,9.2); a*=0.5; } return s; }
void main(){
  vec3 d = normalize(vD); float y = max(d.y,0.0); float w = max(dot(normalize(vec3(d.x,0.0,d.z)), ${WEST}),0.0);
  vec3 c = mix(vec3(0.115,0.120,0.165), vec3(0.030,0.052,0.105), smoothstep(0.0,0.55,y));
  c = mix(c, vec3(0.019,0.032,0.070), smoothstep(0.4,1.0,y));
  c += vec3(1.10,0.42,0.16)*pow(w,5.0)*exp(-y*10.0)*0.8 + vec3(0.30,0.13,0.17)*pow(w,1.6)*exp(-y*3.4)*0.34;
  vec2 q = d.xz/(y+0.16); float n = fbm(q*vec2(0.55,1.1)+vec2(uTime*0.006,3.0)), n2 = fbm(q*1.7+n*1.6);
  float cl = smoothstep(0.42,0.78,n*0.65+n2*0.4)*smoothstep(0.0,0.10,y);
  vec3 cc = vec3(0.040,0.046,0.070) + vec3(0.80,0.27,0.11)*pow(w,2.0)*exp(-y*3.4)*(0.3+n2);
  c = mix(c, cc, cl*0.8);
  if (uEnv < 0.5) { vec2 s = floor(d.xz/(d.y+0.4)*190.0); float st = step(0.9975,h2(s))*h2(s+3.0); c += st*0.22*(1.0-cl)*smoothstep(0.25,0.7,y); }
  if (uEnv > 0.5) c = mix(c, vec3(0.055,0.036,0.024), smoothstep(0.06,-0.25,d.y));
  if (uEnv < 0.5 && d.y < 0.0) c = mix(c, vec3(0.06,0.06,0.08), smoothstep(0.0,-0.1,d.y));
  gl_FragColor = vec4(c,1.0);
}`;
export function makeSky(renderer, scene) {
  const mk = env => new THREE.Mesh(new THREE.SphereGeometry(400, 32, 20), new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, depthTest: env ? true : false, toneMapped: false, uniforms: { uTime: U.uTime, uEnv: { value: env } },
    vertexShader: 'varying vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.0); gl_Position = p; }', fragmentShader: SKY_FRAG }));
  const sky = mk(0); sky.renderOrder = -10; sky.frustumCulled = false; scene.add(sky);
  const es = new THREE.Scene(), em = mk(1); em.material.vertexShader = 'varying vec3 vD; void main(){ vD = position; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }'; es.add(em);
  const pm = new THREE.PMREMGenerator(renderer), rt = pm.fromScene(es, 0.02, 1, 1000);
  scene.environment = rt.texture; pm.dispose();
  return sky;
}

// ---- mirror pass for y = 0 -----------------------------------------------------
export class Mirror {
  constructor() { this.cam = new THREE.PerspectiveCamera(); this.rt = null; this.t = new THREE.Vector3(); }
  size(w, h) {
    this.rt?.dispose();
    this.rt = new THREE.WebGLRenderTarget(Math.max(64, w | 0), Math.max(64, h | 0), { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter });
    U.uRefl.value = this.rt.texture;
  }
  render(renderer, scene, cam, hide) {
    const c = this.cam, d = cam.getWorldDirection(this.t);
    c.position.set(cam.position.x, -cam.position.y, cam.position.z);
    c.up.set(0, -1, 0).reflect(new THREE.Vector3(0, 1, 0)); c.up.set(0, 1, 0);
    c.lookAt(c.position.x + d.x, c.position.y - d.y, c.position.z + d.z);
    // looking up from below with +Y up gives an image flipped in Y relative to the main view; the matrix accounts for it
    c.fov = cam.fov; c.aspect = cam.aspect; c.near = cam.near; c.far = 90; c.updateProjectionMatrix(); c.updateMatrixWorld();
    U.uReflM.value.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1).multiply(c.projectionMatrix).multiply(c.matrixWorldInverse);
    const vis = hide.map(o => o.visible); hide.forEach(o => o.visible = false);
    const on = U.uReflOn.value; U.uReflOn.value = 0;
    renderer.setRenderTarget(this.rt); renderer.clear(); renderer.render(scene, c); renderer.setRenderTarget(null);
    U.uReflOn.value = on; hide.forEach((o, i) => o.visible = vis[i]);
  }
}

// ---- post: HDR scene -> bloom pyramid -> grade --------------------------------
const FSV = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy,0.0,1.0); }';
export class Post {
  constructor(renderer) {
    this.r = renderer; this.scene = new THREE.Scene(); this.cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    this.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); this.quad.frustumCulled = false; this.scene.add(this.quad);
    const mk = (f, u, extra) => new THREE.ShaderMaterial({ vertexShader: FSV, fragmentShader: f, uniforms: u, depthTest: false, depthWrite: false, toneMapped: false, ...extra });
    this.down = mk(`varying vec2 vUv; uniform sampler2D t; uniform vec2 px; uniform float first;
      vec3 s(vec2 o){ vec3 c = min(texture2D(t,vUv+o*px).rgb, vec3(24.0)); if(first>0.5){ float l=max(c.r,max(c.g,c.b)); c*=smoothstep(0.75,2.6,l); c/=1.0+l*0.10; } return c; }
      void main(){ vec3 c=s(vec2(0.0))*4.0; c+=s(vec2(-1,-1))+s(vec2(1,-1))+s(vec2(-1,1))+s(vec2(1,1)); gl_FragColor=vec4(c/8.0,1.0); }`,
      { t: { value: null }, px: { value: new THREE.Vector2() }, first: { value: 0 } });
    this.up = mk(`varying vec2 vUv; uniform sampler2D t; uniform vec2 px; uniform float g;
      void main(){ vec3 c=vec3(0.0); c+=texture2D(t,vUv+vec2(-2,0)*px).rgb+texture2D(t,vUv+vec2(2,0)*px).rgb+texture2D(t,vUv+vec2(0,2)*px).rgb+texture2D(t,vUv+vec2(0,-2)*px).rgb;
      c+=2.0*(texture2D(t,vUv+vec2(-1,1)*px).rgb+texture2D(t,vUv+vec2(1,1)*px).rgb+texture2D(t,vUv+vec2(1,-1)*px).rgb+texture2D(t,vUv+vec2(-1,-1)*px).rgb); gl_FragColor=vec4(c/12.0*g,1.0); }`,
      { t: { value: null }, px: { value: new THREE.Vector2() }, g: { value: 1 } }, { blending: THREE.AdditiveBlending, transparent: true });
    this.fin = mk(`varying vec2 vUv; uniform sampler2D t, b; uniform float time, bloom, fade, asp;
      float h(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453); }
      vec3 aces(vec3 x){ return clamp((x*(2.51*x+0.03))/(x*(2.43*x+0.59)+0.14),0.0,1.0); }
      void main(){ vec2 c=vUv-0.5; float r2=dot(c*vec2(asp,1.0),c*vec2(asp,1.0));
        vec3 col=texture2D(t,vUv).rgb; if(bloom>0.0){ vec2 ca=c*r2*0.0016; col.r=texture2D(t,vUv+ca).r; col.b=texture2D(t,vUv-ca).b; }
        col += texture2D(b,vUv).rgb*bloom;
        col *= 1.72*(1.0-0.40*smoothstep(0.10,1.0,r2));
        col = aces(col);
        float l=dot(col,vec3(0.2126,0.7152,0.0722));
        col = mix(vec3(l),col,0.98);
        col += (1.0-smoothstep(0.0,0.35,l))*vec3(-0.010,0.004,0.022);     // cool shadows
        col *= mix(vec3(1.0),vec3(1.01,1.0,0.98),smoothstep(0.3,0.9,l)); // warm lights
        col = pow(max(col,0.0),vec3(1.0/2.2));
        col += (h(vUv*vec2(1613.0,911.0)+fract(time)*7.0)-0.5)*0.022;
        gl_FragColor=vec4(col*fade,1.0); }`,
      { t: { value: null }, b: { value: null }, time: U.uTime, bloom: { value: 0.55 }, fade: { value: 1 }, asp: { value: 1 } });
    this.lv = [];
  }
  size(w, h, samples, bloom) {
    this.rt?.dispose(); this.lv.forEach(x => x.dispose()); this.lv = [];
    this.rt = new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, samples });
    this.fin.uniforms.asp.value = w / h; this.fin.uniforms.bloom.value = bloom ? 0.24 : 0;
    if (bloom) for (let i = 0; i < 6; i++) { w = Math.max(2, w >> 1); h = Math.max(2, h >> 1); this.lv.push(new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, depthBuffer: false })); }
  }
  pass(mat, target) { this.quad.material = mat; this.r.setRenderTarget(target); this.r.render(this.scene, this.cam); }
  render(scene, cam) {
    const r = this.r; r.autoClear = false;
    r.setRenderTarget(this.rt); r.clear(); r.render(scene, cam);
    let src = this.rt; const d = this.down.uniforms, u = this.up.uniforms;
    if (this.lv.length) {
      this.lv.forEach((l, i) => { d.t.value = src.texture; d.px.value.set(1 / src.width, 1 / src.height); d.first.value = i ? 0 : 1; this.pass(this.down, l); src = l; });
      for (let i = this.lv.length - 1; i > 0; i--) { u.t.value = this.lv[i].texture; u.px.value.set(1 / this.lv[i].width, 1 / this.lv[i].height); u.g.value = 0.85; this.pass(this.up, this.lv[i - 1]); }
    }
    this.fin.uniforms.t.value = this.rt.texture; this.fin.uniforms.b.value = this.lv[0]?.texture ?? null;
    this.pass(this.fin, null);
  }
}
