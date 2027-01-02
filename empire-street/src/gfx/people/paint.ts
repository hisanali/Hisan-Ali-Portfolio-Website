// How people are drawn: points carried by their bones, faces and eyes painted from where a point lies on
// the head, hair in strands, and cloth with the weave, sheen and weight of what it is made of.
import * as THREE from 'three';
import { BUMP, finish } from '../finish';
import { lampSpill } from '../night';
import { ALONG, BONES, DRAPE, HAND, HEAD_AT, HEAD_SIZE, OUT } from './frame';

export const WIDTH = 144, ROOT = BONES * 2, TINT = ROOT + 2, SHAPE = TINT + 20;
/** What a colour is the colour of. */
export const enum Stuff { skin, jersey, woven, denim, knit, shell, leather, metal, rubber, canvas, hair, wool, glass, tweed }

/** The middle of the eyes on the body (m), and a head's own millimetres made from a place on the body. */
const AT = `vec3(0., ${(HEAD_AT[1] * .001).toFixed(4)}, ${(HEAD_AT[2] * .001).toFixed(4)})`, BIG = HEAD_SIZE.toFixed(3);
const READ = /* glsl */`
uniform highp sampler2D uPeople; attribute float aRow; attribute vec4 aBone, aShare, aMark, aLit;
vec4 told(int row, int x) { return texelFetch(uPeople, ivec2(x, row), 0); }
/** A smooth step down from one to nothing between a and the smaller b. */
float fall(float a, float b, float x) { return 1. - smoothstep(b, a, x); }
/** aMark.y is the first colour of the garment a point belongs to, so that its seams and buttons go with the cloth they are sewn to. */
/** The neck is never put further back than its own middle, or the back of a scarf would show through it. */
/** How much further away than it is a piece is taken to be when it is decided what hides what (m), so that whatever is worn over it always covers it. The picture of the piece itself stays where it was. */
float under(int row, vec3 q) {
  vec4 tuck = told(row, ${SHAPE + 6}); float scarf = step(.5, tuck.w), over = tuck.w - scarf, top = .005 + (over > .012 && over < .021 ? .040 : over) + .064 * scarf * smoothstep(1.20, 1.28, q.y), front = over > .02 && q.z > 0. ? fall(.990, .965, q.y) : 0.;
#ifdef FACE
  return (top + .030) * fall(1.375 + .025 * scarf, 1.345 + .025 * scarf, q.y);
#elif defined(LIMB)
  if (q.y > .69) return (top + .012) * fall(.50, .44, dot(vec2(abs(q.x) - .152, q.y - 1.29), vec2(${ALONG[0].toFixed(5)}, ${ALONG[1].toFixed(5)})));
  return .014 + .030 * smoothstep(.15, .30, q.y) + (tuck.z > .01 ? .070 * fall(tuck.z + .012, tuck.z - .004, q.y) : 0.);
#elif defined(CLOTH)
  if (aMark.y < 1.5) return 0.;
  if (aMark.y < 4.5) return top + .052 * front + (tuck.y > .1 ? .014 * fall(tuck.y + .004, tuck.y - .010, q.y) : 0.);
  if (aMark.y < 7.5) return .070 * front + (tuck.x > .1 ? .038 * smoothstep(.18, .40, q.y) + .046 * smoothstep(tuck.x - .14, tuck.x - .02, q.y) : 0.);
  if (aMark.y < 10.5) return .028 * fall(-.030, -.055, q.z) * smoothstep(.0, .020, q.y) + .026 * smoothstep(.050, .080, q.y) + .034 * smoothstep(.090, .115, q.y) * fall(.180, .160, q.y);
#endif
  return 0.;
}
/** Between which heights a garment is hidden by what is worn over it, and whether it is a pair of trousers. */
vec3 covered(int row) {
#ifdef LIMB
  return vec3(told(row, ${SHAPE + 2}).x - .05, 9., 0.);
#endif
  vec4 tuck = told(row, ${SHAPE + 6}); float over = tuck.w - step(.5, tuck.w); bool legs = aMark.y > 4.5 && aMark.y < 7.5;
  if (legs) return vec3(tuck.x > .1 ? max(tuck.x + .03, .882) : 9., 9., aBone.x < ${DRAPE - .5} ? 1. : 0.);
  return aMark.y > 1.5 && aMark.y < 4.5 && over > .012 && over < .021 ? vec3(0., 1.07, 0.) : vec3(9., 9., 0.);
}
/** Carries a point and the way it faces along with its bones. */
void carry(int row, float size, inout vec3 p, inout vec3 n) {
  vec4 q = told(row, int(aBone.x) * 2), d = told(row, int(aBone.x) * 2 + 1), lead = q; q *= aShare.x; d *= aShare.x;
  for (int i = 1; i < 4; i++) { float w = aShare[i]; if (w <= 0.) break; int b = int(aBone[i]) * 2; vec4 a = told(row, b); if (dot(a, lead) < 0.) w = -w; q += a * w; d += told(row, b + 1) * w; }
  float l = 1. / length(q); q *= l; d *= l; vec3 s = p * size;
  p = s + 2. * cross(q.xyz, cross(q.xyz, s) + q.w * s) + 2. * (q.w * d.xyz - d.w * q.xyz + cross(q.xyz, d.xyz)); n = n + 2. * cross(q.xyz, cross(q.xyz, n) + q.w * n);
}
/** How much fuller than flat the pattern's chest is (m). Everything worn over it goes back with it. */
float swell(vec2 q) { float ax = abs(q.x); return .036 * smoothstep(1.055, 1.165, q.y) * fall(1.318, 1.17, q.y) * (.35 + .65 * smoothstep(0., .09, ax)) * (1. - smoothstep(.118, .165, ax)); }
/** What this person's own build, sleeves, hat and coat do to a point before it moves. In metres, standing at rest. */
void fit(int row, inout vec3 p, inout vec3 n) {
  vec4 shape = told(row, ${SHAPE}), wear = told(row, ${SHAPE + 2});
#ifndef FACE
  float belly = exp(-pow((p.y - 1.03) / .15, 2.)) * fall(.27, .15, abs(p.x));
  p += n * shape.y * (.30 + .95 * belly) * (aMark.x < .5 ? .35 : 1.);
  p += n * aMark.z * wear.w;
#endif
#ifdef CLOTH
  // What is worn beneath something else keeps out of its way: trousers under a hem, a blouse under a waistband.
  vec4 tuck = told(row, ${SHAPE + 6}); if (aMark.x > 4.5 && aMark.x < 7.5) p -= n * .014 * step(.1, tuck.x) * smoothstep(tuck.x - .004, tuck.x + .012, p.y); else if (aMark.x > 1.5 && aMark.x < 4.5) p -= n * .014 * (1. - smoothstep(tuck.y - .010, tuck.y + .004, p.y));
#endif
  if (p.z > 0. && p.y > 1.05 && p.y < 1.32) { float k = mix(.42, 1., shape.x) * smoothstep(0., .055, p.z), h = swell(p.xy); n.xy += k * n.z / .004 * vec2(swell(p.xy + vec2(.004, 0.)) - h, swell(p.xy + vec2(0., .004)) - h); n = normalize(n); p.z -= h * k; }
#ifdef LIMB
  if (p.y > .69) { vec2 along = vec2(${ALONG[0].toFixed(5)}, ${ALONG[1].toFixed(5)}), o = vec2(abs(p.x) - .152, p.y - 1.29); float t = dot(o, along), k = mix(.5, 1., smoothstep(wear.x - .040, wear.x - .010, t)); vec2 line = along * t + vec2(.152, 1.29); vec3 mid = vec3(line.x * sign(p.x), line.y, -.012); p = mix(mid, p, k); }
  else { float top = told(row, ${SHAPE + 6}).z; if (p.y < top) p = mix(vec3(sign(p.x) * .096, max(p.y, .07), -.012), p, mix(.55, 1., smoothstep(top - .035, top - .008, p.y))); }
#endif
#ifdef HAIR
  vec4 brim = told(row, ${SHAPE + 4});
  if (brim.w > .5) { float over = p.y - brim.x - brim.y * p.z, k = smoothstep(-.017, .006, over); vec3 c = ${AT} + vec3(0., .034, -.008) * ${BIG}, e = (p - c) / brim.z / (vec3(.0845, .0824, .0982) * ${BIG}); float l = length(e); if (l > 1.) p = mix(p, c + (p - c) / l, k); }
#endif
}
`;
const PLACE = /* glsl */`
  int who = int(abs(aRow)) - 1; vec4 base = told(who, ${ROOT}); vec3 rest = position * .0001, set = rest; vec3 objectNormal = normal;
#ifdef FACE
  feel(who, set, objectNormal);
#endif
  fit(who, set, objectNormal); carry(who, base.w, set, objectNormal); set += base.xyz;
`;
const FEEL = /* glsl */`
#ifdef FACE
attribute vec4 aMan, aMove;
/** The face itself: whose it is, and what it is doing. */
void feel(int row, inout vec3 p, inout vec3 n) {
  vec4 shape = told(row, ${SHAPE}), mood = told(row, ${SHAPE + 1}), own = told(row, ${SHAPE + 5}), wear = told(row, ${SHAPE + 2}); vec3 f = (p - ${AT}) / ${BIG}; float zone = aMark.w;
  if (zone < .5) {
    p += aMan.xyz * .000125 * shape.x;
    // Nobody has quite the same jaw, cheeks, nose or chin.
    float jaw = fall(-.030, -.066, f.y) * smoothstep(-.114, -.092, f.y), cheek = exp(-pow((f.y + .037) / .021, 2.)), front = smoothstep(.03, .07, f.z), nose = front * fall(.019, .008, abs(f.x)) * smoothstep(-.046, -.036, f.y) * fall(.006, -.012, f.y);
    p.x *= 1. + .085 * own.x * jaw + .045 * own.y * cheek; p.z += .0065 * own.z * nose; p.x *= 1. + .17 * own.w * nose; p.y -= .0085 * own.y * fall(-.066, -.090, f.y) * smoothstep(-.124, -.100, f.y) * smoothstep(.0, .03, f.z);
  } else if (zone > 1.5) p += aMan.xyz * .000125 * shape.x;
  if (zone != 1.) {
    // The upper lid slides over the eye, turning about the eye's own axis.
    float s = f.x < 0. ? -1. : 1., turn = aMove.x * 1.3 * shape.z; vec3 c = ${AT} + ${BIG} * vec3(s * .0345, 0., .060), o = p - c; float a = cos(turn), b = sin(turn);
    if (turn != 0.) { const vec2 k = vec2(.9638, .2667); vec3 l = vec3(s * o.x * k.x - o.z * k.y, o.y, s * o.x * k.y + o.z * k.x), m = vec3(s * n.x * k.x - n.z * k.y, n.y, s * n.x * k.y + n.z * k.x); l.yz = vec2(l.y * a - l.z * b, l.y * b + l.z * a); m.yz = vec2(m.y * a - m.z * b, m.y * b + m.z * a); p = c + vec3(s * (l.x * k.x + l.z * k.y), l.y, l.z * k.x - l.x * k.y); n = vec3(s * (m.x * k.x + m.z * k.y), m.y, m.z * k.x - m.x * k.y); }
    p += vec3(0., -.0230, -.0062) * aMove.y * shape.w; p += vec3(s * .0052, .0082, -.0026) * aMove.z * mood.x; float brow = max(-.45, mood.y); p.y += .0088 * aMove.w * brow; p.x -= s * .0034 * aMove.w * max(0., -brow);
  }
  // The skin under a collar keeps out of its way: the same opening the garment was cut with, wear.y wide and wear.z deep.
  float a1 = p.y - 1.336, a2 = p.z + .020, f1 = -a1 * .4226 + a2 * .9063, h1 = a1 * .9063 + a2 * .4226, r1 = length(vec2(p.x, f1 * 1.06)), way = atan(abs(p.x), f1);
  float hole = wear.y + .016 * (1. - smoothstep(0., 1.1, way)) * step(.08, wear.z), bottom = -mix(wear.z, .013, smoothstep(1.45, 2.5, way)), under = max(r1 - hole, bottom - h1);
  p -= n * .030 * smoothstep(-.001, .013, under) * (1. - smoothstep(.030, .045, h1));
}
#endif
`;
/** What is worn beneath something else is left out where nobody can ever see it, so that it can't look out of a fold: trousers above the hem of a shirt (but not where an open coat shows them), a shirt under a vest, the inside of trousers where they turn over at the hip, and arms well inside their sleeves. */
const THIN = 'if (vThere < 1. && fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))) >= vThere) discard; ';
export const hidden = (kind: Kind) => THIN + (kind === 'cloth' ? 'if (vRest.y > vCover.x && vRest.y < vCover.y && abs(vRest.x) < .27 || vCover.z > .5 && !gl_FrontFacing && vRest.y > .66) discard;' : kind === 'limb' ? `if (vRest.y > .69 && dot(vec2(abs(vRest.x) - .152, vRest.y - 1.29), vec2(${ALONG[0].toFixed(5)}, ${ALONG[1].toFixed(5)})) < vCover.x) discard;` : '');
const PASS_VERTEX = /* glsl */`
uniform sampler2D uSpill; uniform vec4 uBounds; uniform float uNightSpill; varying vec3 vWorldAt, vRest; varying vec4 vTint; varying vec3 vLook; flat out float vThere; flat out int vWho; flat out float vZone; flat out vec3 vCover;
`;
const HEAD = /* glsl */`
/** A smooth step down from one to nothing between a and the smaller b. */
float fall(float a, float b, float x) { return 1. - smoothstep(b, a, x); }
uniform highp sampler2D uPeople; varying vec3 vWorldAt, vRest; varying vec4 vTint; varying vec3 vLook; flat in float vThere; flat in int vWho; flat in float vZone; flat in vec3 vCover;
float fRough = .85, fMetal = 0., fSheen = 0., fCoat = 0., fHeight = 0., fSkin = 0.; vec3 fF0 = vec3(.04), fAlbedo = vec3(0.);
vec4 told(int x) { return texelFetch(uPeople, ivec2(x, vWho), 0); }
/** How high the hair begins, going round the head from the forehead: the same line it was shaped with (tools/people/hair.mjs). */
float lineAt(float s) { return 63. + dot(max(vec4(0.), s - vec4(0.00, 0.35, 0.60, 0.85)), vec4(-5.71, -22.29, -20.00, -81.41)) + dot(max(vec4(0.), s - vec4(1.02, 1.12, 1.20, 1.28)), vec4(-150.59, 130.00, 225.00, 225.00)) + dot(max(vec4(0.), s - vec4(1.36, 1.50, 1.72, 1.92)), vec4(-200.00, -109.09, -80.91, -76.67)) + dot(max(vec4(0.), s - vec4(2.10, 2.35, 2.70, 9.00)), vec4(78.67, 62.29, 23.49, 0.00)); }
`;
/** Skin all over: a little redder where the blood is near, finely mottled, and never quite one colour. */
const SKIN = /* glsl */`
  fSkin = 1.; fRough = .52; vec3 bare = diffuseColor.rgb; float px = length(fwidth(vRest)); vec4 fine = texture2D(uNap, vRest.xy * 5.3 + vRest.z * vec2(3.1, 2.3)), wide = texture2D(uNap, vRest.xy * 1.1 + vRest.z);
  diffuseColor.rgb *= mix(vec3(1.), vec3(1.03, .975, .96), (wide.r - .4) * .5) * (1. + (fine.g - .5) * .04 * (1. - smoothstep(.0008, .004, px))); fHeight = fine.g * .00007 * (1. - smoothstep(.0006, .0022, px));
`;
const LIMB = /* glsl */`${SKIN}
  { vec2 o = vec2(abs(vRest.x) - .152, vRest.y - 1.29); float t = dot(o, vec2(${ALONG[0].toFixed(5)}, ${ALONG[1].toFixed(5)})) - .528, w = vRest.z + .012, arm = step(.69, vRest.y); if (t > 0.) { t /= ${HAND.toFixed(2)}; w /= ${HAND.toFixed(2)}; }
    // Knuckles, fingertips and knees; then the nails.
    float warm = arm * max(.7 * exp(-pow((t - .090) / .012, 2.)), .8 * smoothstep(.135, .175, t)) + (1. - arm) * .5 * exp(-pow((vRest.y - .456) / .05, 2.)); diffuseColor.rgb *= mix(vec3(1.), vec3(1.05, .87, .83), warm);
    if (arm > .5 && t > .070) {
      // Where this point is on a hand of ordinary size, in millimetres; then the nail of each finger, and the thumb's.
      float u = dot(o, vec2(${OUT[0].toFixed(5)}, ${OUT[1].toFixed(5)})) / ${(HAND * .001).toFixed(4)}; t *= 1000.; w *= 1000.; vec2 q = vec2(9.);
      if (u > -9.) { ${[[25.8, 87, 67, 8.7, .055, .1], [8.7, 91, 74, 9, .012, .12], [-8.5, 88.5, 68, 8.6, -.03, .15], [-24.6, 81, 54, 7.7, -.085, .19]].map(([v, t, long, r, fan, curl]) => `if (u > ${(-long * curl * .9 - 1).toFixed(1)} && abs(w - ${(v + fan * long).toFixed(2)}) < 8.) q = vec2((t - ${(t + long * .955 + 1.2).toFixed(2)}) / 7.6, (w - ${(v + fan * long * .96).toFixed(2)}) / ${(r * .69).toFixed(2)});`).join(' ')} }
      vec3 h = vec3(t, u, w) - vec3(90.2, -25.6, 62.3); if (length(h) < 16. && dot(h, vec3(-.52, .02, .85)) > 1.) q = vec2(dot(h, vec3(.86, -.15, .49)) / 8.2, dot(h, vec3(.13, .99, .06)) / 6.8);
      q = abs(q); float d = pow(pow(q.x, 3.2) + pow(q.y, 3.2), .3125), nail = (1. - smoothstep(.92, 1.04, d)); diffuseColor.rgb *= 1. - .16 * (1. - smoothstep(1.02, 1.2, d)) * (1. - nail); diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.07, .97, .95) + vec3(.045, .032, .032), nail);
    } }
`;
/** Large, clear eyes: a wide iris that is dark at its rim and lit from below, under the shade of the lid. */
const EYES = /* glsl */`
  if (vZone > .5 && vZone < 1.5) {
    fSkin = 0.; vec4 own = told(${SHAPE + 3}), mood = told(${SHAPE + 1}); float s = f.x < 0. ? -1. : 1.; vec3 o = f - vec3(s * 34.5, 0., 60.), ahead = normalize(vec3(mood.z * .62 + s * .045, mood.w * .7 + .02, 1.)), side = normalize(cross(vec3(0., 1., 0.), ahead)), top = cross(ahead, side);
    vec2 e = vec2(dot(o, side), dot(o, top)); float r = length(e), aa = fwidth(r) + .08, ang = atan(e.y, e.x); vec3 iris = own.w < .5 ? vec3(.235, .100, .036) : own.w < 1.5 ? vec3(.330, .190, .060) : own.w < 2.5 ? vec3(.150, .260, .115) : vec3(.130, .300, .440);
    iris *= .88 + .12 * sin(ang * 17. + 2. * sin(ang * 5.)) * smoothstep(5., 8., r); iris *= .62 + 1.05 * fall(5., -10., e.y); iris *= 1. - .80 * smoothstep(8.6, 12., r); iris *= 1. - .45 * fall(8.4, 5.4, r);
    vec3 white = vec3(.83, .80, .775) * (1. - .16 * smoothstep(12., 23., abs(f.x - s * 34.5))); white = mix(white, vec3(.72, .42, .37), .50 * smoothstep(18.5, 22.5, (s * 34.5 - f.x) * s));
    vec3 c = mix(iris, vec3(.004), 1. - smoothstep(5.2 - aa, 5.2 + aa, r)); c = mix(c, white, smoothstep(12.4 - aa, 12.4 + aa, r));
    // The upper lid and its lashes keep the light off the top of the eye.
    float u = clamp((abs(f.x) - 34.5) / 22.4, -1., 1.), lidAt = 13.8 * pow(max(0., 1. - u * u), .52) * (1. + .04 * u) + u * 1.8; c *= mix(.42, 1., smoothstep(-.5, 6.5, lidAt - f.y)); diffuseColor.rgb = c; fRough = .06; fCoat = 1.;
    // A window's worth of light, always a little above the middle, and its echo below.
    vec2 g = e - vec2(-4.4, 5.2); fGlint = (1. - smoothstep(2.5 - aa, 2.9 + aa, length(g * vec2(1., .88)))) + .26 * (1. - smoothstep(1., 2.4, length(e - vec2(4.6, -5.4))));
  } else if (vZone > 1.5) { diffuseColor.rgb = mix(vec3(.012, .008, .006), diffuseColor.rgb * .25, .3); fRough = .6; fSkin = 0.; }
`;
/** The face, in the head's own millimetres from between the eyes: the same shapes it was modelled with (tools/people/head.mjs). */
const FACE = /* glsl */`
  vec3 f = (vRest - ${AT}) * (1000. / ${BIG}); ${SKIN} float ax = abs(f.x), front = smoothstep(25., 60., f.z), mm = length(fwidth(f.xy)) + .05;
  if (vZone < .5) {
    vec4 own = told(${SHAPE + 3}), shape = told(${SHAPE}), mood = told(${SHAPE + 1}); float man = shape.x; vec3 hairs = told(${TINT + 1}).rgb;
    // ---- warm cheeks, nose and ears ----
    vec2 c0 = vec2((ax - 45.) / 18., (f.y + 33.) / 14.); vec3 n0 = vec3(f.x, f.y + 27., f.z - 104.) / vec3(11., 10., 13.); float cheek = exp(-dot(c0, c0)) * front, nose = exp(-dot(n0, n0)), ear = smoothstep(79., 84., ax) * smoothstep(-36., -24., f.y) * step(f.y, 24.);
    diffuseColor.rgb *= mix(vec3(1.), vec3(1.08, .76, .72), clamp(cheek * (.46 + .5 * own.z) + nose * .46 + ear * .55 + .10 * front * smoothstep(-95., -80., -abs(f.y + 86.) - 78.), 0., 1.));
    float over = smoothstep(9., 14., f.y) * fall(25., 17., f.y) * exp(-pow((ax - 35.) / 20., 2.)) * front; diffuseColor.rgb *= mix(vec3(1.), vec3(.90, .77, .76), over * .30);
    vec2 hole = vec2((ax - 4.8 - man * .8) / 2.5, (f.y + 34.6 + man * 3.4) / 1.6); diffuseColor.rgb *= mix(vec3(1.), vec3(.50, .29, .26), exp(-dot(hole, hole)) * front);
    // ---- lips, and behind them the teeth and the tongue ----
    float u = min(1., ax / 24.), line = -60. + 2.6 * u * u - .4 * exp(-pow(ax / 5., 2.)), up = .4 + 4.2 * pow(max(0., 1. - u * u), .9) - .7 * exp(-pow(ax / 4., 2.)), low = .4 + 6. * pow(max(0., 1. - u * u), .8), y = f.y - line, ahead = step(50., f.z);
    float lip = smoothstep(-low - .7, -low + .7, y) * (1. - smoothstep(up - .7, up + .7, y)) * fall(24.5, 21., ax) * ahead; vec3 rose = bare * mix(vec3(.88, .47, .44), vec3(.92, .68, .64), man) * (y > 0. ? .88 : 1.); diffuseColor.rgb = mix(diffuseColor.rgb, rose, lip * mix(.95, .72, man)); fRough = mix(fRough, .30, lip);
    float gape = clamp(shape.w * 5., 0., 1.), seam = (1. - smoothstep(.35, 1. + mm * .5, abs(y))) * fall(26., 23., ax) * ahead; diffuseColor.rgb = mix(diffuseColor.rgb, bare * vec3(.36, .15, .13), seam * .88 * (1. - gape));
    vec3 within = mix(vec3(.075, .014, .014), vec3(.46, .13, .12), fall(-.50, -.90, y) * fall(16., 9., ax)); within = mix(within, vec3(.82, .79, .73), smoothstep(-.34, -.22, y) * fall(20.5, 18., ax)); diffuseColor.rgb = mix(diffuseColor.rgb, within, gape * smoothstep(-1.35, -1.1, y) * fall(.62, .42, y) * fall(23.8, 22., ax) * ahead);
    // ---- brows: one clean stroke each ----
    float b = (ax - 11.5) / 45., arch = 29.4 + 4.4 * smoothstep(-.05, .55, b) - 6.4 * smoothstep(.52, 1.08, b) + own.y * 1.4, half_ = mix(mix(2.7, 4.0, man), 1.1, smoothstep(.35, 1.05, b)) * (.85 + .4 * own.x) * mix(.62, 1., smoothstep(-.02, .24, b)), v = (f.y - arch) / half_, edge = smoothstep(-.03, .03 + mm * .02, b) * (1. - smoothstep(.95, 1.03, b)) * (1. - smoothstep(.80 - mm * .08, 1.05 + mm * .08, abs(v)));
    diffuseColor.rgb = mix(diffuseColor.rgb, hairs * mix(.55, .82, smoothstep(.0, .12, hairs.g)) * (.94 + .12 * fine.b), edge * front * .94);
    // ---- the line of the lashes and the fold above the lid ----
    float w = clamp((ax - 34.5) / 22.4, -1.02, 1.02), c = max(0., 1. - w * w), lidUp = 13.8 * pow(c, .52) * (1. + .04 * w) + w * 1.8, lidLow = -13. * pow(c, .64) * (1. + .08 * w) + w * 1.8, rim = step(abs(ax - 34.5), 23.6) * step(40., f.z); float upper = rim * (1. - smoothstep(1.1, 2.6, abs(f.y - lidUp - 1.))), lower = rim * (1. - smoothstep(.3, 1.4, abs(f.y - lidLow + .4)));
    diffuseColor.rgb *= 1. - upper * mix(.90, .74, man) - lower * .30; float crease = rim * (1. - smoothstep(.3, 1.5, abs(f.y - lidUp - 6.2 - w))) * c; diffuseColor.rgb *= 1. - .20 * crease;
    // ---- a shadow of beard, or the beard itself ----
    float beard = fall(-34., -52., f.y + .30 * (ax - 30.)) * smoothstep(-122., -100., f.y) * smoothstep(2., 26., f.z) * (1. - lip) * fall(-30., -44., f.y) * smoothstep(1.4, 2.6, length(vec2(ax * .36, f.y + 73.)) * .5); diffuseColor.rgb = mix(diffuseColor.rgb, mix(diffuseColor.rgb * vec3(.88, .86, .87), hairs * .80, own.y > .6 ? .94 : .10), beard * man * own.x * (.82 + .25 * fine.g)); fRough = mix(fRough, .75, beard * man * own.x);
    // Hair grows out of the skin along the hairline rather than stopping at an edge.
    float way = atan(ax, f.z + 8.), rise = f.y - lineAt(way) + (fine.g - .5) * 3., scalp = smoothstep(-6., 3., rise) * (1. - smoothstep(80., 82., ax)); diffuseColor.rgb = mix(diffuseColor.rgb, hairs * (.60 + .20 * fine.b), scalp * .92); fRough = mix(fRough, .7, scalp);
    fRough = mix(fRough, .40, nose * .6 + .5 * exp(-dot(vec2(f.x / 24., (f.y - 46.) / 18.), vec2(f.x / 24., (f.y - 46.) / 18.))));
  }
  ${EYES}
`;
const HAIR = /* glsl */`
  float px = length(fwidth(vRest)); vec4 fine = texture2D(uNap, vec2(atan(vRest.x, vRest.z - .01) * 1.9, vRest.y * .55) + vRest.xz * .7); float lock = vLook.y; diffuseColor.rgb *= .80 + .34 * lock; diffuseColor.rgb *= 1. + (fine.b - .5) * .22 * (1. - smoothstep(.001, .006, px)); fRough = .42 + .10 * fine.b; fSheen = .4; fHeight = fine.b * .0003 * (1. - smoothstep(.0006, .003, px));
`;
/** Cloth, leather, metal and rubber, told apart by the colour's own mark. */
const CLOTH = /* glsl */`
  float kind = floor(vTint.a + .5), px = length(fwidth(vRest)), see = 1. - smoothstep(.0009, .0034, px); vec3 p = vRest; vec4 cloud = texture2D(uNap, p.xy * 1.7 + p.zx * 1.3 + vLook.z), fine = texture2D(uNap, p.xy * 9. + p.zx * 7.); vec3 col = diffuseColor.rgb;
  // Round the body or the limb, and down it.
  float round_ = (abs(p.x) > .17 && p.y > .72 ? (p.z * .9 + (abs(p.x) * ${(-ALONG[1]).toFixed(4)} + p.y * ${ALONG[0].toFixed(4)})) : p.x + p.z * sign(p.x + .0001) * .8), down = p.y + (abs(p.x) > .17 && p.y > .72 ? -abs(p.x) * .8 : 0.);
  if (kind < .5) { fRough = .5; fSkin = 1.; }
  else if (kind < 1.5) { col *= .95 + .10 * cloud.r + .06 * (fine.g - .5) * see; fRough = .92; fSheen = .35; fHeight = .00022 * fine.g * see; }
  else if (kind < 2.5) { float w = sin(round_ * 3900.) * sin(down * 3900.); col *= .95 + .10 * cloud.r + .04 * w * (1. - smoothstep(.0003, .0009, px)); fRough = .82; fSheen = .25; fHeight = .0002 * fine.g * see; }
  else if (kind < 3.5) { float near_ = 1. - smoothstep(.00022, .00055, px), twill = .5 + .5 * sin((round_ + down) * 2600.) * near_; col *= .86 + .22 * cloud.r + .22 * (fine.g - .5) * see + .10 * (twill - .5); col = mix(col, col * 1.28 + .012, smoothstep(.45, .8, cloud.r) * .30); fRough = .88; fSheen = .2; fHeight = .00025 * twill * see; }
  else if (kind < 4.5) { float c = round_ * 300., r = down * 340. + .45 * abs(fract(c) - .5) * 2.; float loop = sin(3.14159 * fract(c)) * (.55 + .45 * sin(r * 6.2832)); float s2 = 1. - smoothstep(.0005, .0013, px); col *= .90 + .10 * cloud.r + (.18 * loop - .09) * s2; fRough = .97; fSheen = .6; fHeight = .0007 * loop * s2; }
  else if (kind < 5.5) { col *= .96 + .08 * cloud.r; fRough = .46; fSheen = .12; fHeight = .0005 * cloud.r + .0001 * fine.g * see; }
  else if (kind < 6.5) { col *= .93 + .12 * cloud.r; fRough = .66 + .06 * cloud.r; fHeight = .00010 * fine.g * see; }
  else if (kind < 7.5) { fMetal = 1.; fRough = .30; }
  else if (kind < 8.5) { fRough = .72; col *= .95 + .10 * fine.g; }
  else if (kind < 9.5) { float w = sin(round_ * 3300.) * sin(down * 3300.); col *= .92 + .14 * cloud.r + .05 * w * (1. - smoothstep(.0003, .0010, px)) + .06 * (fine.g - .5) * see; fRough = .86; fSheen = .15; fHeight = .0002 * fine.g * see; }
  else if (kind < 10.5) { fRough = .5; fSheen = .4; }
  else if (kind < 11.5) { col *= .84 + .20 * cloud.r + .24 * (fine.g - .5) * see; fRough = .98; fSheen = .75; fHeight = .0005 * fine.g * see; }
  else if (kind < 12.5) { fRough = .08; fCoat = 1.; }
  else { float w = sin((round_ + down) * 1500.) * sin((round_ - down) * 1500.); col *= .86 + .18 * cloud.r + .07 * w * (1. - smoothstep(.0005, .0018, px)) + .22 * (fine.g - .5) * see; fRough = .96; fSheen = .5; }
  diffuseColor.rgb = col;
`;
/** Light goes a little way into skin: it creeps past the edge of a shadow, red first, and glows at the rim. In the shade it keeps its own warmth and does not go grey. */
const GLOW = /* glsl */`
  if (fSkin > .5) { vec3 cool = reflectedLight.indirectDiffuse / max(fAlbedo, vec3(.02)), deep = mix(fAlbedo, fAlbedo * fAlbedo / max(dot(fAlbedo, vec3(.3, .6, .1)), .05), .10 + .45 * smoothstep(.10, .55, fAlbedo.r));
    outgoingLight += (dot(cool, vec3(.3, .6, .1)) * vec3(1.24, 1.08, 1.) * deep - reflectedLight.indirectDiffuse) * .72; }
  if (fSkin > .5) { vec3 view = normalize(vViewPosition), sun = normalize((viewMatrix * vec4(uLookSun.xyz, 0.)).xyz); float nl = dot(normal, sun), away = 1. - .8 * roomed(roomLocal(vWorldAt));
    outgoingLight += fAlbedo * vec3(.34, .10, .055) * smoothstep(-.45, .10, nl) * (1. - smoothstep(.10, .60, nl)) * uLookSun.w * away; outgoingLight += uLookRim * fAlbedo * pow(1. - max(0., dot(normal, view)), 3.) * .35 * (.25 + .75 * uLookSun.w) * away; }
  outgoingLight += vec3(1., .98, .94) * fGlint * (.30 + .55 * uLookSun.w);
  outgoingLight += diffuseColor.rgb * vec3(1., .80, .53) * vLook.x;
`;
type Kind = 'face' | 'limb' | 'hair' | 'cloth';
/** A material for one crowd: its people are in its own table. */
export function peopleMaterial(kind: Kind, table: { value: THREE.Texture | null }, ink?: THREE.Material) {
  const m = new THREE.MeshLambertMaterial({ side: kind === 'hair' || kind === 'cloth' ? THREE.DoubleSide : THREE.FrontSide }); (m as THREE.MeshLambertMaterial & { defines: Record<string, number> }).defines = { [kind.toUpperCase()]: 1 };
  m.onBeforeCompile = (shader, renderer) => {
    ink?.onBeforeCompile(shader, renderer); Object.assign(shader.uniforms, lampSpill, { uPeople: table });
    shader.vertexShader = shader.vertexShader.replace('#include <common>', `#include <common>\n${READ}${FEEL}${PASS_VERTEX}`).replace('#include <beginnormal_vertex>', PLACE).replace('#include <begin_vertex>', `vec3 transformed = set; vec4 tint = told(who, ${TINT} + int(aMark.x));
  vWorldAt = (modelMatrix * vec4(set, 1.)).xyz; vRest = rest; vTint = tint; vWho = who; vThere = told(who, ${SHAPE + 7}).x; vZone = aMark.w; vCover = covered(who); vLook = vec3(0., aMark.y / 255., told(who, ${SHAPE + 3}).y * 7.); if (uNightSpill > 0.) vLook.x = uNightSpill * texture2D(uSpill, (base.xz - uBounds.xy) * uBounds.zw).r; vLit = max(0., aLit.w);`)
      .replace('#include <project_vertex>', '#include <project_vertex>\nif (aRow < 0.) gl_Position = vec4(2., 2., 2., 1.); else { float apart = under(who, rest) * (1. + .05 * length(mvPosition.xyz));\n#ifdef FACE\n apart = min(apart, .008 + .055 * max(0., dot(vNormal, normalize(-mvPosition.xyz))));\n#endif\n if (apart > 0.) { vec4 off = projectionMatrix * vec4(mvPosition.xyz * (1. + apart / length(mvPosition.xyz)), 1.); gl_Position.z = off.z / off.w * gl_Position.w; } }');
    shader.vertexShader = shader.vertexShader.replace('flat out float vZone; flat out vec3 vCover;', 'flat out float vZone; flat out vec3 vCover; varying float vLit;');
    const paint = hidden(kind) + (kind === 'face' ? FACE : kind === 'limb' ? LIMB : kind === 'hair' ? HAIR : CLOTH);
    if (ink) { shader.fragmentShader = shader.fragmentShader.replace('#include <common>', `#include <common>\nuniform sampler2D uNap;\n${HEAD} varying float vLit; float fGlint = 0.;`).replace('#include <color_fragment>', `diffuseColor.rgb = vTint.rgb; ${paint} diffuseColor.rgb *= .45 + .55 * vLit;`); return; }
    finish(shader, `diffuseColor.rgb = vTint.rgb; ${paint} diffuseColor.rgb *= mix(vec3(.34, .30, .30), vec3(1.), vLit);`, `${HEAD} varying float vLit; float fGlint = 0.;`, BUMP, 'mix(.35, 1., vLit)');
    shader.fragmentShader = shader.fragmentShader.replace('#include <opaque_fragment>', `${GLOW}\n#include <opaque_fragment>`);
  };
  m.customProgramCacheKey = () => `people-${kind}${ink ? '-ink-' + ink.customProgramCacheKey() : ''}`; return m;
}
/** The same people, for the shadows they throw. */
export function peopleShadow(table: { value: THREE.Texture | null }) {
  const m = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking }); m.side = THREE.DoubleSide;
  m.onBeforeCompile = shader => { shader.uniforms.uPeople = table; shader.vertexShader = shader.vertexShader.replace('#include <common>', `#include <common>\n${READ}`).replace('#include <beginnormal_vertex>', '').replace('#include <begin_vertex>', `${PLACE} vec3 transformed = set;`); };
  m.customProgramCacheKey = () => 'people-shadow'; return m;
}
