import {quayGLSL} from './corniche-plan.js';
import {retailPlans} from './retail-plans.js?v=24';
import { grade, gradeShader } from './site-grades.js?v=41';
// Streamed terrain: a quadtree of web-mercator tiles, each drawn as a small grid whose
// vertices are lifted by the tile's elevation texture. Land and sea share one surface.

import * as THREE from '/evermile/vendor/three.module.js';
import { tileOrigin, worldToTile } from './geo.js?v=12';
import { SKY_GLSL } from './atmosphere.js?v=12';
import { PAVER_GLSL, PAVER_GREY, PAVER_RED, PAVER_BUFF } from './paving.js?v=1';

import { plans } from './muscat-plans.js?v=2';

// Local coordinates preserve millimetre-scale joints at large world offsets.
// Al Ameen service lane, OSM way 961493841. Width and bay spacing estimated.
import {bellaPlans} from './bella-plans.js?v=24';
const pavingFrames = [plans.gobra, plans.mabellah, plans.qurm,
  {x:250102.904,z:-233019.058,ring:[0,0,35.702,-23.698]},plans.nesto,plans.lulu,plans.avenues,...Object.values(bellaPlans),...Object.values(retailPlans)].map(({x,z,ring},i)=>{
  const k=i===1||i===4?2:i===6?8:0, dx=ring[k+2]-ring[k], dz=ring[k+3]-ring[k+1];
  const length=Math.hypot(dx,dz);
  return {x:x+ring[k],z:z+ring[k+1],u:dx/length,v:dz/length};
});

const TEX = 259;              // elevation samples per tile side, with a one-sample border
const ROOT_Z = 7;
const TOWNS = 32;              // lit places the ground shader can hold
const DETAIL_PERIOD = 4096;   // metres; every tiling detail scale divides this
const OV_LEVELS = 9;          // pictures of roads and towns laid over the ground (see world.js)

const VERT = /* glsl */`
uniform highp usampler2D uHeight;
uniform sampler2D uShade;
uniform vec4 uUv, uSUv;
uniform float uSize, uSkirt, uExag;
uniform vec2 uOriginMod;
varying vec2 vF;
varying vec2 vS;
varying vec2 vW;
varying vec3 vRel;

// Elevation between samples follows a smooth curve through them, not straight lines, so ridges
// and shores do not show the grid they were measured on.
float H(ivec2 p) { return float(texelFetch(uHeight, clamp(p, ivec2(0), ivec2(${TEX - 1})), 0).r); }
vec4 curve(float t) {
  float t2 = t * t, t3 = t2 * t;
  return vec4(-0.5 * t3 + t2 - 0.5 * t, 1.5 * t3 - 2.5 * t2 + 1.0, -1.5 * t3 + 2.0 * t2 + 0.5 * t, 0.5 * t3 - 0.5 * t2);
}
float heightAt(vec2 f) {
  vec2 t = clamp(f, 0.0, 1.0) * 256.0 + 1.0;
  ivec2 i = ivec2(floor(t));
  vec2 w = t - vec2(i);
  vec4 wx = curve(w.x), wy = curve(w.y);
  float r = 0.0;
  for (int b = 0; b < 4; b++) {
    ivec2 p = i + ivec2(0, b - 1);
    r += wy[b] * (wx.x * H(p + ivec2(-1, 0)) + wx.y * H(p) + wx.z * H(p + ivec2(1, 0)) + wx.w * H(p + ivec2(2, 0)));
  }
  // The land meets the sea exactly where the picture says the shore is.
  float wet = textureLod(uShade, (t + 0.5) / ${TEX.toFixed(1)}, 0.0).b;
  return max(r, 0.0) * 0.5 * (1.0 - smoothstep(0.16, 0.5, wet));
}

${quayGLSL}
void main() {
  vF = uUv.xy + position.xz * uUv.zw;
  vS = uSUv.xy + position.xz * uSUv.zw;
  vW = uOriginMod + position.xz * uSize;
  float h = heightAt(vF) * uExag;
  vec2 world=modelMatrix[3].xz+position.xz*uSize;
  ${gradeShader}
  vec2 q=quay(world);
  h=mix(h,1.85*uExag*smoothstep(-11.,3.,q.x),q.y);
  h -= step(position.y, -0.5) * uSkirt;
  vec4 mv = modelViewMatrix * vec4(position.x * uSize, h, position.z * uSize, 1.0);
  vRel = transpose(mat3(viewMatrix)) * mv.xyz;
  gl_Position = projectionMatrix * mv;
}`;

