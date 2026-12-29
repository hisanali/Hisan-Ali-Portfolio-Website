import * as THREE from 'three';
import {around, nap} from './finish';

// The faces are painted, so an expression is made by moving the paint: every control below shifts where
// a point of the face looks up its colour. The iris is lifted out of the painting and set down again
// wherever the person is looking, the lids close over it, and the lips part on a mouth with teeth.

type Shader = THREE.WebGLProgramParametersWithUniforms;
/** What the two kinds of head share: `play` = gaze x, gaze y, lid, smile; `lips` = jaw, brow raise, brow inner, pucker. */
export const FACE_VERTEX = /* glsl */`
attribute vec4 play, lips; varying vec4 vPlay, vLips; varying vec3 vFaceAt;
`;
export const FACE_SPREAD = /* glsl */` vPlay = play; vLips = lips; vFaceAt = position; `;

interface Marks {
  /** GLSL for the offset in the picture that belongs to a small step `d` across the face. */
  step: string; base: string;
  /** Painted iris (left, right), middle of the eye opening (left, right), resting place of the iris. */
  irisL: string; irisR: string; eyeL: string; eyeR: string; restL: string; restR: string;
  iris: string; half: string; top: string; low: string; white: string;
  /** Mouth: middle, half width, rise at the corners. */
  mouth: string; wide: string; rise: string; skin: string; k: string; brow: string;
}
export const CAST_MARKS: Marks = {
  base: '((vec2(vWho.x, 887. - vWho.y) + p * vec2(700., 799.)) / vec2(1774., 887.))', step: '(d * vec2(700., 799.) / vec2(1774., 887.))',
  irisL: 'vec2(vMarks.x, .001)', irisR: 'vec2(vMarks.y, .001)', eyeL: 'vec2(vMarks.x - .007, 0.)', eyeR: 'vec2(vMarks.y + .006, 0.)', restL: 'vec2(vMarks.x, .001)', restR: 'vec2(vMarks.y, .001)',
  iris: '.0262', half: '.0465', top: '.0205', low: '.0205', white: 'vec2(ic.x + side * .036, ic.y - .002)',
  mouth: 'vec2(.007, vMarks.z)', wide: 'vMarks.w', rise: '.021', skin: 'vec2(0., -.056)', k: '1.', brow: '.066',
};
export const KIT_MARKS: Marks = {
  base: 'vMapUv', step: 'vec2((.969 * 1710. * d.x - .245 * 1720. * d.y) / 1536., (.245 * 1710. * d.x + .969 * 1720. * d.y) / 1024.)',
  irisL: 'vec2(-.0500, .0075)', irisR: 'vec2(.0555, .0066)', eyeL: 'vec2(-.0602, -.001)', eyeR: 'vec2(.0452, -.001)', restL: 'vec2(-.0565, .0066)', restR: 'vec2(.0478, .0062)',
  iris: '.0121', half: '.0240', top: '.0212', low: '.0058', white: 'vec2(ec.x - .0125, ec.y + .004)',
  mouth: 'vec2(.0105, -.1137)', wide: '.0365', rise: '.0052', skin: 'vec2(.001, -.026)', k: '.5', brow: '.046',
};

