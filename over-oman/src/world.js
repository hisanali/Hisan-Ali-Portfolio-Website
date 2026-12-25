import { grade } from './site-grades.js?v=41';
// What people built on the land: roads, towns and airfields.
//
// Flat things (asphalt, markings, roofs seen from far off, the shadows buildings throw) are
// painted top-down into a stack of square pictures centred near the eye, each wider
// than the one before. The ground shader lays them over the satellite picture, so a road follows
// every fold of the terrain and takes its light, shade and haze. Nearby buildings stand up as boxes.

import { Muscat, updatePlans } from './muscat.js?v=43';
import * as THREE from '/evermile/vendor/three.module.js';
import { tileOrigin, worldToTile } from './geo.js?v=12';
import { SKY_GLSL } from './atmosphere.js?v=12';
import { PAVER_GREY, PAVER_RED, PAVER_BUFF } from './paving.js?v=1';

// Spend more texels on nearby roads, preserving the outer streaming radii.
// The first picture is only painted near the ground, for a driver or a very low pass.
const NEAR_BOX = 400, NEAR_STEP = 110;   // the near roads: a box this far each way, sorted again after this much travel
const TRACE_LEVELS = 2;        // how many of the closest levels carry a trace of the roads
const OVERLAY_METRES = [96, 256, 640, 1536, 4096, 8192, 16384, 32768, 65536];
const CLOSE_AGL = 150;        // above this the 96 m picture is switched off
export const OV_LEVELS = OVERLAY_METRES.length;
const STREET_LEVELS = 7;      // streets, roofs and shadows are painted into this many of the finest
const TEX = 259;              // elevation samples per terrain tile side (see terrain.js)

// Half-widths in metres by road class.
const HALF = [7.4, 6.2, 5.4, 4.4, 3.7, 3.1, 2.9, 2.5, 2.5, 2.9, 11.5, 3.2];
const BAY = 5.3;             // how far a row of parking bays reaches out from the edge of its aisle

const PREMULTIPLIED = {
  transparent: true, depthTest: false, depthWrite: false, side: THREE.DoubleSide,
  blending: THREE.CustomBlending, blendEquation: THREE.AddEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
  blendSrcAlpha: THREE.OneFactor, blendDstAlpha: THREE.OneMinusSrcAlphaFactor,
};

// Picture channels: r = paint brightness, g = lamplight, b = shade from buildings, a = how much paint.
const BAND = /* glsl */`
float sq(float x) { return x * x; }
float band(float x, float c, float hw) { float w = max(hw, uTexel * 0.55); return clamp((w - abs(x - c)) / uTexel + 0.5, 0.0, 1.0) * min(1.0, hw / w); }
`;

// What a road is, read back from the numbers its ribbon carries, and how it ends (see build_junctions.py).
const ROAD_GLSL = /* glsl */`
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float soft(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y); }
// Beside the asphalt: 0 nothing, 1 a kerb and a paved footway, 2 a flush dusty margin, 3 a gravel shoulder.
float vergeKind(float cls, float lit, float rough) {
  if (rough > 0.5 || cls > 7.5) return 0.0;
  if (lit > 0.5) return cls > 1.5 && cls < 4.5 ? 1.0 : cls > 4.5 ? 2.0 : 3.0;
  return 3.0;
}
float footway(float cls) { return cls < 2.5 ? 1.7 : 1.4; }
float shoulder(float cls) { return cls < 1.5 ? 2.0 : cls < 4.5 ? 1.3 : 0.75; }
// Yellow edge lines on the classified roads (seen on Way 4203 in Ruwi; white is kept for lane lines).
float yellowEdge(float cls, float link, float rough, float d, float hw) {
  if (rough > 0.5 || cls > 4.5) return 0.0;
  float off = cls < 2.5 ? (link > 0.5 ? 0.45 : 0.85) : 0.42;
  return band(d, hw - off, cls < 2.5 ? 0.075 : 0.06);
}
// Asphalt that stops where the map stops it: frayed into the ground over its last few metres.
float frayed(float dEnd, float x, float seed) {
  return smoothstep(0.0, 1.0, (dEnd - 4.5 * soft(vec2(x * 0.8 + seed, seed * 3.1)) - 0.4) / 1.6);
}
`;

const ROAD_HEAD = /* glsl */`
precision highp float;
uniform float uTexel, uField, uCars;
varying vec4 vS, vT;
${BAND}
${ROAD_GLSL}
`;

// Shared opening of the three road painters: class, flags, and the nearer end of the line.
const ROAD_READ = /* glsl */`
  float hw = vS.y, x = vS.x, d = abs(x), s = vS.z, m = d - hw;
  float seed = floor(vS.w / 512.0 + 0.001), code = floor(vS.w - seed * 512.0 + 0.5), cls = mod(code, 16.0), fl = floor(code / 16.0);
  float lit = mod(fl, 2.0), rough = mod(floor(fl / 2.0), 2.0), link = mod(floor(fl / 4.0), 2.0);
  float fine = 1.0 - smoothstep(0.9, 2.6, uTexel);
  float k1 = floor(vT.w / 256.0 + 0.01), k0 = floor(vT.w - k1 * 256.0 + 0.5);
  float fromStart = step(s, vT.x - s), dEnd = min(s, vT.x - s), kE = mix(k1, k0, fromStart), setE = mix(vT.z, vT.y, fromStart);
  float endKind = mod(kE, 8.0), jrough = mod(floor(kE / 8.0), 2.0), jcls = floor(kE / 16.0);
  // Meets a paved road that runs through: from here to the end the line is inside that road or its corner.
  float joins = step(1.5, endKind) * step(endKind, 2.5) * (1.0 - jrough);
  float inJunction = joins * step(dEnd, setE + 3.0);
  // A driveway crossing the footway of a kerbed street is laid in pale pavers.
  float apron = joins * step(7.5, cls) * step(cls, 8.5) * lit * (1.0 - rough) * step(1.5, jcls) * step(jcls, 4.5);
  float wedge = apron * step(setE + 0.3, dEnd) * step(dEnd, setE + 0.3 + footway(jcls)) * fine;
  // Paved road ending at nothing, or carrying on as a track.
  float fray = (1.0 - rough) * (endKind > 0.5 && endKind < 1.5 ? 1.0 : endKind > 2.5 && jrough > 0.5 ? 1.0 : 0.0);
  float whole = mix(1.0, frayed(dEnd, x, seed), fray * step(cls, 8.5));
`;

const ROAD_VERT = /* glsl */`
uniform float uTexel, uMargin;
attribute vec2 aN;
attribute vec4 aS, aT;
varying vec4 vS, vT;
void main() {
  // A road thinner than a pixel is drawn a pixel wide and faint, so it neither vanishes nor crawls.
  float w = max(aS.y, uTexel * 0.7) + uTexel + uMargin;
  vS = vec4(w * aS.x, aS.y, aS.z, aS.w);
  vT = aT;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position + vec3(aN.x, 0.0, aN.y) * (w * aS.x), 1.0);
}`;

const ROAD_FRAG = /* glsl */`
${ROAD_HEAD}
void main() {
  ${ROAD_READ}
  float w = max(hw, uTexel * 0.7);
  float edge = clamp((w - d) / uTexel + 0.5, 0.0, 1.0), thin = min(1.0, hw / w);
  float cover = edge * thin;
  float lum = 0.15 + min(cls, 7.0) * 0.012, glow = 0.0, mark = 0.0, hole = 0.0;
  if (cls > 9.5) {
    if (cls < 10.5) { lum = 0.17; mark = band(x, 0.0, 0.22) * 0.75; }
    else lum = 0.55;
  } else if (rough > 0.5) {
    // A graded track: two wheel paths pressed darker and smoother, loose stone between and at the sides.
    float n = soft(vec2(s * 0.3, x * 1.1 + seed * 5.0));
    float ragged = clamp((hw * (0.8 + 0.4 * n) - d) / max(uTexel, 0.5) + 0.5, 0.0, 1.0);
    float rut = 1.0 - smoothstep(0.25, 0.7, abs(d - 0.85));
    lum = 0.74 - fine * (0.07 * rut - 0.05 * (n - 0.5) - 0.03 * soft(vec2(s * 2.1, x * 3.0)));
    cover = mix(cover, ragged * thin, fine) * (0.5 + 0.1 * fine * rut);
  } else {
    // Dust gathers at the margins, wheel paths polish the travelled lanes.
    float margin = hw - d;
    float laneWidth = cls < 1.5 && link < 0.5 ? 3.7 : min(hw, 3.6);
    float axle = abs(mod(d, laneWidth) - laneWidth * 0.5);
    float wear = 1.0 - smoothstep(0.12, 0.55, abs(axle - 0.82));
    float country = 1.0 - lit;
    float dust = 1.0 - smoothstep(0.05, 1.1 + 0.7 * country, margin + 0.5 * (soft(vec2(s * 0.21, seed)) - 0.5));
    lum += fine * (0.022 + dust * (0.12 + 0.06 * country) - 0.035 * wear + 0.012 * sin(0.13 * s + seed));
    // Repairs: a trench or a patch relaid darker, older ones bleached paler. Back streets carry more of them.
    vec2 pc = vec2(floor(s / 19.0), seed + step(0.0, x) * 7.0);
    float ph = hash(pc), plen = 3.0 + 9.0 * hash(pc + 3.0), pin = fract(s / 19.0) * 19.0 - 2.0;
    float patched = step(ph, cls > 4.5 ? 0.34 : cls > 1.5 ? 0.14 : 0.07) * step(0.0, pin) * step(pin, plen) * step(0.35, margin) * step(hash(pc + 9.0) * 0.5 * hw, d + 0.4);
    lum += fine * patched * (hash(pc + 5.0) < 0.6 ? -0.035 : 0.03);
    float dash = step(fract(s / 12.0), 0.34), cityDash = step(fract(s / 9.0), 0.34);
    // The paint is worn: faded where tyres cross it and where sand has scoured it.
    float worn = 0.5 + 0.5 * soft(vec2(s * 0.09, seed * 1.7 + x));
    float lanes = 0.0;
    if (cls < 1.5 && link < 0.5) lanes = band(d, 1.85, 0.075) * dash;
    else if (cls < 4.5 && link < 0.5) lanes = band(x, 0.0, 0.07) * (cls < 2.5 ? dash : cityDash);
    // (Where the level carries a trace of the roads, uField, the ground shader draws lines and kerbs itself, exactly.)
    mark = lanes * (0.45 + 0.55 * worn) * (1.0 - inJunction) * (1.0 - uField);
    // A stop line where a district road gives way to another.
    float approach = mix(step(x, 0.0), step(0.0, x), fromStart);
    if (cls > 1.5 && cls < 4.5 && link < 0.5 && jcls < 4.5)
      mark = max(mark, joins * approach * step(setE + 1.3, dEnd) * step(dEnd, setE + 1.75) * step(d, hw - 0.5) * 0.85 * (1.0 - uField));
    hole = yellowEdge(cls, link, rough, d, hw) * (1.0 - inJunction) * fine * (1.0 - uField);
    if (cls > 8.5 && hw > ${(2.9 + 1).toFixed(1)}) {
      // A car-park aisle with its bays: the ribbon is as wide as aisle and bays together, and a
      // side the map gives no bays to is left unpainted beyond the aisle.
      float lane = ${(2.9).toFixed(1)}, bays = x > 0.0 ? mod(floor(fl / 8.0), 2.0) : mod(floor(fl / 16.0), 2.0);
      float out_ = clamp((d - lane) / uTexel + 0.5, 0.0, 1.0);
      cover *= mix(1.0, bays, out_);
      lum = 0.2;
      float g = s / 2.6, cell = floor(g), a = (fract(g) - 0.5) * 2.6, t = (d - lane - 0.35) / 4.5;
      float close = 1.0 - smoothstep(0.6, 1.7, uTexel);
      // White lines between the bays, and along their open end.
      mark = bays * out_ * max(band(abs(a), 1.3, 0.06), band(d, lane + 0.1, 0.06)) * close * (1.0 - uField);
      // Two bays in three are taken. Most cars in Oman are white or silver.
      vec2 id = vec2(cell, seed * 7.0 + step(0.0, x) * 3.0);
      float taken = step(hash(id), 0.64) * bays;
      float body = clamp((0.92 - abs(a)) / uTexel + 0.5, 0.0, 1.0) * clamp((0.5 - abs(t - 0.5)) * 4.5 / uTexel + 0.5, 0.0, 1.0);
      float pick = hash(id + 17.0), paint = pick < 0.5 ? 0.95 : pick < 0.74 ? 0.6 : pick < 0.87 ? 0.34 : 0.1;
      float glass = max(step(abs(t - 0.3), 0.07), step(abs(t - 0.76), 0.05)) * step(abs(a), 0.74);
      float car = mix(paint, 0.07, glass * (1.0 - smoothstep(0.35, 0.9, uTexel)));
      // (From the driver's seat a car painted on the ground is a white patch: close to, the bays are left empty.)
      if(seed<128.0) lum = mix(lum, car, taken * body * close * mix(1.0, uCars, uField));
      // Too far to tell one car from the next: the rows keep their average tone.
      lum = mix(lum, 0.4, bays * out_ * (1.0 - close) * 0.5);
    }
    if (lit > 0.5) {
      // Lamp standards: along the median on the big roads, side to side on the rest.
      float sp = cls < 2.5 ? 44.0 : cls < 7.5 ? 38.0 : 52.0, a = (fract(s / sp) - 0.5) * sp;
      float side = cls < 1.5 ? hw - 0.4 : (mod(floor(s / sp), 2.0) < 0.5 ? hw : -hw);
      float r2 = a * a + (x - side) * (x - side);
      float pool = 0.32 * exp(-r2 / 150.0) + 0.68 * exp(-r2 / 6.0);
      glow = mix(pool, 0.15, smoothstep(2.5, 10.0, uTexel)) * (cls < 2.5 ? 1.0 : cls < 4.5 ? 0.8 : 0.55) * edge * sqrt(thin);
      // Back roads are dark; a car park is lit evenly from its masts.
      if (cls > 7.5) glow = cls > 8.5 && hw > 4.0 ? (0.012 + 0.09 * exp(-r2 / 40.0)) * cover : 0.0;
    }
    cover *= mix(1.0, whole, fine) * (1.0 - wedge) * (1.0 - hole);
  }
  gl_FragColor = vec4(mix(lum, 0.98, min(1.0, mark * 1.45) * fine) * cover, glow * step(0.001, cover), 0.0, cover);
}`;

// Under the asphalt and out beyond its edge: the kerb, the gravel shoulder, the dusty margin of a back street.
// Painted before any road surface, so wherever another road or a driveway crosses it the kerb is broken.
const VERGE_FRAG = /* glsl */`
${ROAD_HEAD}
void main() {
  ${ROAD_READ}
  float vk = vergeKind(cls, lit, rough);
  if (vk < 0.5 || fine < 0.01) discard;
  float lum = 0.0, cover = 0.0;
  float n = soft(vec2(s * 0.37, sign(x) * 9.0 + seed)), n2 = soft(vec2(s * 1.9, x * 2.3 + seed));
  if (vk < 1.5) {
    // Precast kerb units a metre long, pale concrete, and a thin edging at the back of the footway.
    float kerb = clamp((0.3 - m) / uTexel + 0.5, 0.0, 1.0);
    float joint = 1.0 - smoothstep(0.015, 0.04 + uTexel * 0.5, 0.5 - abs(fract(s) - 0.5));
    lum = 0.6 - 0.12 * joint * (1.0 - smoothstep(0.1, 0.4, uTexel)) + 0.05 * (n2 - 0.5);
    cover = max(kerb, band(m, 0.34 + footway(cls), 0.06) * 0.85) * (1.0 - uField);
  } else if (vk < 2.5) {
    float reach = 0.35 + 1.0 * n;
    cover = (1.0 - smoothstep(reach * 0.35, reach, m)) * (0.34 + 0.2 * n2);
    lum = 0.68 + 0.06 * (n2 - 0.5);
  } else {
    float reach = shoulder(cls) * (0.65 + 0.7 * n);
    cover = (1.0 - smoothstep(reach * 0.5, reach, m)) * (0.5 + 0.2 * n2);
    lum = 0.62 + 0.1 * (n2 - 0.5);
  }
  // Only beyond the asphalt's edge: the surface leaves gaps for the coloured lines, and nothing grey may fill them.
  cover *= fine * whole * clamp((hw + 2.4 - d) / uTexel, 0.0, 1.0) * clamp(m / uTexel + 0.5, 0.0, 1.0);
  gl_FragColor = vec4(lum * cover, 0.0, 0.0, cover);
}`;

// The coloured parts of a street go into the colour pictures: yellow edge lines, footway pavers, driveway aprons.
const ROADTINT_FRAG = /* glsl */`
${ROAD_HEAD}
void main() {
  ${ROAD_READ}
  if (fine < 0.01 || cls > 8.5) discard;
  float w = max(hw, uTexel * 0.7), inside = clamp((w - d) / uTexel + 0.5, 0.0, 1.0);
  vec3 col = vec3(0.0); float a = 0.0;
  float yl = yellowEdge(cls, link, rough, d, hw) * (1.0 - inJunction) * whole * (1.0 - uField);
  if (yl > 0.0) {
    float worn = 0.45 + 0.55 * soft(vec2(s * 0.07, seed * 2.3 + sign(x)));
    col = mix(vec3(0.085, 0.082, 0.075), vec3(0.50, 0.37, 0.045), worn); a = yl;
  }
  if (wedge > 0.0) { col = ${PAVER_BUFF}; a = wedge * inside; }
  if (vergeKind(cls, lit, rough) > 0.5 && vergeKind(cls, lit, rough) < 1.5) {
    float fw = footway(cls);
    float walk = clamp((m - 0.3) / uTexel + 0.5, 0.0, 1.0) * clamp((0.3 + fw - m) / uTexel + 0.5, 0.0, 1.0) * whole;
    if (walk > a) { float pick = hash(vec2(seed, 4.0)); col = pick < 0.56 ? ${PAVER_GREY} : pick < 0.86 ? ${PAVER_RED} : ${PAVER_BUFF}; a = walk; }
  }
  a *= fine;
  gl_FragColor = vec4(col * a, a);
}`;

