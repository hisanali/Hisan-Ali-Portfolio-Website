// Lujain Reef: shared 3D toolkit. Maths helpers, geometry builders and the water optics that every
// material in the film shares, so a coral looks right whether you see it from the air, from the
// surface, from beside it or from inside the glass dome.
import * as THREE from '/templates/lib/three.module.min.js';
export { THREE };

export const clamp = (v, a = 0, b = 1) => (v < a ? a : v > b ? b : v);
export const lerp = (a, b, t) => a + (b - a) * t;
export const sm = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
export const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
export function rng(seed) {
  let s = seed >>> 0;
  return () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
// smooth value noise (2D) for terrain and placement
const P = new Uint8Array(512); { const r = rng(7); const a = [...Array(256).keys()]; for (let i = 255; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } for (let i = 0; i < 512; i++) P[i] = a[i & 255]; }
const fade = (t) => t * t * t * (t * (t * 6 - 15) + 10);
const grad = (h, x, y) => { const u = (h & 1) ? x : -x, v = (h & 2) ? y : -y; return (h & 4) ? u + v * 0.5 : v + u * 0.5; };
export function noise2(x, y) {
  const X = Math.floor(x) & 255, Y = Math.floor(y) & 255; x -= Math.floor(x); y -= Math.floor(y);
  const u = fade(x), v = fade(y), A = P[X] + Y, B = P[X + 1] + Y;
  return lerp(lerp(grad(P[A], x, y), grad(P[B], x - 1, y), u), lerp(grad(P[A + 1], x, y - 1), grad(P[B + 1], x - 1, y - 1), u), v);
}
export const fbm = (x, y, o = 4) => { let s = 0, a = 0.5, f = 1; for (let i = 0; i < o; i++) { s += a * noise2(x * f, y * f); f *= 2.03; a *= 0.5; } return s; };

/* ---------- geometry ---------- */
// merge geometries (each with an optional matrix and colour) into one non-indexed geometry
export function merge(parts, withColor = false) {
  let n = 0;
  const gs = parts.map((p) => { const g = p.g.index ? p.g.toNonIndexed() : p.g.clone(); if (p.m) g.applyMatrix4(p.m); n += g.attributes.position.count; return g; });
  const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), uv = new Float32Array(n * 2), col = withColor ? new Float32Array(n * 3) : null;
  let o = 0;
  gs.forEach((g, i) => {
    const c = g.attributes.position.count;
    pos.set(g.attributes.position.array, o * 3);
    if (!g.attributes.normal) g.computeVertexNormals();
    nor.set(g.attributes.normal.array, o * 3);
    if (g.attributes.uv) uv.set(g.attributes.uv.array, o * 2);
    if (col) {
      const cc = parts[i].c || [1, 1, 1], gc = g.attributes.color;
      for (let k = 0; k < c; k++) { col[(o + k) * 3] = cc[0] * (gc ? gc.getX(k) : 1); col[(o + k) * 3 + 1] = cc[1] * (gc ? gc.getY(k) : 1); col[(o + k) * 3 + 2] = cc[2] * (gc ? gc.getZ(k) : 1); }
    }
    o += c; g.dispose();
  });
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  out.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
  out.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  if (col) out.setAttribute('color', new THREE.BufferAttribute(col, 3));
  out.computeBoundingSphere();
  return out;
}
const _q = new THREE.Quaternion(), _e = new THREE.Euler(), _v = new THREE.Vector3(), _s = new THREE.Vector3();
export const M = (x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = sx, sz = sx) =>
  new THREE.Matrix4().compose(_v.set(x, y, z), _q.setFromEuler(_e.set(rx, ry, rz, 'YXZ')), _s.set(sx, sy, sz));

