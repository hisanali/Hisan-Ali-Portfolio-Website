// Tannour: the street, the dining room and the open kitchen, all built in code.
import { THREE, clamp, lerp, rng, ctex, mottle, glow, glowTex, blob, pool, rbox, lathe, smooth, tube, Batch, splitFaces, archPath } from '/templates/tannour-table/demo/kit.js';
import { buildDish, plate } from '/templates/tannour-table/demo/dish.js';

// world layout (metres). The street is +z, the restaurant runs into -z.
export const L = {
  wallZ: 0, wallT: 0.6, wallH: 4.4, doorHW: 0.8, doorSpring: 2.7, doorApex: 3.22,
  roomX: 4.5, ceil: 3.8, passZ: -8.6, passT: 0.3, passHW: 1.5, passSpring: 2.55, passApex: 3.2, backZ: -17.2,
  top: 1.05, counterZ: -12, counterD: 0.9, counterHL: 3.35, seatZ: -11.12, seatGap: 0.64,
  tz: -16.05, plinthH: 0.62, domeR: 0.95, domeH: 1.2,
  plate: [0, 1.05, -11.84],
};
export const seatX = (i) => (i - 4.5) * L.seatGap;

const col = (h) => new THREE.Color(h);
// cut a pointed-arch opening up from the base line of a wall outline (one contour, so no face is left lying on the floor)
function notch(shape, hw, spring, apex, n) { const P = archPath(new THREE.Path(), hw, spring, apex, n, 0); shape.lineTo(-hw, 0); P.slice(2).reverse().forEach((q) => shape.lineTo(q[0], q[1])); shape.lineTo(hw, 0); }
const std = (o) => new THREE.MeshStandardMaterial(o);

/* ---------------- textures ---------------- */
function noiseLines(x, w, h, n, c, a, seed, len = 60, vert = false) {
  const r = rng(seed); x.strokeStyle = c;
  for (let i = 0; i < n; i++) { x.globalAlpha = a * (0.3 + r() * 0.7); x.lineWidth = 0.5 + r() * 1.5; x.beginPath(); const px = r() * w, py = r() * h; x.moveTo(px, py); x.lineTo(px + (vert ? (r() - 0.5) * 4 : len * (0.4 + r())), py + (vert ? len * (0.4 + r()) : (r() - 0.5) * 4)); x.stroke(); }
  x.globalAlpha = 1;
}
function drawSign(x, w, h) {
  x.clearRect(0, 0, w, h); x.fillStyle = '#e9c27a'; x.textAlign = 'center'; x.textBaseline = 'middle';
  x.font = '400 150px Gloock, "Times New Roman", serif'; x.fillText('TANNOUR', w / 2, h * 0.36);
  x.font = '600 120px "Markazi Text", "Times New Roman", serif'; x.fillText('تنّور', w / 2, h * 0.76);
  x.fillRect(w * 0.3, h * 0.565, w * 0.4, 3);
}
const T = {
  plasterExt: () => ctex(512, 512, (x, w, h) => {
    x.fillStyle = '#c4a47c'; x.fillRect(0, 0, w, h);
    mottle(x, w, h, ['rgba(150,118,84,A)', 'rgba(222,198,160,A)', 'rgba(176,140,100,A)'], 260, 20, 90, 0.42, 3);
    mottle(x, w, h, ['rgba(110,86,60,A)', 'rgba(240,220,186,A)'], 900, 1, 4, 0.5, 5);
    noiseLines(x, w, h, 80, 'rgba(120,92,60,1)', 0.12, 7, 18, true);
  }, { repeat: [0.42, 0.42] }),
  plasterInt: () => ctex(512, 512, (x, w, h) => {
    x.fillStyle = '#5a4133'; x.fillRect(0, 0, w, h);
    mottle(x, w, h, ['rgba(40,28,22,A)', 'rgba(110,80,62,A)', 'rgba(70,50,40,A)'], 300, 20, 90, 0.45, 13);
    mottle(x, w, h, ['rgba(30,20,16,A)', 'rgba(140,110,90,A)'], 700, 1, 4, 0.4, 15);
  }, { repeat: [0.42, 0.42] }),
  plasterKit: () => ctex(512, 512, (x, w, h) => {
    x.fillStyle = '#cdbb9f'; x.fillRect(0, 0, w, h);
    mottle(x, w, h, ['rgba(160,140,112,A)', 'rgba(232,218,196,A)'], 260, 20, 90, 0.4, 23);
    mottle(x, w, h, ['rgba(100,84,64,A)'], 500, 1, 3, 0.4, 25);
  }, { repeat: [0.42, 0.42] }),
  paving: () => ctex(1024, 1024, (x, w, h) => {
    x.fillStyle = '#3a342e'; x.fillRect(0, 0, w, h);
    const r = rng(31), rows = 8;
    for (let j = 0; j < rows; j++) {
      const y0 = (j / rows) * h, hh = h / rows; let px = -r() * 80;
      while (px < w) {
        const ww = 90 + r() * 110, v = 0.75 + r() * 0.25;
        x.fillStyle = `rgb(${Math.round(150 * v)},${Math.round(136 * v)},${Math.round(118 * v)})`;
        const draw = (ox) => { x.beginPath(); x.roundRect(px + 4 + ox, y0 + 4, ww - 8, hh - 8, 10); x.fill(); };
        draw(0); if (px + ww > w) draw(-w);
        px += ww;
      }
    }
    mottle(x, w, h, ['rgba(60,50,40,A)', 'rgba(190,176,156,A)'], 400, 10, 60, 0.3, 33);
  }, { repeat: [30, 20] }),
  stoneFloor: () => ctex(1024, 1024, (x, w, h) => {
    x.fillStyle = '#16120f'; x.fillRect(0, 0, w, h);
    const r = rng(41), n = 4, s = w / n;
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const v = 0.8 + r() * 0.3; x.fillStyle = `rgb(${Math.round(52 * v)},${Math.round(44 * v)},${Math.round(38 * v)})`; x.fillRect(i * s + 3, j * s + 3, s - 6, s - 6); }
    mottle(x, w, h, ['rgba(20,16,14,A)', 'rgba(90,76,64,A)'], 500, 10, 60, 0.35, 43);
    mottle(x, w, h, ['rgba(140,120,100,A)'], 1400, 1, 2.5, 0.3, 44);
  }, { repeat: [2.4, 2.4] }),
  terracotta: () => ctex(1024, 1024, (x, w, h) => {
    x.fillStyle = '#3c2418'; x.fillRect(0, 0, w, h);
    const r = rng(51), n = 6, s = w / n;
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
      const v = 0.78 + r() * 0.3, hue = r();
      x.fillStyle = `rgb(${Math.round((150 + hue * 30) * v)},${Math.round((74 + hue * 20) * v)},${Math.round(46 * v)})`;
      x.beginPath(); x.roundRect(i * s + 4, j * s + 4, s - 8, s - 8, 6); x.fill();
    }
    mottle(x, w, h, ['rgba(70,36,22,A)', 'rgba(200,120,80,A)'], 500, 10, 50, 0.3, 53);
  }, { repeat: [5, 5] }),
  tiles: () => ctex(1024, 1024, (x, w, h) => {
    x.fillStyle = '#d9d0bf'; x.fillRect(0, 0, w, h);
    const r = rng(61), n = 8, s = w / n;
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
      const v = 0.72 + r() * 0.42, hue = r(), px = i * s + 3 + (r() - 0.5) * 2, py = j * s + 3 + (r() - 0.5) * 2;
      const g = x.createRadialGradient(px + s * 0.5, py + s * 0.5, s * 0.1, px + s * 0.5, py + s * 0.5, s * 0.75);
      g.addColorStop(0, `rgb(${Math.round((30 + hue * 14) * v)},${Math.round((86 + hue * 10) * v)},${Math.round((78 - hue * 8) * v)})`);
      g.addColorStop(1, `rgb(${Math.round(16 * v)},${Math.round(50 * v)},${Math.round(46 * v)})`);
      x.fillStyle = g; x.beginPath(); x.roundRect(px, py, s - 6, s - 6, 5); x.fill();
      x.fillStyle = `rgba(190,240,225,${0.05 + r() * 0.07})`; x.beginPath(); x.ellipse(px + s * (0.3 + r() * 0.3), py + s * 0.32, s * 0.22, s * 0.08, -0.5, 0, 7); x.fill();
    }
    mottle(x, w, h, ['rgba(10,30,28,A)', 'rgba(120,180,160,A)'], 260, 4, 22, 0.08, 63);
  }, { repeat: [1.05, 1.05] }),
  wood: (base = '#4a2c1c', rep = [1, 1]) => ctex(512, 512, (x, w, h) => {
    x.fillStyle = base; x.fillRect(0, 0, w, h);
    const r = rng(71);
    for (let i = 0; i < 260; i++) { x.strokeStyle = `rgba(${r() > 0.5 ? '20,10,5' : '120,80,50'},${0.08 + r() * 0.14})`; x.lineWidth = 1 + r() * 3; x.beginPath(); const y = r() * h; x.moveTo(0, y); for (let k = 1; k <= 8; k++) x.lineTo((k / 8) * w, y + Math.sin(k * 0.9 + i) * 3 + (r() - 0.5) * 4); x.stroke(); }
  }, { repeat: rep }),
  door: () => ctex(512, 1024, (x, w, h) => {
    x.fillStyle = '#4b2a17'; x.fillRect(0, 0, w, h);
    noiseLines(x, w, h, 300, 'rgba(20,10,4,1)', 0.18, 81, 120, true);
    const panel = (px, py, pw, ph) => {
      x.fillStyle = 'rgba(20,10,4,.55)'; x.fillRect(px, py, pw, ph);
      x.fillStyle = '#5a341d'; x.fillRect(px + 10, py + 10, pw - 20, ph - 20);
      x.strokeStyle = 'rgba(16,8,4,.7)'; x.lineWidth = 4; const cx = px + pw / 2, cy = py + ph / 2, rr = Math.min(pw, ph) * 0.3;
      for (let k = 0; k < 8; k++) { const a = (k / 8) * Math.PI * 2; x.beginPath(); x.moveTo(cx, cy); x.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); x.stroke(); }
      x.beginPath(); x.arc(cx, cy, rr, 0, 7); x.stroke(); x.beginPath(); x.arc(cx, cy, rr * 0.5, 0, 7); x.stroke();
      x.fillStyle = 'rgba(255,200,140,.06)'; x.fillRect(px + 10, py + 10, pw - 20, 6);
    };
    panel(40, 60, w - 80, 300); panel(40, 400, w - 80, 300); panel(40, 740, w - 80, 220);
  }),
  lattice: (fill = '#5a341d') => ctex(256, 256, (x, w, h) => {
    x.clearRect(0, 0, w, h); x.fillStyle = fill;
    x.fillRect(0, 0, w, h);
    x.globalCompositeOperation = 'destination-out';
    const n = 4, s = w / n;
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
      const cx = i * s + s / 2, cy = j * s + s / 2;
      x.beginPath();
      for (let k = 0; k < 16; k++) { const a = (k / 16) * Math.PI * 2, rr = k % 2 ? s * 0.2 : s * 0.42; x.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); }
      x.closePath(); x.fill();
    }
    x.globalCompositeOperation = 'source-over';
  }, { repeat: [1, 1] }),
  rug: () => ctex(256, 1024, (x, w, h) => {
    x.fillStyle = '#6e1f1a'; x.fillRect(0, 0, w, h);
    x.fillStyle = '#1e2a3a'; x.fillRect(16, 16, w - 32, h - 32);
    x.fillStyle = '#8c2a20'; x.fillRect(30, 30, w - 60, h - 60);
    for (let y = 60; y < h - 60; y += 64) {
      x.fillStyle = '#e6d2ae'; x.beginPath(); x.moveTo(w / 2, y); x.lineTo(w / 2 + 40, y + 32); x.lineTo(w / 2, y + 64); x.lineTo(w / 2 - 40, y + 32); x.closePath(); x.fill();
      x.fillStyle = '#1e2a3a'; x.beginPath(); x.moveTo(w / 2, y + 12); x.lineTo(w / 2 + 24, y + 32); x.lineTo(w / 2, y + 52); x.lineTo(w / 2 - 24, y + 32); x.closePath(); x.fill();
      x.fillStyle = '#c48a3a'; x.fillRect(44, y + 28, 30, 8); x.fillRect(w - 74, y + 28, 30, 8);
    }
    mottle(x, w, h, ['rgba(0,0,0,A)', 'rgba(255,240,220,A)'], 300, 4, 20, 0.12, 91, false);
  }),
  reeded: () => ctex(512, 256, (x, w, h) => {
    for (let i = 0; i < w; i += 16) { const g = x.createLinearGradient(i, 0, i + 16, 0); g.addColorStop(0, '#5e2a18'); g.addColorStop(0.5, '#a5573a'); g.addColorStop(1, '#4a2012'); x.fillStyle = g; x.fillRect(i, 0, 16, h); }
    mottle(x, w, h, ['rgba(40,16,8,A)', 'rgba(200,120,80,A)'], 200, 6, 30, 0.2, 95);
  }, { repeat: [10, 1] }),
  sign: () => ctex(1024, 512, drawSign),
  smoke: () => ctex(128, 128, (x, w) => {
    mottle(x, w, w, ['rgba(255,255,255,A)'], 40, 10, 40, 0.5, 99, false);
    x.globalCompositeOperation = 'destination-in';
    const g = x.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2); g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.fillRect(0, 0, w, w);
  }),
  hammered: () => ctex(256, 256, (x, w, h) => {
    x.fillStyle = '#808080'; x.fillRect(0, 0, w, h);
    const r = rng(101); for (let i = 0; i < 260; i++) { const px = r() * w, py = r() * h, rr = 6 + r() * 10, g = x.createRadialGradient(px, py, 0, px, py, rr); g.addColorStop(0, 'rgba(40,40,40,.6)'); g.addColorStop(1, 'rgba(160,160,160,0)'); x.fillStyle = g; x.fillRect(px - rr, py - rr, rr * 2, rr * 2); }
  }, { srgb: false, repeat: [3, 2] }),
};