// Where a side road meets a road that runs through: the corner is rounded, the through road's edge line and
// kerb are broken across the opening, and a track spills a fan of gravel onto the asphalt.
const MOUTH_VERT = /* glsl */`
attribute vec4 aM;
attribute vec2 aQ;
varying vec4 vM;
varying vec2 vQ;
void main() { vM = aM; vQ = aQ; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;

const MOUTH_FRAG = /* glsl */`
precision highp float;
uniform float uTexel;
varying vec4 vM;
varying vec2 vQ;
${BAND}
${ROAD_GLSL}
void main() {
  // vQ = (across, out from the through road's edge); vM = (half width, corner radius, how far in, code).
  float x = vQ.x, t = vQ.y, d = abs(x), hw = vM.x, R = vM.y, tin = vM.z;
  float cls = mod(vM.w, 16.0), rough = mod(floor(vM.w / 16.0), 2.0), kerbed = mod(floor(vM.w / 32.0), 2.0), seed = floor(vM.w / 64.0);
  float fine = 1.0 - smoothstep(0.9, 2.6, uTexel);
  if (fine < 0.01) discard;
  float u = clamp(R - t, 0.0, R), flare = t < 0.0 ? R : R - sqrt(max(R * R - u * u, 0.0));
  float half_ = hw + flare;
  float inside = clamp((half_ - d) / uTexel + 0.5, 0.0, 1.0);
  float along = clamp((t + tin) / uTexel + 0.5, 0.0, 1.0) * clamp((R + 0.4 - t) / uTexel + 0.5, 0.0, 1.0);
  float lum, cover;
  if (rough > 0.5) {
    float n = soft(vec2(x * 0.9 + seed, t * 0.9));
    lum = 0.72 + 0.06 * (n - 0.5);
    cover = inside * (1.0 - smoothstep(R * 0.3, R + 0.4, t)) * smoothstep(-tin - 0.2, 0.6 + 1.6 * n, t + tin * n) * (0.3 + 0.3 * n);
  } else {
    lum = 0.15 + min(cls, 7.0) * 0.012 + 0.02;
    cover = inside * along;
    // The kerb carried round the corner.
    float lip = clamp((half_ + 0.3 - d) / uTexel + 0.5, 0.0, 1.0) * (1.0 - inside) * step(0.0, t) * along * kerbed;
    lum = mix(lum, 0.6, lip / max(lip + cover, 0.001));
    cover = max(cover, lip);
  }
  cover *= fine;
  gl_FragColor = vec4(lum * cover, 0.0, 0.0, cover);
}`;

// The trace: for the closest levels, what road lies under each texel and exactly where the texel's centre sits
// on it. A painted line can be no sharper than its texel; from the trace the ground shader works out the distance
// from the road's centre line for every pixel on screen, and draws lines and kerbs as sharp as the screen allows.
// Two pictures, drawn one after the other (uPart): the place on the road, and what kind of road it is.
// 0: across (m, signed), its change per texel right and up, along (m, wrapped to the road's own pattern length).
// 1: half width, code (class, lit 16, unpaved 32, link 64, measured from the start 128, stop line 256, ends at a
//    through road 512; for a car-park aisle 64 and 256 are bays on its two sides, for a lesser road 256 is a
//    driveway crossing a footway and 64 that the footway is a wide one), metres past the joined road's
//    edge, seed. Nothing is blended: the last road drawn owns the texel, in the painter's order.
const TRACE_FRAG = /* glsl */`
${ROAD_HEAD}
uniform float uPart;
void main() {
  ${ROAD_READ}
  if (uPart < 0.5) {
    float period = cls > 8.5 && cls < 9.5 ? 31.2 : cls < 2.5 ? 12.0 : 9.0;
    gl_FragColor = vec4(x, dFdx(x), dFdy(x), mod(s, period) - 0.5 * period);
  } else {
    float code = cls + 16.0 * lit + 32.0 * rough + 128.0 * fromStart + 512.0 * joins;
    if (cls > 8.5 && cls < 9.5) code += 64.0 * mod(floor(fl / 8.0), 2.0) + 256.0 * mod(floor(fl / 16.0), 2.0);
    else if (cls < 4.5) code += 64.0 * link + 256.0 * joins * step(1.5, cls) * (1.0 - link) * step(jcls, 4.5);
    else code += 64.0 * step(jcls, 2.5) + 256.0 * apron;
    gl_FragColor = vec4(hw, code, clamp(dEnd - setE, -30.0, 60.0), mod(seed, 128.0));
  }
}`;

// A junction corner belongs to no one road: no lines are drawn across it.
const TRACE_MOUTH_FRAG = /* glsl */`
precision highp float;
varying vec4 vM;
varying vec2 vQ;
void main() {
  float t = vQ.y, d = abs(vQ.x), hw = vM.x, R = vM.y, tin = vM.z;
  float u = clamp(R - t, 0.0, R), flare = t < 0.0 ? R : R - sqrt(max(R * R - u * u, 0.0));
  if (d > hw + flare + 0.3 || t < -tin || t > R + 0.4) discard;
  gl_FragColor = vec4(0.0);
}`;

const RUNWAY_VERT = /* glsl */`
attribute vec4 aU;
attribute float aK;
varying vec4 vU;
varying float vK;
void main() { vU = aU; vK = aK; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;

const RUNWAY_FRAG = /* glsl */`
precision highp float;
uniform float uTexel;
varying vec4 vU;
varying float vK;
${BAND}
void main() {
  float x = vU.x, s = vU.y, L = vU.z, hw = vU.w, d = abs(x), e = min(s, L - s);
  float w = max(hw, uTexel * 0.7);
  float cover = clamp((w - d) / uTexel + 0.5, 0.0, 1.0) * min(1.0, hw / w) * clamp(e / uTexel + 0.5, 0.0, 1.0);
  float fine = 1.0 - smoothstep(1.5, 6.0, uTexel);
  float lum = 0.1, glow = 0.0;
  if (vK < 0.5) { lum = 0.7; cover *= 0.6; }
  else {
    float m = band(d, hw - 1.1, 0.45);
    m = max(m, band(x, 0.0, 0.45) * step(fract(s / 50.0), 0.6) * step(70.0, e));
    m = max(m, step(6.0, e) * step(e, 36.0) * step(fract(d / 3.6 + 0.25), 0.5) * step(1.8, d) * step(d, hw - 2.5));
    m = max(m, step(400.0, e) * step(e, 445.0) * step(abs(d - hw * 0.42), hw * 0.14));
    m = max(m, step(150.0, e) * step(e, 172.0) * step(abs(d - hw * 0.42), hw * 0.2) * step(fract(d / 3.0), 0.55));
    lum = mix(lum, 0.86, m * fine);
    // Tyre rubber darkens the touchdown zones.
    lum *= 1.0 - 0.3 * exp(-sq((e - 420.0) / 260.0)) * exp(-sq(d / (hw * 0.5)));
    // Edge lights, centre-line lights, and a bar of approach lights reaching out from each end.
    float a = (fract(s / 60.0) - 0.5) * 60.0, c = (fract(s / 30.0) - 0.5) * 30.0;
    float inside = step(0.0, e);
    float pts = exp(-(a * a + sq(d - hw - 2.0)) / 9.0) * inside + 0.6 * exp(-(c * c + x * x) / 5.0) * inside * step(29.0, hw);
    float out_ = -e;
    float ap = (fract(out_ / 30.0) - 0.5) * 30.0;
    pts += step(0.0, out_) * step(out_, 420.0) * exp(-ap * ap / 6.0) * step(d, 7.0) * step(29.0, hw);
    pts += exp(-e * e / 8.0) * step(d, hw);
    float wide = step(d, hw + 6.0) * step(-420.0 * step(29.0, hw), e);
    glow = mix(pts, 0.22 * wide, smoothstep(2.0, 9.0, uTexel)) * min(1.0, (hw + 6.0) / max(hw + 6.0, uTexel));
  }
  gl_FragColor = vec4(lum * cover, glow, 0.0, cover);
}`;

const AREA_VERT = /* glsl */`
attribute float aK;
varying float vK;
void main() { vK = aK; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;

const AREA_FRAG = /* glsl */`
precision highp float;
varying float vK;
void main() {
  // Apron, quay, runway shoulder, paved square, car park.
  float lum = vK < 0.5 ? 0.36 : vK < 1.5 ? 0.52 : vK < 2.5 ? 0.13 : vK < 3.5 ? 0.78 : 0.215;
  gl_FragColor = vec4(lum, vK < 0.5 ? 0.05 : 0.0, 0.0, 1.0) * 0.94;
}`;

// Ground with colour of its own (lawns, groves, fields, pools) is painted into a second stack of
// pictures, which the ground shader lays under the grey paint. rgb = colour, a = how much.
const GREEN_VERT = /* glsl */`
attribute float aK;
varying float vK;
varying vec2 vP;
void main() { vK = aK; vP = position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;

const GREEN_FRAG = /* glsl */`
precision highp float;
uniform float uTexel;
varying float vK;
varying vec2 vP;
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float soft(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y); }
void main() {
  float patch_ = soft(vP / 23.0), speck = soft(vP / 3.1), near = 1.0 - smoothstep(1.0, 4.0, uTexel);
  vec3 col; float a;
  if (vK < 10.5) { col = mix(vec3(0.17, 0.2, 0.1), vec3(0.3, 0.27, 0.17), patch_); a = 0.5; }                    // park: part lawn, part bare
  else if (vK < 11.5) {                                                                                           // fields in strips
    float strip = hash(floor(vec2(vP.x + vP.y * 0.3, 0.0) / 14.0));
    col = mix(vec3(0.13, 0.2, 0.07), vec3(0.3, 0.26, 0.15), step(0.55, strip)) * (0.85 + 0.3 * hash(floor(vP.yy / 31.0) + strip)); a = 0.55;
  }
  else if (vK < 12.5) {                                                                                           // watered lawn, a tree here and there
    col = mix(vec3(0.085, 0.15, 0.045), vec3(0.06, 0.125, 0.04), patch_) * (0.94 + 0.12 * (speck - 0.5) * near); a = 0.9;
    vec2 g = vP / 12.0, c = floor(g), f = fract(g) - 0.5 - (vec2(hash(c + 2.0), hash(c + 7.0)) - 0.5) * 0.6;
    float tree = step(0.7, hash(c + 13.0)), r = 0.2 + 0.1 * hash(c + 4.0);
    col *= 1.0 - 0.4 * tree * (1.0 - smoothstep(r - 0.04, r + 0.08, length(f - vec2(0.1, -0.08)))) * near;
    col = mix(col, vec3(0.03, 0.085, 0.028), tree * (1.0 - smoothstep(r - 0.05, r + 0.03, length(f))) * near);
  }
  else if (vK < 13.5) {                                                                                           // a garden: clipped lawn, hedges in rows, shrubs in flower
    col = mix(vec3(0.085, 0.16, 0.045), vec3(0.065, 0.13, 0.04), patch_); a = 0.9;
    vec2 g = vP / 4.2, c = floor(g), f = fract(g) - 0.5;
    float bush = step(0.45, hash(c + 3.0)) * (1.0 - smoothstep(0.22, 0.34, length(f))) * near;
    float kind = hash(c + 21.0);
    vec3 leaf = kind < 0.7 ? vec3(0.03, 0.09, 0.03) : kind < 0.88 ? vec3(0.42, 0.06, 0.2) : vec3(0.5, 0.38, 0.1);
    col *= 1.0 - 0.3 * step(0.45, hash(c + 3.0)) * (1.0 - smoothstep(0.2, 0.42, length(f - vec2(0.12, -0.1)))) * near;
    col = mix(col, leaf, bush);
    float hedge = step(abs(fract(vP.x / 33.0) - 0.5), 0.02) + step(abs(fract(vP.y / 33.0) - 0.5), 0.02);
    col = mix(col, vec3(0.03, 0.085, 0.03), min(hedge, 1.0) * near * 0.8);
  }
  else if (vK < 14.5) {                                                                                           // date palms and fruit trees
    vec2 g = vP / 7.5, c = floor(g), f = fract(g) - 0.5 - (vec2(hash(c), hash(c + 5.0)) - 0.5) * 0.45;
    float crown = (1.0 - smoothstep(0.26, 0.4, length(f))) * step(0.12, hash(c + 9.0));
    float shade = (1.0 - smoothstep(0.26, 0.42, length(f - vec2(0.16, -0.12)))) * step(0.12, hash(c + 9.0));
    vec3 soil = mix(vec3(0.2, 0.17, 0.1), vec3(0.11, 0.14, 0.06), patch_);
    vec3 detail = mix(soil * (1.0 - 0.45 * shade), vec3(0.035, 0.1, 0.03) * (0.8 + 0.5 * hash(c)), crown);
    col = mix(mix(soil, vec3(0.035, 0.1, 0.03), 0.42), detail, near); a = 0.9;
  }
  else if (vK < 15.5) { col = vec3(0.5, 0.43, 0.29); a = 0.9; }
  else if (vK < 16.5) { col = vec3(0.03, 0.17, 0.23); a = 1.0; }
  else if(vK>24.5){col=vec3(.47,.445,.41)*(.95+.07*patch_+.04*speck);a=1.;}   // grey interlock forecourt
  else if(vK>23.5){col=vec3(.115,.115,.12)*(.9+.14*patch_+.1*speck);a=1.;}    // asphalt bay
  else if(vK>22.5){col=vec3(.316,.23,.175);a=1.;}
  else if(vK>21.5){col=vec3(.56,.27,.18);a=1.;}
  else if(vK>18.5){
    // The public Al Alam square, light marble walks, and other paved plazas.
    col=vK<19.5 ? vec3(0.47,0.185,0.134) : vK<20.5 ? vec3(0.69,0.63,0.54) : vec3(0.53,0.48,0.415);
    col*=0.965+0.044*patch_+0.025*speck; a=1.0;
  }
  else {
    // Separate neutral path stone from the warmer showroom aprons.
    col=vK<17.5 ? vec3(0.34,0.309,0.284) : vec3(0.328,0.318,0.308);
    col*=0.92+0.1*patch_+0.06*speck; a=1.0;
  }
  gl_FragColor = vec4(col * a, a);
}`;

// Buildings share two instanced attributes: iPos = (x, ground, z, turn), iDim = (half length, half width, height, seed + 256 * kind).
const FOOT_VERT = /* glsl */`
uniform float uTexel;
attribute vec4 iPos, iDim;
varying vec4 vL;
varying float vSeed;
attribute float iLow;
void main() {
  if (iLow < 0.0) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
  vec2 h = max(iDim.xy, vec2(uTexel * 0.6)) + uTexel;
  vec2 l = position.xy * h;
  float c = cos(iPos.w), s = sin(iPos.w);
  vL = vec4(l, iDim.xy);
  vSeed = iDim.w;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(iPos.x + c * l.x - s * l.y, 0.0, iPos.z + s * l.x + c * l.y, 1.0);
}`;

const FOOT_FRAG = /* glsl */`
precision highp float;
uniform float uTexel;
varying vec4 vL;
varying float vSeed;
void main() {
  vec2 w = max(vL.zw, vec2(uTexel * 0.6));
  vec2 c = clamp((w - abs(vL.xy)) / uTexel + 0.5, 0.0, 1.0) * min(vec2(1.0), vL.zw / w);
  float cover = c.x * c.y;
  float kind = floor(vSeed / 256.0), r = fract(vSeed / 256.0);
  float lum = kind > 2.5 ? 0.9 + r * 0.3 : 1.05 + r * 0.4;
  gl_FragColor = vec4(lum * cover, (0.05 + 0.1 * fract(r * 7.3)) * cover, 0.0, cover);
}`;

const SHADE_VERT = /* glsl */`
uniform vec2 uReach;
attribute vec4 iPos, iDim;
attribute float iLow;
void main() {
  if (iLow < 0.0) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
  vec2 l = position.xy * iDim.xy;
  float c = cos(iPos.w), s = sin(iPos.w);
  vec2 p = vec2(iPos.x + c * l.x - s * l.y, iPos.z + s * l.x + c * l.y) + uReach * iDim.z * position.z;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p.x, 0.0, p.y, 1.0);
}`;

const SHADE_FRAG = /* glsl */`
precision highp float;
void main() { gl_FragColor = vec4(0.0, 0.0, 1.0, 0.0); }`;

const BOX_VERT = /* glsl */`
uniform sampler2D uShadow;
uniform float uTrim;
uniform vec3 uSun;
uniform vec4 uSUv;
uniform float uShadowAmt, uTile, uRange;
attribute vec4 iPos, iDim;
attribute float iLow;
varying vec3 vRel, vN;
varying vec4 vWall;
varying vec4 vInfo;
varying vec2 vHalf, vSunXZ;
void main() {
  // Negative depth marks a box currently replaced by its actual OSM plan.
  if (iLow < 0.0) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
  float hl = iDim.x, hs = iDim.y, h = iDim.z;
  float c = cos(iPos.w), s = sin(iPos.w);
  // The box goes well into the ground so a building on a slope has no gap under it: as far as its lowest corner on a steep one.
  vec3 l = vec3(position.x * hl, position.y > 0.5 ? h : -max(2.0 + 0.3 * (hl + hs), iLow), position.z * hs);
  // Near roof components sit on the slab. Retract vertically at the LOD boundary.
  if (iDim.w >= 1280.0) {
    // Roof fittings are seen from half a kilometre; balconies, canopies and wall units only from the street.
    float range = length((modelViewMatrix * vec4(iPos.xyz, 1.0)).xyz), far = iDim.w >= 2048.0 ? uTrim : 540.0;
    l.y = position.y * h * (1.0 - smoothstep(far * 0.7, far, range));
    if (range >= far) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
  }
  vec4 mv = modelViewMatrix * vec4(iPos.x + c * l.x - s * l.z, iPos.y + l.y, iPos.z + s * l.x + c * l.z, 1.0);
  vec4 centre = modelViewMatrix * vec4(iPos.xyz, 1.0);
  vN = vec3(c * normal.x - s * normal.z, normal.y, s * normal.x + c * normal.z);
  vRel = transpose(mat3(viewMatrix)) * mv.xyz;
  // Walls are measured along and up; the roof across its two sides.
  vWall = normal.y > 0.5 ? vec4(l.x, l.z, h, fract(iDim.w / 256.0)) : vec4(abs(normal.x) > 0.5 ? l.z : l.x, l.y, h, fract(iDim.w / 256.0));
  vHalf = vec2(hl, hs);
  vSunXZ = vec2(c*uSun.x+s*uSun.z, c*uSun.z-s*uSun.x);
  // Shade from the mountains, read once for the whole building.
  float lit = texture2D(uShadow, (clamp(uSUv.xy + iPos.xz / uTile * uSUv.zw, 0.0, 1.0) * 256.0 + 1.5) / ${TEX.toFixed(1)}).r;
  vInfo = vec4(mix(1.0, lit, uShadowAmt), floor(iDim.w / 256.0), length(centre.xyz), abs(normal.x) > 0.5 ? hs : hl);
  gl_Position = dot(centre.xyz, centre.xyz) > uRange * uRange ? vec4(2.0, 2.0, 2.0, 1.0) : projectionMatrix * mv;
}`;

const BOX_FRAG = /* glsl */`
precision highp float;
${SKY_GLSL}
uniform sampler2D uSky;
uniform vec3 uSun, uSunColor, uSkyColor, uGroundColor, uMoon;
uniform float uCamY, uHaze, uLights, uRegion;
varying vec3 vRel, vN;
varying vec4 vWall;
varying vec4 vInfo;
varying vec2 vHalf, vSunXZ;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float vnoise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y); }
// An opening in a wall, in metres from the middle of its bay: negative inside. A round head takes the top corners off.
float opening(vec2 p, float halfW, float sill, float head, float arch) {
  float ax = abs(p.x), top = head - arch * (halfW - sqrt(max(halfW * halfW - min(ax, halfW) * min(ax, halfW), 0.0)));
  return max(ax - halfW, max(sill - p.y, p.y - top));
}
float airPath(float h0, float h1, float dist, float H) {
  float dh = (h1 - h0) / H;
  float a = exp(-max(h0, 0.0) / H);
  return dist * (abs(dh) < 0.01 ? a : a * (1.0 - exp(-dh)) / dh);
}

// Intersect the roof-to-sun ray with a rooftop component in local metres.
float roofShade(vec2 p, vec2 halfSize, vec2 ray, float height, float penumbra) {
  vec2 a = (-halfSize-p) / ray, b = (halfSize-p) / ray;
  vec2 enter = min(a,b), leave = max(a,b);
  float path = min(height,min(leave.x,leave.y)) - max(0.0,max(enter.x,enter.y));
  return smoothstep(-penumbra,penumbra,path);
}

void main() {
  float dist = length(vRel);
  vec3 dir = vRel / dist, n = normalize(vN);
  // The seed is one of 256 steps. Snap it: interpolation leaves its last bits unsteady, and a hash makes speckle of that.
  float seed = floor(vWall.w * 256.0 + 0.5) / 256.0, kind = floor(vInfo.y + 0.5), roof = step(0.5, n.y);
  float u = vWall.x, v = vWall.y, h = vWall.z;
  // Omani towns are white, cream and sand; sheds are grey metal. The mix shifts by region (uRegion: 0 the capital,
  // 1 the coast, 2 the interior, 3 Dhofar): Muscat asks for white and its shades, the interior runs to sand and ochre.
  float tone = fract(seed * 5.7), tint = fract(seed * 11.3), pick = fract(seed * 7.13 + 0.31), style = fract(seed * 3.7 + 0.13);
  vec3 white = vec3(0.86, 0.85, 0.81), cream = vec3(0.83, 0.77, 0.66), sand = vec3(0.75, 0.63, 0.47), ochre = vec3(0.70, 0.53, 0.34);
  vec3 pale = vec3(0.74, 0.76, 0.76), peach = vec3(0.80, 0.69, 0.59);
  vec3 wall;
  if (uRegion < 0.5) wall = pick < 0.6 ? white : pick < 0.9 ? cream : pick < 0.96 ? sand : pale;
  else if (uRegion < 1.5) wall = pick < 0.44 ? white : pick < 0.78 ? cream : pick < 0.9 ? peach : sand;
  else if (uRegion < 2.5) wall = pick < 0.24 ? white : pick < 0.56 ? cream : pick < 0.84 ? sand : ochre;
  else wall = pick < 0.38 ? white : pick < 0.7 ? cream : pick < 0.86 ? peach : pale;
  wall *= 0.93 + 0.12 * tone;
  vec3 top = mix(vec3(0.78, 0.77, 0.74), vec3(0.78, 0.72, 0.62), tint) * (0.8 + 0.26 * tone);
  if (kind > 2.5 && kind < 3.5) { wall = vec3(0.6, 0.61, 0.62) * (0.8 + 0.3 * tone); top = mix(vec3(0.62, 0.64, 0.66), vec3(0.5, 0.56, 0.6), step(0.6, tint)) * (0.8 + 0.3 * tone); }
  if (kind > 0.5 && kind < 1.5) { wall = vec3(0.86, 0.84, 0.78); top = vec3(0.74, 0.72, 0.66); }

  vec3 albedo;
  float glass = 0.0, win = 0.0, blur = 1.0, shown = 0.0;
  vec2 cell = vec2(0.0);
  float occlusion = 0.0;
  float local = 1.0 - smoothstep(220.0, 850.0, dist);
  if (kind > 4.5) {
    albedo = wall * mix(0.82, 1.04, roof);
    if (kind < 5.5) {
      // A parapet, or the stair room. Some houses carry the stepped crenels of the old forts along the roof line.
      // The builder marks those with a parapet between 0.8 and 1 m. Too far to draw a crenel, the wall is whole.
      float run = roof > 0.5 && vHalf.y > vHalf.x ? v : u;
      if (h > 0.8 && h < 1.0 && fwidth(run) < 0.33 && fract(run / 1.3 + 0.25) > 0.5 && (roof > 0.5 || v > h * 0.6)) discard;
      albedo *= 1.0 - 0.1 * step(v, 0.06) * (1.0 - roof);
    } else if (kind < 6.5) {
      // Condensing unit with fan grille.
      float fan = 1.0 - smoothstep(0.32, 0.46, length(vec2(u,v)));
      albedo = mix(vec3(0.52,0.52,0.50), vec3(0.085), roof * fan);
      albedo *= mix(0.62, 1.0, max(roof, step(0.78, v)));
    } else if (kind < 7.5) {
      // A roof water tank: white moulded plastic, ribbed, dust settled on the lid.
      albedo = vec3(0.86, 0.86, 0.82) * (0.92 + 0.08 * step(0.5, fract(v * 3.4)));
      albedo = mix(albedo, vec3(0.74, 0.69, 0.6), roof * 0.45);
      albedo = mix(albedo, vec3(0.2), roof * (1.0 - smoothstep(0.16, 0.2, length(vec2(u, v)))));
    } else if (kind < 8.5) {
      // A balcony: rendered parapet with a coping, tiled floor inside, the slab dark from below.
      albedo = n.y > 0.5 ? wall * 0.62 : n.y < -0.5 ? wall * 0.4 : wall * (1.0 + 0.06 * step(h - 0.09, v) - 0.2 * step(v, 0.14));
    } else if (kind < 9.5) {
      // A split unit's condenser bracketed to the wall.
      float fan = 1.0 - smoothstep(0.19, 0.22, length(vec2(u - 0.08, v - h * 0.5)));
      albedo = vec3(0.76, 0.76, 0.73) * (n.y > 0.5 ? 1.0 : 0.9);
      albedo = mix(albedo, vec3(0.1), fan * (1.0 - abs(n.y)) * 0.85);
    } else {
      // A plain canopy slab over shop doors.
      albedo = n.y < -0.5 ? wall * 0.42 : wall * 0.92;
    }
  } else if (roof > 0.5) {
    float px = max(fwidth(u), fwidth(v)) + 1e-4;
    float edge = min(vHalf.x - abs(u), vHalf.y - abs(v));
    float rim = 1.0 - smoothstep(0.26 - px, 0.26 + px, edge);
    // Weathered screed, expansion joints and contact shade inside the coping.
    vec2 seams = abs(fract(vec2(u,v) / 3.0) - 0.5) * 3.0;
    float joint = 1.0 - smoothstep(0.01, 0.04 + px, min(seams.x,seams.y));
    top *= 1.0 - local * (0.32 * exp(-max(0.0,edge) * 1.35) + 0.11 * joint / (1.0 + px * 18.0));
    albedo = mix(top, wall * 1.04, rim);
    if ((kind < 0.5 || abs(kind-2.0) < 0.5) && vHalf.x < 999.0 && vHalf.x >= 3.0 && vHalf.y >= 2.6 && dist < 540.0) {
      float id = floor(seed*256.0+0.5);
      float side = mod(id,2.0) > 0.5 ? 1.0 : -1.0;
      vec2 ray = vSunXZ / max(0.12,uSun.y);
      ray = mix(vec2(-1.0),vec2(1.0),step(vec2(0.0),ray))*max(abs(ray),vec2(0.001));
      vec2 p = vec2(u*side,v);
      ray.x *= side;
      float soft = min(0.5,0.05+px*0.45);
      vec2 hit = abs(p + ray * (0.45+mod(id,7.0)*0.055)) - vHalf + 0.22;
      occlusion = smoothstep(-soft,soft,max(hit.x,hit.y))*(1.0-rim);
      if (vHalf.x > 5.0 && vHalf.y > 4.0 && mod(id,5.0)>0.5)
        occlusion = max(occlusion,roofShade(p-vHalf+vec2(2.8,2.4),vec2(1.85,1.48),ray,2.55,soft));
      vec2 fan = p+vHalf-vec2(1.7,1.55);
      if (mod(id,4.0)>0.5) occlusion = max(occlusion,roofShade(fan,vec2(0.64,0.52),ray,0.94,soft));
      if (vHalf.x > 6.0 && id > 100.0) occlusion = max(occlusion,roofShade(fan-vec2(1.6,0.0),vec2(0.64,0.52),ray,0.94,soft));
      occlusion *= 1.0 - smoothstep(380.0,540.0,dist);
    }
    if (vHalf.x>999.0 && vInfo.w<0.0 && dist<540.0) {
      vec2 ray=uSun.xz/max(0.12,uSun.y);
      ray=mix(vec2(-1.),vec2(1.),step(vec2(0.),ray))*max(abs(ray),vec2(0.001));
      float height=1.95+mod(floor(seed*256.+.5),4.)*.14;
      float fade=1.-smoothstep(378.,540.,dist);
      vec2 p=vec2(u,v);
      occlusion=roofShade(p,vec2(1.36,1.36),ray,height*fade,min(.5,.08+px*.45))*fade;
      albedo*=1.-.32*fade*exp(-max(length(p)-1.45,0.)*1.6);
    }
    if (kind > 2.5) albedo *= 1.0 - 0.15 * step(0.5, fract(v / 1.2)) * (1.0 - smoothstep(0.15, 0.6, px));
  } else {
    // Fit complete bays between corners, and full storeys below the parapet.
    float span = max(0.1, vInfo.w * 2.0);
    float bays = max(1.0, floor(span / (3.0 + tint * 1.5) + 0.5));
    float levels = max(1.0, floor((h - 0.7) / 3.3 + 0.5));
    float bayW = span / bays, storey = max(1.0, h - 0.7) / levels;
    vec2 g = vec2((u / span + 0.5) * bays, v / storey);
    cell = floor(g);
    vec2 f = fract(g), px = fwidth(g) + 1e-4;
    float aa = max(px.x, px.y);
    shown = step(0.0, v) * step(v, h - 0.7) * (kind > 2.5 ? 0.0 : 1.0);
    blur = smoothstep(0.22, 0.85, aa);
    float detail = local * (1.0 - blur);
    float x = abs(f.x - 0.5);
    if (kind > 2.5) {
      // Sheds: panel seams, lower loading bays and a high strip of shaded glazing.
      float panel = 1.0 - smoothstep(0.02,0.06+px.x,x);
      float door = step(0.52,fract(cell.x*0.381+seed)) * step(x,0.39) * step(v,3.4) * step(0.0,v);
      albedo = wall * (1.0 - detail * (0.24*panel + 0.46*door + 0.54*step(abs(v-h+1.6),0.46)*step(x,0.42)*step(5.0,h)));
      albedo *= 1.0 - detail * 0.28 * exp(-abs(v-h+0.58)*6.0);
    } else {
      // The opening of this bay, in metres: a window; on the ground floor of a block a shop front
      // (arcaded in the interior towns); in the middle bay of a house its door.
      vec2 p = vec2((f.x - 0.5) * bayW, f.y * storey);
      float ground = step(cell.y, 0.5);
      float halfW = bayW * (0.16 + tone * 0.09), sill = 0.24 * storey, head = 0.79 * storey, arch = 0.0, depth = 0.16;
      if (kind < 1.5 && tint > 0.46) arch = 1.0;
      if (kind > 1.5 && tint < 0.45) halfW = bayW * 0.39;
      float shop = ground * step(1.5, kind) * step(0.3, style);
      float door = ground * step(kind, 0.5) * step(abs(cell.x - floor(bays * 0.5)), 0.5);
      if (shop > 0.5) { halfW = bayW * 0.41; sill = 0.1; head = min(2.8, storey - 0.55); depth = 0.3; arch = uRegion > 1.5 && uRegion < 2.5 ? 1.0 : 0.0; }
      if (door > 0.5) { halfW = 0.62; sill = 0.0; head = 2.2; depth = 0.22; arch = step(0.5, tint); }
      float aam = max(px.x * bayW, px.y * storey) * 0.6 + 1e-3;
      float sd = opening(p, halfW, sill, head, arch);
      win = 1.0 - smoothstep(-aam, aam, sd);
      // The glass sits back in the wall: follow the sight line in to it, and where it meets the side of the
      // opening first show the reveal instead: the sill catching the light, the head and far jamb in shade.
      vec3 tangent = normalize(vec3(n.z, 0.0, -n.x) + 1e-5);
      tangent *= sign(dot(dFdx(vRel), tangent) * dFdx(u) + dot(dFdy(vRel), tangent) * dFdy(u) + 1e-9);
      vec2 slide = vec2(dot(dir, tangent), dir.y) * (depth / max(-dot(dir, n), 0.2)) * detail;
      vec2 q = p + slide;
      float sdq = opening(q, halfW, sill, head, arch);
      float pane = win * (1.0 - smoothstep(-aam, aam, sdq));
      float reveal = win - pane;
      // What stands in the opening.
      vec3 inside; float shine = 1.0;
      if (door > 0.5) {
        // A panelled door, timber or painted steel.
        inside = mix(vec3(0.21, 0.13, 0.08), vec3(0.3, 0.31, 0.33), step(0.7, tone)) * (0.85 + 0.3 * step(0.5, fract(q.y / 0.55)) * step(abs(abs(q.x) - 0.3), 0.2));
        shine = 0.0;
      } else {
        inside = mix(vec3(0.027,0.049,0.068),vec3(0.16,0.23,0.27),tint) * (0.55 + 0.6 * hash(cell + seed));
        // Frame and mullions: white aluminium, or bronze.
        vec3 frame = style < 0.55 ? vec3(0.78, 0.78, 0.76) : vec3(0.2, 0.15, 0.11);
        float bars = shop > 0.5 ? step(0.47, abs(fract(q.x / 1.25) - 0.5)) * step(0.5, bayW) : step(abs(q.x), 0.028) * step(0.5, halfW);
        float edgeBar = 1.0 - smoothstep(0.045, 0.06 + aam, -sdq);
        inside = mix(inside, frame, max(bars, edgeBar) * detail);
        // A third of the shops are shut: a ribbed roller shutter.
        if (shop > 0.5 && hash(cell + seed * 31.0) < 0.34) { inside = vec3(0.5, 0.51, 0.52) * (0.82 + 0.18 * step(0.5, fract(q.y / 0.085))) * (0.9 + 0.2 * hash(cell)); shine = 0.0; }
        // Drawn curtains or a blind behind some panes.
        else if (shop < 0.5 && hash(cell * 1.7 + seed * 13.0) < 0.3) inside = mix(inside, vec3(0.62, 0.58, 0.5), 0.55 * step(q.y, sill + (head - sill) * (0.5 + 0.5 * hash(cell + 5.0))));
      }
      // With the sun on the wall, the head and one jamb throw their shadow in onto whatever stands in the opening,
      // and a sill stands out under each window with its own line of shade below.
      float facing = dot(n, uSun), sillLine = 0.0, sillShade = 0.0;
      if (facing > 0.04) {
        vec2 thrown = vec2(dot(tangent, uSun), uSun.y) * (depth / max(facing, 0.12)) * detail;
        inside *= mix(0.5, 1.0, 1.0 - smoothstep(-aam, aam, opening(q + thrown, halfW, sill, head, arch)));
      }
      if (shop < 0.5 && door < 0.5) {
        float under = sill - p.y, wide = step(abs(p.x), halfW + 0.09);
        sillLine = wide * step(0.0, under) * step(under, 0.07);
        sillShade = wide * step(0.07, under) * (1.0 - smoothstep(0.07, 0.07 + 0.09 * clamp(uSun.y / max(facing, 0.2), 0.3, 3.0), under)) * step(0.0, facing);
      }
      glass = mix(pane * shine, 0.27, blur) * shown;
      // Recessed balcony bays on blocks, a string course under each floor, the parapet's shadow line.
      float bay = step(0.64,fract((cell.x + 1.0) * 0.33333 + seed));
      wall *= 1.0 - 0.15 * bay * step(1.5,kind) * shown * (1.0 - ground);
      // Rain and dust run down from the roof line and from every sill; sand is splashed up from the ground.
      float streak = smoothstep(0.42, 0.8, vnoise(vec2(u * 1.9 + seed * 40.0, v * 0.11)));
      wall *= 1.0 - detail * (0.2 * streak * exp(-max(h - 0.7 - v, 0.0) * 0.45)
        + 0.16 * (1.0 - smoothstep(0.0, 0.9, sill - p.y)) * step(p.y, sill) * step(abs(p.x), halfW) * (1.0 - shop) * (1.0 - door) * shown);
      wall = mix(wall, vec3(0.66, 0.56, 0.43), 0.3 * local * (1.0 - smoothstep(0.0, 0.8, v)) * step(0.0, v));
      // Above a shop front: a blank fascia board, and the shade it throws on the glass.
      if (shop > 0.5) {
        float board = step(head + 0.12, p.y) * step(p.y, head + 0.8) * step(abs(p.x), bayW * 0.47);
        vec3 panel = mix(vec3(0.6, 0.61, 0.62), mix(vec3(0.5, 0.42, 0.33), vec3(0.36, 0.43, 0.5), hash(cell + 7.0)), 0.55 * step(0.45, hash(cell + seed * 3.0)));
        wall = mix(wall, panel, board * detail * step(arch, 0.5));
        inside *= 1.0 - 0.35 * smoothstep(head - 0.7, head, q.y);
      }
      // A projecting hood over the window on some houses.
      float hood = step(style, 0.4) * step(kind, 0.5) * (1.0 - door) * step(head, p.y) * step(p.y, head + 0.1) * step(abs(p.x), halfW + 0.14) * shown;
      vec3 side = wall * (q.y < sill ? 1.06 : q.y > head - arch * halfW ? 0.5 : 0.7);
      albedo = mix(wall, mix(side, inside, pane / max(win, 1e-3)), win * shown);
      // Far off, a wall keeps the average tone of its windows.
      albedo = mix(albedo, mix(wall, inside, 0.27 * shown * (1.0 - door)), blur);
      albedo *= 1.0 + detail * shown * (0.1 * hood + 0.09 * sillLine - 0.26 * sillShade);
      float ledge = 1.0 - smoothstep(0.025,0.055+aa,abs(f.y-0.94));
      albedo *= 1.0 - detail * (0.3 * ledge * shown * step(0.45, style) + 0.28 * exp(-abs(v-h+0.58)*6.0));
      win = pane * shine;
      // Below the floor line on a slope: the foundation, rendered rough and left unpainted.
      if (v < 0.0) albedo = mix(vec3(0.5, 0.47, 0.42), wall, 0.35) * (0.86 + 0.14 * vnoise(vec2(u * 2.0, v * 2.0)));
    }
    albedo *= mix(0.48, 1.0, smoothstep(-0.4, 2.3, v));
  }

  float ndl = max(dot(n, uSun), 0.0) * vInfo.x * (1.0 - occlusion);
  // Walls see half the sky and are crowded by their neighbours.
  vec3 col = albedo * 0.9 * (uSunColor * ndl + uSkyColor * mix(0.55, 1.0, roof) + uGroundColor * (1.0 - n.y) * 1.2
    + uMoon * (0.35 + 0.65 * max(dot(n, vec3(-0.42, 0.66, 0.62)), 0.0)));
  col *= 1.0 - 0.35 * uLights;
  // Glass throws back a little of the sky.
  col += texture2D(uSky, skyUv(normalize(reflect(dir, n) * vec3(1.0, 1.0, 1.0) + vec3(0.0, 0.25, 0.0)))).rgb * glass * 0.05 * (1.0 - blur);
  if (uLights > 0.01) {
    float on = step(hash(cell + seed * 91.0), 0.24) * (0.4 + 0.6 * hash(cell.yx + 3.1));
    col += vec3(1.0, 0.72, 0.4) * mix(win * on, 0.03, blur) * shown * uLights * 0.34;
  }

  float h1 = uCamY + vRel.y;
  float pathM = airPath(uCamY, h1, dist, 1300.0), pathR = airPath(uCamY, h1, dist, 8000.0);
  vec3 trans = exp(-(BETA_R * pathR + vec3(BETA_M * 1.1 * uHaze) * pathM));
  vec3 hdir = normalize(vec3(dir.x, max(dir.y, 0.0) + 0.012, dir.z));
  col = col * trans + texture2D(uSky, skyUv(hdir)).rgb * (1.0 - trans);

  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

// A mosque gets a dome and a minaret: the same light as the boxes, on a shape of its own.
const DOME_VERT = /* glsl */`
uniform float uRange;
attribute vec4 iPos, iDim;
varying vec3 vRel, vN;
varying vec2 vInfo;
void main() {
  // iDim = (radius, height scale, part, seed): part 0 is the dome, 1 the minaret.
  vec3 p = iPos.xyz + vec3(position.x * iDim.x, position.y * iDim.y, position.z * iDim.x);
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  vN = normalize(vec3(normal.x * iDim.y, normal.y * iDim.x, normal.z * iDim.y));
  vRel = transpose(mat3(viewMatrix)) * mv.xyz;
  vInfo = vec2(iDim.z, position.y);
  vec4 centre = modelViewMatrix * vec4(iPos.xyz, 1.0);
  gl_Position = dot(centre.xyz, centre.xyz) > uRange * uRange ? vec4(2.0, 2.0, 2.0, 1.0) : projectionMatrix * mv;
}`;

const DOME_FRAG = /* glsl */`
precision highp float;
${SKY_GLSL}
uniform sampler2D uSky;
uniform vec3 uSun, uSunColor, uSkyColor, uGroundColor, uMoon;
uniform float uCamY, uHaze, uLights;
varying vec3 vRel, vN;
varying vec2 vInfo;
float airPath(float h0, float h1, float dist, float H) {
  float dh = (h1 - h0) / H;
  float a = exp(-max(h0, 0.0) / H);
  return dist * (abs(dh) < 0.01 ? a : a * (1.0 - exp(-dh)) / dh);
}
void main() {
  float dist = length(vRel);
  vec3 dir = vRel / dist, n = normalize(vN);
  vec3 albedo = vInfo.x < 0.5 ? vec3(0.83, 0.74, 0.5) : vec3(0.86, 0.84, 0.78);
  float ndl = max(dot(n, uSun), 0.0);
  vec3 col = albedo * 0.9 * (uSunColor * ndl + uSkyColor * (0.5 + 0.5 * n.y) + uGroundColor * (1.0 - n.y) * 1.2
    + uMoon * (0.35 + 0.65 * max(dot(n, vec3(-0.42, 0.66, 0.62)), 0.0)));
  // Mosques are floodlit after dark.
  col += albedo * vec3(1.0, 0.82, 0.55) * uLights * 0.12;
  float h1 = uCamY + vRel.y;
  float pathM = airPath(uCamY, h1, dist, 1300.0), pathR = airPath(uCamY, h1, dist, 8000.0);
  vec3 trans = exp(-(BETA_R * pathR + vec3(BETA_M * 1.1 * uHaze) * pathM));
  vec3 hdir = normalize(vec3(dir.x, max(dir.y, 0.0) + 0.012, dir.z));
  col = col * trans + texture2D(uSky, skyUv(hdir)).rgb * (1.0 - trans);
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

function quadGeometry() {
  const g = new THREE.InstancedBufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3));
  g.setIndex([0, 1, 2, 0, 2, 3]);
  return g;
}

// A rectangle swept along a line: the rectangle, its copy at the far end, and the four sides between.
function sweepGeometry() {
  const g = new THREE.InstancedBufferGeometry(), c = [[-1, -1], [1, -1], [1, 1], [-1, 1]], pos = [], idx = [0, 1, 2, 0, 2, 3, 4, 5, 6, 4, 6, 7];
  for (let k = 0; k < 2; k++) for (const [x, y] of c) pos.push(x, y, k);
  for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; idx.push(i, j, j + 4, i, j + 4, i + 4); }
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  return g;
}