// box with rounded edges (exact normals, clean from every angle)
export function rbox(w, h, d, r = 0.03, k = 2) {
  r = Math.max(0.001, Math.min(r, w / 2 - 1e-4, h / 2 - 1e-4, d / 2 - 1e-4));
  const n = 2 * k + 1, g = new THREE.BoxGeometry(1, 1, 1, n, n, n);
  const p = g.attributes.position, nm = g.attributes.normal, half = [w / 2, h / 2, d / 2];
  const place = (c, hf) => { const i = Math.round((c + 0.5) * n); if (i <= k) return -hf + r * (i / k); if (i >= n - k) return hf - r * ((n - i) / k); return 0; };
  for (let i = 0; i < p.count; i++) {
    const c = [p.getX(i), p.getY(i), p.getZ(i)], q = [0, 0, 0], v = [0, 0, 0];
    for (let a = 0; a < 3; a++) { v[a] = place(c[a], half[a]); const inner = half[a] - r; q[a] = clamp(v[a], -inner, inner); }
    let dx = v[0] - q[0], dy = v[1] - q[1], dz = v[2] - q[2]; const l = Math.hypot(dx, dy, dz);
    if (l > 1e-7) { dx /= l; dy /= l; dz /= l; p.setXYZ(i, q[0] + dx * r, q[1] + dy * r, q[2] + dz * r); nm.setXYZ(i, dx, dy, dz); } else p.setXYZ(i, v[0], v[1], v[2]);
  }
  return g;
}
export const lathe = (pts, seg = 32, phi0 = 0, len = Math.PI * 2) => new THREE.LatheGeometry(pts.map((q) => new THREE.Vector2(q[0], q[1])), seg, phi0, len);
// end caps for a lathe swept through less than a full turn, so its cut ends are closed
export function latheCaps(pts, phi0, len) {
  const sh = new THREE.Shape(pts.map((q) => new THREE.Vector2(q[0], q[1])));
  const a = new THREE.ShapeGeometry(sh).toNonIndexed(), b = a.clone();
  a.rotateY(phi0 - Math.PI / 2);
  const p = b.attributes.position.array; for (let i = 0; i < p.length; i += 9) for (let k = 0; k < 3; k++) { const t = p[i + 3 + k]; p[i + 3 + k] = p[i + 6 + k]; p[i + 6 + k] = t; }
  b.computeVertexNormals(); b.rotateY(phi0 + len - Math.PI / 2);
  return [a, b];
}
export function tube(pts, r = 0.02, seg = 24, radial = 8, closed = false) {
  const c = new THREE.CatmullRomCurve3(pts.map((q) => new THREE.Vector3(q[0], q[1], q[2])), closed, 'centripetal');
  return new THREE.TubeGeometry(c, seg, r, radial, closed);
}
// a tube whose radius follows r(t), closed with round caps: branches, trunks, fins
export function taper(pts, r0, r1, seg = 10, radial = 7, cap = true) {
  const c = new THREE.CatmullRomCurve3(pts.map((q) => new THREE.Vector3(q[0], q[1], q[2])), false, 'centripetal');
  const fr = c.computeFrenetFrames(seg, false), P = [], N = [], I = [];
  const rad = (t) => lerp(r0, r1, Math.pow(t, 0.85));
  for (let i = 0; i <= seg; i++) {
    const t = i / seg, o = c.getPointAt(t), n = fr.normals[i], b = fr.binormals[i], r = rad(t);
    for (let j = 0; j <= radial; j++) {
      const a = j / radial * Math.PI * 2, cs = Math.cos(a), sn = Math.sin(a);
      const nx = cs * n.x + sn * b.x, ny = cs * n.y + sn * b.y, nz = cs * n.z + sn * b.z;
      P.push(o.x + nx * r, o.y + ny * r, o.z + nz * r); N.push(nx, ny, nz);
    }
  }
  for (let i = 0; i < seg; i++) for (let j = 0; j < radial; j++) { const a = i * (radial + 1) + j, b = a + radial + 1; I.push(a, b, a + 1, b, b + 1, a + 1); }
  if (cap) { // a small dome on the tip
    const tEnd = c.getPointAt(1), tan = c.getTangentAt(1), n = fr.normals[seg], b = fr.binormals[seg], r = rad(1), base = P.length / 3, rings = 3;
    for (let k = 1; k <= rings; k++) {
      const ang = k / rings * Math.PI / 2, rr = Math.cos(ang) * r, off = Math.sin(ang) * r;
      for (let j = 0; j <= radial; j++) {
        const a = j / radial * Math.PI * 2, cs = Math.cos(a), sn = Math.sin(a);
        const nx = cs * n.x + sn * b.x, ny = cs * n.y + sn * b.y, nz = cs * n.z + sn * b.z;
        P.push(tEnd.x + nx * rr + tan.x * off, tEnd.y + ny * rr + tan.y * off, tEnd.z + nz * rr + tan.z * off);
        const nn = _v.set(nx * Math.cos(ang) + tan.x * Math.sin(ang), ny * Math.cos(ang) + tan.y * Math.sin(ang), nz * Math.cos(ang) + tan.z * Math.sin(ang)).normalize();
        N.push(nn.x, nn.y, nn.z);
      }
    }
    for (let k = 0; k < rings; k++) {
      const r0i = k === 0 ? seg * (radial + 1) : base + (k - 1) * (radial + 1), r1i = base + k * (radial + 1);
      for (let j = 0; j < radial; j++) I.push(r0i + j, r1i + j, r0i + j + 1, r1i + j, r1i + j + 1, r0i + j + 1);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(P.length / 3 * 2), 2));
  g.setIndex(I);
  return g;
}

