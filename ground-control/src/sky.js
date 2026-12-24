// Sky, sun and the four times of day. Each time has a photographed sky from Poly Haven (CC0, assets/ASSETS.md):
// one picture is the sky you see, a small HDR copy lights the scene and fills the reflections, and the sun light
// stands where the photograph's sun is. A painted gradient dome stands in until the photograph arrives.
import { Mesh, SphereGeometry, ShaderMaterial, BackSide, Color, Vector3, PMREMGenerator, Scene, SpotLight, PointLight, TextureLoader, SRGBColorSpace, NoColorSpace, LinearFilter, RepeatWrapping, ClampToEdgeWrapping, EquirectangularReflectionMapping } from 'three';
import { HDRLoader } from 'three/examples/jsm/loaders/HDRLoader.js';
import PHOTO from './sky.json' with { type: 'json' };
import { LOW } from './quality.js';
import { materials } from './materials.js';

// sun: direction to the sun (+X east, +Y up, +Z south). The apron faces north, so the afternoon sun comes over the sea side.
export const TIMES = {
  dawn: { envPhoto: 0.5, label: '06:10 dawn', sun: [0.86, 0.17, -0.33], sunCol: 0xffc7a0, sunI: 2.6, sky: 0xc3cfe8, ground: 0x7d7672, hemi: 0.5, top: 0x466fb4, horizon: 0xf3bfa3, fog: 0xe2c4b8, exposure: 0.95, glow: 0.7, night: 0.25, env: 0.6 },
  day: { envPhoto: 0.8, label: '12:30 midday', sun: [0.22, 0.93, 0.3], sunCol: 0xfff5e4, sunI: 3.3, sky: 0xcfe2ff, ground: 0x9a927f, hemi: 0.8, top: 0x2c6cc2, horizon: 0xc4dbea, fog: 0xc6dae8, exposure: 0.74, glow: 0.2, night: 0, env: 0.8 },
  gold: { envPhoto: 0.5, label: '17:20 golden hour', sun: [-0.86, 0.27, 0.36], sunCol: 0xffb469, sunI: 3.6, sky: 0xd9c9c0, ground: 0x7a7468, hemi: 0.42, top: 0x3f6fb0, horizon: 0xf7c98f, fog: 0xe8c9a2, exposure: 0.95, glow: 0.6, night: 0.15, env: 0.55 },
  night: { envPhoto: 0.9, label: '21:40 night', sun: [0.38, 0.72, -0.5], sunCol: 0x8fa6d8, sunI: 0.22, sky: 0x364666, ground: 0x15171d, hemi: 0.5, top: 0x050915, horizon: 0x1b2438, fog: 0x121826, exposure: 1.0, glow: 1, night: 1, env: 0.5 }
};
export const ORDER = ['day', 'gold', 'night', 'dawn'];

const dome = () => new ShaderMaterial({ side: BackSide, depthTest: false, depthWrite: false, fog: false,
  uniforms: { top: { value: new Color() }, horizon: { value: new Color() }, ground: { value: new Color() }, sunCol: { value: new Color() }, sunDir: { value: new Vector3() }, night: { value: 0 }, map: { value: null }, photo: { value: 0 } },
  vertexShader: 'varying vec3 vDir; void main(){ vDir = position; vec4 p = modelViewMatrix * vec4(position, 0.); gl_Position = projectionMatrix * vec4(p.xyz, 1.); }',
  fragmentShader: `uniform vec3 top, horizon, ground, sunCol, sunDir; uniform float night, photo; uniform sampler2D map; varying vec3 vDir;
float h3(vec3 p){ p = fract(p * 0.3183099 + 0.1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
void main(){ vec3 d = normalize(vDir); float h = max(d.y, 0.);
  vec3 mid = mix(horizon, top, 0.5) * 1.12; vec3 c = h < 0.18 ? mix(horizon, mid, smoothstep(0., 0.18, h)) : mix(mid, top, smoothstep(0.18, 0.75, h)); if (d.y < 0.) c = mix(horizon, ground, min(1., -d.y * 8.));
  float s = max(dot(d, sunDir), 0.); c += sunCol * (smoothstep(0.9994, 0.9997, s) * 6. + pow(s, 48.) * 0.45 + pow(s, 6.) * 0.12) * step(-0.02, d.y);
  vec3 g = floor(d * 520.); c += night * step(0.9992, h3(g)) * (0.3 + h3(g + 7.)) * smoothstep(0.02, 0.25, d.y);
  if (photo > 0.) { vec2 uv = vec2(atan(d.z, d.x) * 0.15915494 + 0.5, asin(clamp(d.y, -1., 1.)) * 0.31830989 + 0.5);
    c = pow(texture2D(map, uv).rgb, vec3(2.2)) * 4.; if (night < 0.5) c += sunCol * (smoothstep(0.99965, 0.9999, s) * 60. + pow(s, 900.) * 3.) * step(-0.01, d.y); }
  gl_FragColor = vec4(c, 1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}` });