const FRAG = /* glsl */`
precision highp float;
${SKY_GLSL}
uniform sampler2D uShade, uColor, uSky, uDetail, uWaves, uShadow;
uniform vec3 uSun, uSunColor, uSkyColor, uGroundColor;
uniform float uExag, uTime, uCamY, uHaze, uHasColor, uShadowAmt, uLights;
uniform vec3 uMoon;
uniform mat4 uPlaneShadow;
uniform sampler2D uPlaneOutline;
uniform float uPlaneShade;
uniform vec4 uTowns[TOWNS];
uniform highp sampler2DArray uOv, uOvT, uTrA, uTrB;
uniform float uTrace;
uniform vec4 uOvC[OV_LEVELS];
uniform float uOvShade, uPavingSite, uCourtyard;
uniform vec4 uPavingFrame;
varying vec2 vF;
varying vec2 vS;
varying vec2 vW;
varying vec3 vRel;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float tnoise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y); }
// How much of a pixel f metres across a stripe of half-width hw centred on c covers: sharp close to, and
// fading to its true share of the pixel far off, so a thin line neither thickens nor flickers.
float stripe(float x, float c, float hw, float f) { return clamp((min(x + 0.5 * f, c + hw) - max(x - 0.5 * f, c - hw)) / f, 0.0, 1.0); }
// The same for a line broken into dashes: a share (duty) of every period is painted.
float dashes(float s, float period, float duty, float f) {
  float w = max(f / period, 1e-4), a = s / period - 0.5 * w, b = a + w;
  return clamp((floor(b) * duty + min(fract(b), duty) - floor(a) * duty - min(fract(a), duty)) / w, 0.0, 1.0);
}

// Air between the eye and a point: thickness of a layer that thins with height.
float airPath(float h0, float h1, float dist, float H) {
  float dh = (h1 - h0) / H;
  float a = exp(-max(h0, 0.0) / H);
  return dist * (abs(dh) < 0.01 ? a : a * (1.0 - exp(-dh)) / dh);
}

// What is painted on the ground here: the finest picture that reaches this far, easing into the
// next one out toward its edge. r = paint, g = lamplight, b = building shade, a = how much paint.
vec4 painted(vec2 p, vec2 gx, vec2 gy, out float reach, out vec4 tint, out vec4 trace) {
  vec4 acc = vec4(0.0);
  tint = vec4(0.0);
  // Where this ground lies in the closest level that carries a trace of the roads (xy, layer z), and how much those levels count here.
  trace = vec4(0.0, 0.0, -1.0, 0.0);
  float need = 1.0;
  for (int i = 0; i < OV_LEVELS; i++) {
    vec4 c = uOvC[i];
    vec2 q = (p - c.xy) * c.z;
    float m = max(abs(q.x), abs(q.y));
    if (c.w < 0.5 || m >= 0.5) continue;
    float w = (1.0 - smoothstep(0.4, 0.49, m)) * need;
    vec3 at = vec3(q.x + 0.5, 0.5 - q.y, float(i));
    vec2 ax = vec2(gx.x, -gx.y) * c.z, ay = vec2(gy.x, -gy.y) * c.z;
    acc += textureGrad(uOv, at, ax, ay) * w;
    if (i < STREET_LEVELS) tint += textureGrad(uOvT, at, ax, ay) * w;
    if (i < TRACE_LEVELS) { if (trace.z < 0.0) trace.xyz = at; trace.w += w; }
    need -= w;
    if (need < 0.01) break;
  }
  reach = 1.0 - need;
  return acc;
}

${quayGLSL}
${PAVER_GLSL}
// A paved surface of one colour as it looks when a pixel is that many metres across: single blocks and their joints near
// the eye, a mottle of batches further out, the plain colour beyond.
vec3 laid(vec3 colour, vec2 p, float pixel) {
  vec2 block = herringbone(p);
  float seam = 1.0 - smoothstep(0.0, 0.006 + pixel, block.y), close = 1.0 - smoothstep(0.02, 0.09, pixel);
  return colour * (1.0 + (0.2 * (block.x - 0.5) - 0.34 * seam * min(1.0, 0.012 / pixel)) * close + 0.1 * (hash(floor(p / 0.7)) - 0.5) * (1.0 - smoothstep(0.08, 0.5, pixel)));
}
void main() {
  float dist = length(vRel);
  vec3 dir = vRel / dist;
  vec2 f = clamp(vF, 0.0, 1.0);
  vec4 sh = texture2D(uShade, (f * 256.0 + 1.5) / ${TEX.toFixed(1)});
  vec2 e = sh.rg * 2.0 - 1.0;
  vec2 slope = sign(e) * e * e * 4.0 * uExag;
  float edge = fwidth(sh.b) * 0.75 + 0.015;
  float water = smoothstep(0.5 - edge, 0.5 + edge, sh.b);

  // The coarse mask joins the sea across the narrow lighthouse headland.
  // Restore the landward side of the OSM shoreline beneath the access road.
  vec2 tip=(cameraPosition.xz-vec2(366617.52,-119449.25))+vRel.xz;
  float pointLand=0.0;
  if(abs(tip.x-38.0)<66.0 && abs(tip.y+32.0)<65.0){
    float west=mix(-6.4,-3.0,clamp((tip.y+65.8)/18.7,0.0,1.0));
    west-=clamp((tip.y+47.1)/16.1,0.0,1.0)*4.5;
    west-=clamp((tip.y+31.0)/21.9,0.0,1.0)*18.0;
    float south=mix(36.3,12.8,smoothstep(17.0,60.7,tip.x));
    pointLand=smoothstep(west,west+1.5,tip.x)*(1.0-smoothstep(south-1.0,south,tip.y))
      *smoothstep(-84.0,-67.0,tip.y)*(1.0-smoothstep(69.0,95.0,tip.x));
  }
  vec2 cf = clamp(f, 0.001, 0.999);
  vec3 albedo = texture2D(uColor, cf).rgb;
  // Unsharp mask against a blurrier level of the same picture brings the fine ground pattern forward.
  albedo = max(albedo + (albedo - texture2D(uColor, cf, 2.2).rgb) * mix(0.08,0.85,smoothstep(450.,2600.,dist)), 0.0);
  albedo = mix(vec3(0.006, 0.030, 0.070), albedo, uHasColor);
  // Lift the picture's contrast and colour a little: it is a year's average and reads flat.
  albedo = pow(albedo, vec3(1.22)) * 1.08;
  albedo = max(mix(vec3(dot(albedo, vec3(0.2126, 0.7152, 0.0722))), albedo, mix(0.93,1.28,smoothstep(450.,2600.,dist))), 0.0);

  albedo=mix(albedo,vec3(.54,.43,.31),pointLand*water);
  water*=1.0-pointLand;
  vec2 wharf=quay(cameraPosition.xz+vRel.xz);
  float bay=wharf.y*(1.-smoothstep(-.4,.26,wharf.x));
  albedo=mix(albedo,vec3(.009,.067,.093),bay);
  water=mix(water,1.-smoothstep(-.4,.26,wharf.x),wharf.y);
  // Asphalt, road markings and roofs go over the satellite picture.
  float reach;
  vec4 tint, trace;
  vec4 ov = painted(vRel.xz, dFdx(vRel.xz), dFdy(vRel.xz), reach, tint, trace);
  // Lawns, palm groves and fields first, then the grey paint over them.
  float green = clamp(tint.a, 0.0, 1.0);
  albedo = mix(albedo, tint.rgb / max(tint.a, 0.004), green);
  float paint = clamp(ov.a, 0.0, 1.0);
  float tone = ov.r / max(ov.a, 0.004);
  albedo = mix(albedo, vec3(tone * 0.44) * mix(vec3(1.0), vec3(1.06, 1.0, 0.88), smoothstep(0.3, 0.6, tone) * (1.0 - smoothstep(0.78, 0.9, tone))), paint);
  // Resolve individual interlocks here, after the coarser ground atlas.
  float pixel=max(0.001,length(fwidth(vRel.xz))*0.65);
  if(green>.95 && dist<150. && distance(tint.rgb,vec3(.316,.23,.175))<.011){
    vec2 uv=vW/.315;
    vec2 grid=vec2(1.,1.73205);
    vec2 p=mod(uv,grid)-grid*.5,q=mod(uv+grid*.5,grid)-grid*.5;
    vec2 cell=dot(p,p)<dot(q,q)?p:q;
    float edge=max(abs(cell.x),dot(abs(cell),vec2(.5,.866)));
    albedo*=1.+(.09*(hash(floor((uv-cell)*4.+.5))-.5)-.33*smoothstep(.435,.5,edge))*(1.-smoothstep(.02,.12,pixel))*(1.-paint);
  }
  // Footways and driveway aprons laid by the street painter: single blocks near the eye, a mottle further out.
  if (green > 0.9 && dist < 160.0 && paverTint(tint.rgb / max(tint.a, 0.004))) {
    vec2 block = herringbone(vW);
    float seam = 1.0 - smoothstep(0.0, 0.006 + pixel, block.y);
    float close = 1.0 - smoothstep(0.02, 0.09, pixel);
    albedo *= 1.0 + ((0.2 * (block.x - 0.5) - 0.34 * seam * min(1.0, 0.012 / pixel)) * close
      + 0.1 * (hash(floor(vW / 0.7)) - 0.5) * (1.0 - smoothstep(0.08, 0.5, pixel))) * (1.0 - paint);
  }
  // Asphalt close to is stone set in bitumen, not a flat grey: single chippings under the wheels, then a
  // mottle of mixes and wear, each fading out before it would be smaller than a pixel.
  float tar = paint * (1.0 - smoothstep(0.4, 0.52, tone));
  if (tar > 0.01 && dist < 400.0) {
    // (Each layer is turned against the last, so no grid shows through at a shallow angle.)
    vec2 r1 = mat2(0.8, 0.6, -0.6, 0.8) * vW, r2 = mat2(0.28, 0.96, -0.96, 0.28) * vW;
    float chip = hash(floor(r1 / 0.021)) - 0.5, grit = 0.6 * tnoise(r2 / 0.07) + 0.4 * tnoise(r1 / 0.033) - 0.5;
    float mix_ = 0.6 * tnoise(r1 / 0.9) + 0.4 * tnoise(r2 / 4.3) - 0.5;
    albedo *= 1.0 + tar * (0.22 * chip * (1.0 - smoothstep(0.006, 0.02, pixel)) + 0.2 * grit * (1.0 - smoothstep(0.02, 0.09, pixel)) + 0.1 * mix_ * (1.0 - smoothstep(0.5, 2.2, pixel)));
  }
  // Gravel and graded tracks: loose stone of mixed sizes, coarser and higher in contrast than asphalt.
  float loose = paint * smoothstep(0.52, 0.6, tone) * (1.0 - smoothstep(0.8, 0.88, tone));
  if (loose > 0.01 && dist < 300.0) {
    vec2 r1 = mat2(0.8, 0.6, -0.6, 0.8) * vW, r2 = mat2(0.28, 0.96, -0.96, 0.28) * vW;
    float stone = hash(floor(r1 / 0.034)) - 0.5, pebble = 0.6 * tnoise(r2 / 0.11) + 0.4 * tnoise(r1 / 0.05) - 0.5, drift = tnoise(r2 / 1.3) - 0.5;
    albedo *= 1.0 + loose * (0.3 * stone * (1.0 - smoothstep(0.008, 0.03, pixel)) + 0.26 * pebble * (1.0 - smoothstep(0.03, 0.14, pixel)) + 0.12 * drift * (1.0 - smoothstep(0.6, 2.4, pixel)));
  }
  // Lines, kerbs and bay markings, drawn from the trace of the roads rather than from a picture of them:
  // each pixel's distance from the centre line is worked out exactly, so a 12 cm line has a sharp edge
  // from the driver's seat whatever the size of a texel.
  if (uTrace > 0.5 && trace.w > 0.004) {
    vec2 tc = trace.xy * uTrace, cell = floor(tc), off = tc - cell - 0.5;
    vec3 at = vec3((cell + 0.5) / uTrace, trace.z);
    vec4 kind = texture(uTrB, at);
    if (kind.x > 0.5) {
      // Texels change hands in steps where another road or a corner takes over. Weigh the four texels round
      // this pixel by whether they are the same road, and the steps become one soft, straight end.
      vec2 base = floor(tc - 0.5), fr = tc - 0.5 - base;
      float own = 0.0;
      for (int j = 0; j < 4; j++) {
        vec2 o = vec2(float(j & 1), float(j >> 1));
        vec4 k = texture(uTrB, vec3((base + o + 0.5) / uTrace, trace.z));
        own += (o.x > 0.5 ? fr.x : 1.0 - fr.x) * (o.y > 0.5 ? fr.y : 1.0 - fr.y) * step(abs(k.y - kind.y) + abs(k.w - kind.w) + abs(k.x - kind.x), 0.01);
      }
      own = smoothstep(0.5, 1.0, own);
      vec4 place = texture(uTrA, at);
      float code = kind.y, cls = mod(code, 16.0), lit = mod(floor(code / 16.0), 2.0), rough = mod(floor(code / 32.0), 2.0);
      float b64 = mod(floor(code / 64.0), 2.0), fromStart = mod(floor(code / 128.0), 2.0), b256 = mod(floor(code / 256.0), 2.0), joins = mod(floor(code / 512.0), 2.0);
      float run = place.z * off.x - place.y * off.y;
      float x = place.x + place.y * off.x + place.z * off.y, d = abs(x), hw = kind.x, m = d - hw;
      float period = cls > 8.5 && cls < 9.5 ? 31.2 : cls < 2.5 ? 12.0 : 9.0, sAlong = place.w + 0.5 * period + run;
      float past = kind.z + (fromStart > 0.5 ? run : -run);
      // The size of this pixel on the ground, across the road and along it.
      vec2 across = vec2(place.y, -place.z) / max(length(place.yz), 1e-5), gx = dFdx(vRel.xz), gy = dFdy(vRel.xz);
      float fd = max(length(vec2(dot(across, gx), dot(across, gy))), 1e-4);
      float fs = max(length(vec2(dot(vec2(-across.y, across.x), gx), dot(vec2(-across.y, across.x), gy))), 1e-4);
      float W = min(trace.w, 1.0) * own, seed = kind.w;
      // The strip just outside the asphalt is this road's own unless another road's surface lies on it: a side
      // road, or a crossing the map gives no junction for. There the edge line and the kerb stop, and do not
      // show as a sliver along the edge of the texels this road still holds.
      float clear = 1.0;
      if (m > -0.95 && m < 0.36) {
        float size = max(length(place.yz), 1e-4);
        vec2 pr = tc + place.yz / size * sign(x) * max(1.5, (0.3 - m) / size) - 0.5, pb = floor(pr), pf = pr - pb;
        float same = 0.0;
        for (int j = 0; j < 4; j++) {
          vec2 o = vec2(float(j & 1), float(j >> 1));
          vec4 k = texture(uTrB, vec3((pb + o + 0.5) / uTrace, trace.z));
          same += (o.x > 0.5 ? pf.x : 1.0 - pf.x) * (o.y > 0.5 ? pf.y : 1.0 - pf.y) * step(abs(k.y - kind.y) + abs(k.w - kind.w) + abs(k.x - kind.x), 0.01);
        }
        clear = smoothstep(0.35, 0.85, same);
      }
      // Paint wears: scoured thin in long patches, and chipped close to.
      float worn = 0.5 + 0.5 * tnoise(vW * 0.09 + seed);
      vec2 turned = mat2(0.28, 0.96, -0.96, 0.28) * vW;
      float flake = mix(1.0, 0.72 + 0.28 * smoothstep(0.25, 0.6, 0.6 * tnoise(turned * 21.0) + 0.4 * tnoise(turned * 5.3 + seed)), 1.0 - smoothstep(0.008, 0.04, pixel));
      float keep = 1.0 - joins * step(past, 3.0);
      if (rough < 0.5 && cls < 8.5) {
        float white = 0.0, yellow = 0.0;
        if (b64 < 0.5) {
          if (cls < 1.5) white = stripe(d, 1.85, 0.075, fd) * dashes(sAlong, 12.0, 0.34, fs);
          else if (cls < 4.5) white = stripe(x, 0.0, 0.07, fd) * dashes(sAlong, cls < 2.5 ? 12.0 : 9.0, 0.34, fs);
        }
        white *= keep * (0.45 + 0.55 * worn);
        // The stop line, on the side that arrives at the junction.
        if (b256 > 0.5) white = max(white, (fromStart > 0.5 ? step(0.0, x) : step(x, 0.0)) * stripe(past, 1.525, 0.225, fs) * step(d, hw - 0.5) * 0.85);
        if (cls < 4.5) yellow = stripe(d, hw - (cls < 2.5 ? (b64 > 0.5 ? 0.45 : 0.85) : 0.42), cls < 2.5 ? 0.075 : 0.06, fd) * keep * clear;
        albedo = mix(albedo, vec3(0.44, 0.432, 0.405), min(1.0, white * 1.45) * flake * W * step(m, 0.0));
        albedo = mix(albedo, mix(albedo * 1.15, vec3(0.50, 0.37, 0.045), 0.5 + 0.5 * tnoise(turned * 0.07 + seed * 2.3)), yellow * flake * W);
        if (lit > 0.5 && cls > 1.5 && cls < 4.5) {
          // Precast kerb units a metre long with a joint between, dirt gathered at the foot, a shadowed gap
          // behind, and a thin edging at the back of the footway.
          float fw = cls < 2.5 ? 1.7 : 1.4;
          vec3 concrete = vec3(0.31, 0.3, 0.275) * (0.92 + 0.16 * tnoise(vW * 2.3)) * (0.96 + 0.08 * hash(floor(vec2(sAlong, seed))));
          float joint = dashes(sAlong + 0.011, 1.0, 0.022, fs) * (1.0 - smoothstep(0.02, 0.1, fs));
          // The footway itself, to a clean edge: the colour the painter chose for this street, laid block by block.
          float pick = hash(vec2(seed, 4.0));
          albedo = mix(albedo, laid(pick < 0.56 ? ${PAVER_GREY} : pick < 0.86 ? ${PAVER_RED} : ${PAVER_BUFF}, vW, pixel), stripe(m, 0.3 + 0.5 * fw, 0.5 * fw, fd) * W);
          albedo = mix(albedo, albedo * 0.6, stripe(m, -0.045, 0.045, fd) * W * clear * 0.8);
          albedo = mix(albedo, concrete * (1.0 - 0.45 * joint), stripe(m, 0.15, 0.15, fd) * W * clear);
          albedo = mix(albedo, concrete * 1.08, stripe(m, 0.035, 0.03, fd) * W * clear * 0.6);
          albedo = mix(albedo, albedo * 0.55, stripe(m, 0.305, 0.012, fd) * W * clear);
          albedo = mix(albedo, concrete * 0.94, stripe(m, 0.34 + fw, 0.06, fd) * W * 0.85);
        }
        if (cls > 7.5 && b256 > 0.5) {
          // A driveway through the footway of a kerbed street: the kerb is dropped flush across it, and the
          // crossing is laid in pale pavers from the road's edge to the back of the footway.
          float fw = b64 > 0.5 ? 1.7 : 1.4, inside = stripe(x, 0.0, hw, fd) * W;
          albedo = mix(albedo, laid(${PAVER_BUFF}, vW, pixel), stripe(past, 0.3 + 0.5 * fw, 0.5 * fw, fs) * inside);
          albedo = mix(albedo, vec3(0.29, 0.28, 0.26) * (0.94 + 0.12 * tnoise(vW * 2.3)), stripe(past, 0.15, 0.15, fs) * inside);
          albedo = mix(albedo, albedo * 0.62, stripe(past, 0.305, 0.012, fs) * inside);
        }
      } else if (rough > 0.5 && cls < 8.5) {
        // A graded track: two wheel paths pressed smooth and darker, a ridge of loose stone between them.
        float wander = 0.18 * (tnoise(vW * 0.11 + seed) - 0.5);
        float rut = stripe(d, 0.85 + wander, 0.27, fd + 0.12), ridge = stripe(x, wander, 0.3, fd + 0.2);
        albedo *= 1.0 + W * (0.09 * ridge - 0.13 * rut) * step(d, hw);
      } else if (cls > 8.5 && cls < 9.5 && hw > 3.9) {
        // A car park: white lines between the bays and along their open end, on the sides the map gives bays to.
        float bays = x > 0.0 ? b64 : b256, lane = 2.9;
        float lines = max(dashes(sAlong + 0.06, 2.6, 0.12 / 2.6, fs) * step(lane + 0.1, d), stripe(d, lane + 0.1, 0.06, fd)) * step(d, hw) * bays;
        albedo = mix(albedo, vec3(0.44, 0.432, 0.405), lines * flake * (0.6 + 0.4 * worn) * W);
      }
    }
  }
  if(wharf.y>0.01 && green>.91 && tint.r>.49 && tint.g<.32 && dist<410.){
    vec2 p=vW/.23;
    vec2 edge=abs(fract(p)-.5);
    float seam=smoothstep(.41,.49,max(edge.x,edge.y));
    vec2 tile=abs(fract((floor(p)+.5)/18.)-.5);
    float diamond=abs(tile.x+tile.y-.5);
    vec3 paving=mix(vec3(.46,.228,.157),vec3(.62,.49,.329),step(.12,diamond));
    paving=mix(paving,vec3(.31,.29,.265),step(.28,diamond));
    paving*=1.+(.12*(hash(floor(p))-.5)-.21*seam)*(1.-smoothstep(.02,.17,pixel));
    albedo=mix(albedo,paving,(1.-paint)*(1.-smoothstep(195.,405.,dist)));
  }
  if(uCourtyard>0.5 && green>0.94 && tint.r>0.41 && dist<520.0){
    // Keep the road markings and roof shadows, but replace flat apron paint.
    float terracotta=1.0-step(0.26,tint.g);
    vec2 uv=vW/mix(vec2(1.25),vec2(0.24,0.12),terracotta);
    uv.x+=terracotta*0.5*mod(floor(uv.y),2.0);
    vec2 edge=abs(fract(uv)-0.5);
    float seam=smoothstep(0.47,0.5,max(edge.x,edge.y));
    float visible=1.0-smoothstep(0.035,0.32-0.22*terracotta,pixel);
    vec3 paving=tint.rgb*(1.0+(0.052*(hash(floor(uv))-0.5)-0.19*seam)*visible);
    albedo=mix(albedo,paving,max(1.0-paint,smoothstep(0.62,0.78,tone))*(1.0-smoothstep(405.0,520.0,dist)));
  }
  if(uPavingSite>0.5 && dist<220.0){
    vec2 delta=vRel.xz+uPavingFrame.xy, axis=uPavingFrame.zw;
    vec2 p=vec2(dot(delta,axis),dot(delta,vec2(axis.y,-axis.x)));
    bool lane=uPavingSite==4.0;
    bool stone=green>0.96 && tint.r>0.27 && tint.r>tint.g && tint.r-tint.b<0.075;
    if(lane) stone=p.x>0.0 && p.x<42.84 && p.y> -3.1 && p.y<8.2;
    // Both sides of the mapped Mabellah corner and the shared apron.
    bool bella=uPavingSite==2.0 && p.x>0. && p.x<33.25 && p.y> -20.47 && p.y<12.15 && (p.x>21.23 || p.y>0.);
    // Apron on the north and west of Al Shurah. Keep road paint in front.
    if(uPavingSite==2.0){
      vec2 q=vRel.xz+(cameraPosition.xz-vec2(216817.4,-241083.41));
      vec2 block=vec2(dot(q,vec2(.935,.355)),dot(q,vec2(-.355,.935)));
      vec2 edge=abs(block+vec2(8.5,6.))-vec2(23.5,25.);
      float boundary=length(max(edge,vec2(0.)))-6.;
      if(boundary<.5){
        float grain=hash(floor(q*18.))-.5;
        float apron=(1.-paint)*(1.-smoothstep(130.,220.,dist))*(1.-smoothstep(-.45,.45,boundary));
        albedo=mix(albedo,vec3(.265,.254,.242)*(1.+.12*grain*(1.-smoothstep(.03,.15,pixel))),apron);
        green=max(green,apron);
      }
    }
    if(uPavingSite==2.0 && paint>.1 && dist<75.){
      float grain=hash(floor(p*35.))-.5;
      albedo*=1.+paint*.16*grain*(1.-smoothstep(.015,.09,pixel));
    }
    if(stone || bella){
      vec3 base=albedo;
      if(bella){
        green=max(green,1.0-paint);
        float border=min(33.25-p.x,12.15-p.y);
        base=mix(vec3(.46,.431,.398),vec3(.35,.319,.302),smoothstep(.22,.25,border));
        base*=.97+.06*hash(floor(p*vec2(4.,8.)));
        // Contact shade under the two six-space parking rows.
        bool west=p.x>21.23;
        vec2 bay=west?vec2(-p.y-5.97,p.x-25.17):vec2(p.x-1.57,p.y-3.92);
        bay.x-=2.61*clamp(floor(bay.x/2.61+.5),0.,5.);
        base*=.48+.52*smoothstep(.63,1.4,length(bay/vec2(1.22,2.68)));
      }
      if(uPavingSite==3.0){
        vec2 park=(cameraPosition.xz-vec2(257790.18,-237515.63))+vRel.xz;
        float y=park.y+.0021*park.x*park.x;
        if(abs(park.x)<76.0 && y>68.0 && y<97.0){
          float chevron=abs(mod(park.x,13.0)-6.5)*.6;
          float stripe=mod(y+chevron,5.8);
          base=mix(vec3(.34,.30,.26),vec3(.46,.24,.18),step(stripe,2.8));
          if(abs(stripe-3.)<.4)base=vec3(.52,.409,.26);
        }
      }
      if(uPavingSite<1.5){
        float centre=abs(p.x-6.5);
        float red=smoothstep(2.85,2.85+pixel,centre)*(1.0-smoothstep(5.4,5.4+pixel,centre));
        base=mix(base,vec3(0.38,0.231,0.186),red*0.85);
      }
      if(lane){
        float stripe=abs(mod(p.x,2.7)-1.35);
        float line=(1.0-smoothstep(0.075,0.075+pixel,stripe))*step(3.1,p.y);
        float curb=step(2.93,abs(p.y))*step(p.y,3.13);
        base=mix(vec3(0.35,0.33,0.315),vec3(0.64,0.62,0.58),max(line,curb));
      }
      if(uPavingSite>=6.0 && uPavingSite<=7.0){
        float stripe=1.0-smoothstep(0.42,0.42+pixel,abs(mod(p.x,6.4)-3.2));
        base=mix(base,vec3(0.49,0.27,0.215),0.64*stripe);
      }
      if(pixel<0.14){
        // Alternating double blocks in the Gobra basket weave.
        vec2 uv=p*10.0;
        if(uPavingSite<1.5 && p.y<30.0){
          if(mod(dot(floor(uv*0.5),vec2(1.0)),2.0)>0.5) uv=uv.yx;
        }else uv.x+=mod(floor(uv.y),2.0);
        uv.x*=0.5;
        vec2 edge=(0.5-abs(fract(uv)-0.5))*vec2(0.2,0.1);
        float d=min(edge.x,edge.y);
        float seam=(1.0-smoothstep(0.0,0.005+pixel,d))*min(1.0,0.009/pixel);
        float bevel=1.0-smoothstep(0.0,0.012+pixel,d);
        base*=1.0+(0.17*(hash(floor(uv))-0.5)-0.55*seam+0.066*bevel)*(1.0-smoothstep(0.035,0.14,pixel));
      }
      if(uPavingSite<1.5){
        float r=min(length(p-vec2(4.5,5.1)),min(length(p-vec2(2.1,5.1)),length(p-vec2(3.8,8.1))));
        base=mix(base,vec3(0.135,0.115,0.095)+0.08*step(r,0.27),1.0-smoothstep(0.31,0.31+pixel,r));
      }
      albedo=mix(albedo,base,(lane?1.0:1.0-paint)*(1.0-smoothstep(120.0,220.0,dist)));
    }
  }
  water *= (1.0 - paint) * (1.0 - green);

  // Up close the satellite picture runs out of pixels; broken rock at three scales carries on from it.
  // The layers are turned by whole-number rotations so they still tile across tile edges.
  float near0 = 1.0 - smoothstep(150.0, 2400.0, dist);
  float near = 1.0 - smoothstep(900.0, 13000.0, dist);
  float mid = 1.0 - smoothstep(7000.0, 38000.0, dist);
  vec4 d0 = texture2D(uDetail, vW / 32.0);
  vec4 d1 = texture2D(uDetail, mat2(3.0, 4.0, -4.0, 3.0) * vW / 1024.0 + 0.19);
  vec4 d2 = texture2D(uDetail, mat2(1.0, 2.0, -2.0, 1.0) * vW / 4096.0 + 0.37);
  float steep = length(slope);
  // Sand is smooth where rock is broken; it gives itself away by its colour.
  float sand = smoothstep(1.9, 2.7, albedo.r / max(albedo.b, 0.02));
  float rough = clamp(steep * 2.2, 0.2, 1.0) * (1.0 - 0.85 * sand) * (1.0 - paint) * (1.0 - 0.6 * green);
  vec2 relief = (d0.gb - 0.5) * 1.6 * near0 + (d1.gb - 0.5) * 2.2 * near + (d2.gb - 0.5) * 1.15 * mid;
  float grain = (d0.r - 0.5) * 0.4 * near0 + (d1.r - 0.5) * 0.55 * near + (d2.r - 0.5) * 0.35 * mid;
  // World-anchored gravel and wind streaks. Reuse the mipmapped relief field
  // so subpixel grain filters out in motion and adjacent tiles meet seamlessly.
  vec4 grit = texture2D(uDetail, mat2(7.0, 4.0, -4.0, 7.0) * vW / 64.0);
  float closeGround = 1.0 - smoothstep(95.0, 650.0, dist);
  float bare = (1.0 - paint) * (1.0 - green) * (1.0 - water);
  float dust = bare * (1.0 - smoothstep(0.12, 0.65, steep));
  float gravel = (grit.r - 0.5) * 0.50 + (d0.r - 0.5) * 0.26;
  float drift = texture2D(uDetail, vec2(vW.x + vW.y, vW.y - vW.x) / vec2(64.0, 16.0)).r - 0.5;
  albedo *= 1.0 + closeGround * (dust * mix(gravel, drift * 0.48, sand) +
    paint * (0.19 * (grit.r - 0.5) + 0.17 * (d0.r - 0.5)) + green * gravel * 0.46);
  relief += (grit.gb - 0.5) * closeGround * bare * 0.95;
  // The Hajar is bedded limestone: steep faces break into level bands of harder and softer rock.
  float h1 = uCamY + vRel.y;
  float cliff = smoothstep(0.5, 1.15, steep) * (1.0 - smoothstep(9000.0, 40000.0, dist)) * (1.0 - sand) * smoothstep(0.42, 0.6, d2.r + (d1.r - 0.5) * 0.3);
  vec2 bedUv = vec2((vW.x * 3.0 + vW.y * 2.0) / 4096.0, h1 / 110.0 + (d2.r - 0.5) * 0.08);
  float bed = (texture2D(uDetail, bedUv).r - 0.5) * 0.9 * cliff;

  // ---- land ----
  float lit = mix(1.0, texture2D(uShadow, (clamp(vS, 0.0, 1.0) * 256.0 + 1.5) / ${TEX.toFixed(1)}).r, uShadowAmt);
  // The aircraft's own shadow: its outline as the sun sees it, softer the farther it falls.
  if (uPlaneShade > 0.0) {
    vec4 q = uPlaneShadow * vec4(vRel, 1.0);
    vec2 pc = q.xy - 0.5;
    float fall = q.z * PLANE_DEPTH + PLANE_NEAR;
    if (fall > 2.0 && max(abs(pc.x), abs(pc.y)) < 0.5) {
      float lod = log2(max(1.0, fall * 0.0093 * PLANE_PXM * 0.6));
      float cover = textureLod(uPlaneOutline, q.xy, lod + 0.5).r;
      lit *= 1.0 - min(1.0, cover * 1.15) * uPlaneShade * (1.0 - smoothstep(3.3, 5.5, lod)) * smoothstep(0.5, 0.36, length(pc));
    }
  }
  // A shadow is painted texel by texel, all or nothing, so an edge that runs at a slant to the picture is a
  // staircase, and magnified at the driver's feet the stairs show as saw teeth. The picture's next size down has
  // already averaged the stairs into part-covered texels; four taps of it, half of one of its texels out, blend
  // those without a crease. The middle of that ramp is one straight edge with a narrow penumbra.
  float shadowed = ov.b;
  if (trace.z >= 0.0 && dist < 130.0) {
    float t = 1.0 / float(textureSize(uOv, 0).x);
    float ramp = 0.25 * (textureLod(uOv, vec3(trace.xy + vec2(t, t), trace.z), 1.0).b + textureLod(uOv, vec3(trace.xy + vec2(-t, t), trace.z), 1.0).b
      + textureLod(uOv, vec3(trace.xy + vec2(t, -t), trace.z), 1.0).b + textureLod(uOv, vec3(trace.xy - vec2(t, t), trace.z), 1.0).b);
    shadowed = mix(ov.b, smoothstep(0.22, 0.78, ramp), (1.0 - smoothstep(40.0, 130.0, dist)) * min(1.0, trace.w));
  }
  float shade = shadowed * uOvShade;
  lit *= 1.0 - shade;
  vec2 ls = slope * (1.0 + bed * 1.6) + relief * rough;
  vec3 n = normalize(vec3(-ls.x, 1.0, -ls.y));
  float ndl = max(dot(n, uSun), 0.0) * lit;
  vec3 landAlbedo = albedo * (1.0 + (grain * 0.55 + bed * 0.5) * (0.35 + 0.65 * rough));
  vec3 land = landAlbedo * (uSunColor * ndl + uSkyColor * (0.55 + 0.45 * n.y) * (1.0 - 0.4 * shade) + uGroundColor * (1.0 - n.y)
    + uMoon * (0.35 + 0.65 * max(dot(n, vec3(-0.42, 0.66, 0.62)), 0.0)));
  // After dark the towns light up: one lamp to a block, thick at the centre and thinning outward.
  if (uLights > 0.01) {
    float town = 0.0;
    for (int i = 0; i < TOWNS; i++) { vec2 q = (vRel.xz - uTowns[i].xy) / uTowns[i].z; town += uTowns[i].w * exp(-dot(q, q)); }
    // Streets and districts: lit ground follows a net of lines with dark blocks between.
    float street = smoothstep(0.52, 0.7, d2.r) * 0.75 + smoothstep(0.5, 0.68, texture2D(uDetail, mat2(2.0, 3.0, -3.0, 2.0) * vW / 4096.0 + 0.61).r) * 0.5;
    town *= (0.12 + street) * (1.0 - smoothstep(0.22, 0.5, steep)) * (1.0 - water) * (1.0 - 0.94 * reach);
    if (town > 0.004) {
      float share = clamp(town, 0.0, 0.8);
      vec2 g = vW / 64.0, cell = floor(g), in0 = g - cell;
      float r1 = hash(cell), r2 = hash(cell + 31.7), r3 = hash(cell + 77.1);
      float px = length(fwidth(vW)) / 64.0;
      float lamp = step(1.0 - share * 0.55, r1) * (1.0 - smoothstep(0.0, max(0.09, px * 1.5), length(in0 - vec2(r2, r3) * 0.7 - 0.15)));
      float glow = mix(lamp, share * 0.018, smoothstep(0.12, 0.6, px)) + share * 0.003;
      land += mix(vec3(1.0, 0.62, 0.26), vec3(0.9, 0.86, 0.72), step(0.82, r3)) * glow * uLights * 0.6;
    }
  }

  // Street lamps and lit runways, where the real roads are close enough to be drawn.
  land += vec3(1.0, 0.68, 0.36) * ov.g * uLights * 0.24;

  // ---- sea ----
  vec3 col = land;
  if (water > 0.001) {
    float calm = smoothstep(1500.0, 60000.0, dist);
    vec2 wv = texture2D(uWaves, mat2(3.0, 4.0, -4.0, 3.0) * vW / 1024.0 + vec2(0.013, 0.008) * uTime).gb
            + texture2D(uWaves, mat2(5.0, -12.0, 12.0, 5.0) * vW / 4096.0 - vec2(0.006, 0.009) * uTime).gb
            + texture2D(uWaves, mat2(8.0, 15.0, -15.0, 8.0) * vW / 1024.0 + vec2(-0.021, 0.017) * uTime).gb * 0.7 - 1.35;
    float chop = mix(0.15, 0.035, calm);
    vec3 wn = normalize(vec3(wv.x * chop, 1.0, wv.y * chop));
    vec3 v = -dir;
    vec3 r = reflect(dir, wn);
    r.y = abs(r.y) + 0.02;
    r = normalize(r);
    float fres = 0.02 + 0.98 * pow(1.0 - max(dot(v, wn), 0.0), 5.0);
    vec3 sky = texture2D(uSky, skyUv(r)).rgb;
    vec3 body = albedo * (uSunColor * max(uSun.y, 0.0) * 0.85 * lit + uSkyColor);
    float gl = max(dot(r, uSun), 0.0);
    vec3 glint = uSunColor * lit * (pow(gl, mix(900.0, 90.0, calm)) * mix(7.0, 1.4, calm) + pow(gl, 28.0) * 0.1);
    vec3 sea = mix(body, sky, fres) + glint;
    // A thin run of surf along the shore.
    float surf = smoothstep(0.5, 0.56, sh.b) * (1.0 - smoothstep(0.56, 0.7, sh.b)) * (0.35 + 0.65 * texture2D(uWaves, vW / 256.0 + uTime * 0.01).r) * near;
    sea = mix(sea, vec3(0.85) * (uSunColor * max(uSun.y, 0.0) * lit + uSkyColor), surf * 0.42 * (1. - wharf.y));
    col = mix(land, sea, water);
  }

  // ---- air ----
  float pathM = airPath(uCamY, h1, dist, 1300.0);
  float pathR = airPath(uCamY, h1, dist, 8000.0);
  vec3 trans = exp(-(BETA_R * pathR + vec3(BETA_M * 1.1 * uHaze) * pathM));
  vec3 hdir = normalize(vec3(dir.x, max(dir.y, 0.0) + 0.012, dir.z));
  vec3 air = texture2D(uSky, skyUv(hdir)).rgb;
  col = col * trans + air * (1.0 - trans);

  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

function makeGrid(n) {
  // (n+1)^2 surface vertices, then a skirt ring that hangs below the edge to hide seams.
  const side = n + 1, pos = [], idx = [];
  for (let j = 0; j < side; j++) for (let i = 0; i < side; i++) pos.push(i / n, 0, j / n);
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const a = j * side + i, b = a + 1, c = a + side, d = c + 1;
    idx.push(a, c, b, b, c, d);
  }
  const ring = [];
  for (let i = 0; i < n; i++) ring.push([i, 0]);
  for (let j = 0; j < n; j++) ring.push([n, j]);
  for (let i = n; i > 0; i--) ring.push([i, n]);
  for (let j = n; j > 0; j--) ring.push([0, j]);
  const base = pos.length / 3;
  for (const [i, j] of ring) pos.push(i / n, -1, j / n);
  for (let k = 0; k < ring.length; k++) {
    const k1 = (k + 1) % ring.length;
    const a = ring[k][1] * side + ring[k][0], b = ring[k1][1] * side + ring[k1][0];
    const c = base + k, d = base + k1;
    idx.push(a, b, c, b, d, c);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  return g;
}

// Tiling noise for close-range grain: r = value, g/b = its gradient.
function noiseTexture(size, octaves, seed) {
  let s = seed >>> 0;
  const rnd = () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296;
  const h = new Float32Array(size * size);
  for (let o = 0; o < octaves.length; o++) {
    const cells = octaves[o][0], amp = octaves[o][1];
    const g = new Float32Array(cells * cells);
    for (let i = 0; i < g.length; i++) g[i] = rnd();
    for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
      const fx = x / size * cells, fy = y / size * cells, ix = Math.floor(fx), iy = Math.floor(fy);
      let tx = fx - ix, ty = fy - iy;
      tx = tx * tx * (3 - 2 * tx); ty = ty * ty * (3 - 2 * ty);
      const a = g[(iy % cells) * cells + ix % cells], b = g[(iy % cells) * cells + (ix + 1) % cells];
      const c = g[((iy + 1) % cells) * cells + ix % cells], d = g[((iy + 1) % cells) * cells + (ix + 1) % cells];
      h[y * size + x] += ((a * (1 - tx) + b * tx) * (1 - ty) + (c * (1 - tx) + d * tx) * ty - 0.5) * amp;
    }
  }
  const data = new Uint8Array(size * size * 4);
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const i = y * size + x;
    const dx = h[y * size + (x + 1) % size] - h[y * size + (x + size - 1) % size];
    const dy = h[((y + 1) % size) * size + x] - h[((y + size - 1) % size) * size + x];
    data[i * 4] = Math.max(0, Math.min(255, 127.5 + h[i] * 255));
    data[i * 4 + 1] = Math.max(0, Math.min(255, 127.5 + dx * 900));
    data[i * 4 + 2] = Math.max(0, Math.min(255, 127.5 + dy * 900));
    data[i * 4 + 3] = 255;
  }
  const t = new THREE.DataTexture(data, size, size, THREE.RGBAFormat);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter;
  t.generateMipmaps = true; t.needsUpdate = true;
  return t;
}

// Tiling broken-rock relief: ridged noise, each octave gated by the one before so ridges
// carry fine detail and hollows stay smooth. r = height, g/b = its gradient.
function rockTexture(size, seed) {
  let s = seed >>> 0;
  const rnd = () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296;
  const lattice = (cells) => {
    const g = new Float32Array(cells * cells);
    for (let i = 0; i < g.length; i++) g[i] = rnd();
    return (u, v) => {
      const fx = (u - Math.floor(u)) * cells, fy = (v - Math.floor(v)) * cells, ix = Math.floor(fx), iy = Math.floor(fy);
      let tx = fx - ix, ty = fy - iy;
      tx = tx * tx * (3 - 2 * tx); ty = ty * ty * (3 - 2 * ty);
      const x1 = (ix + 1) % cells, y1 = (iy + 1) % cells;
      return (g[iy * cells + ix] * (1 - tx) + g[iy * cells + x1] * tx) * (1 - ty) + (g[y1 * cells + ix] * (1 - tx) + g[y1 * cells + x1] * tx) * ty;
    };
  };
  const wx = lattice(3), wy = lattice(3), oct = [4, 8, 16, 32, 64, 128].map(lattice);
  const h = new Float32Array(size * size);
  let mean = 0;
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const u0 = x / size, v0 = y / size;
    const u = u0 + (wx(u0, v0) - 0.5) * 0.16, v = v0 + (wy(u0, v0) - 0.5) * 0.16;
    let sum = 0, amp = 0.5, gate = 1;
    for (let o = 0; o < oct.length; o++) {
      let r = 1 - Math.abs(2 * oct[o](u, v) - 1);
      r *= r;
      sum += r * amp * gate;
      gate = Math.min(1, r * 1.7 + 0.2);
      amp *= 0.56;
    }
    h[y * size + x] = sum; mean += sum;
  }
  mean /= size * size;
  const gx = new Float32Array(size * size), gy = new Float32Array(size * size);
  let mag = 0;
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const i = y * size + x;
    gx[i] = h[y * size + (x + 1) % size] - h[y * size + (x + size - 1) % size];
    gy[i] = h[((y + 1) % size) * size + x] - h[((y + size - 1) % size) * size + x];
    mag += gx[i] * gx[i] + gy[i] * gy[i];
  }
  const k = 0.17 / Math.sqrt(mag / (size * size));      // typical gradient lands at a sixth of the range
  const data = new Uint8Array(size * size * 4);
  for (let i = 0; i < size * size; i++) {
    data[i * 4] = Math.max(0, Math.min(255, 127.5 + (h[i] - mean) * 300));
    data[i * 4 + 1] = Math.max(0, Math.min(255, 127.5 + gx[i] * k * 255));
    data[i * 4 + 2] = Math.max(0, Math.min(255, 127.5 + gy[i] * k * 255));
    data[i * 4 + 3] = 255;
  }
  const t = new THREE.DataTexture(data, size, size, THREE.RGBAFormat);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.minFilter = THREE.LinearMipmapLinearFilter; t.magFilter = THREE.LinearFilter;
  t.generateMipmaps = true; t.needsUpdate = true;
  return t;
}

export class Terrain {
  constructor(renderer, atmosphere, opts = {}) {
    this.renderer = renderer;
    this.atmosphere = atmosphere;
    this.base = opts.base || 'data/v1/';
    this.exag = opts.exaggeration || 1;
    this.grid = opts.grid || 32;
    this.split = opts.split || 2.4;         // a tile splits once the eye is this many widths away
    this.maxTiles = opts.maxTiles || 260;
    this.group = new THREE.Group();
    this.group.matrixAutoUpdate = false;
    this.far = new THREE.Group();
    this.far.matrixAutoUpdate = false;
    this.group.add(this.far);
    this.geometry = makeGrid(this.grid);
    this.tiles = new Map();
    this.nodes = new Map();
    this.meshes = new Map();
    this.pool = [];
    this.queue = [];
    this.loading = 0;
    this.frame = 0;
    this.frustum = new THREE.Frustum();
    this.box = new THREE.Box3();
    this.m4 = new THREE.Matrix4();
    this.org = { x: 0, z: 0, size: 0 };
    this.stats = { drawn: 0, loaded: 0, pending: 0 };
    this.workers = [];
    this.jobs = new Map();
    this.jobId = 0;
    const count = Math.min(3, Math.max(1, (navigator.hardwareConcurrency || 4) - 1));
    for (let i = 0; i < count; i++) {
      const w = new Worker(new URL('./tile-worker.js?v=12', import.meta.url));
      w.onmessage = (e) => { const job = this.jobs.get(e.data.id); this.jobs.delete(e.data.id); if (job) e.data.error ? job.reject(new Error(e.data.error)) : job.resolve(e.data); };
      this.workers.push(w);
    }
    const sea = new THREE.DataTexture(new Uint8Array([20, 49, 74, 255]), 1, 1, THREE.RGBAFormat);
    sea.colorSpace = THREE.SRGBColorSpace; sea.needsUpdate = true;
    this.seaTexture = sea;
    this.white = new THREE.DataTexture(new Uint8Array([255]), 1, 1, THREE.RedFormat);
    this.white.needsUpdate = true;
    this.shadowSun = new THREE.Vector3(0, 1, 0);    // the sun the newest shadows were cast for
    this.shadowStamp = 0;
    this.shadowBusy = 0;
    this.clock = performance.now();
    this.shared = {
      uSky: { value: atmosphere.texture },
      uDetail: { value: rockTexture(512, 7) },
      uWaves: { value: noiseTexture(256, [[4, 0.35], [8, 0.3], [16, 0.25], [32, 0.16], [64, 0.1]], 91) },
      uSun: { value: atmosphere.sun }, uSunColor: { value: new THREE.Color() }, uSkyColor: { value: new THREE.Color() },
      uGroundColor: { value: new THREE.Color() }, uExag: { value: this.exag }, uTime: { value: 0 }, uCamY: { value: 0 },
      uHaze: { value: 3.15 }, uLights: { value: 0 }, uMoon: { value: new THREE.Color(0, 0, 0) },
      uPlaneShadow: { value: new THREE.Matrix4() }, uPlaneOutline: { value: null }, uPlaneShade: { value: 0 },
      uOv: { value: new THREE.DataArrayTexture(new Uint8Array(4), 1, 1, 1) }, uOvT: { value: new THREE.DataArrayTexture(new Uint8Array(4), 1, 1, 1) }, uOvShade: { value: 0 },
      uTrA: { value: new THREE.DataArrayTexture(new Uint8Array(4), 1, 1, 1) }, uTrB: { value: new THREE.DataArrayTexture(new Uint8Array(4), 1, 1, 1) }, uTrace: { value: 0 },
      uCourtyard:{value:0}, uPavingSite:{value:0}, uPavingFrame:{value:new THREE.Vector4()},
      uOvC: { value: Array.from({ length: OV_LEVELS }, () => new THREE.Vector4(0, 0, 1, 0)) },
      uTowns: { value: Array.from({ length: TOWNS }, () => new THREE.Vector4(0, 0, 1, 0)) },
    };
    this.material = new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG, uniforms: {}, defines: { TOWNS, OV_LEVELS, STREET_LEVELS: 7, TRACE_LEVELS: 2, PLANE_DEPTH: '40.0', PLANE_NEAR: '-20.0', PLANE_PXM: '6.1' } });
    this.towns = [];
    this.shared.uPlaneOutline.value = this.white;
    this.shared.uOv.value.needsUpdate = true; this.shared.uOvT.value.needsUpdate = true; this.shared.uTrA.value.needsUpdate = true; this.shared.uTrB.value.needsUpdate = true;
  }

  // The aircraft's outline seen from the sun, and the matrix that takes a point (relative to the eye) into it.
  // depth: [near, far, distance of the aircraft] of that view, in metres.
  setPlaneShadow(matrix, texture, strength) {
    this.shared.uPlaneShadow.value.copy(matrix);
    this.shared.uPlaneOutline.value = texture;
    this.shared.uPlaneShade.value = strength;
  }

  async init() {
    const m = await (await fetch(this.base + 'manifest.json')).json();
    this.manifest = m;
    // Height tiles that had faults in the source survey are served, repaired, from their own folder.
    // Tiles put right since the first build are published under new names; the newest correction of a tile wins.
    this.mended = new Map(); this.recoloured = new Set();
    const listed = async (dir) => { try { const r = await fetch(this.base + dir + '/index.json'); if (r.ok) return (await r.json()).tiles; } catch (e) { /* fly on the originals */ } return []; };
    const [h2, h3, c2] = await Promise.all([listed('h2'), listed('h3'), listed('c2')]);
    for (const k of h2) this.mended.set(k, 'h2');
    for (const k of h3) this.mended.set(k, 'h3');
    this.recoloured = new Set(c2);
    for (const z of Object.keys(m.nodes)) {
      const set = new Map();
      for (const [x, y, c] of m.nodes[z]) set.set(x * 65536 + y, c);
      this.nodes.set(+z, set);
    }
    this.roots = m.nodes[ROOT_Z].map(([x, y]) => [x, y]);
    this._farSea();
    // The whole country at its coarsest is always in memory, so there is never a hole to fly into.
    await Promise.all(this.roots.map(([x, y]) => this._load(this._tile(ROOT_Z, x, y))));
  }

  // Open sea carried far past the mapped area, a little below the real surface so it never shows through.
  _farSea() {
    const heights = new Uint16Array(TEX * TEX), shade = new Uint8Array(TEX * TEX * 4);
    for (let i = 0; i < TEX * TEX; i++) { shade[i * 4] = shade[i * 4 + 1] = 128; shade[i * 4 + 2] = shade[i * 4 + 3] = 255; }
    const hTex = new THREE.DataTexture(heights, TEX, TEX, THREE.RedIntegerFormat, THREE.UnsignedShortType);
    hTex.internalFormat = 'R16UI'; hTex.unpackAlignment = 1; hTex.minFilter = hTex.magFilter = THREE.NearestFilter; hTex.needsUpdate = true;
    const sTex = new THREE.DataTexture(shade, TEX, TEX, THREE.RGBAFormat); sTex.minFilter = sTex.magFilter = THREE.LinearFilter; sTex.needsUpdate = true;
    const xs = this.roots.map(r => r[0]), ys = this.roots.map(r => r[1]);
    const x0 = Math.floor(Math.min(...xs) / 4) - 1, x1 = Math.floor(Math.max(...xs) / 4) + 1;
    const y0 = Math.floor(Math.min(...ys) / 4) - 1, y1 = Math.floor(Math.max(...ys) / 4) + 1;
    for (let x = x0; x <= x1; x++) for (let y = y0; y <= y1; y++) {
      const o = tileOrigin(5, x, y, {});
      const mat = this.material.clone();
      mat.uniforms = Object.assign({
        uHeight: { value: hTex }, uShade: { value: sTex }, uColor: { value: this.seaTexture }, uHasColor: { value: 0 },
        uUv: { value: new THREE.Vector4(0, 0, 1, 1) }, uSize: { value: o.size }, uSkirt: { value: 0 },
        uShadow: { value: this.white }, uSUv: { value: new THREE.Vector4(0, 0, 1, 1) }, uShadowAmt: { value: 0 },
        uOriginMod: { value: new THREE.Vector2(((o.x % DETAIL_PERIOD) + DETAIL_PERIOD) % DETAIL_PERIOD, ((o.z % DETAIL_PERIOD) + DETAIL_PERIOD) % DETAIL_PERIOD) },
      }, this.shared);
      const mesh = new THREE.Mesh(this.geometry, mat);
      mesh.frustumCulled = false; mesh.matrixAutoUpdate = false; mesh.renderOrder = -10;
      mesh.position.set(o.x, -12, o.z); mesh.updateMatrix(); mesh.matrixWorld.copy(mesh.matrix);
      this.far.add(mesh);
    }
  }

  has(z, x, y) { const s = this.nodes.get(z); return s ? s.get(x * 65536 + y) : undefined; }

  _tile(z, x, y) {
    const key = z + '/' + x + '/' + y;
    let t = this.tiles.get(key);
    if (!t) {
      t = { z, x, y, key, state: 'new', used: 0, colour: this.has(z, x, y) === 1, min: 0, max: 0, water: 1 };
      this.tiles.set(key, t);
    }
    return t;
  }

  _load(t) {
    if (t.promise) return t.promise;
    t.state = 'loading';
    this.loading++;
    const o = tileOrigin(t.z, t.x, t.y, {});
    const id = ++this.jobId;
    const heights = new Promise((resolve, reject) => {
      this.jobs.set(id, { resolve, reject });
      this.workers[id % this.workers.length].postMessage({ id, url: new URL(`${this.base}${this.mended.get(t.key) || 'h'}/${t.key}.webp`, location.href).href, spacing: o.size / 256 });
    });
    const colour = t.colour
      ? fetch(`${this.base}${this.recoloured.has(t.key) ? 'c2' : 'c'}/${t.key}.webp`).then(r => r.ok ? r.blob() : Promise.reject(new Error('HTTP ' + r.status)))
        .then(b => createImageBitmap(b, { colorSpaceConversion: 'none' })).catch(() => null)
      : Promise.resolve(null);
    t.promise = Promise.all([heights, colour]).then(([h, bmp]) => {
      t.heights = h.heights; t.min = h.min; t.max = h.max; t.water = h.water;
      t.hTex = new THREE.DataTexture(h.heights, TEX, TEX, THREE.RedIntegerFormat, THREE.UnsignedShortType);
      t.hTex.internalFormat = 'R16UI'; t.hTex.unpackAlignment = 1;
      t.hTex.minFilter = t.hTex.magFilter = THREE.NearestFilter; t.hTex.generateMipmaps = false; t.hTex.needsUpdate = true;
      t.sTex = new THREE.DataTexture(h.shade, TEX, TEX, THREE.RGBAFormat);
      t.sTex.minFilter = THREE.LinearMipmapLinearFilter; t.sTex.magFilter = THREE.LinearFilter; t.sTex.generateMipmaps = true; t.sTex.needsUpdate = true;
      if (bmp) {
        t.cTex = new THREE.Texture(bmp);
        t.cTex.colorSpace = THREE.SRGBColorSpace; t.cTex.flipY = false;
        t.cTex.minFilter = THREE.LinearMipmapLinearFilter; t.cTex.magFilter = THREE.LinearFilter; t.cTex.generateMipmaps = true;
        t.cTex.anisotropy = Math.min(8, this.renderer.capabilities.getMaxAnisotropy());
        t.cTex.needsUpdate = true;
      }
      t.state = 'ready';
    }).catch((err) => { t.state = 'failed'; t.error = err; }).finally(() => { this.loading--; });
    return t.promise;
  }

  // Places that light up after dark: [{ x, z, r (metres), w (0..1) }].
  setTowns(list) { this.towns = list.map(t => Object.assign({ d: 0 }, t)); }

  // Cast shadows for a tile, for the sun as it stands now. The work happens in a worker, which is
  // handed the tile's elevations and those of its ancestors so rays can leave the tile.
  _shadow(t) {
    const sun = this.shadowSun.clone(), flat = Math.hypot(sun.x, sun.z) || 1e-6, stamp = this.shadowStamp, levels = [];
    for (let z = t.z, x = t.x, y = t.y; z >= ROOT_Z; z--, x >>= 1, y >>= 1) {
      const a = z === t.z ? t : this.tiles.get(z + '/' + x + '/' + y);
      if (a && a.heights) levels.push({ heights: a.heights, z, x, y, max: a.max, spacing: tileOrigin(z, x, y, {}).size / 256 });
    }
    t.shBusy = true; this.shadowBusy++;
    const id = ++this.jobId;
    new Promise((resolve, reject) => {
      this.jobs.set(id, { resolve, reject });
      this.workers[id % this.workers.length].postMessage({ type: 'shadow', id, levels, ux: sun.x / flat, uz: sun.z / flat, tanE: Math.max(sun.y, 0) / flat / this.exag });
    }).then((r) => {
      if (this.tiles.get(t.key) !== t) return;
      if (!t.shTex) {
        t.shTex = new THREE.DataTexture(r.shadow, TEX, TEX, THREE.RedFormat);
        t.shTex.unpackAlignment = 1; t.shTex.minFilter = t.shTex.magFilter = THREE.LinearFilter; t.shTex.generateMipmaps = false;
        t.shSun = new THREE.Vector3();
      } else t.shTex.image = { data: r.shadow, width: TEX, height: TEX };
      t.shTex.needsUpdate = true;
      t.shStamp = stamp; t.shSun.copy(sun);
    }).catch(() => {}).finally(() => { t.shBusy = false; this.shadowBusy--; });
  }

  // Contact height for tyres and paving. Mirror the bicubic vertex shader,
  // then interpolate on the actual triangle chosen by makeGrid. Cache corner
  // samples while the same terrain data backs this mesh.
  surfaceAt(wx, wz) {
    const [x,z] = worldToTile(wx,wz,16);
    for (let level=16, div=1; level>=ROOT_Z; level--, div*=2) {
      const tx=Math.floor(x/div), tz=Math.floor(z/div);
      const mesh=this.meshes.get(level+'/'+tx+'/'+tz);
      if (!mesh) continue;
      const m=mesh.userData, t=m.data, n=this.grid;
      if (m.sampleSource!==t) {
        m.sampleSource=t;
        m.samples=new Float32Array((n+1)**2).fill(NaN);
      }
      const f=(x/div-tx)*n, g=(z/div-tz)*n;
      const i=Math.floor(f), j=Math.floor(g), a=f-i, b=g-j;
      const corner=(u,v)=>{
        const index=v*(n+1)+u;
        if (!Number.isNaN(m.samples[index])) return m.samples[index];
        const k=256/2**(level-t.z);
        const px=(tx+u/n)*k-t.x*256+1, pz=(tz+v/n)*k-t.y*256+1;
        const col=Math.floor(px), row=Math.floor(pz), hx=px-col, hz=pz-row;
        const weights=q=>[-0.5*q*(1-q)**2,1-2.5*q*q+1.5*q**3,0.5*q+2*q*q-1.5*q**3,0.5*q*q*(q-1)];
        const ax=weights(hx), az=weights(hz);
        let height=0;
        for(let r=0;r<4;r++) for(let c=0;c<4;c++)
          height+=ax[c]*az[r]*t.heights[Math.min(TEX-1,row+r-1)*TEX+Math.min(TEX-1,col+c-1)];
        const mask=t.sTex.image.data, p=4*(row*TEX+col)+2;
        const wet=((1-hz)*((1-hx)*mask[p]+hx*mask[p+4])+hz*((1-hx)*mask[p+4*TEX]+hx*mask[p+4*TEX+4]))/255;
        const size=mesh.material.uniforms.uSize.value;
        return m.samples[index]=grade(mesh.position.x+u*size/n,mesh.position.z+v*size/n,
          Math.max(height,0)*0.5*(1-THREE.MathUtils.smoothstep(wet,0.16,0.5)))*this.exag;
      };
      const sides=corner(i+1,j)*a+corner(i,j+1)*b;
      return a+b<=1 ? sides+corner(i,j)*(1-a-b)
        : corner(i+1,j)*(1-b)+corner(i,j+1)*(1-a)+corner(i+1,j+1)*(a+b-1);
    }
    return this.heightAt(wx,wz);
  }

  // Ground height in world metres (already exaggerated) under a point, from the finest tile in memory.
  heightAt(wx, wz) {
    for (let z = this.manifest.zmax; z >= ROOT_Z; z--) {
      const [fx, fy] = worldToTile(wx, wz, z);
      const x = Math.floor(fx), y = Math.floor(fy);
      const t = this.tiles.get(z + '/' + x + '/' + y);
      if (!t || t.state !== 'ready') continue;
      const u = (fx - x) * 256 + 1, v = (fy - y) * 256 + 1;
      const i = Math.floor(u), j = Math.floor(v), a = u - i, b = v - j, h = t.heights;
      const p = j * TEX + i;
      return grade(wx,wz,((h[p] * (1 - a) + h[p + 1] * a) * (1 - b) + (h[p + TEX] * (1 - a) + h[p + TEX + 1] * a) * b) * 0.5) * this.exag;
    }
    return 0;
  }

  // The finest tile in memory that covers a tile, for things that ride on the terrain.
  dataFor(z, x, y) {
    let tz = Math.min(z, this.manifest.zmax), tx = x >> (z - tz), ty = y >> (z - tz);
    for (; tz >= ROOT_Z; tz--, tx >>= 1, ty >>= 1) {
      const t = this.tiles.get(tz + '/' + tx + '/' + ty);
      if (t && t.state === 'ready') return t;
    }
    return null;
  }

  // The nearest tile up the tree from this one that has cast shadows.
  shadowFor(t) {
    while (t && !t.shTex) t = t.z > ROOT_Z ? this.tiles.get((t.z - 1) + '/' + (t.x >> 1) + '/' + (t.y >> 1)) : null;
    return t || null;
  }

  // True where the finest tile in memory says the point is sea.
  isWater(wx, wz) {
    for (let z = this.manifest.zmax; z >= ROOT_Z; z--) {
      const [fx, fy] = worldToTile(wx, wz, z);
      const x = Math.floor(fx), y = Math.floor(fy);
      const t = this.tiles.get(z + '/' + x + '/' + y);
      if (!t || t.state !== 'ready') continue;
      const i = Math.round((fx - x) * 256) + 1, j = Math.round((fy - y) * 256) + 1;
      return t.sTex.image.data[(j * TEX + i) * 4 + 2] > 127;
    }
    return true;
  }

  update(camera, time) {
    this.frame++;
    const a = this.atmosphere, s = this.shared;
    // Sunlight and skylight in the units of the satellite albedo (which is stored 1.7x reflectance).
    s.uSunColor.value.copy(a.sunColor).multiplyScalar(1.2);
    s.uSkyColor.value.copy(a.skyColor).multiplyScalar(1 / (Math.PI * 1.7));
    // Shade lit only by the sky is blue, but ground-bounce and haze keep it far from pure sky blue.
    // With the sun low the open shade turns cool, which is what sets the warm lit faces off.
    {
      const c = s.uSkyColor.value, l = c.r * 0.2126 + c.g * 0.7152 + c.b * 0.0722;
      c.setRGB(l + (c.r - l) * 0.45, l + (c.g - l) * 0.45, l + (c.b - l) * 0.45);
      const cool = 0.62 * (1 - THREE.MathUtils.smoothstep(a.sun.y, 0.02, 0.32)) * THREE.MathUtils.smoothstep(a.sun.y, -0.12, 0.0);
      c.r += (l * 0.74 - c.r) * cool; c.g += (l * 0.93 - c.g) * cool; c.b += (l * 1.5 - c.b) * cool;
    }
    s.uMoon.value.setRGB(0.015, 0.021, 0.036).multiplyScalar(a.night);
    s.uLights.value = 1 - THREE.MathUtils.smoothstep(a.sun.y, -0.1, 0.03);
    if (s.uLights.value > 0.01) {
      // The nearest lit places, as offsets from the eye.
      const cx = camera.position.x, cz = camera.position.z, list = s.uTowns.value;
      for (const t of this.towns) t.d = Math.hypot(t.x - cx, t.z - cz) - t.r * 3;
      this.towns.sort((p, q) => p.d - q.d);
      for (let i = 0; i < TOWNS; i++) { const t = this.towns[i]; if (t) list[i].set(t.x - cx, t.z - cz, t.r, t.w); else list[i].set(0, 0, 1, 0); }
    }
    s.uGroundColor.value.copy(a.groundColor);
    const eye=camera.position;
    s.uCourtyard.value=Math.hypot(eye.x-247437,eye.z+233697)<1050 ||
      Math.hypot(eye.x-255620,eye.z+237133)<850 ||
      Math.hypot(eye.x-268784,eye.z+237235)<1100 ? 1 : 0;
    s.uPavingSite.value=0;
    for(const [i,f] of pavingFrames.entries()){
      const dx=camera.position.x-f.x, dz=camera.position.z-f.z;
      if(dx*dx+dz*dz>(i===2?1800*1800:400*400)) continue;
      s.uPavingFrame.value.set(dx,dz,f.u,f.v);
      s.uPavingSite.value=i+1;
      break;
    }
    s.uTime.value = time; s.uCamY.value = camera.position.y;
    this.m4.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
    this.frustum.setFromProjectionMatrix(this.m4);
    this.cam = camera.position;
    this.draw = [];
    this.queue.length = 0;
    for (const [x, y] of this.roots) this._select(ROOT_Z, x, y, null, ROOT_Z);
    this._stream();
    const now = performance.now(), dt = Math.min(0.1, (now - this.clock) / 1000);
    this.clock = now;
    const sun = a.sun;
    this.sunUp = sun.y > -0.03;
    if (this.sunUp) {
      if (sun.dot(this.shadowSun) < 0.99998) { this.shadowSun.copy(sun); this.shadowStamp++; }
      let room = this.workers.length * 2 - this.shadowBusy;
      if (room > 0) {
        const want = [];
        for (const d of this.draw) { const t = d.data; if (t.shStamp !== this.shadowStamp && !t.shBusy && !t.shWant) { t.shWant = true; want.push(d); } }
        want.sort((p, q) => p.dist - q.dist);
        for (const d of want) { d.data.shWant = false; if (room-- > 0) this._shadow(d.data); }
      }
    }
    this._assign(dt);
    this.stats.drawn = this.draw.length; this.stats.pending = this.loading + this.queue.length + this.shadowBusy;
    if (this.frame % 90 === 0) this._evict();
  }

  _select(z, x, y, data, dataZ) {
    const o = tileOrigin(z, x, y, this.org), size = o.size, ox = o.x, oz = o.z;
    const flag = this.has(z, x, y);
    let want = null;
    if (flag !== undefined) {
      dataZ = z;
      const t = this._tile(z, x, y);
      if (t.state === 'ready') data = t;
      else if (t.state === 'new') want = t;
    }
    if (!data) return;
    data.used = this.frame;
    const lo = data.min * this.exag - 30, hi = data.max * this.exag + 30;
    const c = this.cam;
    const dx = Math.max(ox - c.x, 0, c.x - ox - size), dz = Math.max(oz - c.z, 0, c.z - oz - size);
    const dy = Math.max(lo - c.y, 0, c.y - hi);
    const dist = Math.hypot(dx, dy, dz);
    this.box.min.set(ox, lo, oz); this.box.max.set(ox + size, hi, oz + size);
    const visible = this.frustum.intersectsBox(this.box);
    if (want && want.state === 'new' && (visible || dist < size * 0.6)) this.queue.push({ t: want, p: dist + (visible ? 0 : size * 3) });
    const flatSea = data.water > 0.9995 && data.z === dataZ && z >= 9;
    if (dist < size * this.split && z < Math.min(dataZ + 4, 16) && !flatSea) {
      const z1 = z + 1, x1 = x * 2, y1 = y * 2;
      this._select(z1, x1, y1, data, dataZ); this._select(z1, x1 + 1, y1, data, dataZ);
      this._select(z1, x1, y1 + 1, data, dataZ); this._select(z1, x1 + 1, y1 + 1, data, dataZ);
      return;
    }
    if (visible) this.draw.push({ z, x, y, ox, oz, size, data, dist });
  }

  _stream() {
    if (!this.queue.length) return;
    this.queue.sort((a, b) => a.p - b.p);
    let room = 8 - this.loading;
    for (const q of this.queue) { if (room-- <= 0) break; if (q.t.state === 'new') this._load(q.t); }
  }

  _assign(dt) {
    const seen = new Set(), sun = this.atmosphere.sun;
    for (const d of this.draw) {
      const key = d.z + '/' + d.x + '/' + d.y;
      seen.add(key);
      let mesh = this.meshes.get(key);
      if (!mesh) {
        mesh = this.pool.pop();
        if (!mesh) {
          const mat = this.material.clone();
          mat.uniforms = Object.assign({
            uHeight: { value: null }, uShade: { value: null }, uColor: { value: null }, uHasColor: { value: 1 },
            uUv: { value: new THREE.Vector4() }, uSize: { value: 1 }, uSkirt: { value: 1 }, uOriginMod: { value: new THREE.Vector2() },
            uShadow: { value: this.white }, uSUv: { value: new THREE.Vector4(0, 0, 1, 1) }, uShadowAmt: { value: 0 },
          }, this.shared);
          mesh = new THREE.Mesh(this.geometry, mat);
          mesh.frustumCulled = false; mesh.matrixAutoUpdate = false;
        }
        mesh.position.set(d.ox, 0, d.oz); mesh.updateMatrix(); mesh.matrixWorld.copy(mesh.matrix); mesh.matrixWorldNeedsUpdate = false;
        const u = mesh.material.uniforms;
        u.uSize.value = d.size; u.uSkirt.value = d.size * 0.02 + 15;
        u.uOriginMod.value.set(((d.ox % DETAIL_PERIOD) + DETAIL_PERIOD) % DETAIL_PERIOD, ((d.oz % DETAIL_PERIOD) + DETAIL_PERIOD) % DETAIL_PERIOD);
        mesh.userData.sampleSource = null; mesh.userData.data = null; mesh.userData.shade = undefined; mesh.userData.fresh = true;
        this.meshes.set(key, mesh); this.group.add(mesh);
      }
      if (mesh.userData.data !== d.data) {
        mesh.userData.data = d.data;
        const t = d.data, u = mesh.material.uniforms, k = 2 ** (d.z - t.z);
        u.uHeight.value = t.hTex; u.uShade.value = t.sTex; u.uColor.value = t.cTex || this.seaTexture; u.uHasColor.value = t.cTex ? 1 : 0;
        u.uUv.value.set((d.x - t.x * k) / k, (d.y - t.y * k) / k, 1 / k, 1 / k);
      }
      // Shadows come from the nearest tile up the tree that has them, so new ground is never bare.
      let st = d.data;
      while (st && !st.shTex) st = st.z > ROOT_Z ? this.tiles.get((st.z - 1) + '/' + (st.x >> 1) + '/' + (st.y >> 1)) : null;
      const u = mesh.material.uniforms;
      if (mesh.userData.shade !== st) {
        mesh.userData.shade = st;
        if (st) { const k = 2 ** (d.z - st.z); u.uShadow.value = st.shTex; u.uSUv.value.set((d.x - st.x * k) / k, (d.y - st.y * k) / k, 1 / k, 1 / k); }
        else u.uShadow.value = this.white;
      }
      // Shadows cast for a sun that has since moved a long way fade out until they are redone.
      const amt = st && this.sunUp && st.shSun.dot(sun) > 0.9986 ? 1 : 0;
      if (mesh.userData.fresh) { mesh.userData.fresh = false; u.uShadowAmt.value = amt; }
      else u.uShadowAmt.value += Math.max(-dt * 5, Math.min(dt * 5, amt - u.uShadowAmt.value));
    }
    for (const [key, mesh] of this.meshes) if (!seen.has(key)) { this.meshes.delete(key); this.group.remove(mesh); this.pool.push(mesh); }
  }

  _evict() {
    let count = 0;
    for (const t of this.tiles.values()) if (t.state === 'ready') count++;
    this.stats.loaded = count;
    if (count <= this.maxTiles) return;
    const old = [...this.tiles.values()].filter(t => t.state === 'ready' && t.z > ROOT_Z && this.frame - t.used > 120).sort((a, b) => a.used - b.used);
    for (const t of old.slice(0, count - this.maxTiles)) {
      t.hTex.dispose(); t.sTex.dispose(); if (t.shTex) t.shTex.dispose(); if (t.cTex) { t.cTex.dispose(); if (t.cTex.image && t.cTex.image.close) t.cTex.image.close(); }
      this.tiles.delete(t.key);
    }
  }
}
