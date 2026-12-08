// Manara Heights: the building and its blue-hour world, all built in code.
import { THREE, rbox, Batch, Geo, rrect, prism, cap, ring, ctex, glow, glowTex, rng, lathe, tube, clamp } from '/templates/manara-heights/demo/kit.js';

export const PLAN = { BAY: 3.6, FH: 3.3, SLAB: 0.35, POD: 5.2, WX: 13.2, WZ: 7.2, WR: 2.4, OV: 1.6, WINH: 2.75, HEROF: 6 };
export const floorY = (f) => PLAN.POD + (f - 1) * PLAN.FH;

const WIN_VS = `
attribute float aLit; attribute vec3 aRnd; attribute float aStyle; attribute float aHi;
varying vec3 vO; varying vec3 vD; varying float vLit; varying vec3 vRnd; varying float vStyle; varying float vHi; varying vec2 vSize;
#include <common>
#include <fog_pars_vertex>
void main(){
  mat4 im = modelMatrix * instanceMatrix;
  vec3 camL = (inverse(im) * vec4(cameraPosition, 1.)).xyz;
  vO = position; vD = position - camL;
  vSize = vec2(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz));
  vLit = aLit; vRnd = aRnd; vStyle = aStyle; vHi = aHi;
  vec4 mvPosition = viewMatrix * im * vec4(position, 1.);
  gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
}`;
// Each window is one quad; the room behind it is ray-marched as a box, so it has real depth as the camera moves.
const WIN_FS = `
uniform float uDay; uniform vec3 uZen; uniform vec3 uHor;
varying vec3 vO; varying vec3 vD; varying float vLit; varying vec3 vRnd; varying float vStyle; varying float vHi; varying vec2 vSize;
#include <common>
#include <fog_pars_fragment>
void main(){
  vec2 g = vO.xy * vSize;
  float hw = vSize.x * .5, hh = vSize.y * .5;
  vec3 d = normalize(vec3(vD.xy * vSize, vD.z));
  float s1 = vRnd.x, s2 = vRnd.y, s3 = vRnd.z;
  float dz = min(d.z, -1e-4);
  float dep = mix(3.6, 5.4, s1);
  vec3 o = vec3(g, 0.);
  float rx = hw + .4, ryT = hh + .14, ryB = -hh;
  float tz = -dep / dz;
  float tx = ((d.x > 0. ? rx : -rx) - o.x) / (abs(d.x) < 1e-4 ? 1e-4 : d.x);
  float ty = ((d.y > 0. ? ryT : ryB) - o.y) / (abs(d.y) < 1e-4 ? 1e-4 : d.y);
  float t = min(tz, min(tx, ty));
  vec3 p = o + d * t;
  vec3 warm = mix(vec3(1., .62, .30), vec3(1., .78, .52), s2);
  vec3 wall = mix(vec3(.82, .74, .64), vec3(.72, .70, .68), s3);
  vec3 col;
  bool ceil = false;
  if (t == tz) {
    col = wall;
    vec2 a = vec2(p.x - (s2 - .5) * 1.4, p.y - .2);
    float art = step(abs(a.x), .6) * step(abs(a.y), .4);
    col = mix(col, mix(vec3(.14, .34, .38), vec3(.6, .32, .16), s1), art * .85);
    float dr = step(abs(p.x - (s3 > .5 ? rx - .8 : -rx + .8)), .45) * step(p.y, ryB + 2.1);
    col = mix(col, wall * .35, dr * step(.55, s1));
  } else if (t == ty) {
    ceil = d.y > 0.;
    col = ceil ? vec3(.88, .84, .78) : mix(vec3(.46, .31, .19), vec3(.52, .48, .44), s3);
  } else col = wall * .84;
  vec3 lp = vec3((s3 - .5) * 1.2, ryT - .05, -dep * .45);
  float dl = length(p - lp);
  float L = .30 + 1.7 / (1. + dl * dl * .5);
  if (ceil) col += vec3(5.) * smoothstep(.2, .08, length(p.xz - lp.xz));
  col *= L;
  float tl = -1.5 / dz;
  if (tl < t) {
    vec3 q = o + d * tl; float sx = (s1 - .5) * 1.1;
    float sofa = smoothstep(.03, 0., max(abs(q.x - sx) - 1.05, q.y - (ryB + .8)));
    float cush = smoothstep(.03, 0., max(abs(abs(q.x - sx) - .5) - .42, abs(q.y - (ryB + .95)) - .2));
    col = mix(col, mix(vec3(.22, .19, .17), vec3(.12, .22, .24), s2) * L, max(sofa, cush * .9));
    float lx = sx + (s3 > .5 ? 1.5 : -1.5);
    float stem = step(abs(q.x - lx), .018) * step(q.y, ryB + 1.36);
    col = mix(col, vec3(.04), stem);
    vec2 sh = vec2(q.x - lx, q.y - (ryB + 1.52));
    float shade = step(abs(sh.x), .2 - sh.y * .25) * step(abs(sh.y), .16);
    col = mix(col, warm * 3.4, shade);
    col += warm * exp(-dot(sh, sh) * 4.5) * .55;
  }
  col *= warm * 1.2;
  float lit = vLit * (1. - .82 * uDay);
  float fres = pow(1. - abs(d.z), 3.);
  vec3 refl = mix(uHor, uZen, smoothstep(-.15, .6, d.y)) * (.2 + .8 * fres);
  vec3 c = col * lit * .95 + vec3(.006, .011, .022) + refl * (.5 - .3 * lit);
  vec3 fab = mix(vec3(.82, .77, .68), vec3(.64, .68, .72), s2);
  float fa = smoothstep(.09, .015, fwidth(g.x));
  float folds = 1. - fa * (.26 - .26 * sin(g.x * 34. + s1 * 6.) * sin(g.x * 13. + 1.3));
  if (vStyle < .5) {
    float cw = mix(.25, .75, s3) * step(.3, s3);
    float a = smoothstep(hw - cw - .05, hw - cw, abs(g.x)) * step(.001, cw);
    c = mix(c, fab * folds * (.07 + .6 * lit * warm) + refl * .12, a);
  } else if (vStyle < 1.5) {
    c = fab * folds * (.05 + .9 * lit * warm) + refl * .2;
    c += warm * lit * smoothstep(.03, 0., abs(g.x - (s1 - .5) * .8)) * 1.6;
  } else {
    float sl = mix(.5, smoothstep(0., .4, abs(fract(g.y * 8.) - .5) * 2.), smoothstep(.06, .01, fwidth(g.y)));
    c = vec3(.028, .032, .042) * (.45 + .55 * sl) + refl * .16 * sl;
  }
  float fr = max(abs(g.x) - (hw - .055), abs(g.y) - (hh - .055));
  float frame = max(step(0., fr), step(abs(g.x), .028));
  c = mix(c, vec3(.014, .012, .011) + refl * .04, frame);
  float band = smoothstep(0., .02, -fr) * smoothstep(.17, .1, -fr);
  c += vec3(.22, .95, .84) * vHi * (band * 1.8 + .07);
  gl_FragColor = vec4(c, 1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  #include <fog_fragment>
}`;
const SPILL_VS = `
attribute float aLit; attribute float aStyle; varying vec2 vUv; varying float vLit;
void main(){ vUv = uv; vLit = aLit * (aStyle < .5 ? 1. : .45);
  gl_Position = projectionMatrix * viewMatrix * modelMatrix * instanceMatrix * vec4(position, 1.); }`;