/* ---------- textures ---------- */
export function ctex(w, h, draw, o = {}) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  if (o.srgb !== false) t.colorSpace = THREE.SRGBColorSpace;
  if (o.repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; }
  t.anisotropy = o.aniso || 4;
  return t;
}
let _glow;
export function glowTex() {
  return _glow || (_glow = ctex(128, 128, (x, w) => {
    const g = x.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2);
    g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.2, 'rgba(255,255,255,.5)'); g.addColorStop(0.5, 'rgba(255,255,255,.12)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = g; x.fillRect(0, 0, w, w);
  }));
}

/* ---------- the shared optics ---------- */
// One set of uniforms, shared by reference with every patched material.
export const WU = {
  uCam: { value: new THREE.Vector3() },
  uTime: { value: 0 },
  uSun: { value: new THREE.Vector3(-0.62, 0.21, 0.76).normalize() },
  uSunU: { value: new THREE.Vector3(-0.466, 0.675, 0.571).normalize() },
  uDomeC: { value: new THREE.Vector3(0, -1000, 0) },
  uDomeR: { value: 0.01 },
  uDensity: { value: 1 },
  uHaze: { value: new THREE.Color(0xe7b48a) },
  uCaust: { value: 1 },
  uInSun: { value: 0.16 },
};