function boxGeometry() {
  const g = new THREE.InstancedBufferGeometry(), pos = [], nor = [], idx = [];
  const face = (n, pts) => {
    const b = pos.length / 3;
    for (const p of pts) { pos.push(...p); nor.push(...n); }
    idx.push(b, b + 1, b + 2, b, b + 2, b + 3);
  };
  face([0, 0, 1], [[-1, 0, 1], [1, 0, 1], [1, 1, 1], [-1, 1, 1]]);
  face([0, 0, -1], [[1, 0, -1], [-1, 0, -1], [-1, 1, -1], [1, 1, -1]]);
  face([1, 0, 0], [[1, 0, 1], [1, 0, -1], [1, 1, -1], [1, 1, 1]]);
  face([-1, 0, 0], [[-1, 0, -1], [-1, 0, 1], [-1, 1, 1], [-1, 1, -1]]);
  face([0, 1, 0], [[-1, 1, 1], [1, 1, 1], [1, 1, -1], [-1, 1, -1]]);
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setIndex(idx);
  return g;
}

// Wall fittings are seen from below, so their box has an underside.
function trimGeometry() {
  const g = boxGeometry(), pos = Array.from(g.attributes.position.array), nor = Array.from(g.attributes.normal.array), idx = Array.from(g.index.array), b = pos.length / 3;
  pos.push(-1, 0, -1, 1, 0, -1, 1, 0, 1, -1, 0, 1); for (let i = 0; i < 4; i++) nor.push(0, -1, 0);
  idx.push(b, b + 1, b + 2, b, b + 2, b + 3);
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setIndex(idx);
  return g;
}