export function createSky(renderer, scene, sun, hemi, masts, room, base = 'assets/sky/') {
  const mat = dome(), mesh = new Mesh(new SphereGeometry(50, 24, 12), mat); mesh.renderOrder = -1000; mesh.frustumCulled = false; scene.add(mesh);
  const envScene = new Scene(), envMesh = new Mesh(mesh.geometry, mat); envScene.add(envMesh);
  const pmrem = LOW ? null : new PMREMGenerator(renderer); let env = null;
  // apron floodlights on the two masts and a lamp in the crew room
  const spots = masts.map(([x, z]) => { const s = new SpotLight(0xffe2b8, 0, 150, 1.1, 0.8, 1.5); s.position.set(x, 25, z - 0.5); s.target.position.set(x + (x < 140 ? 16 : -16), 0, z - 30); scene.add(s, s.target); return s; });
  const lamp = new PointLight(0xfff0dc, 0, 22, 1.4); lamp.position.set(room[0], room[1], room[2]); scene.add(lamp);
  const dir = new Vector3(), state = { name: '', dir, time: null, photo: false }, loaded = {}, tex = new TextureLoader(), hdr = new HDRLoader();
  // the photographed sky for one time of day, fetched the first time that time is shown
  const fetchSky = name => loaded[name] || (loaded[name] = Promise.all([
    new Promise((ok, no) => tex.load(base + name + '-bg.webp', t => { t.colorSpace = NoColorSpace; t.wrapS = RepeatWrapping; t.wrapT = ClampToEdgeWrapping; t.minFilter = LinearFilter; t.generateMipmaps = false; ok(t); }, undefined, no)),
    LOW ? null : new Promise((ok, no) => hdr.load(base + name + '-env.hdr', t => { t.mapping = EquirectangularReflectionMapping; const e = pmrem.fromEquirectangular(t); t.dispose(); ok(e.texture); }, undefined, no))]));
  const show = (name, [bg, env]) => { if (state.name !== name) return; const t = state.time, u = mat.uniforms, P = PHOTO[name]; u.map.value = bg; u.photo.value = 1; state.photo = true;
    scene.fog.color.setRGB(P.horizon[0], P.horizon[1], P.horizon[2]); if (env) { scene.environment = env; scene.environmentIntensity = t.envPhoto; hemi.intensity = t.hemi * 0.25; sun.intensity = t.sunI * 1.25; } };
  state.set = name => {
    const t = TIMES[name] || TIMES.gold; state.name = name = TIMES[name] ? name : 'gold'; state.time = t; dir.set(...t.sun).normalize();
    const el = PHOTO[name] && PHOTO[name].el; if (el != null) { const e = el * Math.PI / 180, l = Math.hypot(t.sun[0], t.sun[2]); dir.set(t.sun[0] / l * Math.cos(e), Math.sin(e), t.sun[2] / l * Math.cos(e)); } // the photograph's sun height
    mat.uniforms.photo.value = 0; state.photo = false;
    const u = mat.uniforms; u.top.value.set(t.top); u.horizon.value.set(t.horizon); u.ground.value.set(t.ground).multiplyScalar(0.6); u.sunCol.value.set(t.sunCol).multiplyScalar(t.night === 1 ? 0.5 : 1); u.sunDir.value.copy(dir); u.night.value = t.night === 1 ? 1 : 0;
    sun.color.set(t.sunCol); sun.intensity = t.sunI; hemi.color.set(t.sky); hemi.groundColor.set(t.ground); hemi.intensity = t.hemi * (LOW ? 2.6 : 1);
    scene.fog.color.set(t.fog); if (scene.background) scene.background.set(t.fog); renderer.toneMappingExposure = t.exposure;
    for (const s of spots) s.intensity = t.night * 520; lamp.intensity = 14 + t.night * 26;
    materials.glow.color.setScalar(0.35 + t.glow * 0.65); if (!LOW) { materials.glass.emissiveIntensity = t.night * 0.45; materials.glass.opacity = 0.62 - t.night * 0.12; }
    if (pmrem) { if (env) env.dispose(); env = pmrem.fromScene(envScene, 0, 0.1, 100); scene.environment = env.texture; scene.environmentIntensity = t.env; }
    if (state.stream) fetchSky(name).then(r => show(name, r), e => console.warn('Sky photograph did not load; the painted sky stays.', e));
  };
  state.follow = camera => mesh.position.copy(camera.position);
  state.stream = false; state.start = () => { state.stream = true; return fetchSky(state.name).then(r => { show(state.name, r); return 1; }); }; // called once the player has control
  return state;
}
