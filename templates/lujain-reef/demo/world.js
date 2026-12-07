// Lujain Reef: the world. Golden-hour sky, the sea (seen from above and from below), the island resort,
// the jetty and dive boat, the reef floor and the glass dome restaurant fourteen metres down.
import { THREE, clamp, lerp, sm, rng, fbm, noise2, merge, M, rbox, lathe, latheCaps, tube, taper, ctex, WU, OPTICS, patch, glowMat, glowSprite } from '/templates/lujain-reef/demo/kit.js';

/* ---------- layout (metres; the sea surface is y = 0) ---------- */
export const D = new THREE.Vector3(122, -15, -6);       // dome, on the sea floor
export const F = -14.4;                                  // restaurant deck
export const R = 6.8;                                    // glass radius
export const ENTRY = 0.35;                               // direction of the entrance corridor (radians)
export const SHAFT = new THREE.Vector3(D.x + Math.cos(ENTRY) * 10.2, 0, D.z + Math.sin(ENTRY) * 10.2);
export const JETTY = { x0: 30, x1: 80, z: 6, y: 1.25, w: 3 };
export const BOAT = new THREE.Vector3(73.5, 0, 10.6);

export const islandR = (th) => 34 + 4.5 * Math.sin(2 * th + 0.6) + 2.6 * Math.sin(3 * th + 2.1) + 1.4 * Math.sin(5 * th + 1.0);
export function height(x, z) {
  const r = Math.hypot(x, z), th = Math.atan2(z, x), d = r - islandR(th);
  let h;
  if (d < 0) {
    const t = -d;
    h = 1.05 * (1 - Math.exp(-t / 4.5)) + 2.3 * sm(9, 26, t) + sm(10, 24, t) * 1.3 * fbm(x * 0.035, z * 0.035, 3);
  } else {
    h = -1.25 * (1 - Math.exp(-d / 4)) - 1.0 * sm(6, 24, d);
    h += 0.4 * fbm(x * 0.09, z * 0.09, 3) * sm(2, 9, d) * (1 - sm(26, 34, d));
    h -= 12.75 * sm(25, 52, d);
    h += 1.7 * fbm(x * 0.05 + 3, z * 0.05, 3) * sm(23, 30, d) * (1 - sm(46, 58, d));
    h += 0.28 * Math.sin(x * 0.23 + z * 0.09 + 2 * noise2(x * 0.05, z * 0.05)) * sm(54, 66, d);
    h -= 22 * sm(140, 560, d);
  }
  // the shark channel to the north of the dome, and the open blue falling away to the east
  const zc = D.z - 13;
  const tr = sm(zc, zc - 12, z) * sm(86, 100, x) * (1 - sm(178, 210, x));
  h -= tr * (12.5 + 1.5 * noise2(x * 0.08, z * 0.08));
  h -= 6 * sm(D.x + 16, D.x + 64, x) * (1 - tr);
  // a level pad for the dome
  const dd = Math.hypot(x - D.x, z - D.z);
  h = lerp(h, D.y, 1 - sm(9.5, 15.5, dd));
  return h;
}

/* ---------- shared GLSL ---------- */
export const SKY = /* glsl */`
float lrHash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float lrNoise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(lrHash(i), lrHash(i + vec2(1.0, 0.0)), f.x), mix(lrHash(i + vec2(0.0, 1.0)), lrHash(i + vec2(1.0, 1.0)), f.x), f.y); }
vec3 lrSky(vec3 d, float withSun){
  d = normalize(d); float y = d.y, yy = max(y, 0.0), sd = dot(d, uSun), az = max(sd, 0.0);
  vec3 c = mix(vec3(1.0, 0.58, 0.36), vec3(0.34, 0.40, 0.66), smoothstep(0.0, 0.26, yy));
  c = mix(c, vec3(0.07, 0.15, 0.38), smoothstep(0.2, 0.85, yy));
  c = mix(c, vec3(1.2, 0.66, 0.34), pow(az, 3.0) * (1.0 - smoothstep(0.0, 0.45, yy)) * 0.75);
  c += vec3(1.0, 0.6, 0.28) * pow(az, 12.0) * 0.8 + vec3(1.0, 0.8, 0.55) * pow(az, 220.0) * 2.2;
  c += vec3(14.0, 10.0, 6.5) * smoothstep(0.99955, 0.99978, sd) * withSun;
  if (y > 0.008) {
    vec2 cp = d.xz / (y + 0.12) * 0.9;
    float n = lrNoise(cp * 1.1 + vec2(4.0, 1.0)) * 0.58 + lrNoise(cp * 2.3 + 3.0) * 0.3 + lrNoise(cp * 4.6) * 0.12;
    float cl = smoothstep(0.6, 0.85, n) * smoothstep(0.02, 0.14, y) * (1.0 - smoothstep(0.32, 0.62, y));
    vec3 cc = mix(vec3(0.62, 0.42, 0.52), vec3(1.35, 0.8, 0.5), pow(az, 2.0) * 0.85 + 0.15);
    c = mix(c, cc, cl * 0.8);
  }
  if (y < 0.0) c = mix(vec3(0.75, 0.48, 0.34), vec3(0.03, 0.15, 0.2), smoothstep(0.0, 0.1, -y));
  return c;
}
`;
const ISLAND_GLSL = /* glsl */`
float lrIslandR(float th){ return 34.0 + 4.5 * sin(2.0 * th + 0.6) + 2.6 * sin(3.0 * th + 2.1) + 1.4 * sin(5.0 * th + 1.0); }
`;

/* ---------- materials ---------- */
function std(color, o = {}, kind = 'wet') {
  return patch(new THREE.MeshStandardMaterial({ color, roughness: 0.8, metalness: 0, ...o }), { kind });
}

/* ---------- the camera path (shared with the film) ---------- */
// p, position, look-at, vertical field of view, rest (1 = the camera settles here)
export const KEYS = [
  [0.000, [196, 82, 150], [16, -6, -4], 33, 1],
  [0.085, [168, 56, 126], [30, -2, 0], 35, 0],
  [0.170, [126, 26, 70], [52, 0, 6], 38, 1],
  [0.240, [101, 10.5, 40], [70, 0.8, 9], 42, 0],
  [0.290, [90, 5.4, 25.5], [73, 0.9, 10], 46, 1],
  [0.335, [83.5, 2.3, 18.8], [74, -2.6, 9.5], 52, 0],
  [0.372, [81.6, -9.7, 12.8], [79.6, 6.0, 11.2], 74, 1],
  [0.410, [84.5, -6.9, 11.4], [84.5, -7.7, 7.4], 58, 0],
  [0.455, [83.0, -6.4, 12.0], [97, -10.8, 3], 56, 0],
  [0.520, [90.5, -8.6, 7.8], [106, -12.4, -1], 54, 1],
  [0.585, [98.5, -10.2, 4.2], [116, -12.6, -6], 52, 0],
  [0.670, [101.5, -10.6, 8.6], [D.x, -10.8, D.z - 1], 46, 1],
  [0.745, [112, -6.6, 13.5], [D.x, -12.5, D.z], 44, 0],
];
export const PLAN_P = 0.82;

