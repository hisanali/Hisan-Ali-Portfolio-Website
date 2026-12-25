import * as THREE from 'three';
import { woundHead, wounds } from './blood.js';
import { Moult, moult, moultHead } from './moult.js';
import { jungle, shared } from './shading.js';
import { PRESS, STEP } from './climb.js';
import { WATER } from './terrain.js';
import { TAU, clamp, damp, lerp, noise, random, smooth, turn, wrap } from './util.js';

const hermite = (a, ta, b, tb, u) => { const v = u * u, w = v * u; return (2 * w - 3 * v + 1) * a + (w - 2 * v + u) * ta + (3 * v - 2 * w) * b + (w - v) * tb; };
const CAP = 2600, SIDES = 22, GATHER = 9, WAVES = 1.25, HEAD = [.2, .31, .45, .32, .7, .25, .95, .18]; // HEAD: distance along the head, half width there
const curve = (keys) => (t) => {
  let i = 0; while (i < keys.length - 2 && t > keys[i + 1][0]) i++;
  const p = (k) => keys[clamp(k, 0, keys.length - 1)], a = p(i), b = p(i + 1), u = clamp((t - a[0]) / (b[0] - a[0]));
  const m0 = (b[1] - p(i - 1)[1]) / Math.max(1e-3, b[0] - p(i - 1)[0]) * (b[0] - a[0]), m1 = (p(i + 2)[1] - a[1]) / Math.max(1e-3, p(i + 2)[0] - a[0]) * (b[0] - a[0]);
  return (2 * u ** 3 - 3 * u * u + 1) * a[1] + (u ** 3 - 2 * u * u + u) * m0 + (-2 * u ** 3 + 3 * u * u) * b[1] + (u ** 3 - u * u) * m1;
};

// Overlapping keeled scales: normals plus R = shade, G = a random value per scale.
function scaleTextures() {
  const n = 512, k = 8, cell = n / k, h = new Float32Array(n * n), id = new Float32Array(n * n), rnd = random(9), table = Array.from({ length: k * k * 2 }, () => rnd());
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    let best = -9, tag = 0;
    const gx = x / cell, gy = y / cell;
    for (let half = 0; half < 2; half++) {
      const cx = Math.floor(gx - half * .5) + .5 + half * .5, cy = Math.floor(gy - half * .5) + .5 + half * .5, dx = (gx - cx) * 2, dy = (gy - cy) * 2;
      const d = Math.pow(Math.pow(Math.abs(dx), 1.25) + Math.pow(Math.abs(dy), 1.25), .8), v = 1 - Math.pow(clamp(d / 1.03), 3.2) + Math.max(0, .05 - Math.abs(dx) * .3) * 1.2 - dy * .2;
      if (v > best) { best = v; tag = ((Math.floor(cy) + k) % k * k + (Math.floor(cx) + k) % k) * 2 + half; }
    }
    h[y * n + x] = best; id[y * n + x] = table[tag];
  }
  const make = (fill) => {
    const c = document.createElement('canvas'), g = c.getContext('2d'); c.width = c.height = n; const im = g.createImageData(n, n);
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { fill(im.data, (y * n + x) * 4, x, y); im.data[(y * n + x) * 4 + 3] = 255; }
    g.putImageData(im, 0, 0); const t = new THREE.CanvasTexture(c); t.flipY = false; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; return t;
  };
  const at = (x, y) => h[(y + n) % n * n + (x + n) % n];
  return {
    normal: make((d, i, x, y) => { const a = (at(x - 1, y) - at(x + 1, y)) * 7, b = (at(x, y - 1) - at(x, y + 1)) * 7, l = 1 / Math.hypot(a, b, 1); d[i] = 127 + a * l * 127; d[i + 1] = 127 + b * l * 127; d[i + 2] = 127 + l * 127; }),
    shade: make((d, i, x, y) => { d[i] = clamp(at(x, y) * .9 + .1) * 255; d[i + 1] = id[y * n + x] * 255; d[i + 2] = 0; })
  };
}

const headSize = { value: 1 }, wetSkin = { value: 0 };
const skinCode = /* glsl */`
vec3 jSkin(float d, float s, vec2 uv) {
  vec4 k = texture2D(uScale, uv);
  float n = sin(s * 1.7) * .5 + sin(s * 3.9 + 1.3) * .3 + sin(s * 7.1 + 4.) * .2;
  vec3 back = mix(vec3(.022, .150, .024), vec3(.060, .262, .030), k.g) * (1. + .22 * n), side = mix(vec3(.120, .330, .030), vec3(.235, .420, .045), k.g), belly = vec3(.66, .56, .19);
  vec3 c = mix(back, side, smoothstep(.16, .52, d + n * .04 + (k.g - .5) * .08)); c = mix(c, belly, smoothstep(.52, .74, d + (k.g - .5) * .06));
  float fleck = smoothstep(.66, .80, k.g) * smoothstep(.10, .04, d + abs(n) * .03) * smoothstep(0., .4, n) * .85;
  float spot = step(.945, k.g) * smoothstep(.5, .3, d) * .7;
  c = mix(c, vec3(.66, .74, .46), max(fleck, spot));
  c = mix(c, vec3(.05, .20, .14), .35 * smoothstep(.09, .0, d) * (1. - fleck));
  return c * mix(.30, 1.08, smoothstep(.0, .75, k.r));
}`;

const FLESH = 'varying vec2 vFlesh; float fHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); } float fNoise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(fHash(i), fHash(i + vec2(1., 0.)), f.x), mix(fHash(i + vec2(0., 1.)), fHash(i + 1.), f.x), f.y); }';
// The head opens at the back with the same round section the neck ends in; the body's first rings are fitted to it.
const NAPE = { w: .212, top: .196, low: .186 };

const W = curve([[0, NAPE.w], [.1, .234], [.26, .318], [.4, .328], [.54, .275], [.7, .222], [.84, .196], [1, .172]]);

function headShell(upper, tex) {
  const T = curve([[0, NAPE.top], [.14, .220], [.32, .252], [.48, .245], [.64, .222], [.76, .168], [.88, .138], [1, .118]]), B = curve([[0, NAPE.low], [.2, .176], [.4, .148], [.6, .122], [.8, .098], [1, .078]]);
  const jaw = { value: 0 }, nu = 56, nv = 34, pos = [], col = [], dim = [], uv = [], index = [], bump = (x, c, w) => Math.exp(-(((x - c) / w) ** 2));
  for (let i = 0; i <= nu; i++) {
    const q = i / nu, t = 1 - Math.pow(1 - q, 1.35), cap = t > .86 ? Math.pow(Math.max(0, 1 - ((t - .86) / .14) ** 2), .5) : 1, z = -.06 + t * 1.06;
    for (let j = 0; j <= nv; j++) {
      const a = j / nv * Math.PI, cs = Math.cos(a), sn = Math.sin(a), m = Math.abs(j / nv - .5) * 2; // m: 0 midline, 1 lip
      let w = W(t) * cap, h = (upper ? T(t) : B(t)) * cap, out = 0, shade = 1, lip = 0, dark = 0;
      if (upper) {
        out += .034 * bump(t, .2, .11) * bump(m, .5, .24) - .03 * bump(m, 0, .16) * smooth(.52, .3, t) * smooth(.06, .26, t) + .036 * bump(t, .635, .1) * bump(m, .44, .13) - .022 * bump(t, .8, .07) * bump(m, .52, .2) - .012 * bump(t, .655, .06) * bump(m, .72, .13);
        const nostril = bump(t, .945, .014) * bump(m, .5, .055); out -= nostril * .022; dark += nostril;
        for (const p of [.79, .84, .885, .925]) { const pit = bump(t, p, .011) * bump(m, .9, .032); out -= pit * .018; dark += pit * .85; }
        lip = smooth(.78, .97, m) * smooth(.12, .4, t);
      } else { out += .02 * bump(t, .2, .13) * bump(m, .7, .3); for (const p of [.5, .56, .62, .68]) { const pit = bump(t, p, .012) * bump(m, .9, .04); out -= pit * .012; dark += pit * .6; } }
      out *= smooth(0, .1, t); const round = lerp(1, .79, smooth(0, .3, t)), x = Math.sign(cs) * Math.pow(Math.abs(cs), round) * (w + out * Math.abs(cs)), y = (upper ? 1 : -1) * Math.pow(Math.abs(sn), round) * (h + out * sn) + (upper ? -.006 : .002) * smooth(0, .2, t);
      pos.push(x, y + (t - .5) * .012 * smooth(0, .2, t), z); shade = 1 - .8 * clamp(dark); if (m > .985) shade *= lerp(1, .4, smooth(.16, .42, t));
      const green = new THREE.Color(.036, .19, .026).lerp(new THREE.Color(.13, .35, .035), smooth(.2, .75, m)); const pale = new THREE.Color(.56, .60, .19);
      const c = upper ? green.lerp(pale, lip * .75) : new THREE.Color(.32, .47, .08).lerp(new THREE.Color(.74, .70, .34), smooth(.95, .5, m));
      const speck = upper ? smooth(.55, .8, noise(x * 26 + 40, z * 26)) * .35 * smooth(.9, .5, t) : 0; c.lerp(new THREE.Color(.62, .72, .4), speck);
      col.push(c.r, c.g, c.b, smooth(.1, .55, t) * (upper ? lerp(.3, .85, lip) : .6)); dim.push(shade);
      uv.push((upper ? a + Math.PI / 2 : Math.PI / 2 - a) / TAU * 5, z); // the same way round as the body's scales
      if (i < nu && j < nv) { const k = i * (nv + 1) + j; if (upper) index.push(k, k + 1, k + nv + 1, k + 1, k + nv + 2, k + nv + 1); else index.push(k, k + nv + 1, k + 1, k + 1, k + nv + 1, k + nv + 2); }
    }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('aTint', new THREE.Float32BufferAttribute(col, 4)); g.setAttribute('aDim', new THREE.Float32BufferAttribute(dim, 1)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(index); g.computeVertexNormals();
  // The jaws bend open from the throat instead of hinging, so the skin at the back of the head never parts from the neck.
  const bend = (v, o) => `{ float a = uJaw * smoothstep(.02, .48, position.z), c = cos(a), s = sin(a); ${v} = vec3(${v}.x, c * ${v}.y - s * (${v}.z - ${o}), s * ${v}.y + c * (${v}.z - ${o}) + ${o}); }`;
  const hinge = { uniforms: { uJaw: jaw, uScale: { value: tex.shade }, uLen: headSize, uWet: wetSkin, ...moult }, vertexNormal: bend('objectNormal', '0.') };
  const mat = jungle(new THREE.MeshStandardMaterial({ normalMap: tex.normal, normalScale: new THREE.Vector2(.72, .72), roughness: .4, side: THREE.DoubleSide }), {
    ...hinge, tag: 'head', vertexHead: 'uniform float uJaw, uLen; attribute vec4 aTint; attribute float aDim; varying vec4 vTint; varying float vDim;',
    vertex: `${bend('transformed', '.12')} vTint = aTint; vDim = aDim;\n#ifdef USE_NORMALMAP\nvNormalMapUv = vec2(uv.x, -(uv.y + .32 * uv.y * max(0., uv.y)) * uLen / .62);\n#endif`,
    fragmentHead: `uniform float uWet; uniform sampler2D uScale; varying vec4 vTint; varying float vDim;\n${skinCode}\n${moultHead}`,
    color: /* glsl */`{ vec4 hk = texture2D(uScale, vNormalMapUv); vec3 skin = jSkin(abs(mod(vNormalMapUv.x, 5.) - 2.5) / 2.5, vNormalMapUv.y * .62, vNormalMapUv);
      vec3 tint = vTint.rgb * mix(.42, 1.1, smoothstep(0., .8, hk.r)) * (.82 + .36 * hk.g); diffuseColor.rgb = jMoult(mix(skin, tint, vTint.a), vNormalMapUv.y * .62, vNormalMapUv, hk) * vDim; if (!gl_FrontFacing) diffuseColor.rgb = vec3(.42, .13, .12); }`,
    rough: 'roughnessFactor = mix(.62, .33, smoothstep(.2, .9, texture2D(uScale, vNormalMapUv).r)) * (1. - .5 * uWet) * (1. - .22 * uMoult.z); roughnessFactor = mix(roughnessFactor, .78, mOld);' });
  const mesh = new THREE.Mesh(g, mat); mesh.castShadow = mesh.receiveShadow = true; mesh.frustumCulled = false; mesh.customDepthMaterial = mat.userData.depth; mesh.userData.jaw = jaw;
  // Mouth lining: wet flesh with raised gums along the teeth, a ribbed palate above, and the windpipe opening in the floor.
  const lp = [], li = [], lf = [], LU = 30, LV = 24, hump = (x, w) => Math.exp(-((x / w) ** 2)), tip = (t) => (t > .86 ? Math.sqrt(Math.max(0, 1 - ((t - .86) / .14) ** 2)) : 1), up = upper ? 1 : -1;
  const roof = (e, t) => { const cap = tip(t), gum = hump(Math.abs(e) - .84, .075) * .02 * smooth(.3, .5, t); return up * ((1 - e * e) * (upper ? .1 : .05) * cap + .004 - gum - (upper ? hump(Math.abs(e) - .42, .1) * .016 * smooth(.35, .5, t) * cap : hump(e, .2) * hump(t - .5, .13) * .045)) + (t - .5) * .012; };
  for (let i = 0; i <= LU; i++) { const t = i / LU * .955; for (let j = 0; j <= LV; j++) { const e = j / (LV / 2) - 1; lp.push(e * W(t) * tip(t) * .93, roof(e, t), -.06 + t * 1.06); lf.push(e, t); if (i < LU && j < LV) { const k = i * (LV + 1) + j, n = k + LV + 1; li.push(k, k + 1, n, k + 1, n + 1, n); } } }
  const lg = new THREE.BufferGeometry(); lg.setAttribute('position', new THREE.Float32BufferAttribute(lp, 3)); lg.setAttribute('aFlesh', new THREE.Float32BufferAttribute(lf, 2)); lg.setIndex(li); lg.computeVertexNormals();
  mesh.add(new THREE.Mesh(lg, jungle(new THREE.MeshStandardMaterial({ roughness: .26, envMapIntensity: .55, side: THREE.DoubleSide }), { ...hinge, tag: 'mouth', vertexHead: 'uniform float uJaw; attribute vec2 aFlesh; varying vec2 vFlesh;', vertex: `${bend('transformed', '.12')} vFlesh = aFlesh;`, fragmentHead: FLESH,
    color: /* glsl */`{ float e = abs(vFlesh.x), t = vFlesh.y, n = fNoise(vec2(vFlesh.x * 9., t * 26.)), fine = fNoise(vec2(vFlesh.x * 34., t * 60.)); vec3 c = mix(vec3(.50, .15, .13), vec3(.63, .26, .22), n); c = mix(c, vec3(.70, .36, .31), exp(-pow((e - .84) / .09, 2.)) * .7);
      ${upper ? 'float rib = sin((t + e * .09) * 88.); c *= 1. - .22 * smoothstep(.1, .9, rib) * smoothstep(.8, .6, e); c *= 1. - .4 * exp(-pow(vFlesh.x / .05, 2.));' : 'vec2 g = vec2(vFlesh.x / .11, (t - .60) / .022); float hole = dot(g, g); c = mix(c, vec3(.82, .52, .46), smoothstep(2.6, 1.2, hole) * .8); c = mix(c, vec3(.03, .004, .004), smoothstep(1.1, .5, hole)); c *= 1. - .35 * exp(-pow(vFlesh.x / .035, 2.)) * smoothstep(.62, .68, t);'}
      c = mix(c, vec3(.36, .05, .045), smoothstep(.55, .85, fine) * .3); c *= .82 + .3 * fine; diffuseColor.rgb = mix(vec3(.10, .012, .012), c, smoothstep(.12, .62, t)); }`,
    rough: 'roughnessFactor = .16 + .26 * fNoise(vFlesh * vec2(22., 48.));' })));
  // Backward-curving teeth in their gums; a python has a second row along the palate.
  const tp = [], tc = [], ti = [], SEG = 5, RND = 6, tooth = (e, t, size) => {
    const x0 = e * W(t) * tip(t), y0 = roof(e / .93, t), z0 = -.06 + t * 1.06, base = tp.length / 3; for (let i = 0; i <= SEG; i++) { const q = i / SEG, h = q * .043 * size, w = .0094 * size * Math.pow(1 - q, .75) * (1 + .5 * hump(q, .16)); for (let k = 0; k < RND; k++) { const a = k / RND * TAU; tp.push(x0 + Math.cos(a) * w, y0 - up * (h - .006), z0 + Math.sin(a) * w - q * q * .038 * size); const gum = smooth(.3, .1, q); tc.push(lerp(.93, .70, gum), lerp(.86, .34, gum), lerp(.70, .30, gum)); if (i < SEG) { const a0 = base + i * RND + k, b0 = base + i * RND + (k + 1) % RND; ti.push(a0, a0 + RND, b0, b0, a0 + RND, b0 + RND); } } } };
  for (const e of [-1, 1]) { for (let i = 0; i < 10; i++) { const t = .47 + i * .048; tooth(e * .80, t, .8 + .55 * smooth(.6, .85, t)); } if (upper) for (let i = 0; i < 6; i++) tooth(e * .40, .46 + i * .062, .72); }
  const tg = new THREE.BufferGeometry(); tg.setAttribute('position', new THREE.Float32BufferAttribute(tp, 3)); tg.setAttribute('color', new THREE.Float32BufferAttribute(tc, 3)); tg.setIndex(ti); tg.computeVertexNormals();
  const rack = mesh.userData.teeth = new THREE.Mesh(tg, jungle(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .34, envMapIntensity: .4, side: THREE.DoubleSide }), { tag: 'tooth', end: 'reflectedLight.indirectDiffuse += diffuseColor.rgb * .10;' })); rack.visible = false;
  return mesh;
}

