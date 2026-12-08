// Lujain Reef: the living reef. Corals grown in code, fish that swim on the GPU, light shafts, marine snow.
import { THREE, clamp, lerp, sm, rng, fbm, noise2, merge, M, rbox, lathe, taper, WU, OPTICS, patch, ctex } from '/templates/lujain-reef/demo/kit.js';
import { D, F, R, ENTRY, SHAFT, BOAT, height, KEYS } from '/templates/lujain-reef/demo/world.js';

const V3 = (x, y, z) => new THREE.Vector3(x, y, z);

/* ---------- coral and rock geometry ---------- */
function staghorn(seed, phone) {
  const r = rng(seed), parts = [];
  const cBase = [0.55, 0.42, 0.34], cTip = [1.0, 0.86, 0.9];
  const branch = (p, dir, len, rad, depth) => {
    const pts = [p.clone()]; const q = p.clone(), d = dir.clone();
    for (let i = 1; i <= 3; i++) { d.x += (r() - 0.5) * 0.35; d.z += (r() - 0.5) * 0.35; d.y = Math.max(d.y, 0.25); d.normalize(); q.addScaledVector(d, len / 3); pts.push(q.clone()); }
    const g = taper(pts.map((v) => [v.x, v.y, v.z]), rad, rad * (depth ? 0.72 : 0.55), 3, phone ? 4 : 5, depth === 0);
    const n = g.attributes.position.count, col = new Float32Array(n * 3), P = g.attributes.position;
    for (let i = 0; i < n; i++) { const t = clamp(P.getY(i) / 1.1); for (let k = 0; k < 3; k++) col[i * 3 + k] = lerp(cBase[k], cTip[k], depth === 0 ? Math.max(t, 0.55) : t * 0.8); }
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    parts.push({ g });
    if (depth > 0) {
      const kids = 1 + Math.floor(r() * 2.2);
      for (let k = 0; k < kids; k++) {
        const at = pts[1 + Math.floor(r() * 2)], nd = d.clone().applyAxisAngle(V3(0, 1, 0), (r() - 0.5) * 2.4).add(V3((r() - 0.5) * 0.6, 0.4, (r() - 0.5) * 0.6)).normalize();
        branch(at, nd, len * 0.72, rad * 0.68, depth - 1);
      }
      branch(q, d.clone().add(V3((r() - 0.5) * 0.3, 0.2, (r() - 0.5) * 0.3)).normalize(), len * 0.7, rad * 0.7, depth - 1);
    }
  };
  const n = 5 + Math.floor(r() * 3);
  for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2 + r(); branch(V3(Math.cos(a) * 0.08, -0.12, Math.sin(a) * 0.08), V3(Math.cos(a) * 0.7, 1, Math.sin(a) * 0.7).normalize(), 0.42 + r() * 0.15, 0.045, phone ? 1 : 2); }
  return merge(parts, true);
}
function tableCoral(seed) {
  const r = rng(seed), seg = 36;
  const g = lathe([[0, -0.2], [0.09, -0.2], [0.08, 0.2], [0.11, 0.33], [0.5, 0.4], [0.95, 0.46], [1.08, 0.5], [1.1, 0.54], [1.0, 0.56], [0.5, 0.52], [0.12, 0.46], [0, 0.46]], seg);
  const P = g.attributes.position, col = new Float32Array(P.count * 3), ph = r() * 6;
  for (let i = 0; i < P.count; i++) {
    const x = P.getX(i), y = P.getY(i), z = P.getZ(i), rr = Math.hypot(x, z), a = Math.atan2(z, x);
    const w = Math.sin(a * 5 + ph) * 0.05 * rr + Math.sin(a * 11) * 0.02 * rr;
    P.setY(i, y + w + rr * rr * 0.03);
    const top = y > 0.4 ? 1 : 0; const t = clamp(rr / 1.1);
    col[i * 3] = lerp(0.45, 0.78, t * top); col[i * 3 + 1] = lerp(0.42, 0.7, t * top); col[i * 3 + 2] = lerp(0.3, 0.55, t * top);
  }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.computeVertexNormals();
  return g;
}
function boulder(seed, detail = 3, lump = 0.22, flat = 0.62) {
  const r = rng(seed), g = new THREE.IcosahedronGeometry(1, detail), P = g.attributes.position, o = [r() * 9, r() * 9, r() * 9];
  for (let i = 0; i < P.count; i++) {
    const x = P.getX(i), y = P.getY(i), z = P.getZ(i);
    const n = 1 + lump * (noise2(x * 1.6 + o[0], z * 1.6 + y * 1.3 + o[1]) + 0.5 * noise2(x * 3.7 + o[2], y * 3.7));
    P.setXYZ(i, x * n, (y > 0 ? y * flat : y * 0.35) * n, z * n);
  }
  g.computeVertexNormals();
  return g;
}
function seaFan(seed, phone) {
  const r = rng(seed), parts = [];
  const br = (x, y, a, len, rad, depth) => {
    const pts = [[x, y, 0]]; let px = x, py = y, aa = a;
    for (let i = 0; i < 3; i++) { aa += (r() - 0.5) * 0.4; px += Math.sin(aa) * len / 3; py += Math.cos(aa) * len / 3; pts.push([px, py, (r() - 0.5) * 0.04]); }
    parts.push({ g: taper(pts, rad, rad * 0.7, 3, 4, depth === 0) });
    if (depth > 0) { br(px, py, aa - 0.45 - r() * 0.2, len * 0.78, rad * 0.75, depth - 1); br(px, py, aa + 0.45 + r() * 0.2, len * 0.78, rad * 0.75, depth - 1); }
  };
  br(0, -0.1, 0, 0.35, 0.03, phone ? 4 : 5);
  return merge(parts);
}
function sponge(seed) {
  const r = rng(seed), h = 0.7 + r() * 0.5, rr = 0.28 + r() * 0.12;
  return lathe([[0, -0.2], [rr * 0.7, -0.2], [rr, h * 0.3], [rr * 1.15, h * 0.75], [rr * 1.1, h], [rr * 0.98, h + 0.03], [rr * 0.82, h * 0.98], [rr * 0.75, h * 0.6], [rr * 0.5, h * 0.2], [0, h * 0.18]], 22);
}
function whips(seed) {
  const r = rng(seed), parts = [];
  for (let i = 0; i < 7; i++) { const a = r() * 6.28, L = 0.9 + r() * 0.8, lean = 0.2 + r() * 0.3; parts.push({ g: taper([[0, -0.1, 0], [Math.cos(a) * lean * 0.3, L * 0.4, Math.sin(a) * lean * 0.3], [Math.cos(a) * lean, L, Math.sin(a) * lean]], 0.022, 0.012, 6, 5, true) }); }
  return merge(parts);
}
function anemone(seed) {
  const r = rng(seed), parts = [{ g: lathe([[0, -0.1], [0.22, -0.1], [0.2, 0.12], [0.26, 0.18], [0, 0.18]], 20) }];
  for (let i = 0; i < 40; i++) { const a = r() * 6.28, d = Math.sqrt(r()) * 0.22, L = 0.14 + r() * 0.1; parts.push({ g: taper([[Math.cos(a) * d, 0.16, Math.sin(a) * d], [Math.cos(a) * (d + 0.05), 0.16 + L * 0.6, Math.sin(a) * (d + 0.05)], [Math.cos(a) * (d + 0.1), 0.16 + L, Math.sin(a) * (d + 0.1)]], 0.014, 0.01, 3, 4, true) }); }
  return merge(parts);
}