export const OPTICS = /* glsl */`
uniform vec3 uCam; uniform float uTime; uniform vec3 uSun; uniform vec3 uSunU; uniform vec3 uDomeC; uniform float uDomeR; uniform float uDensity; uniform vec3 uHaze; uniform float uCaust; uniform float uInSun;
const vec3 LR_SIGA = vec3(0.13, 0.042, 0.03);
const float LR_SIGS = 0.046;
const vec3 LR_SIGL = vec3(0.05, 0.022, 0.016);
vec3 lrWaterBase(float d){
  vec3 sh = vec3(0.045, 0.46, 0.62), mi = vec3(0.01, 0.2, 0.44), de = vec3(0.003, 0.055, 0.18);
  return d < 12.0 ? mix(sh, mi, d / 12.0) : mix(mi, de, clamp((d - 12.0) / 30.0, 0.0, 1.0));
}
vec3 lrWaterCol(vec3 dir, float d){
  float up = dir.y * 0.5 + 0.5;
  vec3 c = lrWaterBase(d) * (0.42 + 0.95 * up * up);
  float s = max(dot(dir, uSunU), 0.0);
  c += vec3(0.30, 0.62, 0.58) * (pow(s, 5.0) * 0.32 + pow(s, 40.0) * 0.35) * exp(-d * 0.05);
  return c;
}
float lrCaustic(vec2 p, float t){
  vec2 i = p; float c = 1.0; const float inten = 0.005;
  for (int n = 0; n < 4; n++) {
    float tt = t * (1.0 - (3.5 / float(n + 1)));
    i = p + vec2(cos(tt - i.x) + sin(tt + i.y), sin(tt - i.y) + cos(tt + i.x));
    c += 1.0 / length(vec2(p.x / (sin(i.x + tt) / inten), p.y / (cos(i.y + tt) / inten)));
  }
  c /= 4.0; c = 1.17 - pow(c, 1.4);
  return pow(abs(c), 8.0);
}
// water path from the eye to P: length under water (minus the air inside the dome), mean depth, air length
float lrPath(vec3 P, out float md, out float al){
  vec3 A = uCam, d = P - A; float L = length(d); vec3 dir = d / max(L, 1e-4);
  float t0 = 0.0, t1 = 0.0;
  if (A.y < 0.0 && P.y < 0.0) { t0 = 0.0; t1 = 1.0; }
  else if (A.y < 0.0 || P.y < 0.0) { float tc = A.y / (A.y - P.y); if (A.y < 0.0) { t0 = 0.0; t1 = tc; } else { t0 = tc; t1 = 1.0; } }
  float wl = (t1 - t0) * L;
  if (wl > 0.0) {
    vec3 oc = A - uDomeC; float b = dot(oc, dir), c = dot(oc, oc) - uDomeR * uDomeR, h = b * b - c;
    if (h > 0.0) { h = sqrt(h); float s0 = (-b - h) / L, s1 = (-b + h) / L; wl -= max(0.0, min(t1, s1) - max(t0, s0)) * L; }
  }
  md = A.y < 0.0 ? -A.y + max(0.0, -dir.y) * 22.0 : max(0.0, -(A.y + d.y * (t0 + t1) * 0.5));
  al = A.y > 0.0 ? (t0 > 0.0 ? t0 * L : (P.y >= 0.0 ? L : 0.0)) : 0.0;
  return max(wl, 0.0) * uDensity;
}
// colour of a surface point P (linear, HDR) as it reaches the eye through air, water and glass
vec3 lrOptics(vec3 col, vec3 P){
  float md, al; float wl = lrPath(P, md, al);
  vec3 dir = normalize(P - uCam);
  if (wl > 0.0) col = col * exp(-LR_SIGA * wl) + lrWaterCol(dir, md) * (1.0 - exp(-LR_SIGS * wl));
  if (al > 0.0) col = mix(col, uHaze, 1.0 - exp(-al * 0.00042));
  return col;
}
// light from a glowing source: only dimmed on the way, nothing added
vec3 lrTrans(vec3 P){
  float md, al; float wl = lrPath(P, md, al);
  return exp(-LR_SIGA * wl * 1.15) * exp(-al * 0.00042);
}
`;