// A water tank: a twelve-sided drum with a lid, unit radius and height, in the same layout as the box.
function drumGeometry() {
  const g = new THREE.InstancedBufferGeometry(), pos = [], nor = [], idx = [], N = 12;
  for (let k = 0; k <= N; k++) { const a = k / N * Math.PI * 2, c = Math.cos(a), s = Math.sin(a); pos.push(c, 0, s, c, 1, s); nor.push(c, 0, s, c, 0, s); }
  for (let k = 0; k < N; k++) { const a = k * 2; idx.push(a, a + 1, a + 3, a, a + 3, a + 2); }
  const lid = pos.length / 3;
  pos.push(0, 1, 0); nor.push(0, 1, 0);
  for (let k = 0; k <= N; k++) { const a = k / N * Math.PI * 2; pos.push(Math.cos(a), 1, Math.sin(a)); nor.push(0, 1, 0); }
  for (let k = 0; k < N; k++) idx.push(lid, lid + 2 + k, lid + 1 + k);
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setIndex(idx);
  return g;
}

// A dome on a short drum, and a slim tower with a cap, both lathed from a profile. Unit radius, unit height.
function latheGeometry(profile, segments) {
  const g = new THREE.InstancedBufferGeometry(), pos = [], nor = [], idx = [];
  for (let i = 0; i < profile.length; i++) {
    const [r, y] = profile[i];
    const a = profile[Math.max(0, i - 1)], b = profile[Math.min(profile.length - 1, i + 1)];
    let nr = b[1] - a[1], ny = a[0] - b[0];
    const len = Math.hypot(nr, ny) || 1; nr /= len; ny /= len;
    for (let k = 0; k <= segments; k++) {
      const t = k / segments * Math.PI * 2, c = Math.cos(t), s = Math.sin(t);
      pos.push(r * c, y, r * s); nor.push(nr * c, ny, nr * s);
    }
  }
  const row = segments + 1;
  for (let i = 0; i < profile.length - 1; i++) for (let k = 0; k < segments; k++) {
    const a = i * row + k, b = a + 1, c = a + row, d = c + 1;
    idx.push(a, c, b, b, c, d);
  }
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setIndex(idx);
  return g;
}
const DOME = [[1, 0], [1, 0.22]];
for (let i = 1; i <= 7; i++) { const t = i / 7 * Math.PI / 2; DOME.push([Math.cos(t) * 0.98, 0.22 + Math.sin(t) * 0.78]); }
const MINARET = [[1, 0], [0.82, 0.62], [1.25, 0.63], [1.25, 0.67], [0.7, 0.68], [0.62, 0.86], [0.95, 0.87], [0.95, 0.9], [0.5, 0.91], [0, 1]];

// Roads arrive as runs of points; each becomes a ribbon whose width the picture's scale decides.
// ends: four bytes a line (setback and kind at its start, then at its end), or nothing where that is not known.
function ribbons(buf, size, ox=0, oz=0, ends=null) {
  const parked=[], mouths=[];
  const dv = new DataView(buf), n = dv.getUint32(4, true), total = dv.getUint32(8, true);
  let o = 12;
  const cls = new Uint8Array(buf, o, n); o += n;
  const flg = new Uint8Array(buf, o, n); o += n; o += o & 1;
  const cnt = new Uint16Array(buf.slice(o, o + n * 2)); o += n * 2;
  const pts = new Uint16Array(buf.slice(o, o + total * 4));
  const pos = new Float32Array(total * 6), nrm = new Float32Array(total * 4), sty = new Float32Array(total * 8), end = new Float32Array(total * 8), idx = new Uint32Array(Math.max(0, total - n) * 6);
  const starts = new Uint32Array(n);
  for (let i = 0, p = 0; i < n; i++) { starts[i] = p; p += cnt[i]; }
  // Each line's stretch of the index and the box it lies in, so the lines near a point can be picked out later.
  const ranges = new Uint32Array(n * 2), boxes = new Float32Array(n * 4); let kept = 0;
  const k = size / 65535;
  let v = 0, q = 0;
  // Lesser roads first, so the main road is painted over the junction.
  for (let i = n - 1; i >= 0; i--) {
    const c = cls[i], f = flg[i], m = cnt[i], s0 = starts[i];
    const hw = (f & 2) ? (c === 8 ? 1.9 : 2.4) : ((f & 4) && c <= 2) ? 4.0 : (c === 9 && (f & 24)) ? HALF[9] + BAY : HALF[c] || 3;
    let code = c + 16 * f + 512 * (i % 97);
    // Use the same along-road coordinates and side flags as the painted bays.
    const ax=ox+pts[2*s0]*k, az=oz+pts[2*s0+1]*k;
    const retail=c===9 && (f&24) && (
      (Math.abs(ax-265387)<96 && Math.abs(az+238392)<68) ||
      (Math.abs(ax-265219)<43 && Math.abs(az+238138)<42) ||
      (Math.abs(ax-247437)<390 && Math.abs(az+233697)<390) ||
      (Math.abs(ax-249700)<240 && Math.abs(az+234460)<280) ||
      (Math.abs(ax-265344)<108 && Math.abs(az+233182)<108) ||
      (Math.abs(ax-168398)<105 && Math.abs(az+251893)<105));
    if(retail) code+=65536;
    let along = 0, first = v, px = 0, pz = 0, dx0 = 0, dz0 = 0, used = 0, sx = 0, sz = 0, sdx = 0, sdz = 0, ldx = 0, ldz = 0;
    const q0 = q; let bx0 = 1e9, bz0 = 1e9, bx1 = -1e9, bz1 = -1e9;
    for (let j = 0; j < m; j++) {
      const x = pts[(s0 + j) * 2] * k, z = pts[(s0 + j) * 2 + 1] * k;
      if (j > 0 && Math.abs(x - px) + Math.abs(z - pz) < 0.05) continue;
      // Direction out of this point, from the next point that is not on top of it.
      let dx1 = 0, dz1 = 0;
      for (let t = j + 1; t < m; t++) {
        const ax = pts[(s0 + t) * 2] * k - x, az = pts[(s0 + t) * 2 + 1] * k - z, len = Math.hypot(ax, az);
        if (len > 0.05) { dx1 = ax / len; dz1 = az / len; break; }
      }
      if (used === 0) { dx0 = dx1; dz0 = dz1; sx = x; sz = z; sdx = dx1; sdz = dz1; }
      else {
        const length=Math.hypot(x-px,z-pz);
        ldx = (x - px) / length; ldz = (z - pz) / length;
        if(retail && length>5){
          const dx=(x-px)/length,dz=(z-pz)/length;
          for(let cell=Math.ceil((along+2.8)/2.6-0.5);(cell+0.5)*2.6<along+length-2.8;cell++){
            const run=(cell+0.5)*2.6-along;
            for(const side of [1,-1]){
              if(!(f&(side>0?8:16))) continue;
              const id=(Math.imul(i+3,731)+cell*337+side*137)>>>0;
              if((id*97)%101>66) continue;
              parked.push([ox+px+run*dx+side*5.5*dz,oz+pz+run*dz-side*5.5*dx,side*dz,-side*dx,id]);
            }
          }
        }
        along+=length;
      }
      if (dx1 === 0 && dz1 === 0) { dx1 = dx0; dz1 = dz0; }
      // The mitre: left of travel is (dz, -dx) with north up.
      let nx = dz0 + dz1, nz = -(dx0 + dx1);
      const len = Math.hypot(nx, nz);
      if (len < 0.2) { nx = dz1; nz = -dx1; } else { nx /= len; nz /= len; }
      const scale = 1 / Math.max(0.5, nx * dz1 - nz * dx1);
      if (x < bx0) bx0 = x; if (x > bx1) bx1 = x; if (z < bz0) bz0 = z; if (z > bz1) bz1 = z;
      for (let side = 1; side >= -1; side -= 2) {
        pos[v * 3] = x; pos[v * 3 + 2] = z;
        nrm[v * 2] = nx * scale; nrm[v * 2 + 1] = nz * scale;
        sty[v * 4] = side; sty[v * 4 + 1] = hw; sty[v * 4 + 2] = along; sty[v * 4 + 3] = code;
        v++;
      }
      if (used > 0) { const a = v - 4; idx[q++] = a; idx[q++] = a + 1; idx[q++] = a + 2; idx[q++] = a + 1; idx[q++] = a + 3; idx[q++] = a + 2; }
      px = x; pz = z; dx0 = dx1; dz0 = dz1; used++;
    }
    if (used < 2) { v = first; continue; }
    ranges[kept * 2] = q0; ranges[kept * 2 + 1] = q; boxes.set([bx0 - hw - 6, bz0 - hw - 6, bx1 + hw + 6, bz1 + hw + 6], kept * 4); kept++;
    // How the line ends, on every one of its points; and a rounded corner where it meets a road that runs through.
    const e = ends ? i * 4 : -1, s0b = e < 0 ? 0 : ends[e] * 0.25, k0 = e < 0 ? 0 : ends[e + 1], s1b = e < 0 ? 0 : ends[e + 2] * 0.25, k1 = e < 0 ? 0 : ends[e + 3];
    for (let t = first; t < v; t++) { end[t * 4] = along; end[t * 4 + 1] = s0b; end[t * 4 + 2] = s1b; end[t * 4 + 3] = k0 + 256 * k1; }
    if (c > 8) continue;
    const rough = (f & 2) ? 1 : 0;
    for (const [kind, back, ex, ez, ux, uz] of [[k0, s0b, sx, sz, sdx, sdz], [k1, s1b, px, pz, -ldx, -ldz]]) {
      // (ux, uz) runs from the end back along the line, away from the through road.
      if ((kind & 7) !== 2 || (kind & 8) || along < back + 4) continue;
      const jc = kind >> 4, R = c === 8 ? 1.4 : c >= 5 ? 3.2 : 5.0, tin = jc <= 2 ? 1.35 : 0.85;
      const kerbed = (f & 1) && !rough && jc >= 2 && jc <= 4 && c <= 7 ? 1 : 0;
      mouths.push(ex + ux * back, ez + uz * back, ux, uz, hw, rough ? Math.max(R, 4.5) : R, rough ? Math.min(back, 3.2) : tin, Math.min(c, 15) + 16 * rough + 32 * kerbed + 64 * (i % 97));
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos.subarray(0, v * 3), 3));
  g.userData.parked=parked;
  g.userData.lines = { count: kept, ranges, boxes };
  g.setAttribute('aN', new THREE.BufferAttribute(nrm.subarray(0, v * 2), 2));
  g.setAttribute('aS', new THREE.BufferAttribute(sty.subarray(0, v * 4), 4));
  g.setAttribute('aT', new THREE.BufferAttribute(end.subarray(0, v * 4), 4));
  if (mouths.length) {
    // One quad to a corner, in the corner's own axes.
    const count = mouths.length / 8, mp = new Float32Array(count * 12), mq = new Float32Array(count * 8), mm = new Float32Array(count * 16), mi = new Uint32Array(count * 6);
    for (let j = 0; j < count; j++) {
      const [cx, cz, ux, uz, half, R, tin, code] = mouths.slice(j * 8, j * 8 + 8), wide = half + R + 0.8;
      [[-wide, -tin - 0.5], [wide, -tin - 0.5], [wide, R + 0.9], [-wide, R + 0.9]].forEach(([a, t], n) => {
        const o = j * 4 + n;
        mp[o * 3] = cx + ux * t + uz * a; mp[o * 3 + 2] = cz + uz * t - ux * a;
        mq[o * 2] = a; mq[o * 2 + 1] = t;
        mm[o * 4] = half; mm[o * 4 + 1] = R; mm[o * 4 + 2] = tin; mm[o * 4 + 3] = code;
      });
      mi.set([j * 4, j * 4 + 1, j * 4 + 2, j * 4, j * 4 + 2, j * 4 + 3], j * 6);
    }
    const mg = new THREE.BufferGeometry();
    mg.setAttribute('position', new THREE.BufferAttribute(mp, 3)); mg.setAttribute('aQ', new THREE.BufferAttribute(mq, 2)); mg.setAttribute('aM', new THREE.BufferAttribute(mm, 4));
    mg.setIndex(new THREE.BufferAttribute(mi, 1));
    mg.boundingSphere = new THREE.Sphere(new THREE.Vector3(size / 2, 0, size / 2), size * 0.75);
    g.userData.mouths = mg;
  }
  g.setIndex(new THREE.BufferAttribute(idx.subarray(0, q), 1));
  g.boundingSphere = new THREE.Sphere(new THREE.Vector3(size / 2, 0, size / 2), size * 0.75);
  return g;
}

