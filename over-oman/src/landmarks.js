import {addFuelStations,buildStation} from './fuel-stations.js';
import {addCorniche} from './corniche.js';
import {addWaterfront} from './waterfront.js?v=24';
import {addAyjah} from './ayjah.js?v=24';
import { refineForts } from './forts.js?v=24';
import { grade } from './site-grades.js?v=41';
// The places people know: mosques, forts, airports, palaces.
//
// Each one is built on its real ground plan (scripts/over-oman/build_landmarks.py) out of a few kinds
// of solid: a plan pushed up into walls and a roof, a shape turned on a lathe, an airliner, a curved roof. The shader
// knows the materials - pointed arches, battlements, mud plaster, gilded domes, curtain glass - and
// cuts real openings through arcades and between merlons. The nearest landmark gets a shadow map of
// its own, so a minaret lays its shadow across the courtyard; all of them lay shadows on the ground.

import { addMuscatSites, attachSigns } from './muscat-sites.js?v=41';
import * as THREE from '/evermile/vendor/three.module.js';
import { worldToTile } from './geo.js?v=12';
import { SKY_GLSL } from './atmosphere.js?v=12';

const TEX = 259;
const BLOCK = 0, MOSQUE = 1, FORT = 2, GLASS = 3, ARCADE = 4, PALACE = 5, STONE = 6, PAVING = 7, METAL = 8, SHED = 9;
const GOLD = 10, WHITE = 11, TILE = 12, MINARET = 13, TOWER = 14, COLUMN = 15, PLANE = 16, DARK = 17, LEAD = 18, SHAFT = 19;

// Where a wall is open to the air. Shared by the picture, the shadow map and the shadows on the ground.
const CUT_GLSL = /* glsl */`
float arch(vec2 p, float hw, float spring) {
  float ax = abs(p.x);
  if (p.y < spring) return hw - ax;
  float R = hw * 1.5;
  return R - length(vec2(ax + R - hw, p.y - spring));
}
bool cut(float s, vec4 uv, float ny) {
  if (abs(ny) > 0.5) return false;
  if (s==42.0 || s==43.0) {
    float q=abs(fract(uv.x/1.22)-0.5);
    return uv.y>uv.z-0.78 && (q>0.33 || uv.y>uv.z-1.85*q*q);
  }
  if (abs(s - 2.0) < 0.5 || abs(s - 14.0) < 0.5) return uv.y > uv.z - 1.0 && fract(uv.x / 2.3) > 0.56;
  if (abs(s - 4.0) < 0.5) {
    float w = clamp(uv.z * 0.5, 3.4, 5.0), bx = (fract(uv.x / w) - 0.5) * w;
    return uv.y > 0.02 && arch(vec2(bx, uv.y), w * 0.34, uv.z * 0.48) > 0.0;
  }
  return false;
}`;

const VERT = /* glsl */`
uniform mat4 uSM;
attribute vec4 aUv;
attribute vec2 aSt;
varying vec3 vRel, vN;
varying vec4 vUv, vSh;
varying vec2 vSt;
void main() {
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  vRel = transpose(mat3(viewMatrix)) * mv.xyz;
  vN = normal; vUv = aUv; vSt = aSt;
  vSh = uSM * vec4(position, 1.0);
  gl_Position = projectionMatrix * mv;
}`;

