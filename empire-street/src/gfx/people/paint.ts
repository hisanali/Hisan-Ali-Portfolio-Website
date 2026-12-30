// How people are drawn: points carried by their bones, faces and eyes painted from where a point lies on
// the head, hair in strands, and cloth with the weave, sheen and weight of what it is made of.
import * as THREE from 'three';
import { BUMP, finish } from '../finish';
import { lampSpill } from '../night';
import { ALONG, BONES } from './frame';

export const WIDTH = 128, ROOT = BONES * 2, TINT = 96, SHAPE = 116;
/** What a colour is the colour of. */
export const enum Stuff { skin, jersey, woven, denim, knit, shell, leather, metal, rubber, canvas, hair, wool, glass, tweed }

const READ = /* glsl */`
uniform highp sampler2D uPeople; attribute float aRow; attribute vec4 aBone, aShare, aMark, aLit;
vec4 told(int row, int x) { return texelFetch(uPeople, ivec2(x, row), 0); }
/** A smooth step down from one to nothing between a and the smaller b. */
float fall(float a, float b, float x) { return 1. - smoothstep(b, a, x); }
/** How much further away than it is a piece is taken to be when it is decided what hides what (m), so that whatever is worn over it always covers it. The picture of the piece itself stays where it was. */
float under(int row, vec3 q) {
  vec4 tuck = told(row, ${SHAPE + 6}); float scarf = step(.5, tuck.w), over = tuck.w - scarf, top = .005 + over + .035 * scarf * smoothstep(1.22, 1.30, q.y), front = over > .02 && q.z > 0. ? fall(.990, .965, q.y) : 0.;
#ifdef FACE
  return (top + .008) * fall(1.375, 1.345, q.y);
#elif defined(LIMB)
  if (q.y > .69) return (top + .012) * fall(.50, .44, dot(vec2(abs(q.x) - .152, q.y - 1.29), vec2(${ALONG[0].toFixed(5)}, ${ALONG[1].toFixed(5)})));
  return .014 + .030 * smoothstep(.15, .30, q.y);
#elif defined(CLOTH)
  if (aMark.x < 1.5) return 0.;
  if (aMark.x < 4.5) return top + .045 * front + (tuck.y > .1 ? .014 * fall(tuck.y + .004, tuck.y - .010, q.y) : 0.);
  if (aMark.x < 7.5) return .055 * front + (tuck.x > .1 ? .024 * smoothstep(.22, .45, q.y) + .030 * smoothstep(tuck.x - .14, tuck.x - .03, q.y) : 0.);
  if (aMark.x < 10.5) return .008 * smoothstep(.055, .085, q.y);
#endif
  return 0.;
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
  if (p.z > 0. && p.y > 1.05 && p.y < 1.32) { float k = mix(.16, .76, shape.x) * smoothstep(0., .055, p.z), h = swell(p.xy); n.xy += k * n.z / .004 * vec2(swell(p.xy + vec2(.004, 0.)) - h, swell(p.xy + vec2(0., .004)) - h); n = normalize(n); p.z -= h * k; }
#ifdef LIMB
  if (p.y > .69) { vec2 along = vec2(${ALONG[0].toFixed(5)}, ${ALONG[1].toFixed(5)}), o = vec2(abs(p.x) - .152, p.y - 1.29); float t = dot(o, along), k = mix(.5, 1., smoothstep(wear.x - .040, wear.x - .010, t)); vec2 line = along * t + vec2(.152, 1.29); vec3 mid = vec3(line.x * sign(p.x), line.y, -.012); p = mix(mid, p, k); }
  else { float top = told(row, ${SHAPE + 6}).z; if (p.y < top) p = mix(vec3(sign(p.x) * .096, max(p.y, .07), -.012), p, mix(.55, 1., smoothstep(top - .035, top - .008, p.y))); }
#endif
#ifdef HAIR
  vec4 brim = told(row, ${SHAPE + 4});
  if (brim.w > .5) { float over = p.y - brim.x - brim.y * p.z, k = smoothstep(-.012, .004, over); vec3 c = vec3(0., 1.507, -.002), e = (p - c) / brim.z / vec3(.0800, .0840, .0985); float l = length(e); if (l > 1.) p = mix(p, c + (p - c) / l, k); }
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
  vec4 shape = told(row, ${SHAPE}), mood = told(row, ${SHAPE + 1}), own = told(row, ${SHAPE + 5}), wear = told(row, ${SHAPE + 2}); vec3 f = p - vec3(0., 1.488, .010); float zone = aMark.w;
  if (zone < .5) {
    p += aMan.xyz * .000125 * shape.x;
    // Nobody has quite the same jaw, cheeks, nose or chin.
    float jaw = fall(-.035, -.075, f.y) * smoothstep(-.125, -.10, f.y), cheek = exp(-pow((f.y + .034) / .022, 2.)), front = smoothstep(.03, .07, f.z), nose = front * fall(.021, .009, abs(f.x)) * smoothstep(-.056, -.044, f.y) * fall(.004, -.018, f.y);
    p.x *= 1. + .075 * own.x * jaw + .035 * own.y * cheek; p.z += .0042 * own.z * nose; p.x *= 1. + .13 * own.w * nose; p.y -= .005 * own.y * fall(-.078, -.105, f.y) * step(-.13, f.y);
  }
  if (zone != 1.) {
    float s = f.x < 0. ? -1. : 1., turn = aMove.x * shape.z; vec3 c = vec3(s * .0314, 1.488, .076), o = p - c; float a = cos(turn), b = sin(turn); if (turn != 0.) { p.y = c.y + o.y * a - o.z * b; p.z = c.z + o.y * b + o.z * a; n.yz = vec2(n.y * a - n.z * b, n.y * b + n.z * a); }
    p += vec3(0., -.0170, -.0050) * aMove.y * shape.w; p += vec3(s * .0034, .0048, -.0016) * aMove.z * mood.x; float brow = max(-.45, mood.y); p.y += .0052 * aMove.w * brow; p.x -= s * .0022 * aMove.w * max(0., -brow);
  }
  // The skin under a collar keeps out of its way: the same opening the garment was cut with, wear.y wide and wear.z deep.
  float a1 = p.y - 1.336, a2 = p.z + .020, f1 = -a1 * .4226 + a2 * .9063, h1 = a1 * .9063 + a2 * .4226, r1 = length(vec2(p.x, f1 * 1.06)), way = atan(abs(p.x), f1);
  float hole = wear.y + .016 * (1. - smoothstep(0., 1.1, way)) * step(.08, wear.z), bottom = -mix(wear.z, .013, smoothstep(1.45, 2.5, way)), under = max(r1 - hole, bottom - h1);
  p -= n * .030 * smoothstep(-.001, .013, under) * (1. - smoothstep(.030, .045, h1));
}
#endif
`;
const PASS_VERTEX = /* glsl */`
uniform sampler2D uSpill; uniform vec4 uBounds; uniform float uNightSpill; varying vec3 vWorldAt, vRest; varying vec4 vTint; varying vec3 vLook; flat out int vWho; flat out float vZone;
`;
const HEAD = /* glsl */`
/** A smooth step down from one to nothing between a and the smaller b. */
float fall(float a, float b, float x) { return 1. - smoothstep(b, a, x); }
uniform highp sampler2D uPeople; varying vec3 vWorldAt, vRest; varying vec4 vTint; varying vec3 vLook; flat in int vWho; flat in float vZone;
float fRough = .85, fMetal = 0., fSheen = 0., fCoat = 0., fHeight = 0., fSkin = 0.; vec3 fF0 = vec3(.04), fAlbedo = vec3(0.);
vec4 told(int x) { return texelFetch(uPeople, ivec2(x, vWho), 0); }
/** How high the hair begins, going round the head from the forehead: the same line it was shaped with (tools/people/hair.mjs). */
float lineAt(float s) { return 63. + dot(max(vec4(0.), s - vec4(0.00, 0.35, 0.60, 0.85)), vec4(-5.71, -22.29, -20.00, -81.41)) + dot(max(vec4(0.), s - vec4(1.02, 1.12, 1.20, 1.28)), vec4(-150.59, 130.00, 225.00, 225.00)) + dot(max(vec4(0.), s - vec4(1.36, 1.50, 1.72, 1.92)), vec4(-200.00, -109.09, -80.91, -76.67)) + dot(max(vec4(0.), s - vec4(2.10, 2.35, 2.70, 9.00)), vec4(78.67, 62.29, 23.49, 0.00)); }
`;
/** Skin all over: a little redder where the blood is near, finely mottled, and never quite one colour. */
const SKIN = /* glsl */`
  fSkin = 1.; fRough = .52; vec3 bare = diffuseColor.rgb; float px = length(fwidth(vRest)); vec4 fine = texture2D(uNap, vRest.xy * 5.3 + vRest.z * vec2(3.1, 2.3)), wide = texture2D(uNap, vRest.xy * 1.1 + vRest.z);
  diffuseColor.rgb *= mix(vec3(1.), vec3(1.05, .965, .945), (wide.r - .4) * .8) * (1. + (fine.g - .5) * .10 * (1. - smoothstep(.0008, .004, px))); fHeight = fine.g * .00007 * (1. - smoothstep(.0006, .0022, px));
`;
const LIMB = /* glsl */`${SKIN}
  { vec2 o = vec2(abs(vRest.x) - .152, vRest.y - 1.29); float t = dot(o, vec2(${ALONG[0].toFixed(5)}, ${ALONG[1].toFixed(5)})) - .528, w = vRest.z + .012, arm = step(.69, vRest.y);
    // Knuckles, fingertips and knees; then the nails.
    float warm = arm * max(.7 * exp(-pow((t - .090) / .012, 2.)), .8 * smoothstep(.135, .175, t)) + (1. - arm) * .5 * exp(-pow((vRest.y - .456) / .05, 2.)); diffuseColor.rgb *= mix(vec3(1.), vec3(1.05, .87, .83), warm); }
`;
const EYES = /* glsl */`
  if (vZone > .5 && vZone < 1.5) {
    fSkin = 0.; vec4 own = told(${SHAPE + 3}), mood = told(${SHAPE + 1}), shape = told(${SHAPE}); float s = f.x < 0. ? -1. : 1.; vec3 ball = normalize(f - vec3(s * 31.4, 0., 66.)), ahead = normalize(vec3(mood.z + s * .035, mood.w, 1.)), side = normalize(cross(vec3(0., 1., 0.), ahead)), top = cross(ahead, side);
    vec2 e = vec2(dot(ball, side), dot(ball, top)) * 13.6; float r = length(e), aa = fwidth(r) + .05, ang = atan(e.y, e.x); vec3 iris = own.w < .5 ? vec3(.115, .050, .020) : own.w < 1.5 ? vec3(.205, .115, .040) : own.w < 2.5 ? vec3(.115, .150, .070) : vec3(.120, .205, .270);
    float ray = .72 + .28 * sin(ang * 23. + 2. * sin(ang * 7.)) * smoothstep(1.8, 4., r); iris *= ray * (.80 + .75 * fall(3.2, 1.9, r)) * (1. + .5 * fall(0., -5., e.y)); iris *= 1. - .72 * smoothstep(4.6, 6.0, r);
    vec3 white = vec3(.74, .69, .655) * (1. - .18 * smoothstep(7., 13., abs(f.x - s * 31.4))); white = mix(white, vec3(.60, .33, .28), .55 * smoothstep(12.5, 15.5, (s * 31.4 - f.x) * s));
    vec3 c = mix(iris, vec3(.004), 1. - smoothstep(2.15 - aa, 2.15 + aa, r)); c = mix(c, white, smoothstep(6.05 - aa, 6.05 + aa, r));
    // The upper lid and its lashes keep the light off the top of the eye.
    float u = clamp((abs(f.x) - 31.4) / 16., -1., 1.), lidAt = 8.4 * pow(max(0., 1. - u * u), .58) + u * 1.5; c *= mix(.48, 1., smoothstep(0., 4.2, lidAt - f.y)); diffuseColor.rgb = c; fRough = .07; fCoat = 1.;
    // A window's worth of light, always a little above the middle.
    vec2 g = e - vec2(-1.9, 2.3); fGlint = (1. - smoothstep(.75, 1.25, length(g * vec2(1., .85)))) * .85 + .16 * (1. - smoothstep(.5, 1.6, length(e - vec2(1.8, -2.4))));
  } else if (vZone > 1.5) { diffuseColor.rgb = mix(vec3(.012, .008, .006), diffuseColor.rgb * .25, .3); fRough = .6; fSkin = 0.; }
`;
const FACE = /* glsl */`
  vec3 f = (vRest - vec3(0., 1.488, .010)) * 1000.; ${SKIN} float ax = abs(f.x), front = smoothstep(25., 60., f.z), mm = length(fwidth(f.xy)) + .05;
  if (vZone < .5) {
    vec4 own = told(${SHAPE + 3}), shape = told(${SHAPE}), mood = told(${SHAPE + 1}); float man = shape.x; vec3 hairs = told(${TINT + 1}).rgb;
    // ---- where the blood shows, and where it does not ----
    float cheek = exp(-dot(vec2((ax - 41.) / 17., (f.y + 35.) / 14.), vec2((ax - 41.) / 17., (f.y + 35.) / 14.))) * front, nose = exp(-dot(vec3(f.x, f.y + 38., f.z - 100.) / vec3(10., 9., 12.), vec3(f.x, f.y + 38., f.z - 100.) / vec3(10., 9., 12.))), ear = smoothstep(68., 76., ax) * smoothstep(-32., -20., f.y) * step(f.y, 24.);
    diffuseColor.rgb *= mix(vec3(1.), vec3(1.07, .80, .77), clamp(cheek * (.38 + .5 * own.z) + nose * .42 + ear * .5 + .10 * front * smoothstep(-95., -80., -abs(f.y + 88.) - 78.), 0., 1.));
    float under = exp(-pow((f.y + 12.5) / 5., 2.)) * exp(-pow((ax - 29.) / 13., 2.)) * front, over = smoothstep(4., 9., f.y) * fall(17., 11., f.y) * exp(-pow((ax - 33.) / 14., 2.)) * front; diffuseColor.rgb *= mix(vec3(1.), vec3(.86, .77, .79), under * .50 + over * .16);
    vec2 hole = vec2((ax - 7.2 - man * .6) / 3.1, (f.y + 46.6) / 1.9); diffuseColor.rgb *= mix(vec3(1.), vec3(.20, .11, .10), exp(-dot(hole, hole)) * front);
    // ---- lips ----
    float u = min(1., ax / 24.), line = -66. + 1.2 * u * u - .9 * exp(-pow(ax / 5., 2.)), full = pow(max(0., 1. - u * u), .75), up = .6 + 8.6 * full - 1.6 * exp(-pow(ax / 3.6, 2.)), low = .6 + 10.4 * pow(max(0., 1. - u * u), .6), y = f.y - line;
    float lip = smoothstep(-low - .9, -low + 1.1, y) * (1. - smoothstep(up - 1.1, up + .9, y)) * fall(25.5, 22., ax) * step(50., f.z); vec3 rose = bare * mix(vec3(.80, .46, .44), vec3(.86, .63, .60), man) * (y > 0. ? .86 : 1.) * (.94 + .10 * sin(f.x * 3.1 + sin(f.x * 1.3) * 2.)); diffuseColor.rgb = mix(diffuseColor.rgb, rose, lip * mix(.92, .62, man)); fRough = mix(fRough, .34, lip);
    float seam = 1. - smoothstep(.25, .95 + mm * .5, abs(y)); diffuseColor.rgb = mix(diffuseColor.rgb, mix(bare * vec3(.30, .13, .12), vec3(.045, .012, .010), clamp(shape.w * 3., 0., 1.)), seam * fall(26., 23., ax) * step(50., f.z) * (.80 + .2 * shape.w));
    // ---- brows: short hairs lying outward ----
    float b = (ax - 12.5) / 38., arch = 17.4 + 4.2 * smoothstep(-.05, .64, b) - 5.4 * smoothstep(.62, 1.06, b) + own.y * 1.2, half_ = mix(mix(2.3, 3.2, man), .9, smoothstep(.35, 1.05, b)) * (.85 + .4 * own.x) * mix(.45, 1., smoothstep(-.04, .26, b)), v = (f.y - arch) / half_, edge = smoothstep(-.05, .16, b) * (1. - smoothstep(.93, 1.04, b)) * (1. - smoothstep(.55, 1.15, abs(v)));
    float strands = .5 + .5 * sin((f.y * .72 - ax * mix(-.35, .75, smoothstep(0., .8, b))) * 7.4 + fine.b * 9.); strands = mix(strands, .55, smoothstep(.16, .5, mm)); diffuseColor.rgb = mix(diffuseColor.rgb, hairs * mix(.55, .8, smoothstep(.0, .12, hairs.g)), edge * front * (.60 + .26 * strands)); 
    // ---- the line of the lashes ----
    float w = clamp((ax - 31.4) / 16., -1.02, 1.02), c = max(0., 1. - w * w), lidUp = 8.4 * pow(c, .58) * (1. - .05 * w) + w * 1.5, lidLow = -6. * pow(c, .72) * (1. + .18 * w) + w * 1.5, rim = step(abs(ax - 31.4), 17.) * step(40., f.z); float upper = rim * (1. - smoothstep(.5, 1.9, abs(f.y - lidUp - .5))), lower = rim * (1. - smoothstep(.2, 1.1, abs(f.y - lidLow + .3)));
    diffuseColor.rgb *= 1. - upper * mix(.80, .62, man) - lower * .30; float crease = rim * (1. - smoothstep(.3, 1.3, abs(f.y - lidUp - 4.6 - w * .6))) * c; diffuseColor.rgb *= 1. - .22 * crease;
    // ---- a shadow of beard, or the beard itself ----
    float beard = fall(-34., -58., f.y + .28 * (ax - 30.)) * smoothstep(-128., -104., f.y) * smoothstep(2., 26., f.z) * (1. - lip) * (1. - (1. - smoothstep(9., 15., ax)) * fall(-76., -80., f.y) * smoothstep(-88., -84., f.y) * .5); beard *= fall(-20., -44., f.y); float stub = texture2D(uNap, f.xy * .021 + f.z * .013).g; diffuseColor.rgb = mix(diffuseColor.rgb, mix(diffuseColor.rgb * vec3(.80, .80, .83), hairs * .75, own.y > .6 ? .8 : .22), beard * man * own.x * (.55 + .75 * stub)); fRough = mix(fRough, .75, beard * man * own.x);
    // Hair grows out of the skin along the hairline rather than stopping at an edge.
    float way = atan(ax, f.z + 7.), rise = f.y - lineAt(way) + (fine.g - .5) * 5., scalp = smoothstep(-7., 3., rise) * (1. - smoothstep(72., 76., ax)); diffuseColor.rgb = mix(diffuseColor.rgb, hairs * (.55 + .35 * fine.b), scalp * .90); fRough = mix(fRough, .7, scalp);
    fRough = mix(fRough, .43, nose * .6 + .5 * exp(-dot(vec2(f.x / 24., (f.y - 40.) / 18.), vec2(f.x / 24., (f.y - 40.) / 18.))));
  }
  ${EYES}
`;
const HAIR = /* glsl */`
  float px = length(fwidth(vRest)); vec4 fine = texture2D(uNap, vec2(atan(vRest.x, vRest.z - .01) * 1.9, vRest.y * .55) + vRest.xz * .7); float lock = vLook.y; diffuseColor.rgb *= .62 + .62 * lock; diffuseColor.rgb *= 1. + (fine.b - .5) * .55 * (1. - smoothstep(.001, .006, px)); fRough = .46 + .16 * fine.b; fSheen = .55; fHeight = fine.b * .0006 * (1. - smoothstep(.0006, .003, px));
`;
/** Cloth, leather, metal and rubber, told apart by the colour's own mark. */
const CLOTH = /* glsl */`
  float kind = floor(vTint.a + .5), px = length(fwidth(vRest)), see = 1. - smoothstep(.0009, .0034, px); vec3 p = vRest; vec4 cloud = texture2D(uNap, p.xy * 1.7 + p.zx * 1.3 + vLook.z), fine = texture2D(uNap, p.xy * 9. + p.zx * 7.); vec3 col = diffuseColor.rgb;
  // Round the body or the limb, and down it.
  float round_ = (abs(p.x) > .17 && p.y > .72 ? (p.z * .9 + (abs(p.x) * ${(-ALONG[1]).toFixed(4)} + p.y * ${ALONG[0].toFixed(4)})) : p.x + p.z * sign(p.x + .0001) * .8), down = p.y + (abs(p.x) > .17 && p.y > .72 ? -abs(p.x) * .8 : 0.);
  if (kind < .5) { fRough = .5; fSkin = 1.; }
  else if (kind < 1.5) { col *= .95 + .10 * cloud.r + .06 * (fine.g - .5) * see; fRough = .92; fSheen = .35; fHeight = .00022 * fine.g * see; }
  else if (kind < 2.5) { float w = sin(round_ * 3900.) * sin(down * 3900.); col *= .95 + .10 * cloud.r + .04 * w * (1. - smoothstep(.0003, .0009, px)); fRough = .82; fSheen = .25; fHeight = .0002 * fine.g * see; }
  else if (kind < 3.5) { float twill = .5 + .5 * sin((round_ + down) * 2600.); col *= .86 + .22 * cloud.r + .22 * (fine.g - .5) * see + .10 * (twill - .5) * (1. - smoothstep(.0004, .0014, px)); col = mix(col, col * 1.28 + .012, smoothstep(.45, .8, cloud.r) * .30); fRough = .88; fSheen = .2; fHeight = .00025 * twill * see; }
  else if (kind < 4.5) { float c = round_ * 300., r = down * 340. + .45 * abs(fract(c) - .5) * 2.; float loop = sin(3.14159 * fract(c)) * (.55 + .45 * sin(r * 6.2832)); float s2 = 1. - smoothstep(.0005, .0013, px); col *= .90 + .10 * cloud.r + (.18 * loop - .09) * s2; fRough = .97; fSheen = .6; fHeight = .0007 * loop * s2; }
  else if (kind < 5.5) { col *= .96 + .08 * cloud.r; fRough = .46; fSheen = .12; fHeight = .0005 * cloud.r + .0001 * fine.g * see; }
  else if (kind < 6.5) { col *= .86 + .24 * cloud.r; fRough = .46 + .15 * cloud.r; fHeight = .00014 * fine.g * see; }
  else if (kind < 7.5) { fMetal = 1.; fRough = .30; }
  else if (kind < 8.5) { fRough = .72; col *= .95 + .10 * fine.g; }
  else if (kind < 9.5) { float w = sin(round_ * 3300.) * sin(down * 3300.); col *= .92 + .14 * cloud.r + .05 * w * (1. - smoothstep(.0003, .0010, px)) + .06 * (fine.g - .5) * see; fRough = .86; fSheen = .15; fHeight = .0002 * fine.g * see; }
  else if (kind < 10.5) { fRough = .5; fSheen = .4; }
  else if (kind < 11.5) { col *= .84 + .20 * cloud.r + .24 * (fine.g - .5) * see; fRough = .98; fSheen = .75; fHeight = .0005 * fine.g * see; }
  else if (kind < 12.5) { fRough = .08; fCoat = 1.; }
  else { float w = sin((round_ + down) * 1500.) * sin((round_ - down) * 1500.); col *= .86 + .18 * cloud.r + .07 * w * (1. - smoothstep(.0005, .0018, px)) + .22 * (fine.g - .5) * see; fRough = .96; fSheen = .5; }
  diffuseColor.rgb = col;
`;
/** Light goes a little way into skin: it creeps past the edge of a shadow, red first, and glows at the rim. */
const GLOW = /* glsl */`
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
  vWorldAt = (modelMatrix * vec4(set, 1.)).xyz; vRest = rest; vTint = tint; vWho = who; vZone = aMark.w; vLook = vec3(0., aMark.y / 255., told(who, ${SHAPE + 3}).y * 7.); if (uNightSpill > 0.) vLook.x = uNightSpill * texture2D(uSpill, (base.xz - uBounds.xy) * uBounds.zw).r; vLit = max(0., aLit.w);`)
      .replace('#include <project_vertex>', '#include <project_vertex>\nif (aRow < 0.) gl_Position = vec4(2., 2., 2., 1.); else { float apart = under(who, rest) * (1. + .05 * length(mvPosition.xyz)); if (apart > 0.) { vec4 off = projectionMatrix * vec4(mvPosition.xyz * (1. + apart / length(mvPosition.xyz)), 1.); gl_Position.z = off.z / off.w * gl_Position.w; } }');
    shader.vertexShader = shader.vertexShader.replace('flat out float vZone;', 'flat out float vZone; varying float vLit;');
    const paint = kind === 'face' ? FACE : kind === 'limb' ? LIMB : kind === 'hair' ? HAIR : CLOTH;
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