/* ---------------- sky ---------------- */
const SKY_VS = 'varying vec3 vDir; void main(){ vDir = position; vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.); gl_Position = p.xyww; }';
const SKY_FS = `
varying vec3 vDir;
float h1(vec3 p){ return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
float ridge(float a, float s){ return sin(a * 2.3 + s) * .5 + sin(a * 5.7 + s * 2.) * .25 + sin(a * 13.1 + s) * .12 + abs(sin(a * 27. + s * 3.)) * .07; }
void main(){
  vec3 d = normalize(vDir); float y = d.y, az = atan(d.x, -d.z);
  vec3 top = vec3(.012, .02, .055), mid = vec3(.03, .055, .13), hor = vec3(.16, .13, .17);
  vec3 c = mix(hor, mid, smoothstep(-.02, .22, y)); c = mix(c, top, smoothstep(.2, .75, y));
  c += vec3(.5, .22, .08) * exp(-max(y, 0.) * 16.) * .32;
  // stars
  vec3 sp = d * 180.; vec3 cell = floor(sp); float r = h1(cell);
  float st = step(.987, r) * smoothstep(.42, 0., length(fract(sp) - .5)) * smoothstep(.12, .4, y);
  c += vec3(.9, .92, 1.) * st * (.5 + r * 2.);
  // moon
  vec3 md = normalize(vec3(-.55, .42, -.72)); float mdot = dot(d, md);
  c += vec3(.55, .6, .8) * pow(max(mdot, 0.), 90.) * .5 + vec3(.25, .3, .45) * pow(max(mdot, 0.), 12.) * .12;
  float disc = smoothstep(.99955, .99975, mdot), bite = smoothstep(.99955, .99975, dot(d, normalize(md + vec3(.012, .006, .004))));
  c = mix(c, vec3(1.05, 1.0, .9), disc * (1. - bite));
  // the Hajar mountains behind the city: two layers of ridges
  float m1 = .2 + ridge(az, 1.3) * .07, m2 = .13 + ridge(az * 1.4, 4.1) * .055;
  float e1 = smoothstep(m1 + .002, m1 - .002, y), e2 = smoothstep(m2 + .002, m2 - .002, y);
  vec3 farM = mix(vec3(.045, .055, .1), vec3(.075, .07, .11), smoothstep(m1 - .06, m1, y));
  c = mix(c, farM, e1);
  vec3 nearM = mix(vec3(.02, .022, .04), vec3(.05, .045, .07), smoothstep(m2 - .05, m2, y));
  c = mix(c, nearM, e2);
  c += vec3(.4, .2, .08) * exp(-abs(y - .02) * 40.) * .25 * (1. - e2 * .5);
  gl_FragColor = vec4(c, 1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

/* ---------------- fire shaders ---------------- */
const NOISE = `
float hh(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hh(i), hh(i + vec2(1, 0)), f.x), mix(hh(i + vec2(0, 1)), hh(i + vec2(1, 1)), f.x), f.y); }
float fb(vec2 p){ return vn(p) * .55 + vn(p * 2.1 + 3.1) * .3 + vn(p * 4.3 + 7.7) * .15; }`;
// Embers are drawn without tone mapping so the reds stay deep and saturated instead of bleaching to cream.
const RAMP = `vec3 ramp(float g, float k){
  vec3 c = mix(vec3(.018, .011, .008) + vec3(.05, .02, .012) * k, vec3(.34, .028, .005), smoothstep(.1, .4, g));
  c = mix(c, vec3(.95, .2, .022), smoothstep(.38, .78, g));
  return mix(c, vec3(1., .58, .1), smoothstep(.82, 1.12, g)); }`;
const EMBER_FS = `uniform float uTime, uHeat, uCov; uniform vec2 uCen; varying vec3 vW; varying vec3 vN; ${NOISE} ${RAMP}
void main(){
  float hot = smoothstep(.72, .05, length(vW.xz - uCen));
  float n1 = fb(vW.xz * 9. + vW.y * 5.);
  float n2 = fb(vec2(vW.x + vW.z * .7, vW.y - vW.x * .5 + vW.z * .6) * 34. + vec2(uTime * .04, -uTime * .03));
  float seam = smoothstep(.06 + .1 * uCov, 0., abs(n2 - .5));
  float under = 1. - clamp(vN.y * .5 + .5, 0., 1.);
  float breathe = .8 + .2 * sin(uTime * 1.3 + vW.x * 9. + vW.z * 7.);
  float g = (seam * .95 + under * .45 + n1 * .35) * uCov * (.5 + hot * .65) * breathe * uHeat;
  gl_FragColor = vec4(ramp(g, n1), 1.);
  #include <colorspace_fragment>
}`;
// the bed of coals under everything: hottest in the middle, crusting over towards the walls
const BED_FS = `uniform float uTime, uHeat; uniform vec2 uCen; varying vec3 vW; ${NOISE} ${RAMP}
void main(){
  float r = length(vW.xz - uCen) / .7;
  float n = fb(vW.xz * 13. + vec2(0., uTime * .05)), cr = fb(vW.xz * 31. + 5.);
  float g = (1.12 - .8 * smoothstep(.25, 1., r)) * (.45 + .6 * n) * uHeat * (.88 + .12 * sin(uTime * 1.7 + n * 6.));
  g *= mix(1., .45, smoothstep(.45, .7, cr));
  gl_FragColor = vec4(ramp(g, n), 1.);
  #include <colorspace_fragment>
}`;
const EMBER_VS = 'varying vec3 vW; varying vec3 vN;\nvoid main(){ vec4 w = modelMatrix * vec4(position, 1.);\n#ifdef USE_INSTANCING\n w = modelMatrix * instanceMatrix * vec4(position, 1.);\n#endif\n vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }';
const FLAME_FS = `uniform float uTime, uSeed, uA; varying vec2 vUv; ${NOISE}
void main(){
  vec2 p = vUv; float t = uTime * 1.6 + uSeed * 10.;
  float n = fb(vec2(p.x * 3. + uSeed, p.y * 2.4 - t));
  float w = (1. - p.y) * .42 + .04; float x = abs(p.x - .5 + (n - .5) * .35 * p.y);
  float body = smoothstep(w, w * .3, x) * smoothstep(0., .08, p.y) * smoothstep(1., .35 + n * .3, p.y);
  float core = smoothstep(w * .5, 0., x) * smoothstep(.55, .0, p.y);
  vec3 c = mix(vec3(.62, .07, .01), vec3(1., .38, .05), body) + vec3(1., .6, .14) * core * .5;
  float a = body * uA;
  gl_FragColor = vec4(c, a);
}`;
const SPARK_VS = `attribute vec3 aSeed; uniform float uTime, uPx; varying float vA; varying float vT;
void main(){
  float life = fract(uTime * (.22 + aSeed.x * .25) + aSeed.y);
  vec3 p = position + vec3(sin(uTime * 1.7 + aSeed.z * 20.) * .05 * life + (aSeed.z - .5) * .5 * life, life * (1.4 + aSeed.x * 1.3), -life * .35 * aSeed.y);
  vA = smoothstep(0., .08, life) * (1. - life); vT = life;
  vec4 mv = modelViewMatrix * vec4(p, 1.);
  gl_PointSize = uPx * (.012 + aSeed.x * .01) * (1. - life * .6) / -mv.z;
  gl_Position = projectionMatrix * mv;
}`;
const SPARK_FS = `varying float vA; varying float vT;
void main(){ vec2 q = gl_PointCoord - .5; float d = length(q); float a = smoothstep(.5, .0, d) * vA;
  vec3 c = mix(vec3(1.6, 1.1, .5), vec3(1.2, .35, .05), vT); gl_FragColor = vec4(c * a, a); }`;

/* ---------------- the world ---------------- */
export function buildWorld({ scene, renderer, phone, fonts, dirty }) {
  const tex = {};
  const get = (k, ...a) => (tex[k] || (tex[k] = T[k](...a)));
  const uTime = { value: 0 }, uHeat = { value: 1 };
  const flick = { value: 1 };
  const anim = [];

  /* materials */
  const M = {
    plasterExt: std({ map: get('plasterExt'), roughness: 0.92, color: col('#ffffff') }),
    plasterInt: std({ map: get('plasterInt'), roughness: 0.9 }),
    plasterKit: std({ map: get('plasterKit'), roughness: 0.88 }),
    paving: std({ map: get('paving'), roughness: 0.82, color: col('#d8ccbc') }),
    stone: new THREE.MeshPhysicalMaterial({ map: get('stoneFloor'), roughness: 0.42, clearcoat: 0.35, clearcoatRoughness: 0.3 }),
    terracotta: std({ map: get('terracotta'), roughness: 0.62 }),
    tiles: new THREE.MeshPhysicalMaterial({ map: get('tiles'), roughness: 0.3, clearcoat: 0.7, clearcoatRoughness: 0.15 }),
    walnut: new THREE.MeshPhysicalMaterial({ map: T.wood('#3c2417', [2, 1]), roughness: 0.38, clearcoat: 0.55, clearcoatRoughness: 0.25 }),
    darkWood: std({ map: T.wood('#2a1a12', [1, 4]), roughness: 0.7 }),
    door: std({ map: (() => { const t = get('door'); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1.28, 0.39); return t; })(), roughness: 0.62 }),
    copper: std({ color: col('#b8693e'), metalness: 1, roughness: 0.34, roughnessMap: get('hammered') }),
    copperIn: std({ color: col('#5a2a14'), metalness: 0.6, roughness: 0.55, side: THREE.BackSide }),
    brass: std({ color: col('#c9a05a'), metalness: 1, roughness: 0.3 }),
    brassDark: std({ color: col('#8a6a3a'), metalness: 1, roughness: 0.45 }),
    steel: std({ color: col('#d4d1cb'), metalness: 0.6, roughness: 0.42 }),
    black: std({ color: col('#121010'), roughness: 0.6 }),
    linen: new THREE.MeshPhysicalMaterial({ color: col('#efe8dc'), roughness: 0.85, sheen: 0.6, sheenColor: col('#ffffff'), sheenRoughness: 0.6 }),
    velvet: new THREE.MeshPhysicalMaterial({ color: col('#2e4a40'), roughness: 0.75, sheen: 1, sheenColor: col('#7fb8a0'), sheenRoughness: 0.4 }),
    leather: new THREE.MeshPhysicalMaterial({ color: col('#ffffff'), roughness: 0.5, clearcoat: 0.4, clearcoatRoughness: 0.4 }),
    clay: std({ color: col('#a8603c'), roughness: 0.85 }),
    clayLight: std({ color: col('#c98a5a'), roughness: 0.8 }),
    soot: std({ color: col('#1c1410'), roughness: 0.95 }),
    rug: std({ map: get('rug'), roughness: 0.95 }),
    reeded: std({ map: get('reeded'), roughness: 0.7 }),
    palm: std({ color: col('#2f3a24'), roughness: 0.8, side: THREE.DoubleSide, alphaTest: 0.5 }),
    trunk: std({ color: col('#5a4434'), roughness: 0.95 }),
    glass: new THREE.MeshPhysicalMaterial({ color: col('#ffffff'), roughness: 0.03, transparent: true, opacity: 0.14, depthWrite: false, envMapIntensity: 2.4, clearcoat: 1, side: THREE.DoubleSide }),
    water: new THREE.MeshPhysicalMaterial({ color: col('#cfe0e4'), roughness: 0.05, transparent: true, opacity: 0.45, depthWrite: false, clearcoat: 1 }),
    bulb: new THREE.MeshBasicMaterial({ color: col('#ffd59a').multiplyScalar(2.2) }),
    lampIn: new THREE.MeshBasicMaterial({ color: col('#ffcf8a').multiplyScalar(1.4), side: THREE.BackSide }),
    heat: new THREE.MeshBasicMaterial({ color: col('#ff6a2a').multiplyScalar(2.4) }),
    jar: (c) => new THREE.MeshPhysicalMaterial({ color: col(c), roughness: 0.35, clearcoat: 0.6 }),
  };
  M.glass.userData.noCast = true; M.water.userData.noCast = true; M.glass.userData.order = 6; M.water.userData.order = 5;
  M.bulb.userData.noCast = true; M.lampIn.userData.noCast = true; M.heat.userData.noCast = true;

  const root = new THREE.Group(); scene.add(root);
  const S = new Batch(); // static, shadow casting
  const N = new Batch(); // static, no shadow casting

  /* ---------- sky ---------- */
  const sky = new THREE.Mesh(new THREE.SphereGeometry(500, 48, 24), new THREE.ShaderMaterial({ vertexShader: SKY_VS, fragmentShader: SKY_FS, side: THREE.BackSide, depthWrite: false, fog: false }));
  sky.renderOrder = -10; sky.frustumCulled = false; scene.add(sky);

  /* ---------- street ---------- */
  const ground = new THREE.PlaneGeometry(90, 60); ground.rotateX(-Math.PI / 2); ground.translate(0, 0, 29.7);
  N.add(ground, M.paving);
  // the facade: a thick plastered wall with crenellations and a pointed-arch doorway
  const wallShape = new THREE.Shape(), W = 16, H = L.wallH;
  wallShape.moveTo(-W, 0); notch(wallShape, L.doorHW, L.doorSpring, L.doorApex, 18); wallShape.lineTo(W, 0); wallShape.lineTo(W, H);
  for (let x = W; x > -W + 0.01; x -= 0.8) { wallShape.lineTo(x - 0.12, H); wallShape.lineTo(x - 0.12, H + 0.1); wallShape.lineTo(x - 0.4, H + 0.5); wallShape.lineTo(x - 0.68, H + 0.1); wallShape.lineTo(x - 0.68, H); }
  wallShape.lineTo(-W, H); wallShape.closePath();
  const wallG = splitFaces(new THREE.ExtrudeGeometry(wallShape, { depth: L.wallT, bevelEnabled: false, curveSegments: 18 }));
  wallG.translate(0, 0, -L.wallT);
  const facade = new THREE.Mesh(wallG, [M.plasterExt, M.plasterInt, M.plasterExt]); facade.castShadow = true; facade.receiveShadow = true; root.add(facade);
  // a plinth band along the foot of the wall
  N.add(rbox(32, 0.36, 0.1, 0.02), M.plasterExt, [0, 0.18, 0.045]);
  // threshold stone through the doorway
  S.add(rbox(1.9, 0.08, 0.86, 0.015), std({ color: col('#9c8a74'), roughness: 0.7 }), [0, 0.03, -0.25]);
  // carved lattice in the arch over the doors, lit from inside
  const latticeM = new THREE.MeshStandardMaterial({ map: T.lattice('#4b2a17'), alphaTest: 0.5, roughness: 0.7, side: THREE.DoubleSide });
  const tShape = new THREE.Shape(); archPath(tShape, L.doorHW + 0.02, L.doorSpring, L.doorApex + 0.02, 18, L.doorSpring - 0.02);
  const tG = new THREE.ShapeGeometry(tShape, 18); { const uv = tG.attributes.uv; const p = tG.attributes.position; for (let i = 0; i < uv.count; i++) uv.setXY(i, p.getX(i) / 0.5, p.getY(i) / 0.5); }
  const transom = new THREE.Mesh(tG, latticeM); transom.position.z = -0.3; root.add(transom);
  S.add(rbox(1.66, 0.12, 0.3, 0.01), M.door, [0, L.doorSpring - 0.06, -0.3]);
  // two carved doors, swung open into the room
  const leaf = rbox(0.78, L.doorSpring - 0.14, 0.08, 0.012);
  const studs = []; for (let i = 0; i < 5; i++) for (let j = 0; j < 9; j++) { const g = new THREE.SphereGeometry(0.014, 10, 8); g.translate(-0.3 + i * 0.15, -1.15 + j * 0.29, 0.045); studs.push(g); }
  [-1, 1].forEach((s) => {
    S.push([s * 0.78, 0, -0.62], -s * (Math.PI / 2 + 0.25));
    S.add(leaf, M.door, [-s * 0.39, (L.doorSpring - 0.14) / 2 + 0.06, 0]);
    studs.forEach((g) => S.add(g, M.brass, [-s * 0.39, (L.doorSpring - 0.14) / 2 + 0.06, 0]));
    studs.forEach((g) => S.add(g, M.brass, [-s * 0.39, (L.doorSpring - 0.14) / 2 + 0.06, -0.09]));
    S.pop();
  });
  // lanterns either side of the door: brass, pierced, glowing
  const lanternGeo = lathe(smooth([[0, 0], [0.07, 0.01], [0.11, 0.08], [0.12, 0.2], [0.1, 0.3], [0.05, 0.37], [0.03, 0.42], [0, 0.44]], 40), 32);
  const lanternGlass = lathe(smooth([[0.001, 0.03], [0.095, 0.08], [0.105, 0.2], [0.085, 0.29], [0.001, 0.32]], 24), 24);
  const lanternM = new THREE.MeshStandardMaterial({ map: T.lattice('#a88446'), alphaTest: 0.5, metalness: 0.9, roughness: 0.35, side: THREE.DoubleSide });
  lanternM.map.repeat.set(3, 1.5);
  const lanternGlow = new THREE.MeshBasicMaterial({ color: col('#ffb45a').multiplyScalar(2) });
  const wash = (x, y, z, w, h, c, o) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: glowTex(), color: col(c), transparent: true, opacity: o, blending: THREE.AdditiveBlending, depthWrite: false })); m.position.set(x, y, z); m.renderOrder = 3; root.add(m); return m; };
  [-1.38, 1.38].forEach((x) => {
    N.add(lanternGeo, lanternM, [x, 2.2, 0.3]); N.add(lanternGlass, lanternGlow, [x, 2.2, 0.3]);
    S.add(tube([[0, 0, 0], [0, 0.12, 0.12], [0, 0.18, 0.3]], 0.012, 16, 8), M.brassDark, [x, 2.48, 0]);
    S.add(rbox(0.12, 0.2, 0.03, 0.01), M.brassDark, [x, 2.55, 0.015]);
    const g = glow(0xffb060, 1.1, 0.75); g.position.set(x, 2.33, 0.3); root.add(g); anim.push({ s: g, k: 0.06, ph: x });
    wash(x, 2.4, 0.012, 2.6, 3.4, '#ff9a48', 0.42);
    const gp = pool(2.6, 2.2, 0xff9a48, 0.3); gp.position.set(x, 0.005, 0.8); root.add(gp);
  });
  // big clay jars either side of the door
  const jahla = lathe(smooth([[0, 0], [0.16, 0.0], [0.24, 0.08], [0.34, 0.3], [0.36, 0.48], [0.3, 0.68], [0.16, 0.8], [0.12, 0.86], [0.15, 0.92], [0.13, 0.94], [0.1, 0.9], [0.0, 0.88]], 60), 48);
  [[-1.95, 0.55, 1], [1.95, 0.6, 0.9], [-2.6, 0.5, 0.7]].forEach(([x, z, s]) => { S.add(jahla, M.clayLight, [x, 0, z], [0, x, 0], s); const b = blob(1.1 * s, 1.1 * s, 0.55); b.position.set(x, 0.004, z); root.add(b); });
  // shuttered windows with lattice, lit from within
  [-5.2, 5.2].forEach((x) => {
    const fr = new THREE.Shape(); archPath(fr, 0.62, 1.2, 1.62, 14, 0); const inn = new THREE.Path(); archPath(inn, 0.5, 1.14, 1.5, 14, 0.08, true); fr.holes.push(inn);
    const fg = new THREE.ExtrudeGeometry(fr, { depth: 0.08, bevelEnabled: false, curveSegments: 14 });
    S.add(fg, M.door, [x, 1.25, 0.0]);
    const ls = new THREE.Shape(); archPath(ls, 0.52, 1.14, 1.52, 14, 0.06);
    const lg = new THREE.ShapeGeometry(ls, 14); { const uv = lg.attributes.uv, p = lg.attributes.position; for (let i = 0; i < uv.count; i++) uv.setXY(i, p.getX(i) / 0.4, p.getY(i) / 0.4); }
    const lat = new THREE.Mesh(lg, latticeM); lat.position.set(x, 1.25, 0.03); root.add(lat);
    const back = new THREE.Mesh(lg, new THREE.MeshBasicMaterial({ color: col('#ff9e50').multiplyScalar(1.1) })); back.position.set(x, 1.25, 0.012); root.add(back);
    wash(x, 2.0, 0.006, 2.4, 2.6, '#ff8a3a', 0.2);
    S.add(rbox(1.4, 0.08, 0.22, 0.02), M.plasterExt, [x, 1.25, 0.1]);
  });
  // wooden water spouts under the parapet
  [-8, -3.2, 3.6, 9].forEach((x) => S.add(rbox(0.14, 0.12, 0.7, 0.02), M.darkWood, [x, 4.05, 0.3]));
  // the name, in brass letters with a soft backlight
  const signT = get('sign');
  const signM = new THREE.MeshStandardMaterial({ map: signT, transparent: true, metalness: 0.85, roughness: 0.3, emissive: col('#ffb060'), emissiveMap: signT, emissiveIntensity: 0.55, depthWrite: false });
  // centred over the arch, so every framing of the door holds the whole name
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 0.7), signM); sign.position.set(0, 3.84, 0.035); sign.renderOrder = 4; root.add(sign);
  wash(0, 3.84, 0.015, 2.4, 1.3, '#ffa050', 0.3);
  if (fonts) fonts.then(() => { const c = signT.image; drawSign(c.getContext('2d'), c.width, c.height); signT.needsUpdate = true; dirty(); });
  // date palms behind the wall and one on the street
  const frondTex = ctex(256, 512, (x, w, h) => {
    x.clearRect(0, 0, w, h); x.strokeStyle = '#fff'; x.lineCap = 'round';
    for (let i = 0; i < 70; i++) { const y = 8 + (i / 70) * (h - 16), len = (w / 2 - 6) * Math.sin(Math.PI * (0.15 + 0.85 * i / 70)); x.lineWidth = 4; x.beginPath(); x.moveTo(w / 2, y); x.lineTo(w / 2 - len, y - 26); x.moveTo(w / 2, y); x.lineTo(w / 2 + len, y - 26); x.stroke(); }
    x.lineWidth = 7; x.beginPath(); x.moveTo(w / 2, 0); x.lineTo(w / 2, h); x.stroke();
  }, { srgb: false });
  M.palm.alphaMap = frondTex; M.palm.map = null;
  function frond(len, droop) {
    const g = new THREE.BufferGeometry(), pos = [], uv = [], idx = [], n = 16;
    for (let i = 0; i <= n; i++) {
      const t = i / n, z = t * len, y = Math.sin(t * Math.PI * 0.55) * len * 0.35 - t * t * droop, w = 0.55 * Math.sin(Math.PI * (0.1 + 0.9 * t)) * (len / 3);
      pos.push(-w, y + w * 0.35, z, 0, y, z, w, y + w * 0.35, z); uv.push(0, t, 0.5, t, 1, t);
      if (i < n) { const a = i * 3; idx.push(a, a + 3, a + 1, a + 1, a + 3, a + 4, a + 1, a + 4, a + 2, a + 2, a + 4, a + 5); }
    }
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); return g;
  }
  function palm(x, z, h, seed, lean) {
    const r = rng(seed), prof = []; for (let i = 0; i <= 40; i++) { const t = i / 40; prof.push([0.16 - t * 0.05 + 0.012 * Math.abs(Math.sin(t * 90)), t * h]); }
    const tg = lathe(prof, 14); const p = tg.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i); p.setX(i, p.getX(i) + lean * (y / h) * (y / h) * h * 0.12); }
    tg.computeVertexNormals(); S.add(tg, M.trunk, [x, 0, z]);
    const topX = x + lean * h * 0.12;
    for (let k = 0; k < 16; k++) { const a = (k / 16) * Math.PI * 2 + r() * 0.3, f = frond(2.6 + r() * 0.8, 1.6 + r() * 0.9); f.rotateY(a); S.add(f, M.palm, [topX, h - 0.1, z]); }
    S.add(new THREE.SphereGeometry(0.26, 12, 10), M.trunk, [topX, h - 0.05, z]);
  }
  palm(-7.4, -3.2, 8.2, 1, -1); palm(7.2, -2.6, 7.4, 2, 1); palm(9.6, -5, 6.6, 3, 0.6); palm(-5.6, 6.5, 6.8, 4, -0.8);
  const pb = blob(2.2, 2.2, 0.5); pb.position.set(-5.6, 0.004, 6.5); root.add(pb);

  /* ---------- the dining room ---------- */
  const rx = L.roomX, ceil = L.ceil;
  const fl = new THREE.PlaneGeometry(rx * 2, 8.15); fl.rotateX(-Math.PI / 2); fl.translate(0, 0, -0.55 - 8.15 / 2 + 0.0);
  N.add(fl, M.stone);
  const fk = new THREE.PlaneGeometry(rx * 2, 8.5); fk.rotateX(-Math.PI / 2); fk.translate(0, 0, -8.7 - 4.25);
  N.add(fk, M.terracotta);
  const ce = new THREE.PlaneGeometry(rx * 2, 16.7); ce.rotateX(Math.PI / 2); ce.translate(0, ceil, -0.55 - 8.35);
  N.add(ce, M.darkWood);
  // side walls (inner faces at x = +-4.5), plaster dark in the dining room and warm white in the kitchen
  [-1, 1].forEach((s) => {
    S.add(rbox(0.3, ceil + 0.04, 8.12, 0.004), M.plasterInt, [s * (rx + 0.15), (ceil + 0.04) / 2, -0.58 - 4.06]);
    S.add(rbox(0.3, ceil + 0.04, 8.47, 0.004), M.plasterKit, [s * (rx + 0.15), (ceil + 0.04) / 2, -8.75 - 4.235]);
  });
  S.add(rbox(rx * 2 + 0.6, ceil + 0.04, 0.3, 0.004), M.plasterKit, [0, (ceil + 0.04) / 2, L.backZ - 0.15]);
  // ceiling beams
  const beam = rbox(rx * 2 - 0.02, 0.2, 0.16, 0.015);
  for (let z = -1.4; z > -8.3; z -= 1.15) S.add(beam, M.darkWood, [0, ceil - 0.1 - 0.02, z]);
  for (let z = -9.6; z > -17; z -= 1.3) S.add(beam, M.darkWood, [0, ceil - 0.1 - 0.02, z]);
  // the partition with the arch to the kitchen
  const pShape = new THREE.Shape(); pShape.moveTo(-rx - 0.02, 0); notch(pShape, L.passHW, L.passSpring, L.passApex, 18); pShape.lineTo(rx + 0.02, 0); pShape.lineTo(rx + 0.02, ceil + 0.02); pShape.lineTo(-rx - 0.02, ceil + 0.02); pShape.closePath();
  const pG = splitFaces(new THREE.ExtrudeGeometry(pShape, { depth: L.passT, bevelEnabled: false, curveSegments: 18 }));
  pG.translate(0, 0, L.passZ - L.passT);
  const part = new THREE.Mesh(pG, [M.plasterInt, M.plasterKit, M.plasterKit]); part.castShadow = part.receiveShadow = true; root.add(part);
  // brass edge on the arch
  const archPts = []; { const tmp = new THREE.Path(); archPath(tmp, L.passHW + 0.005, L.passSpring, L.passApex + 0.005, 18, 0); tmp.getPoints().forEach((q) => archPts.push(q)); }
  const edge = archPts.filter((q) => q.y > 0.001).map((q) => [q.x, q.y, 0]);
  S.add(tube(edge.slice(1, -1), 0.018, 80, 8), M.brass, [0, 0, L.passZ + 0.01]);
  // runner rug down the middle
  S.add(rbox(1.5, 0.014, 6.6, 0.006), M.rug, [0, 0.008, -4.7]);
  // tables: linen to the floor, two velvet chairs, glasses, a candle, a copper pendant above
  const cloth = lathe([[0.0, 0.762], [0.47, 0.762], [0.497, 0.75], [0.507, 0.725], [0.522, 0.55], [0.54, 0.25], [0.548, 0.012], [0.536, 0.01], [0.512, 0.25], [0.494, 0.55], [0.48, 0.72], [0.0, 0.72]], 72);
  { const p = cloth.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), r = Math.hypot(x, z); if (r > 0.49) { const a = Math.atan2(z, x), k = clamp((0.73 - y) / 0.7) * 0.018 * Math.sin(a * 11); p.setX(i, x * (1 + k / r)); p.setZ(i, z * (1 + k / r)); } } cloth.computeVertexNormals(); }
  const chairSeat = rbox(0.48, 0.1, 0.46, 0.04), chairBack = rbox(0.48, 0.5, 0.09, 0.04), leg = new THREE.CylinderGeometry(0.018, 0.013, 0.42, 10);
  const wineG = lathe([[0, 0], [0.036, 0.0], [0.037, 0.003], [0.005, 0.008], [0.004, 0.11], [0.01, 0.118], [0.04, 0.15], [0.043, 0.19], [0.038, 0.225], [0.037, 0.226], [0.0405, 0.19], [0.038, 0.152], [0.008, 0.121], [0, 0.12]], 40);
  const waterG = lathe([[0, 0], [0.031, 0], [0.034, 0.09], [0.0328, 0.09], [0.0298, 0.007], [0, 0.007]], 36);
  const waterIn = lathe([[0, 0.0075], [0.0294, 0.0078], [0.0313, 0.062], [0, 0.062]], 32);
  const pendant = lathe(smooth([[0.012, 0.0], [0.03, -0.02], [0.12, -0.12], [0.2, -0.24], [0.22, -0.28]], 30).reverse(), 48);
  const pendantIn = lathe(smooth([[0.012, -0.004], [0.03, -0.024], [0.118, -0.124], [0.197, -0.242], [0.217, -0.276]], 30).reverse(), 48);
  const plateMini = plate('speckle').children[0].geometry;
  const votive = lathe([[0, 0], [0.03, 0], [0.032, 0.07], [0.029, 0.07], [0.027, 0.004], [0, 0.004]], 28);
  const tables = [[-2.55, -3.1], [2.55, -3.1], [-2.55, -6.3], [2.55, -6.3]];
  const candles = [];
  tables.forEach(([tx, tz], ti) => {
    S.add(cloth, M.linen, [tx, 0, tz]);
    const b = blob(1.6, 1.6, 0.7); b.position.set(tx, 0.004, tz); root.add(b);
    [-1, 1].forEach((s) => {
      S.push([tx, 0, tz + s * 0.78], s > 0 ? Math.PI : 0);
      S.add(chairSeat, M.velvet, [0, 0.47, 0]); S.add(chairBack, M.velvet, [0, 0.76, -0.22], [-0.12, 0, 0]);
      [[-0.19, -0.18], [0.19, -0.18], [-0.19, 0.18], [0.19, 0.18]].forEach(([lx, lz]) => S.add(leg, M.walnut, [lx, 0.21, lz]));
      S.pop();
      const cb = blob(0.7, 0.7, 0.5); cb.position.set(tx, 0.005, tz + s * 0.82); root.add(cb);
      N.add(plateMini, plate('speckle').children[0].material, [tx, 0.762, tz + s * 0.27], [0, 0, 0], 0.95);
      N.add(wineG, M.glass, [tx + 0.17, 0.762, tz + s * 0.12]); N.add(waterG, M.glass, [tx - 0.15, 0.762, tz + s * 0.14]); N.add(waterIn, M.water, [tx - 0.15, 0.762, tz + s * 0.14]);
      S.add(rbox(0.1, 0.012, 0.16, 0.005), M.linen, [tx + 0.2, 0.769, tz + s * 0.3]);
    });
    N.add(votive, M.glass, [tx, 0.762, tz]); N.add(new THREE.CylinderGeometry(0.024, 0.024, 0.03, 20), M.linen, [tx, 0.778, tz]);
    const fl2 = glow(0xffb060, 0.16, 0.9); fl2.position.set(tx, 0.81, tz); root.add(fl2); candles.push(fl2);
    // pendant
    N.add(new THREE.CylinderGeometry(0.004, 0.004, ceil - 2.05, 6), M.black, [tx, (ceil + 2.05) / 2, tz]);
    N.add(pendant, M.copper, [tx, 2.05, tz]); N.add(pendantIn, M.lampIn, [tx, 2.05, tz]);
    N.add(new THREE.SphereGeometry(0.045, 16, 12), M.bulb, [tx, 1.86, tz]);
    const g = glow(0xffc07a, 0.9, 0.55); g.position.set(tx, 1.84, tz); root.add(g);
    const tp = pool(1.3, 1.3, 0xffb873, 0.24); tp.position.set(tx, 0.766, tz); root.add(tp);
    void ti;
  });
  // arched niches with clay pots, softly backlit
  const nicheF = new THREE.Shape(); archPath(nicheF, 0.55, 1.0, 1.45, 14, 0); const nIn = new THREE.Path(); archPath(nIn, 0.45, 0.96, 1.33, 14, 0.08, true); nicheF.holes.push(nIn);
  const nicheFG = new THREE.ExtrudeGeometry(nicheF, { depth: 0.1, bevelEnabled: false, curveSegments: 14 });
  const nicheB = new THREE.Shape(); archPath(nicheB, 0.46, 0.96, 1.34, 14, 0.07);
  const nicheBG = new THREE.ShapeGeometry(nicheB, 14);
  const nicheBack = std({ color: col('#7a4a2e'), roughness: 0.9, emissive: col('#ff8a40'), emissiveIntensity: 0.16 });
  const pot = lathe(smooth([[0, 0], [0.06, 0], [0.1, 0.06], [0.11, 0.14], [0.07, 0.22], [0.05, 0.25], [0.06, 0.27], [0, 0.26]], 30), 28);
  [-1, 1].forEach((s) => [-1.75, -4.7, -7.55].forEach((z, k) => {
    S.push([s * (rx - 0.0), 1.0, z], s > 0 ? -Math.PI / 2 : Math.PI / 2);
    S.add(nicheFG, M.plasterInt, [0, 0, 0.0]); N.push([s * (rx - 0.0), 1.0, z], s > 0 ? -Math.PI / 2 : Math.PI / 2).add(nicheBG, nicheBack, [0, 0, 0.015]); N.pop();
    S.add(rbox(0.86, 0.035, 0.12, 0.008), M.walnut, [0, 0.55, 0.07]);
    S.add(pot, k % 2 ? M.clay : M.clayLight, [-0.18, 0.08 + 0.0, 0.07], [0, 0, 0], 0.9);
    S.add(pot, M.clay, [0.16, 0.08, 0.06], [0, 0, 0], 0.7);
    S.add(pot, M.clayLight, [0.0, 0.567, 0.07], [0, 0, 0], 0.8);
    S.pop();
    wash(s * (rx - 0.02), 1.9, z, 1.6, 1.8, '#ff9a50', 0.14).rotation.y = s > 0 ? -Math.PI / 2 : Math.PI / 2;
  }));

  /* ---------- the pass (kitchen side of the arch) ---------- */
  S.add(rbox(2.5, 0.05, 0.62, 0.01), M.steel, [-3.02, L.top, -9.25]);
  S.add(rbox(2.44, L.top - 0.03, 0.56, 0.01), M.steel, [-3.02, (L.top - 0.03) / 2, -9.25]);
  S.add(rbox(2.5, 0.04, 0.4, 0.01), M.steel, [-3.02, 1.62, -9.1]);
  const heatShade = lathe(smooth([[0.01, 0], [0.04, -0.03], [0.09, -0.1], [0.1, -0.13]], 20).reverse(), 32);
  [-3.9, -3.02, -2.14].forEach((x) => {
    N.add(new THREE.CylinderGeometry(0.004, 0.004, ceil - 1.95, 6), M.black, [x, (ceil + 1.95) / 2, -9.3]);
    N.add(heatShade, M.brass, [x, 1.95, -9.3]); N.add(new THREE.SphereGeometry(0.035, 14, 10), M.heat, [x, 1.84, -9.3]);
    const g = glow(0xff5a20, 0.7, 0.6); g.position.set(x, 1.82, -9.3); root.add(g);
    const pp = pool(0.9, 0.7, 0xff6a30, 0.35); pp.position.set(x, L.top + 0.026, -9.28); root.add(pp);
  });
  // tickets on a rail
  S.add(new THREE.CylinderGeometry(0.008, 0.008, 2.3, 8), M.brass, [-3.02, 2.2, -8.94], [0, 0, Math.PI / 2]);
  const tk = rbox(0.08, 0.12, 0.003, 0.001);
  [-3.9, -3.6, -3.25, -2.5, -2.2].forEach((x, i) => N.add(tk, M.linen, [x, 2.13, -8.95], [0, 0, (i % 2 ? 0.05 : -0.04)]));
  // right of the arch: shelves of plates
  S.add(rbox(2.4, 0.04, 0.4, 0.01), M.walnut, [3.0, 1.3, -9.12]); S.add(rbox(2.4, 0.04, 0.4, 0.01), M.walnut, [3.0, 1.85, -9.12]);
  for (let i = 0; i < 6; i++) N.add(plateMini, plate('char').children[0].material, [2.1 + i * 0.36, 1.33, -9.1], [Math.PI / 2 - 0.15, 0, 0], 0.95);
  for (let i = 0; i < 5; i++) for (let k = 0; k < 4; k++) N.add(plateMini, plate('speckle').children[0].material, [2.2 + i * 0.4, 1.875 + k * 0.024, -9.12], [0, 0, 0], 0.62);

  /* ---------- the chef's counter and ten seats ---------- */
  const top = L.top, cz = L.counterZ, hl = L.counterHL;
  S.add(rbox(hl * 2, 0.06, L.counterD + 0.06, 0.02), M.walnut, [0, top - 0.03, cz]);
  S.add(rbox(hl * 2 - 0.1, top - 0.06, L.counterD - 0.16, 0.01), M.reeded, [0, (top - 0.06) / 2, cz - 0.02]);
  S.add(tube([[-hl + 0.05, 0.24, 0], [hl - 0.05, 0.24, 0]], 0.022, 2, 12), M.brass, [0, 0, cz + 0.6]);
  for (let x = -hl + 0.3; x < hl; x += 1.6) S.add(new THREE.CylinderGeometry(0.012, 0.012, 0.18, 8), M.brass, [x, 0.24, cz + 0.52], [Math.PI / 2, 0, 0]);
  // the light over the counter: a long brass bar
  S.add(rbox(5.2, 0.05, 0.1, 0.02), M.brass, [0, 2.55, cz]);
  N.add(new THREE.BoxGeometry(5.1, 0.006, 0.06), M.bulb, [0, 2.522, cz]);
  [-2.4, 0, 2.4].forEach((x) => N.add(new THREE.CylinderGeometry(0.003, 0.003, ceil - 2.55, 6), M.black, [x, (ceil + 2.55) / 2, cz]));
  // stools: brass pedestal, leather seat, low curved back
  const stoolBase = lathe(smooth([[0, 0.0], [0.22, 0.0], [0.225, 0.012], [0.2, 0.024], [0.05, 0.04], [0.026, 0.07], [0.024, 0.68], [0.06, 0.7], [0.06, 0.72], [0, 0.72]], 40), 40);
  const ringG = new THREE.TorusGeometry(0.17, 0.011, 8, 48); ringG.rotateX(Math.PI / 2);
  const back = tube([...Array(13)].map((_, i) => { const a = Math.PI * (0.18 + 0.64 * i / 12); return [Math.cos(a) * 0.2, 0, Math.sin(a) * 0.2]; }), 0.016, 40, 10);
  const seatG = lathe(smooth([[0, 0], [0.17, 0.0], [0.205, 0.015], [0.212, 0.045], [0.2, 0.068], [0.15, 0.078], [0, 0.08]], 30), 48);
  for (let i = 0; i < 10; i++) {
    const x = seatX(i), z = L.seatZ;
    S.add(stoolBase, M.brass, [x, 0, z]); S.add(ringG, M.brass, [x, 0.3, z]);
    [0, 1, 2].forEach((k) => { S.push([x, 0.3, z], (k / 3) * Math.PI * 2 + 0.5); S.add(new THREE.CylinderGeometry(0.007, 0.007, 0.15, 6), M.brass, [0.095, 0, 0], [0, 0, Math.PI / 2]); S.pop(); });
    S.add(back, M.brass, [x, 0.98, z]);
    [0.35, 0.65].forEach((u) => { const a = Math.PI * (0.18 + 0.64 * u); S.add(new THREE.CylinderGeometry(0.01, 0.01, 0.2, 8), M.brass, [x + Math.cos(a) * 0.2, 0.88, z + Math.sin(a) * 0.2]); });
    const b = blob(0.7, 0.7, 0.6); b.position.set(x, 0.005, z); root.add(b);
  }
  const seatM = M.leather;
  const seats = new THREE.InstancedMesh(seatG, seatM, 10); seats.castShadow = true; seats.receiveShadow = true;
  const mtx = new THREE.Matrix4();
  for (let i = 0; i < 10; i++) { mtx.makeTranslation(seatX(i), 0.72, L.seatZ); seats.setMatrixAt(i, mtx); seats.setColorAt(i, col('#7a4428')); }
  root.add(seats);
  // place settings that appear in front of chosen seats, and cards on taken ones
  const setPlate = new THREE.InstancedMesh(plateMini, plate('char').children[0].material, 10);
  const setGlass = new THREE.InstancedMesh(waterG, M.glass, 10); setGlass.renderOrder = 6;
  const setNap = new THREE.InstancedMesh(rbox(0.09, 0.014, 0.18, 0.006), M.linen, 10);
  const card = new THREE.InstancedMesh((() => { const g = new THREE.BufferGeometry(); const s = 0.045, h = 0.05, d = 0.03; const P = [-s, 0, d, s, 0, d, s, h, 0, -s, h, 0, -s, 0, -d, s, 0, -d]; g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex([0, 1, 2, 0, 2, 3, 5, 4, 3, 5, 3, 2]); g.computeVertexNormals(); return g; })(), new THREE.MeshStandardMaterial({ color: col('#c9a05a'), metalness: 0.9, roughness: 0.35, side: THREE.DoubleSide }), 10);
  const ring = new THREE.InstancedMesh(new THREE.RingGeometry(0.235, 0.27, 48).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: col('#ffcf7a').multiplyScalar(1.6), transparent: true, opacity: 0.85, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 }), 10);
  ring.renderOrder = 3;
  [setPlate, setGlass, setNap, card, ring].forEach((m) => { m.frustumCulled = false; for (let i = 0; i < 10; i++) m.setMatrixAt(i, new THREE.Matrix4().makeScale(0, 0, 0)); root.add(m); });
  const seatState = { taken: [], sel: [], hover: -1 };
  const leatherFree = col('#8a4a2a'), leatherTaken = col('#3a2a22'), leatherSel = col('#c0703a'), tmpC = new THREE.Color();
  function setSeats(taken, sel, hover) {
    seatState.taken = taken; seatState.sel = sel; seatState.hover = hover;
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), s1 = new THREE.Vector3(1, 1, 1), s0 = new THREE.Vector3(0, 0, 0), p = new THREE.Vector3();
    for (let i = 0; i < 10; i++) {
      const x = seatX(i), isT = taken.includes(i), isS = sel.includes(i), isH = hover === i && !isT;
      tmpC.copy(isT ? leatherTaken : isS ? leatherSel : leatherFree); if (isH && !isS) tmpC.lerp(leatherSel, 0.5);
      seats.setColorAt(i, tmpC);
      const zp = cz + 0.3, sx = Math.sign(x), px = x + (i === 4 || i === 5 ? sx * 0.04 : 0);
      m4.compose(p.set(px, top, zp), q.identity(), isS ? s1 : s0); setPlate.setMatrixAt(i, m4.clone().scale(new THREE.Vector3(0.82, 0.82, 0.82)));
      m4.compose(p.set(px - sx * 0.12, top, cz - 0.05), q.identity(), isS ? s1 : s0); setGlass.setMatrixAt(i, m4);
      m4.compose(p.set(px + sx * 0.19, top + 0.007, zp), q.identity(), isS ? s1 : s0); setNap.setMatrixAt(i, m4);
      m4.compose(p.set(x, top, zp - 0.02), q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), 0), isT ? s1 : s0); card.setMatrixAt(i, m4);
      m4.compose(p.set(x, 0.012, L.seatZ), q.identity(), isS || isH ? s1 : s0); ring.setMatrixAt(i, m4);
    }
    [seats, setPlate, setGlass, setNap, card, ring].forEach((m) => { m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true; });
  }
  setSeats([], [], -1);

  /* ---------- the kitchen: tannour, hood, wood, pots, shelves ---------- */
  const tz = L.tz, ph = L.plinthH;
  // tiled back wall behind the oven
  N.add(rbox(6.4, ceil - 0.02, 0.02, 0.004), M.tiles, [0, ceil / 2, L.backZ + 0.012]);
  S.add(rbox(2.8, ph, 1.84, 0.04), M.tiles, [0, ph / 2, tz - 0.13]);
  N.add(new THREE.CircleGeometry(0.84, 48).rotateX(-Math.PI / 2), M.soot, [0, ph + 0.004, tz]);
  // dome with a pointed-arch mouth (cut with a shader so the clay has a real opening)
  const domeProf = smooth([[L.domeR, 0], [L.domeR * 1.01, 0.18], [L.domeR * 0.93, 0.55], [L.domeR * 0.74, 0.9], [L.domeR * 0.42, 1.12], [0.17, L.domeH], [0.17, L.domeH + 0.08]], 50);
  const domeG = lathe(domeProf, 72, Math.PI, Math.PI * 2);
  const mouth = { hw: 0.31, spring: 0.12, apex: 0.5 };
  const domeM = new THREE.MeshStandardMaterial({ color: col('#93796a'), roughness: 0.9, map: ctex(512, 256, (x, w, h) => { x.fillStyle = '#bb9c86'; x.fillRect(0, 0, w, h); mottle(x, w, h, ['rgba(120,80,56,A)', 'rgba(230,206,180,A)', 'rgba(60,40,28,A)'], 300, 6, 40, 0.4, 111); const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, 'rgba(20,10,6,.65)'); g.addColorStop(0.25, 'rgba(20,10,6,0)'); x.fillStyle = g; x.fillRect(0, 0, w, h); }) });
  const cutUniforms = { uC: { value: new THREE.Vector3(0, ph, tz) }, uM: { value: new THREE.Vector3(mouth.hw, mouth.spring, mouth.apex) } };
  const cutMouth = (m) => {
    m.onBeforeCompile = (sh) => {
      Object.assign(sh.uniforms, cutUniforms);
      sh.vertexShader = 'varying vec3 vWP;\n' + sh.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\n vWP = (modelMatrix * vec4(transformed, 1.)).xyz;');
      sh.fragmentShader = 'varying vec3 vWP; uniform vec3 uC; uniform vec3 uM;\n' + sh.fragmentShader.replace('void main() {', `void main() {
        vec3 q = vWP - uC; float ax = abs(q.x);
        if (q.z > 0. && ax < uM.x) { float rise = uM.z - uM.y, R = (uM.x * uM.x + rise * rise) / (2. * uM.x), cx = uM.x - R;
          float topY = q.y < uM.y ? 9. : uM.y + sqrt(max(0., R * R - (ax - cx) * (ax - cx)));
          if (q.y < max(uM.y, topY)) discard; }`);
    };
    m.customProgramCacheKey = () => 'mouth';
  };
  cutMouth(domeM);
  const dome = new THREE.Mesh(domeG, domeM); dome.position.set(0, ph - 0.012, tz); dome.castShadow = true; dome.receiveShadow = true; root.add(dome);
  // inside of the dome: soot, warmed by the fire
  const innerM = new THREE.ShaderMaterial({
    uniforms: { uTime, uHeat, uY: { value: ph } }, side: THREE.BackSide, toneMapped: false,
    vertexShader: 'varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: `uniform float uTime, uHeat, uY; varying vec3 vW; ${NOISE}
      void main(){ float h = vW.y - uY; float n = fb(vW.xz * 6. + vec2(vW.y * 4., -uTime * .2));
        float g = exp(-h * 2.6) * (.7 + .3 * sin(uTime * 2.1 + vW.x * 4.)) * uHeat;
        vec3 c = vec3(.02, .012, .009) + vec3(.5, .085, .012) * g * (.45 + .55 * n);
        gl_FragColor = vec4(c, 1.);
        #include <colorspace_fragment>
      }`,
  });
  const innerProf = domeProf.map((q) => [q[0] * 0.88, q[1] * 0.9]).filter((q) => q[1] < L.domeH * 0.88); innerProf.push([0, innerProf[innerProf.length - 1][1]]);
  const inner = new THREE.Mesh(lathe(innerProf, 48), innerM); inner.position.copy(dome.position); root.add(inner);
  // the mouth: a thick clay arch with a sooty reveal
  const mo = new THREE.Shape(); { const O = archPath(new THREE.Path(), mouth.hw + 0.09, mouth.spring, mouth.apex + 0.1, 16, 0), I = archPath(new THREE.Path(), mouth.hw - 0.01, mouth.spring, mouth.apex - 0.01, 16, 0);
    const ring = [O[0], I[0]].concat(I.slice(2).reverse(), [I[1], O[1]], O.slice(2)); ring.forEach((q, i) => (i ? mo.lineTo(q[0], q[1]) : mo.moveTo(q[0], q[1]))); mo.closePath(); }
  const mG = splitFaces(new THREE.ExtrudeGeometry(mo, { depth: 0.42, bevelEnabled: true, bevelSize: 0.015, bevelThickness: 0.015, bevelSegments: 2, curveSegments: 16 }));
  const lipM = std({ color: col('#5a3a2b'), roughness: 0.94 });
  lipM.onBeforeCompile = (sh) => {
    sh.uniforms.uHeat = uHeat; sh.uniforms.uM = cutUniforms.uM;
    sh.vertexShader = 'varying vec3 vLP;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vLP = position;');
    sh.fragmentShader = 'varying vec3 vLP; uniform float uHeat; uniform vec3 uM;\n' + sh.fragmentShader.replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
      { float ax = abs(vLP.x), hw = uM.x - .01, sp = uM.y, rise = uM.z - .01 - sp, R = (hw * hw + rise * rise) / (2. * hw), cx = hw - R;
        float d = vLP.y < sp ? ax - hw : length(vec2(ax - cx, vLP.y - sp)) - R;
        totalEmissiveRadiance += vec3(1., .26, .035) * exp(-max(d, 0.) * 38.) * 1.1 * uHeat * smoothstep(-.02, .06, vLP.y); }`);
  };
  lipM.customProgramCacheKey = () => 'lip';
  const mouthMesh = new THREE.Mesh(mG, [lipM, M.soot, M.soot]); mouthMesh.position.set(0, ph, tz + 0.62); mouthMesh.castShadow = true; root.add(mouthMesh);
  // embers, logs, flames
  const uCen = { value: new THREE.Vector2(0, tz) };
  const emberM = new THREE.ShaderMaterial({ uniforms: { uTime, uHeat, uCen, uCov: { value: 1 } }, vertexShader: EMBER_VS, fragmentShader: EMBER_FS, toneMapped: false });
  const burnM = new THREE.ShaderMaterial({ uniforms: { uTime, uHeat, uCen, uCov: { value: 0.46 } }, vertexShader: EMBER_VS, fragmentShader: EMBER_FS, toneMapped: false });
  const bed = new THREE.Mesh(new THREE.CircleGeometry(0.7, 48).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({ uniforms: { uTime, uHeat, uCen }, vertexShader: EMBER_VS, fragmentShader: BED_FS, toneMapped: false }));
  bed.position.set(0, ph + 0.02, tz); root.add(bed);
  const coals = new THREE.InstancedMesh(new THREE.DodecahedronGeometry(0.045, 0), emberM, 70);
  { const r = rng(121), m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler();
    for (let i = 0; i < 70; i++) { const a = r() * 6.28, d = Math.sqrt(r()) * 0.62; e.set(r() * 3, r() * 3, r() * 3); q.setFromEuler(e); const s = 0.6 + r() * 0.7; m4.compose(new THREE.Vector3(Math.cos(a) * d, ph + 0.03 + r() * 0.025, tz + Math.sin(a) * d * 0.8), q, new THREE.Vector3(s, s * 0.6, s)); coals.setMatrixAt(i, m4); } }
  root.add(coals);
  const logG = new THREE.CylinderGeometry(0.045, 0.052, 0.72, 12); logG.rotateZ(Math.PI / 2);
  [[-0.05, 0.065, 0.12, 0.5], [0.08, 0.07, 0.0, -0.6], [0.0, 0.125, 0.06, 0.1]].forEach(([x, y, z, r]) => { const l = new THREE.Mesh(logG, burnM); l.position.set(x, ph + y, tz + z); l.rotation.y = r; root.add(l); });
  const flames = [];
  const flameG = new THREE.PlaneGeometry(1, 1); flameG.translate(0, 0.5, 0);
  // tongues of flame licking up off the logs, just behind the mouth: [x, z, width, height]
  const FL = [[-0.17, 0.36, 0.32, 0.46], [-0.07, 0.44, 0.36, 0.6], [0.04, 0.38, 0.42, 0.7], [0.15, 0.46, 0.34, 0.52], [0.2, 0.28, 0.3, 0.44], [-0.02, 0.52, 0.3, 0.42], [0.08, 0.22, 0.44, 0.62]];
  for (let i = 0; i < FL.length; i++) {
    const m = new THREE.ShaderMaterial({ uniforms: { uTime, uSeed: { value: i * 0.37 }, uA: { value: 0.66 } }, vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }', fragmentShader: FLAME_FS, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false });
    const f = new THREE.Mesh(flameG, m), [fx, fz, fw, fh] = FL[i];
    f.position.set(fx, ph + 0.07, tz + fz); f.scale.set(fw, fh, 1); f.renderOrder = 7; root.add(f); flames.push(f);
  }
  const mouthGlow = glow(0xff6418, 1.5, 0.42); mouthGlow.position.set(0, ph + 0.24, tz + 1.14); root.add(mouthGlow);
  const floorGlow = pool(3.2, 2.6, 0xff5a14, 0.42); floorGlow.position.set(0, ph + 0.032, tz + 1.4); root.add(floorGlow);
  // sparks rising out of the mouth and up into the hood
  const NS = 46, sg = new THREE.BufferGeometry(), sp = new Float32Array(NS * 3), ss = new Float32Array(NS * 3), rS = rng(131);
  for (let i = 0; i < NS; i++) { sp[i * 3] = (rS() - 0.5) * 0.45; sp[i * 3 + 1] = ph + 0.42; sp[i * 3 + 2] = tz + 0.98; ss[i * 3] = rS(); ss[i * 3 + 1] = rS(); ss[i * 3 + 2] = rS(); }
  sg.setAttribute('position', new THREE.BufferAttribute(sp, 3)); sg.setAttribute('aSeed', new THREE.BufferAttribute(ss, 3));
  const sparkU = { uTime, uPx: { value: 600 } };
  const sparks = new THREE.Points(sg, new THREE.ShaderMaterial({ uniforms: sparkU, vertexShader: SPARK_VS, fragmentShader: SPARK_FS, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
  sparks.frustumCulled = false; sparks.renderOrder = 8; root.add(sparks);
  // smoke wisps drifting up into the hood
  const smokeT = get('smoke'), smokes = [];
  for (let i = 0; i < 7; i++) {
    const m = new THREE.MeshBasicMaterial({ map: smokeT, color: col('#c9b8a8'), transparent: true, opacity: 0, depthWrite: false });
    const s = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), m); s.renderOrder = 7; root.add(s); smokes.push({ s, seed: i / 7, x: (rng(140 + i)() - 0.5) * 0.4 });
  }
  // copper hood and flue
  const hoodP = smooth([[1.32, 2.12], [1.3, 2.26], [1.0, 2.62], [0.58, 3.1], [0.36, 3.4], [0.32, 3.62], [0.32, 3.86]], 40);
  const hoodG = lathe(hoodP, 72);
  S.add(hoodG, M.copper, [0, 0, tz]); N.add(hoodG, M.copperIn, [0, -0.004, tz], [0, 0, 0], [0.994, 1, 0.994]);
  S.add(new THREE.TorusGeometry(1.31, 0.03, 10, 96).rotateX(Math.PI / 2), M.brass, [0, 2.16, tz]);
  [-1, 1].forEach((s) => S.add(new THREE.CylinderGeometry(0.012, 0.012, ceil - 2.5, 6), M.brassDark, [s * 0.7, (ceil + 2.5) / 2 + 0.2, tz]));
  // firewood stacked in a niche to the left
  const woodTex = T.wood('#5a3a24', [1, 1]);
  const logM = [std({ map: woodTex, roughness: 0.95, color: col('#8a6a52') }), std({ color: col('#c8a070'), roughness: 0.9 }), std({ color: col('#c8a070'), roughness: 0.9 })];
  const logs = new THREE.InstancedMesh(new THREE.CylinderGeometry(1, 1, 1, 14).rotateX(Math.PI / 2), logM, 48);
  { const r = rng(151), m4 = new THREE.Matrix4(), q = new THREE.Quaternion(); let k = 0;
    for (let row = 0; row < 6; row++) for (let c = 0; c < 8; c++) { const rr = 0.055 + r() * 0.02; q.setFromAxisAngle(new THREE.Vector3(0, 0, 1), r() * 6); m4.compose(new THREE.Vector3(-3.95 + c * 0.155 + (row % 2) * 0.07, 0.07 + row * 0.13, -16.55 + (r() - 0.5) * 0.06), q, new THREE.Vector3(rr, rr, 0.7)); logs.setMatrixAt(k++, m4); } }
  logs.castShadow = true; logs.receiveShadow = true; root.add(logs);
  S.add(rbox(1.5, 0.05, 0.9, 0.01), M.darkWood, [-3.4, 0.8, -16.55]);
  // prep counter on the right with copper pans
  S.add(rbox(2.6, 0.05, 0.7, 0.01), M.steel, [3.1, 0.92, -16.65]); S.add(rbox(2.54, 0.9, 0.64, 0.01), M.walnut, [3.1, 0.45, -16.65]);
  const panG = lathe([[0, 0], [0.12, 0], [0.13, 0.01], [0.135, 0.1], [0.142, 0.104], [0.128, 0.1], [0.122, 0.012], [0, 0.012]], 48);
  const potG = lathe([[0, 0], [0.13, 0], [0.14, 0.012], [0.14, 0.2], [0.15, 0.206], [0.132, 0.2], [0.132, 0.014], [0, 0.014]], 48);
  S.add(potG, M.copper, [2.4, 0.945, -16.6]); S.add(panG, M.copper, [3.0, 0.945, -16.55]); S.add(potG, M.copper, [3.6, 0.945, -16.65], [0, 0, 0], 0.8);
  S.add(rbox(0.5, 0.04, 0.34, 0.02), M.walnut, [3.1, 0.965, -16.4]);
  // shelves on both side walls: jars, bowls and plates
  const jarG = lathe(smooth([[0, 0], [0.06, 0], [0.065, 0.02], [0.065, 0.16], [0.05, 0.18], [0.045, 0.2], [0, 0.2]], 20), 24);
  const jarCols = ['#c43a1a', '#e3a21a', '#5a7a2a', '#7a2a1a', '#c9a46a', '#3a2a1a'].map((c) => M.jar(c));
  [-1, 1].forEach((s) => [1.25, 1.85, 2.45].forEach((y, row) => {
    S.add(rbox(0.36, 0.04, 3.2, 0.01), M.walnut, [s * (rx - 0.18), y, -14.6]);
    for (let i = 0; i < 9; i++) { const z = -16 + i * 0.34; if ((i + row) % 3 === 0) S.add(potG, M.copper, [s * (rx - 0.2), y + 0.02, z], [0, 0, 0], 0.7); else S.add(jarG, jarCols[(i + row * 2 + (s > 0 ? 1 : 0)) % 6], [s * (rx - 0.2), y + 0.02, z], [0, i, 0], 0.9 + ((i * 7) % 3) * 0.1); }
  }));
  // a rail of hanging pans over the chef's side of the counter
  S.add(new THREE.CylinderGeometry(0.014, 0.014, 4.6, 10), M.brass, [0, 2.42, -13.15], [0, 0, Math.PI / 2]);
  [-2, 2].forEach((x) => S.add(new THREE.CylinderGeometry(0.008, 0.008, ceil - 2.42, 6), M.brassDark, [x, (ceil + 2.42) / 2, -13.15]));
  const handle = rbox(0.03, 0.26, 0.012, 0.005);
  [[-1.8, 1], [-1.0, 0.85], [-0.2, 1.1], [0.7, 0.9], [1.5, 1.05]].forEach(([x, s], i) => {
    S.add(new THREE.TorusGeometry(0.03, 0.004, 6, 16), M.steel, [x, 2.39, -13.15]);
    S.push([x, 2.36, -13.15], (i % 2 ? 0.3 : -0.25));
    S.add(handle, M.brassDark, [0, -0.13, 0]);
    const g = (i % 2 ? panG : potG).clone(); g.rotateX(-Math.PI / 2); g.translate(0, -0.26 - 0.14 * s, 0);
    S.add(g, M.copper, [0, 0, 0.0], [0, 0, 0], s);
    S.pop();
  });

  /* ---------- three plates waiting on the pass ---------- */
  ['carrot', 'shuwa', 'halwa'].forEach((k, i) => { const d = buildDish(k); d.setA(1); d.group.position.set(-3.9 + i * 0.88, L.top + 0.025, -9.3); root.add(d.group); });

  /* ---------- finish the static batches ---------- */
  S.build(root, { cast: true, receive: true });
  N.build(root, { cast: false, receive: true });

  /* ---------- lights ---------- */
  const hemi = new THREE.HemisphereLight(0x4a5a8a, 0x2a1c14, 0.55); scene.add(hemi);
  const moon = new THREE.DirectionalLight(0x8ea4e0, 0.55); moon.position.set(-14, 22, 18); moon.target.position.set(0, 0, 0); scene.add(moon, moon.target);
  const doorSpot = new THREE.SpotLight(0xffb070, 30, 14, 0.62, 0.7, 1.6); doorSpot.position.set(0, 2.9, -2.6); doorSpot.target.position.set(0, 0, 3.2);
  doorSpot.castShadow = true; doorSpot.shadow.mapSize.set(phone ? 512 : 1024, phone ? 512 : 1024); doorSpot.shadow.bias = -0.0008; doorSpot.shadow.normalBias = 0.02; doorSpot.shadow.camera.near = 0.5; doorSpot.shadow.camera.far = 14;
  scene.add(doorSpot, doorSpot.target);
  const L1 = new THREE.PointLight(0xffb36a, 7, 7.5, 1.6); L1.position.set(-2.55, 1.7, -4.7);
  const L2 = new THREE.PointLight(0xffb36a, 7, 7.5, 1.6); L2.position.set(2.55, 1.7, -4.7);
  const L3 = new THREE.PointLight(0xffc488, 7, 8, 1.6); L3.position.set(2.8, 2.7, -14.4);
  const fire = new THREE.PointLight(0xff8a40, 5, 8, 1.4); fire.position.set(0, ph + 0.12, tz + 2.1);
  // a small hot light right at the mouth: spills orange over the lip and the tiles in front of it
  const mouthL = new THREE.PointLight(0xff5a16, 2.4, 1.7, 2); mouthL.position.set(0, ph + 0.16, tz + 1.22);
  const key = new THREE.SpotLight(0xffdcbc, 60, 9, 0.95, 0.85, 1.4); key.position.set(0, 3.7, -11.0); key.target.position.set(0, 0.6, -12.3);
  key.castShadow = true; key.shadow.mapSize.set(phone ? 1024 : 2048, phone ? 1024 : 2048); key.shadow.bias = -0.0006; key.shadow.normalBias = 0.02; key.shadow.camera.near = 0.6; key.shadow.camera.far = 9; key.shadow.radius = 3;
  const passL = new THREE.PointLight(0xffa868, 3.2, 3.2, 1.8); passL.position.set(-3.05, 1.72, -9.45);
  scene.add(L1, L2, L3, fire, mouthL, key, key.target, passL);

  /* ---------- per frame ---------- */
  const camQ = new THREE.Quaternion(), camP = new THREE.Vector3();
  function update(t, p, camera, still) {
    uTime.value = t;
    // firelight: slow overlapping waves, never per-frame noise
    const f = still ? 1 : 1 + 0.1 * Math.sin(t * 5.3) + 0.06 * Math.sin(t * 8.9 + 1.7) + 0.04 * Math.sin(t * 13.7 + 0.4);
    fire.intensity = 5 * f; mouthL.intensity = 2.4 * f; mouthGlow.material.opacity = 0.42 * f; floorGlow.material.opacity = 0.42 * f; uHeat.value = 0.92 + (f - 1) * 0.8;
    for (let i = 0; i < anim.length; i++) { const a = anim[i]; a.s.material.opacity = a.s.userData.base * (still ? 1 : 1 + a.k * Math.sin(t * 3.1 + a.ph * 3)); }
    for (let i = 0; i < candles.length; i++) candles[i].material.opacity = 0.9 * (still ? 1 : 0.9 + 0.1 * Math.sin(t * 7 + i * 2));
    camera.getWorldQuaternion(camQ); camera.getWorldPosition(camP);
    const showFire = p > 0.36;
    sparks.visible = showFire && !still;
    for (let i = 0; i < flames.length; i++) { flames[i].quaternion.copy(camQ); flames[i].visible = showFire; }
    for (let i = 0; i < smokes.length; i++) { const o = smokes[i];
      const life = (t * 0.06 + o.seed) % 1, y = ph + 0.55 + life * 1.75;
      o.s.visible = showFire && !still;
      o.s.position.set(o.x + Math.sin(t * 0.3 + o.seed * 9) * 0.12 * life, y, tz + 0.82 - life * 0.75);
      o.s.quaternion.copy(camQ); o.s.scale.setScalar(0.35 + life * 0.9);
      o.s.material.opacity = Math.sin(Math.PI * life) * 0.13;
    }
    sparkU.uPx.value = renderer.domElement.height * 0.9;
    // street lights fade as we go deep inside, kitchen fill fades in
    const out = 1 - clamp((p - 0.18) / 0.12);
    moon.intensity = 0.55 * out; doorSpot.intensity = 30 * (0.35 + 0.65 * out); hemi.intensity = lerp(0.18, 0.55, out);
    return !still;
  }

  return { root, sky, update, setSeats, seats, seatState, lights: { L1, L2, L3, fire, key, doorSpot } };
}