export function faceFragment(m: Marks) {
  return /* glsl */`
varying vec4 vPlay, vLips; varying vec3 vFaceAt;
vec2 gradX, gradY;
vec3 paintAt(vec2 base, vec2 d) { return textureGrad(map, base + ${m.step}, gradX, gradY).rgb; }
/** The painted face at p, with whatever it is feeling. */
vec3 facePaint(vec2 p) {
  const float k = ${m.k};
  vec2 base = ${m.base}, f = vec2(0.); gradX = dFdx(base); gradY = dFdy(base);
  float side = p.x < 0. ? -1. : 1., aa = fwidth(p.x) + .0002;
  // ---- brows: up together, or only the inner ends ----
  float bx = abs(p.x) / k, brow = (1. - smoothstep(.018 * k, .046 * k, abs(p.y - ${m.brow}))) * smoothstep(.004, .04, bx) * (1. - smoothstep(.15, .19, bx));
  float inner = 1. - smoothstep(.035, .13, bx);
  f.y -= brow * k * (.021 * vLips.y * (1. + .16 * side) + .021 * vLips.z * inner);
  f.x += brow * k * side * .012 * max(0., -vLips.z) * inner;
  // ---- mouth ----
  vec2 mc = ${m.mouth}; float wide = ${m.wide} * (1. - .30 * max(0., vLips.w) + .08 * max(0., -vLips.w)), u = (p.x - mc.x) / wide, au = min(1., abs(u));
  float curl = .0165 * k * vPlay.w * smoothstep(.15, 1., au) * (1. + .22 * side * step(.01, vPlay.w));
  float line = mc.y + ${m.rise} * au * au + curl, open = .046 * k * vLips.x * sqrt(max(0., 1. - u * u));
  float near = (1. - smoothstep(.02 * k, .062 * k, abs(p.y - mc.y - ${m.rise} * .5))) * (1. - smoothstep(1.05, 1.55, abs(u)));
  f.y -= curl * near;
  f.x += (p.x - mc.x) * near * (.40 * max(0., vLips.w) - .07 * max(0., -vLips.w));
  float under = line - open * .82, over = line + open * .18;
  f.y += open * .82 * step(p.y, line) * (1. - smoothstep(0., .085 * k, under - p.y));
  f.y -= open * .18 * step(line, p.y) * (1. - smoothstep(0., .03 * k, p.y - over));
  // ---- eyes ----
  vec2 ic = p.x < 0. ? ${m.irisL} : ${m.irisR}, ec = p.x < 0. ? ${m.eyeL} : ${m.eyeR}, home = p.x < 0. ? ${m.restL} : ${m.restR};
  float startled = max(0., -vPlay.z), shut = max(0., vPlay.z), about = 1. - smoothstep(.030 * k, .062 * k, length((p - ec) * vec2(.72, 1.1)));
  f.y -= (p.y - ec.y) * .26 * startled * about;
  vec2 q = p + f; vec3 c = paintAt(base, f);
  float t = (q.x - ec.x) / ${m.half}, bow = max(0., 1. - t * t), top = ec.y + ${m.top} * pow(bow, .62), low = ec.y - ${m.low} * pow(bow, .72);
  low += (.0065 * k * max(0., vPlay.w)) * bow;
  float within = smoothstep(-aa, aa, top - q.y) * smoothstep(-aa, aa, q.y - low) * (1. - smoothstep(.93, 1., abs(t)));
  if (within > 0.) {
    vec2 at = home + vec2(vPlay.x * .0155, vPlay.y * .0085) * k, d = q - at;
    vec3 white = paintAt(base, ${m.white} - p) * (1.02 - .30 * smoothstep(ec.y, top, q.y) - .18 * abs(t));
    vec3 ball = mix(c, white, (1. - smoothstep(${m.iris} * 1.10, ${m.iris} * 1.28, length(q - ic))));
    vec3 iris = paintAt(base, ic + vec2(d.x, min(d.y, .0142 * k)) - p);
    ball = mix(ball, iris * 1.08, 1. - smoothstep(${m.iris} * .97 - aa, ${m.iris} * .97 + aa, length(d)));
    // Wet: a second, softer light low on the ball and a thin line of moisture on the lower lid.
    ball += vec3(.10, .095, .085) * (1. - smoothstep(.0, .011 * k, length(d - vec2(-.009, -.010) * k)));
    ball += vec3(.13, .115, .10) * (1. - smoothstep(0., .0028 * k + aa, q.y - low));
    ball *= .62 + .38 * smoothstep(0., .007 * k, top - q.y);
    // The upper lid comes down over it, with its lashes along the edge.
    float edge = mix(top, low + .12 * (top - low), shut), lash = 1. - smoothstep(.0008 * k, .0036 * k + aa, abs(q.y - edge));
    vec3 lid = paintAt(base, ${m.skin} + vec2(q.x, ec.y + (q.y - ec.y) * .5) - p); lid *= .80 + .26 * smoothstep(top, low, q.y);
    float cover = smoothstep(-aa, aa, q.y - edge) * step(.004, shut);
    ball = mix(ball, lid, cover); ball *= 1. - .82 * lash * smoothstep(.004, .06, shut);
    c = mix(c, ball, within);
  }
  // ---- inside the mouth ----
  if (open > .0008 * k) {
    float v = (over - p.y) / max(.0001, over - under), inside = smoothstep(-aa, aa, over - p.y) * smoothstep(-aa, aa, p.y - under);
    vec3 dark = mix(vec3(.10, .022, .018), vec3(.36, .10, .085), smoothstep(.55, 1., v) * (1. - .5 * au));
    float tooth = smoothstep(.0, .0025 * k, over - p.y) * (1. - smoothstep(.0085 * k, .0105 * k, over - p.y)) * (1. - smoothstep(.62, .86, au));
    dark = mix(dark, vec3(.80, .74, .64) * (.93 + .07 * cos(u * 34.)), tooth * smoothstep(.10, .3, vLips.x));
    c = mix(c, dark, inside);
  }
  // ---- creases that come and go ----
  float crease = 0.;
  crease += .15 * max(0., vLips.y) * smoothstep(.4, 1., sin((p.y / k + .004 * cos(p.x / k * 21.)) * 260.)) * smoothstep(.10, .118, p.y / k) * (1. - smoothstep(.15, .172, p.y / k)) * (1. - smoothstep(.07, .13, bx));
  crease += .22 * max(0., -vLips.z) * (1. - smoothstep(.0015, .0065, abs(bx - .017))) * smoothstep(.035, .055, p.y / k) * (1. - smoothstep(.088, .108, p.y / k));
  float fold = abs(p.x - mc.x) - ${m.wide} * 1.16 - (p.y - mc.y) * -.42; crease += .20 * max(0., vPlay.w) * (1. - smoothstep(.002 * k, .0085 * k, abs(fold))) * smoothstep(-.012, .012, (p.y - mc.y) / k) * (1. - smoothstep(.045, .075, (p.y - mc.y) / k));
  c *= 1. - crease * vec3(.75, 1., 1.05);
  return c;
}`;
}