/* ---------- swimmers: every creature follows its own loop, computed on the GPU ---------- */
const SWIM_HEAD = /* glsl */`
uniform vec3 uCam;
attribute vec3 aC; attribute vec4 aR; attribute vec4 aS; attribute vec4 aT;
vec3 lrPathP(float s){
  vec3 q = vec3(cos(s) * aR.x, sin(2.0 * s) * aR.z + sin(s * 3.0 + aS.y * 1.7) * aR.z * 0.35, sin(s) * aR.y);
  float c = cos(aR.w), sn = sin(aR.w);
  return aC + vec3(q.x * c - q.z * sn, q.y, q.x * sn + q.z * c);
}
`;
const SWIM_NORMAL = /* glsl */`
  float lrS = aS.y + uTime * aS.x;
  vec3 lrP0 = lrPathP(lrS);
  vec3 lrF = normalize(lrPathP(lrS + 0.015 * sign(aS.x + 1e-6)) - lrP0);
  vec3 lrRt = normalize(cross(lrF, vec3(0.0, 1.0, 0.0)));
  vec3 lrUp = cross(lrRt, lrF);
  objectNormal = lrF * objectNormal.x + lrUp * objectNormal.y + lrRt * objectNormal.z;
`;
const swimBegin = (wiggle) => /* glsl */`
  { // keep every swimmer out of the camera's near zone: it is pushed out to a 4.5 m bubble, then shrinks if still close
    vec3 lrDc = lrP0 - uCam; float lrDd = length(lrDc);
    lrP0 += lrDc / max(lrDd, 1e-3) * max(0.0, 4.5 - lrDd) * 0.9;
    float lrNear = smoothstep(1.2, 3.8, distance(lrP0, uCam)); vec3 lp = transformed * aT.w * lrNear; float u = uv.x;
    ${wiggle}
    transformed = lrP0 + lrRt * aS.z + lrUp * aS.w + vec3(0.0, sin(uTime * 0.7 + aS.y * 5.0) * 0.12, 0.0) + lrF * lp.x + lrUp * lp.y + lrRt * lp.z; }
`;
function swimMat(base, wiggle) {
  const m = base;
  const prev = patch(m).onBeforeCompile;
  m.onBeforeCompile = (sh, r) => {
    prev(sh, r);
    sh.vertexShader = sh.vertexShader
      .replace('void main() {', SWIM_HEAD + '\nvoid main() {')
      .replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\n' + SWIM_NORMAL)
      .replace('#include <begin_vertex>', '#include <begin_vertex>\n' + swimBegin(wiggle))
      .replace('#include <color_vertex>', '#include <color_vertex>\n#ifdef USE_COLOR\nvColor.rgb *= aT.rgb;\n#endif');
    if (!/uniform float uTime;/.test(sh.vertexShader.split('void main')[0])) sh.vertexShader = 'uniform float uTime;\n' + sh.vertexShader;
  };
  m.customProgramCacheKey = () => 'lr-swim-' + wiggle;
  return m;
}
// body of revolution along +x (nose at +x), flattened; colour(u, side) where side is -1 (belly) .. 1 (back)
function bodyGeo({ len, h, w, prof, color, nu = 22, nv = 14 }) {
  const P = [], C = [], U = [], I = [];
  for (let i = 0; i <= nu; i++) {
    const u = i / nu, r = prof(u);
    for (let j = 0; j <= nv; j++) {
      const v = j / nv * Math.PI * 2, s = Math.sin(v), c = Math.cos(v);
      P.push(len * (0.5 - u), h * r * s + h * 0.08 * r * (s < 0 ? s : 0), w * r * c);
      const col = color(u, s, c); C.push(col[0], col[1], col[2]); U.push(u, 0);
    }
  }
  for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { const a = i * (nv + 1) + j, b = a + nv + 1; I.push(a, a + 1, b, b, a + 1, b + 1); }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2));
  g.setIndex(I); g.computeVertexNormals();
  return g.toNonIndexed();
}
// a thin fin from an outline (x, y) in the fish's plane, coloured flat
function fin(pts, col, thick = 0.004, at = [0, 0, 0], rot = [0, 0, 0], len = 1) {
  const s = new THREE.Shape(pts.map((p) => new THREE.Vector2(p[0], p[1])));
  const g = new THREE.ExtrudeGeometry(s, { depth: thick, bevelEnabled: false }); g.translate(0, 0, -thick / 2);
  g.applyMatrix4(M(at[0], at[1], at[2], rot[0], rot[1], rot[2]));
  const n = g.attributes.position.count, c = new Float32Array(n * 3), uv = new Float32Array(n * 2), P = g.attributes.position;
  for (let i = 0; i < n; i++) { c.set(col, i * 3); uv[i * 2] = clamp(0.5 - P.getX(i) / len, 0, 1.2); }
  g.setAttribute('color', new THREE.BufferAttribute(c, 3)); g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  return g;
}
// fish outline: rounded snout, deepest a third of the way back, a slim tail stalk
const spindle = (a = 0.5, b = 1.4) => { const um = a / (a + b), k = 1 / (Math.pow(um, a) * Math.pow(1 - um, b)); return (u) => Math.min(1, k * Math.pow(u, a) * Math.pow(Math.max(0, 1 - u), b)); };
function fishKinds() {
  const fus = merge([
    { g: bodyGeo({ len: 0.34, h: 0.075, w: 0.038, prof: spindle(0.55, 1.35), color: (u, s) => (s > 0.62 ? [0.08, 0.24, 0.62] : s > 0.3 ? [1.0, 0.74, 0.1] : s > -0.38 ? [0.14, 0.44, 0.9] : [0.62, 0.76, 0.9]).map((c) => (u < 0.1 && Math.abs(s) < 0.4 ? c * 0.45 : c)) }) },
    { g: fin([[0, 0], [-0.09, 0.07], [-0.07, 0.0], [-0.09, -0.07]], [1.0, 0.76, 0.2], 0.004, [-0.15, 0, 0], [0, 0, 0], 0.34) },
  ], true);
  const snap = merge([
    { g: bodyGeo({ len: 0.3, h: 0.1, w: 0.045, prof: spindle(0.5, 1.3), color: (u, s) => { if (s < -0.35) return [0.95, 0.95, 0.9]; const band = Math.abs(Math.sin(s * 7.5)) > 0.86 && u > 0.12 && u < 0.85; return band ? [0.35, 0.65, 1.0] : [1.0, 0.82, 0.12]; } }) },
    { g: fin([[0, 0], [-0.08, 0.06], [-0.065, 0], [-0.08, -0.06]], [1.0, 0.8, 0.15], 0.004, [-0.13, 0, 0], [0, 0, 0], 0.3) },
    { g: fin([[0.06, 0.08], [-0.08, 0.075], [-0.1, 0.03], [0.08, 0.04]], [1.0, 0.8, 0.2], 0.003, [0, 0, 0], [0, 0, 0], 0.3) },
  ], true);
  const chromis = merge([
    { g: bodyGeo({ len: 0.1, h: 0.04, w: 0.018, nu: 12, nv: 10, prof: spindle(0.5, 1.2), color: (u, s) => (s > -0.2 ? [0.45, 0.95, 0.9] : [0.75, 1.0, 0.95]) }) },
    { g: fin([[0, 0], [-0.03, 0.022], [-0.024, 0], [-0.03, -0.022]], [0.5, 0.95, 0.9], 0.002, [-0.045, 0, 0], [0, 0, 0], 0.1) },
  ], true);
  const butter = merge([
    { g: bodyGeo({ len: 0.2, h: 0.13, w: 0.028, nu: 16, nv: 14, prof: (u) => Math.min(1, 1.9 * Math.pow(u, 0.5) * Math.pow(Math.max(0, 1 - u), 0.55)), color: (u, s) => (u > 0.2 && u < 0.3 ? [0.08, 0.08, 0.1] : u > 0.78 ? [0.1, 0.1, 0.12] : s > -0.5 ? [1.0, 0.86, 0.2] : [1.0, 0.95, 0.85]) }) },
    { g: fin([[0, 0], [-0.05, 0.04], [-0.05, -0.04]], [1.0, 0.85, 0.25], 0.003, [-0.09, 0, 0], [0, 0, 0], 0.2) },
    { g: fin([[0.04, 0.1], [-0.03, 0.16], [-0.09, 0.08], [0.02, 0.06]], [0.15, 0.15, 0.18], 0.003, [0, 0, 0], [0, 0, 0], 0.2) },
  ], true);
  return { fus, snap, chromis, butter };
}
function sharkGeo() {
  const grey = [0.46, 0.5, 0.53], belly = [0.92, 0.93, 0.92], tip = [0.08, 0.09, 0.1];
  return merge([
    { g: bodyGeo({ len: 1.9, h: 0.2, w: 0.17, nu: 30, nv: 16, prof: (u) => Math.min(1, 1.85 * Math.pow(u, 0.55) * Math.pow(Math.max(0, 1 - u), 0.95)), color: (u, s) => (s < -0.25 ? belly : grey) }) },
    { g: fin([[0.12, 0], [-0.08, 0.3], [-0.2, 0.28], [-0.16, 0]], grey, 0.03, [0.02, 0.16, 0], [0, 0, 0], 1.9) },
    { g: fin([[0.02, 0.26], [-0.04, 0.3], [-0.06, 0.27]], tip, 0.032, [0.02, 0.16, 0], [0, 0, 0], 1.9) },
    { g: fin([[0, 0], [-0.24, 0.42], [-0.32, 0.4], [-0.2, 0.0], [-0.3, -0.22], [-0.24, -0.24]], grey, 0.025, [-0.86, 0, 0], [0, 0, 0], 1.9) },
    { g: fin([[0.1, 0], [-0.14, 0.04], [-0.3, -0.02], [-0.06, -0.04]], grey, 0.02, [0.32, -0.1, 0.12], [-0.6, 0, -0.25], 1.9) },
    { g: fin([[0.1, 0], [-0.14, 0.04], [-0.3, -0.02], [-0.06, -0.04]], grey, 0.02, [0.32, -0.1, -0.12], [0.6, 0, -0.25], 1.9) },
  ], true);
}
function rayGeo() {
  const NU = 22, NV = 18, L = 1.1, P = [], C = [], U = [], I = [], rr = rng(3);
  const spots = []; for (let i = 0; i < 60; i++) spots.push([rr(), rr() * 2 - 1]);
  const width = (u) => 1.25 * Math.pow(Math.sin(Math.PI * clamp(u / 0.92)), 1.25) * (1 - 0.25 * u);
  for (const top of [1, -1]) {
    const base = P.length / 3;
    for (let i = 0; i <= NU; i++) {
      const u = i / NU, wd = width(u);
      for (let j = 0; j <= NV; j++) {
        const v = j / NV * 2 - 1, x = L * (0.5 - u) - Math.pow(Math.abs(v), 2) * 0.35 * wd, z = v * wd;
        const th = 0.1 * (1 - v * v) * Math.sin(Math.PI * u) * (top > 0 ? 1 : 0.55);
        P.push(x, th * top, z);
        let c = top > 0 ? [0.08, 0.13, 0.2] : [0.93, 0.94, 0.95];
        if (top > 0 && spots.some((s) => Math.hypot(s[0] - u, (s[1] - v) * 0.5) < 0.035)) c = [0.85, 0.9, 0.95];
        C.push(...c); U.push(u, v);
      }
    }
    for (let i = 0; i < NU; i++) for (let j = 0; j < NV; j++) { const a = base + i * (NV + 1) + j, b = a + NV + 1; if (top > 0) I.push(a, a + 1, b, b, a + 1, b + 1); else I.push(a, b, a + 1, a + 1, b, b + 1); }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(C, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); g.computeVertexNormals();
  const head = new THREE.SphereGeometry(0.11, 14, 10); head.scale(1.4, 0.7, 1); head.translate(L * 0.5 + 0.06, 0.02, 0);
  const hc = new Float32Array(head.attributes.position.count * 3).fill(0.12); head.setAttribute('color', new THREE.BufferAttribute(hc, 3));
  const tail = taper([[-L * 0.45, 0, 0], [-L * 1.2, 0.02, 0], [-L * 2.2, 0.05, 0]], 0.03, 0.004, 10, 5, true);
  const tc = new Float32Array(tail.attributes.position.count * 3).fill(0.1); tail.setAttribute('color', new THREE.BufferAttribute(tc, 3));
  [head, tail].forEach((x) => { const uv = new Float32Array(x.attributes.position.count * 2); for (let i = 0; i < x.attributes.position.count; i++) uv[i * 2] = clamp(0.5 - x.attributes.position.getX(i) / L); x.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); });
  return merge([{ g: g.toNonIndexed() }, { g: head }, { g: tail }], true);
}
function swimmers(geo, mat, list) {
  const g = new THREE.InstancedBufferGeometry(); g.index = geo.index;
  for (const k of Object.keys(geo.attributes)) g.setAttribute(k, geo.attributes[k]);
  const n = list.length, aC = new Float32Array(n * 3), aR = new Float32Array(n * 4), aS = new Float32Array(n * 4), aT = new Float32Array(n * 4);
  list.forEach((f, i) => { aC.set(f.c, i * 3); aR.set(f.r, i * 4); aS.set(f.s, i * 4); aT.set(f.t, i * 4); });
  g.setAttribute('aC', new THREE.InstancedBufferAttribute(aC, 3)); g.setAttribute('aR', new THREE.InstancedBufferAttribute(aR, 4));
  g.setAttribute('aS', new THREE.InstancedBufferAttribute(aS, 4)); g.setAttribute('aT', new THREE.InstancedBufferAttribute(aT, 4));
  g.instanceCount = n;
  const m = new THREE.Mesh(g, mat); m.frustumCulled = false;
  return m;
}