// Bridges and flyovers: real decks, off the ground, with barriers and piers.
const DECK = 1.4, RAIL = 0.85, FOOT = 2.5;

const SPAN_VERT = /* glsl */`
uniform sampler2D uShadow;
uniform vec4 uSUv;
uniform float uShadowAmt, uTile;
attribute vec3 aUV;
attribute vec4 aInfo;
varying vec3 vRel, vN;
varying vec3 vUV;
varying vec4 vInfo;
varying float vLit;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vN = normal; vUV = aUV; vInfo = aInfo;
  vRel = transpose(mat3(viewMatrix)) * mv.xyz;
  float lit = texture2D(uShadow, (clamp(uSUv.xy + position.xz / uTile * uSUv.zw, 0.0, 1.0) * 256.0 + 1.5) / ${TEX.toFixed(1)}).r;
  vLit = mix(1.0, lit, uShadowAmt);
  gl_Position = projectionMatrix * mv;
}`;

const SPAN_FRAG = /* glsl */`
precision highp float;
${SKY_GLSL}
uniform sampler2D uSky;
uniform vec3 uSun, uSunColor, uSkyColor, uGroundColor, uMoon;
uniform float uCamY, uHaze, uLights;
varying vec3 vRel, vN;
varying vec3 vUV;
varying vec4 vInfo;
varying float vLit;
float airPath(float h0, float h1, float dist, float H) {
  float dh = (h1 - h0) / H;
  float a = exp(-max(h0, 0.0) / H);
  return dist * (abs(dh) < 0.01 ? a : a * (1.0 - exp(-dh)) / dh);
}
float stripe(float x, float hw, float px) { return 1.0 - smoothstep(hw - px, hw + px, abs(x)); }
void main() {
  float dist = length(vRel);
  vec3 dir = vRel / dist, n = normalize(vN);
  float kind = vInfo.x, hw = vInfo.y, lamps = vInfo.z, cls = vInfo.w;
  float u = vUV.x, s = vUV.y;
  vec3 concrete = vec3(0.50, 0.49, 0.46), albedo;
  float glow = 0.0;
  if (kind < 0.5) {
    // The road itself, marked as the painted roads are, between two kerbs.
    float px = fwidth(u) + 1e-4, d = abs(u);
    float fine = 1.0 - smoothstep(0.3, 1.1, px), dash = step(fract(s / 12.0), 0.34), mark = 0.0;
    float slip = step(cls, 2.5) * step(hw, 4.5);
    if (cls < 2.5 && slip < 0.5) mark = stripe(d - (hw - 0.85), 0.11, px);
    if (cls < 0.5 && slip < 0.5) mark = max(mark, stripe(d - 1.85, 0.09, px) * dash);
    else if (cls < 4.5 && slip < 0.5) mark = max(mark, stripe(u, 0.09, px) * dash);
    albedo = vec3(mix(0.15 + min(cls, 7.0) * 0.012, 0.86, mark * fine) * 0.44);      // the same tone the ground paint comes out at
    // The kerb comes in as the road leaves the ground; at the foot of the ramp it is plain road, edge to edge.
    albedo = mix(albedo, concrete, smoothstep(hw - 0.45 - px, hw - 0.45 + px, d) * vUV.z);
    if (lamps > 0.5) {
      float sp = cls < 2.5 ? 44.0 : 38.0, a = (fract(s / sp) - 0.5) * sp;
      float side = cls < 1.5 ? hw - 0.4 : (mod(floor(s / sp), 2.0) < 0.5 ? hw : -hw);
      float r2 = a * a + (u - side) * (u - side);
      glow = (0.32 * exp(-r2 / 150.0) + 0.68 * exp(-r2 / 6.0)) * (cls < 2.5 ? 1.0 : 0.8);
    }
  } else if (kind < 1.5) {
    // Barriers and walls: cast panels, weathered toward the ground.
    albedo = concrete * (0.95 + 0.05 * step(0.5, fract(s / 12.0)));
    albedo *= mix(0.8, 1.0, smoothstep(-5.0, 0.0, u));
    albedo *= 1.0 - 0.18 * (1.0 - smoothstep(0.0, 0.12 + fwidth(u), abs(u)));
  } else if (kind < 2.5) albedo = concrete * 0.9;
  else albedo = concrete * 0.62;

  float ndl = max(dot(n, uSun), 0.0) * vLit;
  vec3 col = albedo * (uSunColor * ndl + uSkyColor * (0.55 + 0.45 * n.y) + uGroundColor * (1.0 - n.y)
    + uMoon * (0.35 + 0.65 * max(dot(n, vec3(-0.42, 0.66, 0.62)), 0.0)));
  col += vec3(1.0, 0.68, 0.36) * glow * uLights * 0.24;

  float h1 = uCamY + vRel.y;
  float pathM = airPath(uCamY, h1, dist, 1300.0), pathR = airPath(uCamY, h1, dist, 8000.0);
  vec3 trans = exp(-(BETA_R * pathR + vec3(BETA_M * 1.1 * uHaze) * pathM));
  vec3 hdir = normalize(vec3(dir.x, max(dir.y, 0.0) + 0.012, dir.z));
  col = col * trans + texture2D(uSky, skyUv(hdir)).rgb * (1.0 - trans);

  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

// On the ground pictures: the painted road is wiped from under an open span, and the deck throws its shadow.
const WIPE_VERT = /* glsl */`attribute float aOn; varying float vOn; void main() { vOn = aOn; gl_Position = projectionMatrix * modelViewMatrix * vec4(position.x, 0.0, position.z, 1.0); }`;
const WIPE_FRAG = /* glsl */`precision highp float; varying float vOn; void main() { gl_FragColor = vec4(0.0, 0.0, 0.0, clamp(vOn, 0.0, 1.0)); }`;
const CAST_VERT = /* glsl */`
uniform vec2 uReach;
attribute float aLift;
void main() {
  vec2 p = position.xz + uReach * aLift;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p.x, 0.0, p.y, 1.0);
}`;

// Turn a tile of bridge paths into the deck mesh, the strip to wipe and the shadow to cast.
function spans(buf, size) {
  const dv = new DataView(buf), np = dv.getUint32(4, true), nv = dv.getUint32(8, true), ub = dv.getUint32(12, true);
  const head = 16, vo = head + np * 4;
  const V = new Float32Array(buf.slice(vo, vo + nv * 16));
  const under = ub ? buf.slice(vo + nv * 16, vo + nv * 16 + ub) : null;
  const pos = [], nor = [], uv = [], info = [], idx = [], ref = [], off = [], flex = [];
  const wipe = [], wipeIdx = [], cast = [], lift = [], castIdx = [];
  const paths = [], S = new Float32Array(nv);
  let o = 0, minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;
  // ref: which path vertex carries this one; negative means it stands on the ground under that vertex.
  let rise = 0;      // how far the barriers and kerb have come in at the vertex being built: 0 at the foot of a ramp, 1 on the bridge
  // A vertex marked to give way hangs under the deck where the span is open and goes to the ground where it is not;
  // which it is depends on the ground, so it is settled when the bridge is stood on the terrain.
  const add = (x, z, k, dy, ground, nx, ny, nz, u, v, kind, hw, lit, cls, gives) => {
    pos.push(x, 0, z); nor.push(nx, ny, nz); uv.push(u, v, rise); info.push(kind, hw, lit, cls); ref.push(ground ? -1 - k : k); off.push(dy); flex.push(gives ? 1 : 0);
    return pos.length / 3 - 1;
  };
  const quad = (a, b, c, d) => idx.push(a, b, c, a, c, d);
  for (let p = 0; p < np; p++) {
    const cls = dv.getUint8(head + p * 4), fl = dv.getUint8(head + p * 4 + 1), lit = fl & 1, m = dv.getUint16(head + p * 4 + 2, true);
    // As wide as the road is painted, so the deck carries straight on from it.
    const hw = ((fl & 4) && cls <= 2) ? 4.0 : (HALF[cls] || 3);
    paths.push({ o, m });
    let along = 0, prev = null;
    for (let j = 0; j < m; j++) {
      const k = o + j, a = o + Math.max(j - 1, 0), b = o + Math.min(j + 1, m - 1);
      const x = V[k * 4], z = V[k * 4 + 1], h = V[k * 4 + 2], open = V[k * 4 + 3];
      let dx = V[b * 4] - V[a * 4], dz = V[b * 4 + 1] - V[a * 4 + 1];
      const len = Math.hypot(dx, dz) || 1; dx /= len; dz /= len;
      const lx = dz, lz = -dx;                      // left of travel
      if (j) along += Math.hypot(x - V[(k - 1) * 4], z - V[(k - 1) * 4 + 1]);
      S[k] = along;
      if (x < minX) minX = x; if (x > maxX) maxX = x; if (z < minZ) minZ = z; if (z > maxZ) maxZ = z;
      const low = open > 0.5 ? -DECK : -(h + FOOT);
      // No barrier where the ramp leaves the ground; it rises as the road does.
      const up = (fl & 8) ? 1 : Math.min(1, Math.max(0, (h - 0.3) / 1.6));
      rise = up * up * (3 - 2 * up);
      const rail = RAIL * rise;
      const cur = {
        open,
        tl: add(x + lx * hw, z + lz * hw, k, 0, false, 0, 1, 0, hw, along, 0, hw, lit, cls),
        tr: add(x - lx * hw, z - lz * hw, k, 0, false, 0, 1, 0, -hw, along, 0, hw, lit, cls),
        l0: add(x + lx * hw, z + lz * hw, k, rail, false, lx, 0, lz, rail, along, 1, hw, lit, cls),
        l1: add(x + lx * hw, z + lz * hw, k, -DECK, false, lx, 0, lz, low, along, 1, hw, lit, cls, true),
        r0: add(x - lx * hw, z - lz * hw, k, rail, false, -lx, 0, -lz, rail, along, 1, hw, lit, cls),
        r1: add(x - lx * hw, z - lz * hw, k, -DECK, false, -lx, 0, -lz, low, along, 1, hw, lit, cls, true),
        ul: add(x + lx * hw, z + lz * hw, k, -DECK, false, 0, -1, 0, hw, along, 3, hw, lit, cls, true),
        ur: add(x - lx * hw, z - lz * hw, k, -DECK, false, 0, -1, 0, -hw, along, 3, hw, lit, cls, true),
        wl: wipe.push(x + lx * (hw + 0.4), 0, z + lz * (hw + 0.4)) / 3 - 1, wr: wipe.push(x - lx * (hw + 0.4), 0, z - lz * (hw + 0.4)) / 3 - 1,
      };
      // Shadow: the deck's own outline carried along the sun, and for a solid ramp the walls down to the ground.
      const c0 = cast.length / 3;
      cast.push(x + lx * hw, 0, z + lz * hw, x - lx * hw, 0, z - lz * hw, x + lx * hw, 0, z + lz * hw, x - lx * hw, 0, z - lz * hw);
      lift.push(h, h, 0, 0);
      cur.c = c0;
      if (prev) {
        quad(prev.tl, prev.tr, cur.tr, cur.tl);
        quad(prev.l0, prev.l1, cur.l1, cur.l0);
        quad(prev.r0, prev.r1, cur.r1, cur.r0);
        const both = prev.open > 0.5 && cur.open > 0.5;
        quad(prev.ul, prev.ur, cur.ur, cur.ul);
        wipeIdx.push(prev.wl, prev.wr, cur.wr, prev.wl, cur.wr, cur.wl);
        castIdx.push(prev.c, prev.c + 1, cur.c + 1, prev.c, cur.c + 1, cur.c);
        if (!both) castIdx.push(prev.c, prev.c + 2, cur.c + 2, prev.c, cur.c + 2, cur.c, prev.c + 1, prev.c + 3, cur.c + 3, prev.c + 1, cur.c + 3, cur.c + 1);
      }
      if ((j === 0 || j === m - 1) && h > 0.5) {
        // The end wall, where a ramp starts with a step or a bridge stops short.
        const sgn = j === 0 ? -1 : 1;
        quad(add(x + lx * hw, z + lz * hw, k, RAIL, false, dx * sgn, 0, dz * sgn, RAIL, hw, 1, hw, lit, cls), add(x - lx * hw, z - lz * hw, k, RAIL, false, dx * sgn, 0, dz * sgn, RAIL, -hw, 1, hw, lit, cls),
          add(x - lx * hw, z - lz * hw, k, 0, true, dx * sgn, 0, dz * sgn, -(h + FOOT), -hw, 1, hw, lit, cls), add(x + lx * hw, z + lz * hw, k, 0, true, dx * sgn, 0, dz * sgn, -(h + FOOT), hw, 1, hw, lit, cls));
      }
      // On a stretch the map does not call open a pier stays folded into the ground unless the ground falls away beneath.
      if (open > 1.5 || (open < 0.5 && j % 4 === 2 && j > 1 && j < m - 2)) {
        // A wall pier across most of the deck's width.
        const A = Math.max(1.3, hw * 0.6), B = 0.7;
        const corner = [[A, B], [A, -B], [-A, -B], [-A, B]].map(([ca, cb]) => [x + lx * ca + dx * cb, z + lz * ca + dz * cb]);
        const face = [[dx, dz], [lx, lz], [-dx, -dz], [-lx, -lz]];
        // corner order runs left-front, left-back, right-back, right-front; each face joins two of them
        const pairs = [[3, 0, 0], [0, 1, 1], [1, 2, 2], [2, 3, 3]];
        for (const [i0, i1, f] of pairs) {
          const [nx, nz] = f === 0 ? face[0] : f === 1 ? face[1] : f === 2 ? face[2] : face[3];
          quad(add(corner[i0][0], corner[i0][1], k, -DECK, false, nx, 0, nz, -DECK, 0, 2, hw, lit, cls, true), add(corner[i1][0], corner[i1][1], k, -DECK, false, nx, 0, nz, -DECK, 1, 2, hw, lit, cls, true),
            add(corner[i1][0], corner[i1][1], k, 0, true, nx, 0, nz, -(h + FOOT), 1, 2, hw, lit, cls), add(corner[i0][0], corner[i0][1], k, 0, true, nx, 0, nz, -(h + FOOT), 0, 2, hw, lit, cls));
        }
      }
      prev = cur;
    }
    o += m;
  }
  const g = new THREE.BufferGeometry();
  const position = new THREE.Float32BufferAttribute(pos, 3);
  g.setAttribute('position', position);
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute('aUV', new THREE.Float32BufferAttribute(uv, 3));
  g.setAttribute('aInfo', new THREE.Float32BufferAttribute(info, 4));
  g.setIndex(idx);
  const cx = (minX + maxX) / 2, cz = (minZ + maxZ) / 2, r = Math.hypot(maxX - minX, maxZ - minZ) / 2 + 40;
  const flat = new THREE.Sphere(new THREE.Vector3(cx, 0, cz), r);
  const wg = new THREE.BufferGeometry();
  const on = new THREE.Float32BufferAttribute(new Float32Array(nv * 2), 1);
  wg.setAttribute('position', new THREE.Float32BufferAttribute(wipe, 3)); wg.setAttribute('aOn', on); wg.setIndex(wipeIdx); wg.boundingSphere = flat;
  const cg = new THREE.BufferGeometry();
  cg.setAttribute('position', new THREE.Float32BufferAttribute(cast, 3)); cg.setAttribute('aLift', new THREE.Float32BufferAttribute(lift, 1)); cg.setIndex(castIdx);
  cg.boundingSphere = new THREE.Sphere(new THREE.Vector3(cx, 0, cz), r + 120);
  return { deck: g, position, ref: Int32Array.from(ref), off: Float32Array.from(off), flex: Uint8Array.from(flex), on, open: new Uint8Array(nv), V, S, paths, ground: new Float32Array(nv), top: new Float32Array(nv), wipe: wipeIdx.length ? wg : null, cast: cg, under, cx, cz, r };
}


// Which building tradition a place belongs to: 0 the capital (Seeb to Muscat and Ruwi), 1 the coast, 2 the interior, 3 Dhofar.
const WORLD_W = 40075016.686 * Math.cos(21.5 * Math.PI / 180), WORLD_V0 = 0.5 - Math.log(Math.tan(Math.PI / 4 + 21.5 * Math.PI / 360)) / (2 * Math.PI);
export function region(x, z) {
  const lon = (x / WORLD_W + (56 + 180) / 360) * 360 - 180, lat = (2 * Math.atan(Math.exp((0.5 - (z / WORLD_W + WORLD_V0)) * 2 * Math.PI)) - Math.PI / 2) * 180 / Math.PI;
  if (lat < 19.6) return 3;
  if (lat > 23.42 && lat < 23.78 && lon > 57.98 && lon < 58.78) return 0;
  // The Batinah plain and the Sharqiyah shore are coast; behind the Hajar is the interior.
  if (lat > 23.35 + Math.max(0, 57.6 - lon) * 0.55 && lon < 58.2) return 1;
  if (lon > 58.95 && lat < 23.0) return 1;
  if (lat > 25.6) return 1;
  return 2;
}

export class Built {
  constructor(renderer, terrain, atmosphere, opts = {}) {
    this.renderer = renderer; this.terrain = terrain; this.atmosphere = atmosphere;
    this.base = opts.base || 'data/v1/';
    this.size = opts.size || 1024;
    this.range = opts.range || 7000;       // how far buildings stand up as boxes
    this.frame = 0;
    this.ready = false;
    this.busy = 0;
    this.stats = { buildings: 0, tiles: 0 };

    this.target = new THREE.WebGLArrayRenderTarget(this.size, this.size, OV_LEVELS, { depthBuffer: false });
    const tex = this.target.texture;
    tex.minFilter = THREE.LinearMipmapLinearFilter; tex.magFilter = THREE.LinearFilter; tex.generateMipmaps = true;
    tex.anisotropy = Math.min(opts.anisotropy || 8, renderer.capabilities.getMaxAnisotropy());
    this.levels = Array.from({ length: OV_LEVELS }, (_, i) => ({ i, extent: OVERLAY_METRES[i], x: 0, z: 0, valid: false, dirty: true, tx: 0, tz: 0, sun: 0 }));
    this.camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 10, 60000);
    this.camera.up.set(0, 0, -1);
    this.scene = new THREE.Scene();
    this.streets = new THREE.Group(); this.mains = new THREE.Group(); this.flat = new THREE.Group();
    // Kerbs, shoulders and corners, and the coloured parts of a street: only painted where a texel is small enough to show them.
    this.verges = new THREE.Group(); this.roadTints = new THREE.Group();
    for (const g of [this.streets, this.mains, this.flat, this.verges, this.roadTints]) g.matrixAutoUpdate = false;
    this.scene.add(this.flat, this.streets, this.mains, this.verges);
    // The colour pictures: painted only for the levels that show streets.
    this.tint = new THREE.WebGLArrayRenderTarget(this.size, this.size, OV_LEVELS, { depthBuffer: false });
    const tt = this.tint.texture;
    tt.minFilter = THREE.LinearMipmapLinearFilter; tt.magFilter = THREE.LinearFilter; tt.generateMipmaps = true;
    tt.anisotropy = Math.min(opts.anisotropy || 8, renderer.capabilities.getMaxAnisotropy());
    this.green = new THREE.Scene(); this.green.matrixAutoUpdate = false;
    this.green.add(this.roadTints);
    this.greens = 0;
    this.group = new THREE.Group();          // standing buildings, for the main scene
    this.group.matrixAutoUpdate = false;

    // The trace of the roads for the closest levels (see TRACE_FRAG). It needs a float picture to draw into.
    this.uTexel = { value: 1 }; this.uField = { value: 0 }; this.uPart = { value: 0 }; this.uCars = { value: 1 };
    this.traced = TRACE_LEVELS > 0 && (renderer.extensions.has('EXT_color_buffer_half_float') || renderer.extensions.has('EXT_color_buffer_float'));
    if (this.traced) {
      this.traceSize = opts.traceSize || 1024;
      const make = () => { const t = new THREE.WebGLArrayRenderTarget(this.traceSize, this.traceSize, TRACE_LEVELS, { depthBuffer: false, type: THREE.HalfFloatType }); t.texture.minFilter = t.texture.magFilter = THREE.NearestFilter; t.texture.generateMipmaps = false; return t; };
      this.traceA = make(); this.traceB = make();
      this.traces = new THREE.Scene(); this.traces.matrixAutoUpdate = false;
      const plain = { depthTest: false, depthWrite: false, side: THREE.DoubleSide, blending: THREE.NoBlending };
      const shared = (margin) => ({ uTexel: this.uTexel, uField: this.uField, uCars: this.uCars, uPart: this.uPart, uMargin: { value: margin } });
      this.traceWide = new THREE.ShaderMaterial({ vertexShader: ROAD_VERT, fragmentShader: TRACE_FRAG, uniforms: shared(2.6), ...plain });
      this.traceRoad = new THREE.ShaderMaterial({ vertexShader: ROAD_VERT, fragmentShader: TRACE_FRAG, uniforms: shared(0), ...plain });
      this.traceMouth = new THREE.ShaderMaterial({ vertexShader: MOUTH_VERT, fragmentShader: TRACE_MOUTH_FRAG, ...plain });
    }
    this.uReach = { value: new THREE.Vector2() };
    this.uRange = { value: this.range };
    this.roadMaterial = new THREE.ShaderMaterial({ vertexShader: ROAD_VERT, fragmentShader: ROAD_FRAG, uniforms: { uTexel: this.uTexel, uField: this.uField, uCars: this.uCars, uMargin: { value: 0 } }, ...PREMULTIPLIED });
    const wide = { uTexel: this.uTexel, uField: this.uField, uCars: this.uCars, uMargin: { value: 2.6 } };
    this.vergeMaterial = new THREE.ShaderMaterial({ vertexShader: ROAD_VERT, fragmentShader: VERGE_FRAG, uniforms: wide, ...PREMULTIPLIED });
    this.roadTintMaterial = new THREE.ShaderMaterial({ vertexShader: ROAD_VERT, fragmentShader: ROADTINT_FRAG, uniforms: wide, ...PREMULTIPLIED });
    this.mouthMaterial = new THREE.ShaderMaterial({ vertexShader: MOUTH_VERT, fragmentShader: MOUTH_FRAG, uniforms: { uTexel: this.uTexel }, ...PREMULTIPLIED });
    this.runwayMaterial = new THREE.ShaderMaterial({ vertexShader: RUNWAY_VERT, fragmentShader: RUNWAY_FRAG, uniforms: { uTexel: this.uTexel }, ...PREMULTIPLIED });
    this.areaMaterial = new THREE.ShaderMaterial({ vertexShader: AREA_VERT, fragmentShader: AREA_FRAG, ...PREMULTIPLIED });
    this.greenMaterial = new THREE.ShaderMaterial({ vertexShader: GREEN_VERT, fragmentShader: GREEN_FRAG, uniforms: { uTexel: this.uTexel }, ...PREMULTIPLIED });
    this.footMaterial = new THREE.ShaderMaterial({ vertexShader: FOOT_VERT, fragmentShader: FOOT_FRAG, uniforms: { uTexel: this.uTexel }, ...PREMULTIPLIED });
    this.shadeMaterial = new THREE.ShaderMaterial({
      vertexShader: SHADE_VERT, fragmentShader: SHADE_FRAG, uniforms: { uReach: this.uReach }, transparent: true, depthTest: false, depthWrite: false, side: THREE.DoubleSide,
      blending: THREE.CustomBlending, blendEquation: THREE.MaxEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, blendSrcAlpha: THREE.OneFactor, blendDstAlpha: THREE.OneFactor,
    });
    const s = terrain.shared;
    this.lightUniforms = { uSky: s.uSky, uSun: s.uSun, uSunColor: s.uSunColor, uSkyColor: s.uSkyColor, uGroundColor: s.uGroundColor, uMoon: s.uMoon, uCamY: s.uCamY, uHaze: s.uHaze, uLights: s.uLights, uRange: this.uRange };
    this.planShade = this.shadeMaterial.clone();
    this.planShade.uniforms = { uReach: this.uReach };
    this.planShade.vertexShader = `
      uniform vec2 uReach;
      attribute vec4 wall;
      void main() {
        float h = normal.y > 0.5 ? wall.z : max(wall.y,0.0);
        vec2 p = position.xz + uReach*h;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p.x,0.0,p.y,1.0);
      }`;
    this.muscat = new Muscat(this);
    this.boxMaterial = new THREE.ShaderMaterial({ vertexShader: BOX_VERT, fragmentShader: BOX_FRAG, uniforms: {}, side: THREE.DoubleSide });
    this.spanMaterial = new THREE.ShaderMaterial({ vertexShader: SPAN_VERT, fragmentShader: SPAN_FRAG, uniforms: {}, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -2 });
    this.wipeMaterial = new THREE.ShaderMaterial({
      vertexShader: WIPE_VERT, fragmentShader: WIPE_FRAG, transparent: true, depthTest: false, depthWrite: false, side: THREE.DoubleSide,
      blending: THREE.CustomBlending, blendEquation: THREE.AddEquation, blendSrc: THREE.ZeroFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneMinusSrcAlphaFactor,
    });
    this.castMaterial = new THREE.ShaderMaterial({
      vertexShader: CAST_VERT, fragmentShader: SHADE_FRAG, uniforms: { uReach: this.uReach }, transparent: true, depthTest: false, depthWrite: false, side: THREE.DoubleSide,
      blending: THREE.CustomBlending, blendEquation: THREE.MaxEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, blendSrcAlpha: THREE.OneFactor, blendDstAlpha: THREE.OneFactor,
    });
    this.domeMaterial = new THREE.ShaderMaterial({ vertexShader: DOME_VERT, fragmentShader: DOME_FRAG, uniforms: this.lightUniforms, side: THREE.DoubleSide });
    this.quad = quadGeometry(); this.sweep = sweepGeometry(); this.box = boxGeometry();
    this.detailRange = opts.detailRange || 330;   // how far balconies, canopies and wall units are built
    this.dome = latheGeometry(DOME, 14); this.minaret = latheGeometry(MINARET, 8);

    this.sets = {
      a: { zoom: 10, dir: 'roads/a/', level: OV_LEVELS - 1, tiles: new Map(), have: new Set() },
      b: { zoom: 12, dir: 'roads/b/', level: STREET_LEVELS - 1, tiles: new Map(), have: new Set() },
      c: { zoom: 12, dir: 'roads/c/', level: STREET_LEVELS - 1, tiles: new Map(), have: new Set() },
      p: { zoom: 12, dir: 'area/', level: STREET_LEVELS - 1, tiles: new Map(), have: new Set() },
      h: { zoom: 12, dir: 'bld/', level: STREET_LEVELS - 1, tiles: new Map(), have: new Set() },
      g: { zoom: 12, dir: '../br2/', level: STREET_LEVELS - 1, tiles: new Map(), have: new Set() },
    };
    this.sunSeen = new THREE.Vector3(0, 1, 0);
    this.sunStamp = 1;
    this.sunClock = 0;
    this.v2 = new THREE.Vector2(); this.v3 = new THREE.Vector3(); this.colour = new THREE.Color();
    this.org = {};

    s.uOv.value = tex;
    s.uOvT.value = tt;
    if (this.traced) { s.uTrA.value = this.traceA.texture; s.uTrB.value = this.traceB.texture; s.uTrace.value = this.traceSize; }
  }

  async init() {
    // Buildings the map has standing in a road or under a flyover (a guard hut, a toll canopy) are left out.
    const out = fetch(this.base + '../bx1/drop.json').then(r => r.ok ? r.json() : null).catch(() => null);
    const w = await (await fetch(this.base + 'world.json')).json();
    this.dropped = new Map();
    const d = await out;
    if (d && d.tiles) for (const k of Object.keys(d.tiles)) this.dropped.set(+k, new Set(d.tiles[k]));
    this.sets.a.have = new Set(w.roadsA); this.sets.b.have = new Set(w.roadsB); this.sets.h.have = new Set(w.buildings);
    this.sets.c.have = new Set(w.roadsC || []); this.sets.p.have = new Set(w.areas || []);
    // How each road ends, a pack to a zoom-10 tile, fetched with the first road tile that needs it.
    this.ends = { have: new Set(), packs: new Map() };
    await fetch(this.base + '../rj1/index.json').then(r => r.ok ? r.json() : null).then((j) => { if (j) this.ends.have = new Set(j.packs); }).catch(() => {});
    this._runways(w.runways);
    this.pad = 2048;
    fetch(this.base + '../br2/index.json').then(r => r.ok ? r.json() : Promise.reject(new Error('HTTP ' + r.status))).then((b) => { this.pad = b.pad || 2048; this.sets.g.have = new Set(b.tiles); }).catch(() => {});
    fetch(this.base + 'areas.bin').then(r => r.ok ? r.arrayBuffer() : Promise.reject(new Error('HTTP ' + r.status))).then(b => this._areas(b)).catch(() => {});
    this.ready = true;
  }

  _runways(list) {
    // Everything sits close to the first runway's corner so single-precision numbers stay exact.
    if (!list.length) return;
    const ox = list[0][0], oz = list[0][1], pos = [], uv = [], kind = [], idx = [];
    for (const [x0, z0, x1, z1, width, paved] of list) {
      const L = Math.hypot(x1 - x0, z1 - z0), dx = (x1 - x0) / L, dz = (z1 - z0) / L, hw = width / 2;
      const far = paved && width >= 45 ? 430 : 70, wide = hw + 70, b = pos.length / 3;
      for (const [s, t] of [[-far, -wide], [L + far, -wide], [L + far, wide], [-far, wide]]) {
        pos.push(x0 + dx * s + dz * t - ox, 0, z0 + dz * s - dx * t - oz);
        uv.push(t, s, L, hw); kind.push(paved);
      }
      idx.push(b, b + 1, b + 2, b, b + 2, b + 3);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('aU', new THREE.Float32BufferAttribute(uv, 4));
    g.setAttribute('aK', new THREE.Float32BufferAttribute(kind, 1));
    g.setIndex(idx);
    const m = new THREE.Mesh(g, this.runwayMaterial);
    m.frustumCulled = false; m.renderOrder = 3;
    this._put(m, ox, oz, this.mains);
    this.runways = list;
  }

  _areas(buf) {
    const n = new DataView(buf).getUint32(4, true), xz = new Float32Array(buf.slice(8, 8 + n * 8)), k = new Uint8Array(buf, 8 + n * 8, n);
    if (!n) return;
    const ox = xz[0], oz = xz[1], pos = new Float32Array(n * 3), kind = new Float32Array(n);
    for (let i = 0; i < n; i++) { pos[i * 3] = xz[i * 2] - ox; pos[i * 3 + 2] = xz[i * 2 + 1] - oz; kind[i] = k[i]; }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('aK', new THREE.BufferAttribute(kind, 1));
    const m = new THREE.Mesh(g, this.areaMaterial);
    m.frustumCulled = false; m.renderOrder = 0;
    this._put(m, ox, oz, this.flat);
    for (const l of this.levels) l.dirty = true;
  }

  _put(mesh, x, z, parent) {
    mesh.matrixAutoUpdate = false;
    mesh.position.set(x, 0, z); mesh.updateMatrix(); mesh.matrixWorld.copy(mesh.matrix); mesh.matrixWorldNeedsUpdate = false;
    parent.add(mesh);
  }

  _load(set, key, x, y) {
    const t = { key, x, y, state: 'loading', used: this.frame, meshes: [] };
    const o = tileOrigin(set.zoom, x, y, {});
    t.ox = o.x; t.oz = o.z; t.size = o.size;
    set.tiles.set(key, t);
    this.busy++;
    const road = set === this.sets.a || set === this.sets.b || set === this.sets.c;
    const tile = fetch(`${this.base}${set.dir}${x}_${y}.bin`).then(r => r.ok ? r.arrayBuffer() : Promise.reject(new Error('HTTP ' + r.status)));
    Promise.all([tile, road ? this._ends(set, x, y) : null]).then(([buf, ends]) => {
      if (set.tiles.get(key) !== t) return;
      if (set === this.sets.h) this._buildings(t, buf); else if (set === this.sets.p) this._ground(t, buf); else if (set === this.sets.g) this._spans(t, buf); else this._roads(t, buf, set, ends);
      t.state = 'ready';
      // Whatever picture shows this ground must be painted again.
      for (const l of this.levels) if (l.i <= set.level && this._touches(l, t)) l.dirty = true;
    }).catch(() => { t.state = 'failed'; }).finally(() => { this.busy--; });
  }

  _touches(l, t) {
    const h = l.extent / 2;
    return t.ox < l.x + h && t.ox + t.size > l.x - h && t.oz < l.z + h && t.oz + t.size > l.z - h;
  }

  // The end records for one road tile, out of its zoom-10 pack. Resolves to nothing if there is none.
  _ends(set, x, y) {
    const shift = set.zoom - 10, key = (x >> shift) * 8192 + (y >> shift), E = this.ends;
    if (!E.have.has(key)) return Promise.resolve(null);
    let pack = E.packs.get(key);
    if (!pack) {
      pack = fetch(`${this.base}../rj1/${x >> shift}_${y >> shift}.bin`).then(r => r.ok ? r.arrayBuffer() : null).then((buf) => {
        const index = new Map();
        if (!buf) return index;
        const dv = new DataView(buf), n = dv.getUint32(4, true);
        for (let i = 0; i < n; i++) {
          const o = 8 + i * 16;
          index.set(dv.getUint8(o) + ':' + dv.getUint16(o + 2, true) + ':' + dv.getUint16(o + 4, true), new Uint8Array(buf, dv.getUint32(o + 12, true), dv.getUint32(o + 8, true) * 4));
        }
        return index;
      }).catch(() => new Map());
      E.packs.set(key, pack);
    }
    const name = (set === this.sets.a ? 0 : set === this.sets.b ? 1 : 2) + ':' + x + ':' + y;
    return pack.then(index => index.get(name) || null);
  }

  _roads(t, buf, set, ends) {
    const g = ribbons(buf, t.size, t.ox, t.oz, ends);
    const m = new THREE.Mesh(g, this.roadMaterial);
    m.renderOrder = set === this.sets.a ? 2 : set === this.sets.b ? 1 : 0.8;
    this._put(m, t.ox, t.oz, set === this.sets.a ? this.mains : this.streets);
    t.meshes.push(m);
    // The same ribbons painted twice more: what lies beside the asphalt, under every road surface; and the coloured parts.
    const near = new THREE.BufferGeometry();
    for (const name of ['position', 'aN', 'aS', 'aT']) near.setAttribute(name, g.getAttribute(name));
    near.setIndex(new THREE.BufferAttribute(new Uint32Array(6), 1)); near.setDrawRange(0, 0);
    near.boundingSphere = new THREE.Sphere(new THREE.Vector3(t.size / 2, 0, t.size / 2), t.size);
    t.ribbon = { g, near, meshes: [m], at: null };
    const again = (geometry, material, parent, order) => { const k = new THREE.Mesh(geometry, material); k.renderOrder = order; this._put(k, t.ox, t.oz, parent); t.meshes.push(k); if (geometry === g) t.ribbon.meshes.push(k); };
    again(g, this.vergeMaterial, this.verges, 0.3);
    again(g, this.roadTintMaterial, this.roadTints, set === this.sets.a ? 1 : set === this.sets.b ? 2 : 3);
    if (g.userData.mouths) again(g.userData.mouths, this.mouthMaterial, this.verges, 2.6);
    if (this.traced) {
      // In the painter's order: every road with its margins, lesser first; then every road surface; then the corners.
      const order = set === this.sets.a ? 2 : set === this.sets.b ? 1 : 0.8;
      again(g, this.traceWide, this.traces, order);
      again(g, this.traceRoad, this.traces, 10 + order);
      if (g.userData.mouths) again(g.userData.mouths, this.traceMouth, this.traces, 30);
    }
  }

  // The roads of a tile that lie near the eye, as a short list of their own. The closest levels are repainted
  // every few metres of travel, and must not be handed a whole tile nine kilometres across each time.
  _nearRoads(t, x, z) {
    const R = t.ribbon, L = R.g.userData.lines, half = NEAR_BOX;
    if (R.at && Math.abs(x - R.at[0]) < NEAR_STEP && Math.abs(z - R.at[1]) < NEAR_STEP) return;
    R.at = [x, z];
    let count = 0;
    const hit = (i) => L.boxes[i * 4] < x + half && L.boxes[i * 4 + 2] > x - half && L.boxes[i * 4 + 1] < z + half && L.boxes[i * 4 + 3] > z - half;
    const outside = x + half < 0 || x - half > t.size || z + half < 0 || z - half > t.size;
    if (!outside) for (let i = 0; i < L.count; i++) if (hit(i)) count += L.ranges[i * 2 + 1] - L.ranges[i * 2];
    if (count > R.near.index.count) { R.near.setIndex(new THREE.BufferAttribute(new Uint32Array(Math.ceil(count * 1.5)), 1)); }
    if (count) {
      const out = R.near.index.array, src = R.g.index.array;
      let q = 0;
      for (let i = 0; i < L.count; i++) if (hit(i)) { const a = L.ranges[i * 2], b = L.ranges[i * 2 + 1]; out.set(src.subarray(a, b), q); q += b - a; }
      R.near.index.clearUpdateRanges(); R.near.index.addUpdateRange(0, q); R.near.index.needsUpdate = true;
    }
    R.near.setDrawRange(0, count);
  }

  // Hand the road painters either the whole tile or only its near roads.
  _roadsFor(close) {
    for (const set of [this.sets.a, this.sets.b, this.sets.c]) for (const t of set.tiles.values()) {
      if (!t.ribbon) continue;
      const g = close ? t.ribbon.near : t.ribbon.g, any = !close || t.ribbon.near.drawRange.count > 0;
      for (const m of t.ribbon.meshes) { m.geometry = g; m.visible = any; }
    }
  }

  // Bridges: the deck in the scene; on the ground pictures the road wiped from under it, the roads that pass below put back, and its shadow.
  _spans(t, buf) {
    const b = spans(buf, t.size);
    t.span = b;
    const mat = this.spanMaterial.clone();
    mat.uniforms = Object.assign({ uShadow: { value: this.terrain.white }, uSUv: { value: new THREE.Vector4(0, 0, 1, 1) }, uShadowAmt: { value: 0 }, uTile: { value: t.size } }, this.lightUniforms);
    t.deck = new THREE.Mesh(b.deck, mat);
    b.deck.boundingSphere = new THREE.Sphere(new THREE.Vector3(b.cx, 0, b.cz), b.r + 3000);
    t.deck.visible = false;
    this._put(t.deck, t.ox, t.oz, this.group);
    t.meshes.push(t.deck);
    const flat = (geometry, material, order) => { const m = new THREE.Mesh(geometry, material); m.renderOrder = order; this._put(m, t.ox, t.oz, this.streets); t.meshes.push(m); };
    if (b.wipe) flat(b.wipe, this.wipeMaterial, 3);
    if (b.under) {
      const m = new THREE.Mesh(ribbons(b.under, t.size + 2 * this.pad), this.roadMaterial);
      m.renderOrder = 3.5;
      this._put(m, t.ox - this.pad, t.oz - this.pad, this.streets);
      t.meshes.push(m);
    }
    flat(b.cast, this.castMaterial, 5);
  }

  // Stand a tile's bridges on the ground: each deck runs straight between the ground at its two ends, or rides the ground where that is higher.
  _seat(t) {
    const d = this.terrain.dataFor(12, t.x, t.y);
    if (!d || d === t.ground) return;
    t.ground = d;
    const b = t.span, V = b.V, T = this.terrain, G = b.ground, Y = b.top;
    let lo = Infinity, hi = -Infinity;
    for (const { o, m } of b.paths) {
      for (let j = 0; j < m; j++) G[o + j] = T.heightAt(t.ox + V[(o + j) * 4], t.oz + V[(o + j) * 4 + 1]);
      const g0 = G[o], g1 = G[o + m - 1], total = b.S[o + m - 1] || 1;
      for (let j = 0; j < m; j++) {
        const k = o + j, y = Math.max(G[k], g0 + (g1 - g0) * (b.S[k] / total)) + V[k * 4 + 2];
        Y[k] = y;
        if (G[k] < lo) lo = G[k]; if (y > hi) hi = y;
      }
    }
    // Open underneath where the map says so, and wherever the ground falls well away: a deck high over a wadi stands on piers, not on a wall.
    const open = b.open, on = b.on.array;
    let changed = false;
    for (let k = 0; k < open.length; k++) {
      const o = V[k * 4 + 3] > 0.5 || Y[k] - G[k] > (open[k] ? 7 : 8) ? 1 : 0;      // a little slack, so it does not flip as finer ground arrives
      if (o !== open[k]) { open[k] = o; changed = true; }
      on[k * 2] = on[k * 2 + 1] = o;
    }
    const pos = b.position.array, ref = b.ref, off = b.off, flex = b.flex;
    for (let i = 0; i < ref.length; i++) { const r = ref[i]; pos[i * 3 + 1] = r < 0 ? G[-1 - r] - FOOT : flex[i] && !open[r] ? G[r] - FOOT : Y[r] + off[i]; }
    b.position.needsUpdate = true;
    if (changed) { b.on.needsUpdate = true; for (const l of this.levels) if (l.i < STREET_LEVELS && this._touches(l, t)) l.dirty = true; }
    const s = b.deck.boundingSphere;
    s.center.y = (lo + hi) / 2; s.radius = Math.hypot(b.r, (hi - lo) / 2 + 20);
    t.deck.visible = true;
  }

  // Car parks and squares go into the grey pictures under the roads; lawns, groves, fields and pools into the colour ones.
  _ground(t, buf) {
    const n = new DataView(buf).getUint32(4, true), q = new Uint16Array(buf.slice(8, 8 + n * 12)), kinds = new Uint8Array(buf, 8 + n * 12, n), k = t.size / 65535;
    let grey = 0;
    while (grey < n && kinds[grey] < 10) grey++;
    const part = (from, to, material, parent, order) => {
      if (to <= from) return;
      const m3 = (to - from) * 3, pos = new Float32Array(m3 * 3), kind = new Float32Array(m3);
      for (let i = 0; i < m3; i++) { const j = from * 3 + i; pos[i * 3] = q[j * 2] * k; pos[i * 3 + 2] = q[j * 2 + 1] * k; kind[i] = kinds[from + (i / 3 | 0)]; }
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      g.setAttribute('aK', new THREE.BufferAttribute(kind, 1));
      g.boundingSphere = new THREE.Sphere(new THREE.Vector3(t.size / 2, 0, t.size / 2), t.size * 0.75);
      const m = new THREE.Mesh(g, material);
      m.renderOrder = order;
      this._put(m, t.ox, t.oz, parent);
      t.meshes.push(m);
    };
    part(0, grey, this.areaMaterial, this.streets, 0.2);
    part(grey, n, this.greenMaterial, this.green, 0);
  }

  _buildings(t, buf) {
    const n = new DataView(buf).getUint32(4, true), dv = new DataView(buf, 8);
    const pos = new Float32Array(n * 4), dim = new Float32Array(n * 4), k = t.size / 65535;
    const out = this.dropped && this.dropped.get(t.x * 8192 + t.y);
    let mosques = 0;
    for (let i = 0; i < n; i++) {
      const o = i * 12, kind = dv.getUint8(o + 10);
      pos[i * 4] = dv.getUint16(o, true) * k; pos[i * 4 + 2] = dv.getUint16(o + 2, true) * k; pos[i * 4 + 3] = dv.getUint8(o + 8) / 256 * Math.PI;
      dim[i * 4] = dv.getUint16(o + 4, true) * 0.05; dim[i * 4 + 1] = dv.getUint16(o + 6, true) * 0.05; dim[i * 4 + 2] = dv.getUint8(o + 9) * 0.5;
      dim[i * 4 + 3] = dv.getUint8(o + 11) + 256 * kind;
      // A building that has been modelled as a landmark stands down: no box, no roof patch, no shadow of its own.
      if ((out && out.has(i)) || (this.claimed && this.claimed(t.ox + pos[i * 4], t.oz + pos[i * 4 + 2]))) { dim[i * 4] = dim[i * 4 + 1] = dim[i * 4 + 2] = 0; dim[i * 4 + 3] = dv.getUint8(o + 11); continue; }
      if (kind === 1) mosques++;
    }
    t.count = n; t.pos = pos; t.dim = dim;
    t.iPos = new THREE.InstancedBufferAttribute(pos, 4); t.iDim = new THREE.InstancedBufferAttribute(dim, 4);
    t.low = new Float32Array(n); t.iLow = new THREE.InstancedBufferAttribute(t.low, 1);
    const sphere = new THREE.Sphere(new THREE.Vector3(t.size / 2, 0, t.size / 2), t.size * 0.75);
    const make = (base, material, order, parent) => {
      const g = new THREE.InstancedBufferGeometry();
      g.setIndex(base.index.clone()); for (const name of Object.keys(base.attributes)) g.setAttribute(name, base.attributes[name].clone());
      g.setAttribute('iPos', t.iPos); g.setAttribute('iDim', t.iDim); g.setAttribute('iLow', t.iLow);
      g.instanceCount = n; g.boundingSphere = sphere;
      const m = new THREE.Mesh(g, material);
      m.renderOrder = order;
      this._put(m, t.ox, t.oz, parent);
      t.meshes.push(m);
      return m;
    };
    make(this.quad, this.footMaterial, 4, this.streets);
    make(this.sweep, this.shadeMaterial, 5, this.streets);
    const mat = this.boxMaterial.clone();
    mat.uniforms = Object.assign({ uShadow: { value: this.terrain.white }, uSUv: { value: new THREE.Vector4(0, 0, 1, 1) }, uShadowAmt: { value: 0 }, uTile: { value: t.size }, uTrim: { value: this.detailRange }, uRegion: { value: region(t.ox + t.size / 2, t.oz + t.size / 2) } }, this.lightUniforms);
    t.boxes = make(this.box, mat, 0, this.group);
    t.boxes.geometry.boundingSphere = new THREE.Sphere(new THREE.Vector3(t.size / 2, 0, t.size / 2), t.size * 0.75);
    t.boxes.visible = false;
    if (mosques) {
      // Two instances to a mosque: the dome on the roof and a minaret by one corner.
      const dp = new Float32Array(mosques * 4), dd = new Float32Array(mosques * 4), mp = new Float32Array(mosques * 4), md = new Float32Array(mosques * 4);
      t.mosques = { dp, mp, list: [] };
      let j = 0;
      for (let i = 0; i < n; i++) {
        if (dim[i * 4 + 3] < 256 || dim[i * 4 + 3] >= 512) continue;
        const hl = dim[i * 4], hs = dim[i * 4 + 1], h = dim[i * 4 + 2], a = pos[i * 4 + 3], c = Math.cos(a), s = Math.sin(a);
        const r = Math.max(2.6, Math.min(hs * 0.46, 22));
        dp[j * 4] = pos[i * 4]; dp[j * 4 + 2] = pos[i * 4 + 2];
        dd[j * 4] = r; dd[j * 4 + 1] = r * 1.1; dd[j * 4 + 2] = 0;
        const lx = hl * 0.86, lz = hs * 0.86;
        mp[j * 4] = pos[i * 4] + c * lx - s * lz; mp[j * 4 + 2] = pos[i * 4 + 2] + s * lx + c * lz;
        md[j * 4] = Math.max(1.1, Math.min(2.2, hs * 0.16)); md[j * 4 + 1] = Math.max(16, Math.min(42, h * 2.6)); md[j * 4 + 2] = 1;
        t.mosques.list.push(i);
        j++;
      }
      const part = (base, p, d) => {
        const g = new THREE.InstancedBufferGeometry();
        g.setIndex(base.index.clone()); for (const name of Object.keys(base.attributes)) g.setAttribute(name, base.attributes[name].clone());
        const ip = new THREE.InstancedBufferAttribute(p, 4);
        g.setAttribute('iPos', ip); g.setAttribute('iDim', new THREE.InstancedBufferAttribute(d, 4));
        g.instanceCount = mosques; g.boundingSphere = t.boxes.geometry.boundingSphere;
        const m = new THREE.Mesh(g, this.domeMaterial);
        this._put(m, t.ox, t.oz, this.group);
        m.visible = false;
        t.meshes.push(m);
        return [m, ip];
      };
      [t.domes, t.mosques.dAttr] = part(this.dome, dp, dd);
      [t.towers, t.mosques.mAttr] = part(this.minaret, mp, md);
    }
    this.stats.buildings += n;
  }

  // Stand a tile's buildings on the ground as the terrain draws it.
  _place(t) {
    const d = this.terrain.dataFor(12, t.x, t.y);
    if (!d || d === t.ground) return;
    t.ground = d;
    const k = 2 ** (12 - d.z), fx = (t.x - d.x * k) / k, fy = (t.y - d.y * k) / k, f = 256 / k / t.size;
    const u0 = fx * 256 + 1, v0 = fy * 256 + 1, H = d.heights, S = d.sTex.image.data, ex = this.terrain.exag * 0.5;
    const at = (lx, lz) => {
      const u = Math.min(257.99, Math.max(0, u0 + lx * f)), v = Math.min(257.99, Math.max(0, v0 + lz * f));
      const i = u | 0, j = v | 0, a = u - i, b = v - j, p = j * TEX + i, q = p * 4 + 2;
      const h = (H[p] * (1 - a) + H[p + 1] * a) * (1 - b) + (H[p + TEX] * (1 - a) + H[p + TEX + 1] * a) * b;
      let wet = ((S[q] * (1 - a) + S[q + 4] * a) * (1 - b) + (S[q + TEX * 4] * (1 - a) + S[q + TEX * 4 + 4] * a) * b) / 255;
      wet = Math.min(1, Math.max(0, (wet - 0.16) / 0.34)); wet = wet * wet * (3 - 2 * wet);
      return grade(t.ox+lx,t.oz+lz,h*0.5*(1-wet))*this.terrain.exag;
    };
    const pos = t.pos, dim = t.dim;
    let lo = Infinity, hi = -Infinity;
    for (let i = 0; i < t.count; i++) {
      const x = pos[i * 4], z = pos[i * 4 + 2], a = pos[i * 4 + 3], c = Math.cos(a), s = Math.sin(a), hl = dim[i * 4], hs = dim[i * 4 + 1];
      const ax = c * hl, az = s * hl, bx = -s * hs, bz = c * hs;
      const g0 = at(x, z), g1 = at(x + ax + bx, z + az + bz), g2 = at(x + ax - bx, z + az - bz), g3 = at(x - ax + bx, z - az + bz), g4 = at(x - ax - bx, z - az - bz);
      // On the highest ground under it, so no corner is buried; on a steep slope cut into the hill instead of perched on its
      // top edge, with the wall carried down to the lowest corner.
      const y = Math.min(Math.max(g0, g1, g2, g3, g4), g0 + Math.max(3, 0.4 * dim[i * 4 + 2]));
      pos[i * 4 + 1] = y;
      t.low[i] = y - Math.min(g0, g1, g2, g3, g4) + 1.5;
      if (y < lo) lo = y; if (y > hi) hi = y;
    }
    t.iPos.needsUpdate = true; t.iLow.needsUpdate = true;
    if (t.count) { const b = t.boxes.geometry.boundingSphere; b.center.y = (lo + hi) / 2; b.radius = Math.hypot(t.size * 0.75, (hi - lo) / 2 + 150); }
    if (t.mosques) {
      const { dp, mp, list } = t.mosques;
      for (let j = 0; j < list.length; j++) { const i = list[j]; dp[j * 4 + 1] = pos[i * 4 + 1] + dim[i * 4 + 2]; mp[j * 4 + 1] = pos[i * 4 + 1] - 2; }
      t.mosques.dAttr.needsUpdate = true; t.mosques.mAttr.needsUpdate = true;
    }
  }

  // One instanced mesh of a tile's near fittings, grown when it runs out of room. It shares the tile's material,
  // so the fittings take the same light, shade and wall colour as the buildings they belong to.
  _fittings(t, name, base, count) {
    let m = t[name];
    if (!m || m.geometry.attributes.iPos.count < count) {
      const g = base(), room = Math.max(64, Math.ceil(count * 1.35));
      for (const [attr, size] of [['iPos', 4], ['iDim', 4], ['iLow', 1]]) g.setAttribute(attr, new THREE.InstancedBufferAttribute(new Float32Array(room * size), size));
      if (m) { m.geometry.dispose(); m.geometry = g; }
      else {
        m = t[name] = new THREE.Mesh(g, t.boxes.material);
        m.frustumCulled = false;
        this._put(m, t.ox, t.oz, this.group);
        t.meshes.push(m);
      }
    }
    return m.geometry;
  }

  // Batch only roofs near the viewer. Reuse the tile's lighting, shadow and
  // instance layout. A buffer around the fade radius covers travel between scans.
  _roofs(t, x, z) {
    if (t.roofs && t.roofGround === t.ground && Math.hypot(x-t.rx,z-t.rz) < 100) return;
    t.rx = x; t.rz = z; t.roofGround = t.ground;
    const pos = t.pos, dim = t.dim;
    const indices = [];
    for (let i = 0; i < pos.length; i += 4) {
      const k = Math.floor(dim[i+3] / 256);
      if (t.low[i/4] < 0) {
        if (t.planPads?.has(i) && (pos[i]-x)**2+(pos[i+2]-z)**2 < 700**2) indices.push(i);
        continue;
      }
      if (k === 1 || k > 2 || dim[i] < 3 || dim[i+1] < 2.6) continue;
      if ((pos[i]-x)**2 + (pos[i+2]-z)**2 < 700**2) indices.push(i);
    }
    const g = this._fittings(t, 'roofs', boxGeometry, indices.length * 7), { iPos, iDim } = g.attributes;
    const tg = this._fittings(t, 'tanks', drumGeometry, indices.length * 4), tp = tg.attributes.iPos, td = tg.attributes.iDim;
    let n = 0, tanks = 0;
    for (const i of indices) {
      const a = pos[i+3], c = Math.cos(a), s = Math.sin(a);
      const l = dim[i], w = dim[i+1], seed = dim[i+3] % 256, kind = Math.floor(dim[i+3] / 256), roof = pos[i+1]+dim[i+2];
      const pad=t.planPads?.get(i);
      if (pad && t.low[i/4]<0) {
        const height=1.95+(seed%4)*0.14;
        iPos.setXYZW(n,pad.x,roof-0.015,pad.z,a);
        iDim.setXYZW(n++,1.55,1.18,height,256*5+seed);
        // Keep the tank on the room as the room retracts at distance.
        const range=Math.hypot(pad.x-x,pad.z-z);
        if (range<700) {
          tp.setXYZW(tanks,pad.x,roof-0.02,pad.z,a);
          td.setXYZW(tanks++,0.62,0.62,height+1.36,256*7+seed);
        }
        continue;
      }
      const part = (u,v,hl,hw,h,kind=5) => {
        iPos.setXYZW(n, pos[i]+c*u-s*v, roof-0.015, pos[i+2]+s*u+c*v, a);
        iDim.setXYZW(n++, hl, hw, h, 256*kind+seed);
      };
      // Stepped crenels along the roof line: on houses and low blocks, most often in the interior towns.
      const where = t.boxes.material.uniforms.uRegion.value, share = where === 2 ? 0.34 : where === 0 ? 0.2 : 0.12;
      const crenel = dim[i+2] < 11 && ((seed * 37) % 256) / 256 < share;
      const height = crenel ? 0.84 + (seed % 3) * 0.05 : 0.45 + (seed % 7) * 0.055;
      for (const side of [-1,1]) {
        part(0,side*(w-0.12),l,0.11,height);
        part(side*(l-0.12),0,0.11,w-0.23,height);
      }
      const sign = seed % 2 ? 1 : -1, stair = l > 5 && w > 4 && seed % 5;
      if (stair) part(sign*(l-2.8),w-2.4,1.85,1.48,2.55);
      if (seed % 4) part(-sign*(l-1.7),1.55-w,0.64,0.52,0.94,6);
      if (l > 6 && seed > 100) part(-sign*(l-3.3),1.55-w,0.64,0.52,0.94,6);
      // Water tanks: on the stair room where there is one, otherwise by the parapet. A block of flats has a row of them.
      const count = kind === 2 ? 2 + seed % 3 : 1 + (seed % 4 === 0 ? 1 : 0), r = 0.55 + (seed % 5) * 0.04, tall = 1.25 + (seed % 3) * 0.2;
      for (let j = 0; j < count; j++) {
        let u, v, y = roof;
        if (stair && j < 2) { u = sign*(l-2.8) + (j ? 0.9 : -0.9); v = w-2.4; y += 2.55; }
        else { u = sign*(l-1.3) - sign*(stair ? 4.6 : 0) - sign*(j - (stair ? 2 : 0))*1.55; v = w-1.25; if (Math.abs(u) > l-1 || w < 2.2) continue; }
        tp.setXYZW(tanks, pos[i]+c*u-s*v, y-0.01, pos[i+2]+s*u+c*v, a);
        td.setXYZW(tanks++, r, r, tall, 256*7+seed);
      }
    }
    g.instanceCount = n; tg.instanceCount = tanks;
    iPos.needsUpdate = iDim.needsUpdate = tp.needsUpdate = td.needsUpdate = true;
  }

  // What stands out from the walls of the buildings nearest the eye: balconies on the flats and over a house door,
  // a canopy over shop fronts, condensers bracketed under windows. The bays and storeys are the ones the wall
  // shader draws, so each fitting sits on its own window.
  _trim(t, x, z) {
    if (t.trim && t.trimGround === t.ground && Math.hypot(x-t.tx,z-t.tz) < 45) return;
    t.tx = x; t.tz = z; t.trimGround = t.ground;
    const pos = t.pos, dim = t.dim, reach = (this.detailRange + 60) ** 2, items = [];
    const fr = (v) => v - Math.floor(v);
    for (let i = 0; i < pos.length; i += 4) {
      const kind = Math.floor(dim[i+3] / 256);
      if (t.low[i/4] < 0 || (kind !== 0 && kind !== 2) || dim[i] < 3 || dim[i+1] < 2.6) continue;
      if ((pos[i]-x)**2 + (pos[i+2]-z)**2 > reach) continue;
      const l = dim[i], w = dim[i+1], h = dim[i+2], sb = dim[i+3] % 256, seed = sb / 256;
      const tint = fr(seed * 11.3), style = fr(seed * 3.7 + 0.13);
      const levels = Math.max(1, Math.floor((h - 0.7) / 3.3 + 0.5)), storey = Math.max(1, h - 0.7) / levels;
      const a = pos[i+3], c = Math.cos(a), s = Math.sin(a), first = items.length;
      // face 0, 1: the long walls (at +w and -w); 2, 3: the short ones. u runs along the wall, out is how far the box stands off it.
      const put = (face, u, half, out, y, tall, k) => {
        if (items.length - first >= 18 * 9) return;
        const side = face % 2 ? -1 : 1, long = face < 2, lx = long ? u : side * (l + out - 0.04), lz = long ? side * (w + out - 0.04) : u;   // let 4 cm into the wall, so the back never fights it
        items.push(pos[i]+c*lx-s*lz, pos[i+1]+y, pos[i+2]+s*lx+c*lz, a, long ? half : out, long ? out : half, tall, 256*k+sb, 0);
      };
      for (let face = 0; face < 4; face++) {
        const span = 2 * (face < 2 ? l : w), bays = Math.max(1, Math.floor(span / (3 + tint * 1.5) + 0.5)), bayW = span / bays;
        const pick = (b, f, salt) => fr(Math.sin((b + 1) * 12.9898 + f * 78.233 + sb * 0.37 + face * 4.1 + salt) * 43758.5453);
        if (kind === 2) {
          if (face < 2 && levels >= 2) for (let b = 0; b < bays; b++) {
            if (pick(b, 0, 1) > 0.4) continue;
            for (let f = 1; f < levels && f < 7; f++) put(face, (b + 0.5) * bayW - span / 2, bayW * 0.42, 0.55, f * storey - 0.12, 1.07, 8);
          }
          // The shader gives these blocks shop fronts (style 0.3 and over); an arcade in the interior needs no canopy.
          if (face < 2 && style >= 0.3 && t.boxes.material.uniforms.uRegion.value !== 2 && span > 8) put(face, 0, span / 2 - 0.3, 0.5, Math.min(2.8, storey - 0.55) + 0.03, 0.1, 10);
        } else if (face === (sb % 2) && levels >= 2 && sb % 3) {
          // A house: one balcony over the door.
          put(face, (Math.floor(bays * 0.5) + 0.5) * bayW - span / 2, Math.min(bayW * 0.46, 1.7), 0.6, storey - 0.12, 1.07, 8);
        }
        for (let b = 0; b < bays; b++) for (let f = kind === 2 ? 1 : 0; f < levels && f < 6; f++) {
          if (pick(b, f, 2) > (kind === 2 ? 0.2 : face < 2 ? 0.08 : 0.3)) continue;
          put(face, (b + 0.5) * bayW - span / 2 + bayW * 0.3, 0.42, 0.16, f * storey + 0.12, 0.58, 9);
        }
      }
    }
    const count = items.length / 9, g = this._fittings(t, 'trim', trimGeometry, count), { iPos, iDim } = g.attributes;
    for (let j = 0; j < count; j++) {
      const o = j * 9;
      iPos.setXYZW(j, items[o], items[o+1], items[o+2], items[o+3]);
      iDim.setXYZW(j, items[o+4], items[o+5], items[o+6], items[o+7]);
    }
    g.instanceCount = count;
    iPos.needsUpdate = iDim.needsUpdate = true;
  }

  _drop(set, t) {
    for (const m of t.meshes) { m.parent.remove(m); if (m !== t.detailShade) m.geometry.dispose(); if (m !== t.roofs && m !== t.tanks && m !== t.trim && m.material.uniforms && m.material.uniforms.uTile) m.material.dispose(); }
    if (t.count) this.stats.buildings -= t.count;
    if (t.ribbon) { t.ribbon.near.dispose(); t.ribbon = null; }
    set.tiles.delete(t.key);
  }

  // Bring in the tiles the pictures and the eye need, nearest first.
  _stream(cx, cz) {
    const want = [];
    for (const name of ['a', 'b', 'h', 'c', 'p', 'g']) {
      const set = this.sets[name], l = this.levels[set.level], h = l.extent / 2;
      const [x0, y0] = worldToTile(l.tx - h, l.tz - h, set.zoom), [x1, y1] = worldToTile(l.tx + h, l.tz + h, set.zoom);
      for (let x = Math.floor(x0); x <= Math.floor(x1); x++) for (let y = Math.floor(y0); y <= Math.floor(y1); y++) {
        const key = x * 8192 + y;
        if (!set.have.has(key)) continue;
        const t = set.tiles.get(key);
        if (t) { t.used = this.frame; continue; }
        const o = tileOrigin(set.zoom, x, y, this.org);
        want.push({ set, key, x, y, d: Math.hypot(o.x + o.size / 2 - cx, o.z + o.size / 2 - cz) - (name === 'a' ? o.size : 0) });
      }
    }
    want.sort((p, q) => p.d - q.d);
    for (const w of want) { if (this.busy >= 4) break; this._load(w.set, w.key, w.x, w.y); }
    if (this.frame % 240 === 0) for (const name of ['a', 'b', 'h', 'c', 'p', 'g']) { const set = this.sets[name]; for (const t of [...set.tiles.values()]) if (t.state !== 'loading' && this.frame - t.used > 900) this._drop(set, t); }
  }

  _paint(l) {
    const r = this.renderer, cam = this.camera, h = l.extent / 2;
    l.x = l.tx; l.z = l.tz;
    cam.left = -h; cam.right = h; cam.top = h; cam.bottom = -h;
    cam.position.set(l.x, 30000, l.z); cam.lookAt(l.x, 0, l.z);
    cam.updateMatrixWorld(); cam.updateProjectionMatrix();
    const traced = this.traced && l.i < TRACE_LEVELS, close = l.extent <= 256;
    if (close) this._roadsFor(true);
    this.uField.value = traced ? 1 : 0;
    this.uTexel.value = l.extent / this.size;
    this.streets.visible = l.i < STREET_LEVELS;
    this.verges.visible = this.roadTints.visible = l.i < STREET_LEVELS && this.uTexel.value < 2.6;
    const target = r.getRenderTarget(), auto = r.autoClear, alpha = r.getClearAlpha();
    r.getClearColor(this.colour);
    r.setRenderTarget(this.target, l.i);
    r.setClearColor(0x000000, 0);
    r.clear(true, false, false);
    r.render(this.scene, cam);
    if (l.i < STREET_LEVELS) {
      r.setRenderTarget(this.tint, l.i);
      r.clear(true, false, false);
      r.render(this.green, cam);
    }
    if (traced) {
      this.uTexel.value = l.extent / this.traceSize;
      for (const [part, to] of [[0, this.traceA], [1, this.traceB]]) {
        this.uPart.value = part;
        r.setRenderTarget(to, l.i);
        r.clear(true, false, false);
        r.render(this.traces, cam);
      }
    }
    if (close) this._roadsFor(false);
    r.setRenderTarget(target);
    r.setClearColor(this.colour, alpha);
    r.autoClear = auto;
    l.valid = true; l.dirty = false; l.sun = this.sunStamp;
  }

  update(camera, dt, time) {
    if (!this.ready) return;
    this.frame++;
    const s = this.terrain.shared, sun = this.atmosphere.sun, cx = camera.position.x, cz = camera.position.z;
    // Each picture sits ahead of the eye, where the ground on screen is, and moves in whole steps.
    const fwd = camera.getWorldDirection(this.v3), fx = fwd.x, fz = fwd.z;
    const agl = camera.position.y - this.terrain.heightAt(cx,cz);
    // Parked cars painted on the ground read as cars from the air only: at street level the closest levels drop them.
    const cars = agl < 14 ? 0 : 1;
    if (cars !== this.uCars.value) { this.uCars.value = cars; for (const l of this.levels) if (l.i < TRACE_LEVELS) l.dirty = true; }
    for (const l of this.levels) {
      // The closest picture is for a driver or a very low pass; higher up it is left out.
      if (l.i === 0 && agl > CLOSE_AGL) { l.valid = false; l.dirty = false; continue; }
      const step = l.extent / 8;
      const tx = Math.round((cx + fx * l.extent * 0.3) / step) * step, tz = Math.round((cz + fz * l.extent * 0.3) / step) * step;
      if (!l.valid) { l.tx = tx; l.tz = tz; l.dirty = true; }
      // Do not shuffle for a small change of mind: move once the best spot is more than a step away.
      else if (Math.abs(tx - l.x) > step * 1.01 || Math.abs(tz - l.z) > step * 1.01 || !this._holds(l, cx, cz)) { l.tx = tx; l.tz = tz; l.dirty = true; }
    }
    if (this.frame % 6 === 1) this._stream(cx, cz);
    this.muscat.update(camera,time,agl);

    // Building shadows swing with the sun; repaint when it has moved, but not every frame of a time-lapse.
    this.sunClock += dt;
    if (sun.dot(this.sunSeen) < 0.99985 && this.sunClock > 0.4) { this.sunSeen.copy(sun); this.sunStamp++; this.sunClock = 0; }
    const up = Math.max(sun.y, 0.16), flat = Math.hypot(sun.x, sun.z) || 1;
    this.uReach.value.set(-sun.x / flat, -sun.z / flat).multiplyScalar(Math.min(6, Math.sqrt(1 - up * up) / up));
    s.uOvShade.value = 0.82 * THREE.MathUtils.smoothstep(sun.y, 0.03, 0.2);
    for (const l of this.levels) if (l.i < STREET_LEVELS && l.valid && l.sun !== this.sunStamp) l.dirty = true;

    for (const set of [this.sets.a, this.sets.b, this.sets.c]) for (const t of set.tiles.values()) if (t.ribbon) this._nearRoads(t, cx - t.ox, cz - t.oz);
    let room = this.frame < 4 ? OV_LEVELS : 1;
    for (const l of this.levels) { if (room <= 0) break; if (l.dirty) { this._paint(l); room--; } }
    const list = s.uOvC.value;
    for (const l of this.levels) list[l.i].set(l.x - cx, l.z - cz, 1 / l.extent, l.valid ? 1 : 0);

    // Boxes for the tiles within reach, standing on the terrain as it is drawn now.
    let n = 0;
    for (const t of this.sets.h.tiles.values()) {
      if (t.state !== 'ready') continue;
      const dx = Math.max(t.ox - cx, 0, cx - t.ox - t.size), dz = Math.max(t.oz - cz, 0, cz - t.oz - t.size);
      const near = Math.hypot(dx, dz) < this.range;
      t.boxes.visible = near; if (t.domes) t.domes.visible = t.towers.visible = near;
      if (t.roofs) t.roofs.visible = t.tanks.visible = false;
      if (t.trim) t.trim.visible = false;
      if (t.detail) t.detail.visible = near;
      if (!near) continue;
      n++;
      if ((this.frame + t.x) % 20 === 0 || !t.ground) this._place(t);
      const extra = this.muscat.loaded.get(t.x+'_'+t.y)?.data;
      if (extra?.plans.length) updatePlans(this, t, extra.plans, cx-t.ox, cz-t.oz);
      if (t.ground && dx*dx + dz*dz < 700*700 && agl < 850) {
        this._roofs(t, cx-t.ox, cz-t.oz);
        t.roofs.visible = t.tanks.visible = true;
        if (dx*dx + dz*dz < this.detailRange*this.detailRange && agl < 400) {
          this._trim(t, cx-t.ox, cz-t.oz);
          t.trim.visible = true;
        }
      }
      if ((this.frame + t.x) % 10 === 0 && t.ground) {
        const sh = this.terrain.shadowFor(t.ground), u = t.boxes.material.uniforms;
        if (sh) { const k = 2 ** (12 - sh.z); u.uShadow.value = sh.shTex; u.uSUv.value.set((t.x - sh.x * k) / k, (t.y - sh.y * k) / k, 1 / k, 1 / k); u.uShadowAmt.value = this.terrain.sunUp && sh.shSun.dot(sun) > 0.9986 ? 1 : 0; }
        else { u.uShadow.value = this.terrain.white; u.uShadowAmt.value = 0; }
      }
    }
    for (const t of this.sets.g.tiles.values()) {
      if (t.state !== 'ready') continue;
      if ((this.frame + t.x) % 20 === 0 || !t.ground) this._seat(t);
      if ((this.frame + t.x) % 10 === 0 && t.ground) {
        const sh = this.terrain.shadowFor(t.ground), u = t.deck.material.uniforms;
        if (sh) { const k = 2 ** (12 - sh.z); u.uShadow.value = sh.shTex; u.uSUv.value.set((t.x - sh.x * k) / k, (t.y - sh.y * k) / k, 1 / k, 1 / k); u.uShadowAmt.value = this.terrain.sunUp && sh.shSun.dot(sun) > 0.9986 ? 1 : 0; }
        else { u.uShadow.value = this.terrain.white; u.uShadowAmt.value = 0; }
      }
    }
    this.stats.tiles = n;
  }

  // True while the eye is still well inside a picture.
  _holds(l, cx, cz) {
    const h = l.extent * 0.46;
    return Math.abs(cx - l.x) < h && Math.abs(cz - l.z) < h;
  }
}