// Patch a built-in material: world position varying, caustics and depth light loss for things under the
// water, the shared optics on the way to the eye. kind: 'wet' (default), 'dry' (above water, e.g. sky
// lit island), 'inside' (lit by the dome lamps; the sun reaches it only faintly).
export function patch(mat, { kind = 'wet', sway = null, extraUniforms = null } = {}) {
  mat.userData.kind = kind;
  const prev = mat.onBeforeCompile;
  mat.onBeforeCompile = (sh, r) => {
    Object.assign(sh.uniforms, WU);
    if (extraUniforms) Object.assign(sh.uniforms, extraUniforms);
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vLrW;\n' + (sway ? 'uniform float uTime;\n' : ''))
      .replace('#include <begin_vertex>', '#include <begin_vertex>\n' + (sway || ''))
      .replace('#include <project_vertex>', `#include <project_vertex>
  { vec4 lw = vec4(transformed, 1.0);
  #ifdef USE_INSTANCING
    lw = instanceMatrix * lw;
  #endif
    vLrW = (modelMatrix * lw).xyz; }`);
    let lightsBegin = THREE.ShaderChunk.lights_fragment_begin;
    if (kind === 'inside') lightsBegin = lightsBegin.replace('getDirectionalLightInfo( directionalLight, directLight );', 'getDirectionalLightInfo( directionalLight, directLight ); directLight.color *= uInSun * vec3(0.45, 0.85, 1.0);');
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vLrW;\n' + OPTICS)
      .replace('#include <lights_fragment_begin>', lightsBegin)
      .replace('#include <opaque_fragment>', `{
    vec3 wN = inverseTransformDirection(normal, viewMatrix);
    float dep = max(0.0, -vLrW.y);
    ${kind === 'wet' ? `
    if (vLrW.y < 0.15) {
      vec2 cp = (vLrW.xz - uSunU.xz / uSunU.y * vLrW.y) * 1.45;
      float fw = length(fwidth(cp));
      float ca = lrCaustic(mod(cp, 6.2831853) - 250.0, uTime * 0.55) * 0.75 + lrCaustic(mod(cp * 0.61 + vec2(3.1, 1.3), 6.2831853) - 250.0, uTime * 0.43 + 2.0) * 0.55;
      ca *= (1.0 - smoothstep(0.05, 0.3, fw)) * smoothstep(0.15, -0.6, vLrW.y);
      float lit = clamp(dot(wN, uSunU) * 0.7 + 0.3, 0.0, 1.0);
      outgoingLight += diffuseColor.rgb * vec3(0.75, 1.0, 1.0) * ca * lit * uCaust * 1.1 * exp(-dep * 0.05);
      outgoingLight *= exp(-LR_SIGL * dep);
    }` : ''}
    ${kind === 'inside' ? `
    { vec2 cp = vLrW.xz * 1.2; float fw = length(fwidth(cp));
      float ca = lrCaustic(mod(cp, 6.2831853) - 250.0, uTime * 0.5);
      ca *= (1.0 - smoothstep(0.05, 0.3, fw)) * max(wN.y, 0.0);
      outgoingLight += diffuseColor.rgb * vec3(0.25, 0.6, 0.75) * ca * 0.18 * uCaust; }` : ''}
    outgoingLight = lrOptics(outgoingLight, vLrW);
  }
  #include <opaque_fragment>`);
    if (prev) prev(sh, r);
  };
  mat.customProgramCacheKey = () => 'lr-' + kind + (sway ? '-s' + sway.length : '') + (extraUniforms ? '-x' : '');
  return mat;
}

// soft additive glow sprite that also sits in the water
export function glowMat(color, opacity = 1, { optics = true, size = 1 } = {}) {
  return new THREE.ShaderMaterial({
    uniforms: { ...WU, uCol: { value: new THREE.Color(color) }, uOp: { value: opacity }, map: { value: glowTex() } },
    vertexShader: `varying vec2 vUv; varying vec3 vW; void main(){ vUv = uv; vec4 wc = modelMatrix * vec4(0.,0.,0.,1.); vW = wc.xyz;
      vec4 mv = viewMatrix * wc; vec2 sc = vec2(length(modelMatrix[0].xyz), length(modelMatrix[1].xyz)); mv.xy += position.xy * sc; gl_Position = projectionMatrix * mv; }`,
    fragmentShader: `uniform vec3 uCol; uniform float uOp; uniform sampler2D map; varying vec2 vUv; varying vec3 vW;\n${OPTICS}
      void main(){ float a = texture2D(map, vUv).a * uOp; vec3 c = uCol * a; ${optics ? 'c *= lrTrans(vW);' : ''}
      gl_FragColor = vec4(c, 1.0);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }`,
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: true,
  });
}
export function glowSprite(mat, s) { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), mat); m.scale.set(s, s, 1); m.frustumCulled = false; return m; }