// The skin at the corners of the mouth, drawn thin between the jaws as they part.
const CU = 10, CV = 8;
function cheekMesh() {
  const n = (CU + 1) * (CV + 1), at = [], ix = []; for (const e of [1, -1]) for (let i = 0; i <= CU; i++) for (let j = 0; j <= CV; j++) { at.push(i / CU, j / CV); if (i < CU && j < CV) { const k = (e > 0 ? 0 : n) + i * (CV + 1) + j, m = k + CV + 1; if (e > 0) ix.push(k, k + 1, m, k + 1, m + 1, m); else ix.push(k, m, k + 1, k + 1, m, m + 1); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 6), 3)); g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(n * 6), 3)); g.setAttribute('aFlesh', new THREE.Float32BufferAttribute(at, 2)); g.setIndex(ix);
  const m = new THREE.Mesh(g, jungle(new THREE.MeshStandardMaterial({ roughness: .4, envMapIntensity: .6, side: THREE.DoubleSide }), { tag: 'cheek', vertexHead: 'attribute vec2 aFlesh; varying vec2 vFlesh;', vertex: 'vFlesh = aFlesh;', fragmentHead: FLESH,
    // Outside, the scales stand apart on stretched skin; inside and along the free edge it is bare and wet.
    color: /* glsl */`{ vec2 q = vec2(vFlesh.x * 13., vFlesh.y * 7. + step(1., mod(vFlesh.x * 13., 2.)) * .5), c = fract(q) - .5; float scale = smoothstep(.46, .26, length(c * vec2(1., .8))), n = fNoise(vFlesh * 24.); vec3 flesh = mix(vec3(.60, .22, .19), vec3(.76, .42, .36), n) * (.75 + .25 * sin(vFlesh.y * 40. + n * 5.) * .5), skin = mix(vec3(.62, .46, .25), mix(vec3(.20, .36, .05), vec3(.42, .52, .12), n), scale);
      float edge = smoothstep(.70, .93, vFlesh.x + n * .08); diffuseColor.rgb = gl_FrontFacing ? mix(skin, flesh, edge) : flesh * mix(.35, 1., vFlesh.x); }`, rough: 'roughnessFactor = gl_FrontFacing ? mix(.45, .2, smoothstep(.7, .9, vFlesh.x)) : .2;' }));
  m.frustumCulled = false; m.receiveShadow = m.castShadow = true; m.visible = false; return m;
}
function stretch(mesh, low, high) {
  const P = mesh.geometry.attributes.position, open = low - high; let n = 0; mesh.visible = open > .05; if (!mesh.visible) return;
  for (const e of [1, -1]) for (let i = 0; i <= CU; i++) for (let j = 0; j <= CV; j++) { const v = j / CV, mid = Math.sin(v * Math.PI), t = lerp(.06, .60 - .23 * Math.pow(mid, .6), i / CU), z = -.06 + t * 1.06, a = lerp(low, high, v) * smooth(.02, .48, z), y = (t - .5) * .012, c = Math.cos(a), s = Math.sin(a); P.setXYZ(n++, e * (W(t) * lerp(1.0, .975, mid) - .22 * open * mid * smooth(.2, .6, t) * W(t)), c * y - s * (z - .12), s * y + c * (z - .12) + .12); }
  P.needsUpdate = true; mesh.geometry.computeVertexNormals();
}

function eyeMesh(side) {
  const m = jungle(new THREE.MeshStandardMaterial({ roughness: .06, metalness: 0, envMapIntensity: 1.6 }), {
    tag: 'eye', uniforms: moult, vertexHead: 'varying vec3 vEye;', vertex: 'vEye = normalize(position);', fragmentHead: 'varying vec3 vEye; uniform vec4 uMoult;',
    color: /* glsl */`{ vec3 e = normalize(vEye); float r = length(e.xy) , a = atan(e.y, e.x);
      float slit = smoothstep(.020, .055, abs(e.x) - .075 * (1. - smoothstep(.1, .62, abs(e.y))));
      float fiber = .75 + .25 * sin(a * 34. + sin(a * 9.) * 3.);
      vec3 iris = mix(vec3(.72, .60, .22), vec3(.35, .34, .10), smoothstep(.2, .72, r)) * fiber;
      diffuseColor.rgb = mix(mix(vec3(.004), iris, slit), vec3(.30, .37, .42) * (.9 + .1 * slit), uMoult.w * .86); float rim = clamp(smoothstep(.60, .70, r) + step(e.z, 0.), 0., 1.), lid = clamp(smoothstep(.76, .86, r) + step(e.z, 0.), 0., 1.); diffuseColor.rgb = mix(mix(diffuseColor.rgb, vec3(.012, .02, .006), rim), mix(vec3(.07, .24, .03), vec3(.13, .16, .10), uMoult.w), lid); }` });
  const o = new THREE.Mesh(new THREE.SphereGeometry(.058, 24, 18), m); o.position.set(side * .200, .122, .640); o.rotation.set(-.14, side * 1.18, 0, 'YXZ');
  return o;
}

export class Python {
  constructor(scene, terrain, trail) {
    this.scene = scene; this.terrain = terrain; this.trail = trail;
    this.px = new Float32Array(CAP); this.pz = new Float32Array(CAP); this.p3 = new Float32Array(CAP * 6); this.here = new Float32Array(6); this.high = 0; this.at = 0; this.rem = 0;
    this.pos = { x: 0, z: 0 }; this.heading = 0; this.travel = 0; this.phase = 0; this.speed = 0; this.odometer = 0; this.time = 0;
    this.length = this.grown = 9; this.bulges = []; this.slack = 0; this.drag = 0; this.mouth = 0; this.mouthTo = 0; this.lift = 0; this.liftTo = 0; this.tongue = 0; this.nextTongue = 1; this.headYaw = 0; this.pitch = 0; this.stretch = 1; this.spin = 0; this.lookAt = null; this.dead = 0; this.overlap = true;
    this.textures = scaleTextures(); this.build(300); this.moult = new Moult(this);
  }