/** Skin lets light in: the edge of the shadow glows, pores break up a faint shine, and the outline catches the sky. */
export function skinLight(shader: Shader, flat: number, strength = '1.') {
  around.uNap.value ??= nap(); const { uNap, uLookSun, uLookGlow, uLookRim } = around; Object.assign(shader.uniforms, { uNap, uLookSun, uLookGlow, uLookRim });
  shader.fragmentShader = 'uniform sampler2D uNap; uniform vec4 uLookSun; uniform vec3 uLookGlow, uLookRim;\n' + shader.fragmentShader.replace('#include <opaque_fragment>', /* glsl */`{
    vec3 v = normalize(vViewPosition), sun = normalize((viewMatrix * vec4(uLookSun.xyz, 0.)).xyz);
    vec4 pore = texture2D(uNap, vFaceAt.xy * 6.5 + vFaceAt.z * 2.); float detail = 1. - smoothstep(.0015, .008, fwidth(vFaceAt.y));
    vec3 n = normalize(normal + (pore.g - .5) * .34 * detail * vec3(.7, 1., .2));
    float nl = dot(n, sun), day = uLookSun.w * ${strength};
    outgoingLight = mix(outgoingLight, diffuseColor.rgb, ${flat.toFixed(2)}); outgoingLight *= 1. + (pore.g - .5) * .10 * detail;
    outgoingLight += diffuseColor.rgb * vec3(.34, .085, .04) * smoothstep(-.42, .12, nl) * (1. - smoothstep(.12, .62, nl)) * day;
    float shine = pow(max(0., dot(n, normalize(v + sun))), 26.) * (.6 + .8 * pore.r), rim = pow(1. - max(0., dot(normal, v)), 4.);
    outgoingLight += uLookGlow * .085 * shine * day * smoothstep(-.05, .2, nl) + uLookRim * rim * .10 * (.25 + .75 * uLookSun.w);
  }
  #include <opaque_fragment>`);
}

let flesh: THREE.MeshLambertMaterial | undefined;
/** Hands, arms and legs, in the same skin as the faces. */
export function fleshMaterial() {
  if (flesh) return flesh; flesh = new THREE.MeshLambertMaterial({ vertexColors: true });
  flesh.onBeforeCompile = shader => {
    shader.vertexShader = 'varying vec3 vFaceAt;\n' + shader.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvFaceAt = position;');
    shader.fragmentShader = 'varying vec3 vFaceAt;\n' + shader.fragmentShader; skinLight(shader, .2);
    // A little redder at the knuckles and the ends of the fingers.
    shader.fragmentShader = shader.fragmentShader.replace('#include <color_fragment>', '#include <color_fragment>\n diffuseColor.rgb *= mix(vec3(1.), vec3(1.05, .90, .86), .7 * smoothstep(-.205, -.285, vFaceAt.y));');
  };
  flesh.customProgramCacheKey = () => 'flesh'; return flesh;
}