const SPILL_FS = `
uniform float uDay; varying vec2 vUv; varying float vLit;
void main(){
  float a = pow(1. - vUv.y, 1.5) * smoothstep(0., .2, vUv.x) * smoothstep(1., .8, vUv.x);
  gl_FragColor = vec4(vec3(1., .56, .26) * a * vLit * .42 * (1. - .9 * uDay), 1.);
  #include <colorspace_fragment>
}`;
const SKY_VS = 'varying vec3 vDir; void main(){ vDir = position; vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.); gl_Position = p.xyww; }';
export const SKY_FS = `
uniform float uDay; uniform vec3 uGlow; varying vec3 vDir;
void main(){
  vec3 d = normalize(vDir); float h = d.y;
  vec3 zen = vec3(.008, .020, .075), mid = vec3(.030, .078, .235), hor = vec3(.105, .190, .400);
  vec3 c = mix(hor, mid, smoothstep(0., .22, h)); c = mix(c, zen, smoothstep(.14, .75, h));
  c += vec3(.42, .22, .30) * exp(-h * h * 40.) * .16 + vec3(.10, .30, .34) * exp(-pow((h - .1) * 8., 2.)) * .10;
  float wisp = sin(d.x * 9. + sin(d.z * 5.) * 2.) * sin(h * 46. + d.z * 6.);
  c += vec3(.5, .34, .4) * smoothstep(.45, 1., wisp) * exp(-pow((h - .11) * 9., 2.)) * .05;
  float gd = max(dot(normalize(vec3(d.x, 0., d.z) + 1e-5), uGlow), 0.);
  c += vec3(1., .46, .2) * exp(-h * h * 55.) * pow(gd, 1.6) * .34;
  c += vec3(.95, .55, .45) * exp(-h * h * 16.) * pow(gd, 2.) * .16;
  c += vec3(.16, .5, .56) * exp(-pow((h - .13) * 7., 2.)) * pow(gd, 1.5) * .22;
  c = mix(c, vec3(.018, .03, .06), smoothstep(0., -.06, h));
  vec3 dz = vec3(.13, .36, .82), dh = vec3(.72, .84, .96);
  vec3 cd = mix(dh, dz, smoothstep(0., .55, h)) + vec3(1., .9, .7) * pow(max(dot(d, normalize(vec3(.42, .6, .68))), 0.), 300.) * 3.;
  cd = mix(cd, vec3(.5, .6, .68), smoothstep(0., -.06, h));
  gl_FragColor = vec4(mix(c, cd, uDay), 1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;
const CITY_VS = `
attribute vec3 aTint; varying vec3 vW; varying vec3 vN; varying vec3 vTint; varying vec3 vL; varying vec3 vS;
#include <common>
#include <fog_pars_vertex>
void main(){ vec4 wp = modelMatrix * instanceMatrix * vec4(position, 1.); vW = wp.xyz; vN = normal; vTint = aTint; vL = position;
  vS = vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz));
  vec4 mvPosition = viewMatrix * wp; gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
}`;
// Low-rise neighbours: sky-lit roofs, warm street glow at the base, small lit windows, a parapet line.
const CITY_FS = `
uniform float uDay; uniform vec3 uSun; varying vec3 vW; varying vec3 vN; varying vec3 vTint; varying vec3 vL; varying vec3 vS;
#include <common>
#include <fog_pars_fragment>
float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
void main(){
  vec3 n = normalize(vN); float side = 1. - abs(n.y), up = n.y * .5 + .5;
  float b0 = floor(vTint.x * 97.);
  float sun = max(dot(n, uSun), 0.);
  vec3 nb = vTint * mix(vec3(.020, .030, .058), vec3(.058, .082, .150), up) * (.8 + .55 * sun);
  nb += side * vec3(.16, .085, .032) * exp(-vW.y / 4.5);
  vec3 db = vTint * (vec3(.40, .48, .60) + vec3(1., .93, .8) * sun * .95);
  vec3 c = mix(nb, db, uDay);
  float fromTop = (1. - vL.y) * vS.y;
  float edge = min((.5 - abs(vL.x)) * vS.x, (.5 - abs(vL.z)) * vS.z);
  float parapet = mix(step(fromTop, .7), step(edge, .45), step(.5, n.y));
  c *= 1. + parapet * .35;
  vec2 uvw = vec2(abs(n.x) > .5 ? vW.z : vW.x, vW.y) / vec2(2.3, 3.05);
  vec2 cell = floor(uvw), f = fract(uvw);
  float hsh = hash(mod(cell, 53.) + b0 * .37), h2 = fract(hsh * 17.31);
  float win = step(.26, f.x) * step(f.x, .74) * step(.3, f.y) * step(f.y, .7) * (1. - step(fromTop, .9));
  float fade = smoothstep(.7, .22, fwidth(uvw.x));
  float on = step(.69, hsh);
  vec3 wc = mix(vec3(1., .6, .28), vec3(1., .84, .6), h2); wc = mix(wc, vec3(.72, .88, 1.), step(.92, h2));
  c += side * (1. - uDay) * wc * mix(.03, win * on * (.55 + h2), fade);
  c = mix(c, c * .55, win * side * uDay * fade);
  gl_FragColor = vec4(c, 1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  #include <fog_fragment>
}`;

export function buildExterior(ctx) {
  const { scene, units, uDay } = ctx;
  const R = rng(20261207);
  const root = new THREE.Group(); root.name = 'world';
  const refl = new THREE.Group(); refl.name = 'building';
  scene.add(root); root.add(refl);
  const dayFns = [];
  const glows = [];
  const addGlow = (parent, color, size, op, x, y, z) => { const s = glow(color, size, op); s.position.set(x, y, z); parent.add(s); glows.push(s); return s; };

  /* ---------- materials ---------- */
  const mSlab = new THREE.MeshStandardMaterial({ color: 0xe9e0cf, roughness: 0.82 });
  const mWall = new THREE.MeshStandardMaterial({ color: 0x4b433c, roughness: 0.9 });
  const mStone = new THREE.MeshStandardMaterial({ color: 0xc4b396, roughness: 0.78 });
  const mBronze = new THREE.MeshStandardMaterial({ color: 0x6a5238, roughness: 0.38, metalness: 0.85 });
  const mDark = new THREE.MeshStandardMaterial({ color: 0x15161a, roughness: 0.5, metalness: 0.6 });
  const mRail = new THREE.MeshStandardMaterial({ color: 0xa9e2da, roughness: 0.06, transparent: true, opacity: 0.17, side: THREE.DoubleSide, depthWrite: false });
  const mGlass = new THREE.MeshStandardMaterial({ color: 0xcfe9f0, roughness: 0.05, transparent: true, opacity: 0.13, depthWrite: false });
  const mGreen = new THREE.MeshStandardMaterial({ color: 0x33543a, roughness: 1 });
  const mGreen2 = new THREE.MeshStandardMaterial({ color: 0x486b3f, roughness: 1 });
  const mWhite = new THREE.MeshStandardMaterial({ color: 0xf2efe8, roughness: 0.7 });
  const emis = (hex, k) => new THREE.MeshBasicMaterial({ color: new THREE.Color(hex).multiplyScalar(k), toneMapped: true });
  const mWarmE = emis(0xffc98a, 2.6), mTealE = emis(0x35e0cf, 1.6), mWarmSoft = emis(0xffb66e, 1.2);

  const B = new Batch();
  const full = (o = 0, splits = []) => rrect(PLAN.WX + o, PLAN.WZ + o, PLAN.WR + o, 0, 8, splits);
  const ph = (o = 0) => rrect(9.6 + o, 5.7 + o, 2.4 + o, -1.5, 8);
  const Y11 = floorY(11), Y12 = floorY(12), YR = floorY(13), YH = floorY(PLAN.HEROF);

  /* ---------- slabs, walls, rails ---------- */
  {
    const g = new Geo();
    for (let i = 1; i <= 11; i++) { const y = floorY(i), s = full(PLAN.OV); prism(g, s, y - PLAN.SLAB, y); cap(g, s, y, true); cap(g, s, y - PLAN.SLAB, false); }
    let s = ph(1.2); prism(g, s, Y12 - PLAN.SLAB, Y12); cap(g, s, Y12, true, -1.5); cap(g, s, Y12 - PLAN.SLAB, false, -1.5);
    s = ph(1.7); prism(g, s, YR - 0.3, YR); cap(g, s, YR, true, -1.5); cap(g, s, YR - 0.3, false, -1.5);
    B.add(g.build(), mSlab);
    const w = new Geo(), wf = full(0, [3.6, -7.2]);
    prism(w, wf, 4.8, YH);
    prism(w, wf, YH, YH + PLAN.FH, (q) => !(q.tag === 'front' && (q.a[0] + q.b[0]) / 2 > -7.2 && (q.a[0] + q.b[0]) / 2 < 3.6));
    prism(w, wf, YH + PLAN.FH, Y11);
    prism(w, ph(0), Y11, YR - 0.3);
    B.add(w.build(), mWall);
    const p = new Geo(); prism(p, wf, 0, 4.85, (q) => q.tag !== 'front'); B.add(p.build(), mStone);
    // glass balustrades with a slim bronze handrail
    const gr = new Geo(), hr = new Geo();
    const rail = (mk, y, cz) => {
      prism(gr, mk(-0.07), y, y + 1.02);
      const o = mk(-0.035), i = mk(-0.105);
      prism(hr, o, y + 1.02, y + 1.07); prism(hr, i, y + 1.02, y + 1.07, null, true); ring(hr, o, i, y + 1.07, true); ring(hr, o, i, y + 1.02, false);
    };
    for (let i = 1; i <= 11; i++) rail((o) => full(PLAN.OV + o), floorY(i));
    rail((o) => ph(1.2 + o), Y12); rail((o) => ph(1.7 + o), YR);
    B.add(hr.build(), mBronze);
    const rm = new THREE.Mesh(gr.build(), mRail); rm.renderOrder = 6; refl.add(rm);
  }

  /* ---------- balcony fins at home boundaries ---------- */
  const unitAt = (f, k) => units.find((u) => u.floor === Math.min(f, 11) && k >= u.bay && k < u.bay + u.bays);
  {
    const fin = new THREE.BoxGeometry(0.14, PLAN.FH - PLAN.SLAB, 1.5);
    for (let f = 1; f <= 10; f++) {
      const seen = new Set();
      units.filter((u) => u.floor === f && u.bay > 0).forEach((u) => seen.add(u.bay));
      seen.forEach((k) => B.add(fin, mSlab, [-10.8 + PLAN.BAY * k, floorY(f) + (PLAN.FH - PLAN.SLAB) / 2, PLAN.WZ + 0.75]));
    }
    B.add(fin, mSlab, [0, Y11 + 1.475, 4.2 + 0.6], [0, 0, 0], [1, 1, 0.8]);
    B.add(fin, mSlab, [0, Y12 + 1.475, 4.2 + 0.6], [0, 0, 0], [1, 1, 0.8]);
  }

  /* ---------- windows ---------- */
  const wins = [];
  for (let f = 1; f <= 12; f++) {
    const y = floorY(f) + PLAN.WINH / 2;
    if (f <= 10) {
      for (let k = 0; k < 6; k++) wins.push({ x: -10.8 + PLAN.BAY * (k + 0.5), y, z: PLAN.WZ + 0.03, ry: 0, w: 3.2, h: PLAN.WINH, unit: unitAt(f, k), f, k, front: true });
      for (let j = 0; j < 3; j++) {
        const z = 4.8 - 3.2 * (j + 0.5);
        wins.push({ x: -PLAN.WX - 0.03, y, z, ry: -Math.PI / 2, w: 2.8, h: PLAN.WINH, unit: unitAt(f, 0), f, k: -1 - j });
        wins.push({ x: PLAN.WX + 0.03, y, z, ry: Math.PI / 2, w: 2.8, h: PLAN.WINH, unit: unitAt(f, 5), f, k: 6 + j });
      }
    } else {
      for (let k = 0; k < 4; k++) wins.push({ x: -7.2 + PLAN.BAY * (k + 0.5), y, z: 4.2 + 0.03, ry: 0, w: 3.2, h: PLAN.WINH, unit: unitAt(11, k), f, k, front: true });
      for (let j = 0; j < 2; j++) {
        const z = -1.5 + 1.65 - 3.3 * j;
        wins.push({ x: -9.63, y, z, ry: -Math.PI / 2, w: 2.9, h: PLAN.WINH, unit: unitAt(11, 0), f, k: -1 - j });
        wins.push({ x: 9.63, y, z, ry: Math.PI / 2, w: 2.9, h: PLAN.WINH, unit: unitAt(11, 3), f, k: 4 + j });
      }
    }
  }
  const N = wins.length;
  const aLit = new Float32Array(N), aRnd = new Float32Array(N * 3), aStyle = new Float32Array(N), aHi = new Float32Array(N), target = new Float32Array(N);
  const twinklers = [];
  wins.forEach((w, i) => {
    const u = w.unit, r = R(), r2 = R();
    aRnd[i * 3] = R(); aRnd[i * 3 + 1] = R(); aRnd[i * 3 + 2] = R();
    w.hero = u.id === ctx.hero && w.front;
    if (u.status === 'available') {
      const anchor = w.front && (w.k === u.bay + Math.min(1, u.bays - 1) || (u.bays === 4 && w.k === u.bay + 2));
      aStyle[i] = 0;
      target[i] = anchor || w.hero ? 1 : r < 0.56 ? 0.72 + r2 * 0.28 : 0;
      if (!anchor && !w.hero && r2 < 0.42) twinklers.push(i);
    } else if (u.status === 'reserved') { aStyle[i] = 1; target[i] = 0.34 + r * 0.12; } else { aStyle[i] = r < 0.62 ? 1 : 2; target[i] = 0; }
    aLit[i] = target[i];
  });
  const litAttr = new THREE.InstancedBufferAttribute(aLit, 1); litAttr.setUsage(THREE.DynamicDrawUsage);
  const styleAttr = new THREE.InstancedBufferAttribute(aStyle, 1);
  const hiAttr = new THREE.InstancedBufferAttribute(aHi, 1); hiAttr.setUsage(THREE.DynamicDrawUsage);
  const skyU = { uZen: { value: new THREE.Color(0.05, 0.1, 0.26) }, uHor: { value: new THREE.Color(0.2, 0.3, 0.5) } };
  const winGeo = new THREE.PlaneGeometry(1, 1);
  winGeo.setAttribute('aLit', litAttr); winGeo.setAttribute('aRnd', new THREE.InstancedBufferAttribute(aRnd, 3));
  winGeo.setAttribute('aStyle', styleAttr); winGeo.setAttribute('aHi', hiAttr);
  const winMat = new THREE.ShaderMaterial({
    vertexShader: WIN_VS, fragmentShader: WIN_FS, fog: true,
    uniforms: THREE.UniformsUtils.merge([THREE.UniformsLib.fog, { uDay: { value: 0 }, uZen: { value: null }, uHor: { value: null } }]),
  });
  winMat.uniforms.uDay = uDay; winMat.uniforms.uZen = skyU.uZen; winMat.uniforms.uHor = skyU.uHor;
  const winMesh = new THREE.InstancedMesh(winGeo, winMat, N);
  const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), P = new THREE.Vector3(), S = new THREE.Vector3();
  wins.forEach((w, i) => { E.set(0, w.ry, 0); M.compose(P.set(w.x, w.y, w.z), Q.setFromEuler(E), S.set(w.w, w.h, 1)); winMesh.setMatrixAt(i, M); });
  winMesh.frustumCulled = false; refl.add(winMesh);
  // warm light spilling onto the soffit above and the balcony floor in front of every lit window
  const sg = new Geo();
  sg.quad([-0.5, PLAN.WINH + 0.19, 0], [0.5, PLAN.WINH + 0.19, 0], [0.5, PLAN.WINH + 0.19, 1], [-0.5, PLAN.WINH + 0.19, 1], [0, -1, 0]);
  sg.quad([-0.5, 0.012, 1], [0.5, 0.012, 1], [0.5, 0.012, 0], [-0.5, 0.012, 0], [0, 1, 0], null, null, null, [0, 1], [1, 1], [1, 0], [0, 0]);
  const spillGeo = sg.build(); spillGeo.setAttribute('aLit', litAttr); spillGeo.setAttribute('aStyle', styleAttr);
  const spillMat = new THREE.ShaderMaterial({ vertexShader: SPILL_VS, fragmentShader: SPILL_FS, uniforms: { uDay }, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true });
  const spill = new THREE.InstancedMesh(spillGeo, spillMat, N);
  wins.forEach((w, i) => { E.set(0, w.ry, 0); M.compose(P.set(w.x, w.y - PLAN.WINH / 2, w.z), Q.setFromEuler(E), S.set(w.w + 0.3, 1, w.front && w.f > 10 ? 1.1 : 1.5)); spill.setMatrixAt(i, M); });
  spill.frustumCulled = false; spill.renderOrder = 3; refl.add(spill);

  /* ---------- lobby ---------- */
  {
    const mFloor = new THREE.MeshStandardMaterial({ color: 0xb9a78c, roughness: 0.22, metalness: 0.05 });
    const back = ctex(1024, 256, (x, w, h) => {
      const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#e9b06a'); g.addColorStop(0.55, '#c98848'); g.addColorStop(1, '#7a4a25');
      x.fillStyle = g; x.fillRect(0, 0, w, h);
      for (let i = 0; i < w; i += 12) { x.fillStyle = `rgba(60,30,10,${0.1 + 0.16 * Math.abs(Math.sin(i * 0.7))})`; x.fillRect(i, 0, 3, h); }
      const niche = (cx, ww, hh2) => { const r = x.createRadialGradient(cx, h * 0.55, 6, cx, h * 0.55, ww); r.addColorStop(0, 'rgba(255,238,200,.98)'); r.addColorStop(0.5, 'rgba(255,205,140,.55)'); r.addColorStop(1, 'rgba(255,190,120,0)'); x.fillStyle = r; x.fillRect(cx - ww, h * 0.55 - hh2, ww * 2, hh2 * 2); };
      niche(512, 190, 120); niche(170, 110, 100); niche(854, 110, 100);
      x.fillStyle = 'rgba(40,20,8,.75)';
      x.beginPath(); x.moveTo(430, h); x.lineTo(430, 120); x.quadraticCurveTo(512, 40, 594, 120); x.lineTo(594, h); x.lineTo(580, h); x.lineTo(580, 124); x.quadraticCurveTo(512, 58, 444, 124); x.lineTo(444, h); x.fill();
      [120, 170, 220, 804, 854, 904].forEach((px, i) => { x.fillStyle = ['#2f6f73', '#f3e6cf', '#8a4b22'][i % 3]; x.fillRect(px - 14, 110 + (i % 2) * 14, 28, 80 - (i % 2) * 14); });
    });
    const mBack = new THREE.MeshBasicMaterial({ map: back, color: new THREE.Color(1.5, 1.5, 1.5) });
    B.add(new THREE.PlaneGeometry(21.6, 4.85), mBack, [0, 2.425, 2.6]);
    B.add(new THREE.PlaneGeometry(4.6, 4.85), mStone, [-10.8, 2.425, 4.9], [0, Math.PI / 2, 0]);
    B.add(new THREE.PlaneGeometry(4.6, 4.85), mStone, [10.8, 2.425, 4.9], [0, -Math.PI / 2, 0]);
    B.add(new THREE.PlaneGeometry(21.6, 4.7), mFloor, [0, 0.03, 4.9], [-Math.PI / 2, 0, 0]);
    B.add(rbox(4.2, 1.05, 0.9, 0.05), mStone, [0, 0.55, 3.9]);
    B.add(new THREE.BoxGeometry(4.0, 0.05, 0.04), mWarmE, [0, 0.12, 4.37]);
    [-7.4, 7.4].forEach((x) => { B.add(rbox(2.4, 0.7, 0.9, 0.2), mDark, [x, 0.4, 4.2]); B.add(rbox(2.4, 0.6, 0.25, 0.1), mDark, [x, 0.95, 3.85]); });
    [-4.6, 4.6].forEach((x) => { B.add(lathe([[0, 0], [0.34, 0], [0.42, 0.7], [0.36, 0.72], [0, 0.72]], 16), mStone, [x, 0.03, 4.6]); B.add(new THREE.IcosahedronGeometry(0.75, 1), mGreen, [x, 1.5, 4.6], [0, 0, 0], [1, 1.25, 1]); });
    const ceil = ctex(512, 128, (x, w, h) => { x.fillStyle = '#5a4630'; x.fillRect(0, 0, w, h); for (let i = 0; i < 16; i++) for (let j = 0; j < 3; j++) { const cx = 16 + i * 32, cy = 22 + j * 42, g = x.createRadialGradient(cx, cy, 0, cx, cy, 13); g.addColorStop(0, '#fff3d6'); g.addColorStop(0.35, '#ffcf8a'); g.addColorStop(1, 'rgba(255,200,130,0)'); x.fillStyle = g; x.fillRect(cx - 14, cy - 14, 28, 28); } });
    B.add(new THREE.PlaneGeometry(21.6, 4.7), new THREE.MeshBasicMaterial({ map: ceil, color: new THREE.Color(1.6, 1.6, 1.6) }), [0, 4.82, 4.9], [Math.PI / 2, 0, 0]);
    [-3.2, 0, 3.2].forEach((x, i) => {
      B.add(new THREE.CylinderGeometry(0.012, 0.012, 1.2, 5), mDark, [x, 4.2, 5.2]);
      B.add(new THREE.SphereGeometry(0.3, 20, 14), mWarmE, [x, 3.4 - (i === 1 ? 0.25 : 0), 5.2]);
      addGlow(refl, 0xffc47a, 3.4, 0.55, x, 3.4 - (i === 1 ? 0.25 : 0), 5.4);
    });
    // curtain wall: glass, mullions, bronze door portal, colonnade, canopy
    const lg = new THREE.Mesh(new THREE.PlaneGeometry(21.6, 4.85), mGlass); lg.position.set(0, 2.425, PLAN.WZ); lg.renderOrder = 5; refl.add(lg);
    for (let i = -6; i <= 6; i++) if (Math.abs(i) > 0) B.add(new THREE.BoxGeometry(0.07, 4.85, 0.12), mDark, [i * 1.8, 2.425, PLAN.WZ]);
    B.add(new THREE.BoxGeometry(21.6, 0.07, 0.12), mDark, [0, 2.95, PLAN.WZ]);
    B.add(new THREE.BoxGeometry(0.16, 3.0, 0.3), mBronze, [-1.72, 1.5, PLAN.WZ + 0.05]); B.add(new THREE.BoxGeometry(0.16, 3.0, 0.3), mBronze, [1.72, 1.5, PLAN.WZ + 0.05]);
    B.add(new THREE.BoxGeometry(3.6, 0.16, 0.3), mBronze, [0, 3.02, PLAN.WZ + 0.05]);
    B.add(new THREE.BoxGeometry(0.05, 2.9, 0.06), mDark, [0, 1.45, PLAN.WZ + 0.02]);
    [-9, -5.4, -1.8, 1.8, 5.4, 9].forEach((x) => { B.add(new THREE.CylinderGeometry(0.3, 0.3, 4.85, 24), mStone, [x, 2.425, 8.25]); B.add(new THREE.CylinderGeometry(0.4, 0.4, 0.14, 24), mBronze, [x, 0.07, 8.25]); });
    B.add(rbox(7.2, 0.22, 3.4, 0.05), mSlab, [0, 3.45, 10.3]);
    B.add(new THREE.BoxGeometry(6.6, 0.03, 0.08), mWarmE, [0, 3.33, 11.7]);
    B.add(new THREE.BoxGeometry(0.12, 3.34, 0.12), mBronze, [-3.35, 1.67, 11.75]); B.add(new THREE.BoxGeometry(0.12, 3.34, 0.12), mBronze, [3.35, 1.67, 11.75]);
    addGlow(refl, 0xffc47a, 9, 0.3, 0, 2.6, 9.4);
    // steps
    B.add(rbox(9, 0.16, 5.2, 0.04), mStone, [0, 0.08, 10.4]);
  }

  /* ---------- roof terraces ---------- */
  {
    // floor-11 terrace: planters and small trees behind the glass rail
    const hedge = (x, z, w, d, hgt = 0.7) => { B.add(rbox(w, 0.5, d, 0.04), mStone, [x, Y11 + 0.25, z]); B.add(rbox(w - 0.12, hgt, d - 0.12, 0.16), mGreen, [x, Y11 + 0.5 + hgt / 2 - 0.05, z]); };
    hedge(-6, 7.9, 8, 0.9); hedge(6, 7.9, 8, 0.9); hedge(-13.3, 1, 0.9, 7, 0.9); hedge(13.3, 1, 0.9, 7, 0.9);
    const tree = (x, y, z, s = 1) => {
      B.add(new THREE.CylinderGeometry(0.06 * s, 0.09 * s, 1.5 * s, 7), mBronze, [x, y + 0.75 * s, z]);
      [[0, 2.0, 0, 0.85], [0.45, 1.75, 0.2, 0.6], [-0.4, 1.8, -0.25, 0.62], [0.05, 2.5, 0.05, 0.55]].forEach((b, i) => B.add(new THREE.IcosahedronGeometry(b[3] * s, 1), i % 2 ? mGreen2 : mGreen, [x + b[0] * s, y + b[1] * s, z + b[2] * s], [i, i * 2, 0]));
    };
    [[-12.2, 6.2], [12.2, 6.2], [-11.5, -3], [11.5, -3]].forEach(([x, z]) => tree(x, Y11 + 0.4, z, 1.15));
    [[-10.5, 5.6], [10.5, 5.6]].forEach(([x, z]) => { B.add(rbox(0.7, 0.34, 1.9, 0.08), mWhite, [x, Y11 + 0.22, z]); B.add(rbox(0.7, 0.5, 0.12, 0.05), mWhite, [x, Y11 + 0.6, z - 0.9], [-0.5, 0, 0]); });
    [-11, -1, 9].forEach((x) => addGlow(refl, 0xffc47a, 3.2, 0.3, x, Y11 + 0.5, 7.3));
    // top roof: pool at the front edge, pergola, trees, and the lantern
    const y = YR;
    B.add(rbox(11.6, 0.36, 3.6, 0.04), mWhite, [-2.2, y + 0.18, 3.2]);
    B.add(new THREE.BoxGeometry(11.0, 0.02, 3.0), mTealE, [-2.2, y + 0.37, 3.2]);
    addGlow(refl, 0x35e0cf, 13, 0.42, -2.2, y + 0.8, 3.4); addGlow(refl, 0x35e0cf, 7, 0.3, -6, y + 0.6, 4.2); addGlow(refl, 0x35e0cf, 7, 0.3, 2, y + 0.6, 4.2);
    [[-8.4, -0.4], [-8.9, -4.6], [-3.5, -6]].forEach(([x, z], i) => tree(x, y, z, 1.25 + i * 0.1));
    B.add(rbox(4.6, 0.6, 0.8, 0.14), mGreen, [-5.5, y + 0.3, 0.3]); B.add(rbox(0.8, 0.6, 5, 0.14), mGreen, [-10.3, y + 0.3, -3]);
    // pergola
    for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) B.add(new THREE.BoxGeometry(0.12, 2.5, 0.12), mBronze, [-4.4 + i * 4.6, y + 1.25, -1.2 - j * 3.4]);
    for (let i = 0; i < 9; i++) B.add(new THREE.BoxGeometry(0.06, 0.16, 4.2), mBronze, [-4.6 + i * 0.625, y + 2.58, -2.9]);
    B.add(new THREE.BoxGeometry(5.2, 0.14, 0.1), mBronze, [-2.1, y + 2.44, -1.2]); B.add(new THREE.BoxGeometry(5.2, 0.14, 0.1), mBronze, [-2.1, y + 2.44, -4.6]);
    B.add(rbox(2.6, 0.4, 0.9, 0.12), mWhite, [-2.1, y + 0.25, -2.9]);
    addGlow(refl, 0xffc47a, 6, 0.45, -2.1, y + 1.6, -2.9);
    // lantern: the "manara" that crowns the lift core
    const lx = 5.4, lz = -3.4;
    B.add(rbox(5.2, 3.4, 5.2, 0.12), mSlab, [lx, y + 1.7, lz]);
    B.add(rbox(4.4, 3.2, 4.4, 0.1), mWarmSoft, [lx, y + 5.0, lz]);
    for (let i = 0; i < 9; i++) for (const s of [-1, 1]) {
      B.add(new THREE.BoxGeometry(0.16, 3.4, 0.2), mSlab, [lx - 2.2 + i * 0.55, y + 5.0, lz + s * 2.25]);
      B.add(new THREE.BoxGeometry(0.2, 3.4, 0.16), mSlab, [lx + s * 2.25, y + 5.0, lz - 2.2 + i * 0.55]);
    }
    B.add(rbox(5.4, 0.3, 5.4, 0.08), mSlab, [lx, y + 6.8, lz]);
    addGlow(refl, 0xffb866, 16, 0.5, lx, y + 5.0, lz); addGlow(refl, 0xffb866, 34, 0.14, lx, y + 5.0, lz);
  }
  B.build(refl);

  /* ---------- palms ---------- */
  const palmSpots = [[-4.6, 13.2, 1], [4.6, 13.2, 1.08], [-4.9, 20.6, 0.94], [4.9, 20.6, 1.02], [-16.5, 11, 1.1], [16.8, 11.5, 0.96], [-19, 23, 1.05], [19.5, 24, 1.12], [-27, 15, 0.9], [27.5, 16, 0.98], [-30, 29.5, 1.0], [30, 29.5, 1.06], [-10, 29.6, 0.92], [10, 29.6, 0.97]];
  {
    const frondTex = ctex(1024, 256, (x, w, h) => {
      x.clearRect(0, 0, w, h); x.lineCap = 'round';
      for (let i = 0; i < 52; i++) {
        const t = i / 51, px = 20 + t * (w - 110), len = 118 * Math.pow(Math.sin(Math.PI * Math.pow(t, 0.62)), 0.7) + 6;
        const g = 118 + Math.round(34 * Math.sin(i * 1.7));
        x.strokeStyle = `rgb(${78 + (i % 3) * 8},${g},${62 + (i % 4) * 6})`; x.lineWidth = 8.5;
        for (const s of [-1, 1]) { x.beginPath(); x.moveTo(px, h / 2); x.quadraticCurveTo(px + len * 0.35, h / 2 + s * len * 0.55, px + len * 0.75, h / 2 + s * len); x.stroke(); }
      }
      x.strokeStyle = '#7a6a40'; x.lineWidth = 7; x.beginPath(); x.moveTo(0, h / 2); x.lineTo(w - 60, h / 2); x.stroke();
    });
    const mFrond = new THREE.MeshStandardMaterial({ map: frondTex, alphaTest: 0.3, side: THREE.DoubleSide, roughness: 0.8, color: 0xb9c9a4 });
    const mTrunk = new THREE.MeshStandardMaterial({ color: 0x6b5a48, roughness: 1, map: ctex(64, 256, (x, w, h) => { for (let i = 0; i < 26; i++) { x.fillStyle = i % 2 ? '#9c8468' : '#6f5c47'; x.fillRect(0, i * 10, w, 10); } x.fillStyle = 'rgba(0,0,0,.18)'; for (let i = 0; i < 60; i++) x.fillRect(Math.random() * w, Math.random() * h, 3, 12); }) });
    const frond = (L, Wd) => {
      const g = new Geo(), n = 12, pt = (s) => [L * s * (1 - 0.2 * s * s), L * (0.42 * s - 1.0 * s * s * (0.6 + 0.4 * s)), 0];
      for (let i = 0; i < n; i++) {
        const s0 = i / n, s1 = (i + 1) / n, a = pt(s0), b = pt(s1);
        for (const sd of [-1, 1]) {
          const a2 = [a[0], a[1] - 0.16 * Wd, sd * Wd / 2], b2 = [b[0], b[1] - 0.16 * Wd, sd * Wd / 2];
          const nn = [0, 1, 0];
          if (sd > 0) g.quad(a, b, b2, a2, nn, nn, nn, nn, [s0, 0.5], [s1, 0.5], [s1, 1], [s0, 1]);
          else g.quad(a, a2, b2, b, nn, nn, nn, nn, [s0, 0.5], [s0, 0], [s1, 0], [s1, 0.5]);
        }
      }
      const out = g.build(); out.computeVertexNormals(); return out;
    };
    const PB = new Batch(), dummy = new THREE.MeshBasicMaterial();
    const R2 = rng(77);
    for (let i = 0; i < 30; i++) {
      const tier = i < 9 ? 0 : i < 21 ? 1 : 2;
      const pitch = tier === 0 ? 0.75 + R2() * 0.45 : tier === 1 ? 0.25 + R2() * 0.35 : -0.15 - R2() * 0.3;
      PB.add(frond(3.9 + R2() * 0.8 - tier * 0.3, 0.92), dummy, [0, 0, 0], [0, (i * 2.399) + R2() * 0.3, pitch]);
    }
    const crownGeo = PB.build(new THREE.Group())[0].geometry;
    const H = 8.2, tg = new THREE.CylinderGeometry(0.16, 0.27, H, 10, 14, true); tg.translate(0, H / 2, 0);
    const tp = tg.attributes.position;
    for (let i = 0; i < tp.count; i++) { const yy = tp.getY(i) / H; tp.setX(i, tp.getX(i) * (1 + 0.5 * Math.pow(1 - yy, 6)) + 0.85 * yy * yy); tp.setZ(i, tp.getZ(i) * (1 + 0.5 * Math.pow(1 - yy, 6))); }
    tg.computeVertexNormals();
    const tb = new Batch(); tb.add(tg, dummy); tb.add(new THREE.SphereGeometry(0.34, 10, 8), dummy, [0.85, H - 0.05, 0], [0, 0, 0], [1, 1.5, 1]);
    const trunkGeo = tb.build(new THREE.Group())[0].geometry;
    const crown = new THREE.InstancedMesh(crownGeo, mFrond, palmSpots.length), trunk = new THREE.InstancedMesh(trunkGeo, mTrunk, palmSpots.length);
    palmSpots.forEach(([x, z, s], i) => {
      const ry = R() * 6.28; E.set(0, ry, 0); Q.setFromEuler(E);
      M.compose(P.set(x, 0, z), Q, S.set(s, s, s)); trunk.setMatrixAt(i, M);
      P.set(0.85, H + 0.2, 0).multiplyScalar(s).applyQuaternion(Q).add(new THREE.Vector3(x, 0, z));
      M.compose(P, Q, S.set(s, s, s)); crown.setMatrixAt(i, M);
      if (i < 8) addGlow(refl, 0xffc47a, 2.6, 0.5, x + 0.5, 0.35, z + 0.5);
    });
    crown.frustumCulled = trunk.frustumCulled = false;
    refl.add(trunk, crown);
  }

  /* ---------- street lamps ---------- */
  const L2 = new Batch();
  const lampSpots = [[-40, 32.4], [-23.5, 32.4], [14, 32.4], [38, 32.4], [-66, 32.4], [66, 32.4], [-30, 45.6], [-4, 45.6], [50, 45.6], [-58, 45.6], [84, 45.6]];
  lampSpots.forEach(([x, z]) => {
    const s = z < 40 ? 1 : -1;
    L2.add(new THREE.CylinderGeometry(0.06, 0.09, 7.4, 8), mDark, [x, 3.7, z]);
    L2.add(tube([[x, 7.3, z], [x, 7.75, z + s * 0.5], [x, 7.8, z + s * 1.7]], 0.05, 10, 6), mDark);
    L2.add(rbox(0.3, 0.08, 0.7, 0.03), mWarmE, [x, 7.72, z + s * 1.9]);
    addGlow(refl, 0xffc98a, 2.6, 0.8, x, 7.66, z + s * 1.9);
  });
  L2.build(refl);

  /* ---------- ground, plaza, pools, road ---------- */
  const mirror = refl.clone(true); mirror.scale.y = -1; mirror.name = 'reflection'; root.add(mirror);
  // the hero home is a real apartment, so its three painted windows step aside (the reflection keeps them)
  const heroIdx = [];
  wins.forEach((w, i) => { if (w.hero) { heroIdx.push(i); winMesh.setMatrixAt(i, M.makeScale(0, 0, 0)); } });
  winMesh.instanceMatrix.needsUpdate = true;
  const pick = new THREE.Mesh(new THREE.PlaneGeometry(10.8, PLAN.WINH), new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false }));
  pick.position.set(-1.8, YH + PLAN.WINH / 2, PLAN.WZ + 0.02); pick.userData.unit = units.find((u) => u.id === ctx.hero); root.add(pick);

  const mGround = new THREE.MeshLambertMaterial({ color: 0x141d33 });
  {
    const sh = new THREE.Shape(); sh.moveTo(-2600, -430); sh.lineTo(2600, -430); sh.lineTo(2600, 2600); sh.lineTo(-2600, 2600); sh.closePath();
    const hole = new THREE.Path(); hole.moveTo(-34, -31); hole.lineTo(-34, 14); hole.lineTo(34, 14); hole.lineTo(34, -31); hole.closePath(); sh.holes.push(hole);
    const g = new THREE.Mesh(new THREE.ShapeGeometry(sh), mGround); g.rotation.x = -Math.PI / 2; root.add(g);
    dayFns.push((d) => mGround.color.setHex(0x141d33).lerp(new THREE.Color(0xb7a686), d));
    const pav = ctex(512, 512, (x, w) => {
      x.fillStyle = '#8f8676'; x.fillRect(0, 0, w, w);
      for (let i = 0; i < 4; i++) for (let j = 0; j < 8; j++) { const v = 128 + Math.round((Math.sin(i * 5.1 + j * 3.3) * 0.5 + 0.5) * 22); x.fillStyle = `rgb(${v + 14},${v + 6},${v - 8})`; x.fillRect(i * 128 + 2 + (j % 2) * 64 - 64, j * 64 + 2, 124, 60); x.fillRect(i * 128 + 2 + (j % 2) * 64 - 64 + 512, j * 64 + 2, 124, 60); }
    }, { repeat: [0.25, 0.25] });
    const mPlaza = new THREE.MeshStandardMaterial({ map: pav, color: 0x8c93a6, roughness: 0.26, metalness: 0.1, transparent: true, opacity: 0.8 });
    const ps = new THREE.Shape(); ps.moveTo(-34, -31); ps.lineTo(34, -31); ps.lineTo(34, 14); ps.lineTo(-34, 14); ps.closePath();
    const pools = [[-13.2, -4.4], [4.4, 13.2]];
    pools.forEach(([a, b]) => { const h = new THREE.Path(); h.moveTo(a, -19.6); h.lineTo(a, -12.6); h.lineTo(b, -12.6); h.lineTo(b, -19.6); h.closePath(); ps.holes.push(h); });
    const plaza = new THREE.Mesh(new THREE.ShapeGeometry(ps), mPlaza); plaza.rotation.x = -Math.PI / 2; plaza.position.y = 0.01; plaza.renderOrder = 2; root.add(plaza);
    const mWater = new THREE.MeshStandardMaterial({ color: 0x0c3140, roughness: 0.03, metalness: 0.3, transparent: true, opacity: 0.4 });
    const PBt = new Batch();
    pools.forEach(([a, b]) => {
      const cx = (a + b) / 2, w = b - a;
      const wm = new THREE.Mesh(new THREE.PlaneGeometry(w, 7), mWater); wm.rotation.x = -Math.PI / 2; wm.position.set(cx, -0.04, 16.1); wm.renderOrder = 2; root.add(wm);
      PBt.add(rbox(w + 0.5, 0.2, 0.28, 0.03), mStone, [cx, 0.06, 12.5]); PBt.add(rbox(w + 0.5, 0.2, 0.28, 0.03), mStone, [cx, 0.06, 19.7]);
      PBt.add(rbox(0.28, 0.2, 7.3, 0.03), mStone, [a - 0.1, 0.06, 16.1]); PBt.add(rbox(0.28, 0.2, 7.3, 0.03), mStone, [b + 0.1, 0.06, 16.1]);
      PBt.add(new THREE.BoxGeometry(w - 0.2, 0.03, 0.05), mTealE, [cx, -0.02, 12.72]); PBt.add(new THREE.BoxGeometry(w - 0.2, 0.03, 0.05), mTealE, [cx, -0.02, 19.48]);
      addGlow(root, 0x35e0cf, 9, 0.16, cx, 0.3, 16.1);
    });
    // low planting beds along the plaza edges and the sign plinth
    [[-24, 22, 9, 3.2], [24, 22, 9, 3.2], [-25.5, 11, 6, 9], [25.5, 11, 6, 9]].forEach(([x, z, w, d]) => { PBt.add(rbox(w, 0.42, d, 0.05), mStone, [x, 0.21, z]); PBt.add(rbox(w - 0.3, 0.5, d - 0.3, 0.2), mGreen, [x, 0.55, z]); });
    const drawSign = (x, w, h) => {
      x.fillStyle = '#17120d'; x.fillRect(0, 0, w, h);
      x.fillStyle = '#ffd9a0'; x.textAlign = 'center'; x.textBaseline = 'middle';
      x.font = '600 92px Outfit, "Century Gothic", sans-serif';
      const t = 'MANARA HEIGHTS'; let px = 78; const sp = (w - 156) / (t.length - 1);
      x.textAlign = 'center'; for (const ch of t) { x.fillText(ch, px, 108); px += sp; }
      x.font = '400 34px Outfit, sans-serif'; x.fillStyle = '#7fe3d6'; x.fillText('A L   K H U W A I R   ·   M U S C A T', w / 2, 196);
    };
    const sign = ctex(1024, 256, drawSign);
    if (ctx.fonts) ctx.fonts.then(() => { drawSign(sign.image.getContext('2d'), 1024, 256); sign.needsUpdate = true; ctx.dirty(); });
    PBt.add(rbox(9.6, 2.3, 0.6, 0.06), mStone, [-15.5, 1.15, 29.2]);
    PBt.add(new THREE.PlaneGeometry(9.0, 1.9), new THREE.MeshBasicMaterial({ map: sign, color: new THREE.Color(1.5, 1.5, 1.5) }), [-15.5, 1.2, 29.52]);
    addGlow(root, 0xffc47a, 12, 0.22, -15.5, 1.4, 30.4);
    // road
    const road = ctex(256, 256, (x, w) => {
      x.fillStyle = '#20232b'; x.fillRect(0, 0, w, w);
      x.fillStyle = '#c9c4b4'; x.fillRect(0, 10, w, 4); x.fillRect(0, w - 14, w, 4);
      x.fillStyle = '#e7d9a8'; x.fillRect(20, w / 2 - 2, 90, 4);
    }, { repeat: [50, 1] });
    const mRoad = new THREE.MeshStandardMaterial({ map: road, roughness: 0.42, color: 0x9aa0b4 });
    PBt.add(new THREE.PlaneGeometry(700, 10.4), mRoad, [0, 0.03, 39], [-Math.PI / 2, 0, 0]);
    PBt.add(rbox(700, 0.16, 2.2, 0.03, 1), mStone, [0, 0.07, 32.6]); PBt.add(rbox(700, 0.16, 2.2, 0.03, 1), mStone, [0, 0.07, 45.4]);
    PBt.build(root);
    lampSpots.forEach(([x, z]) => {
      const s = z < 40 ? 1 : -1, d = new THREE.Mesh(new THREE.PlaneGeometry(15, 15), new THREE.MeshBasicMaterial({ map: glowTex(), color: 0xffb46a, transparent: true, opacity: 0.2, blending: THREE.AdditiveBlending, depthWrite: false }));
      d.rotation.x = -Math.PI / 2; d.position.set(x, 0.06, z + s * 1.9); d.renderOrder = 4; root.add(d); glows.push(d); d.userData.base = 0.2;
    });
  }

  /* ---------- traffic as long-exposure light trails ---------- */
  const cars = [];
  {
    const trail = ctex(256, 16, (x, w, h) => { const g = x.createLinearGradient(0, 0, w, 0); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(0.75, 'rgba(255,255,255,.55)'); g.addColorStop(0.97, 'rgba(255,255,255,1)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 5, w, 6); });
    for (let i = 0; i < 9; i++) {
      const g = new THREE.Group(), dir = i % 2 ? -1 : 1, red = dir < 0;
      for (const sd of [-0.62, 0.62]) {
        const m = new THREE.Mesh(new THREE.PlaneGeometry(26, 0.5), new THREE.MeshBasicMaterial({ map: trail, color: red ? 0xff3a2a : 0xffe6c0, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
        m.rotation.x = -Math.PI / 2; m.position.set(-13, 0.62, sd); g.add(m); glows.push(m); m.userData.base = 0.85;
        addGlow(g, red ? 0xff3a2a : 0xfff1d0, red ? 1.0 : 1.5, 0.9, 0, 0.64, sd);
      }
      if (!red) addGlow(g, 0xfff1d0, 8, 0.16, 5, 0.3, 0);
      g.scale.x = dir; g.position.set(-190 + R() * 380, 0, dir > 0 ? 41.4 : 36.6); g.userData = { v: dir * (11 + R() * 7) };
      root.add(g); cars.push(g);
    }
  }

  /* ---------- the city, mountains, sea, sky ---------- */
  const sunDir = new THREE.Vector3(0.42, 0.6, 0.68).normalize();
  {
    const list = [];
    for (let gx = -24; gx <= 24; gx++) for (let gz = -22; gz <= 11; gz++) {
      const cx = gx * 37 + (R() - 0.5) * 13, cz = gz * 37 + (R() - 0.5) * 13, dist = Math.hypot(cx, cz);
      if (Math.abs(cx) < 86 && cz > -60 && cz < 138) continue;
      if (cz > 28 && cz < 52) continue;
      if (dist > 880 || cz > 400) continue;
      const n = R() < 0.5 ? 2 : 1;
      for (let i = 0; i < n; i++) {
        const w = 10 + R() * 14, d = 9 + R() * 12, r = R();
        const h = r < 0.78 ? 5.5 + R() * 7 : r < 0.955 || dist < 230 ? 13 + R() * 11 : 28 + R() * 24;
        const tone = 0.8 + R() * 0.35;
        list.push({ x: cx + (i ? (R() - 0.5) * 20 : 0), z: cz + (i ? (R() - 0.5) * 20 : 0), w, d, h, t: [tone, tone * (0.95 + R() * 0.08), tone * (0.86 + R() * 0.12)] });
      }
    }
    const bg = new THREE.BoxGeometry(1, 1, 1); bg.translate(0, 0.5, 0);
    const tint = new Float32Array(list.length * 3);
    const cityMat = new THREE.ShaderMaterial({ vertexShader: CITY_VS, fragmentShader: CITY_FS, fog: true, uniforms: THREE.UniformsUtils.merge([THREE.UniformsLib.fog, { uDay: { value: 0 }, uSun: { value: sunDir } }]) });
    cityMat.uniforms.uDay = uDay;
    const city = new THREE.InstancedMesh(bg, cityMat, list.length);
    list.forEach((b, i) => { M.compose(P.set(b.x, 0, b.z), Q.identity(), S.set(b.w, b.h, b.d)); city.setMatrixAt(i, M); tint.set(b.t, i * 3); });
    bg.setAttribute('aTint', new THREE.InstancedBufferAttribute(tint, 3));
    city.frustumCulled = false; root.add(city);
    // a neighbourhood mosque, seen from the balcony
    const mb = new Batch(), mMosq = new THREE.MeshStandardMaterial({ color: 0xe9e4d8, roughness: 0.8, emissive: 0xffd9a0, emissiveIntensity: 0.05 });
    const mx = 96, mz = 150;
    mb.add(new THREE.BoxGeometry(34, 9, 26), mMosq, [mx, 4.5, mz]);
    mb.add(new THREE.SphereGeometry(8, 28, 14, 0, Math.PI * 2, 0, Math.PI / 2), mMosq, [mx, 9, mz], [0, 0, 0], [1, 1.15, 1]);
    for (const s of [-1, 1]) { mb.add(new THREE.CylinderGeometry(1.3, 1.6, 30, 12), mMosq, [mx + s * 21, 15, mz + 10]); mb.add(new THREE.CylinderGeometry(1.9, 1.9, 1, 12), mMosq, [mx + s * 21, 24, mz + 10]); mb.add(new THREE.ConeGeometry(1.5, 6, 12), mMosq, [mx + s * 21, 33, mz + 10]); addGlow(root, 0xbff5e6, 14, 0.5, mx + s * 21, 25.5, mz + 10); }
    mb.build(root);
    addGlow(root, 0xffd9a0, 40, 0.16, mx, 12, mz + 6);
    // street lights as points along a loose grid of roads
    const pts = [], cols = [], cA = new THREE.Color();
    const street = (x0, z0, x1, z1, gap) => { const len = Math.hypot(x1 - x0, z1 - z0), n = Math.floor(len / gap); for (let i = 0; i <= n; i++) { const t = i / n, x = x0 + (x1 - x0) * t, z = z0 + (z1 - z0) * t; if (Math.abs(x) < 50 && z > -30 && z < 30) continue; pts.push(x, 5 + R() * 2, z); cA.setHSL(0.08 + R() * 0.05, 0.9, 0.55 + R() * 0.2); if (R() < 0.12) cA.setHSL(0.5, 0.5, 0.75); cols.push(cA.r, cA.g, cA.b); } };
    for (let i = -9; i <= 9; i++) { street(-900, i * 92 + 30, 900, i * 92 + 30 + (R() - 0.5) * 60, 26); street(i * 92 + 20, -800, i * 92 + 20 + (R() - 0.5) * 80, 410, 26); }
    street(-900, 39, 900, 39, 24);
    street(-84, 64, 84, 66, 15); street(-80, 92, 84, 100, 17); street(-20, 60, -34, 132, 16); street(48, 60, 60, 132, 16);
    for (let i = 0; i < 1300; i++) { const a = R() * 6.28, d = 90 + R() * R() * 800; const x = Math.cos(a) * d, z = Math.sin(a) * d; if (z > 410) continue; pts.push(x, 2 + R() * 12, z); cA.setHSL(0.07 + R() * 0.07, 0.85, 0.5 + R() * 0.3); cols.push(cA.r, cA.g, cA.b); }
    const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3)); pg.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3));
    const pm = new THREE.PointsMaterial({ size: ctx.phone ? 2.4 : 3.2, sizeAttenuation: false, vertexColors: true, map: glowTex(), transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending, depthWrite: false });
    const cityPts = new THREE.Points(pg, pm); cityPts.frustumCulled = false; root.add(cityPts);
    dayFns.push((d) => { pm.opacity = 0.95 * (1 - d); cityPts.visible = d < 0.98; });
    {
      const idx = []; for (let i = 0; i < pts.length / 3; i++) { const dd = Math.hypot(pts[i * 3], pts[i * 3 + 2]); if (dd < 520 && pts[i * 3 + 1] < 7.5) idx.push(i); }
      const dg = new THREE.PlaneGeometry(1, 1); dg.rotateX(-Math.PI / 2);
      const dm = new THREE.MeshBasicMaterial({ map: glowTex(), color: 0xffa860, transparent: true, opacity: 0.3, blending: THREE.AdditiveBlending, depthWrite: false });
      const pools = new THREE.InstancedMesh(dg, dm, idx.length);
      idx.forEach((k, i) => { M.compose(P.set(pts[k * 3], 0.2, pts[k * 3 + 2]), Q.identity(), S.set(34, 1, 34)); pools.setMatrixAt(i, M); });
      pools.frustumCulled = false; pools.renderOrder = 3; root.add(pools);
      dayFns.push((d) => { dm.opacity = 0.3 * (1 - d); pools.visible = d < 0.98; });
    }

    // mountains: layered ridgelines behind the building; the sea lies in front
    const ridge = (Rr, hMax, seed, hexN, hexD) => {
      const g = new Geo(), r3 = rng(seed), n = 520, ph1 = r3() * 9, ph2 = r3() * 9, ph3 = r3() * 9;
      const hAt = (a) => {
        const env = Math.pow(clamp(Math.sin((a - Math.PI * 0.97) / (Math.PI * 1.06) * Math.PI), 0, 1), 0.55);
        let f = 0.5 + 0.26 * Math.sin(a * 5 + ph1) + 0.15 * Math.sin(a * 13 + ph2) + 0.08 * Math.sin(a * 31 + ph3);
        f += 0.045 * Math.abs(Math.sin(a * 71 + ph1)) + 0.03 * Math.abs(Math.sin(a * 163 + ph2)) + 0.015 * Math.sin(a * 397 + ph3);
        return 6 + hMax * env * clamp(f, 0.08, 1);
      };
      for (let i = 0; i < n; i++) {
        const a0 = Math.PI * 0.93 + (Math.PI * 1.14) * (i / n), a1 = Math.PI * 0.93 + (Math.PI * 1.14) * ((i + 1) / n);
        const A = [Math.cos(a0) * Rr, Math.sin(a0) * Rr], Bp = [Math.cos(a1) * Rr, Math.sin(a1) * Rr];
        g.quad([A[0], -4, A[1]], [Bp[0], -4, Bp[1]], [Bp[0], hAt(a1), Bp[1]], [A[0], hAt(a0), A[1]], [0, 0, 1]);
      }
      const m = new THREE.MeshBasicMaterial({ color: hexN, side: THREE.DoubleSide });
      root.add(new THREE.Mesh(g.build(), m));
      dayFns.push((d) => m.color.setHex(hexN).lerp(new THREE.Color(hexD), d));
    };
    ridge(1650, 420, 3, 0x0d1730, 0x9a8e86); ridge(1250, 300, 5, 0x0a1226, 0x8a7868); ridge(900, 190, 8, 0x070d1c, 0x7a6450);
    const mSea = new THREE.MeshStandardMaterial({ color: 0x0b2038, roughness: 0.22, metalness: 0.55 });
    const sea = new THREE.Mesh(new THREE.PlaneGeometry(5200, 2200), mSea); sea.rotation.x = -Math.PI / 2; sea.position.set(0, 0.2, 1530); root.add(sea);
    dayFns.push((d) => mSea.color.setHex(0x0b2038).lerp(new THREE.Color(0x2d6f96), d));
  }
  const skyMat = new THREE.ShaderMaterial({ vertexShader: SKY_VS, fragmentShader: SKY_FS, side: THREE.BackSide, depthWrite: false, depthTest: true, uniforms: { uDay, uGlow: { value: new THREE.Vector3(-0.62, 0, -0.78).normalize() } } });
  const sky = new THREE.Mesh(new THREE.SphereGeometry(100, 40, 20), skyMat); sky.frustumCulled = false; sky.renderOrder = -10; root.add(sky);
  let starMat, moon;
  {
    const sp = [], sc = [], n = 1400;
    for (let i = 0; i < n; i++) { const u = R() * 2 - 1, a = R() * 6.283, y = Math.abs(u) * 0.96 + 0.04, rr = Math.sqrt(1 - y * y); sp.push(Math.cos(a) * rr * 3000, y * 3000, Math.sin(a) * rr * 3000); const b = 0.35 + Math.pow(R(), 3) * 0.65; sc.push(b, b, b * (0.9 + R() * 0.2)); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(sp, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(sc, 3));
    starMat = new THREE.PointsMaterial({ size: 2.1, sizeAttenuation: false, vertexColors: true, map: glowTex(), transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
    const stars = new THREE.Points(g, starMat); stars.frustumCulled = false; stars.renderOrder = -9; root.add(stars);
    const mt = ctex(128, 128, (x, w) => { x.clearRect(0, 0, w, w); x.fillStyle = '#fff6e0'; x.beginPath(); x.arc(64, 64, 44, 0, 7); x.fill(); x.globalCompositeOperation = 'destination-out'; x.beginPath(); x.arc(84, 54, 42, 0, 7); x.fill(); });
    moon = new THREE.Sprite(new THREE.SpriteMaterial({ map: mt, transparent: true, fog: false, depthWrite: false, color: new THREE.Color(1.6, 1.6, 1.6) }));
    moon.position.set(2073, 607, 1619); moon.scale.set(150, 150, 1); moon.renderOrder = -8; root.add(moon);
    const mg = addGlow(root, 0xbfd8ff, 620, 0.2, 2073, 607, 1619); mg.renderOrder = -8;
    dayFns.push((d) => { starMat.opacity = 0.9 * (1 - d); moon.material.opacity = 1 - d; });
  }

  /* ---------- lights that belong to the place ---------- */
  const lobbyLight = new THREE.PointLight(0xffb873, 150, 17, 1.8); lobbyLight.position.set(0, 3.9, 9.6); scene.add(lobbyLight);

  /* ---------- api ---------- */
  let tw = 0, any = true;
  const api = {
    root, refl, mirror, winMesh, pick, wins, sky, skyU, sunDir, lobbyLight,
    setHighlight(unit) {
      let ch = false;
      wins.forEach((w, i) => { const v = unit && w.unit === unit ? 1 : 0; if (aHi[i] !== v) { aHi[i] = v; ch = true; } });
      if (ch) hiAttr.needsUpdate = true; return ch;
    },
    setHeroLit(living, bedroom) {
      heroIdx.forEach((i) => { target[i] = wins[i].k === 1 ? bedroom : living; }); any = true;
    },
    setDay(d) {
      dayFns.forEach((f) => f(d));
      glows.forEach((s) => { s.material.opacity = s.userData.base * (1 - 0.92 * d); });
      skyU.uZen.value.setRGB(0.05, 0.1, 0.26).lerp(new THREE.Color(0.3, 0.5, 0.9), d);
      skyU.uHor.value.setRGB(0.2, 0.3, 0.5).lerp(new THREE.Color(0.8, 0.88, 0.95), d);
      lobbyLight.intensity = 150 * (1 - 0.9 * d);
    },
    // returns true while something is still changing
    update(dt, still) {
      let moving = false;
      if (!still) {
        tw -= dt;
        if (tw <= 0 && twinklers.length) { tw = 1.6 + R() * 2.6; const i = twinklers[Math.floor(R() * twinklers.length)]; target[i] = target[i] > 0.1 ? 0 : 0.75 + R() * 0.25; any = true; }
        cars.forEach((c) => { c.position.x += c.userData.v * dt; if (c.position.x > 190) c.position.x = -190; if (c.position.x < -190) c.position.x = 190; });
        moving = true;
      }
      if (any) {
        any = false;
        for (let i = 0; i < N; i++) { const d = target[i] - aLit[i]; if (Math.abs(d) > 0.002) { aLit[i] += d * Math.min(1, dt * (still ? 60 : 1.6)); any = true; } else aLit[i] = target[i]; }
        litAttr.needsUpdate = true; moving = true;
      }
      return moving;
    },
  };
  return api;
}
