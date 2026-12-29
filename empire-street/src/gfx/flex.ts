import * as THREE from 'three';

// Arms, legs, hands, hair and hems are still one shape each, but no longer stiff. Every person hands each
// part four numbers and the graphics chip does the bending: both halves of a limb give way round the joint
// so they meet in one line, fingers curl, and whatever hangs swings after the body that carries it.
export const FLEX = { none: 0, upper: 1, lower: 2, hand: 3, hang: 4 } as const;

const HEAD = /* glsl */`
attribute vec4 flex; varying float vCrease;
void bendLimb(inout vec3 at, inout vec3 n) {
  vCrease = 0.;
  if (flex.w < .5) return;
  if (flex.w < 2.5) {
    // y = where the joint is, z = how much longer than wide the part is drawn. The upper half bends to
    // meet the lower and the lower to meet the upper, each by half the angle, so they meet in one ring.
    bool upper = flex.w < 1.5; float r = max(.2, flex.z), h = (at.y - flex.y) * r, d = upper ? h : -h, k = 1. - smoothstep(0., .095, d);
    float a = flex.x * .5 * k * (upper ? 1. : -1.), s = sin(a), c = cos(a); vec2 q = vec2(h, at.z);
    // Cloth and flesh fill out the outside of the bend instead of thinning.
    float outer = smoothstep(-.01, .03, q.y * sign(flex.x)); q.y *= 1. + .13 * abs(flex.x) * k * (1. - outer) ;
    at.y = flex.y + (q.x * c - q.y * s) / r; at.z = q.x * s + q.y * c; n.yz = vec2(n.y * c - n.z * s, n.y * s + n.z * c);
    vCrease = min(1., abs(flex.x) * .55) * (1. - smoothstep(.0, .13, abs(d)));
  } else if (flex.w < 3.5) {
    // x = curl, y = knuckles, z = which way the palm faces. The thumb does less.
    float d = flex.y - at.y; if (d <= 0.) return;
    float thumb = smoothstep(.036, .044, at.z), a = flex.x * 2.3 * (1. - .55 * thumb) * (1. + .16 * sin(at.z * 90.)) * d / .085 * flex.z, s = sin(a), c = cos(a), r = abs(a) < .02 ? 0. : d / a;
    vec2 mid = abs(a) < .02 ? vec2(0., -d) : vec2(r * (1. - c), -r * s), off = vec2(at.x, 0.);
    at.x = mid.x + off.x * c; at.y = flex.y + mid.y + off.x * s; n.xy = vec2(n.x * c + n.y * -s, n.x * s + n.y * c);
  } else {
    // y = where it hangs from. Farther down it swings more, and trails a little behind itself.
    float k = clamp((flex.y - at.y) * 2.6, 0., 1.); k *= k;
    at.x += flex.x * k; at.z += flex.z * k; at.y += .5 * dot(flex.xz, flex.xz) * k;
  }
}
`;
/** The same material, able to bend. */
export function supple(base: THREE.Material, folds = false) {
  const m = base.clone();
  m.onBeforeCompile = (shader, renderer) => {
    base.onBeforeCompile(shader, renderer);
    shader.vertexShader = HEAD + shader.vertexShader.replace('#include <beginnormal_vertex>', '#include <beginnormal_vertex>\nvec3 flexed = position; bendLimb(flexed, objectNormal);').replace('#include <begin_vertex>', 'vec3 transformed = flexed;');
    if (folds) shader.fragmentShader = 'varying float vCrease;\n' + shader.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
      diffuseColor.rgb *= 1. - .30 * vCrease * smoothstep(.1, 1., sin(clothPos.y * 185. + 1.7 * sin(clothPos.x * 34. + clothPos.z * 21.)));`);
  };
  m.customProgramCacheKey = () => base.customProgramCacheKey() + (folds ? '-supple-folds' : '-supple');
  return m;
}
/** Shadows bend with the limb that throws them. */
export function suppleShadow() {
  const m = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking });
  m.onBeforeCompile = shader => { shader.vertexShader = HEAD + shader.vertexShader.replace('#include <begin_vertex>', 'vec3 transformed = position; { vec3 n = vec3(0., 1., 0.); bendLimb(transformed, n); }'); };
  return m;
}
