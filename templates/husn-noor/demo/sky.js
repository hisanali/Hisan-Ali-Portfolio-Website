// Husn Al Noor: the sky, from golden hour through dusk to a night of stars, and the light it casts.
import { THREE, lerp, clamp } from '/templates/husn-noor/demo/kit.js';

// direction towards the sun: low in the west-south-west
export const SUN = new THREE.Vector3(-0.8, 0.4, 0.46).normalize();

export const SKY_FS = `
uniform vec3 uSun; uniform float uNight; uniform float uEnv;
varying vec3 vDir;
float hash(vec3 p){ p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
vec3 grade(vec3 a, vec3 b, vec3 c, float t){ return t < 0.55 ? mix(a, b, t / 0.55) : mix(b, c, (t - 0.55) / 0.45); }
void main(){
  vec3 d = normalize(vDir);
  float h = d.y, t = uNight;
  float sd = max(dot(d, normalize(vec3(uSun.x, 0.0, uSun.z))), 0.0);
  float sunUp = dot(d, uSun);
  vec3 zen = grade(vec3(.16,.3,.58), vec3(.13,.15,.36), vec3(.018,.03,.085), t);
  vec3 hzS = grade(vec3(1.0,.62,.34), vec3(.98,.5,.3), vec3(.08,.1,.2), t);
  vec3 hzA = grade(vec3(.95,.72,.52), vec3(.5,.36,.52), vec3(.05,.075,.17), t);
  vec3 hz = mix(hzA, hzS, pow(sd, 2.2));
  float k = pow(clamp(1.0 - max(h, 0.0), 0.0, 1.0), mix(4.5, 6.0, t));
  vec3 c = mix(zen, hz, k);
  // belt of pink opposite the sunset
  c += vec3(.35,.16,.24) * smoothstep(.55,1.,1.-sd) * exp(-abs(h - .06) * 14.) * (1. - abs(t - .55) * 1.8) * step(.2, t);
  // the sun and its haze
  float sunVis = 1.0 - smoothstep(0.2, 0.45, t);
  c += vec3(1.0,.72,.42) * pow(max(sunUp, 0.0), 8.0) * .55 * sunVis;
  c += vec3(1.0,.62,.32) * pow(max(sunUp, 0.0), 64.0) * .9 * sunVis;
  c += vec3(1.4,1.2,.95) * smoothstep(.9994,.9997, sunUp) * 6.0 * sunVis * (1. - uEnv);
  c += vec3(.95,.45,.25) * pow(sd, 6.0) * exp(-max(h,0.) * 9.) * .5 * smoothstep(.2,.55,t) * (1.-smoothstep(.75,1.,t));
  // stars
  if (t > 0.6 && h > 0.0 && uEnv < 0.5) {
    vec3 q = d * 260.0, id = floor(q), f = fract(q) - .5;
    float r = hash(id);
    float s = smoothstep(.985, 1., r) * smoothstep(.2, .02, length(f)) * smoothstep(0., .25, h);
    c += vec3(.9,.92,1.) * s * (0.6 + 1.6 * fract(r * 91.7)) * smoothstep(.6, 1., t);
    // a faint band of the galaxy
    float band = exp(-pow(dot(d, normalize(vec3(.3,.55,-.78))), 2.) * 18.);
    c += vec3(.07,.08,.12) * band * smoothstep(.75,1.,t);
  }
  // below the horizon: the haze of the plain
  vec3 low = grade(vec3(.78,.62,.46), vec3(.33,.24,.3), vec3(.035,.04,.07), t);
  c = mix(c, low, smoothstep(0.0, -0.08, h));
  gl_FragColor = vec4(c, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

export function createSky() {
  const U = { uSun: { value: SUN.clone() }, uNight: { value: 0 }, uEnv: { value: 0 } };
  const mat = new THREE.ShaderMaterial({
    uniforms: U, side: THREE.BackSide, depthWrite: false, fog: false,
    vertexShader: 'varying vec3 vDir; void main(){ vDir = position; vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.); gl_Position = p.xyww; }',
    fragmentShader: SKY_FS,
  });
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(100, 48, 24), mat);
  mesh.frustumCulled = false; mesh.renderOrder = -10; mesh.name = 'sky';
  return { mesh, U };
}

// fog and light colours across the day
const C = (h) => new THREE.Color(h);
const KEYS = {
  fog: [C(0xe0b48a), C(0x7a5868), C(0x0c1124)],
  sun: [C(0xffa45c), C(0xff7a4c), C(0x8aa4ff)],
  hemiS: [C(0x7d9ccc), C(0x5c64a0), C(0x2a3a70)],
  hemiG: [C(0xa86c44), C(0x5a3e42), C(0x16120f)],
};
const tmp = new THREE.Color();
export function tint(key, t, out) {
  const k = KEYS[key];
  if (t < 0.55) return out.copy(k[0]).lerp(k[1], t / 0.55);
  return out.copy(k[1]).lerp(k[2], (t - 0.55) / 0.45);
}
export const sunPower = (t) => (t < 0.55 ? lerp(4.4, 0.9, t / 0.55) : lerp(0.9, 0.32, clamp((t - 0.55) / 0.3, 0, 1)));
export const hemiPower = (t) => (t < 0.55 ? lerp(0.85, 0.7, t / 0.55) : lerp(0.7, 0.5, (t - 0.55) / 0.45));
export const fogDensity = (t) => (t < 0.55 ? lerp(0.0012, 0.0016, t / 0.55) : lerp(0.0016, 0.0013, (t - 0.55) / 0.45));
export { tmp as skyTmp };

// Environment maps baked from the sky, with a warm sand floor for bounce.
export function skyEnvs(renderer, sky) {
  const pm = new THREE.PMREMGenerator(renderer);
  const scene = new THREE.Scene();
  const dome = new THREE.Mesh(new THREE.SphereGeometry(50, 32, 16), sky.mesh.material);
  scene.add(dome);
  const floor = new THREE.Mesh(new THREE.CircleGeometry(48, 32), new THREE.MeshBasicMaterial({ color: 0xb08a60 }));
  floor.rotation.x = -Math.PI / 2; floor.position.y = -2; scene.add(floor);
  const out = [];
  sky.U.uEnv.value = 1;
  [[0, 0xb08a60, 0.9], [0.55, 0x4a3238, 0.5], [1, 0x0e0d12, 0.3]].forEach(([t, col, k]) => {
    sky.U.uNight.value = t; floor.material.color.setHex(col).multiplyScalar(k);
    out.push(pm.fromScene(scene, 0.03, 0.1, 100).texture);
  });
  sky.U.uEnv.value = 0; sky.U.uNight.value = 0;
  // a warm, lantern-lit room for the gallery: plaster walls, a bright doorway and lantern glows
  const room = new THREE.Scene(), bm = (c, k = 1) => new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), side: THREE.BackSide });
  room.add(new THREE.Mesh(new THREE.CylinderGeometry(6, 6, 5, 24, 1), [bm(0xd8c4a2, 0.34), bm(0x6a4a30, 0.22), bm(0xc8b08a, 0.28)]));
  const lamp = (x, y, z, s, c, k) => { const m = new THREE.Mesh(new THREE.SphereGeometry(s, 12, 8), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k) })); m.position.set(x, y, z); room.add(m); };
  lamp(-3, 1.2, -3, 0.5, 0xffb060, 9); lamp(3.5, 1.0, -2, 0.45, 0xffa850, 9); lamp(0, 2.0, 0.5, 0.55, 0xffc070, 7); lamp(-5.5, 0.6, 2, 0.9, 0xffd7a0, 6);
  out.push(pm.fromScene(room, 0.04, 0.1, 50).texture);
  pm.dispose();
  return { golden: out[0], dusk: out[1], night: out[2], room: out[3] };
}