const FRAG = /* glsl */`

precision highp float;
${SKY_GLSL}
${CUT_GLSL}
uniform sampler2D uSky, uShMap;
uniform vec3 uSun, uSunColor, uSkyColor, uGroundColor, uMoon;
uniform float uShowroom;
uniform float uCamY, uHaze, uLights, uLit, uShOn, uShBias, uShTexel;
varying vec3 vRel, vN;
varying vec4 vUv, vSh;
varying vec2 vSt;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float vnoise(vec2 p) {
  vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}
float airPath(float h0, float h1, float dist, float H) {
  float dh = (h1 - h0) / H;
  float a = exp(-max(h0, 0.0) / H);
  return dist * (abs(dh) < 0.01 ? a : a * (1.0 - exp(-dh)) / dh);
}
float shadowed(float slope) {
  if (uShOn < 0.5) return 1.0;
  vec3 p = vSh.xyz * 0.5 + 0.5;
  if (p.x < 0.002 || p.x > 0.998 || p.y < 0.002 || p.y > 0.998 || p.z > 1.0) return 1.0;
  float z = p.z - uShBias * (1.0 + 3.0 * slope), lit = 0.0;
  // Nine neighbours weighted by how near each is, so the edge of a shadow is a soft line and not a staircase.
  vec2 q = p.xy / uShTexel - 0.5, f = fract(q), c = (floor(q) + 0.5) * uShTexel;
  vec3 wx = vec3(1.0 - f.x, 1.0, f.x), wy = vec3(1.0 - f.y, 1.0, f.y);
  for (int j = 0; j < 3; j++) for (int i = 0; i < 3; i++)
    lit += step(z, texture2D(uShMap, c + vec2(float(i - 1), float(j - 1)) * uShTexel).r) * wx[i] * wy[j];
  return lit * 0.25;
}

void main() {
  float s = floor(vSt.x + 0.5), t = vSt.y;
  bool ameen=t>=1000.0;
  if (ameen) t-=1000.0;
  if (cut(s, vUv, vN.y)) discard;
  bool heritage=s==42.0 || s==43.0;
  if(heritage)s=2.0;
  float dist = length(vRel);
  vec3 dir = vRel / dist, n = normalize(vN);
  if (dot(n, dir) > 0.0) n = -n;
  float u = vUv.x, v = vUv.y, H = vUv.z;
  float roof = (s < 9.5 || s==45.0) && abs(vN.y) > 0.5 ? 1.0 : 0.0;
  float px = max(fwidth(u), fwidth(v)) + 1e-4;
  float far = smoothstep(0.25, 1.1, px);
  float near = 1.0 - far;
  vec3 albedo = vec3(0.8), glow = vec3(0.0);
  float glass = 0.0, gloss = 0.0, shine = 40.0, flood = 0.0;
  float foot = mix(0.78, 1.0, clamp(v / 3.5, 0.0, 1.0));

  if(s==66.){
    // Horizontal timber cladding, boards about 140 mm.
    float board=floor(v/.14), run=floor(u/2.6+hash(vec2(board,3.))*2.);
    albedo=vec3(.2,.104,.058)*(.8+.34*hash(vec2(board,run))+.1*vnoise(vec2(u*.7,v*9.)));
    albedo*=1.-.5*step(fract(v/.14),.09)*(1.-smoothstep(.02,.09,px));
    gloss=.12;
  }else if(s==67.){
    // Dark tinted shopfront glass.
    albedo=vec3(.02,.027,.033); glass=.32; gloss=.6; shine=80.;
  }else if(s==63. || s==64. || s==65.){
    // Sandstone stretcher bond, patterned frieze and diamond screen.
    vec2 cell=vec2(u/.43,v/.195);
    cell.x+=.5*mod(floor(cell.y),2.);
    vec2 seam=abs(fract(cell)-.5);
    float joint=smoothstep(.423,.48,max(seam.x,seam.y));
    albedo=mix(vec3(.56,.325,.211),vec3(.698,.483,.325),hash(floor(cell)));
    if(H>5.)albedo=mix(albedo,vec3(.834,.718,.587),.62);
    albedo*=1.-.39*joint*(1.-smoothstep(.035,.18,px));
    if(s==64.){
      vec2 p=abs(vec2(fract(u/.47)-.5,v/.72-.5));
      float line=abs(p.x+p.y-.34);
      albedo=mix(vec3(.35,.142,.076),vec3(.82,.62,.42),1.-smoothstep(.026,.065,line));
      if(p.y>.345)albedo=vec3(.45,.226,.117);
    }
    if(s==65.){
      vec2 p=abs(fract(vec2(u,v)*3.)-.5);
      albedo=mix(vec3(.64,.436,.307),vec3(.105,.05,.035),1.-smoothstep(.27,.36,p.x+p.y));
    }
  }else if(s==62.){
    float seam=smoothstep(.435,.495,abs(fract(u/.76)-.5));
    albedo=vec3(.65,.67,.68)*(1.-.22*near*seam);
    gloss=.18;
  }else if(s>=55. && s<=61.){
    if(s==55.)albedo=vec3(.008,.208,.566);
    if(s==56.)albedo=vec3(.95,.619,.012);
    if(s==57.)albedo=vec3(.692,.016,.021);
    if(s==58.)albedo=vec3(.018,.45,.243);
    if(s==59.)albedo=vec3(.017,.022,.026);
    if(s==60.)albedo=vec3(.043,.198,.169);
    if(s==61.)albedo=vec3(.87,.866,.83);
    gloss=s==59. ? .06 : .3;
    glow=s==60.?vec3(.12,.48,.38):albedo*(s==61. ? .047 : .14);
  }else if(s==53. || s==54.){
    if(s==53.){
      float row=mod(v,3.32);
      albedo=row<.93?vec3(.38,.125,.067):row<1.81?vec3(.72,.435,.20):row<2.62?vec3(.78,.642,.46):vec3(.43,.35,.30);
      albedo*=1.-.17*near*step(.984,fract(u/1.74));
      flood=.17;
    }else{
      vec2 frame=abs(fract(vec2(u/1.48,v/2.14))-.5);
      albedo=mix(vec3(.097,.177,.253),vec3(.034,.046,.058),smoothstep(.45,.49,max(frame.x,frame.y)));
      glass=.78; gloss=.68; glow=vec3(.026,.021,.019);
    }
    if(abs(vN.y)>.7)albedo=s==53.?vec3(.55,.53,.49):vec3(.046,.12,.218);
  }else if(s==52.){
    albedo=vec3(.159,.152,.147)*(.95+.10*vnoise(vec2(u,v)*.37)+.13*near*(hash(floor(vec2(u,v)*58.))-.5));
    flood=.17;
  }else if(s==51.){
    float rib=abs(fract(u/.29)-.5);
    albedo=vec3(.51,.212,.132)*(.95-.47*smoothstep(.29,.49,rib)*(1.-smoothstep(.055,.26,px)));
    glow=vec3(.27,.103,.047)*(.22+.78*pow(abs(2.*v/H-1.),4.));
    gloss=.33;
  }else if(s==49. || s==50.){
    vec2 uv=vec2(u,v);
    albedo=vec3(.255,.099,.082)*(.86+.25*vnoise(uv*2.)+.1*hash(floor(uv*16.)));
    if(s==50.){
      vec2 f=abs(fract(uv/.29)-.5);
      float opening=1.-smoothstep(.25,.34,f.x+f.y);
      albedo*=.83-.56*(opening-.19)*(1.-smoothstep(.035,.15,px));
    }
    flood=.31;
  }else if(s==46.0 || s==47.0){
    float grain=hash(floor(vec2(u,v)*72.));
    albedo=(s==46.?vec3(.58,.355,.235):vec3(.63,.323,.233))*(.96+.07*vnoise(vec2(u,v)*2.)+.19*(grain-.5)*near);
    if(s==46. && abs(vN.y)<.5 && H<1.1){
      vec2 f=abs(vec2(fract(u/.86)-.5,(v-.45)/.81));
      float line=min(abs(max(f.x,f.y)-.4),abs(length(f)-.21));
      albedo*=1.-.3*(1.-smoothstep(.014,.03+px,line))*near;
    }
    flood=.45;
  }else if(s==48.){
    vec2 grid=abs(fract(vec2(u*3.82,v*6.))-.5);
    albedo=mix(vec3(.10,.245,.27),vec3(.026,.047,.052),smoothstep(.42,.48,max(grid.x,grid.y)));
    gloss=.72;glass=.66;glow=vec3(.32,.22,.09);
  }else if(s==40.0){
    vec2 tile=vec2(u/1.35+.5*mod(floor(v/.61),2.),v/.61);
    float joint=max(abs(fract(tile.x)-.5),abs(fract(tile.y)-.5));
    albedo=vec3(.66,.45,.24)*(.84+.21*hash(floor(tile))+.08*vnoise(tile))*(1.-.18*near*step(.48,joint))*foot;
  } else if(s==41.0){
    albedo=vec3(.91,.89,.84);gloss=.21;
  } else if(s==39.0){
    float grain=vnoise(vec2(u,v)*1.7)*0.24+vnoise(vec2(u,v)*.32)*.34;
    albedo=mix(vec3(.21,.15,.10),vec3(.72,.57,.37),grain+t*.32);
  } else if(s==38.0){
    albedo=mix(vec3(.87,.84,.77),vec3(.56,.43,.32),t*.8)*foot;
    if(abs(vN.y)>.5)albedo*=.79;
    else albedo*=.95+.07*vnoise(vec2(u*.8,v*.25));
  } else if (s == 36.0) {
    albedo=vec3(0.77,0.69,0.59)*(0.93+0.08*vnoise(vec2(u,v)*1.7));
  } else if(s == 37.0){
    albedo=vec3(0.023,0.045,0.07);
    glass=1.0; gloss=0.7;
    glow=vec3(0.68,0.65,0.57);
  } else if (s == 44.0) {
    float plank=floor(u*5.0);
    albedo=vec3(0.105,0.043,0.016)*(0.72+0.4*hash(vec2(plank,0.0)));
    albedo*=1.0-0.5*step(fract(u*5.0),0.045)*near;
  } else if (s == 45.0) {
    vec2 flag=vec2(u*1.4+0.5*mod(floor(v*2.0),2.0),v*2.0);
    vec2 joint=abs(fract(flag)-0.5);
    albedo=vec3(0.51,0.38,0.24)*(0.89+0.15*hash(floor(flag)));
    albedo*=1.0-0.18*step(0.48,max(joint.x,joint.y))*near;
  } else if (s > 24.5) {
    albedo = s<25.5 ? vec3(0.48,0.43,0.36) : s<26.5 ? vec3(0.98,0.91,0.65)
      : s<27.5 ? vec3(0.066,0.235,0.041) : s<28.5 ? vec3(0.079,0.054,0.036)
      : s<29.5 ? vec3(0.27,0.28,0.30) : vec3(0.01,0.08,0.32);
    if(s<26.5) glow=vec3(1.0,0.55,0.19)*(s>25.5 ? 2.3 : 0.21);
    if(abs(s-28.0)<0.5) glow=vec3(0.23,0.11,0.043);
    if(s>30.5) albedo=s<31.5?vec3(0.06,0.34,0.34):s<32.5?vec3(0.36,0.58,0.59):vec3(0.95,0.61,0.03);
    if(abs(s-34.0)<0.5) albedo=vec3(0.004,0.265,0.455);
    if(abs(s-35.0)<0.5){
      vec2 g=fract(vec2(u,v)/0.69);
      vec2 cell=floor(g*6.0);
      if(px<0.15 && mod(cell.x,3.0)>0.5 && mod(cell.y+floor(cell.x/3.0),3.0)>0.5)discard;
      albedo=mix(vec3(0.84,0.78,0.69),vec3(0.41,0.39,0.37),smoothstep(0.05,0.16,px));
    }
    if(s>28.5){ gloss=0.65;shine=90.0; }
  } else if (s > 19.5) {
    albedo = s < 20.5 ? vec3(0.69,0.64,0.55) : s < 21.5 ? vec3(0.22,0.033,0.047)
      : s < 22.5 ? vec3(0.112,0.112,0.127) : s < 23.5 ? vec3(0.49,0.36,0.18) : vec3(0.83,0.76,0.64);
    vec2 joint=abs(fract(vec2(u/1.65,v/0.88))-0.5);
    albedo*=1.0-0.18*near*(1.0-smoothstep(0.006,0.022+px*0.1,min(joint.x,joint.y)));
    gloss=abs(s-21.0)<0.5 ? 0.57 : 0.16;
    if (abs(s-21.0)<0.5) {
      albedo*=vec3(0.79,0.77,0.84);
      glow=vec3(0.035,0.003,0.002);
    }
  } else if (s < 0.5 || abs(s - 9.0) < 0.5) {
    // Ordinary buildings: the same whites, creams and sands as the rest of the town, on their true outlines.
    float tone = fract(t * 5.7), tint = fract(t * 11.3), shed = step(8.5, s);
    vec3 wall = mix(vec3(0.84, 0.82, 0.77), vec3(0.78, 0.68, 0.53), smoothstep(0.35, 0.95, t));
    wall = mix(wall, vec3(0.70, 0.60, 0.52), step(0.84, tone) * 0.8);
    wall = mix(wall, vec3(0.74, 0.76, 0.76), step(0.9, tint) * 0.7);
    vec3 top = mix(vec3(0.78, 0.77, 0.74), vec3(0.78, 0.72, 0.62), tint) * (0.8 + 0.26 * tone);
    if (shed > 0.5) { wall = vec3(0.6, 0.61, 0.62) * (0.8 + 0.3 * tone); top = mix(vec3(0.62, 0.64, 0.66), vec3(0.5, 0.56, 0.6), step(0.6, tint)) * (0.8 + 0.3 * tone); }
    if (roof > 0.5) {
      albedo = top;
      vec2 g = vec2(u, v) / 5.2 + t * 17.0, c = floor(g), f = fract(g) - 0.5;
      float box = step(0.76, hash(c + t)) * (1.0 - smoothstep(0.2 - px / 5.2, 0.2 + px / 5.2, max(abs(f.x), abs(f.y))));
      albedo = mix(albedo, mix(vec3(0.3), vec3(0.8), step(0.5, hash(c.yx))), box * near * (1.0 - shed));
      albedo *= 1.0 - 0.12 * step(0.5, fract(v / 2.4)) * near * shed;
    } else {
      vec2 g = vec2(u / 3.4 + t * 3.0, (v - 0.35) / 3.3), cell = floor(g), f = fract(g), p2 = fwidth(g) + 1e-4;
      float win = smoothstep(0.24 - p2.x, 0.24 + p2.x, f.x) * (1.0 - smoothstep(0.76 - p2.x, 0.76 + p2.x, f.x))
                * smoothstep(0.28 - p2.y, 0.28 + p2.y, f.y) * (1.0 - smoothstep(0.76 - p2.y, 0.76 + p2.y, f.y));
      float shown = step(0.35, v) * step(v, H - 0.9) * (1.0 - shed);
      float blur = smoothstep(0.3, 1.1, max(p2.x, p2.y));
      glass = mix(win, 0.25, blur) * shown;
      albedo = mix(wall, vec3(0.07, 0.1, 0.14), glass * 0.92) * foot;
      float on = step(hash(cell + t * 91.0), 0.24) * (0.4 + 0.6 * hash(cell.yx + 3.1));
      glow = vec3(1.0, 0.72, 0.4) * mix(win * on, 0.03, blur) * shown * 0.34;
      glass *= 0.4 * (1.0 - blur);
    }
  } else if (s < 1.5 || abs(s - 4.0) < 0.5 || abs(s - 5.0) < 0.5 || abs(s - 6.0) < 0.5) {
    // Dressed stone and white plaster with pointed arches: mosques, their arcades, palaces, the opera house.
    // A tint of 2 and over is the pink sandstone of the Grand Mosque, cut in courses under a carved frieze.
    float pink = s < 4.5 ? step(1.5, t) : 0.0, tt = t - 2.0 * pink;
    vec3 base = s > 5.5 ? vec3(0.86, 0.79, 0.65) : s > 4.5 ? vec3(0.93, 0.92, 0.89) : mix(vec3(0.91, 0.89, 0.83), vec3(0.84, 0.78, 0.66), tt);
    base = mix(base, vec3(0.83, 0.67, 0.57), pink);
    float mott = 0.94 + 0.1 * vnoise(vec2(u, v) * 0.3 + t * 31.0);
    if (roof > 0.5) {
      albedo = mix(base, vec3(0.84, 0.79, 0.72), pink) * (s > 4.5 && s < 5.5 && t > 0.8 ? 1.0 : 0.88);
      albedo *= 0.96 + 0.04 * step(0.5, fract((floor(u / 7.0) + floor(v / 7.0)) * 0.5)) * near;
      flood = 0.05;
    } else {
      float tall = step(5.5, s);
      float w = mix(clamp(H * 0.42, 3.2, 6.0), clamp(H * 0.44, 5.5, 9.0), tall);
      float bx = (fract(u / w) - 0.5) * w, e = max(px, 0.03);
      float a = arch(vec2(bx, v - 0.3), w * mix(0.3, 0.35, tall), H * mix(0.44, 0.5, tall));
      float inside = smoothstep(-e, e, a) * step(0.3, v) * (abs(s - 4.0) < 0.5 ? 0.0 : 1.0);
      float pane = inside * smoothstep(-e, e, a - 0.4);
      albedo = base * mott;
      albedo = mix(albedo, base * mix(0.68, 0.5, tall), inside * (1.0 - 0.6 * far));
      albedo = mix(albedo, vec3(0.1, 0.12, 0.15), pane * 0.8 * (1.0 - 0.7 * far));
      glass = pane * 0.5 * near;
      albedo *= 1.0 - 0.13 * smoothstep(H - 1.15, H - 1.0, v) * (1.0 - smoothstep(H - 0.75, H - 0.6, v)) * near;
      float frieze = smoothstep(H - 2.75, H - 2.6, v) * (1.0 - smoothstep(H - 1.45, H - 1.3, v));
      albedo *= 1.0 - pink * (frieze * (0.08 + 0.12 * step(0.5, fract(u / 0.8 + step(H - 2.0, v) * 0.5)) * near) + 0.05 * step(0.92, fract(v / 0.8)) * near);
      albedo *= foot;
      glow = vec3(1.0, 0.78, 0.5) * pane * 0.16;
      flood = mix(1.0, 0.4, clamp(v / max(H, 1.0), 0.0, 1.0));
    }
  } else if (s < 2.5 || abs(s - 14.0) < 0.5) {
    // Sarooj, the mud and lime plaster of the forts: mottled, darker at the foot, streaked under the battlements.
    vec3 base = mix(mix(vec3(0.71, 0.57, 0.40), vec3(0.80, 0.70, 0.54), clamp(t / 0.8, 0.0, 1.0)), vec3(0.9, 0.87, 0.8), smoothstep(0.84, 0.9, t));
    if(heritage)base=mix(vec3(0.49,0.24,0.13),vec3(0.72,0.56,0.36),t);
    float nz = vnoise(vec2(u, v) * 0.22 + t * 17.0), nz2 = vnoise(vec2(u * 1.3, v * 0.25) + 5.0);
    albedo = base * (0.84 + 0.26 * nz) * (0.94 + 0.1 * nz2);
    if (roof > 0.5) albedo = base * 0.82;
    else {
      vec2 g = vec2(u / 4.6 + t * 9.0, v / 3.4), c = floor(g), f = fract(g);
      float slit = step(hash(c), 0.3) * step(abs(f.x - 0.5), 0.07) * step(abs(f.y - 0.55), 0.17) * step(3.0, v) * step(v, H - 2.2);
      if(heritage){
        float below=H-v, bay=abs(fract(u/3.66)-0.5)*3.66;
        float arched=length(vec2(bay,max(0.0,2.25-below)));
        slit=max(step(arched,0.38)*step(below,3.08),step(abs(fract(u/1.22)-0.5),0.04)*step(1.3,below)*step(below,1.77));
        albedo*=1.0-0.26*step(abs(below-3.4),0.07)*near;
        albedo*=mix(0.85,1.04,smoothstep(0.0,2.0,v));
      }
      albedo = mix(albedo, vec3(0.08, 0.06, 0.05), slit * near);
      albedo *= mix(0.72, 1.0, clamp(v / 4.0, 0.0, 1.0));
      albedo *= 1.0 - 0.14 * smoothstep(0.55, 1.0, vnoise(vec2(u * 0.8, 3.0))) * smoothstep(H - 6.0, H, v);
      flood = mix(1.0, 0.45, clamp(v / max(H, 1.0), 0.0, 1.0));
    }
  } else if (s < 3.5) {
    // A terminal's curtain wall.
    if (roof > 0.5) { albedo = vec3(0.72, 0.73, 0.75); gloss = 0.15; }
    else {
      vec2 g = vec2(u / 3.0, v / 4.2), f = fract(g), p2 = fwidth(g) + 1e-4;
      float mull = max(1.0 - smoothstep(0.05, 0.05 + p2.x, f.x), 1.0 - smoothstep(0.08, 0.08 + p2.y, f.y)) * near + 0.14 * far;
      albedo = mix(mix(vec3(0.06, 0.12, 0.16), vec3(0.1, 0.17, 0.2), t), vec3(0.74), mull);
      glass = 1.0 - mull; gloss = 0.5 * glass; shine = 90.0;
      glow = vec3(1.0, 0.86, 0.66) * glass * (0.2 + 0.5 * hash(floor(g) + 7.0)) * 0.16 * step(0.0, v);
    }
  } else if (s < 7.5) {
    // A marble platform.
    albedo = vec3(0.8, 0.78, 0.73);
    if (roof > 0.5) albedo *= 0.93 + 0.07 * step(0.5, fract((floor(u / 6.0) + floor(v / 6.0)) * 0.5)) * near;
    else if (t > 1.5) albedo = vec3(0.83, 0.67, 0.57) * (1.0 - 0.06 * step(0.9, fract(v / 0.8)) * near);      // a sandstone retaining wall
    flood = 0.12;
  } else if (s < 8.5) {
    // Painted metal: terminal roofs, jet bridges, parking shades.
    albedo = vec3(0.74, 0.75, 0.76) * (0.8 + 0.26 * t);
    if (roof > 0.5) {
      albedo *= 1.0 - 0.07 * step(0.5, fract(u / 1.8)) * near;
      float strip = step(0.62, t) * step(0.82, fract(v / 21.0)) * step(0.12, fract(u / 30.0));
      albedo = mix(albedo, vec3(0.13, 0.19, 0.23), strip * 0.75);
      glass = strip * 0.6;
    }
    gloss = 0.2;
  } else if (s < 10.5) {
    // A gilded dome under a marble lattice.
    vec2 q = vec2(u + v, u - v) / 2.4, f = abs(fract(q) - 0.5);
    // Tint over 0.8: the Grand Mosque's dome, where the stone lattice hides most of the gold.
    float lat = step(0.8, t);
    float rib = 1.0 - smoothstep(mix(0.05, 0.14, lat), mix(0.11, 0.2, lat) + px * 0.2, min(f.x, f.y));
    albedo = mix(mix(vec3(0.93, 0.66, 0.2), vec3(0.86, 0.56, 0.16), lat), vec3(0.9, 0.86, 0.76), rib * mix(0.7, 0.96, lat) * near + mix(0.2, 0.62, lat) * far);
    gloss = 0.9 * (1.0 - rib * near) * mix(1.0, 0.45, lat); shine = 55.0; flood = 1.0;
  } else if (s < 11.5) {
    albedo = vec3(0.91, 0.9, 0.86) * (0.97 + 0.03 * step(0.5, fract(u / 1.4)) * near);
    gloss = 0.15; flood = 1.0;
  } else if (s < 12.5) {
    // Glazed tile: turquoise and blue with a gold figure.
    vec2 q = vec2(u + v, u - v) / 1.7, f = abs(fract(q) - 0.5);
    vec3 a1 = mix(vec3(0.08, 0.42, 0.52), vec3(0.1, 0.26, 0.6), t);
    albedo = mix(mix(vec3(0.86, 0.7, 0.3), a1, smoothstep(0.08, 0.14 + px * 0.2, min(f.x, f.y))), mix(a1, vec3(0.86, 0.7, 0.3), 0.18), far);
    gloss = 0.6; shine = 60.0; flood = 1.0;
  } else if (s < 13.5) {
    // A minaret's shaft: pale stone in courses, with a few slits.
    if (t < 1.0) {
      albedo = vec3(0.91, 0.89, 0.83) * (1.0 - 0.1 * step(0.9, fract(v / 3.0)) * near);
      vec2 g = vec2(u / 2.2, v / 7.0), f = fract(g);
      albedo = mix(albedo, vec3(0.1), step(abs(f.x - 0.5), 0.08) * step(abs(f.y - 0.5), 0.12) * step(0.5, hash(floor(g))) * near);
    } else {
      // The Grand Mosque's minarets, eight-sided: the tint is the shaft's radius, with 100 added for the
      // sandstone ones. A long recessed panel on each face, then an open arcade above each balcony.
      float pinkM = step(50.0, t), R = t - 100.0 * pinkM, f = v / H, fx = fract(u / (R * 0.7854)) - 0.5;
      albedo = mix(vec3(0.93, 0.92, 0.88), vec3(0.83, 0.67, 0.57), pinkM) * (1.0 - 0.07 * step(0.9, fract(v / 2.6)) * near);
      float st = f > 0.53 && f < 0.64 ? (f - 0.53) / 0.11 : f > 0.705 && f < 0.79 ? (f - 0.705) / 0.085 : f > 0.845 && f < 0.905 ? (f - 0.845) / 0.06 : -1.0;
      float open = st < 0.0 ? 0.0 : step(abs(fx), 0.29 * min(1.0, (0.96 - st) / 0.3)) * step(0.07, st);
      float panel = step(0.19, f) * step(f, 0.45) * step(abs(fx), 0.26 * min(1.0, (0.45 - f) / 0.03));
      float slit = step(0.26, f) * step(f, 0.4) * step(abs(fx), 0.035);
      albedo *= 1.0 - 0.1 * panel * (1.0 - far);
      albedo = mix(albedo, vec3(0.1, 0.09, 0.08), max(open, slit) * (1.0 - 0.55 * far));
    }
    flood = 1.0;
  } else if (s < 15.5) {
    albedo = t < 0.5 ? vec3(0.07, 0.19, 0.55) : vec3(0.92, 0.67, 0.2);
    gloss = 0.8; shine = 50.0; flood = 1.0;
  } else if (s < 16.5) {
    // An airliner: v runs round the fuselage from the crown, u along it from the tail.
    if (t < 0.1) {
      float row = (1.0 - smoothstep(0.008, 0.014, abs(abs(v - 0.5) - 0.3))) * step(0.5, fract(u / 1.1)) * step(H * 0.16, u) * step(u, H * 0.88);
      albedo = mix(vec3(0.93), vec3(0.75), step(abs(v - 0.5), 0.1) * 0.5);
      albedo = mix(albedo, vec3(0.1, 0.12, 0.16), row * near);
    } else if (t < 0.25) albedo = vec3(0.62);
    else if (t < 0.5) albedo = vec3(0.8, 0.81, 0.82);
    else { float k = fract(t * 7.3); albedo = k < 0.4 ? vec3(0.0, 0.42, 0.47) : k < 0.6 ? vec3(0.66, 0.08, 0.1) : k < 0.8 ? vec3(0.07, 0.15, 0.4) : vec3(0.75, 0.56, 0.16); }
    gloss = 0.35; shine = 70.0;
  } else if (s < 17.5) {
    albedo = vec3(0.05, 0.08, 0.1); glass = 1.0; gloss = 0.6; shine = 90.0;
    glow = vec3(0.9, 1.0, 0.85) * 0.12;
  } else if (s < 18.5) {
    albedo = vec3(0.55, 0.57, 0.58); gloss = 0.3;
  } else {
    albedo = vec3(0.87, 0.86, 0.83) * (1.0 - 0.06 * step(0.92, fract(v / 4.0)) * near);
  }

  float raw = dot(n, uSun);
  float sh = shadowed(1.0 - clamp(raw, 0.0, 1.0)) * uLit;
  float ndl = max(raw, 0.0) * sh;
  float sky = roof > 0.5 ? 1.0 : s < 9.5 ? 0.55 : 0.5 + 0.5 * n.y;
  vec3 col = albedo * 0.9 * (uSunColor * ndl + uSkyColor * sky + uGroundColor * (1.0 - n.y) * 1.2
    + uMoon * (0.35 + 0.65 * max(dot(n, vec3(-0.42, 0.66, 0.62)), 0.0)));
  col *= 1.0 - 0.35 * uLights;
  vec3 refl = reflect(dir, n);
  col += uSunColor * pow(max(dot(refl, uSun), 0.0), shine) * gloss * sh * 0.7 * step(0.0, raw);
  col += texture2D(uSky, skyUv(normalize(refl + vec3(0.0, 0.25, 0.0)))).rgb * (glass * 0.1 + gloss * 0.03);
  // After dark the monuments are floodlit from the ground and the windows show.
  col += (albedo * vec3(1.0, 0.8, 0.52) * flood * 0.22 + glow) * uLights;

  if (uShowroom>0.5) {
    // Diffuse daylight reflected from the pale forecourt into shaded fronts.
    if(abs(s-34.0)<.5 || abs(s-21.0)<.5 || abs(s-22.0)<.5)
      col+=albedo*.32*(1.0-uLights);
    if(abs(s-28.0)<.5 || abs(s-25.0)<.5) col+=vec3(.046,.036,.025);
    float interior=step(24.5,s)*step(s,26.5);
    col*=mix(1.0,mix(0.22,0.92,interior),uLights);
    if(s<11.5 || abs(s-24.0)<0.5) col+=albedo*vec3(0.08,0.045,0.015)*uLights;
  }
  // Al Ameen's white marble takes on violet light after sunset; its domes glow amber.
  if (ameen) {
    float crown = step(10.5,s)*step(s,11.5);
    vec3 accent=mix(vec3(0.033,0.019,0.116), vec3(0.58,0.21,0.014),crown);
    col=mix(col,col*0.11+accent*albedo*(0.65+0.35*max(n.y,0.0)),uLights);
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

// The same solid seen from the sun, for the shadow map.
const DEPTH_VERT = /* glsl */`
attribute vec4 aUv;
attribute vec2 aSt;
varying vec4 vUv;
varying vec3 vK;
void main() { vUv = aUv; vK = vec3(aSt.x, normal.y, 0.0); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;
const DEPTH_FRAG = /* glsl */`
precision highp float;
${CUT_GLSL}
varying vec4 vUv;
varying vec3 vK;
void main() { if (cut(floor(vK.x + 0.5), vUv, vK.y)) discard; gl_FragColor = vec4(1.0); }`;

// And laid flat along the sun's direction, for the shade it puts on the ground picture.
const CAST_VERT = /* glsl */`
uniform vec2 uReach;
attribute vec4 aUv;
attribute vec2 aSt;
varying vec4 vUv;
varying vec3 vK;
void main() {
  vUv = aUv; vK = vec3(aSt.x, normal.y, 0.0);
  vec2 p = position.xz + uReach * max(aUv.w, 0.0);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p.x, 0.0, p.y, 1.0);
}`;
const CAST_FRAG = /* glsl */`
precision highp float;
${CUT_GLSL}
varying vec4 vUv;
varying vec3 vK;
void main() {
  // Below-grade rock skirts would stamp a dark halo onto the hillside.
  if (abs(vK.x-39.0)<0.5 || cut(floor(vK.x + 0.5), vUv, vK.y)) discard;
  gl_FragColor = vec4(0.0, 0.0, 1.0, 0.0);
}`;

const PAINT_VERT = /* glsl */`
attribute float aK;
varying float vK;
void main() { vK = aK; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;
const PAINT_FRAG = /* glsl */`
precision highp float;
varying float vK;
void main() { gl_FragColor = vec4(vK, 0.0, 0.0, 1.0) * 0.9; }`;

function dome(y0, y1, n, r = 1) {
  const pts = [];
  for (let i = 0; i <= n; i++) { const a = i / n * Math.PI / 2; pts.push([r * Math.cos(a) ** 0.86, y0 + (y1 - y0) * Math.sin(a)]); }
  return pts;
}
// Lathed shapes as sections of [radius, height] in units of the shape's own radius and height; a section may bring its own material.
const SHAPES = [
  { seg: 18, of: () => [[MINARET, [[1.05, 0], [1.05, 0.04], [1, 0.05], [1, 0.2]]], [null, dome(0.2, 0.93, 8)], [GOLD, [[0.06, 0.92], [0.035, 1], [0, 1]]]] },
  null,
  { seg: 10, of: () => [[null, [[1, 0], [0.86, 0.58], [1.3, 0.6], [1.3, 0.635], [0.74, 0.64], [0.66, 0.82], [1.0, 0.835], [1.0, 0.86], [0.52, 0.865], [0.46, 0.915]]], [WHITE, [[0.5, 0.915], [0.3, 0.96], [0.06, 0.985]]], [GOLD, [[0.06, 0.98], [0.04, 1], [0, 1]]]] },
  { seg: 8, of: () => [[null, [[1, 0], [1, 0.47], [1.1, 0.482], [1.42, 0.498], [1.42, 0.514], [0.82, 0.515], [0.82, 0.648], [0.94, 0.66], [1.2, 0.674], [1.2, 0.69], [0.68, 0.691],
    [0.68, 0.795], [0.8, 0.806], [1.0, 0.818], [1.0, 0.832], [0.53, 0.833], [0.53, 0.905], [0.64, 0.912], [0.64, 0.922]]],
    [WHITE, [[0.5, 0.922], [0.53, 0.94], [0.44, 0.962], [0.22, 0.982], [0.05, 0.99]]], [GOLD, [[0.05, 0.985], [0.03, 1], [0, 1]]]] },
  { seg: 16, of: (r, h) => { const c = 1 - 1.2 / h; return [[null, [[1.08, 0], [0.95, c * 0.97], [1, c * 0.975], [1, 1]]], [null, [[0.97, c], [0, c]]]]; } },
  null,
  { seg: 48, of: (r, h) => { const c = 1 - 1.6 / h; return [[null, [[1.035, 0], [0.985, c], [1, c + 0.004], [1, 1]]], [null, [[0.97, c], [0, c]]]]; } },
  { seg: 20, of: () => [[null, [[0.6, 0], [0.44, 0.1], [0.3, 0.3], [0.34, 0.45], [0.8, 0.6], [1, 0.68], [1, 0.72], [0.86, 0.74]]], [GOLD, [[0.86, 0.74], [0.8, 0.86], [0.5, 0.95], [0.1, 0.99], [0, 1]]]] },
  { seg: 16, of: () => [[null, [[0.82, 0], [0.62, 0.08], [0.55, 0.76], [0.7, 0.8], [1.25, 0.815]]], [DARK, [[1.25, 0.815], [1.55, 0.83], [1.72, 0.9]]], [null, [[1.78, 0.9], [1.78, 0.925], [0.6, 0.94], [0.15, 0.95], [0.1, 1], [0, 1]]]] },
  { seg: 14, of: () => [[null, [[0.78, 0], [0.62, 0.06], [0.6, 0.5], [0.72, 0.68], [1.15, 0.84], [1.9, 0.95], [2.3, 1]]]] },
  { seg: 28, of: () => [[MINARET, [[1.09, 0], [1.09, 0.03], [1, 0.04], [1, 0.33], [1.06, 0.335], [1.06, 0.36]]], [null, dome(0.36, 0.925, 10)], [GOLD, [[0.07, 0.92], [0.03, 0.955], [0.05, 0.97], [0.02, 1], [0, 1]]]] },
];
SHAPES[15] = {seg:64,of:()=>[[null,[
  [1.12,0],[1.02,4/21],[.95,9/21],[1,9.1/21],[1,9.3/21],[.95,9.4/21],
  [.9,15/21],[1.06,15.25/21],[1.06,15.5/21],[.87,15.51/21],
  [.87,19.56/21],[1.05,19.6/21],[1.05,19.75/21],[1.01,19.78/21],
  [1.01,20.13/21],[1.08,20.17/21],[1.08,20.35/21],[.9,20.38/21],[.65,.99],[0,1]
]]]};
// Al Shurah shaft. Keep the lantern open between the piers above the second balcony.
SHAPES[20]={seg:10,of:()=>[[null,[
  [1.83,0],[1.83,.017],[1.24,.025],[1,.066],[1,.071],[.97,.074],[.97,.29],
  [1.08,.30],[1.08,.318],[1.25,.344],[1.25,.36],[1.17,.37],[.88,.37],
  [.88,.66],[1.03,.68],[1.03,.696],[1.14,.705],[1.14,.723],[0,.723]
]],[null,[[0,.83],[.64,.83],[.76,.857],[.76,.866],[0,.866]]]]};
SHAPES[19] = {seg:32,of:()=>[[null,[[1.44,0],[1.22,.58],[1,.97],[.94,1],[0,1]]]]};
SHAPES[18] = {seg:72,of:()=>[
  [36,[[.68,0],[.61,.05],[.38,.12],[.27,.2],[.3,.25],[.42,.27],[.4,.32],[.52,.35],[.9,.51],[1,.55],[1,.59],[.93,.62]]],
  [17,[[.82,.61],[.82,.75]]],
  [36,dome(.745,1,15,.85)]
]};
SHAPES[17] = {seg:7,of:()=>[[null,[[1,0],[.93,.66],[.67,.93],[.21,1],[0,1]]]]};
SHAPES[16] = {seg:48,of:()=>[[null,[[1,0],[1,1],[0,1]]]]};
SHAPES[14] = {seg:40,of:(r,h)=>{
  const lip=1-1.35/h;
  return [[null,[[1.12,0],[1,lip-2.3/h],[1.035,lip-2.2/h],[1,lip-2.08/h],[.98,1],[.87,1],[.87,lip],[0,lip]]]];
}};
SHAPES[11] = { seg: 64, of: () => [[null, dome(0,1,22)]] };
// Ceramic baths and basins. The profile returns down the inside of the rim.
SHAPES[13] = { seg: 32, of: () => [[null, [[0.67,0],[0.74,0.04],[0.86,0.27],[0.98,0.81],[1,0.96],[0.99,1],[0.94,1],[0.91,0.8],[0.77,0.32],[0.63,0.18],[0,0.15]]]] };
SHAPES[12] = { seg: 10, of: () => [[null, [[1,0],[1,1]]]] };
SHAPES[1] = SHAPES[0]; SHAPES[5] = SHAPES[2];

// Gathers solids into one mesh. Every corner remembers which patch of ground it stands on.
class Mesher {
  constructor() { this.pos = []; this.nor = []; this.uv = []; this.st = []; this.anc = []; this.idx = []; }
  v(x, y, z, nx, ny, nz, u, v, H, style, tint, a) {
    const i = this.pos.length / 3;
    this.pos.push(x, y, z); this.nor.push(nx, ny, nz); this.uv.push(u, v, H, y); this.st.push(style, tint); this.anc.push(a);
    return i;
  }

  // A plan pushed up from y0 by h: walls down into the ground unless it floats, a roof inside a parapet.
  prism(a, style, y0, h, tint, flags, ring, holes) {
    const floating = flags & 1, top = y0 + h, bottom = floating ? y0 : -((style === FORT || style === 42) ? 16 : 5);
    const parapet = floating || style === GLASS || style === METAL || style === PAVING || style === 45 || style === 39 || style === SHED ? 0 : (style === FORT || style === 42) ? 1.0 : 0.45;
    const roofY = top - Math.min(parapet, h * 0.5);
    for (const r of [ring, ...holes]) {
      const n = r.length / 2;
      let u = 0;
      for (let i = 0; i < n; i++) {
        const j = (i + 1) % n, x0 = r[i * 2], z0 = r[i * 2 + 1], x1 = r[j * 2], z1 = r[j * 2 + 1];
        const dx = x1 - x0, dz = z1 - z0, L = Math.hypot(dx, dz);
        if (L < 0.05) continue;
        const nx = dz / L, nz = -dx / L;
        const b = this.v(x0, bottom, z0, nx, 0, nz, u, bottom - y0, h, style, tint, a);
        this.v(x1, bottom, z1, nx, 0, nz, u + L, bottom - y0, h, style, tint, a);
        this.v(x1, top, z1, nx, 0, nz, u + L, h, h, style, tint, a);
        this.v(x0, top, z0, nx, 0, nz, u, h, h, style, tint, a);
        this.idx.push(b, b + 1, b + 2, b, b + 2, b + 3);
        u += L;
      }
    }
    const ring2 = (r) => { const o = []; for (let i = 0; i < r.length; i += 2) o.push(new THREE.Vector2(r[i], r[i + 1])); return o; };
    const contour = ring2(ring), hs = holes.map(ring2);
    let faces = [];
    try { faces = THREE.ShapeUtils.triangulateShape(contour, hs); } catch (e) { /* a plan that will not triangulate keeps its walls */ }
    const all = contour.concat(...hs);
    for (const [y, ny] of floating ? [[roofY, 1], [y0, -1]] : [[roofY, 1]]) {
      const b = this.pos.length / 3;
      for (const p of all) this.v(p.x, y, p.y, 0, ny, 0, p.x, p.y, h, style, tint, a);
      for (const f of faces) this.idx.push(b + f[0], b + f[1], b + f[2]);
    }
  }

  // A roof given point by point: it is smoothed, and measured along and across the building it covers.
  mesh(a, style, y0, H, tint, turn, verts, tris) {
    const n = verts.length / 3, b = this.pos.length / 3, nor = new Float32Array(n * 3), c = Math.cos(turn), s = Math.sin(turn), order = [];
    for (let i = 0; i < tris.length; i += 3) {
      let p = tris[i] * 3, q = tris[i + 1] * 3, r = tris[i + 2] * 3;
      const ax = verts[q] - verts[p], az = verts[q + 1] - verts[p + 1], ay = verts[q + 2] - verts[p + 2], bx = verts[r] - verts[p], bz = verts[r + 1] - verts[p + 1], by = verts[r + 2] - verts[p + 2];
      let nx = ay * bz - az * by, ny = az * bx - ax * bz, nz = ax * by - ay * bx;
      if (ny < 0) { nx = -nx; ny = -ny; nz = -nz; order.push(tris[i], tris[i + 2], tris[i + 1]); } else order.push(tris[i], tris[i + 1], tris[i + 2]);
      for (const k of [p, q, r]) { nor[k] += nx; nor[k + 1] += ny; nor[k + 2] += nz; }
    }
    for (let i = 0; i < n; i++) {
      const x = verts[i * 3], z = verts[i * 3 + 1], l = Math.hypot(nor[i * 3], nor[i * 3 + 1], nor[i * 3 + 2]) || 1;
      // Never quite a wall, so the shader keeps treating it as roof.
      this.v(x, y0 + verts[i * 3 + 2], z, nor[i * 3] / l * 0.8, Math.max(nor[i * 3 + 1] / l, 0.62), nor[i * 3 + 2] / l * 0.8, x * c + z * s, z * c - x * s, H, style, tint, a);
    }
    for (const i of order) this.idx.push(b + i);
  }

  lathe(a, kind, style, x, z, y, r, h, tint) {
    const def = SHAPES[kind] || SHAPES[0], seg = def.seg;
    for (const [over, pts] of def.of(r, h)) {
      const st = over == null ? style : over, b = this.pos.length / 3;
      for (let i = 0; i < pts.length; i++) {
        const p = pts[i], p0 = pts[Math.max(0, i - 1)], p1 = pts[Math.min(pts.length - 1, i + 1)];
        let nr = (p1[1] - p0[1]) * h, ny = (p0[0] - p1[0]) * r;
        const len = Math.hypot(nr, ny) || 1; nr /= len; ny /= len;
        for (let k = 0; k <= seg; k++) {
          const t = k / seg * Math.PI * 2, c = Math.cos(t), s = Math.sin(t);
          this.v(x + p[0] * r * c, y + p[1] * h, z + p[0] * r * s, nr * c, ny, nr * s, t * r, p[1] * h, h, st, tint, a);
        }
      }
      const row = seg + 1;
      for (let i = 0; i < pts.length - 1; i++) for (let k = 0; k < seg; k++) {
        const p = b + i * row + k;
        this.idx.push(p, p + row, p + 1, p + 1, p + row, p + row + 1);
      }
    }
  }

  // An airliner on its wheels, nose along the heading. Full size is a wide-body; scale 0.62 is a single-aisle.
  plane(a, x, z, heading, sc, tint) {
    const c = Math.cos(heading), s = Math.sin(heading), L = 62 * sc, R = 2.9 * sc, Y = 5.4 * sc;
    const put = (lx, ly, lz, nx, ny, nz, u, v, t) => this.v(x + c * lx - s * lz, ly, z + s * lx + c * lz, c * nx - s * nz, ny, s * nx + c * nz, u, v, L, PLANE, t, a);
    const tube = (stations, seg, t, cz, cy) => {
      const b = this.pos.length / 3;
      for (const [f, rr, dy] of stations) for (let k = 0; k <= seg; k++) {
        const an = k / seg * Math.PI * 2, ny = Math.cos(an), nz = Math.sin(an);
        put(f * L, cy + dy * R + ny * rr * R, cz + nz * rr * R, 0, ny, nz, (f + 0.5) * L, k / seg, t);
      }
      const row = seg + 1;
      for (let i = 0; i < stations.length - 1; i++) for (let k = 0; k < seg; k++) { const p = b + i * row + k; this.idx.push(p, p + row, p + 1, p + 1, p + row, p + row + 1); }
    };
    tube([[-0.5, 0.1, 0.6], [-0.42, 0.45, 0.32], [-0.3, 0.85, 0.08], [-0.18, 1, 0], [0.36, 1, 0], [0.43, 0.86, -0.05], [0.475, 0.55, -0.15], [0.5, 0.06, -0.25]], 12, 0, 0, Y);
    const flat = (pts, ny, nz, t) => { const b = this.pos.length / 3; for (const p of pts) put(p[0], p[1], p[2], 0, ny, nz, 0, 0, t); this.idx.push(b, b + 1, b + 2, b, b + 2, b + 3); };
    const fin = 0.6 + 0.4 * tint;
    for (const g of [-1, 1]) {
      flat([[0.07 * L, Y - 0.55 * R, g * R * 0.6], [-0.1 * L, Y - 0.55 * R, g * R * 0.6], [-0.2 * L, Y - 0.1 * R, g * 0.47 * L], [-0.165 * L, Y - 0.1 * R, g * 0.47 * L]], 1, 0, 0.3);
      flat([[-0.39 * L, Y + 0.4 * R, g * R * 0.3], [-0.465 * L, Y + 0.4 * R, g * R * 0.3], [-0.5 * L, Y + 0.5 * R, g * 0.17 * L], [-0.475 * L, Y + 0.5 * R, g * 0.17 * L]], 1, 0, 0.3);
      tube([[0.03, 0.5, 0], [0.02, 0.56, 0], [-0.05, 0.5, 0], [-0.06, 0.3, 0]], 8, 0.2, g * 0.16 * L, Y - 1.05 * R);
      // The winglet carries the airline's colour too.
      flat([[-0.17 * L, Y - 0.1 * R, g * 0.47 * L], [-0.2 * L, Y - 0.1 * R, g * 0.47 * L], [-0.215 * L, Y + 0.8 * R, g * 0.48 * L], [-0.2 * L, Y + 0.8 * R, g * 0.48 * L]], 0, g, fin);
    }
    flat([[-0.35 * L, Y + 0.8 * R, 0], [-0.47 * L, Y + 0.7 * R, 0], [-0.5 * L, Y + R + 0.17 * L, 0], [-0.455 * L, Y + R + 0.17 * L, 0]], 0, 1, fin);
  }

  geometry() {
    const g = new THREE.BufferGeometry(), n = this.pos.length / 3;
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(this.pos), 3));
    g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(this.nor), 3));
    g.setAttribute('aUv', new THREE.BufferAttribute(new Float32Array(this.uv), 4));
    g.setAttribute('aSt', new THREE.BufferAttribute(new Float32Array(this.st), 2));
    g.setIndex(new THREE.BufferAttribute(n > 65535 ? new Uint32Array(this.idx) : new Uint16Array(this.idx), 1));
    return g;
  }
}

export class Landmarks {
  constructor(renderer, terrain, atmosphere, built, opts = {}) {
    this.renderer = renderer; this.terrain = terrain; this.atmosphere = atmosphere; this.built = built;
    this.url = opts.url;
    this.range = opts.range || 9000;          // ordinary named buildings
    this.heroRange = opts.heroRange || 20000; // the famous ones show from much further off
    this.sites = []; this.cells = new Map(); this.ready = false; this.frame = 0;
    this.stats = { sites: 0, triangles: 0 };
    this.group = new THREE.Group(); this.group.matrixAutoUpdate = false;

    const s = terrain.shared, size = opts.shadow || 2048;
    this.shTarget = new THREE.WebGLRenderTarget(size, size, { depthBuffer: true, depthTexture: new THREE.DepthTexture(size, size) });
    this.shTarget.depthTexture.minFilter = this.shTarget.depthTexture.magFilter = THREE.NearestFilter;
    this.shSize = size; this.shAt = new THREE.Vector2(); this.shR = 1; this.v3 = new THREE.Vector3();
    this.shCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 10, 6000);
    this.shScene = new THREE.Scene();
    this.shMesh = new THREE.Mesh(new THREE.BufferGeometry(), new THREE.ShaderMaterial({ vertexShader: DEPTH_VERT, fragmentShader: DEPTH_FRAG, side: THREE.DoubleSide }));
    this.shMesh.frustumCulled = false; this.shMesh.matrixAutoUpdate = false;
    this.shScene.add(this.shMesh);
    this.shSite = null; this.shSun = new THREE.Vector3();

    this.light = { uSky: s.uSky, uSun: s.uSun, uSunColor: s.uSunColor, uSkyColor: s.uSkyColor, uGroundColor: s.uGroundColor, uMoon: s.uMoon, uCamY: s.uCamY, uHaze: s.uHaze, uLights: s.uLights,
      uShMap: { value: this.shTarget.depthTexture }, uShTexel: { value: 1 / size } };
    this.castMaterial = new THREE.ShaderMaterial({
      vertexShader: CAST_VERT, fragmentShader: CAST_FRAG, uniforms: { uReach: built.uReach }, transparent: true, depthTest: false, depthWrite: false, side: THREE.DoubleSide,
      blending: THREE.CustomBlending, blendEquation: THREE.MaxEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor, blendSrcAlpha: THREE.OneFactor, blendDstAlpha: THREE.OneFactor,
    });
    this.paintMaterial = new THREE.ShaderMaterial({
      vertexShader: PAINT_VERT, fragmentShader: PAINT_FRAG, transparent: true, depthTest: false, depthWrite: false, side: THREE.DoubleSide,
      blending: THREE.CustomBlending, blendEquation: THREE.AddEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendSrcAlpha: THREE.OneFactor, blendDstAlpha: THREE.OneMinusSrcAlphaFactor,
    });
    this.colour = new THREE.Color(); this.v3 = new THREE.Vector3();
  }

  async init() {
    const d = await (await fetch(this.url)).json();
    refineForts(d);
    addAyjah(d);
    addWaterfront(d);
    addCorniche(d);
    addMuscatSites(d);
    addFuelStations(d);
    // Boxes a landmark replaces, in a grid so a building tile can ask quickly.
    for (let i = 0; i < d.claims.length; i += 2) {
      const x = d.claims[i], z = d.claims[i + 1], k = Math.floor(x / 8) * 131072 + Math.floor(z / 8);
      const l = this.cells.get(k); if (l) l.push(x, z); else this.cells.set(k, [x, z]);
    }
    this.sites = d.sites.map(s => ({ def: s, x: s.x, z: s.z, r: s.r, hero: s.hero, state: 0 }));
    this.ready = true;
  }

  // True where a mapped building has been modelled here, so its plain box should stand down.
  claimed(x, z) {
    const cx = Math.floor(x / 8), cz = Math.floor(z / 8);
    for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) {
      const l = this.cells.get((cx + i) * 131072 + cz + j);
      if (!l) continue;
      for (let k = 0; k < l.length; k += 2) if (Math.abs(l[k] - x) < 1.6 && Math.abs(l[k + 1] - z) < 1.6) return true;
    }
    return false;
  }

  // Height of the land as the terrain draws it, and the tile it came from.
  _ground(wx, wz) {
    const [fx, fy] = worldToTile(wx, wz, 12);
    const d = this.terrain.dataFor(12, Math.floor(fx), Math.floor(fy));
    if (!d) return null;
    const k = 2 ** (12 - d.z);
    const u = Math.min(257.99, Math.max(0, (fx / k - d.x) * 256 + 1)), v = Math.min(257.99, Math.max(0, (fy / k - d.y) * 256 + 1));
    const i = u | 0, j = v | 0, a = u - i, b = v - j, p = j * TEX + i, q = p * 4 + 2, H = d.heights, S = d.sTex.image.data;
    const h = (H[p] * (1 - a) + H[p + 1] * a) * (1 - b) + (H[p + TEX] * (1 - a) + H[p + TEX + 1] * a) * b;
    let wet = ((S[q] * (1 - a) + S[q + 4] * a) * (1 - b) + (S[q + TEX * 4] * (1 - a) + S[q + TEX * 4 + 4] * a) * b) / 255;
    wet = Math.min(1, Math.max(0, (wet - 0.16) / 0.34)); wet = wet * wet * (3 - 2 * wet);
    this._tile = d;
    return grade(wx,wz,h*0.5*(1-wet))*this.terrain.exag;
  }

  _build(site) {
    const def = site.def, m = new Mesher();
    if(def.fuel && !def.p) buildStation(def);
    for (const p of def.p) {
      if (p[0] === 0) m.prism(p[1], p[2], p[3], p[4], p[5], p[6], p[7], p[8] || []);
      else if(p[0]===1 && p[9]===13){
        const start=m.pos.length;
        m.lathe(p[1],13,p[2],p[3],p[4],p[5],p[6],p[7],p[8]);
        const a=def.bayAngles[p[10]],c=Math.cos(a),sn=Math.sin(a);
        for(let j=start;j<m.pos.length;j+=3){
          const x=m.pos[j]-p[3],z=(m.pos[j+2]-p[4])*0.57;
          m.pos[j]=p[3]+x*c-z*sn; m.pos[j+2]=p[4]+x*sn+z*c;
          const nx=m.nor[j],nz=m.nor[j+2]/0.57;
          m.nor[j]=nx*c-nz*sn;m.nor[j+2]=nx*sn+nz*c;
        }
      }
      else if (p[0] === 1) m.lathe(p[1], p[9], p[2], p[3], p[4], p[5], p[6], p[7], p[8]);
      else if (p[0] === 2) m.plane(p[1], p[2], p[3], p[4], p[5], p[6]);
      else if (p[0] === 3) m.mesh(p[1], p[2], p[3], p[4], p[5], p[6], p[7], p[8]);
    }
    def.detail?.(m);
    if (def.id==='ameen') for(let i=0;i<m.anc.length;i++) {
      if(m.anc[i]===0) m.st[i*2+1]+=1000;
    }
    const g = m.geometry();
    site.baseY = new Float32Array(m.pos.length / 3); for (let i = 0; i < site.baseY.length; i++) site.baseY[i] = m.pos[i * 3 + 1];
    site.anc = new Uint16Array(m.anc); site.ay = new Float32Array(def.a.length); site.tile = null;
    g.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 0, 0), site.r + 150);
    site.material = new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG, side: THREE.DoubleSide,
      uniforms: Object.assign({ uShowroom: {value:def.windows?1:0}, uSM: { value: new THREE.Matrix4() }, uShOn: { value: 0 }, uShBias: { value: 0.0002 }, uLit: { value: 1 } }, this.light) });
    const put = (mesh, parent) => {
      mesh.matrixAutoUpdate = false; mesh.position.set(site.x, 0, site.z); mesh.updateMatrix(); mesh.matrixWorld.copy(mesh.matrix); mesh.matrixWorldNeedsUpdate = false;
      parent.add(mesh); return mesh;
    };
    site.mesh = put(new THREE.Mesh(g, site.material), this.group);
    site.mesh.visible = false;
    attachSigns(site,this.light);
    if (def.groundPaint) {
      const water=new THREE.BufferGeometry(),positions=[],kinds=[],indices=[];
      for(const [kind,...loops] of def.groundPaint){
        const rings=loops.map(r=>Array.from({length:r.length/2},(_,i)=>new THREE.Vector2(r[2*i],r[2*i+1])));
        const triangles=THREE.ShapeUtils.triangulateShape(rings[0],rings.slice(1));
        const base=kinds.length;
        for(const p of rings.flat()){positions.push(p.x,0,p.y);kinds.push(kind);}
        for(const face of triangles) for(const i of face) indices.push(base+i);
      }
      water.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
      water.setAttribute('aK',new THREE.Float32BufferAttribute(kinds,1));
      water.setIndex(indices);
      site.groundPaint=put(new THREE.Mesh(water,this.built.greenMaterial),this.built.green);
      site.groundPaint.renderOrder=3;
    }
    site.cast = put(new THREE.Mesh(g, this.castMaterial), this.built.streets);
    site.cast.frustumCulled = false; site.cast.renderOrder = 5;
    if (def.g && def.g.length) {
      const pos = [], tone = [], idx = [];
      for (const [k, ring] of def.g) {
        const pts = []; for (let i = 0; i < ring.length; i += 2) pts.push(new THREE.Vector2(ring[i], ring[i + 1]));
        const b = pos.length / 3;
        for (const f of THREE.ShapeUtils.triangulateShape(pts, [])) idx.push(b + f[0], b + f[1], b + f[2]);
        for (const p of pts) { pos.push(p.x, 0, p.y); tone.push(k); }
      }
      const pg = new THREE.BufferGeometry();
      pg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); pg.setAttribute('aK', new THREE.Float32BufferAttribute(tone, 1)); pg.setIndex(idx);
      site.paint = put(new THREE.Mesh(pg, this.paintMaterial), this.built.flat);
      site.paint.frustumCulled = false; site.paint.renderOrder = 0.5;
    }
    site.state = 1;
    this.stats.sites++; this.stats.triangles += g.index.count / 3;
  }

  // Stand a landmark on the ground as the terrain draws it now.
  _seat(site) {
    const centre = this._ground(site.x, site.z);
    if (centre === null) return false;
    const tile = this._tile;
    if (tile === site.tile) return true;
    const a = site.def.a, ay = site.ay;
    let lo = Infinity, hi = -Infinity;
    for (let i = 0; i < a.length; i++) {
      const x = site.x + a[i][0], z = site.z + a[i][1], sp = a[i][2];
      let y = this._ground(x, z) || 0;
      if (sp > 0) for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1], [0.7, 0.7], [-0.7, 0.7], [0.7, -0.7], [-0.7, -0.7]]) y = Math.max(y, this._ground(x + dx * sp, z + dz * sp) || 0);
      ay[i] = y; if (y < lo) lo = y; if (y > hi) hi = y;
    }
    // The canopy is level. The independent dispenser islands follow the ground.
    if(site.def.fuel && !site.def.shop)ay[0]=hi;
    const pos = site.mesh.geometry.attributes.position, arr = pos.array, base = site.baseY, anc = site.anc;
    for (let i = 0; i < base.length; i++) arr[i * 3 + 1] = base[i] + ay[anc[i]];
    pos.needsUpdate = true;
    for(const sign of site.mesh.children) sign.position.y=ay[0]+sign.userData.height;
    site.cy = (lo + hi) / 2;
    const bs = site.mesh.geometry.boundingSphere; bs.center.y = site.cy + 30; bs.radius = Math.hypot(site.r, (hi - lo) / 2 + 120);
    site.tile = tile; site.seated = true;
    if (this.shSite === site) this.shSite = null;       // its shadow map is stale
    this._dirty(site);
    return true;
  }

  _dirty(site) {
    for (const l of this.built.levels) {
      const h = l.extent / 2 + site.r + 400;
      if (Math.abs(l.x - site.x) < h && Math.abs(l.z - site.z) < h) l.dirty = true;
    }
  }

  _drop(site) {
    for(const sign of site.mesh.children) {
      sign.geometry.dispose(); sign.material.map?.dispose(); sign.material.dispose();
    }
    if(site.groundPaint){site.groundPaint.parent.remove(site.groundPaint);site.groundPaint.geometry.dispose();site.groundPaint=null;}
    for (const m of [site.mesh, site.cast, site.paint]) if (m) m.parent.remove(m);
    site.mesh.geometry.dispose(); site.material.dispose(); if (site.paint) site.paint.geometry.dispose();
    this.stats.sites--; this.stats.triangles -= site.mesh.geometry.index.count / 3;
    if (this.shSite === site) this.shSite = null;
    this._dirty(site);
    site.mesh = site.cast = site.paint = site.material = site.baseY = site.anc = null; site.state = 0; site.seated = false;
  }

  // Mountain shade over the whole place, read from the terrain's own shadow picture.
  _lit(site, sun) {
    const sh = site.tile && this.terrain.shadowFor(site.tile);
    if (!sh || !this.terrain.sunUp || sh.shSun.dot(sun) <= 0.9986) return 1;
    const [fx, fy] = worldToTile(site.x, site.z, sh.z);
    const u = Math.min(TEX - 1, Math.max(0, Math.round((fx - sh.x) * 256 + 1))), v = Math.min(TEX - 1, Math.max(0, Math.round((fy - sh.y) * 256 + 1)));
    return sh.shTex.image.data[v * TEX + u] / 255;
  }

  // The shadow map covers the part of the landmark being looked at: a whole airport in one map would be too coarse.
  _shadow(site, sun, lx, lz) {
    const r = this.renderer, cam = this.shCam, full = Math.min(site.r, 1700) + 40, R = Math.min(full, 380), D = 3000;
    let fx = site.x, fz = site.z;
    if (R < full) { const dx = lx - site.x, dz = lz - site.z, d = Math.hypot(dx, dz) || 1, m = Math.min(d, full - R); fx += dx / d * m; fz += dz / d * m; }
    this.shAt.set(fx, fz); this.shR = R;
    cam.left = -R; cam.right = R; cam.top = R; cam.bottom = -R; cam.near = 10; cam.far = 2 * D;
    cam.position.set(fx + sun.x * D, site.cy + sun.y * D, fz + sun.z * D);
    cam.up.set(0, 1, 0); cam.lookAt(fx, site.cy, fz);
    cam.updateMatrixWorld(); cam.updateProjectionMatrix();
    this.shMesh.geometry = site.mesh.geometry;
    this.shMesh.matrix.copy(site.mesh.matrix); this.shMesh.matrixWorld.copy(site.mesh.matrix);
    const target = r.getRenderTarget(), auto = r.autoClear, alpha = r.getClearAlpha();
    r.getClearColor(this.colour);
    r.setRenderTarget(this.shTarget); r.setClearColor(0xffffff, 1); r.clear(true, true, false);
    r.render(this.shScene, cam);
    r.setRenderTarget(target); r.setClearColor(this.colour, alpha); r.autoClear = auto;
    if (this.shSite && this.shSite !== site && this.shSite.material) this.shSite.material.uniforms.uShOn.value = 0;
    const u = site.material.uniforms;
    u.uSM.value.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse).multiply(site.mesh.matrixWorld);
    u.uShOn.value = 1; u.uShBias.value = (0.3 + 1.6 * R / this.shSize) / (cam.far - cam.near);
    this.shSite = site; this.shSun.copy(sun);
  }

  update(camera) {
    if (!this.ready) return;
    this.frame++;
    const cx = camera.position.x, cy = camera.position.y, cz = camera.position.z, sun = this.atmosphere.sun;
    if (this.frame % 12 === 1) {
      let best = null, bd = Infinity;
      for (const s of this.sites) {
        const d = Math.hypot(s.x - cx, s.z - cz) - s.r, range = s.def.fuel ? 2300 : s.hero ? this.heroRange : this.range;
        s.d = d;
        if (s.state === 0 && d < range && d < bd) { best = s; bd = d; }
        else if (s.state === 1 && d > range * 1.3 + 500) this._drop(s);
      }
      // One at a time, nearest first: building a town's worth of outlines takes a moment.
      if (best) this._build(best);
    }
    let near = null, nd = 2600;
    for (const s of this.sites) {
      if (s.state !== 1) continue;
      if (!s.seated || (this.frame + (s.x | 0)) % 30 === 0) s.mesh.visible = this._seat(s);
      if (!s.seated) continue;
      if ((this.frame + (s.z | 0)) % 20 === 0) s.material.uniforms.uLit.value = this._lit(s, sun);
      const d = Math.hypot(s.x - cx, s.z - cz, cy - s.cy) - s.r * 0.5 - (s.hero ? 600 : 0);
      if (d < nd) { nd = d; near = s; }
    }
    // The landmark the eye is nearest gets the shadow map; it follows the sun.
    if (near && sun.y > 0.02) {
      // Where the middle of the view meets the ground.
      const dir = camera.getWorldDirection(this.v3), reach = dir.y < -0.05 ? Math.min((cy - near.cy) / -dir.y, 1400) : 700;
      const lx = cx + dir.x * reach, lz = cz + dir.z * reach;
      const moved = this.frame % 12 === 0 && Math.hypot(lx - this.shAt.x, lz - this.shAt.y) > this.shR * 0.3 && Math.min(near.r, 1700) + 40 > this.shR + 1;
      if (this.shSite !== near || this.shSun.dot(sun) < 0.99995 || moved) this._shadow(near, sun, lx, lz);
    } else if (this.shSite) { if (this.shSite.material) this.shSite.material.uniforms.uShOn.value = 0; this.shSite = null; }
  }
}