/* ===================================================================================== */
export function buildWorld({ renderer, phone = false }) {
  const scene = new THREE.Scene();
  const R0 = rng(42);
  const anim = [];                 // things that move with time: fn(t, dt)
  const Q = phone ? 0.55 : 1;      // density factor

  /* ---------- environment maps ---------- */
  const pm = new THREE.PMREMGenerator(renderer);
  const skyMat = new THREE.ShaderMaterial({
    uniforms: { ...WU },
    vertexShader: 'varying vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0); gl_Position = p.xyww; }',
    fragmentShader: `varying vec3 vD;\n${OPTICS}\n${SKY}
      void main(){ vec3 d = normalize(vD); vec3 c;
        if (uCam.y < 0.0) c = lrWaterCol(d, -uCam.y + max(0.0, -d.y) * 22.0);
        else c = lrSky(d, 1.0);
        gl_FragColor = vec4(c, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
    side: THREE.BackSide, depthWrite: false, depthTest: false,
  });
  const sky = new THREE.Mesh(new THREE.SphereGeometry(100, 48, 24), skyMat);
  sky.renderOrder = -100; sky.frustumCulled = false; scene.add(sky);

  const envFrom = (fs) => {
    const s = new THREE.Scene();
    s.add(new THREE.Mesh(new THREE.SphereGeometry(50, 48, 24), new THREE.ShaderMaterial({
      uniforms: { ...WU, uC: { value: new THREE.Vector3(0, 5, 0) } }, side: THREE.BackSide,
      vertexShader: 'varying vec3 vD; void main(){ vD = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: `varying vec3 vD;\n${OPTICS}\n${SKY}\nvoid main(){ vec3 d = normalize(vD); ${fs} gl_FragColor = vec4(c, 1.0); }`,
    })));
    return pm.fromScene(s, 0.02, 0.1, 100).texture;
  };
  const skyEnv = envFrom('vec3 c = d.y > 0.0 ? lrSky(d, 0.0) : mix(vec3(0.05, 0.3, 0.34), vec3(0.02, 0.12, 0.18), smoothstep(0.0, 0.5, -d.y));');
  const uwEnv = envFrom('vec3 c = lrWaterCol(d, 6.0) * 1.6 + vec3(0.6, 0.9, 0.9) * smoothstep(0.75, 0.98, d.y) * 1.4;');
  const inEnvScene = new THREE.Scene();
  {
    const bm = (c, k = 1) => new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k), side: THREE.BackSide });
    inEnvScene.add(new THREE.Mesh(new THREE.SphereGeometry(10, 32, 16), bm(0x0b4a5c, 0.9)));
    const floor = new THREE.Mesh(new THREE.CircleGeometry(9, 32), new THREE.MeshBasicMaterial({ color: new THREE.Color(0x8a5a36).multiplyScalar(0.7) }));
    floor.rotation.x = -Math.PI / 2; floor.position.y = -1.2; inEnvScene.add(floor);
    const lamp = (x, y, z, s, c, k) => { const m = new THREE.Mesh(new THREE.SphereGeometry(s, 16, 8), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(k) })); m.position.set(x, y, z); inEnvScene.add(m); };
    lamp(0, 2.5, 0, 1.2, 0xffd2a0, 5); lamp(3, 0.2, 2, 0.4, 0xffb070, 8); lamp(-3, 0.2, -2, 0.4, 0xffb070, 8); lamp(0, 9, 0, 2.2, 0x8fe6ff, 2.2);
  }
  const inEnv = pm.fromScene(inEnvScene, 0.03, 0.1, 50).texture;
  pm.dispose();

  /* ---------- lights ---------- */
  const hemi = new THREE.HemisphereLight(0x9fb7e8, 0x9a7a58, 1.05); scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xffc690, 3.1);
  sun.castShadow = true; sun.shadow.mapSize.setScalar(phone ? 1024 : 2048);
  sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.04; sun.shadow.radius = 3;
  scene.add(sun, sun.target);
  const shadowRegions = {
    above: { c: new THREE.Vector3(42, 0, 16), e: 78, dir: WU.uSun.value.clone(), color: 0xffc690, k: 3.1 },
    below: { c: new THREE.Vector3(104, -11, -3), e: 44, dir: WU.uSunU.value.clone(), color: 0xcff6ff, k: 2.6 },
  };
  let region = '';
  function setRegion(name) {
    if (name === region) return false;
    region = name; const r = shadowRegions[name];
    sun.target.position.copy(r.c); sun.position.copy(r.c).addScaledVector(r.dir, 160);
    Object.assign(sun.shadow.camera, { left: -r.e, right: r.e, top: r.e, bottom: -r.e, near: 60, far: 280 });
    sun.shadow.camera.updateProjectionMatrix(); sun.color.set(r.color); sun.intensity = r.k;
    sun.target.updateMatrixWorld(); sun.updateMatrixWorld();
    renderer.shadowMap.needsUpdate = true;
    return true;
  }

  /* ---------- terrain: island, reef flat, reef slope, sand plain, channel ---------- */
  const C0 = new THREE.Vector2(62, -2);
  let terrain;
  {
    const radii = []; let r = 0; const fine = phone ? 1.15 : 0.82;
    while (r < 125) { radii.push(r); r += fine; }
    while (r < 6200) { radii.push(r); r *= phone ? 1.05 : 1.036; }
    const segs = phone ? 300 : 440, nR = radii.length;
    const pos = new Float32Array(nR * (segs + 1) * 3), col = new Float32Array(nR * (segs + 1) * 3);
    const cSandDry = new THREE.Color(0xf0dcb4), cScrub = new THREE.Color(0x8d8a52), cLawn = new THREE.Color(0x6c8a3c), cSandWet = new THREE.Color(0xd8c39a);
    const cSand = new THREE.Color(0xf2e6c8), cFlat = new THREE.Color(0xb7a985), cAlg = new THREE.Color(0x6f6b45), cReef = new THREE.Color(0x8a7258), cRock = new THREE.Color(0x6e665e), cDeep = new THREE.Color(0xc9bfa6);
    const c = new THREE.Color();
    let k = 0;
    for (let i = 0; i < nR; i++) for (let j = 0; j <= segs; j++) {
      const a = j / segs * Math.PI * 2, x = C0.x + Math.cos(a) * radii[i], z = C0.y + Math.sin(a) * radii[i], h = height(x, z);
      pos[k * 3] = x; pos[k * 3 + 1] = h; pos[k * 3 + 2] = z;
      const rr = Math.hypot(x, z), d = rr - islandR(Math.atan2(z, x)), n = fbm(x * 0.06, z * 0.06, 3), n2 = noise2(x * 0.21, z * 0.21);
      if (d < 0) {
        const t = -d;
        c.copy(cSandWet).lerp(cSandDry, sm(0.2, 2.2, t));
        c.lerp(cScrub, sm(9, 16, t) * clamp(0.55 + n * 1.6));
        c.lerp(cLawn, sm(12, 20, t) * clamp(0.35 + n2 * 1.2) * 0.8);
      } else {
        c.copy(cSand);
        c.lerp(cFlat, sm(4, 14, d) * clamp(0.5 + n * 1.4));
        c.lerp(cAlg, sm(10, 22, d) * clamp(n2 * 1.5 + 0.2) * (1 - sm(30, 40, d)) * 0.7);
        c.lerp(cReef, sm(20, 27, d) * (1 - sm(46, 56, d)) * clamp(0.6 + n * 1.2));
        c.lerp(cDeep, sm(52, 64, d) * 0.7);
        c.lerp(cRock, clamp(-(h + 16) / 8) * 0.75);
      }
      col[k * 3] = c.r; col[k * 3 + 1] = c.g; col[k * 3 + 2] = c.b; k++;
    }
    const idx = [];
    for (let i = 0; i < nR - 1; i++) for (let j = 0; j < segs; j++) { const a = i * (segs + 1) + j, b = a + segs + 1; idx.push(a, a + 1, b, b, a + 1, b + 1); }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    g.setIndex(idx); g.computeVertexNormals();
    const mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.96 });
    patch(mat);
    // gentle sand ripples, faded out before they can shimmer
    const base = mat.onBeforeCompile;
    mat.onBeforeCompile = (sh, r2) => {
      base(sh, r2);
      sh.fragmentShader = sh.fragmentShader.replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
        if (vLrW.y < -0.8) {
          vec3 wn = inverseTransformDirection(normal, viewMatrix);
          vec2 q = vLrW.xz; float ph = q.x * 2.1 + q.y * 0.7 + sin(q.y * 0.43 + q.x * 0.13) * 2.4;
          float fw = length(fwidth(q)) * 2.1;
          float amp = 0.11 * (1.0 - smoothstep(0.25, 0.9, fw)) * smoothstep(0.86, 0.97, wn.y);
          wn = normalize(wn - vec3(2.1, 0.0, 0.7) * cos(ph) * amp);
          normal = normalize((viewMatrix * vec4(wn, 0.0)).xyz);
        }`);
    };
    mat.customProgramCacheKey = () => 'lr-terrain';
    terrain = new THREE.Mesh(g, mat); terrain.receiveShadow = true; terrain.name = 'terrain';
    scene.add(terrain);
  }

  /* ---------- the sea surface ---------- */
  const waterMat = new THREE.ShaderMaterial({
    uniforms: { ...WU },
    vertexShader: 'varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: `varying vec3 vW;\n${OPTICS}\n${SKY}\n${ISLAND_GLSL}
      vec2 lrWaves(vec2 p, float t){
        vec2 g = vec2(0.0); float fw = length(fwidth(p));
        const vec3 W[12] = vec3[12](vec3(0.8, 0.6, 41.0), vec3(0.31, 0.95, 26.3), vec3(0.98, -0.2, 17.9), vec3(0.55, 0.83, 11.7), vec3(0.93, 0.36, 7.9), vec3(0.07, 1.0, 5.3),
          vec3(0.99, -0.12, 3.55), vec3(0.42, 0.9, 2.41), vec3(0.86, -0.5, 1.63), vec3(0.2, 0.98, 1.11), vec3(0.97, 0.25, 0.77), vec3(0.6, -0.8, 0.53));
        for (int i = 0; i < 12; i++) {
          vec2 dir = normalize(W[i].xy); float lam = W[i].z, k = 6.2831853 / lam, a = lam * (0.0062 + 0.002 * sin(float(i) * 2.3));
          float wb = lrNoise(p * (0.6 / lam) + float(i) * 7.1); a *= 0.35 + 1.3 * wb;
          float w = 1.0 - smoothstep(lam * 0.07, lam * 0.32, fw);
          float ph = dot(dir, p) * k - t * sqrt(9.8 * k) * 0.55 + float(i) * 1.7;
          g += dir * k * a * cos(ph) * w;
        }
        return g;
      }
      void main(){
        vec3 toCam = uCam - vW; float dist = length(toCam); vec3 V = toCam / dist;
        vec2 g = lrWaves(vW.xz, uTime);
        vec3 N = normalize(vec3(-g.x, 1.0, -g.y));
        float r = length(vW.xz), d = r - lrIslandR(atan(vW.z, vW.x));
        if (gl_FrontFacing) {
          float ndv = max(dot(N, V), 0.0);
          float fres = 0.02 + 0.98 * pow(1.0 - ndv, 5.0);
          vec3 Rr = reflect(-V, N); Rr.y = abs(Rr.y);
          vec3 refl = lrSky(Rr, 0.0);
          float sdot = max(dot(Rr, uSun), 0.0);
          float fwG = length(fwidth(vW.xz));
          vec3 glint = vec3(1.0, 0.72, 0.42) * (pow(sdot, 1400.0) * 30.0 * (1.0 - smoothstep(0.6, 4.0, fwG)) + pow(sdot, 160.0) * 0.9 + pow(sdot, 18.0) * 0.06);
          // shore foam and the line of the reef crest
          float fn = lrNoise(vW.xz * 0.55 + uTime * 0.12) * 0.6 + lrNoise(vW.xz * 1.7 - uTime * 0.2) * 0.4;
          float lap = 0.9 + 0.55 * sin(uTime * 0.9 - d * 1.4);
          float foam = smoothstep(lap + 0.9, lap - 0.2, d) * smoothstep(-0.8, 0.2, d) * smoothstep(0.25, 0.6, fn + 0.25);
          foam += smoothstep(1.8, 0.0, abs(d - 25.5 - fn * 2.0)) * smoothstep(0.55, 0.8, fn) * 0.45;
          foam *= 1.0 - smoothstep(60.0, 260.0, dist);
          vec3 col = refl * fres + glint;
          float a = fres;
          vec3 fc = vec3(1.0, 0.88, 0.76) * 0.95;
          col = mix(col, fc, foam); a = mix(a, 1.0, foam);
          // golden-hour haze on the way to the eye (premultiplied)
          float hz = 1.0 - exp(-dist * 0.00042);
          col = mix(col, uHaze * a, hz);
          a = mix(a, 1.0, hz * smoothstep(800.0, 3000.0, dist));
          col = mix(col, uHaze, smoothstep(800.0, 3000.0, dist) * hz);
          gl_FragColor = vec4(col, a);
        } else {
          vec3 I = -V;
          // seen from below: a crisp circle of light (Snell's window, drawn a little tighter than nature so the
          // whole circle fits the frame); outside it the surface mirrors the deep blue
          vec3 Nb = normalize(mix(vec3(0.0, 1.0, 0.0), N, 0.025));
          float cosI = clamp(dot(I, Nb), -1.0, 1.0), u = acos(cosI) / 0.56;
          vec3 rf = reflect(I, -Nb);
          vec3 below = lrWaterCol(rf, 7.0) * 0.42;
          float fw = length(fwidth(vW.xz));
          float ca = lrCaustic(mod(vW.xz * 0.5, 6.2831853) - 250.0, uTime * 0.6) * (1.0 - smoothstep(0.3, 1.2, fw * 0.5));
          below += vec3(0.4, 0.8, 0.8) * ca * 0.12;
          float md, al; float wl = lrPath(vW, md, al);
          vec3 T = exp(-LR_SIGA * wl), Sc = lrWaterCol(I, md) * (1.0 - exp(-LR_SIGS * wl));
          vec3 col = below * T + Sc;
          if (u < 1.04) {
            // the sky, bent through the moving surface: the circle's edge uses a calm normal, the picture inside a livelier one
            vec3 Ni = normalize(mix(vec3(0.0, 1.0, 0.0), N, 0.3));
            float ci = clamp(dot(I, Ni), -1.0, 1.0), ui = min(acos(ci) / 0.56, 1.0);
            vec3 hz = I - Ni * ci; float hl = length(hz); hz = hl > 1e-4 ? hz / hl : vec3(1.0, 0.0, 0.0);
            float ph = ui * 1.5533;
            vec3 tr = normalize(Ni * cos(ph) + hz * sin(ph));
            tr.xz = mat2(-0.869, 0.495, -0.495, -0.869) * tr.xz;   // turn the sky so the sun sits clear of the chapter text
            vec3 sky = lrSky(tr, 0.0);
            sky = mix(sky, vec3(0.08, 0.32, 0.78), (1.0 - smoothstep(0.1, 0.75, ui)) * 0.7);   // lift the deep zenith to a clear blue
            float sd = max(dot(tr, uSun), 0.0);
            sky += vec3(1.0, 0.86, 0.62) * (pow(sd, 700.0) * 2.6 + pow(sd, 70.0) * 0.4) + vec3(1.0, 0.58, 0.26) * pow(sd, 4.0) * 0.5;
            float cs = lrCaustic(mod(vW.xz * 0.3 + vec2(uTime * 0.04, 0.0), 6.2831853) - 250.0, uTime * 0.7) * (1.0 - smoothstep(0.3, 1.2, fw * 0.3));
            sky *= 0.84 + 0.55 * cs;
            // the rim brightens, with a thin rainbow just inside the edge
            float rimk = smoothstep(0.8, 0.975, u) * smoothstep(1.0, 0.972, u);
            vec3 rb = 0.5 + 0.5 * cos(6.2831853 * (u * 9.0 + vec3(0.0, 0.33, 0.67)));
            sky += (vec3(0.14, 0.13, 0.11) + rb * 0.42) * rimk * 0.6;
            vec3 cw = sky * 0.8 * pow(T, vec3(0.2)) + Sc * 0.2;
            col = mix(col, cw, smoothstep(1.008, 0.992, u));
          }
          gl_FragColor = vec4(col, 1.0);
        }
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
    side: THREE.DoubleSide, transparent: true, depthWrite: false,
    blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
  });
  const water = new THREE.Mesh(new THREE.CircleGeometry(7000, 96).rotateX(-Math.PI / 2), waterMat);
  water.frustumCulled = false; water.name = 'water'; scene.add(water);

  /* ---------- island resort ---------- */
  const white = std(0xf3ebde, { roughness: 0.82 }), sandstone = std(0xe3cfae, { roughness: 0.9 }), wood = std(0x8b6244, { roughness: 0.75 }),
    woodDk = std(0x5c3d2a, { roughness: 0.8 }), glassDk = std(0x1d3440, { roughness: 0.12, metalness: 0.2, envMap: skyEnv, envMapIntensity: 1.2 }),
    pool = std(0x3fd0d0, { roughness: 0.05, emissive: 0x0b4f55, envMap: skyEnv, envMapIntensity: 0.9 }), canvas = std(0xf7efe2, { roughness: 0.9, side: THREE.DoubleSide }),
    steel = std(0xd9dde0, { roughness: 0.35, metalness: 0.7, envMap: skyEnv }), rope = std(0xc9b48a, { roughness: 0.9 }),
    lampMat = std(0xffe2b0, { emissive: 0xffb45a, emissiveIntensity: 2.2 });
  const parts = new Map();
  const add = (mat, g, m) => { if (!parts.has(mat)) parts.set(mat, []); parts.get(mat).push({ g, m }); };
  const flush = (cast = true) => { parts.forEach((list, mat) => { const mesh = new THREE.Mesh(merge(list), mat); mesh.castShadow = cast; mesh.receiveShadow = true; scene.add(mesh); }); parts.clear(); };
  const ground = (x, z) => Math.max(height(x, z), 0);
  const lamps = [];

  // beach villas: white blocks with a pergola and a plunge pool, facing the sea
  const villaAt = (th, inland, scale = 1) => {
    const R = islandR(th) - inland, x = Math.cos(th) * R, z = Math.sin(th) * R, rot = -th + Math.PI / 2;
    const y = ground(x, z) - 0.25;
    const T = (lx, ly, lz, ry = 0, s = 1) => M(x, y, z, 0, rot).multiply(M(lx, ly, lz, 0, ry, 0, s));
    add(white, rbox(7.2, 3.3, 5.2, 0.08), T(0, 1.65, 0));
    add(white, rbox(7.36, 0.28, 5.36, 0.04), T(0, 3.42, 0));            // coping, proud of the walls
    add(white, rbox(3.2, 2.2, 3.0, 0.06), T(-1.6, 4.5, -0.6));          // the upper room
    add(white, rbox(3.32, 0.22, 3.12, 0.03), T(-1.6, 5.7, -0.6));
    add(sandstone, rbox(8.6, 1.2, 4.2, 0.05), T(0, -0.18, 4.6));       // terrace, deep enough to meet the slope
    add(pool, rbox(3.4, 0.2, 2.2, 0.04), T(1.6, 0.46, 4.9));            // plunge pool, on top of the terrace
    add(glassDk, rbox(1.3, 2.1, 0.12, 0.03), T(-2.2, 1.25, 2.62));
    add(glassDk, rbox(2.8, 2.1, 0.12, 0.03), T(1.2, 1.25, 2.62));
    for (let i = 0; i < 6; i++) add(wood, rbox(0.12, 0.14, 4.4, 0.02), T(-3.6 + i * 0.5, 3.0, 4.6));
    add(wood, rbox(0.16, 3.0, 0.16, 0.03), T(-3.7, 1.5, 6.6)); add(wood, rbox(0.16, 3.0, 0.16, 0.03), T(-1.1, 1.5, 6.6));
    add(wood, rbox(2.8, 0.16, 0.16, 0.03), T(-2.4, 3.05, 6.6));
    lamps.push(new THREE.Vector3(x, y, z).add(new THREE.Vector3(-2.2, 2.2, 6.6).applyAxisAngle(new THREE.Vector3(0, 1, 0), rot)));
  };
  [-1.25, -0.88, -0.52, 0.42, 0.75, 1.08, 1.42, 1.75, 2.35, 2.75, 3.3, 3.8, 4.3].forEach((th, i) => villaAt(th, 9.5 + (i % 2) * 1.2));
  // the main house: arches and a dome
  {
    const x = -4, z = -2, y = ground(x, z) - 0.2;
    add(white, rbox(18, 4.2, 12, 0.12), M(x, y + 2.1, z));
    add(white, rbox(18.3, 0.34, 12.3, 0.05), M(x, y + 4.37, z));
    add(white, lathe([[0, 9.6], [1.6, 9.45], [3.0, 8.9], [4.0, 7.9], [4.6, 6.6], [4.8, 5.4], [4.8, 4.3], [0, 4.3]], 48), M(x, y, z));
    add(white, lathe([[0, 10.6], [0.18, 10.55], [0.25, 10.1], [0.12, 9.5], [0, 9.5]], 16), M(x, y, z));
    add(sandstone, rbox(22, 0.5, 16, 0.06), M(x, y + 0.25, z));
    for (let i = 0; i < 6; i++) add(glassDk, rbox(1.6, 2.4, 0.14, 0.05), M(x - 6.5 + i * 2.6, y + 1.7, z + 6.02));
    for (let i = 0; i < 6; i++) add(glassDk, rbox(1.6, 2.4, 0.14, 0.05), M(x - 6.5 + i * 2.6, y + 1.7, z - 6.02));
    add(pool, rbox(14, 0.24, 5, 0.05), M(x + 2, y + 0.62, z + 10.5));
    add(sandstone, rbox(18, 0.5, 9, 0.06), M(x + 2, y + 0.25, z + 10.5));
  }
  // beach umbrellas and loungers along the east shore
  {
    const umb = lathe([[0, 0.42], [0.9, 0.18], [1.4, 0.0], [1.38, -0.04], [0, 0.36]], 12);
    for (let i = 0; i < 11; i++) {
      const th = -0.62 + i * 0.11, R = islandR(th) - 4.2, x = Math.cos(th) * R, z = Math.sin(th) * R, y = ground(x, z);
      add(canvas, umb, M(x, y + 2.35, z));
      add(wood, new THREE.CylinderGeometry(0.04, 0.05, 2.9, 6), M(x, y + 1.4, z));
      for (const s of [-1, 1]) add(white, rbox(0.7, 0.24, 1.9, 0.08), M(x + Math.cos(th + Math.PI / 2) * s * 0.9, y + 0.3, z + Math.sin(th + Math.PI / 2) * s * 0.9, 0.12, -th + Math.PI / 2 + Math.PI / 2));
    }
  }
  flush(true);

  // palms: curved trunks and fronds, instanced
  {
    const trunk = taper([[0, -0.5, 0], [0.25, 3, 0], [0.9, 6.2, 0], [1.9, 8.6, 0]], 0.24, 0.15, 10, 7, false);
    const fr = [];
    for (let i = 0; i < 9; i++) {
      const a = i / 9 * Math.PI * 2 + 0.3, dip = 0.25 + (i % 3) * 0.18, L = 3.4 + (i % 2) * 0.6;
      const pts = [], W = []; for (let k = 0; k <= 8; k++) { const t = k / 8; pts.push(new THREE.Vector3(Math.cos(a) * L * t, Math.sin(t * 1.7) * 0.9 - dip * t * t * 4, Math.sin(a) * L * t)); W.push(Math.sin(Math.PI * Math.min(1, t * 1.15)) * 0.55 + 0.04); }
      const P = [], N = [], I = [];
      for (let k = 0; k <= 8; k++) {
        const p = pts[k], side = new THREE.Vector3(-Math.sin(a), 0, Math.cos(a));
        const droop = -0.22 * W[k];
        for (const s of [-1, 0, 1]) { P.push(p.x + side.x * s * W[k], p.y + (s ? droop : 0.06), p.z + side.z * s * W[k]); N.push(0, 1, 0); }
      }
      for (let k = 0; k < 8; k++) { const b = k * 3; I.push(b, b + 3, b + 1, b + 1, b + 3, b + 4, b + 1, b + 4, b + 2, b + 2, b + 4, b + 5); }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setIndex(I); g.computeVertexNormals();
      fr.push({ g: g.toNonIndexed(), m: M(1.9, 8.6, 0) });
    }
    const crown = merge(fr);
    const trunkMat = std(0x8a7058, { roughness: 0.95 }), leafMat = std(0x4f6b2c, { roughness: 0.75, side: THREE.DoubleSide });
    const spots = [];
    for (let i = 0; i < 220 && spots.length < 46; i++) {
      const th = R0() * Math.PI * 2, inland = 3 + R0() * 22, Rr = islandR(th) - inland, x = Math.cos(th) * Rr, z = Math.sin(th) * Rr;
      if (Math.abs(x + 4) < 13 && Math.abs(z + 2) < 9) continue;
      if (spots.some((s) => Math.hypot(s[0] - x, s[1] - z) < 4.5)) continue;
      spots.push([x, z, R0() * 6.28, 0.8 + R0() * 0.35]);
    }
    const n = spots.length, iT = new THREE.InstancedMesh(trunk, trunkMat, n), iC = new THREE.InstancedMesh(crown, leafMat, n);
    spots.forEach(([x, z, r, s], i) => { const m = M(x, ground(x, z), z, 0, r, 0, s); iT.setMatrixAt(i, m); iC.setMatrixAt(i, m); });
    iT.castShadow = iC.castShadow = true; iT.receiveShadow = iC.receiveShadow = true;
    scene.add(iT, iC);
  }

  // overwater villas on a curved boardwalk to the south
  const flatG = (g) => { const n = g.toNonIndexed(); n.computeVertexNormals(); return n; };
  const roofMat = std(0x7a5236, { roughness: 0.85 });
  {
    const walk = []; for (let i = 0; i <= 26; i++) { const t = i / 26; walk.push(new THREE.Vector3(-6 + t * 30 + Math.sin(t * 3) * 4, JETTY.y - 0.2, 30 + t * 26)); }
    const curve = new THREE.CatmullRomCurve3(walk);
    for (let i = 0; i < 70; i++) {
      const t = i / 70, p = curve.getPointAt(t), tg = curve.getTangentAt(t), a = Math.atan2(tg.x, tg.z);
      add(wood, rbox(2.4, 0.12, 0.7, 0.02), M(p.x, p.y, p.z, 0, a));
      if (i % 4 === 0) for (const s of [-1, 1]) add(woodDk, new THREE.CylinderGeometry(0.11, 0.13, 6.5, 7), M(p.x + Math.cos(a) * s * 1.1, p.y - 3.27, p.z - Math.sin(a) * s * 1.1));
    }
    [0.22, 0.42, 0.62, 0.82, 0.98].forEach((t, i) => {
      const p = curve.getPointAt(t), s = i % 2 ? 1 : -1, tg = curve.getTangentAt(t), side = new THREE.Vector3(tg.z, 0, -tg.x).normalize();
      const c = p.clone().addScaledVector(side, s * 7), a = Math.atan2(side.x, side.z) + (s > 0 ? 0 : Math.PI);
      add(wood, rbox(9, 0.3, 8, 0.04), M(c.x, p.y, c.z, 0, a));
      for (let k = 0; k < 9; k++) add(woodDk, new THREE.CylinderGeometry(0.14, 0.16, 6.5, 7), M(c.x + (k % 3 - 1) * 3.6, p.y - 3.3, c.z + (Math.floor(k / 3) - 1) * 3.2));
      add(white, rbox(6, 2.8, 4.6, 0.08), M(c.x, p.y + 1.5, c.z, 0, a));
      add(roofMat, flatG(lathe([[0, 2.6], [4.8, 0.3], [4.7, 0.12], [0, 0.12]], 4, Math.PI / 4)), M(c.x, p.y + 2.75, c.z, 0, a));
      add(glassDk, rbox(4.2, 2.0, 0.12, 0.03), M(c.x, p.y + 1.3, c.z, 0, a).multiply(M(0, 0, 2.32)));
      const lw = new THREE.Vector3(1.2, 0.2, 3.4).applyAxisAngle(new THREE.Vector3(0, 1, 0), a); add(pool, rbox(2.6, 0.12, 1.6, 0.03), M(c.x + lw.x, p.y + 0.19, c.z + lw.z, 0, a));
      lamps.push(new THREE.Vector3(c.x, p.y + 1.0, c.z).add(new THREE.Vector3(0, 0, 3.6).applyAxisAngle(new THREE.Vector3(0, 1, 0), a)));
    });
  }

  // jetty, the pier out to the Lantern, and the Lantern itself (the stair tower to the dome)
  {
    const { x0, x1, z, y, w } = JETTY;
    for (let x = x0; x <= x1; x += 0.62) add(wood, rbox(0.55, 0.12, w, 0.02), M(x, y, z));
    for (let x = x0 + 2; x <= x1; x += 6) for (const s of [-1, 1]) add(woodDk, new THREE.CylinderGeometry(0.15, 0.17, 9, 8), M(x, y - 4.6, z + s * (w / 2 - 0.12)));
    for (const s of [-1, 1]) add(woodDk, rbox(x1 - x0, 0.16, 0.14, 0.03), M((x0 + x1) / 2, y - 0.16, z + s * (w / 2 - 0.25)));
    for (let x = x0 + 6; x <= x1; x += 8) for (const s of [-1, 1]) { add(steel, new THREE.CylinderGeometry(0.04, 0.05, 1.1, 8), M(x, y + 0.6, z + s * (w / 2 - 0.15))); add(lampMat, new THREE.SphereGeometry(0.11, 12, 8), M(x, y + 1.2, z + s * (w / 2 - 0.15))); lamps.push(new THREE.Vector3(x, y + 1.2, z + s * (w / 2 - 0.15))); }
    // the Lantern: a round white pavilion on the shaft
    const X = SHAFT.x, Z = SHAFT.z;
    add(white, lathe([[0, 0.1], [3.9, 0.1], [4.0, 0.2], [4.0, 0.55], [3.9, 0.65], [0, 0.65]], 48), M(X, y - 0.45, Z));
    for (let i = 0; i < 10; i++) { const t = i / 10 * Math.PI * 2; add(white, rbox(0.34, 2.7, 0.34, 0.06), M(X + Math.cos(t) * 3.4, y + 1.53, Z + Math.sin(t) * 3.4)); }
    add(glassDk, new THREE.CylinderGeometry(3.25, 3.25, 2.4, 40, 1, true), M(X, y + 1.4, Z));
    add(white, lathe([[0, 3.3], [1.4, 3.15], [2.6, 2.75], [3.5, 2.25], [3.85, 1.95], [3.85, 1.7], [0, 1.7]], 40), M(X, y + 1.1, Z));
    add(white, lathe([[0, 3.95], [0.12, 3.92], [0.16, 3.3], [0, 3.25]], 10), M(X, y + 1.1, Z));
    add(lampMat, new THREE.CylinderGeometry(3.1, 3.1, 1.9, 40, 1, true), M(X, y + 1.35, Z));
    lamps.push(new THREE.Vector3(X, y + 1.6, Z));
  }
  flush(true);

  /* ---------- the dive boat ---------- */
  const boat = new THREE.Group(); boat.position.copy(BOAT); scene.add(boat);
  {
    // hull lines: stern (x = -7) to a flared bow (x = +7.4); waterline is y = 0
    const X0 = -7, LEN = 14.4;
    const lines = (t) => {
      const b = sm(0.58, 1, t);
      const hd = 2.1 * (1 - Math.pow(b, 1.7) * 0.965) * (1 - 0.05 * (1 - sm(0, 0.14, t)));
      const hc = hd * lerp(0.9, 0.5, b);
      const keel = -0.95 + 0.1 * (1 - sm(0, 0.2, t)) + 0.92 * Math.pow(b, 2.2);
      const yc = Math.max(-0.16, keel + 0.06);
      const deck = 1.02 + 0.55 * Math.pow(b, 1.6);
      return { x: X0 + LEN * t, hd, hc, keel, yc, deck };
    };
    // half-breadth at height y: a deep V below the chine, flared topsides above it
    const zAt = (s, y) => {
      if (y <= s.yc) { const k = clamp((y - s.keel) / Math.max(1e-4, s.yc - s.keel)); return s.hc * Math.pow(k, 0.72); }
      const k = clamp((y - s.yc) / Math.max(1e-4, s.deck - s.yc)); return s.hc + (s.hd - s.hc) * (1 - (1 - k) * (1 - k));
    };
    const NS = 40, ST = Array.from({ length: NS + 1 }, (_, i) => lines(Math.pow(i / NS, 0.92)));
    const deckAt = (x) => { const t = clamp((x - X0) / LEN); return lines(t); };
    // painted bands with their own vertices, so every paint line is crisp
    const BANDS = [
      [-9, -0.01, 0x123a50, 5], [-0.01, 0.15, 0xf0a868, 1], [0.15, 'd-0.36', 0xf6f3ee, 5], ['d-0.36', 'd-0.17', 0x2ec4c0, 1], ['d-0.17', 'd', 0xf6f3ee, 1],
    ];
    const yOf = (v, s) => (typeof v === 'number' ? v : s.deck - (v === 'd' ? 0 : parseFloat(v.slice(2))));
    const P = [], Cc = [], col = new THREE.Color();
    const quad = (a, b, c, d) => { P.push(...a, ...b, ...c, ...a, ...c, ...d); for (let k = 0; k < 6; k++) Cc.push(col.r, col.g, col.b); };
    BANDS.forEach(([ya, yb, hex, rows]) => {
      col.set(hex).convertSRGBToLinear();
      const ring = ST.map((s) => { const lo = clamp(yOf(ya, s), s.keel, s.deck), hi = clamp(yOf(yb, s), s.keel, s.deck); return Array.from({ length: rows + 1 }, (_, r) => { const y = lerp(lo, hi, r / rows); return [s.x, y, zAt(s, y)]; }); });
      for (const side of [1, -1]) {
        for (let i = 0; i < NS; i++) for (let r = 0; r < rows; r++) {
          const f = (p) => [p[0], p[1], p[2] * side];
          const a = f(ring[i][r]), b = f(ring[i + 1][r]), c = f(ring[i + 1][r + 1]), d = f(ring[i][r + 1]);
          if (side > 0) quad(a, b, c, d); else quad(a, d, c, b);
        }
      }
      // transom: the same band, straight across the stern
      const s0 = ST[0], tr = ring[0];
      for (let r = 0; r < rows; r++) { const a = tr[r], b = tr[r + 1]; quad([s0.x, a[1], a[2]], [s0.x, a[1], -a[2]], [s0.x, b[1], -b[2]], [s0.x, b[1], b[2]]); }
    });
    const hull = new THREE.BufferGeometry(); hull.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); hull.setAttribute('color', new THREE.Float32BufferAttribute(Cc, 3)); hull.computeVertexNormals();
    const hullMat = std(0xffffff, { vertexColors: true, roughness: 0.26, envMap: skyEnv, envMapIntensity: 1.0, side: THREE.DoubleSide });
    const hm = new THREE.Mesh(hull, hullMat); hm.castShadow = hm.receiveShadow = true; boat.add(hm);

    // cockpit deck, 12 cm under the sheer and 4 cm inside the hull skin
    const DY = 0.9, dz = (s) => Math.max(0.05, zAt(s, DY) - 0.04);
    const ds = new THREE.Shape(); ST.forEach((s, i) => (i ? ds.lineTo(s.x, -dz(s)) : ds.moveTo(s.x + 0.04, -dz(s))));
    [...ST].reverse().forEach((s) => ds.lineTo(s.x, dz(s)));
    const deckG = new THREE.ExtrudeGeometry(ds, { depth: 0.06, bevelEnabled: false }); deckG.rotateX(Math.PI / 2);
    const teak = std(0xb98d5c, { roughness: 0.62 });
    const dk = new THREE.Mesh(deckG, teak); dk.position.y = DY; dk.receiveShadow = true; boat.add(dk);

    const bp = new Map(); const badd = (m, g, mm) => { if (!bp.has(m)) bp.set(m, []); bp.get(m).push({ g, m: mm }); };
    const gel = (hex, o = {}) => std(hex, { roughness: 0.3, envMap: skyEnv, envMapIntensity: 0.9, ...o });
    const hullW = gel(0xf6f3ee), turq = gel(0x2ec4c0), navy = gel(0x123c56, { roughness: 0.45 }),
      tint = std(0x0d1c24, { roughness: 0.05, metalness: 0.5, envMap: skyEnv, envMapIntensity: 1.6 }),
      chrome = std(0xe6eaee, { roughness: 0.18, metalness: 0.9, envMap: skyEnv, envMapIntensity: 1.1 }),
      cushion = std(0x1f4c5e, { roughness: 0.85 });
    const TANK = [0xf0a868, 0x2ec4c0, 0xf2c230, 0xd8dde2].map((h) => gel(h, { roughness: 0.32, metalness: 0.25 }));

    // gunwale cap along the sheer, meeting at the stem
    for (const sd of [1, -1]) badd(teak, tube(ST.map((s) => [s.x, s.deck + 0.015, sd * Math.max(0.02, s.hd - 0.02)]), 0.06, 60, 8), null);
    // cabin: rounded, with a raked windscreen and a wrap of dark tinted glass
    const rake = (g, x0, half, y0) => { const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i); if (x > 0) p.setX(i, x - Math.max(0, y - y0) * 0.5 * (x / half)); } g.computeVertexNormals(); return g; };
    const CX = 1.3, CL = 4.2, CH = 1.7, CW = 2.5, CY = DY + CH / 2 - 0.03;
    badd(hullW, rake(rbox(CL, CH, CW, 0.32, 3), 0, CL / 2, -CH / 2 + 0.55), M(CX, CY, 0));
    badd(tint, rake(rbox(CL + 0.04, 0.72, CW + 0.04, 0.33, 3), 0, CL / 2 + 0.02, CY - CH / 2 + 0.55 - (DY + 1.12)), M(CX, DY + 1.12, 0));
    badd(turq, rbox(CL + 0.05, 0.06, CW + 0.05, 0.03), M(CX - 0.03, DY + 0.36, 0));
    badd(navy, rbox(1.1, 0.06, 0.9, 0.03), M(CX - 0.4, DY + CH + 0.0, 0)); // roof hatch
    badd(navy, rbox(0.06, 1.25, 0.8, 0.03), M(CX - CL / 2 - 0.01, DY + 0.66, 0)); // cabin door
    // hardtop on posts, with a turquoise edge
    const HX = -1.0, HL = 7.6, HW = 3.2, HY = DY + 2.18;
    badd(hullW, rbox(HL, 0.16, HW, 0.07, 2), M(HX, HY, 0));
    badd(turq, rbox(HL + 0.06, 0.07, HW + 0.06, 0.07, 2), M(HX, HY, 0));
    for (const sd of [1, -1]) {
      badd(chrome, tube([[HX - HL / 2 + 0.35, DY - 0.02, sd * 1.5], [HX - HL / 2 + 0.35, HY - 0.6, sd * 1.5], [HX - HL / 2 + 0.4, HY, sd * 1.45]], 0.045, 10, 8), null);
      badd(chrome, tube([[-1.9, DY - 0.02, sd * 1.62], [-1.9, HY - 0.5, sd * 1.6], [-1.85, HY, sd * 1.5]], 0.04, 10, 8), null);
      badd(chrome, new THREE.CylinderGeometry(0.04, 0.04, HY - (DY + CH) + 0.12, 8), M(CX + 0.9, (HY + DY + CH) / 2 - 0.03, sd * 0.95));
    }
    badd(navy, rbox(0.9, 0.28, 0.9, 0.08), M(HX + 1.6, HY + 0.2, 0));
    badd(chrome, new THREE.CylinderGeometry(0.015, 0.025, 1.6, 6), M(HX + 1.9, HY + 1.0, 0.25));
    // dive benches and tank racks down both sides of the aft deck, a row of coloured cylinders
    for (const sd of [1, -1]) {
      badd(hullW, rbox(4.6, 0.44, 0.6, 0.06), M(-4.1, DY + 0.2, sd * 1.42));
      badd(cushion, rbox(4.5, 0.08, 0.5, 0.03), M(-4.1, DY + 0.44, sd * 1.36));
      badd(chrome, rbox(4.5, 0.05, 0.05, 0.02), M(-4.1, DY + 1.0, sd * 1.66));
      for (let i = 0; i < 7; i++) {
        const x = -6.1 + i * 0.66, z = sd * 1.6, m = TANK[(i + (sd > 0 ? 0 : 2)) % 4];
        badd(m, lathe([[0, 0], [0.1, 0], [0.11, 0.06], [0.11, 0.6], [0.08, 0.68], [0.03, 0.7], [0, 0.7]], 16), M(x, DY + 0.4, z));
        badd(chrome, new THREE.CylinderGeometry(0.03, 0.03, 0.1, 8), M(x, DY + 1.13, z));
        badd(navy, new THREE.SphereGeometry(0.045, 10, 8), M(x, DY + 1.2, z));
      }
    }
    // rails on stanchions, joining in a bow pulpit
    for (const sd of [1, -1]) {
      const top = [];
      for (let x = -6.6; x <= 6.6; x += 1.32) {
        const s = deckAt(x), z = sd * Math.max(0.2, s.hd - 0.14);
        badd(chrome, new THREE.CylinderGeometry(0.025, 0.025, 0.82, 6), M(x, s.deck + 0.39, z));
        top.push([x, s.deck + 0.8, z]);
      }
      top.push([7.15, deckAt(7.15).deck + 0.78, sd * 0.12], [7.3, deckAt(7.3).deck + 0.76, 0]);
      badd(chrome, tube(top, 0.028, 70, 6), null);
    }
    // swim platform and ladder at the stern
    badd(teak, rbox(1.05, 0.1, 3.0, 0.03), M(X0 - 0.47, 0.34, 0));
    for (const sd of [1, -1]) badd(chrome, tube([[X0 - 0.75, -1.25, sd * 0.32], [X0 - 0.75, 0.3, sd * 0.32], [X0 - 0.7, 1.05, sd * 0.32], [X0 - 0.3, 1.22, sd * 0.32], [X0 + 0.05, DY + 0.18, sd * 0.32]], 0.03, 24, 6), null);
    for (const y of [-1.05, -0.6, -0.15]) badd(chrome, new THREE.CylinderGeometry(0.025, 0.025, 0.64, 6), M(X0 - 0.75, y, 0, Math.PI / 2, 0, 0));
    bp.forEach((list, m) => { const mesh = new THREE.Mesh(merge(list), m); mesh.castShadow = mesh.receiveShadow = true; boat.add(mesh); });
    // mooring line down to the sand
    const ml = new THREE.Mesh(tube([[7.0, 0.9, 0], [9, -1.5, -0.6], [12, -4, -1.4]], 0.035, 20, 6), rope); boat.add(ml);
    anim.push((t) => { boat.position.y = BOAT.y + Math.sin(t * 0.9) * 0.06; boat.rotation.z = Math.sin(t * 0.7) * 0.012; boat.rotation.x = Math.sin(t * 0.55 + 1) * 0.018; });

    // a soft ring of foam and ripples where the hull sits in the water (seen from above only)
    const ripMat = new THREE.ShaderMaterial({
      uniforms: { uTime: WU.uTime },
      vertexShader: 'varying vec2 vQ; void main(){ vQ = position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: /* glsl */`
        uniform float uTime; varying vec2 vQ;
        float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        float n2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + vec2(1, 1)), f.x), f.y); }
        void main(){
          vec2 q = vQ - vec2(0.2, 0.0);
          float d = (length(vec2(q.x / 7.5, q.y / 2.05)) - 1.0) * 2.05;
          if (d < -0.05) discard;
          float nz = n2(vQ * 1.6 + uTime * 0.35) * 0.6 + n2(vQ * 4.0 - uTime * 0.5) * 0.4;
          float foam = exp(-max(d, 0.0) * 7.0) * smoothstep(0.35, 0.8, nz + 0.15);
          float ring = pow(0.5 + 0.5 * sin(d * 4.2 - uTime * 1.5), 6.0) * exp(-d * 0.45) * smoothstep(0.0, 0.6, d);
          float edge = 1.0 - smoothstep(0.7, 1.0, max(abs(vQ.x) / 13.0, abs(vQ.y) / 6.5));
          float a = clamp(foam * 0.32 + ring * 0.12, 0.0, 1.0) * edge;
          gl_FragColor = vec4(vec3(0.96, 0.98, 1.0) * a, a);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
      transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
      polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
    });
    const rip = new THREE.Mesh(new THREE.PlaneGeometry(26, 13).rotateX(-Math.PI / 2), ripMat);
    rip.position.set(BOAT.x, 0.03, BOAT.z); rip.renderOrder = 21; scene.add(rip);
  }

  /* ---------- distant islets and the Hajar on the horizon ---------- */
  {
    const isl = (x, z, r, hgt, seed) => {
      const g = new THREE.IcosahedronGeometry(1, 4), p = g.attributes.position, rr = rng(seed);
      const o1 = rr() * 10, o2 = rr() * 10;
      for (let i = 0; i < p.count; i++) { const vx = p.getX(i), vy = p.getY(i), vz = p.getZ(i); const n = 1 + 0.18 * noise2(vx * 2 + o1, vz * 2 + o2); p.setXYZ(i, vx * r * n, vy * hgt * n - hgt * 0.15, vz * r * n); }
      g.computeVertexNormals(); const m = new THREE.Mesh(g, sandstone); m.position.set(x, 0, z); scene.add(m);
    };
    isl(-1500, 900, 170, 34, 3); isl(-1900, -700, 120, 26, 4); isl(-2600, 250, 260, 44, 5);
    const ridge = (r0, rv, h0, hv, seed, col) => {
      const segs = 480, P = [], I = [];
      for (let i = 0; i <= segs; i++) {
        const a = 1.7 + i / segs * 3.6, r = r0 + rv * noise2(i * 0.02 + seed, 1);
        const n = fbm(i * 0.035 + seed, seed * 2, 4);
        const hh = Math.max(20, h0 + hv * n) * (0.35 + 0.65 * Math.sin(Math.PI * i / segs));
        P.push(Math.cos(a) * r, -40, Math.sin(a) * r, Math.cos(a) * r, hh, Math.sin(a) * r);
        if (i < segs) { const b = i * 2; I.push(b, b + 2, b + 1, b + 1, b + 2, b + 3); }
      }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals();
      scene.add(new THREE.Mesh(g, std(col, { roughness: 1, side: THREE.DoubleSide })));
    };
    ridge(5200, 500, 380, 520, 11, 0x5b4660); ridge(4300, 300, 160, 260, 3, 0x6e5468);

  }

  /* ---------- the dome restaurant ---------- */
  WU.uDomeC.value.set(D.x, F, D.z); WU.uDomeR.value = R;
  const dome = new THREE.Group(); dome.position.set(D.x, F, D.z); scene.add(dome);
  const concrete = std(0xd8d2c6, { roughness: 0.85 }), frame = std(0xc9b78f, { roughness: 0.32, metalness: 0.85, envMap: uwEnv, envMapIntensity: 1.1 });
  const RIBS = [];
  {
    // plinth: the deck sits inside it, its rim runs 5 cm under the deck edge
    const plinth = new THREE.Mesh(lathe([[0, -0.05], [R - 0.1, -0.05], [R + 0.05, -0.05], [R + 0.9, -0.12], [R + 1.15, -0.3], [R + 1.35, -1.4], [R + 1.0, -1.6]], 96), concrete);
    plinth.receiveShadow = plinth.castShadow = true; dome.add(plinth);
    // ribs: meridians half-way between the tables, so every table looks out through a clear pane
    const fp = [];
    const ribAngles = [];
    for (let i = 0; i < 11; i++) RIBS.push(ENTRY + 0.55 - 0.288 + i * 0.576);
    RIBS.forEach((a) => {
      const pts = []; for (let k = 0; k <= 16; k++) { const th = k / 16 * (Math.PI / 2 - 0.18); pts.push([Math.cos(a) * Math.cos(th) * R, Math.sin(th) * R, Math.sin(a) * Math.cos(th) * R]); }
      fp.push({ g: tube(pts, 0.075, 40, 8) });
    });
    const ringAt = (h, r = 0.07) => { const rr = Math.sqrt(R * R - h * h); fp.push({ g: new THREE.TorusGeometry(rr, r, 8, 128), m: M(0, h, 0, Math.PI / 2) }); };
    ringAt(0.04, 0.16); ringAt(2.4); ringAt(4.6);
    fp.push({ g: new THREE.TorusGeometry(R * Math.sin(0.18) + 0.02, 0.12, 10, 48), m: M(0, R * Math.cos(0.18), 0, Math.PI / 2) });
    const fr = new THREE.Mesh(merge(fp), frame); fr.castShadow = true; fr.receiveShadow = true; fr.name = 'domeFrame'; dome.add(fr);
    dome.userData.frame = fr;
  }
  // glass: fresnel reflections of the water outside, warm ones from inside, fades to an x-ray for the plan view
  const glassU = { uX: { value: 0 } };
  const glassMat = new THREE.ShaderMaterial({
    uniforms: { ...WU, ...glassU },
    vertexShader: 'varying vec3 vW; varying vec3 vN; void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: `varying vec3 vW; varying vec3 vN; uniform float uX;\n${OPTICS}
      void main(){
        vec3 V = normalize(uCam - vW), N = normalize(vN);
        bool inside = distance(uCam, uDomeC) < uDomeR;
        if (inside) N = -N;
        float ndv = abs(dot(N, V)), fres = 0.04 + 0.96 * pow(1.0 - ndv, 4.0);
        vec3 Rr = reflect(-V, N);
        vec3 refl = inside ? vec3(1.0, 0.66, 0.38) * (0.25 + 0.5 * smoothstep(-0.2, 0.6, Rr.y)) : lrWaterCol(Rr, 8.0) * 1.8 + vec3(0.6, 0.95, 0.95) * pow(max(Rr.y, 0.0), 6.0) * 0.8;
        float a = (inside ? 0.035 : 0.05) + fres * (inside ? 0.35 : 0.75);
        vec3 col = refl * fres + vec3(0.6, 0.85, 0.9) * 0.02;
        a *= 1.0 - uX * 0.88; col *= 1.0 - uX * 0.88;
        if (!inside) col *= lrTrans(vW);
        gl_FragColor = vec4(col, a);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
    transparent: true, depthWrite: false, side: THREE.DoubleSide,
    blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
  });
  const glass = new THREE.Mesh(new THREE.SphereGeometry(R, 128, 48, 0, Math.PI * 2, 0, Math.PI / 2), glassMat);
  glass.renderOrder = 4; glass.name = 'glass'; dome.add(glass);

  // shaft, corridor and porthole lights
  {
    const L = 10.2, sx = Math.cos(ENTRY), sz = Math.sin(ENTRY);
    const shaftG = lathe([[1.95, -1.5], [1.95, -F + 1.2 - 0.02], [1.7, -F + 1.2 - 0.02], [1.7, -1.5]], 48);
    const sh = new THREE.Mesh(shaftG, concrete); sh.position.set(sx * L, 0, sz * L); sh.castShadow = sh.receiveShadow = true; dome.add(sh);
    const rings = []; for (let y = 1.6; y < -F; y += 2.6) rings.push({ g: new THREE.TorusGeometry(2.0, 0.09, 8, 48), m: M(sx * L, y, sz * L, Math.PI / 2) });
    const rm = new THREE.Mesh(merge(rings), frame); dome.add(rm);
    // corridor: a rounded tube from the glass to the shaft, set into the plinth
    const cor = new THREE.Mesh(new THREE.CapsuleGeometry(1.35, 1.3, 8, 24).rotateZ(Math.PI / 2), concrete);
    cor.position.set(sx * 8.3, 1.2, sz * 8.3); cor.rotation.y = -ENTRY; cor.castShadow = true; cor.receiveShadow = true; dome.add(cor);
    const port = []; for (let y = 2.2; y < -F - 1; y += 2.6) for (let k = 0; k < 3; k++) { const a = ENTRY + Math.PI + (k - 1) * 0.9; port.push({ g: new THREE.CircleGeometry(0.28, 20), m: M(sx * L + Math.cos(a) * 1.98, y + 1.0, sz * L + Math.sin(a) * 1.98, 0, -a + Math.PI / 2) }); }
    const pm2 = new THREE.Mesh(merge(port), std(0xffd7a0, { emissive: 0xffb060, emissiveIntensity: 2.4 })); dome.add(pm2);
  }

  /* ---------- the restaurant inside ---------- */
  const TABLES = [];
  const inside = new THREE.Group(); dome.add(inside);
  const deckTex = ctex(1024, 1024, (x, w) => {
    x.fillStyle = '#7a4f33'; x.fillRect(0, 0, w, w); const r = rng(11);
    for (let i = 0; i < 64; i++) { const y = i * 16; x.fillStyle = `hsl(${24 + r() * 6},${38 + r() * 10}%,${28 + r() * 9}%)`; x.fillRect(0, y + 1, w, 15); x.fillStyle = 'rgba(0,0,0,.35)'; x.fillRect(0, y, w, 1); for (let k = 0; k < 4; k++) { x.fillStyle = 'rgba(0,0,0,.3)'; x.fillRect(r() * w, y, 1, 16); } }
    for (let i = 0; i < 2400; i++) { x.fillStyle = `rgba(${r() > 0.5 ? '255,220,180' : '40,20,10'},.05)`; x.fillRect(r() * w, r() * w, 20 + r() * 80, 1); }
  }, { repeat: true });
  deckTex.repeat.set(3, 3);
  const deckMat = patch(new THREE.MeshStandardMaterial({ map: deckTex, roughness: 0.42, envMap: inEnv, envMapIntensity: 0.7 }), { kind: 'inside' });
  const deck = new THREE.Mesh(new THREE.CircleGeometry(R - 0.02, 96).rotateX(-Math.PI / 2), deckMat); deck.receiveShadow = true; deck.name = 'deck'; inside.add(deck);
  const inMat = (c, o = {}) => patch(new THREE.MeshStandardMaterial({ color: c, roughness: 0.6, envMap: inEnv, envMapIntensity: 0.9, ...o }), { kind: 'inside' });
  const cloth = inMat(0xe4dccd, { roughness: 0.9 }), walnut = inMat(0x4a2e1e, { roughness: 0.45 }), brass = inMat(0xd4a860, { roughness: 0.25, metalness: 0.9 }),
    velvet = inMat(0x0f5866, { roughness: 0.78 }), velvetHi = inMat(0xe2a14a, { roughness: 0.7, emissive: 0x3a1c00 }), stone = inMat(0xece6dc, { roughness: 0.3 }), porcelain = inMat(0xffffff, { roughness: 0.25 }),
    flame = inMat(0xffd9a0, { emissive: 0xffa040, emissiveIntensity: 3 });
  // central bar with a glowing rim
  {
    const bar = merge([
      { g: lathe([[0.9, 0], [1.25, 0], [1.3, 0.05], [1.3, 0.98], [0.9, 0.98]], 64) },
    ]);
    const bm = new THREE.Mesh(bar, walnut); inside.add(bm);
    const top = new THREE.Mesh(lathe([[0.82, 1.02], [1.42, 1.02], [1.46, 1.05], [1.46, 1.09], [1.42, 1.12], [0.82, 1.12]], 64), stone); inside.add(top);
    const glow = new THREE.Mesh(new THREE.TorusGeometry(1.33, 0.025, 6, 96).rotateX(Math.PI / 2), inMat(0xffe3b0, { emissive: 0xffb050, emissiveIntensity: 3 })); glow.position.y = 0.92; inside.add(glow);
    const inner = new THREE.Mesh(lathe([[0, 0.3], [0.88, 0.3], [0.88, 0.97], [0, 0.97]], 48), inMat(0x0e3c47, { emissive: 0x06303a, emissiveIntensity: 1 })); inside.add(inner);
    for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; const b = new THREE.Mesh(lathe([[0, 1.12], [0.05, 1.12], [0.05, 1.18], [0.035, 1.2], [0.035, 1.42], [0.06, 1.48], [0.058, 1.5], [0, 1.5]], 14), porcelain); b.position.set(Math.cos(a) * 1.15, 0, Math.sin(a) * 1.15); inside.add(b); }
  }
  // jellyfish chandelier, clustered round the axis so the camera can come down through the skylight
  const jellies = [];
  {
    const bell = lathe([[0, 0.42], [0.18, 0.4], [0.32, 0.3], [0.38, 0.14], [0.4, 0.0], [0.36, 0.02], [0.3, 0.12], [0.16, 0.24], [0, 0.27]], 32);
    const jm = new THREE.ShaderMaterial({
      uniforms: { ...WU }, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending,
      vertexShader: 'varying vec3 vN; varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position,1.); vW = w.xyz; vN = normalize(mat3(modelMatrix)*normal); gl_Position = projectionMatrix*viewMatrix*w; }',
      fragmentShader: `varying vec3 vN; varying vec3 vW;\n${OPTICS}\nvoid main(){ vec3 V = normalize(uCam - vW); float f = pow(1.0 - abs(dot(normalize(vN), V)), 1.6); vec3 c = vec3(1.0, 0.72, 0.5) * (0.25 + 1.6 * f); c *= lrTrans(vW); gl_FragColor = vec4(c, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
    });
    const tent = []; for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI * 2; tent.push({ g: tube([[Math.cos(a) * 0.3, 0.02, Math.sin(a) * 0.3], [Math.cos(a + 0.4) * 0.26, -0.5, Math.sin(a + 0.4) * 0.26], [Math.cos(a - 0.2) * 0.2, -1.1, Math.sin(a - 0.2) * 0.2], [Math.cos(a + 0.3) * 0.16, -1.6, Math.sin(a + 0.3) * 0.16]], 0.012, 16, 4) }); }
    const tg = merge(tent);
    const spots = [[0.75, 4.6, 0.0, 1.0], [0.9, 5.05, 2.2, 0.8], [0.6, 4.2, 4.1, 0.75], [0.95, 3.9, 1.1, 0.7], [0.4, 5.3, 3.2, 0.65], [0.85, 4.4, 5.3, 0.85], [0.3, 3.85, 0.4, 0.6]];
    spots.forEach(([r, y, a, s], i) => {
      const g = new THREE.Group(); g.position.set(Math.cos(a) * r, y, Math.sin(a) * r); g.scale.setScalar(s);
      g.add(new THREE.Mesh(bell, jm), new THREE.Mesh(tg, jm));
      const wire = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.004, R - y - 0.4, 4), brass); wire.position.y = (R - y - 0.4) / 2 / s + 0.42; wire.scale.setScalar(1 / s); wire.scale.y = 1 / s; g.add(wire);
      inside.add(g); jellies.push({ g, ph: i * 1.3, y, s });
    });
    anim.push((t) => jellies.forEach((j) => { const k = 1 + Math.sin(t * 1.4 + j.ph) * 0.05; j.g.scale.set(j.s * k, j.s * (2 - k), j.s * k); j.g.position.y = j.y + Math.sin(t * 0.5 + j.ph) * 0.06; }));
  }
  // tables: ten round the ring, each looking out through its own pane
  const TDATA = [
    { id: 'T1', seats: 2, view: 'blue' }, { id: 'T2', seats: 4, view: 'blue' }, { id: 'T3', seats: 2, view: 'reef' }, { id: 'T4', seats: 6, view: 'reef' },
    { id: 'T5', seats: 2, view: 'reef' }, { id: 'T6', seats: 4, view: 'reef' }, { id: 'T7', seats: 2, view: 'shark' }, { id: 'T8', seats: 6, view: 'shark' },
    { id: 'T9', seats: 2, view: 'shark' }, { id: 'T10', seats: 4, view: 'blue' },
  ];
  const RT = 5.25;
  const backP = [[0.26, 0.0], [0.3, 0.06], [0.3, 0.42], [0.26, 0.46], [0.22, 0.42], [0.22, 0.06]];
  const chairGeo = merge([
    { g: rbox(0.5, 0.12, 0.48, 0.05), m: M(0, 0.46, 0) },
    { g: lathe([...backP, backP[0]], 20, Math.PI * 0.5, Math.PI), m: M(0, 0.42, 0.02) },
    ...latheCaps(backP, Math.PI * 0.5, Math.PI).map((g) => ({ g, m: M(0, 0.42, 0.02) })),
  ]);
  const legGeo = merge([{ g: lathe([[0, 0.0], [0.2, 0.0], [0.21, 0.02], [0.05, 0.05], [0.035, 0.1], [0.035, 0.4], [0.16, 0.41], [0.16, 0.44], [0, 0.44]], 18) }]);
  const tableLeg = lathe([[0, 0], [0.32, 0], [0.33, 0.03], [0.08, 0.07], [0.05, 0.12], [0.05, 0.68], [0.12, 0.72], [0, 0.72]], 24);
  const clothRound = (r) => lathe([[0, 0.775], [r, 0.775], [r + 0.03, 0.76], [r + 0.04, 0.72], [r + 0.04, 0.5], [r + 0.025, 0.5], [r + 0.02, 0.72], [r - 0.02, 0.745], [0, 0.745]], 48);
  const chairs = [], tops = [];
  TDATA.forEach((d, i) => {
    const a = ENTRY + 0.55 + i * 0.576, dir = new THREE.Vector3(Math.cos(a), 0, Math.sin(a)), tan = new THREE.Vector3(-dir.z, 0, dir.x);
    const r = d.seats === 6 ? 0.52 : d.seats === 4 ? 0.5 : 0.4, long = d.seats === 6 ? 1.75 : 1;
    const c = dir.clone().multiplyScalar(RT);
    const grp = new THREE.Group(); grp.position.copy(c); grp.rotation.y = -a + Math.PI / 2; inside.add(grp);
    // the cloth is the visible top; the table top itself is hidden inside it
    const cl = new THREE.Mesh(clothRound(r), cloth); cl.scale.set(long, 1, 1); cl.castShadow = true; cl.receiveShadow = true; grp.add(cl);
    const lg = new THREE.Mesh(tableLeg, walnut); grp.add(lg);
    if (long > 1) { const l2 = lg.clone(); l2.position.x = 0.5; lg.position.x = -0.5; grp.add(l2); }
    const candle = new THREE.Mesh(lathe([[0, 0.779], [0.04, 0.779], [0.045, 0.79], [0.045, 0.9], [0, 0.9]], 16), inMat(0xe9eef0, { roughness: 0.1, transparent: true, opacity: 0.55, depthWrite: false })); grp.add(candle);
    const fl = new THREE.Mesh(new THREE.SphereGeometry(0.012, 8, 6), flame); fl.position.y = 0.83; fl.scale.y = 1.8; grp.add(fl);
    // seats: who sits where, in table space (z = towards the glass)
    const S = d.seats === 2 ? [[0, -0.66, 0], [0.62, -0.25, -1.1]] : d.seats === 4 ? [[0, -0.72, 0], [0.74, 0, -Math.PI / 2], [-0.74, 0, Math.PI / 2], [0, 0.72, Math.PI]]
      : [[-0.5, -0.74, 0], [0.5, -0.74, 0], [1.22, 0, -Math.PI / 2], [-1.22, 0, Math.PI / 2], [-0.5, 0.74, Math.PI], [0.5, 0.74, Math.PI]];
    S.forEach(([x, z, ry], k) => {
      chairs.push({ m: new THREE.Matrix4().compose(c.clone().add(tan.clone().multiplyScalar(-x)).addScaledVector(dir, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, -a + Math.PI / 2 + ry, 0)), new THREE.Vector3(1, 1, 1)), table: i, main: k === 0 });
      if (k < Math.min(d.seats, 4)) {
        const pl = new THREE.Mesh(lathe([[0, 0.779], [0.13, 0.779], [0.14, 0.784], [0.12, 0.79], [0, 0.79]], 24), porcelain);
        pl.position.set(x * 0.55 * (long > 1 ? 1 : 1), 0, z * 0.48); pl.position.x = -x * 0.55; grp.add(pl);
      }
    });
    // seat position for the camera: the main chair, looking out through the glass
    const seat = c.clone().addScaledVector(dir, -0.66);
    const glowS = glowSprite(glowMat(0xffb060, 0.9, { optics: false }), 0.5); glowS.position.set(D.x + c.x, F + 0.86, D.z + c.z); scene.add(glowS);
    const hl = new THREE.Mesh(new THREE.TorusGeometry(Math.max(r * long, r) + 0.5, 0.025, 6, 64).rotateX(Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x7ff0e0, transparent: true, opacity: 0, depthWrite: false }));
    hl.position.set(c.x, 0.02, c.z); if (long > 1) { hl.scale.set(1, 1, 0.62); hl.rotation.y = -a + Math.PI / 2; } inside.add(hl);
    tops.push(cl);
    TABLES.push({ ...d, i, a, dir, c: new THREE.Vector3(D.x + c.x, F, D.z + c.z), seat: new THREE.Vector3(D.x + seat.x, F, D.z + seat.z), mesh: cl, hl, r: r * long });
  });
  const iChair = new THREE.InstancedMesh(chairGeo, velvet, chairs.length), iLeg = new THREE.InstancedMesh(legGeo, brass, chairs.length);
  chairs.forEach((ch, i) => { iChair.setMatrixAt(i, ch.m); iLeg.setMatrixAt(i, ch.m); });
  iChair.castShadow = true; iChair.receiveShadow = true; inside.add(iChair, iLeg);
  const hideM = new THREE.Matrix4().makeScale(0, 0, 0);
  function hideChairOf(ti) {
    chairs.forEach((ch, i) => { const m = ch.table === ti && ch.main ? hideM : ch.m; iChair.setMatrixAt(i, m); iLeg.setMatrixAt(i, m); });
    iChair.instanceMatrix.needsUpdate = true; iLeg.instanceMatrix.needsUpdate = true;
  }
  // light: a warm pool from the chandelier, plus a glow you can see from outside
  const pl = new THREE.PointLight(0xffb36b, 34, 16, 1.6); pl.position.set(0, 4.2, 0); inside.add(pl);
  const pl2 = new THREE.PointLight(0xffc890, 5, 9, 1.8); pl2.position.set(0, 1.6, 0); inside.add(pl2);
  const domeGlow = glowSprite(glowMat(0xffa860, 0.55), 22); domeGlow.position.set(D.x, F + 3.2, D.z); domeGlow.renderOrder = 3; scene.add(domeGlow);
  const ringGlows = []; for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2 + 0.3; const s = glowSprite(glowMat(0xffd6a0, 0.7, { optics: false }), 1.2); s.position.set(D.x + Math.cos(a) * 1.1, F + 4.3 + (i % 2) * 0.6, D.z + Math.sin(a) * 1.1); scene.add(s); ringGlows.push(s); }

  // pick a table with a ray (world space)
  const rc = new THREE.Raycaster();
  function pickTable(origin, dir) {
    rc.set(origin, dir); rc.far = 80;
    const hits = rc.intersectObjects(tops, false);
    if (!hits.length) {
      // a forgiving pick: nearest table to where the ray meets the deck
      if (Math.abs(dir.y) < 1e-3) return -1;
      const t = (F + 0.78 - origin.y) / dir.y; if (t < 0) return -1;
      const p = origin.clone().addScaledVector(dir, t); let best = -1, bd = 1.0;
      TABLES.forEach((T, i) => { const d = Math.hypot(p.x - T.c.x, p.z - T.c.z) - T.r; if (d < bd) { bd = d; best = i; } });
      return best;
    }
    return tops.indexOf(hits[0].object);
  }
  function setMarks(hover, sel, x) {
    TABLES.forEach((T, i) => { const on = i === sel ? 0.95 : i === hover ? 0.6 : 0; T.hl.material.opacity = on * x; T.hl.visible = on * x > 0.01; T.hl.material.color.set(i === sel ? 0xffc46b : 0x7ff0e0); });
  }

  return {
    scene, terrain, sun, hemi, sky, water, waterMat, glass, glassU, dome, boat, TABLES, RIBS, anim, jellies, setRegion, pickTable, setMarks, hideChairOf,
    env: { skyEnv, uwEnv, inEnv }, lamps, Q, std,
  };
}