/* ===================================================================================== */
export function buildReef({ scene, world, phone = false }) {
  const R0 = rng(1234), Q = phone ? 0.5 : 1;
  const env = world.env.uwEnv;

  // keep the camera's way clear: sample the underwater film path (and the arc to the plan view)
  const path = new THREE.CatmullRomCurve3(KEYS.map((k) => V3(...k[1])), false, 'centripetal');
  const camPts = []; for (let i = 0; i <= 600; i++) { const p = path.getPoint(i / 600); if (p.y < 1) camPts.push(p); }
  camPts.push(V3(D.x, -3.2, D.z + 12), V3(D.x, -2.2, D.z + 6), V3(D.x, -6, D.z + 9));
  const clear = (x, y, z, rad) => camPts.every((p) => (p.x - x) ** 2 + (p.y - y) ** 2 + (p.z - z) ** 2 > rad * rad);

  /* ---------- bommies: coral heads on the sand between the slope and the dome ---------- */
  const BOM = [[100.5, -2.5, 3.2, 2.2], [107, 8.5, 2.6, 1.8], [96.5, 13, 2.4, 1.7], [106.5, -14.5, 2.8, 2.0], [94, -9, 2.6, 2.2], [112.5, 16.5, 2.0, 1.4], [113, -16.5, 2.2, 1.5], [102, 21, 2.6, 1.6], [88.5, 21.5, 2.4, 1.8]]
    .filter(([x, z, r, h]) => clear(x, height(x, z) + h, z, r + 1.6));
  const ground = (x, z) => {
    let h = height(x, z);
    for (const [bx, bz, br, bh] of BOM) { const d = Math.hypot(x - bx, z - bz) / br; if (d < 1) h = Math.max(h, height(bx, bz) + bh * Math.sqrt(1 - d * d) - 0.15); }
    return h;
  };
  const rockMat = patch(new THREE.MeshStandardMaterial({ vertexColors: false, color: 0xd8c4aa, roughness: 0.95 }));
  const rockTint = (g, seed) => {
    const r = rng(seed), P = g.attributes.position, c = new Float32Array(P.count * 3);
    for (let i = 0; i < P.count; i++) { const n = noise2(P.getX(i) * 2.3 + seed, P.getZ(i) * 2.3 + P.getY(i) * 1.7), k = n * 0.5 + 0.5; const pink = clamp(noise2(P.getX(i) * 4 + 7, P.getZ(i) * 4) * 2); c[i * 3] = lerp(0.62, 0.8, k) + pink * 0.2; c[i * 3 + 1] = lerp(0.55, 0.66, k) - pink * 0.05; c[i * 3 + 2] = lerp(0.48, 0.5, k) + pink * 0.08; }
    g.setAttribute('color', new THREE.BufferAttribute(c, 3)); return g;
  };
  rockMat.vertexColors = true;
  {
    const parts = [];
    BOM.forEach(([x, z, r, h], i) => { const g = rockTint(boulder(100 + i, 4, 0.18, 1), i); parts.push({ g, m: M(x, height(x, z) - 0.15, z, 0, i, 0, r, h, r) }); });
    const m = new THREE.Mesh(merge(parts, true), rockMat); m.castShadow = m.receiveShadow = true; scene.add(m);
  }

  /* ---------- placement ---------- */
  const zones = [];
  const taken = [];
  const free = (x, z, r) => taken.every(([tx, tz, tr]) => (tx - x) ** 2 + (tz - z) ** 2 > (tr + r) ** 2 * 0.55);
  const dd = (x, z) => Math.hypot(x - D.x, z - D.z);
  const sd = (x, z) => Math.hypot(x - SHAFT.x, z - SHAFT.z);
  function scatter(n, area, test, size, tries = 30) {
    const out = [];
    for (let i = 0; i < n * tries && out.length < n; i++) {
      const x = area[0] + R0() * (area[1] - area[0]), z = area[2] + R0() * (area[3] - area[2]);
      const w = test(x, z); if (w <= 0 || R0() > w) continue;
      const s = size[0] + R0() * (size[1] - size[0]), y = ground(x, z);
      if (y > -1.1) continue;
      if (dd(x, z) < R + 2.2 || sd(x, z) < 3.4) continue;
      if (Math.hypot(x - BOAT.x - 11, z - BOAT.z + 1.2) < 2) continue;
      if (!clear(x, y + s, z, s + 1.5)) continue;
      if (!free(x, z, s * 0.6)) continue;
      taken.push([x, z, s * 0.6]); out.push([x, y, z, s]);
    }
    return out;
  }
  const isl = (x, z) => { const r = Math.hypot(x, z), th = Math.atan2(z, x); return r - (34 + 4.5 * Math.sin(2 * th + 0.6) + 2.6 * Math.sin(3 * th + 2.1) + 1.4 * Math.sin(5 * th + 1.0)); };
  const slope = (x, z) => { const d = isl(x, z); return sm(14, 22, d) * (1 - sm(52, 64, d)) * (0.55 + 0.45 * fbm(x * 0.06, z * 0.06, 2) * 2); };
  const onBom = (x, z) => BOM.some(([bx, bz, br]) => Math.hypot(x - bx, z - bz) < br * 1.15) ? 1 : 0;
  const garden = (x, z) => Math.max(onBom(x, z), (x > 88 && x < 116 && z > -18 && z < 26) ? 0.22 : 0);
  const chanEdge = (x, z) => sm(D.z - 9, D.z - 15, z) * (1 - sm(D.z - 18, D.z - 24, z)) * sm(92, 102, x) * (1 - sm(160, 175, x));
  const nearDome = (x, z) => { const d = dd(x, z); return sm(R + 2.5, R + 4, d) * (1 - sm(14, 22, d)) * 0.7; };
  const A = [44, 172, -48, 46];

  /* ---------- corals ---------- */
  const coralMat = (o = {}) => patch(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.72, envMap: env, envMapIntensity: 0.35, ...o }));
  const swayMat = (amp) => patch(new THREE.MeshStandardMaterial({ vertexColors: false, roughness: 0.7, envMap: env, envMapIntensity: 0.3, color: 0xffffff }), {
    sway: `{ vec3 ip = vec3(0.0);
      #ifdef USE_INSTANCING
        ip = instanceMatrix[3].xyz;
      #endif
      float hh = max(position.y, 0.0); float s = sin(uTime * 1.1 + ip.x * 0.37 + ip.z * 0.53) * ${amp} * hh * hh; transformed.x += s; transformed.z += s * 0.6; }`,
  });
  const inst = (geo, mat, spots, colors, { rotY = true, tiltK = 0.12, sink = 0, cast = true } = {}) => {
    if (!spots.length) return null;
    const m = new THREE.InstancedMesh(geo, mat, spots.length), c = new THREE.Color();
    spots.forEach(([x, y, z, s], i) => {
      const r = R0();
      m.setMatrixAt(i, M(x, y - sink * s, z, (R0() - 0.5) * tiltK, rotY ? R0() * 6.28 : 0, (R0() - 0.5) * tiltK, s));
      c.set(colors[Math.floor(r * colors.length)]); m.setColorAt(i, c);
    });
    m.castShadow = cast; m.receiveShadow = true; m.instanceMatrix.needsUpdate = true;
    m.computeBoundingSphere();
    scene.add(m); return m;
  };
  const combine = (...fs) => (x, z) => Math.max(...fs.map((f) => f(x, z)));

  // big rocks first, then corals settle round them
  const rockGeo = rockTint(boulder(77, 2, 0.28, 0.7), 5);
  const rocks = scatter(Math.round(150 * Q), A, combine(slope, (x, z) => chanEdge(x, z) * 0.9, (x, z) => garden(x, z) * 0.25), [0.45, 1.5]);
  inst(rockGeo, rockMat, rocks.map(([x, y, z, s]) => [x, y - 0.18 * s, z, s]), ['#ffffff', '#e8ddd0', '#d9cfc4', '#f3e2dc']);

  const stagGeos = [11, 12, 13].map((s) => staghorn(s, phone));
  const stagCols = ['#e6b9c9', '#c9a7e8', '#ffd2a8', '#b5e0d6', '#f5e0b8', '#ffb9a0'];
  const stagMat = coralMat({ roughness: 0.66 });
  stagGeos.forEach((g, k) => inst(g, stagMat, scatter(Math.round(70 * Q), A, combine(slope, garden, nearDome), [0.7, 1.3]), stagCols));

  const tableGeo = tableCoral(5);
  inst(tableGeo, coralMat(), scatter(Math.round(34 * Q), A, combine(slope, (x, z) => garden(x, z) * 0.8, (x, z) => nearDome(x, z) * 0.5), [0.6, 1.25]), ['#c7d9a0', '#d9c79a', '#b8d0c8', '#e8c9a6'], { tiltK: 0.16 });

  const bouldGeo = boulder(21, 3, 0.2, 0.7);
  {
    const P = bouldGeo.attributes.position, c = new Float32Array(P.count * 3);
    for (let i = 0; i < P.count; i++) { const k = 0.75 + 0.25 * Math.sin(P.getX(i) * 18) * Math.sin(P.getZ(i) * 18 + P.getY(i) * 9); c[i * 3] = k; c[i * 3 + 1] = k * 0.95; c[i * 3 + 2] = k * 0.85; }
    bouldGeo.setAttribute('color', new THREE.BufferAttribute(c, 3));
  }
  inst(bouldGeo, coralMat({ roughness: 0.85 }), scatter(Math.round(70 * Q), A, combine(slope, garden, (x, z) => nearDome(x, z) * 0.6), [0.35, 0.95]), ['#d9b46a', '#b98bb3', '#9fbf7a', '#e0a27a', '#8fb9c9'], { sink: 0.1 });

  const fanGeos = [31, 32].map((s) => seaFan(s, phone));
  const fanMat = swayMat('0.035'); fanMat.side = THREE.DoubleSide;
  fanGeos.forEach((g) => inst(g, fanMat, scatter(Math.round(26 * Q), A, combine((x, z) => chanEdge(x, z) * 1.6, (x, z) => slope(x, z) * 0.35, (x, z) => nearDome(x, z) * 0.5), [0.9, 1.6]), ['#c0367a', '#e0553f', '#9b46c9', '#e88a2e'], { tiltK: 0.1 }));

  const spGeo = sponge(9);
  inst(spGeo, patch(new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.9, envMap: env, envMapIntensity: 0.2 })), scatter(Math.round(36 * Q), A, combine((x, z) => slope(x, z) * 0.5, (x, z) => chanEdge(x, z), (x, z) => garden(x, z) * 0.5, (x, z) => nearDome(x, z) * 0.6), [0.7, 1.3]), ['#e8772e', '#d4a12a', '#9a4fb6', '#c9473d'], { tiltK: 0.2 });

  const whipGeo = whips(4);
  inst(whipGeo, swayMat('0.08'), scatter(Math.round(40 * Q), A, combine((x, z) => chanEdge(x, z) * 1.2, (x, z) => slope(x, z) * 0.4, garden), [0.7, 1.4]), ['#ffd166', '#ff8c61', '#f2f2f2', '#c38bff'], { tiltK: 0.15 });

  const anGeo = anemone(3);
  const anemones = scatter(Math.round(18 * Q), A, combine((x, z) => garden(x, z) * 0.8, (x, z) => nearDome(x, z) * 0.5), [0.9, 1.4]);
  inst(anGeo, swayMat('0.25'), anemones, ['#f0c8a0', '#d9f0b0', '#f5b0c8']);

  // garden eels on the sand of the open blue side
  {
    const eel = taper([[0, -0.2, 0], [0, 0.2, 0.02], [0.03, 0.42, 0.05], [0.06, 0.52, 0.02]], 0.018, 0.016, 8, 5, true);
    const spots = []; const er = rng(8);
    for (let i = 0; i < 70 * Q; i++) { const a = er() * 6.28, d = Math.sqrt(er()) * 7, x = D.x + 15 + Math.cos(a) * d, z = D.z + 14 + Math.sin(a) * d * 0.7; spots.push([x, height(x, z), z, 0.8 + er() * 0.5]); }
    inst(eel, swayMat('0.3'), spots, ['#e8e2c8', '#d8d0b0'], { tiltK: 0.25, cast: false });
  }

  // contact shade on the sand under every coral and rock, baked into the terrain colours
  {
    const blobs = [...rocks, ...BOM.map(([x, z, r]) => [x, 0, z, r * 1.2])].map(([x, , z, s]) => [x, z, s]);
    taken.forEach(([x, z, r]) => blobs.push([x, z, r * 1.4]));
    const grid = new Map(), cell = 4, key = (i, j) => i * 10007 + j;
    blobs.forEach((b) => { const i = Math.floor(b[0] / cell), j = Math.floor(b[1] / cell); for (let a = -1; a <= 1; a++) for (let c = -1; c <= 1; c++) { const k = key(i + a, j + c); if (!grid.has(k)) grid.set(k, []); grid.get(k).push(b); } });
    const g = world.terrain.geometry, P = g.attributes.position, C = g.attributes.color;
    for (let v = 0; v < P.count; v++) {
      const x = P.getX(v), z = P.getZ(v); if (x < A[0] - 4 || x > A[1] + 4 || z < A[2] - 4 || z > A[3] + 4) continue;
      const list = grid.get(key(Math.floor(x / cell), Math.floor(z / cell))); if (!list) continue;
      let k = 1; for (const [bx, bz, br] of list) { const d = Math.hypot(x - bx, z - bz) / (br * 1.25 + 0.4); if (d < 1) k *= lerp(0.55, 1, d * d); }
      if (k < 1) C.setXYZ(v, C.getX(v) * k, C.getY(v) * k, C.getZ(v) * k);
    }
    C.needsUpdate = true;
  }

  /* ---------- fish ---------- */
  const kinds = fishKinds();
  const fishMat = (amp, o = {}) => swimMat(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.5, metalness: 0.04, envMap: env, envMapIntensity: 0.22, ...o }),
    `lp.z += sin(uTime * 8.0 + aS.y * 13.0 - u * 6.0) * ${amp} * u * u;`);
  const fr = rng(55);
  const school = (n, c, r, speed, spread, lat, ver, tint, size) => {
    const out = []; const ph = fr() * 6.28;
    for (let i = 0; i < n; i++) out.push({ c, r, s: [speed * (0.97 + fr() * 0.06), ph + (fr() - 0.5) * spread, (fr() - 0.5) * lat, (fr() - 0.5) * ver], t: [...tint.map((v) => v * (0.9 + fr() * 0.2)), size * (0.85 + fr() * 0.3)] });
    return out;
  };
  const fusList = [
    ...school(Math.round(80 * Q), [D.x, F + 3.2, D.z], [13.5, 12.5, 0.8, 0.3], 0.042, 0.9, 2.4, 1.6, [1, 1, 1], 1),
    ...school(Math.round(60 * Q), [86, -7.5, 4], [11, 17, 1.2, 0.7], -0.035, 0.8, 2.8, 1.8, [1, 1, 1], 1.05),
    ...school(Math.round(40 * Q), [104, -10, 6], [8, 12, 1, 1.9], 0.05, 0.9, 2.2, 1.4, [1, 1, 1], 0.95),
  ];
  scene.add(swimmers(kinds.fus, fishMat('0.032'), fusList));
  const snapList = [];
  BOM.slice(0, 5).forEach(([x, z, r, h]) => snapList.push(...school(Math.round(14 * Q), [x, height(x, z) + h + 0.9, z], [r + 1.2, r + 0.8, 0.25, fr() * 3], 0.12, 1.6, 0.9, 0.7, [1, 1, 1], 1)));
  snapList.push(...school(Math.round(26 * Q), [D.x - 11, F + 1.8, D.z + 2], [3.5, 5, 0.4, 0.6], 0.1, 1.4, 1.2, 0.8, [1, 1, 1], 1));
  scene.add(swimmers(kinds.snap, fishMat('0.026'), snapList));
  const chrList = [];
  [...anemones, ...BOM.map(([x, z, r, h]) => [x, height(x, z) + h, z, 1])].forEach(([x, y, z]) => chrList.push(...school(Math.round(9 * Q) + 2, [x, y + 0.9, z], [0.7, 0.6, 0.25, fr() * 3], 0.45 * (fr() > 0.5 ? 1 : -1), 6.2, 0.5, 0.5, [1, 1, 1], 1)));
  scene.add(swimmers(kinds.chromis, fishMat('0.009', { metalness: 0.05 }), chrList));
  const butList = [];
  for (let i = 0; i < 16 * Q; i++) { const b = BOM[i % BOM.length]; butList.push(...school(2, [b[0] + (fr() - 0.5) * 3, height(b[0], b[1]) + b[3] + 0.4, b[1] + (fr() - 0.5) * 3], [1.5 + fr() * 2, 1.2 + fr() * 2, 0.2, fr() * 3], (fr() > 0.5 ? 1 : -1) * 0.22, 0.25, 0.3, 0.2, [1, 1, 1], 1.1)); }
  scene.add(swimmers(kinds.butter, fishMat('0.014', { metalness: 0.05 }), butList));

  // reef sharks in the channel, eagle rays over the open blue
  const sharkMat = swimMat(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.55, metalness: 0.1, envMap: env, envMapIntensity: 0.5 }),
    'lp.z += sin(uTime * 2.2 + aS.y * 7.0 - u * 4.5) * 0.11 * u * u;');
  scene.add(swimmers(sharkGeo(), sharkMat, [
    { c: [D.x + 2, -20.5, D.z - 25], r: [12, 6.5, 0.8, 0.15], s: [0.075, 0.5, 0, 0], t: [1, 1, 1, 1.0] },
    { c: [D.x + 14, -21.5, D.z - 27], r: [10, 5.5, 0.6, -0.2], s: [-0.085, 2.6, 0, 0], t: [1, 1, 1, 0.85] },
    { c: [D.x - 4, -19.5, D.z - 23], r: [9, 5, 1.0, 0.5], s: [0.08, 4.4, 0, 0], t: [0.95, 0.97, 1, 0.75] },
  ]));
  const rayMat = swimMat(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.5, envMap: env, envMapIntensity: 0.4, side: THREE.DoubleSide }),
    'lp.y += sin(uTime * 1.6 + aS.y * 3.0 - abs(uv.y) * 1.3) * pow(abs(uv.y), 1.6) * 0.28;');
  scene.add(swimmers(rayGeo(), rayMat, [
    { c: [D.x + 16, -10.5, D.z + 12], r: [14, 10, 1.4, 0.4], s: [0.045, 1.0, 0, 0], t: [1, 1, 1, 1.5] },
    { c: [D.x + 16, -10.5, D.z + 12], r: [14, 10, 1.4, 0.4], s: [0.045, 0.86, 1.6, 0.9], t: [1, 1, 1, 1.25] },
    { c: [92, -9, 2], r: [16, 20, 2, 0.9], s: [-0.03, 3.2, 0, 0], t: [1, 1, 1, 1.6] },
  ]));

  /* ---------- light shafts ---------- */
  const shaftU = { uOn: { value: 0 } };
  {
    const n = Math.round(46 * (phone ? 0.6 : 1)), sr = rng(91);
    const P = [], UV = [], O = [], S = [];
    const dir = WU.uSunU.value.clone().negate(); // pointing down along the light
    for (let i = 0; i < n; i++) {
      const x = 70 + sr() * 80, z = -32 + sr() * 62, w = 1.2 + sr() * 3.2, L = 22 + sr() * 14, ph = sr() * 10;
      for (const [u, v] of [[0, 0], [1, 0], [1, 1], [0, 0], [1, 1], [0, 1]]) { P.push(0, 0, 0); UV.push(u, v); O.push(x, -0.05, z); S.push(w, L, ph, sr()); }
    }
    // a denser fan under the boat, where the film looks up through the circle of light
    for (let i = 0; i < 24; i++) {
      const a = sr() * Math.PI * 2, r = 2.5 + sr() * 6.5, x = 81.6 + Math.cos(a) * r, z = 12.8 + Math.sin(a) * r, w = 0.2 + sr() * 0.5, L = 9 + sr() * 5, ph = sr() * 10;
      for (const [u, v] of [[0, 0], [1, 0], [1, 1], [0, 0], [1, 1], [0, 1]]) { P.push(0, 0, 0); UV.push(u, v); O.push(x, -0.05, z); S.push(w, L, ph, 2.25); }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(UV, 2));
    g.setAttribute('aO', new THREE.Float32BufferAttribute(O, 3)); g.setAttribute('aS', new THREE.Float32BufferAttribute(S, 4));
    const mat = new THREE.ShaderMaterial({
      uniforms: { ...WU, ...shaftU, uDir: { value: dir } },
      vertexShader: `attribute vec3 aO; attribute vec4 aS; uniform vec3 uDir; uniform vec3 uCam; varying vec2 vUv; varying vec3 vW; varying float vK; varying float vB;
        void main(){ vUv = uv; vB = aS.w > 1.5 ? aS.w - 1.0 : 1.0; vec3 axis = vB > 1.0 ? normalize(mix(normalize(uDir), vec3(0.0, -1.0, 0.0), 0.8)) : normalize(uDir); vec3 toC = uCam - aO; vec3 side = normalize(cross(axis, toC));
          vec3 w = aO + side * (uv.x - 0.5) * aS.x + axis * uv.y * aS.y; vW = w; vK = aS.z;
          gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0); }`,
      fragmentShader: `varying vec2 vUv; varying vec3 vW; varying float vK; varying float vB; uniform float uOn;\n${OPTICS}
        void main(){
          float e = sin(3.14159 * vUv.x); e = e * e;
          float along = (1.0 - vUv.y) * (1.0 - vUv.y) * smoothstep(0.0, 0.06, vUv.y);
          float fl = 0.65 + 0.35 * sin(uTime * 0.45 + vK * 3.0 + vUv.y * 4.0);
          float dc = distance(uCam, vW); float near = smoothstep(vB > 1.0 ? 3.0 : 2.0, vB > 1.0 ? 12.0 : 9.0, dc) * (1.0 - smoothstep(45.0, 80.0, dc));
          float below = smoothstep(0.0, -0.4, vW.y);
          float a = e * along * fl * near * below * uOn * 0.16 * vB;
          vec3 c = vec3(0.62, 0.95, 0.95) * a * lrTrans(vW);
          gl_FragColor = vec4(c, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    });
    const m = new THREE.Mesh(g, mat); m.frustumCulled = false; m.renderOrder = 6; scene.add(m);
  }

  /* ---------- marine snow round the camera, and bubbles ---------- */
  {
    const n = phone ? 900 : 1800, P = new Float32Array(n * 3), sr = rng(17);
    for (let i = 0; i < n; i++) { P[i * 3] = sr() * 30; P[i * 3 + 1] = sr() * 30; P[i * 3 + 2] = sr() * 30; }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(P, 3));
    const mat = new THREE.ShaderMaterial({
      uniforms: { ...WU, ...shaftU, uPx: { value: 1 } },
      vertexShader: `uniform vec3 uCam; uniform float uTime; uniform float uPx; varying float vA; varying vec3 vW;
        void main(){ vec3 p = position + vec3(uTime * 0.05, -uTime * 0.03, uTime * 0.02); vec3 w = uCam + mod(p - uCam + 15.0, 30.0) - 15.0;
          vW = w; vec4 mv = viewMatrix * vec4(w, 1.0); float d = -mv.z;
          vA = smoothstep(0.6, 2.0, d) * (1.0 - smoothstep(9.0, 15.0, d)) * smoothstep(-0.2, -1.0, w.y);
          gl_PointSize = clamp(uPx * 0.05 / max(d, 0.1), 1.5, 6.0); gl_Position = projectionMatrix * mv; }`,
      fragmentShader: `varying float vA; varying vec3 vW; uniform float uOn;\n${OPTICS}
        void main(){ vec2 q = gl_PointCoord - 0.5; float a = smoothstep(0.5, 0.1, length(q)) * vA * uOn * 0.4;
          gl_FragColor = vec4(vec3(0.75, 0.95, 0.92) * a * lrTrans(vW), 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    });
    const pts = new THREE.Points(g, mat); pts.frustumCulled = false; pts.renderOrder = 7; scene.add(pts);
    shaftU.uPx = mat.uniforms.uPx;
  }
  {
    // bubble columns: from the boat's ladder and from a vent on the reef
    const srcs = [[BOAT.x - 7.4, -0.9, BOAT.z], [98, height(98, 6) + 0.2, 6], [D.x + Math.cos(ENTRY) * 10.2, -1.2, D.z + Math.sin(ENTRY) * 10.2 + 2.2]];
    const n = 60 * srcs.length, br = rng(5);
    const geo = new THREE.SphereGeometry(1, 10, 8), g = new THREE.InstancedBufferGeometry(); g.index = geo.index;
    for (const k of Object.keys(geo.attributes)) g.setAttribute(k, geo.attributes[k]);
    const aB = new Float32Array(n * 4), aO = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) { const s = srcs[i % srcs.length]; aO.set(s, i * 3); aB.set([br(), 0.01 + br() * 0.035, br() * 6.28, 0.6 + br() * 0.6], i * 4); }
    g.setAttribute('aB', new THREE.InstancedBufferAttribute(aB, 4)); g.setAttribute('aO', new THREE.InstancedBufferAttribute(aO, 3)); g.instanceCount = n;
    const mat = new THREE.ShaderMaterial({
      uniforms: { ...WU },
      vertexShader: `attribute vec4 aB; attribute vec3 aO; uniform float uTime; varying vec3 vN; varying vec3 vW;
        void main(){ float H = -aO.y; float t = fract(aB.x + uTime * 0.09 * aB.w); vec3 c = aO + vec3(sin(t * 9.0 + aB.z) * 0.18 * t, t * H, cos(t * 7.0 + aB.z) * 0.18 * t);
          float s = aB.y * (1.0 + t * 0.8) * smoothstep(0.0, 0.05, t) * (1.0 - smoothstep(0.92, 1.0, t)); vec3 w = c + position * s; vW = w; vN = normal;
          gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0); }`,
      fragmentShader: `varying vec3 vN; varying vec3 vW;\n${OPTICS}
        void main(){ vec3 V = normalize(uCam - vW); float f = pow(1.0 - abs(dot(normalize(vN), V)), 2.0); vec3 c = vec3(0.85, 1.0, 1.0) * (0.12 + f * 0.9) * lrTrans(vW); gl_FragColor = vec4(c, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    });
    const m = new THREE.Mesh(g, mat); m.frustumCulled = false; m.renderOrder = 7; scene.add(m);
  }

  /* ---------- a hawksbill turtle that glides from under the boat toward the reef as you scroll ---------- */
  {
    const tr = rng(77);
    // tortoiseshell: scutes as cells with dark and amber streaks fanning from the back of each plate
    const seeds = [];
    for (let i = 0; i < 5; i++) seeds.push([-0.62 + i * 0.31, 0]);
    for (let i = 0; i < 4; i++) for (const s of [1, -1]) seeds.push([-0.5 + i * 0.34, s * 0.5]);
    for (let i = 0; i < 24; i++) { const a = i / 24 * Math.PI * 2; seeds.push([Math.cos(a) * 0.93, Math.sin(a) * 0.93]); }
    const shellTex = ctex(256, 256, (x, w, h) => {
      const img = x.createImageData(w, h), d = img.data;
      for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
        const px = i / w * 2 - 1, py = j / h * 2 - 1;
        let d1 = 9, d2 = 9, k = 0;
        for (let s = 0; s < seeds.length; s++) { const dx = px - seeds[s][0], dy = (py - seeds[s][1]) * 1.15, dd = Math.sqrt(dx * dx + dy * dy); if (dd < d1) { d2 = d1; d1 = dd; k = s; } else if (dd < d2) d2 = dd; }
        const sx = px - seeds[k][0] + 0.12, sy = py - seeds[k][1], ang = Math.atan2(sy, sx);
        const st = noise2(ang * 5.5 + k * 3.1, Math.hypot(sx, sy) * 4 + k) * 0.5 + 0.5;
        let r = 172, g = 104, b = 44;                                  // amber
        const dk = clamp((0.55 - st) * 3.2);                            // dark brown streaks
        r = lerp(r, 58, dk); g = lerp(g, 32, dk); b = lerp(b, 18, dk);
        const yl = clamp((st - 0.68) * 4);                              // honey highlights
        r = lerp(r, 232, yl); g = lerp(g, 186, yl); b = lerp(b, 96, yl);
        const seam = 1 - sm(0.0, 0.035, d2 - d1);                       // pale plate seams
        r = lerp(r, 226, seam * 0.7); g = lerp(g, 196, seam * 0.7); b = lerp(b, 140, seam * 0.7);
        const o = (j * w + i) * 4; d[o] = r; d[o + 1] = g; d[o + 2] = b; d[o + 3] = 255;
      }
      x.putImageData(img, 0, 0);
    });
    // skin: small polygonal scales, brown with pale edges
    const sp = []; for (let i = 0; i < 70; i++) sp.push([tr(), tr()]);
    const skinTex = ctex(128, 128, (x, w, h) => {
      const img = x.createImageData(w, h), d = img.data;
      for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
        const px = i / w, py = j / h; let d1 = 9, d2 = 9, k = 0;
        for (let s = 0; s < sp.length; s++) for (let ox = -1; ox <= 1; ox++) for (let oy = -1; oy <= 1; oy++) {
          const dx = px - sp[s][0] - ox, dy = py - sp[s][1] - oy, dd = Math.sqrt(dx * dx + dy * dy); if (dd < d1) { d2 = d1; d1 = dd; k = s; } else if (dd < d2) d2 = dd;
        }
        const e = 1 - sm(0.0, 0.03, d2 - d1), v = 0.8 + 0.4 * ((k * 37) % 10) / 10;
        const o = (j * w + i) * 4; d[o] = lerp(96 * v, 222, e); d[o + 1] = lerp(62 * v, 204, e); d[o + 2] = lerp(34 * v, 160, e); d[o + 3] = 255;
      }
      x.putImageData(img, 0, 0);
    }, { repeat: true });
    const tm = (o) => patch(new THREE.MeshStandardMaterial({ roughness: 0.55, metalness: 0, ...o }), { kind: 'wet' });
    const shellM = tm({ map: shellTex, roughness: 0.32 }), skinM = tm({ map: skinTex }), belly = tm({ color: 0xe9d7a2, roughness: 0.7 }), eyeM = tm({ color: 0x0b0d10, roughness: 0.15 });

    const T = new THREE.Group(); T.name = "turtle"; scene.add(T);
    const body = new THREE.Group(); T.add(body);
    // carapace: a domed, tapering shield with a saw-toothed rear edge
    const cg = new THREE.SphereGeometry(1, 56, 22, 0, Math.PI * 2, 0, Math.PI / 2);
    { const P = cg.attributes.position, UV = cg.attributes.uv;
      for (let i = 0; i < P.count; i++) {
        let x = P.getX(i), y = P.getY(i), z = P.getZ(i);
        const rim = 1 - y, back = sm(0.1, -0.9, x), a = Math.atan2(z, x);
        const saw = rim > 0.85 && x < 0.15 ? (0.5 - Math.abs(((a * 13 / Math.PI) % 2 + 2) % 2 - 1)) * 0.06 * sm(0.15, -0.4, x) : 0;
        const k = 1 + saw;
        x = x * 0.46 * k; z = z * 0.35 * (1 - back * 0.22) * k;
        y = y * (0.2 + 0.03 * (1 - Math.abs(z) / 0.35)) + rim * 0.01;
        P.setXYZ(i, x, y, z); UV.setXY(i, x / 0.98 + 0.5, z / 0.76 + 0.5);
      }
      cg.computeVertexNormals(); }
    body.add(new THREE.Mesh(cg, shellM));
    const pg = new THREE.SphereGeometry(1, 40, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2); pg.scale(0.4, 0.07, 0.27);
    body.add(new THREE.Mesh(pg, belly));
    // head and neck, with the hawksbill's narrow hooked beak
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.085, 0.14, 14).rotateZ(Math.PI / 2), skinM); neck.position.set(0.45, 0.0, 0); body.add(neck);
    const hg = new THREE.SphereGeometry(1, 28, 18); { const P = hg.attributes.position; for (let i = 0; i < P.count; i++) { const x = P.getX(i); P.setY(i, P.getY(i) * (1 - Math.max(0, x) * 0.35) - Math.max(0, x) * 0.12 * (x > 0.75 ? 1 : 0)); } hg.computeVertexNormals(); }
    hg.scale(0.115, 0.066, 0.068);
    const head = new THREE.Mesh(hg, skinM); head.position.set(0.56, 0.012, 0); body.add(head);
    const beak = new THREE.Mesh(new THREE.ConeGeometry(0.026, 0.06, 10).rotateZ(-Math.PI / 2 - 0.35), tm({ color: 0x4a3a2a, roughness: 0.4 })); beak.position.set(0.67, -0.01, 0); body.add(beak);
    for (const s of [1, -1]) { const e = new THREE.Mesh(new THREE.SphereGeometry(0.015, 10, 8), eyeM); e.position.set(0.6, 0.03, s * 0.048); body.add(e); }
    // flippers: long curved fore-flippers, small rounded hind ones
    const flip = (L, W, sweep) => {
      const s = new THREE.Shape(); s.moveTo(0, -W * 0.5);
      s.bezierCurveTo(L * 0.35, -W * 0.65, L * 0.75, -W * 0.3 - sweep * 0.5, L, -sweep);
      s.bezierCurveTo(L * 0.8, W * 0.12 - sweep * 0.6, L * 0.4, W * 0.55, 0, W * 0.5); s.lineTo(0, -W * 0.5);
      const g = new THREE.ExtrudeGeometry(s, { depth: 0.022, bevelEnabled: true, bevelThickness: 0.012, bevelSize: 0.012, bevelSegments: 2, curveSegments: 18 });
      g.translate(0, 0, -0.011); g.rotateX(Math.PI / 2);
      const UV = g.attributes.uv; for (let i = 0; i < UV.count; i++) UV.setXY(i, UV.getX(i) * 4.5, UV.getY(i) * 4.5);
      return g;
    };
    const fore = flip(0.62, 0.17, 0.2), hind = flip(0.2, 0.13, 0.04);
    const F = [], H = [];
    for (const s of [1, -1]) {
      const piv = new THREE.Group(); piv.position.set(0.24, -0.01, s * 0.24); body.add(piv);
      const m = new THREE.Mesh(fore, skinM); m.rotation.y = -s * 2.3; m.scale.z = s; piv.add(m); F.push({ piv, s });
      const ph = new THREE.Group(); ph.position.set(-0.33, -0.01, s * 0.17); body.add(ph);
      const mh = new THREE.Mesh(hind, skinM); mh.rotation.y = -s * 2.45; mh.scale.z = s; ph.add(mh); H.push({ piv: ph, s });
    }
    T.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.frustumCulled = false; } });
    T.scale.setScalar(1.2);

    // its path is tied to the scroll: out from under the boat, down and across toward the reef
    const A = V3(78.0, -6.0, 9.6), Bm = V3(86.0, -7.6, 7.6), B = V3(95.0, -9.4, 5.0);
    const pos = V3(0, 0, 0), tan = V3(0, 0, 0);
    const at = (u) => { const a = (1 - u) * (1 - u), b = 2 * u * (1 - u), c = u * u; pos.set(0, 0, 0).addScaledVector(A, a).addScaledVector(Bm, b).addScaledVector(B, c);
      tan.set(0, 0, 0).addScaledVector(Bm.clone().sub(A), 2 * (1 - u)).addScaledVector(B.clone().sub(Bm), 2 * u).normalize(); };
    world.anim.push((t, dt, p = 0) => {
      const u = p < 0.46 ? Math.max(0, (p - 0.37) / 0.09) : 1 + Math.min(p - 0.46, 0.16) * 2.5;
      T.visible = p > 0.3 && p < 0.62;
      at(u);
      T.position.copy(pos); T.position.y += Math.sin(t * 0.8) * 0.05;
      T.rotation.set(0, 0, 0, 'YZX'); T.rotation.y = Math.atan2(-tan.z, tan.x); T.rotation.z = Math.asin(clamp(tan.y, -1, 1)) * 0.8;
      const st = (t - 8) * 1.35;   // phase 0 at the film's resting clock: a level glide in stills and with reduced motion
      body.rotation.x = Math.sin(st) * 0.04;
      for (const f of F) { f.piv.rotation.x = f.s * (-0.04 + Math.sin(st) * 0.34); f.piv.rotation.y = f.s * (1 - Math.cos(st)) * 0.12; f.piv.rotation.z = -0.06 + Math.sin(st + 0.6) * 0.1; }
      for (const f of H) { f.piv.rotation.x = f.s * (0.06 + Math.sin(st * 0.5 + 1) * 0.1); }
    });
  }

  return { shaftU, ground, BOM, camPts };
}