  build(rings) {
    if (this.mesh) { this.scene.remove(this.mesh, this.shade); this.mesh.geometry.dispose(); this.shade.geometry.dispose(); }
    const N = this.rings = rings, g = new THREE.BufferGeometry(), index = [], row = SIDES + 1, dyn = (n, s) => { const a = new THREE.BufferAttribute(new Float32Array(n * s), s); a.setUsage(THREE.DynamicDrawUsage); return a; };
    g.setAttribute('position', dyn((N + 1) * row, 3)); g.setAttribute('normal', dyn((N + 1) * row, 3)); g.setAttribute('uv', dyn((N + 1) * row, 2)); g.setAttribute('aTouch', dyn((N + 1) * row, 1));
    for (let i = 0; i < N; i++) for (let k = 0; k < SIDES; k++) { const a = i * row + k; index.push(a, a + row, a + 1, a + 1, a + row, a + row + 1); }
    g.setIndex(index);
    // Section: belly flattened by weight, a faint ridge along the spine. Angle 0 is the belly seam.
    this.section = Array.from({ length: row }, (_, k) => {
      const f = (k / SIDES) * TAU, point = (a) => { const y = -Math.cos(a), x = -Math.sin(a), low = y < 0 ? .74 : 1, ridge = 1 + .055 * Math.pow(Math.max(0, y), 6); return [x * (1.03 + .03 * Math.max(0, -y)), Math.sign(y) * Math.pow(Math.abs(y), y < 0 ? .8 : 1) * low * ridge]; };
      const [x, y] = point(f), a = point(f - .02), b = point(f + .02), nx = a[1] - b[1], ny = b[0] - a[0], l = Math.hypot(nx, ny) || 1; const s = (nx * x + ny * y) < 0 ? -1 : 1; return { x, y, nx: nx / l * s, ny: ny / l * s };
    });
    if (!this.material) this.material = jungle(new THREE.MeshStandardMaterial({ normalMap: this.textures.normal, normalScale: new THREE.Vector2(.72, .72), roughness: .4 }), {
      tag: 'python', uniforms: { uScale: { value: this.textures.shade }, uWet: wetSkin, uSunk: this.steady = { value: 0 }, ...wounds, ...moult }, vertexHead: 'uniform float uSunk; attribute float aTouch; varying float vTouch;', fragmentHead: `varying float vTouch; uniform float uWet; uniform sampler2D uScale;\n${skinCode}\n${moultHead}\n${woundHead}`,
      // Below the surface the body looks bent and unsteady, as things in moving water do.
      vertex: `vTouch = aTouch; { float d = max(0., ${WATER} - transformed.y); transformed.xz += vec2(sin(uTime * 2.9 + transformed.z * 4.3 + transformed.x * 1.7), cos(uTime * 2.4 + transformed.x * 4.7)) * min(d, .7) * .10 * (1. - uSunk); }`,
      color: 'diffuseColor.rgb = jMoult(jSkin(abs(vNormalMapUv.x - 2.5) / 2.5, vNormalMapUv.y * .62, vNormalMapUv), vNormalMapUv.y * .62, vNormalMapUv, texture2D(uScale, vNormalMapUv)); diffuseColor.rgb = jWounds(diffuseColor.rgb, vNormalMapUv) * (1. - .82 * vTouch * vTouch);', normal: '#include <normal_fragment_maps>\nif (wFlat > 0.) normal = normalize(mix(normal, nonPerturbedNormal, wFlat)); if (wUp != 0. && wEdge < .5) normal = wBump(normal, wUp);',
      rough: 'roughnessFactor = mix(.62, .33, smoothstep(.2, .9, texture2D(uScale, vNormalMapUv).r)) * (1. - .5 * uWet) * (1. - .22 * uMoult.z); roughnessFactor = mix(roughnessFactor, .78, mOld); roughnessFactor = mix(roughnessFactor, .9, vTouch); roughnessFactor = mix(roughnessFactor, .19, wGloss * .85); if (wEdge > .5) roughnessFactor = .9;' });
    this.mesh = new THREE.Mesh(g, this.material); this.mesh.frustumCulled = false; this.mesh.castShadow = this.mesh.receiveShadow = true;
    // Soft contact shadow pressed into the leaf litter under the body.
    const s = new THREE.BufferGeometry(), si = []; s.setAttribute('position', dyn((N + 1) * 5, 3)); s.setAttribute('color', dyn((N + 1) * 5, 4));
    for (let i = 0; i < N; i++) for (let k = 0; k < 4; k++) { const a = i * 5 + k; si.push(a, a + 1, a + 5, a + 1, a + 6, a + 5); }
    s.setIndex(si); this.shade = new THREE.Mesh(s, new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, fog: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 })); this.shade.frustumCulled = false; this.shade.renderOrder = 1;
    if (!this.head) this.buildHead();
    this.scene.add(this.mesh, this.shade);
    this.c = new Float32Array((N + 1) * 3); this.y = new Float32Array(N + 1); this.raw = new Float32Array(N + 1); this.tmp = new Float32Array(N + 1); this.r = new Float32Array(N + 1); this.s = new Float32Array(N + 1); this.curve = new Float32Array(N + 1);
  }

  buildHead() {
    this.head = new THREE.Group(); this.upper = new THREE.Group(); this.lower = new THREE.Group();
    const up = this.upperShell = headShell(true, this.textures), low = this.lowerShell = headShell(false, this.textures);
    // Skin bends in the shader; eyes and teeth ride on groups that turn about the same point.
    const ride = (group, ...parts) => { const inner = new THREE.Group(); inner.position.z = -.12; group.position.z = .12; inner.add(...parts); group.add(inner); };
    ride(this.upper, eyeMesh(1), eyeMesh(-1), up.userData.teeth); ride(this.lower, low.userData.teeth); this.cheeks = cheekMesh(); this.head.add(up, low, this.upper, this.lower, this.cheeks);
    const n = 14, g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 2 * 6), 3)); const index = [];
    for (let f = 0; f < 2; f++) for (let i = 0; i < n - 1; i++) { const a = (f * n + i) * 2; index.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
    g.setIndex(index); this.tongueMesh = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: 0x17131c, side: THREE.DoubleSide })); this.tongueMesh.frustumCulled = false; this.head.add(this.tongueMesh);
    const d = new THREE.CircleGeometry(1, 24), dc = new Float32Array(d.attributes.position.count * 4); dc[3] = .72; d.rotateX(-Math.PI / 2); d.setAttribute('color', new THREE.BufferAttribute(dc, 4));
    this.headShade = new THREE.Mesh(d, this.shade.material); this.headShade.renderOrder = 1; this.scene.add(this.head, this.headShade);
  }

  reset(x, z, heading, length) {
    this.layN = 0; this.held = null; this.coil = null; this.wary3 = this.giving = false; this.given?.fill(0); this.dodge?.fill(0); this.p3.fill(0); this.here.fill(0); this.route = null; this.high = this.hang = 0; this.way3 = null;
    this.pos.x = x; this.pos.z = z; this.heading = this.travel = this.headYaw = heading; this.length = this.grown = length; this.bulges.length = 0; this.was?.fill(0); this.seen = undefined;
    this.out = this.wary = this.trapped = this.amp = this.side = this.slack = this.speed = this.drag = this.mouth = this.mouthTo = this.lift = this.liftTo = this.dead = this.spin = this.ahead = this.swerve = 0; this.phase = 0; this.stretch = 1; this.rem = 0; this.at = 0; this.lookAt = null; this.sunk = this.sunkTo = this.fall = 0; this.sink?.fill(0);
    // Lay the waiting body out in the S-curves it would have left behind it.
    let h = heading, px = x, pz = z;
    for (let i = 0; i < CAP; i++) { const k = (CAP - i) % CAP; this.px[k] = px; this.pz[k] = pz; h = heading + Math.sin(-i * STEP * TAU / 7.4) * .62 * smooth(0, 2, i * STEP); px -= Math.cos(h) * STEP; pz -= Math.sin(h) * STEP; }
    this.trail.clear(); this.moult.reset();
  }

  get girth() { return .37 + .25 * (1 - Math.exp(-Math.max(0, this.length - 8) / 26)); }
  get headLength() { return .62 + this.girth * 1.42; }
  get snout() { const l = this.headLength * .72; if (this.high > .5 && this.way3) { const h = this.head.position, f = this.way3; return { x: h.x + f.x * l, y: h.y + f.y * l, z: h.z + f.z * l }; } return { x: this.pos.x + Math.cos(this.headYaw) * l, z: this.pos.z + Math.sin(this.headYaw) * l }; }
  radius(s) {
    const g = this.girth, t = s / this.length; let r = g * lerp(.63, 1, smooth(.2, Math.min(5.5, this.length * .3), s)) * Math.pow(clamp((1 - t) / .42), .72);
    r = Math.max(r, .028 + .05 * (1 - t));
    for (const b of this.bulges) { if (b.wait > 0) continue; const d = (s - b.s) / b.w; r += b.size * (b.part ?? 1) * Math.exp(-d * d) * smooth(0, .15, 1 - t); }
    const end = (1 - t) * this.length; return end < .16 ? r * Math.sqrt(Math.max(.002, 1 - (1 - end / .16) ** 2)) : r; // the tail closes to a rounded tip
  }
  // World position a given distance back along the travelled path.
  path(d, out) {
    if (d <= this.rem) { const t = this.rem > 1e-5 ? d / this.rem : 0; out.x = lerp(this.pos.x, this.px[this.at], t); out.z = lerp(this.pos.z, this.pz[this.at], t); return out; }
    const q = Math.min((d - this.rem) / STEP, CAP - 2), i = q | 0, f = q - i, a = (this.at - i + CAP) % CAP, b = (a - 1 + CAP) % CAP;
    out.x = lerp(this.px[a], this.px[b], f); out.z = lerp(this.pz[a], this.pz[b], f); return out;
  }
  // The same place with everything a climbing body needs: what the belly lies on, which way its back faces, whether it is on a tree at all, and how firmly it touches.
  path3(d, o) {
    this.path(d, o); const P = this.p3, h = this.here; let a, b, f; if (d <= this.rem) { a = -1; b = this.at; f = this.rem > 1e-5 ? d / this.rem : 0; } else { const q = Math.min((d - this.rem) / STEP, CAP - 2), i = q | 0; f = q - i; a = (this.at - i + CAP) % CAP; b = (a - 1 + CAP) % CAP; }
    const v = (k) => lerp(a < 0 ? h[k] : P[a * 6 + k], P[b * 6 + k], f); o.on = v(4); if (!(o.on > 0)) return o; o.y = v(0); o.nx = v(1); o.ny = v(2); o.nz = v(3); o.k = v(5); const l = Math.hypot(o.nx, o.ny, o.nz) || 1; o.nx /= l; o.ny /= l; o.nz /= l; return o;
  }
  // Climbing: the head follows a line worked out against the bark, and the body follows the head.
  ride(R, ramp) { this.route = { R, u: 0, k: 1, from: this.rem, ramp, end: (R.n - 1) * STEP }; this.slack = this.amp = this.spin = 0; this.stretch = 1; }
  along(u, o) { const { R, ramp, end } = this.route, q = clamp(u / STEP, 0, R.n - 1.001), i = q | 0, f = q - i, v = (k) => lerp(R[k][i], R[k][i + 1], f); o.x = v('x'); o.z = v('z'); o[0] = v('y'); o[1] = v('nx'); o[2] = v('ny'); o[3] = v('nz'); o[4] = ramp > 0 ? smooth(0, 1.2, u) : ramp < 0 ? smooth(0, 1.2, end - u) : 1; o[5] = v('k'); return o; }
  glide(d, dt) {
    const r = this.route, o = this.step3 ||= {}, was = r.u; r.u = clamp(r.u + d, 0, r.end); this.odometer += r.u - was;
    while (r.u + r.from >= r.k * STEP) { this.along(r.k * STEP - r.from, o); this.at = (this.at + 1) % CAP; this.px[this.at] = o.x; this.pz[this.at] = o.z; for (let k = 0; k < 6; k++) this.p3[this.at * 6 + k] = o[k]; r.k++; }
    while (r.u + r.from < (r.k - 1) * STEP) { this.at = (this.at - 1 + CAP) % CAP; r.k--; }
    this.rem = r.u + r.from - (r.k - 1) * STEP; this.along(r.u, o); this.pos.x = o.x; this.pos.z = o.z; for (let k = 0; k < 6; k++) this.here[k] = o[k];
    const f = this.way3; if (f && Math.hypot(f.x, f.z) > .35) this.heading = this.travel = turn(this.heading, Math.atan2(f.z, f.x), 5 * dt); return r.u >= r.end - 1e-4;
  }
  land() { const r = this.route, R = r.R, n = R.n - 1; this.heading = this.travel = this.headYaw = Math.atan2(R.z[n] - R.z[n - 6], R.x[n] - R.x[n - 6]); this.route = null; this.here.fill(0); this.here[0] = this.terrain.height(this.pos.x, this.pos.z); this.here[2] = 1; }

  grow(amount) { this.grown += amount; }
  swallow(size, more) { this.bulges.push({ s: .15, size: size * this.girth, w: .62 + size, age: 0, ...more }); }
  // While part of the body is wrapped round a meal, the rest has been drawn that much further along its track.
  fed(s) { const k = this.coil, end = k.send, w = k.drawn; return s < end ? s * (end - w) / end : s - w; }

  // Clear space the neck keeps on each side, and the tightest curve the body can take without folding over itself.
  get room() { return this.girth * 1.04 + .05; }
  get steepest() { return Math.max(.7, this.steep || 0); }
  get tightest() { return this.girth * 1.55; }
  // How much space is left around the head when it points a given way; negative means it is inside something.
  headSpace(yaw, x = this.pos.x, z = this.pos.z) { const hl = this.headLength, cx = Math.cos(yaw) * hl, cz = Math.sin(yaw) * hl; let d = 9; for (let i = 0; i < HEAD.length; i += 2) d = Math.min(d, this.terrain.clearance(x + cx * HEAD[i], z + cz * HEAD[i]) - HEAD[i + 1] * hl); return d; }

  // Look along the curve it is about to take. If something is in the way, choose the smallest change of course that is clear.
  feel(goal, radius) {
    const look = this.headLength * .7 + .5 + this.speed * .24 + (this.wary > 0 ? 2.6 : 0), step = .2, n = Math.ceil(look / step), room = this.room, t = this.terrain;
    if (t.clearance(this.pos.x, this.pos.z) > look + this.headLength + room) { this.side = 0; return { goal, clear: 1 }; }
    const run = (a, bend) => { let x = this.pos.x, z = this.pos.z, h = this.heading, side = Math.min(0, t.clearance(x, z) - room + .02), nose = Math.min(0, this.headSpace(h)); for (let k = 1; k <= n; k++) { h += clamp(wrap(a - h), -step / bend, step / bend); x += Math.cos(h) * step; z += Math.sin(h) * step; const p = t.clearance(x, z) - room + .02, q = this.headSpace(h, x, z); if (p < side - .001 || q < nose - .001) return (k - 1) / n; side = Math.min(0, p); nose = Math.min(0, q); } return 1; };
    let best = -1, pick = goal, clear = 0;
    for (const bend of [radius, this.tightest]) {
      for (let k = 0; k <= 20; k++) for (const e of k ? [this.side || 1, -(this.side || 1)] : [0]) { const a = goal + e * k * .155, c = run(a, bend), score = c - k * .004 - (e && e !== this.side ? .03 : 0) + (c < .2 ? .2 * Math.min(0, this.headSpace(a)) : 0); if (score > best) { best = score; pick = a; clear = c; if (e) this.turning = e; } if (c === 1 && (!k || e === this.side || !this.side)) { this.side = k ? e : 0; return { goal: a, clear: 1, tight: bend !== radius }; } }
      if (clear === 1) break;
    }
    this.side = this.turning; return { goal: pick, clear, tight: true };
  }

  // Head-led movement. The body simply occupies the path the head has taken.
  steer(dt, { want, speed, agility = 3.6, sway = .5, accel = 4, solid = false }) {
    if (solid) speed *= 1 - .16 * (this.swim || 0); // water drags
    let radius = Math.max(this.girth * 2.15, this.speed / Math.max(agility, .05)), goal = want ?? this.travel, near = 1;
    if (solid && this.withdraw(dt, goal, speed)) return;
    if (solid && this.speed > .02 || solid && speed > 0) { const f = this.feel(goal, radius); if (f.goal !== goal || f.tight) { want = goal = f.goal; if (f.tight) { radius = this.tightest; speed = Math.min(speed, 3.2); agility = 6; } } speed *= smooth(0, .5, f.clear);
      this.trapped = f.clear < .2 && this.speed < .5 ? (this.trapped || 0) + dt : f.clear > .6 ? 0 : this.trapped;
      if (f.clear < .6 && this.trapped > .12) { const d = dt * 1.8; this.back(d); this.bend(goal, d * 1.5); this.travel = this.heading; } near = smooth(this.room, this.room + 1.3, this.terrain.clearance(this.pos.x, this.pos.z)); }
    this.speed = damp(this.speed, speed, speed > this.speed ? accel : accel * (near < 1 ? 3 : 1.5), dt);
    if (this.speed < .02) { this.speed = 0; this.spin = damp(this.spin, 0, 8, dt); return; }
    agility = Math.min(agility, Math.max(this.speed, .3) / radius); // never turn inside its own width
    const error = want == null ? 0 : wrap(goal - this.travel), target = clamp(error * 7, -agility, agility);
    this.spin = damp(this.spin, target, 14, dt); this.travel = wrap(this.travel + this.spin * dt);
    const wave = 6.2 + this.girth * 3.4; this.phase += this.speed * dt * TAU / wave;
    this.amp = damp(this.amp ?? 0, sway * (1 - .75 * smooth(.25, 1.3, Math.abs(error))) * smooth(.2, 2, this.speed) * near, 6, dt);
    const aim = this.travel + Math.sin(this.phase) * this.amp;
    let left = this.speed * dt;
    while (left > 1e-6) { const d = Math.min(left, STEP * .8); this.bend(aim, d); this.advance(Math.cos(this.heading) * d, Math.sin(this.heading) * d, solid); left -= d; }
    if (Math.abs(wrap(this.travel - this.heading)) > .9) this.travel = wrap(this.heading + clamp(wrap(this.travel - this.heading), -.9, .9));
  }
  // Nosed into a dead end: the whole snake slips back out along its own track until there is room to turn away.
  withdraw(dt, goal, speed) {
    this.wary = Math.max(0, (this.wary || 0) - dt); const m = this.mark ||= { x: 0, z: 0, t: 0 };
    if (!this.out) {
      if (speed < 1 || Math.hypot(this.pos.x - m.x, this.pos.z - m.z) > .9) { m.x = this.pos.x; m.z = this.pos.z; m.t = 0; } else m.t += dt;
      if (m.t < .9 || this.terrain.clearance(this.pos.x, this.pos.z) > 2.2) return false;
      this.out = 1e-3; this.speed = 0; m.tries = Math.hypot(this.pos.x - (m.px ?? 99), this.pos.z - (m.pz ?? 99)) < 5 ? m.tries + 1 : 0; m.px = this.pos.x; m.pz = this.pos.z; // the same pocket again: back out further this time
    }
    this.speed = damp(this.speed, 3.4, 6, dt); const d = this.speed * dt, was = Math.floor(this.out / .3); this.out += d; this.back(d, true); this.wary = 4 + m.tries * 2;
    const p = {}; this.path(.5, p); this.heading = this.travel = this.heading + clamp(wrap(Math.atan2(this.pos.z - p.z, this.pos.x - p.x) - this.heading), -4 * dt, 4 * dt); this.spin = this.amp = 0;
    if (Math.floor(this.out / .3) !== was && this.out > .9 + Math.min(4, m.tries) * 2.5 && (this.out > 9 + Math.min(4, m.tries) * 2 || this.feel(goal, this.tightest).clear === 1)) { this.out = 0; this.speed = .3; m.t = 0; m.x = this.pos.x; m.z = this.pos.z; this.trapped = 0; }
    return true;
  }
  // Nowhere to go: draw the head back along its own neck. The body stays where it is and takes up the slack.
  back(d, whole) {
    if (whole) this.odometer -= d; else { if (this.slack > 1.2) return; this.slack += d; this.speed = Math.min(this.speed, .8); } let left = d;
    while (left > 0) { const x = this.px[this.at], z = this.pz[this.at], l = Math.hypot(this.pos.x - x, this.pos.z - z); if (l > left) { this.pos.x += (x - this.pos.x) / l * left; this.pos.z += (z - this.pos.z) / l * left; this.rem = l - left; return; } this.pos.x = x; this.pos.z = z; this.rem = 0; left -= l; this.at = (this.at - 1 + CAP) % CAP; }
  }
  // Direction may only change with distance covered, so the path never has a corner in it.
  bend(aim, d) {
    this.heading = wrap(this.heading + clamp(wrap(aim - this.heading), -d / this.tightest, d / this.tightest));
    // Nor after backing up: the head can only set off within a neck's bend of the way its body lies.
    const b = this.behind ||= {}, D = this.girth * 2; this.path(D, b); const dx = this.pos.x - b.x, dz = this.pos.z - b.z; if (dx * dx + dz * dz > .04) { const way = Math.atan2(dz, dx), most = D / this.tightest * .62; this.heading = wrap(way + clamp(wrap(this.heading - way), -most, most)); }
  }
  advance(dx, dz, solid) {
    const ox = this.pos.x, oz = this.pos.z; this.pos.x += dx; this.pos.z += dz;
    if (solid) { this.blocked = this.terrain.resolve(this.pos, this.room); if (this.blocked) { const mx = this.pos.x - ox, mz = this.pos.z - oz, l = Math.hypot(mx, mz), d = Math.hypot(dx, dz); if (l > .002 && mx * Math.cos(this.heading) + mz * Math.sin(this.heading) < -.3 * l) { this.pos.x = ox; this.pos.z = oz; this.back(Math.min(l, .12), this.slack > 1.1); return; } /* pushed back the way it came: it draws in its neck, it does not fold it */ if (l > d * .2) this.bend(Math.atan2(mz, mx), d * 1.5); if (l > d) { this.pos.x = ox + mx / l * d; this.pos.z = oz + mz / l * d; } } }
    if (solid && this.blocked) { // however it is shoved, the neck only goes where a neck can bend to
      const b = this.behind ||= {}, x = this.pos.x, z = this.pos.z, l = Math.hypot(x - ox, z - oz); this.pos.x = ox; this.pos.z = oz; this.path(this.girth * 2, b); const ex = ox - b.x, ez = oz - b.z;
      if (l > 1e-5 && ex * ex + ez * ez > .04) { const way = Math.atan2(ez, ex), off = wrap(Math.atan2(z - oz, x - ox) - way), a = way + clamp(off, -.85, .85), k = l * Math.max(0, Math.cos(off - clamp(off, -.85, .85))); if (k < l * .2) { this.back(Math.min(l, .12), this.slack > 1.1); return; } this.pos.x = ox + Math.cos(a) * k; this.pos.z = oz + Math.sin(a) * k; } else { this.pos.x = x; this.pos.z = z; }
    }
    const moved = Math.hypot(this.pos.x - ox, this.pos.z - oz); this.odometer += moved; this.drag += moved;
    let d = Math.hypot(this.pos.x - this.px[this.at], this.pos.z - this.pz[this.at]);
    while (d >= STEP) { const f = STEP / d, x = lerp(this.px[this.at], this.pos.x, f), z = lerp(this.pz[this.at], this.pos.z, f); this.at = (this.at + 1) % CAP; this.px[this.at] = x; this.pz[this.at] = z; this.p3.set(this.here, this.at * 6); d -= STEP; }
    this.rem = d;
  }
  // The most body a strike can gather up without the coils folding.
  get gather() { const p = Math.min(GATHER, this.length * .55), a = p / WAVES / TAU / (this.girth * 1.75); let straight = 1; const u = {}, v = {}; for (let s = 0; s < p; s += .75) { this.path(s, u); this.path(s + 2.5, v); straight = Math.min(straight, Math.hypot(u.x - v.x, u.z - v.z) / 2.5); } // a body already lying in curves is half gathered as it is
    return Math.min(2.3, p * a * a / 4) * lerp(.2, 1, smooth(.7, .97, straight)); }

  // Distance from a point to the body, ignoring the neck; used for tail collisions.
  touches(x, z, r, from) {
    const p = {}; for (let s = from; s < this.length - .4; s += .2) { this.path(s, p); if ((p.x - x) ** 2 + (p.z - z) ** 2 < (r + this.radius(s) * .8) ** 2) return s; }
    return 0;
  }

  update(dt) {
    this.time += dt; this.length = Math.min(this.grown, this.length + dt * 1.5);
    const q = this.snout; this.swim = damp(this.swim || 0, smooth(-.12, -.42, this.terrain.over(q.x, q.z) - WATER), 5, dt); this.stroke = (this.stroke || 0) + (this.speed * 1.5 + .7) * dt; this.rest = damp(this.rest || 0, this.speed < .6 ? 1 : 0, 1.4, dt);
    this.wetness = this.swim > .3 ? damp(this.wetness || 0, 1, 4, dt) : Math.max(0, (this.wetness || 0) - dt / 9); wetSkin.value = Math.max(this.wetness, shared.uSoak.value * .75);
    for (const b of this.bulges) { if (b.wait > 0) { b.wait -= dt; continue; } if (b.hold) { b.s = lerp(.1, .75, b.part || 0); continue; } b.part = Math.min(1, (b.part ?? 1) + dt * 3); b.age += dt * (b.slow || 1); b.s += dt * (1.1 + this.length * .035) * (b.slow || 1); b.size *= Math.exp(-dt * .12); }
    this.bulges = this.bulges.filter((b) => b.s < this.length * .55 && b.age < 9);
    this.mouth = damp(this.mouth, this.mouthTo, this.mouthTo > this.mouth ? 26 : 12, dt); this.lift = damp(this.lift, Math.max(this.liftTo, this.hoist || 0), this.hoist ? 16 : 7, dt);
    // While striking, the coils stay anchored: the neck pays out first and the body is drawn up afterwards.
    this.stretch = damp(this.stretch, 1, 4.5, dt);
    if (!this.high && this.speed + this.slack > .01 && this.headSpace(this.headYaw) < -.04) this.back(dt * 2.2);
    this.dive(dt); this.shape(dt); this.pose(dt); this.skin(); this.flick(dt); this.shed = this.moult.update(dt) || this.shed;
    const p = {}; for (let s = 0; s < this.length; s += .7) { if (this.coil && s < this.coil.send) continue; this.path3(this.coil ? this.fed(s) : s, p); if (p.on > .5 && p.y > this.terrain.height(p.x, p.z) + .4) continue; this.trail.press(p.x, p.z, this.radius(s) + .75, clamp(this.radius(s) * 2.2)); }
    if (this.coil) this.trail.press(this.coil.O.x, this.coil.O.z, 1.5, .95);
  }

  // Under water: `sunk` is how far the head is below where it would float. The mode asks for a depth; the bed limits it.
  dive(dt) {
    const q = this.snout, deep = WATER - Math.max(this.terrain.over(q.x, q.z), this.terrain.over(this.pos.x, this.pos.z)), lowest = Math.max(0, deep + .13 * this.headLength - this.girth * .72), idle = this.speed < .5, to = this.sunkTo > 0 ? Math.min(this.sunkTo, Math.max(0, lowest - (idle ? 0 : .22))) : 0;
    this.fall = damp(this.fall, clamp((to - this.sunk) * 2.6, -1.7, 1.45), 6, dt); this.sunk = clamp(this.sunk + this.fall * dt, 0, lowest); if (this.sunk < .004 && !this.sunkTo) this.sunk = this.fall = 0; this.steady.value = smooth(.05, .5, this.sunk);
  }

  shape(dt = 0) {
    const N = this.rings, L = this.length, c = this.c, y = this.y, r = this.r, S = this.s, sl = this.slack, span = Math.min(GATHER, L * .55), pack = span / (span + sl), p = {}, t = this.terrain;
    const waves = WAVES, lambda = (span + sl) * pack / waves, amp = lambda / Math.PI * Math.sqrt(Math.max(0, 1 / (pack * pack) - 1)) * .78 * smooth(0, .7, sl);
    const hx = Math.cos(this.headYaw), hz = Math.sin(this.headYaw), wrap3 = this.coil;
    for (let i = 0; i <= N; i++) {
      const q = i / N, s = L * (q * .82 + q * q * .18); S[i] = s; r[i] = this.radius(s);
      const u = wrap3 ? this.fed(s) : s; this.path((u < span + sl ? u * pack : u - sl) * this.stretch, p); c[i * 3] = p.x; c[i * 3 + 2] = p.z;
    }
    // Where each part of a climbing body belongs. The ground below knows nothing of what hangs well above it.
    const tree = this.tree ||= new Float32Array(4096 * 8), free = this.free ||= new Uint8Array(4096); this.climbing = false; free.fill(0);
    if (this.high || this.route || this.climbed) { for (let i = 0; i <= N; i++) { const o = i * 8, u = S[i]; this.path3(u < span + sl ? u * pack : u - sl, p); tree[o + 6] = p.on; if (!(p.on > 0)) continue; this.climbing = true; const k = r[i] * PRESS, loose = this.hang * (1 - p.k) * Math.max(0, 1 - u / 2.6) ** 2, w = this.time; tree[o] = p.x + p.nx * k + loose * noise(w * .33, 41) * .26; tree[o + 1] = p.y + p.ny * k + loose * noise(w * .27, 47) * .14; tree[o + 2] = p.z + p.nz * k + loose * noise(w * .31, 53) * .26; tree[o + 3] = p.nx; tree[o + 4] = p.ny; tree[o + 5] = p.nz; tree[o + 7] = p.k; if (p.on > .5 && p.y > t.height(p.x, p.z) + .8) free[i] = 1; } this.climbed = this.climbing; }
    // Wrapped round a meal, the front of the body leaves the track altogether.
    if (wrap3) { this.climbing = true; const o6 = [], end = wrap3.send; for (let i = 0; i <= N; i++) { const o = i * 8, s = S[i]; tree[o + 6] = 0; if (s >= end) continue; wrap3.at(s, o6); for (let k = 0; k < 6; k++) tree[o + k] = o6[k]; tree[o + 6] = wrap3.k * (1 - smooth(end - .6, end, s)); tree[o + 7] = 0; free[i] = 1; } }
    this.high = this.climbing ? tree[6] : 0;
    if (sl > .02) {
      const ox = [], oz = [];
      for (let i = 0; i <= N && S[i] < span + sl; i++) { const w = Math.max(2, Math.round(.7 * N / L)), a = Math.max(0, i - w), b = Math.min(N, i + w), dx = c[a * 3] - c[b * 3], dz = c[a * 3 + 2] - c[b * 3 + 2], l = Math.hypot(dx, dz) || 1, u = S[i] / (span + sl); let o = amp * Math.sin(u * waves * TAU) * smooth(0, .25, u) * smooth(1, .75, u); o = this.fit(i, w, o); ox.push(-dz / l * o); oz.push(dx / l * o); }
      ox.forEach((v, i) => { c[i * 3] += v; c[i * 3 + 2] += oz[i]; });
    }
    // Afloat, it swims: a wave runs back down the body faster than the body moves forward, widening toward the tail.
    { const deep = this.deep ||= new Float32Array(4096); let any = false; for (let i = 0; i <= N; i++) { deep[i] = smooth(-.15, -.5, Math.max(t.groundHeight(c[i * 3], c[i * 3 + 2]), t.backs?.length ? t.back(c[i * 3], c[i * 3 + 2]) : -99) - WATER); any ||= deep[i] > 0; } this.floating = any;
      if (any) { const ox = [], push = .35 + .65 * smooth(.3, 3, this.speed); for (let i = 0; i <= N; i++) { if (!deep[i]) { ox.push(0, 0); continue; } const a = Math.max(0, i - 1) * 3, b = Math.min(N, i + 1) * 3, dx = c[a] - c[b], dz = c[a + 2] - c[b + 2], l = Math.hypot(dx, dz) || 1, o = deep[i] * push * (.10 + .20 * S[i] / L) * smooth(1, 4, S[i]) * Math.sin(S[i] * 1.25 - this.stroke) * (1 - this.dead); const f = this.fit(i, 9, o); ox.push(-dz / l * f, dx / l * f); } for (let i = 0; i <= N; i++) { c[i * 3] += ox[i * 2]; c[i * 3 + 2] += ox[i * 2 + 1]; } } }
    // The neck leaves the head along its own axis and eases into the travelled path, with no corner at either end.
    // The sharper the turn, the more of the neck shares it: the bend never gets tighter than the neck is thick.
    const least = Math.min(1.5 + this.girth * 1.5, L * .34), most = Math.max(least, Math.min(least * 2.1, L * .46)), ring = (reach) => { let k = 2; while (k < N - 3 && S[k] < reach) k++; return k; };
    const ends = (k) => { const nx = c[k * 3], nz = c[k * 3 + 2], gx = c[(k + 2) * 3] - c[(k - 2) * 3], gz = c[(k + 2) * 3 + 2] - c[(k - 2) * 3 + 2], span = Math.min(S[k], Math.hypot(nx - this.pos.x, nz - this.pos.z) * 1.15), l = span / (Math.hypot(gx, gz) || 1); return [nx, nz, gx * l, gz * l, span]; };
    const strain = (k) => { const [nx, nz, gx, gz, span] = ends(k); let px = this.pos.x, pz = this.pos.z, was = Math.atan2(-hz, -hx), top = 0; for (let i = 1; i <= 12; i++) { const u = i / 12, x = hermite(this.pos.x, -hx * span, nx, gx, u), z = hermite(this.pos.z, -hz * span, nz, gz, u), a = Math.atan2(z - pz, x - px); top = Math.max(top, Math.abs(wrap(a - was)) / Math.max(.02, Math.hypot(x - px, z - pz)) * this.girth * .72); was = a; px = x; pz = z; } return top; };
    let pick = least, low = 1e9; for (let j = 0; j <= 5; j++) { const reach = lerp(least, most, j / 5), v = strain(ring(reach)) + j * .02; if (v < low) { low = v; pick = reach; } if (v < .42) break; }
    this.reach = dt && this.reach ? this.reach + clamp((pick - this.reach) * 6, -1.6, 1.6) * dt : pick; const nk = this.nk = ring(clamp(this.reach, least, most)), Sn = S[nk];
    { const [nx, nz, gx, gz, span] = ends(nk), l = 1;
      for (let i = 0; i < nk; i++) { const u = S[i] / Sn; c[i * 3] = hermite(this.pos.x, -hx * span, nx, gx * l, u); c[i * 3 + 2] = hermite(this.pos.z, -hz * span, nz, gz * l, u); } }
    this.ease(sl > .02 ? 12 : 5); this.part(); this.press(dt); this.ease(this.aside_ ? 5 : 1); this.part(); if (this.held) this.grasp();
    const hold = this.held, jaws = t.hulk?.grip ? t.hulk : null, gums = this.gums ||= {}; for (let i = 0; i <= N; i++) {
      const x = c[i * 3], z = c[i * 3 + 2], a = Math.max(0, i - 1) * 3, b = Math.min(N, i + 1) * 3, dx = c[a] - c[b], dz = c[a + 2] - c[b + 2], l = Math.hypot(dx, dz) || 1, e = r[i] * .6 / l;
      const g = Math.max(t.height(x, z), t.height(x - dz * e, z + dx * e) - r[i] * .16, t.height(x + dz * e, z - dx * e) - r[i] * .16); y[i] = g + r[i] * .7; if (jaws) { const q = this.sill ||= new Float32Array(4096); q[i] = Math.abs(S[i] - jaws.grip.s) < jaws.grip.room && jaws.mouth(x, z, gums) && gums.past < r[i] * .86 ? gums.floor + Math.sqrt((r[i] * .86) ** 2 - gums.past ** 2) * (hold ? 1 - .5 * hold.flat * smooth(hold.half + .5, hold.half, Math.abs(S[i] - hold.s)) : 1) : -99; }
      (this.bed ||= new Float32Array(4096))[i] = y[i]; if (t.backs?.length && !free[i]) this.bed[i] = Math.max(y[i], Math.min(this.floating && dt && this.layN > i ? this.lay[i] + dt * 6 : 99, Math.max(t.back(x, z) + r[i] * .8, t.back(x - dz * e, z + dx * e) + r[i] * .6, t.back(x + dz * e, z - dx * e) + r[i] * .6))); // a crocodile lying in the way is ground too
      // It rides low: head clear of the surface, back awash, tail trailing deeper, and it settles further when it stops swimming.
      if (this.floating) { const s = S[i], back = smooth(.4, 3.4, s), ride = WATER + lerp(.13 * this.headLength, -r[i] * (.5 + .22 * s / L + .22 * this.rest), back) + (.022 + .02 * back) * Math.sin(this.time * 1.7 - s * .75) - this.dead * .25 * back; if (this.under) this.sink[i] = Math.min(this.sink[i], Math.max(0, ride - y[i])); y[i] = Math.max(y[i], ride - (this.under ? this.sink[i] : 0)); }
    }
    // The lower jaw slides in under it, and what lies on the jaw arches down from it on either side.
    if (jaws) { const q = this.sill; for (let i = 0; i <= N; i++) { if (q[i] < -90) continue; for (const e of [-1, 1]) for (let j = i; j >= 0 && j <= N; j += e) { const d = Math.abs(S[j] - S[i]), h = Math.min(q[i] - d * d * .34 / r[i], c[j * 3 + 1] + (dt ? dt * 15 : 9)); if (d > 1.8) break; if (h > this.bed[j]) this.bed[j] = h; if (h > y[j]) y[j] = h; } } }
    // Each part of the body goes under where the part ahead of it did, and what is left behind settles toward the floor, so the head can pass over it.
    if (this.sunk > 0 || this.under) { const k = this.sink ||= new Float32Array(4096), from = this.sinkS ||= new Float32Array(4096), old = this.sinkWas ||= new Float32Array(4096), gone = Math.max(0, this.odometer - (this.sunkAt ?? this.odometer)); old.set(k); let most = 0; for (let i = 0, j = 0; i <= N; i++) { const at = S[i] - gone; while (j < N - 1 && from[j + 1] < at) j++; const v = at <= 0 ? this.sunk : lerp(old[j], old[j + 1], clamp((at - from[j]) / (from[j + 1] - from[j] || 1))); const to = this.sunk + 3 * smooth(1.5, 9, S[i]) * smooth(.2, 1, this.sunk); k[i] = v + (to - v) * (1 - Math.exp(-dt * 5 / (1 + S[i] * .5))); most = Math.max(most, k[i]); } k[0] = this.sunk; from.set(S); this.under = most > .004; if (!this.under) k.fill(0); } this.sunkAt = this.odometer;
    // Settle over roots and over its own coils: later parts of the path lie on top of earlier ones.
    const base = this.base ||= new Float32Array(N + 1); base.set(y); const crest = this.overlap ? this.crest(this.peaks ||= []) : -99, steep = this.steep = (t.backs || []).reduce((q, o) => Math.max(q, lerp(o.hug || 1, .62, smooth(-4, 0, o.gap ?? 0))), .62); if (crest > -90) this.bed[0] = Math.max(this.bed[0], this.floating && dt && this.layN ? Math.min(crest, this.lay[0] + dt * 6) : crest); if (!this.floating && t.backs?.length) for (let i = 0; i <= N; i++) y[i] = Math.max(y[i], this.bed[i]);
    if (this.floating && this.overlap) this.layers(dt); else {
    if (this.overlap) for (let i = N; i >= 0; i--) {
      const x = c[i * 3], z = c[i * 3 + 2]; let top = y[i];
      for (let j = i + 4; j <= N; j += 2) { if (S[j] - S[i] < r[i] * 5 + 1 || free[i] || free[j]) continue; const dx = c[j * 3] - x, dz = c[j * 3 + 2] - z, need = r[i] + r[j] + (S[i] < 1.5 ? this.speed * .05 : 0), d2 = dx * dx + dz * dz; if (d2 < need * need) { const h = y[j] + Math.sqrt(1 - d2 / (need * need)) * (r[i] * .70 + r[j] * 1.02); if (h > top) top = h; } } // belly on back, pressed a little into each other
      y[i] = top; if (i < N) y[i] = Math.max(y[i], y[i + 1] - (S[i + 1] - S[i]) * steep);
    }
    if (this.overlap) { y[0] = this.climb(y[0]); if (crest > -90) this.brow.push(...this.peaks); }
    for (let i = 1; i <= N; i++) y[i] = Math.max(y[i], y[i - 1] - (S[i] - S[i - 1]) * steep);
    }
    // A loop drawn in quickly climbs over what it meets at once.
    // Lift belongs to a place on the ground, so carry last frame's lift back along the body and ease from there. Nothing pops.
    const wet = this.floating && this.overlap, lifts = this.lifts ||= new Float32Array(N + 1), was = this.was ||= new Float32Array(N + 1), wasS = this.wasS ||= new Float32Array(N + 1), gone = this.odometer - (this.seen ?? this.odometer), k = dt && !wet ? 1 - Math.exp(-(this.dart ? 34 : sl > .05 || this.under ? 22 : 12 + this.speed * 2) * dt) : 1; this.seen = this.odometer;
    for (let i = 0, j = 0; i <= N; i++) { const at = S[i] - gone; while (j < N - 1 && wasS[j + 1] < at) j++; const f = at <= 0 || !wasS[N] ? 0 : clamp((at - wasS[j]) / (wasS[j + 1] - wasS[j] || 1)), p0 = at <= 0 ? was[0] : lerp(was[j], was[j + 1], f); const to = y[i] - base[i]; lifts[i] = p0 + (to - p0) * k; if (this.overlap && !wet && (sl > .05 || this.dart)) lifts[i] = Math.max(lifts[i], Math.min(to - .03, p0 + dt * 14)); y[i] = base[i] + lifts[i]; } const rest = this.rests ||= new Float32Array(N + 1); rest.set(y);
    was.set(lifts); wasS.set(S);
    // It bridges hollows and rounds over ridges: no vertical bend tighter than its muscles allow.
    { const tmp = this.tmp; tmp.set(y); for (let i = 0; i <= N; i++) { const k = .42 / r[i]; for (const e of [-1, 1]) for (let j = i + e; j >= 0 && j <= N; j += e) { const d = Math.abs(S[j] - S[i]); if (d > 1.3) break; const h = tmp[j] - d * d * k; if (h > y[i]) y[i] = h; } } }
    this.raw.set(y); const tmp = this.tmp, soft = Math.round(clamp((.2 / (L / N)) ** 2 * 2, 5, 24));
    for (let pass = 0; pass < soft; pass++) { tmp.set(y); for (let i = 1; i < N; i++) y[i] = tmp[i - 1] * .25 + tmp[i] * .5 + tmp[i + 1] * .25; }
    for (let i = 0; i <= N; i++) y[i] = Math.max(y[i], this.raw[i] - .035);
    if (wet) for (let q = 0; q < 3; q++) { this.apart(); this.bound(); tmp.set(y); for (let i = 1; i < N; i++) y[i] = Math.max(this.bed[i], tmp[i - 1] * .25 + tmp[i] * .5 + tmp[i + 1] * .25); }
    if (wet) { if (dt) this.calm(dt); rest.set(y); } (this.lay ||= new Float32Array(4096)).set(y);
    for (let i = 0; i <= N; i++) { if (S[i] < 3.6) y[i] += this.lift * (1 - S[i] / 3.6) ** 2; }
    { const nk = ring(least), Sn = S[nk], y0 = y[0], yn = y[nk], slope = (y[nk + 2] - y[nk - 2]) / (S[nk + 2] - S[nk - 2]) * Sn, start = -Math.tan(this.pitch) * Sn; for (let i = 1; i < nk; i++) { const v = Math.max(hermite(y0, start, yn, slope, S[i] / Sn), rest[i] - r[i] * .12); y[i] = wet ? Math.min(v, rest[i] + this.lift * (1 - S[i] / 3.6) ** 2 + r[i] * .12 + Math.max(0, .5 - S[i]) * .3) : v; } }
    if (hold && hold.k > 0) { let k = 1; while (k < N - 1 && S[k] < hold.s) k++; const own = y[k]; for (let i = 1; i <= N; i++) { const u = S[i] - hold.s, q = Math.abs(u), w = hold.k * (1 - smooth(hold.half, hold.half + 2.4, q)) * smooth(0, 1, S[i]); if (w > 0) y[i] = Math.max(this.bed[i], lerp(y[i], q < hold.half ? hold.y - u * hold.lean : hold.y - Math.sign(u) * Math.min(q, hold.half + .5) * hold.lean + (y[i] - own) * smooth(hold.half, hold.half + 1.6, q), w)); } } // gripped, that part stays where the jaws are
    if (jaws || hold || this.wary3) { this.spare(dt, !!(jaws || hold)); if (wet) this.relay(dt); }
    if (this.climbing) for (let i = 0; i <= N; i++) { const o = i * 8, w = tree[o + 6]; if (!(w > 0)) continue; c[i * 3] = lerp(c[i * 3], tree[o], w); c[i * 3 + 2] = lerp(c[i * 3 + 2], tree[o + 2], w); y[i] = lerp(y[i], tree[o + 1], w); }
    for (let i = 0; i <= N; i++) c[i * 3 + 1] = y[i];
    (this.layS ||= new Float32Array(4096)).set(S); this.laid = this.odometer; this.layN = N;
  }

  // Nothing jumps: the head and every loop rise and sink at a speed muscle could manage.
  calm(dt) { if (!this.known) return; const y = this.y, had = this.had, step = dt * (1.6 + this.speed * .6 + (this.dart ? 9 : 0)); for (let i = 0; i <= this.rings; i++) { const s = step * (1 + .6 * smooth(0, 3, this.s[i])); y[i] = Math.max(this.bed[i], clamp(y[i], had[i] - s, had[i] + s)); } }
  apart(heap) {
    const y = this.y, bed = this.bed, deep = this.deep, p = this.meets; for (let k = 0; k < this.met; k += 3) { const a = p[k], b = p[k + 1], v = p[k + 2] - (y[a] - y[b]); if (v <= 0) continue; const give = heap ? 0 : Math.min(Math.max(0, y[b] - bed[b]) * deep[b], v * (.5 + .4 * smooth(-.9, -.3, y[a] - WATER))); y[b] -= give; y[a] += v - give; }
  }
  // Where two parts of it cross, and how far apart they have to be. The later part lies on top, unless it has plainly gone beneath already.
  cross(had) {
    const N = this.rings, c = this.c, r = this.r, S = this.s, free = this.free, pairs = this.meets ||= []; let n = 0;
    for (let i = 0; i <= N; i += 2) for (let j = i + 4; j <= N; j += 2) {
      if (S[j] - S[i] < r[i] * 5 + 1 || free[i] || free[j]) continue; const need = r[i] + r[j] + .04, dx = c[j * 3] - c[i * 3]; if (dx > need || dx < -need) continue; const dz = c[j * 3 + 2] - c[i * 3 + 2], d2 = dx * dx + dz * dz; if (d2 >= need * need) continue;
      const k = Math.sqrt(1 - d2 / (need * need)), under = had && i > 0 && had[i] < had[j] - (r[i] + r[j]) * .6, a = under ? j : i, b = under ? i : j; pairs[n++] = a; pairs[n++] = b; pairs[n++] = k * (r[a] * .74 + r[b] * 1.02);
    } return n;
  }
  // Pushed aside by something else, its loops lie clear of each other again.
  relay(dt) {
    const N = this.rings, y = this.y, S = this.s, k = this.steepest * 1.25; this.met = this.cross(this.known ? this.had : y); if (!this.met) return; const was = this.lain ||= new Float32Array(4096); was.set(y);
    for (let q = 0; q < 6; q++) { this.apart(true); for (let i = 1; i <= N; i++) y[i] = Math.max(y[i], y[i - 1] - (S[i] - S[i - 1]) * k); for (let i = N - 1; i >= 0; i--) y[i] = Math.max(y[i], y[i + 1] - (S[i + 1] - S[i]) * k); }
    if (this.known) for (let i = 0; i <= N; i++) y[i] = Math.min(y[i], Math.max(was[i], this.had[i] + dt * 6)); // no faster than it could heave itself up
  }
  // In water nothing has to be climbed over: what the head passes over gives way toward the bed, and only where there is no room below does the head rise.
  layers(dt) {
    const N = this.rings, c = this.c, y = this.y, r = this.r, S = this.s, bed = this.bed, deep = this.deep, had = this.had ||= new Float32Array(4096), pairs = this.meets ||= [], hl = this.headLength, brow = this.brow ||= []; let n = 0; brow.length = 0;
    const M = this.layN || 0, known = M > 1 && Math.abs(M - N) < 40, gone = this.odometer - (this.laid ?? this.odometer); for (let i = 0, j = 0; i <= N; i++) { const at = S[i] - gone; if (!known || at <= 0) { had[i] = known ? this.lay[0] : y[i]; continue; } while (j < M - 1 && this.layS[j + 1] < at) j++; had[i] = lerp(this.lay[j], this.lay[j + 1], clamp((at - this.layS[j]) / (this.layS[j + 1] - this.layS[j] || 1))); }
    // Each part drifts from where it was toward where it would ride; only then are the crossings settled.
    if (known && dt) { const k = 1 - Math.exp(-7 * dt); for (let i = 0; i <= N; i++) { const w = lerp(1, k, deep[i] * smooth(.3, 2, S[i])); y[i] = Math.max(bed[i], lerp(had[i], y[i], w)); } }
    n = this.cross(known ? had : null); const meet = (i, j, gap) => { pairs[n++] = i; pairs[n++] = j; pairs[n++] = gap; };
    // The head and the way just ahead of it.
    { let first = 0; while (first < N && S[first] < this.girth * 5 + 1) first++; const hx = Math.cos(this.headYaw), hz = Math.sin(this.headYaw), reach = hl * 1.05 + Math.max(this.speed * .32, this.ahead || 0);
      for (let a = 0; a <= reach; a += .12) { const q = a / hl, w = hl * (q < .6 ? .3 : q < 1 ? lerp(.3, .14, (q - .6) / .4) : .24), x = c[0] + hx * a, z = c[2] + hz * a; for (let j = first; j <= N; j += 2) { if (this.free[j]) continue; const need = w + r[j] + .03, dx = c[j * 3] - x, dz = c[j * 3 + 2] - z, d2 = dx * dx + dz * dz; if (d2 >= need * need) continue; const high = Math.sqrt(1 - d2 / (need * need)) * (w * .6 + r[j] + .03); const tilt = Math.tan(clamp(this.pitch, -.6, .6)) * Math.min(a, hl); meet(0, j, high - Math.max(0, a - hl) * .5 - tilt); if (a <= hl) brow.push(a, j, high); } } }
    this.met = n; this.known = known; let high = WATER + (this.crossed || this.length > 24 ? 1.3 : .8); if (this.crossed) for (let i = 0; i <= N; i++) if (this.over[i] > -90) high = Math.max(high, Math.min(WATER + 1.7, this.over[i] + 1.8)); // two loops deep on a floating back
    for (let q = 0; q < 14; q++) { const heap = q > 7; // where there is no room left below, they pile upward
      this.apart(heap); this.bound(); for (let i = 0; i <= N; i++) { y[i] = Math.max(bed[i], deep[i] > .5 ? Math.min(y[i], high) : y[i]); }
      if (heap || q % 2) { for (let i = 1; i <= N; i++) y[i] = Math.max(y[i], y[i - 1] - (S[i] - S[i - 1]) * this.steepest); for (let i = N - 1; i >= 0; i--) y[i] = Math.max(y[i], y[i + 1] - (S[i + 1] - S[i]) * this.steepest); }
      else { for (let i = 1; i <= N; i++) y[i] = Math.max(bed[i], Math.min(y[i], y[i - 1] + (S[i] - S[i - 1]) * this.steepest)); for (let i = N - 1; i >= 0; i--) y[i] = Math.max(bed[i], Math.min(y[i], y[i + 1] + (S[i + 1] - S[i]) * this.steepest)); }
    }
    let m = 0; for (let k = 0; k < brow.length; k += 3) { brow[m++] = brow[k]; brow[m++] = y[brow[k + 1]] + brow[k + 2]; } brow.length = m; brow.push(...this.peaks);
  }

  // The same for a crocodile lying across the way: how high the head must be by now to come down on its back.
  crest(out) {
    const T = this.terrain, hl = this.headLength, hx = Math.cos(this.headYaw), hz = Math.sin(this.headYaw), reach = hl * 1.05 + 1.1 + this.speed * .3, px = this.pos.x, pz = this.pos.z; out.length = 0; let top = -99;
    const h = T.hulk, all = T.backs?.length ? T.backs : h ? [h] : null; if (!all || this.high) return top;
    for (const o of all.includes(h) || !h ? all : [...all, h]) {
      if (Math.hypot(o.x - px, o.z - pz) > 7 * o.size + reach || (!o.grounded && this.y[0] < o.axis(px, pz))) continue;
      for (let a = 0; a <= reach; a += .12) { const q = a / hl, w = hl * (q < .6 ? .3 : q < 1 ? lerp(.3, .14, (q - .6) / .4) : .2), x = px + hx * a, z = pz + hz * a; if (!o.grounded && this.y[0] < o.axis(x, z)) continue; const y = Math.max(o.crown(x, z), o.crown(x - hz * w * .7, z + hx * w * .7), o.crown(x + hz * w * .7, z - hx * w * .7)); if (y < -90) continue; const v = y + w * .6 + .03; if (a <= hl) out.push(a, v); top = Math.max(top, v - a * .75); }
    }
    return top;
  }
  // Its own body lies ahead: the head comes up in good time and passes over. Returns how high the neck must be; `brow` holds what the head itself has to clear.
  climb(y0) {
    const c = this.c, y = this.y, r = this.r, S = this.s, N = this.rings, hl = this.headLength, hx = Math.cos(this.headYaw), hz = Math.sin(this.headYaw), reach = hl * 1.05 + Math.max(this.speed * .32, this.ahead || 0), brow = this.brow ||= []; brow.length = 0;
    let first = 0; while (first < N && S[first] < this.girth * 5 + 1) first++;
    const bend = this.ahead ? 0 : clamp(this.spin / Math.max(this.speed, 1.5), -.7, .7); let x = c[0], z = c[2], yaw = this.headYaw; // past the snout it looks along the curve it is turning, not straight on
    for (let a = 0; a <= reach; a += .12) {
      if (a <= hl) { x = c[0] + hx * a; z = c[2] + hz * a; } else { yaw += bend * .12; x += Math.cos(yaw) * .12; z += Math.sin(yaw) * .12; }
      const q = a / hl, w = hl * (q < .6 ? .3 : q < 1 ? lerp(.3, .14, (q - .6) / .4) : .22 + Math.min(.16, (q - 1) * .12)); let h = -9;
      for (let j = first; j <= N; j += 2) { if (this.free[j]) continue; const dx = c[j * 3] - x, dz = c[j * 3 + 2] - z, need = w + r[j] + .03, d2 = dx * dx + dz * dz; if (d2 < need * need) h = Math.max(h, Math.max(y[j], c[j * 3 + 1] || 0) + Math.sqrt(1 - d2 / (need * need)) * (w * .6 + r[j] + .03)); }
      if (h < -8) continue; if (a <= hl) brow.push(a, h); y0 = Math.max(y0, h - a * (this.ahead ? .1 : .5));
    }
    return y0;
  }
  // The smallest change of course that keeps the way ahead clear of its own body.
  around(want, reach) {
    let best = -1, pick = want; const from = this.girth * 7 + 2.2;
    for (let k = 0; k <= 9; k++) for (const e of k ? [this.swerve || 1, -(this.swerve || 1)] : [1]) { const a = want + e * k * .22; let x = this.pos.x, z = this.pos.z, h = this.travel, d = 0; for (; d < reach; d += .6) { h += clamp(wrap(a - h), -.3, .3); x += Math.cos(h) * .6; z += Math.sin(h) * .6; if (this.touches(x, z, this.girth + .3, from)) break; } if (d - k * .05 > best) { best = d - k * .05; pick = a; if (k) this.turned = e; } if (d >= reach) { this.swerve = k ? e : 0; return a; } }
    this.swerve = this.turned; return pick;
  }

  // A sideways shift is only taken as far as there is room for it, and never past the inside of a bend.
  fit(i, w, o) {
    const c = this.c, N = this.rings, m = clamp(i, w, N - w), a = (m - w) * 3, k = m * 3, b = (m + w) * 3, ax = c[k] - c[a], az = c[k + 2] - c[a + 2], bx = c[b] - c[k], bz = c[b + 2] - c[k + 2], len = (Math.hypot(ax, az) + Math.hypot(bx, bz)) / 2 || 1, bend = Math.abs(Math.atan2(ax * bz - az * bx, ax * bx + az * bz)) / len;
    const most = Math.min(Math.max(0, this.terrain.still(c[i * 3], c[i * 3 + 2]) - this.r[i] * 1.05 - .04), .45 / Math.max(.05, bend)); return most * Math.tanh(o / Math.max(most, 1e-3));
  }
  // Muscle and bone resist: any bend approaching the body's own thickness is opened out.
  ease(passes) {
    const N = this.rings, c = this.c, r = this.r, m = Math.max(2, Math.round(.3 * N / this.length)), t = this.eased ||= new Float32Array(4096 * 3);
    for (let q = 0; q < passes; q++) {
      for (let i = 1; i < N; i++) { const k = Math.min(m, i, N - i), a = (i - k) * 3, b = i * 3, d = (i + k) * 3, ax = c[b] - c[a], az = c[b + 2] - c[a + 2], bx = c[d] - c[b], bz = c[d + 2] - c[b + 2], la = Math.hypot(ax, az), lb = Math.hypot(bx, bz), turn = Math.abs(Math.atan2(ax * bz - az * bx, ax * bx + az * bz)) / ((la + lb) / 2 || 1) * r[i], w = .55 * smooth(.62, 1.1, turn); t[i * 2] = c[b] + ((c[a] + c[d]) / 2 - c[b]) * w; t[i * 2 + 1] = c[b + 2] + ((c[a + 2] + c[d + 2]) / 2 - c[b + 2]) * w; }
      for (let i = 1; i < N; i++) { c[i * 3] = t[i * 2]; c[i * 3 + 2] = t[i * 2 + 1]; }
    }
  }
  // Wherever swimming, coiling or a meal would press the body into something solid, it lies against it instead.
  part() { const N = this.rings, c = this.c, r = this.r, t = this.terrain, g = {}; for (let i = 1; i <= N; i++) { const k = i * 3, d = r[i] * 1.03 + .03 - t.still(c[k], c[k + 2]); if (d > 0) { t.away(c[k], c[k + 2], g, true); c[k] += g.x * d; c[k + 2] += g.z * d; } } }

  // Held in a mouth it lies straight across it, and bends into its own line on either side.
  grasp() {
    const h = this.held, N = this.rings, c = this.c, S = this.s; let k = 1; while (k < N - 1 && S[k] < h.s) k++; const own = this.free3 ||= { x: 0, z: 0 }; own.x = c[k * 3]; own.z = c[k * 3 + 2]; if (!(h.k > 0)) return;
    // Outward from the teeth each part turns from the line of the mouth into the way it was lying, and the shift that leaves is shared out along the rest. Nothing is stretched or folded.
    const o = this.gripped ||= new Float32Array(8192), turn = 2.2;
    for (const e of [-1, 1]) {
      const line = Math.atan2(-h.az * e, -h.ax * e); let x = h.x - h.ax * (S[k] - h.s), z = h.z - h.az * (S[k] - h.s), off = 0, px = c[k * 3], pz = c[k * 3 + 2], ex = x - px, ez = z - pz; if (e > 0) { o[k * 2] = ex; o[k * 2 + 1] = ez; }
      for (let i = k + e; i >= 0 && i <= N; i += e) {
        const u = Math.abs(S[i] - h.s), qx = c[i * 3], qz = c[i * 3 + 2], l = Math.hypot(qx - px, qz - pz); off += wrap(Math.atan2(qz - pz, qx - px) - line - off);
        if (u < h.half + turn) { const a = line + off * smooth(h.half, h.half + turn, u); x += Math.cos(a) * l; z += Math.sin(a) * l; ex = x - qx; ez = z - qz; } px = qx; pz = qz;
        const w = e < 0 ? smooth(0, Math.min(3, h.s - h.half), S[i]) : smooth(h.half + turn + 4, h.half + turn * .6, u); o[i * 2] = ex * w; o[i * 2 + 1] = ez * w;
      }
    }
    for (let i = 0; i <= N; i++) { c[i * 3] += o[i * 2] * h.k; c[i * 3 + 2] += o[i * 2 + 1] * h.k; }
    if (!(h.fight > .01)) return; // held fast, the rest of it throws itself about: loops run out from the jaws to the tail
    const q = this.thrown ||= new Float32Array(8192); for (let i = 0; i <= N; i++) { const u = S[i] - h.s, d = Math.abs(u), a = Math.max(0, i - 1) * 3, b = Math.min(N, i + 1) * 3, dx = c[a] - c[b], dz = c[a + 2] - c[b + 2], l = Math.hypot(dx, dz) || 1, w = h.fight * smooth(h.half + .5, h.half + 3.2, d) * smooth(.2, 2, S[i]) * (u < 0 ? .5 : 1), v = w > .001 ? this.fit(i, 9, .42 * w * Math.sin(d * 1.05 - this.time * 10.5)) : 0; q[i * 2] = -dz / l * v; q[i * 2 + 1] = dx / l * v; }
    for (let i = 0; i <= N; i++) { c[i * 3] += q[i * 2]; c[i * 3 + 2] += q[i * 2 + 1]; }
  }
  // Another large animal against its side. The whole reach of body beside it moves over together; where the two lie across each other, one passes over the other instead.
  press(dt) {
    const N = this.rings, c = this.c, at = this.beforehand ||= new Float32Array(8192), was = this.given ||= new Float32Array(8192), most = dt ? dt * 9 : 99, before = this.giving; for (let i = 0; i <= N; i++) { at[i * 2] = c[i * 3]; at[i * 2 + 1] = c[i * 3 + 2]; } this.shove(); if (!this.aside_ && !before) return; let left = 0; // it gives way over a few frames, and comes back the same way
    for (let i = 0; i <= N; i++) { const k = i * 2, dx = c[i * 3] - at[k] - was[k], dz = c[i * 3 + 2] - at[k + 1] - was[k + 1], l = Math.hypot(dx, dz), f = l > most ? most / l : 1; was[k] += dx * f; was[k + 1] += dz * f; left = Math.max(left, Math.abs(was[k]) + Math.abs(was[k + 1])); c[i * 3] = at[k] + was[k]; c[i * 3 + 2] = at[k + 1] + was[k + 1]; }
    this.giving = left > .004; if (!this.giving) was.fill(0);
  }
  shove() {
    const h = this.terrain.hulk, N = this.rings, c = this.c, S = this.s, r = this.r; this.crossed = this.aside_ = false;
    if (!h) return; h.press.x = h.press.y = h.press.z = 0; const P = h.p, W = h.w, H = h.h, M = h.grounded ? 1 : P.length - 1, wide = 6.5 * h.size, lo = this.over ||= new Float32Array(4096), hi = this.below ||= new Float32Array(4096), q = this.shift ||= new Float32Array(8192), t = this.shoved ||= new Float32Array(8192), at = this.hit ||= new Float32Array(4096 * 6), y = this.y; let any = false;
    for (let i = 0; i <= N; i++) {
      const x = c[i * 3], z = c[i * 3 + 2], o = i * 6; at[o] = 0; if (Math.abs(x - h.x) > wide || Math.abs(z - h.z) > wide) continue; let best = 1; const mouth = h.grip && Math.abs(S[i] - h.grip.s) < h.grip.room;
      for (let j = mouth ? 1 : 0; j < M; j++) { const a = P[j], b = P[j + 1], ex = b.x - a.x, ez = b.z - a.z, f = clamp(((x - a.x) * ex + (z - a.z) * ez) / (ex * ex + ez * ez + 1e-6)), dx = x - a.x - ex * f, dz = z - a.z - ez * f, d = Math.hypot(dx, dz), w = lerp(W[j], W[j + 1], f) + r[i] + .03, k = d / w; if (k >= best) continue; best = k; at[o] = w; at[o + 1] = d; at[o + 2] = dx; at[o + 3] = dz; at[o + 4] = lerp(a.y, b.y, f); at[o + 5] = (lerp(H[j], H[j + 1], f) + r[i] * .92) * Math.sign(ex * dz - ez * dx || 1); any = true; }
    }
    if (!any) return; lo.fill(-99, 0, N + 1); hi.fill(99, 0, N + 1); t.fill(0, 0, (N + 1) * 2); let moved = 0, mx = 0, mz = 0, my = 0;
    for (let i = 0; i <= N; i++) {
      if (!at[i * 6]) continue; let e = i, flips = 0, above = 0, inside = 0; while (e < N && at[(e + 1) * 6]) e++;
      for (let k = i; k <= e; k++) { const o = k * 6, high = Math.abs(at[o + 5]), v = (y[k] - at[o + 4]) / high; if (k > i && at[o + 5] * at[o - 1] < 0 && at[o + 1] < at[o] * .7) flips++; above += v; inside = Math.max(inside, 1 - Math.hypot(at[o + 1] / at[o], v)); }
      if (this.floating && (flips || inside <= .02 || above / (e - i + 1) > .3)) { // across: over or under, whichever it already is, as long as there is room
        let up = above >= 0; if (!up) for (let k = i; k <= e; k++) { const o = k * 6; if (at[o + 4] - Math.abs(at[o + 5]) * Math.sqrt(1 - Math.min(1, (at[o + 1] / at[o]) ** 2)) < this.terrain.groundHeight(c[k * 3], c[k * 3 + 2]) + r[k] * .6) { up = above > -.25 * (e - i + 1); break; } }
        for (let k = i; k <= e; k++) { const o = k * 6, v = Math.abs(at[o + 5]) * Math.sqrt(Math.max(0, 1 - (at[o + 1] / at[o]) ** 2)); if (up) lo[k] = at[o + 4] + v; else hi[k] = at[o + 4] - v; my += Math.max(0, up ? lo[k] - y[k] : y[k] - hi[k]) * (up ? -1 : 1); } this.crossed = true;
      } else { let ax = 0, az = 0; for (let k = i; k <= e; k++) { const o = k * 6, l = at[o + 1] || 1e-3, w = 1 - l / at[o]; ax += at[o + 2] / l * w; az += at[o + 3] / l * w; } { const l = Math.hypot(ax, az) || 1; ax /= l; az /= l; } // all of it to the same side
        for (let k = i; k <= e; k++) { const o = k * 6, v = Math.min(1, Math.abs((y[k] - at[o + 4]) / at[o + 5])), w = at[o] * Math.sqrt(1 - v * v), dx = at[o + 2], dz = at[o + 3], n = dx * ax + dz * az, d = Math.sqrt(Math.max(0, w * w - Math.max(0, dx * dx + dz * dz - n * n))) - n; if (at[o + 1] >= w || d <= 0) continue; t[k * 2] = ax * d; t[k * 2 + 1] = az * d; mx -= t[k * 2]; mz -= t[k * 2 + 1]; moved++; } }
      i = e;
    }
    const near = Math.max(1, N / this.length); h.press.y = clamp(my / near, -.5, .5); if (!moved) return; this.aside_ = true; h.press.x = mx / Math.max(moved, near); h.press.z = mz / Math.max(moved, near);
    // The push is shared out along the body, so it bows away and never folds.
    const m = Math.max(1, Math.round(.3 * N / this.length)), u = this.shoving ||= new Float32Array(8192); q.set(t.subarray(0, (N + 1) * 2));
    for (let n = 0; n < 44; n++) { for (let i = 0; i <= N; i++) { const a = Math.max(0, i - m) * 2, b = Math.min(N, i + m) * 2, k = i * 2; let vx = q[k] * .4 + (q[a] + q[b]) * .3, vz = q[k + 1] * .4 + (q[a + 1] + q[b + 1]) * .3; const l = Math.hypot(t[k], t[k + 1]); if (l > 0) { const nx = t[k] / l, nz = t[k + 1] / l, miss = l - vx * nx - vz * nz; if (miss > 0) { vx += nx * miss; vz += nz * miss; } } u[k] = vx; u[k + 1] = vz; } q.set(u.subarray(0, (N + 1) * 2)); }
    for (let i = 0; i <= N; i++) { const w = smooth(0, 1.4, S[i]); c[i * 3] += q[i * 2] * w; c[i * 3 + 2] += q[i * 2 + 1] * w; }
  }
  // While a crocodile has hold of it, whatever is not between the jaws keeps clear of the open mouth, the head and the neck. The push goes the shortest way out and is shared along the body.
  spare(dt, on) {
    const N = this.rings, c = this.c, y = this.y, was = this.dodge ||= new Float32Array(4096 * 3), at = this.dodged ||= new Float32Array(4096 * 3), most = Math.max(.02, dt * 7); let left = 0;
    for (let i = 0; i <= N; i++) { at[i * 3] = c[i * 3]; at[i * 3 + 1] = y[i]; at[i * 3 + 2] = c[i * 3 + 2]; } if (on) this.avoid();
    for (let i = 0; i <= N; i++) { // it moves aside quickly, but it never jumps there
      const k = i * 3, dx = c[k] - at[k] - was[k], dy = y[i] - at[k + 1] - was[k + 1], dz = c[k + 2] - at[k + 2] - was[k + 2], l = Math.hypot(dx, dy, dz), f = l > most ? most / l : 1; was[k] += dx * f; was[k + 1] += dy * f; was[k + 2] += dz * f; left = Math.max(left, Math.abs(was[k]) + Math.abs(was[k + 1]) + Math.abs(was[k + 2])); c[k] = at[k] + was[k]; c[k + 2] = at[k + 2] + was[k + 2]; y[i] = Math.max(this.bed[i], at[k + 1] + was[k + 1]);
    }
    this.wary3 = on || left > .004; if (!this.wary3) was.fill(0);
  }
  avoid() {
    const h = this.terrain.hulk; if (!h?.solid) return; const N = this.rings, c = this.c, y = this.y, r = this.r, S = this.s, L = h.solid(), t = this.spared ||= new Float32Array(4096 * 3), u = this.sparing ||= new Float32Array(4096 * 3), m = Math.max(1, Math.round(.25 * N / this.length)), g = h.grip, held = this.held;
    for (let q = 0; q < 3; q++) {
      let any = false; for (let i = 0; i <= N; i++) {
        const k = i * 3, x = c[k], z = c[k + 2], within = g && Math.abs(S[i] - g.s) < g.room, skull = .20 * smooth(this.headLength * 1.4, this.headLength * .8, S[i]); t[k] = t[k + 1] = t[k + 2] = 0; if (Math.abs(x - h.p[1].x) + Math.abs(z - h.p[1].z) > 8 * h.size || (held && held.k > .5 && Math.abs(S[i] - held.s) < held.half + .3)) continue; let best = 1;
        if (within && h.mouth(x, z, this.gums)) { const v = this.gums.roof - r[i] * .92 - y[i]; if (v < 0) { t[k + 1] = v; any = true; } } // under the palate
        for (const o of L) {
          if (within && o.jaw) continue; const ex = o.bx - o.ax, ez = o.bz - o.az, f0 = ((x - o.ax) * ex + (z - o.az) * ez) / (ex * ex + ez * ez + 1e-6), f = clamp(f0); if (within && f0 < 0) continue; const dx = x - o.ax - ex * f, dz = z - o.az - ez * f, w = lerp(o.wa, o.wb, f) + r[i] * .98 + skull, a = lerp(o.ha, o.hb, f) + r[i] * .94 + skull * (1 + 2 * this.mouth), dy = y[i] - lerp(o.ay, o.by, f), d = Math.hypot(dx, dz) / w, v = dy / a, n = Math.hypot(d, v); if (n >= best) continue; best = n; any = true;
          const low = lerp(o.ay, o.by, f) - a * Math.sqrt(Math.max(0, 1 - d * d)) < this.bed[i], up = v > -.15 || low, l = Math.hypot(dx, dz) || 1e-3, tall = (up ? 1 : -1) * a * Math.sqrt(Math.max(0, 1 - d * d)) - dy, side = w * Math.sqrt(Math.max(0, 1 - Math.min(1, v * v))) - l, flat = S[i] > 1.3 && side < Math.abs(tall) * .8 ? 1 : 0; // the head only ever goes over or under
          t[k] = dx / l * side * flat; t[k + 2] = dz / l * side * flat; t[k + 1] = tall * (1 - flat);
        }
      }
      if (!any) return; u.set(t.subarray(0, (N + 1) * 3));
      for (let n = 0; n < 14; n++) { for (let i = 0; i <= N; i++) { const a = Math.max(0, i - m) * 3, b = Math.min(N, i + m) * 3, k = i * 3; for (let e = 0; e < 3; e++) { let v = u[k + e] * .4 + (u[a + e] + u[b + e]) * .3; const w = t[k + e]; if (w > 0) v = Math.max(v, w); else if (w < 0) v = Math.min(v, w); u[k + e] = v; } } }
      for (let i = 0; i <= N; i++) { const k = i * 3, w = smooth(0, 1.4, S[i]) * (held && held.k > .5 ? smooth(held.half, held.half + .8, Math.abs(S[i] - held.s)) : 1), e = held && held.k > .5 ? smooth(held.half, held.half + .8, Math.abs(S[i] - held.s)) : 1; c[k] += u[k] * w; c[k + 2] += u[k + 2] * w; y[i] = Math.max(this.bed[i], y[i] + u[k + 1] * e); }
    }
  }
  bound() { if (!this.crossed) return; const y = this.y, bed = this.bed; for (let i = 0; i <= this.rings; i++) { if (this.over[i] > -90) y[i] = Math.max(y[i], this.over[i]); else if (this.below[i] < 90) y[i] = Math.max(bed[i], Math.min(y[i], this.below[i])); } }

  // For every ring, the rings of other coils lying close against it.
  touching() {
    const N = this.rings, c = this.c, S = this.s, r = this.r, pairs = this.pairs ||= [], range = this.beside ||= new Uint32Array(8192); let n = 0;
    for (let i = 0; i <= N; i++) { range[i * 2] = n; const x = c[i * 3], y = c[i * 3 + 1], z = c[i * 3 + 2], far = r[i] * 5 + 1, need = (r[i] + this.girth * 1.1) * 1.3; for (let j = 0; j <= N; j += 2) { const dx = c[j * 3] - x; if (dx > need || dx < -need) continue; const dz = c[j * 3 + 2] - z; if (dz > need || dz < -need) continue; if (Math.abs(S[j] - S[i]) < far) continue; const dy = c[j * 3 + 1] - y; if (dx * dx + dy * dy + dz * dz < need * need) pairs[n++] = j; } range[i * 2 + 1] = n; }
  }

  // The nape: turns are shared out along the neck, first in the spine, then in the way each ring of skin faces, so skin never folds over itself.
  supple(n, F) {
    const N = this.rings, c = this.c, S = this.s, r = this.r, t = this.eased, way = this.way ||= new Float32Array(4096 * 3), sum = this.sum ||= new Float64Array(4096 * 3), gap = S[1] || .03, m = Math.max(1, Math.min(n - 1, Math.round(.42 / gap)));
    let neck = 1; while (neck < n && S[neck] < 5) neck++;
    for (let q = 0, busy = true; q < 14 && busy; q++) { const k0 = Math.max(1, m >> (q % 3)); busy = q % 3 < 2 && q > 2 ? busy : false; for (let i = 1; i < neck; i++) { const k = Math.min(k0, N - i), b = i * 3, D = (i + k) * 3; let dot = 0, la = 0, lb = 0; const A = i - k; // ahead of the first ring the spine runs on through the head
        for (let a = 0; a < 3; a++) { const pa = A >= 0 ? c[A * 3 + a] : c[a] - F[a] * A * gap, u = c[b + a] - pa, v = c[D + a] - c[b + a]; t[b + a] = (pa + c[D + a]) / 2; dot += u * v; la += u * u; lb += v * v; }
        la = Math.sqrt(la); lb = Math.sqrt(lb); const cos = clamp(dot / (la * lb || 1), -1, 1), low = .4 + .22 * smooth(2, 4, S[i]), rate = 2 * (1 - cos) * (4 * r[i] * r[i]) / ((la + lb) ** 2 || 1), w = rate < low * low ? 0 : .6 * smooth(low, low * 1.9, Math.sqrt(rate)) * smooth(0, .3, S[i]) * smooth(0, 1.2, S[neck] - S[i]) * (this.climbing ? 1 - this.tree[i * 8 + 6] * smooth(.6, 1.5, S[i]) : 1); if (w > 0) busy = true; for (let a = 0; a < 3; a++) t[b + a] = lerp(c[b + a], t[b + a], w); } for (let i = 3; i < neck * 3; i++) c[i] = t[i]; }
    { const g = {}, T = this.terrain; for (let i = 1; i < neck; i++) { const k = i * 3, d = (r[i] * 1.03 + .02 - T.still(c[k], c[k + 2])) * smooth(.1, .9, S[i]) * (this.climbing ? 1 - this.tree[i * 8 + 6] : 1); if (d > 0) { T.away(c[k], c[k + 2], g, true); c[k] += g.x * d; c[k + 2] += g.z * d; } } }
    for (let i = 1; i < neck; i++) { const g = Math.max(this.terrain.over(c[i * 3], c[i * 3 + 2]), -9) + r[i] * .6; if (c[i * 3 + 1] < g) c[i * 3 + 1] = lerp(c[i * 3 + 1], g, smooth(.1, .8, S[i])); }
    for (let q = 0; q < 4; q++) { let x = c[0], y = c[1], z = c[2]; for (let i = 1; i < neck; i++) { const k = i * 3, w = .25 * smooth(0, .25, S[i]) * smooth(0, .8, S[neck] - S[i]), X = c[k], Y = c[k + 1], Z = c[k + 2]; c[k] += (x + c[k + 3] - 2 * X) * w; c[k + 1] += (y + c[k + 4] - 2 * Y) * w; c[k + 2] += (z + c[k + 5] - 2 * Z) * w; x = X; y = Y; z = Z; } } // no single ring stands proud
    const end = Math.min(N - 1, n + m * 2); for (let i = 0; i <= end; i++) { const a = Math.max(0, i - 1) * 3, b = (i + 1) * 3, x = c[a] - c[b], y = c[a + 1] - c[b + 1], z = c[a + 2] - c[b + 2], l = Math.hypot(x, y, z) || 1; way[i * 3] = x / l; way[i * 3 + 1] = y / l; way[i * 3 + 2] = z / l; }
    for (let q = 0; q < 2; q++) { for (let a = 0; a < 3; a++) { let v = 0; for (let i = 0; i <= end; i++) { v += way[i * 3 + a]; sum[i * 3 + a] = v; } }
      for (let i = 0; i < n; i++) { const k = Math.min(m, end - i), lo = i - k - 1, w = smooth(0, .5, S[n] - S[i]); let l = 0; for (let a = 0; a < 3; a++) { const v = sum[(i + k) * 3 + a] - (lo >= 0 ? sum[lo * 3 + a] : (lo + 1) * F[a]); t[i * 3 + a] = lerp(way[i * 3 + a], v / (2 * k + 1), w); l += t[i * 3 + a] ** 2; } l = Math.sqrt(l) || 1; for (let a = 0; a < 3; a++) t[i * 3 + a] /= l; } for (let i = 0; i < n * 3; i++) way[i] = t[i]; }
    const E = [F[0] - way[0], F[1] - way[1], F[2] - way[2]]; for (let i = 0; i < n; i++) { const w = 1 - smooth(.05, 1.3, S[i]); let l = 0; for (let a = 0; a < 3; a++) { way[i * 3 + a] += E[a] * w; l += way[i * 3 + a] ** 2; } l = Math.sqrt(l) || 1; for (let a = 0; a < 3; a++) way[i * 3 + a] /= l; }
  }

  // Wrap the skin around the settled spine. The first rings turn into the back of the head: same axis, same section, same scales.
  skin() {
    const N = this.rings, c = this.c, y = this.y, r = this.r, S = this.s, t = this.terrain, hl = this.headLength, e = this.head.matrix.elements, H = this.head.position, still = 1 - smooth(.2, 2, this.speed), wide = this.wide ||= new Float32Array(4096), join = (s) => 1 - smooth(.06 * hl, .06 * hl + .95, s);
    const near = Math.min(16, this.length * .92), F = [e[8] / hl, e[9] / hl, e[10] / hl], pin = this.pin ||= new Float32Array(3); let n = 1; while (n < N - 2 && S[n] < near) n++;
    for (let a = 0; a < 3; a++) pin[a] = H.getComponent(a) - c[a];
    for (let i = 0; i <= n; i++) { const w = 1 - smooth(0, 1.9, S[i]), k = join(S[i]) ** 3; for (let a = 0; a < 3; a++) { const v = c[i * 3 + a] + pin[a] * w; c[i * 3 + a] = lerp(v, H.getComponent(a) - F[a] * S[i], k); } }
    this.supple(n, F);
    for (let i = 0; i <= N; i++) wide[i] = lerp(r[i], NAPE.w * hl, join(S[i]));

    this.touching();
    const jaw = this.jaw ||= {}, g = this.mesh.geometry, X = g.attributes.aTouch.array, near2 = this.beside, P = g.attributes.position.array, M = g.attributes.normal.array, U = g.attributes.uv.array, D = this.shade.geometry.attributes.position.array, A = this.shade.geometry.attributes.color.array, sec = this.section, row = SIDES + 1;
    for (let i = 0; i <= N; i++) {
      const a = Math.max(0, i - 1) * 3, b = Math.min(N, i + 1) * 3; let tx = c[a] - c[b], ty = c[a + 1] - c[b + 1], tz = c[a + 2] - c[b + 2], l = Math.hypot(tx, ty, tz) || 1; tx /= l; ty /= l; tz /= l; if (i < n) { tx = this.way[i * 3]; ty = this.way[i * 3 + 1]; tz = this.way[i * 3 + 2]; }
      let sx = -tz, sy = 0, sz = tx; l = Math.hypot(sx, sz) || 1; sx /= l; sz /= l; let ux = -ty * sz, uy = tz * -sx + tx * sz, uz = ty * sx; if (uy < 0) { ux = -ux; uy = -uy; uz = -uz; } // up = side x tangent, kept upward
      const q3 = i * 8, on = this.climbing ? this.tree[q3 + 6] : 0; if (on > 0) { ux = lerp(ux, this.tree[q3 + 3], on); uy = lerp(uy, this.tree[q3 + 4], on); uz = lerp(uz, this.tree[q3 + 5], on); const d = ux * tx + uy * ty + uz * tz; ux -= d * tx; uy -= d * ty; uz -= d * tz; l = Math.hypot(ux, uy, uz) || 1; ux /= l; uy /= l; uz /= l; sx = ty * uz - tz * uy; sy = tz * ux - tx * uz; sz = tx * uy - ty * ux; } // on a tree its back faces away from the bark
      const w = join(S[i]); if (w > 0 && this.dead) { const a = this.dead * .5 * w, C = Math.cos(a), Z = Math.sin(a), x = sx, y = sy, z = sz; sx = x * C - ux * Z; sy = y * C - uy * Z; sz = z * C - uz * Z; ux = ux * C + x * Z; uy = uy * C + y * Z; uz = uz * C + z * Z; } // the neck rolls with the head
      const ia = Math.max(0, i - 1), ib = Math.min(N, i + 1), taper = clamp((wide[ib] - wide[ia]) / (S[ib] - S[ia] || 1), -.7, .7), fit = hl * (S[i] < .05 * hl ? .97 : .997); // tucked just inside the head where they overlap
      const a2 = Math.max(0, i - 4) * 3, b2 = Math.min(N, i + 4) * 3, bend = wrap(Math.atan2(c[a2 + 2] - c[i * 3 + 2], c[a2] - c[i * 3]) - Math.atan2(c[i * 3 + 2] - c[b2 + 2], c[i * 3] - c[b2])) || 0;
      const flex = i > 4 && i < N - 4 ? clamp(bend * .16, -.09, .09) * (1 - on) : 0, breath = 1 + (.012 + .014 * still) * Math.sin(this.time * 1.5) * smooth(1, 3, S[i]) * smooth(11, 5, S[i]) + .013 * (1 - still) * Math.sin(S[i] * 2.6 + this.odometer * 1.4) * smooth(1.4, 3, S[i]), R = r[i] * breath * (this.squeeze(S[i], jaw).on ? jaw.swell : 1), x = c[i * 3], yy = c[i * 3 + 1], z = c[i * 3 + 2], v = S[i] / .62;
      const floor = t.over(x, z);
      for (let k = 0; k < row; k++) {
        const q = sec[k], at = (i * row + k), swell = 1 + flex * q.x; let px = q.x * R * swell, py = q.y * R, nx = q.nx, ny = q.ny; if (jaw.on && jaw.flat) { const u = px * jaw.ux + py * jaw.uy, v = px * jaw.vx + py * jaw.vy, h = Math.max(.12 * R, (jaw.far + u) * jaw.wedge), g = v / Math.sqrt(Math.sqrt(1 + (v / h) ** 4)), e = jaw.flat, f = u * .16 * e, d = (g - v) * e, k = clamp(1 - g / (v || 1)) * e, m = Math.sign(v) * k; px += f * jaw.ux + d * jaw.vx; py += f * jaw.uy + d * jaw.vy; nx = lerp(nx, m && Math.sign(v) * jaw.vx, k); ny = lerp(ny, m && Math.sign(v) * jaw.vy, k); }
        if (w > 0) { const f = k / SIDES * TAU, ex = -Math.sin(f), ey = -Math.cos(f), high = ey < 0 ? NAPE.low : NAPE.top; px = lerp(px, ex * NAPE.w * fit, w); py = lerp(py, ey * high * fit, w); nx = lerp(nx, ex, w); ny = lerp(ny, ey, w); }
        P[at * 3] = x + sx * px + ux * py; P[at * 3 + 1] = yy + sy * px + uy * py; P[at * 3 + 2] = z + sz * px + uz * py;
        M[at * 3] = sx * nx + ux * ny + tx * taper; M[at * 3 + 1] = sy * nx + uy * ny + ty * taper; M[at * 3 + 2] = sz * nx + uz * ny + tz * taper;
        U[at * 2] = k / SIDES * 5; U[at * 2 + 1] = v;
        let dark = .8 * clamp(1 - (P[at * 3 + 1] - floor) / (r[i] * .5)) * clamp(.35 - ny * 1.2); if (on > 0) dark = Math.max(dark, .85 * on * this.tree[q3 + 7] * clamp(-ny * 1.35 - .05)); // light fails where skin meets the ground or another coil
        for (let j = near2[i * 2]; j < near2[i * 2 + 1]; j++) { const o = this.pairs[j] * 3, d = Math.hypot(P[at * 3] - c[o], (P[at * 3 + 1] - c[o + 1]) * 1.08, P[at * 3 + 2] - c[o + 2]) - r[o / 3]; dark = Math.max(dark, clamp(1 - d / (r[i] * .6))); }
        X[at] = dark;
      }
      const low = y[i] < WATER - .4, dark = .62 * smooth(1.4, .1, y[i] - r[i] - (low ? floor : Math.max(floor, WATER))) * (low ? .8 : smooth(-.5, -.12, floor)) * (i && i < N ? 1 : 0);
      for (let k = 0; k < 5; k++) { const w = (k - 2) * .5 * (r[i] * 1.75 + .06), gx = x + sx * w - .1 * r[i], gz = z + sz * w + .1 * r[i], at = i * 5 + k; D[at * 3] = gx; D[at * 3 + 1] = t.over(gx, gz) + .035; D[at * 3 + 2] = gz; A[at * 4] = A[at * 4 + 1] = A[at * 4 + 2] = 0; A[at * 4 + 3] = k === 0 || k === 4 ? 0 : k === 2 ? dark : dark * .72; } if (t.backs?.length) { const a = i * 5, h = D[a * 3 + 7], drop = Math.max(Math.abs(D[a * 3 + 1] - h), Math.abs(D[a * 3 + 13] - h), i ? Math.abs(D[a * 3 - 8] - h) * 1.4 : 0), f = 1 - smooth(.16, .38, drop); if (f < 1) for (let k = 0; k < 5; k++) { A[(a + k) * 4 + 3] *= f; if (i) A[(a + k - 5) * 4 + 3] *= f; } } // where the ground falls away at a flank, no shade hangs in the air
    }
    for (const k of ['position', 'normal', 'uv', 'aTouch']) g.attributes[k].needsUpdate = true;
    this.shade.geometry.attributes.position.needsUpdate = this.shade.geometry.attributes.color.needsUpdate = true;
  }

  // Between the jaws the body is pressed flat, and swells a little on either side of them.
  squeeze(s, out) { const h = this.held, d = h ? Math.abs(s - h.s) : 9, e = h?.half || 0; out.on = d < e + 1 ? h.flat : 0; if (!(out.on > 0)) return out; out.flat = out.on * smooth(e + .42, e - .06, d); out.swell = 1 + out.on * .13 * smooth(e, e + .4, d) * smooth(e + 1, e + .45, d); const c = Math.cos(h.tilt), q = Math.sin(h.tilt); out.ux = -h.way * c; out.uy = q; out.vx = h.way * q; out.vy = c; out.far = h.far; out.wedge = h.wedge; return out; }

  // On a tree the head points along the line it is climbing, its back away from the bark; resting, it looks about.
  poseTree(dt, w) {
    if (this.coil) { const c = this.c, hl = this.headLength, k = this.coil, F = this.way3 ||= new THREE.Vector3(), side = this.side3 ||= new THREE.Vector3(), H = this.head.position; F.copy(k.dir); side.crossVectors(k.up, F); (this.turn3 ||= new THREE.Quaternion()).setFromRotationMatrix((this.basis ||= new THREE.Matrix4()).makeBasis(side, k.up, F)); if (k.walk) { side.set(0, 1, 0); this.turn3.multiply((this.gait ||= new THREE.Quaternion()).setFromAxisAngle(side, k.walk * .13)); side.set(0, 0, 1); this.turn3.multiply(this.gait.setFromAxisAngle(side, -k.walk * .10)); } this.head.quaternion.slerp(this.turn3, w); H.set(lerp(H.x, c[0] + k.up.x * .035 * hl, w), lerp(H.y, c[1] + k.up.y * .035 * hl, w), lerp(H.z, c[2] + k.up.z * .035 * hl, w)); this.pitch = damp(this.pitch, 0, 6, dt); return; }
    const T = this.tree, c = this.c, hl = this.headLength, up = this.up3 ||= new THREE.Vector3(), side = this.side3 ||= new THREE.Vector3(), f = this.to3 ||= new THREE.Vector3(), H = this.head.position, r = this.route, o = this.ahead3 ||= {}; let k = 1; while (k < this.rings && this.s[k] < .5) k++; up.set(T[3], T[4], T[5]); f.set(c[0] - c[k * 3], c[1] - c[k * 3 + 1], c[2] - c[k * 3 + 2]).normalize();
    if (r && r.u < r.end - .2 && !this.hang) { this.along(Math.min(r.end, r.u + .4), o); const g = this.r[0] * PRESS; side.set(o.x + o[1] * g - c[0], o[0] + o[2] * g - c[1], o.z + o[3] * g - c[2]).normalize(); f.add(side).normalize(); }
    if (this.lookAt) { side.set(this.lookAt.x - H.x, (this.lookAt.y ?? 0) + .15 - H.y, this.lookAt.z - H.z).normalize(); const a = Math.acos(clamp(f.dot(side), -1, 1)); f.lerp(side, Math.min(1, .75 / Math.max(a, .01))).normalize(); } else if (this.hang) { side.crossVectors(up, f); f.addScaledVector(side, noise(this.time * .3, 3) * .7 * this.hang).addScaledVector(up, noise(this.time * .23, 13) * .3 * this.hang).normalize(); }
    const F = this.way3 ||= new THREE.Vector3(Math.cos(this.headYaw), 0, Math.sin(this.headYaw)); F.lerp(f, 1 - Math.exp(-(this.dart ? 30 : 9) * dt)).normalize(); up.addScaledVector(F, -up.dot(F)).normalize(); side.crossVectors(up, F); const m = this.basis ||= new THREE.Matrix4(), q = this.turn3 ||= new THREE.Quaternion(); q.setFromRotationMatrix(m.makeBasis(side, up, F)); this.head.quaternion.slerp(q, w);
    H.x = lerp(H.x, c[0] + up.x * .035 * hl, w); H.y = lerp(H.y, c[1] + up.y * .035 * hl, w); H.z = lerp(H.z, c[2] + up.z * .035 * hl, w); if (w > .5) { if (Math.hypot(F.x, F.z) > .2) this.headYaw = turn(this.headYaw, Math.atan2(F.z, F.x), 9 * dt); this.pitch = 0; }
  }

  pose(dt) {
    let aim = this.speed > .1 ? this.travel + wrap(this.heading - this.travel) * .45 + clamp(this.spin * .07, -.35, .35) + noise(this.time * .8, 21) * .09 : this.travel + noise(this.time * .32, 3) * .5 * (this.dead ? 0 : 1);
    if (this.lookAt) aim = this.heading + clamp(wrap(Math.atan2(this.lookAt.z - this.pos.z, this.lookAt.x - this.pos.x) - this.heading), -.9, .9);
    if (this.coil) aim = this.coil.yaw; this.headYaw = this.headYaw + wrap(aim - this.headYaw) * (1 - Math.exp(-(this.dart ? 34 : 11) * dt));
    if (!this.high && this.headSpace(this.headYaw) < 0) { let best = -9, yaw = this.headYaw; for (let k = 0; k <= 40; k++) for (const e of [1, -1]) { const a = this.headYaw + e * k * .04, d = Math.min(0, this.headSpace(a)) - Math.max(0, Math.abs(wrap(a - this.travel)) - 1.1); if (d > best + 1e-4) { best = d; yaw = a; } } this.headYaw = turn(this.headYaw, yaw, 13 * dt); }
    const hl = this.headLength, f = { x: this.pos.x + Math.cos(this.headYaw) * hl * .7, z: this.pos.z + Math.sin(this.headYaw) * hl * .7 }, ground = Math.max(this.terrain.over(f.x, f.z), WATER - .05 - this.sunk), base = this.y[0] + .035 * hl;
    const gaped = this.mouth > .1 && !this.dart && !this.coil ? Math.min(.62, Math.asin(clamp((ground + .05 * hl - base) / (hl * .92), -1, 1)) + this.mouth * .72) : -9, need = Math.max(gaped, Math.atan2(ground + hl * .165 - base, hl * .7)), slope = Math.atan2(this.y[0] - this.y[8], this.s[8]) * .55;
    const pitch = Math.max(need, this.dead ? -.4 : Math.max(-.32 - .3 * smooth(0, .5, this.sunk), slope) - (this.sunk > 0 ? Math.atan2(this.fall, Math.max(this.speed, 2)) * .75 : 0) - this.lift * .22 + noise(this.time * .4, 9) * .05);
    let over = pitch; if (this.overlap && this.brow) for (let i = 0; i < this.brow.length; i += 2) if (this.brow[i] > hl * .2) over = Math.max(over, Math.min(.8, Math.atan2(this.brow[i + 1] - base, this.brow[i])));
    this.pitch = damp(this.pitch, over, over > pitch ? 24 : 12, dt);
    this.head.position.set(this.pos.x, base, this.pos.z); this.head.scale.set(hl * (1 + .12 * (this.coil?.stuffed || 0)), hl * (1 + .04 * (this.coil?.stuffed || 0)), hl); headSize.value = hl; this.head.rotation.set(-this.pitch, Math.PI / 2 - this.headYaw, this.dead * .5, 'YXZ'); if (this.high > 0) this.poseTree(dt, this.high); else this.way3 = null;
    this.headShade.position.set(lerp(this.pos.x, f.x, .5), ground + .05, lerp(this.pos.z, f.z, .5)); this.headShade.rotation.y = -this.headYaw; this.headShade.scale.set(hl * .72, 1, hl * .46); this.headShade.visible = base - ground < .8 && !(this.terrain.backs?.length && this.terrain.back(this.pos.x, this.pos.z) > -90) && ground > WATER - .04;
    this.lower.rotation.x = this.lowerShell.userData.jaw.value = this.mouth * .72; this.upper.rotation.x = this.upperShell.userData.jaw.value = -this.mouth * .4; this.upperShell.userData.teeth.visible = this.lowerShell.userData.teeth.visible = this.mouth > .08; stretch(this.cheeks, this.mouth * .72, -this.mouth * .4);
    this.head.updateMatrix(); this.head.updateMatrixWorld();
  }

  flick(dt) {
    this.nextTongue -= dt; if (this.nextTongue < -.62) this.nextTongue = 1.1 + Math.random() * 2.4;
    const go = this.nextTongue < 0 && this.mouth < .15 && !this.dead ? Math.sin(clamp(-this.nextTongue / .62) * Math.PI) : 0; this.tongue = Math.pow(go, .6); this.tongueMesh.visible = go > .01; if (!this.tongueMesh.visible) return;
    const a = this.tongueMesh.geometry.attributes.position, n = 14, len = .56 * this.tongue, wag = Math.sin(this.time * 34) * .55;
    for (let f = 0; f < 2; f++) for (let i = 0; i < n; i++) { const t = i / (n - 1), split = Math.max(0, t - .58) / .42, x = (f ? 1 : -1) * split * split * .1, z = .9 + t * len, y = -.012 + wag * t * t * len * .8, w = lerp(.017, .004, t); for (let e = 0; e < 2; e++) a.setXYZ((f * n + i) * 2 + e, x + (e ? w : -w), y, z); }
    a.needsUpdate = true;
  }
}
