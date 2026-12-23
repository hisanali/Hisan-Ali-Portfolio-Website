// The desert surface: rings of ever-coarser grid around the camera, shaded per pixel from baked dune data.
import * as THREE from '/templates/lib/three.module.min.js';
import { PERIOD, WIND, random, noise } from './terrain.js?v=1';
import { ATMOSPHERE, SUNLIGHT } from './sky.js?v=1';
import { target } from './course.js?v=1';

// Slopes, shadow depth and hollowness, half-float, with hand-made mips (not every phone can generate them).
function bakeSurface(t) {
  const n = t.res, { H, S, cell } = t, half = THREE.DataUtils.toHalfFloat;
  let data = new Float32Array(n * n * 4);
  const w = Math.round(14 / cell);
  for (let j = 0; j < n; j++) {
    const up = ((j + n - 1) % n) * n, dn = ((j + 1) % n) * n, up2 = ((j + n - w) % n) * n, dn2 = ((j + w) % n) * n, row = j * n;
    for (let i = 0; i < n; i++) {
      const a = (row + i) * 4, h = H[row + i], l = (i + n - 1) % n, r = (i + 1) % n;
      data[a] = (H[row + r] - H[row + l]) / (2 * cell); data[a + 1] = (H[dn + i] - H[up + i]) / (2 * cell);
      data[a + 2] = Math.max(-40, S[row + i] - h);
      data[a + 3] = h - (H[row + (i + w) % n] + H[row + (i + n - w) % n] + H[dn2 + i] + H[up2 + i]) * 0.25;
    }
  }
  const mipmaps = []; let size = n;
  for (;;) {
    const out = new Uint16Array(size * size * 4); for (let i = 0; i < out.length; i++) out[i] = half(data[i]);
    mipmaps.push({ data: out, width: size, height: size });
    if (size === 1 || size % 2) break;
    const m = size >> 1, next = new Float32Array(m * m * 4);
    for (let j = 0; j < m; j++) for (let i = 0; i < m; i++) for (let k = 0; k < 4; k++) { const a = (j * 2 * size + i * 2) * 4 + k; next[(j * m + i) * 4 + k] = (data[a] + data[a + 4] + data[a + size * 4] + data[a + size * 4 + 4]) * 0.25; }
    data = next; size = m;
  }
  const tex = new THREE.DataTexture(mipmaps[0].data, n, n, THREE.RGBAFormat, THREE.HalfFloatType);
  if (mipmaps.length > 1) { tex.mipmaps = mipmaps; tex.minFilter = THREE.LinearMipmapLinearFilter; tex.anisotropy = 8; } else tex.minFilter = THREE.LinearFilter;
  tex.magFilter = THREE.LinearFilter; tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.needsUpdate = true; return tex;
}

// Tiling wind ripples: slopes in RG, height in B, loose grain in A. Steep on the lee side, like the real thing.
function rippleTexture() {
  const n = 512, h = new Float32Array(n * n), out = new Uint8Array(n * n * 4), rnd = random(5), s = PERIOD / n;
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const x = i * s, z = j * s, a = noise(x, z, 3, 11), b = noise(x, z, 7, 31), c = noise(x, z, 17, 53);
    let p = i / n * 15 + a * 1.2 + b * 0.3 + c * 0.05; p -= Math.floor(p);
    const crest = p < 0.7 ? p / 0.7 : 1 - (p - 0.7) / 0.3, soft = crest * crest * (3 - 2 * crest);
    h[j * n + i] = soft * (0.75 + 0.35 * noise(x, z, 9, 71)) + noise(x, z, 60, 3) * 0.07;
  }
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const a = (j * n + i) * 4, dx = h[j * n + (i + 1) % n] - h[j * n + (i + n - 1) % n], dz = h[((j + 1) % n) * n + i] - h[((j + n - 1) % n) * n + i];
    out[a] = Math.min(255, Math.max(0, 127.5 + dx * 420)); out[a + 1] = Math.min(255, Math.max(0, 127.5 + dz * 420)); out[a + 2] = Math.min(255, Math.max(0, h[j * n + i] * 210 + 20)); out[a + 3] = 88 + rnd() * 80;
  }
  const t = new THREE.DataTexture(out, n, n); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 8; t.needsUpdate = true; return t;
}
// Soft clouds of variation for colour, streaks and blowing sand.
function blotchTexture() {
  const n = 256, out = new Uint8Array(n * n * 4), s = PERIOD / n;
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) for (let k = 0; k < 4; k++) { const x = i * s, z = j * s, c = [4, 9, 5, 14][k], o = k * 37 + 2;
    out[(j * n + i) * 4 + k] = 255 * Math.min(1, Math.max(0, 0.5 + noise(x, z, c, o) * 0.55 + noise(x, z, c * 2, o + 9) * 0.28 + noise(x, z, c * 4, o + 21) * 0.15 + noise(x, z, c * 9, o + 5) * 0.08)); }
  const t = new THREE.DataTexture(out, n, n); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.magFilter = THREE.LinearFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.needsUpdate = true; return t;
}

export const SHADOW_GLSL = /* glsl */`
float castMask(sampler2D map, mat4 m, vec3 p, float blur) {
  vec3 c = (m * vec4(p, 1.)).xyz; vec2 e = min(c.xy, 1. - c.xy);
  if (min(e.x, e.y) < .0) return 0.;
  float s = 0.; vec2 o = vec2(blur, 0.);
  for (int i = 0; i < 8; i++) { o = mat2(.7071, .7071, -.7071, .7071) * o; vec4 t = texture2D(map, c.xy + o * (i % 2 == 0 ? 1. : .45)); s += c.z > t.g / max(t.r, .004) + .004 ? t.r : 0.; }
  return s * .125 * smoothstep(0., .04, min(e.x, e.y));
}`;

export function makeSand(terrain, quality) {
  const hTex = new THREE.DataTexture(terrain.H, terrain.res, terrain.res, THREE.RedFormat, THREE.FloatType); hTex.needsUpdate = true;
  const surface = bakeSurface(terrain);
  const N = quality.rings, TILE = 32, LEVELS = 6, BASE = quality.cell, SNAP = BASE * 2 ** LEVELS;
  const uniforms = {
    uH: { value: hTex }, uB: { value: surface }, uRip: { value: rippleTexture() }, uBlot: { value: blotchTexture() }, uTime: { value: 0 }, uOrigin: { value: new THREE.Vector2() },
    uSunE: { value: SUNLIGHT }, uTarget: { value: new THREE.Vector2(target.x, target.z) },
    uGliderMap: { value: null }, uGliderMat: { value: new THREE.Matrix4() }, uGliderBlur: { value: 0.01 }, uPropMap: { value: null }, uPropMat: { value: new THREE.Matrix4() },
  };
  const geo = new THREE.InstancedBufferGeometry(), verts = [], index = [];
  for (let j = 0; j <= TILE; j++) for (let i = 0; i <= TILE; i++) verts.push(i, 0, j);
  for (let j = 0; j < TILE; j++) for (let i = 0; i < TILE; i++) { const a = j * (TILE + 1) + i, b = a + 1, c = a + TILE + 1, d = c + 1; (i + j) % 2 ? index.push(a, c, b, b, c, d) : index.push(a, c, d, a, d, b); }
  geo.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3)); geo.setIndex(index);
  const tiles = [];
  for (let l = 0; l < LEVELS; l++) { const cell = BASE * 2 ** l, hole = l ? N / 2 : 0;
    for (let j = -N; j < N; j += TILE) for (let i = -N; i < N; i += TILE) if (!(i >= -hole && i < hole && j >= -hole && j < hole)) tiles.push([i, j, cell]); }
  const inst = new THREE.InstancedBufferAttribute(new Float32Array(tiles.length * 3), 3); inst.setUsage(THREE.DynamicDrawUsage); geo.setAttribute('aTile', inst);

  const mat = new THREE.ShaderMaterial({ uniforms,
    vertexShader: /* glsl */`
      precision highp sampler2D; attribute vec3 aTile; uniform sampler2D uH; uniform vec2 uOrigin; varying vec3 vW;
      const float R = ${terrain.res}.0; const int RI = ${terrain.res};
      float at(ivec2 p) { p = ((p % RI) + RI) % RI; return texelFetch(uH, p, 0).r; }
      float height(vec2 w) { vec2 u = w * (R / ${PERIOD}.0), f = fract(u); ivec2 i = ivec2(floor(u)); return mix(mix(at(i), at(i + ivec2(1, 0)), f.x), mix(at(i + ivec2(0, 1)), at(i + ivec2(1, 1)), f.x), f.y); }
      void main() {
        vec2 g = aTile.xy + position.xz, w = uOrigin + g * aTile.z, e = vec2(0.);
        // Stitch each ring to the coarser one outside it.
        if (abs(g.x) > ${N}.0 - .5 && mod(g.y, 2.) > .5) e.y = aTile.z; if (abs(g.y) > ${N}.0 - .5 && mod(g.x, 2.) > .5) e.x = aTile.z;
        float h = e.x + e.y > 0. ? (height(w + e) + height(w - e)) * .5 : height(w);
        vW = vec3(w.x, h, w.y); gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.);
      }`,
    fragmentShader: /* glsl */`
      precision highp float; varying vec3 vW;
      uniform sampler2D uB, uRip, uBlot, uGliderMap, uPropMap; uniform mat4 uGliderMat, uPropMat; uniform float uTime, uGliderBlur; uniform vec3 uSunE; uniform vec2 uTarget;
      const vec2 WIND = vec2(${WIND.x.toFixed(5)}, ${WIND.z.toFixed(5)});
      ${ATMOSPHERE} ${SHADOW_GLSL}
      float hash(vec2 p) { p = fract(p * vec2(443.897, 441.423)); p += dot(p, p.yx + 19.19); return fract((p.x + p.y) * p.x); }
      void main() {
        vec3 V = cameraPosition - vW; float dist = length(V); V /= dist;
        vec4 b = texture2D(uB, vW.xz / ${PERIOD}.0 + ${(0.5 / terrain.res).toFixed(8)});
        vec4 big = texture2D(uBlot, vW.xz / 2048.), mid = texture2D(uBlot, vW.xz / 230.);
        vec2 w = vec2(dot(vW.xz, WIND), dot(vW.xz, vec2(-WIND.y, WIND.x)));
        float down = -dot(b.xy, WIND), slip = smoothstep(.36, .5, down), crest = smoothstep(.35, 1.9, b.w), hollow = smoothstep(.2, -2.6, b.w);

        // Ripples at hand size, then broad ones that show from the air. Slip faces stay smooth.
        vec2 bend = (big.xy - .5) * 22. + (mid.xy - .5) * .22;
        vec4 r1 = texture2D(uRip, (w + bend) / 7.5), r2 = texture2D(uRip, mat2(.985, .173, -.173, .985) * (w + bend * 1.6) / 29. + .37);
        vec4 fine = texture2D(uRip, vW.xz / 1.7);
        float rough = (1. - slip) * (.45 + .75 * mid.z);
        vec2 rs = (r1.xy - .5) * .6 * rough + (r2.xy - .5) * .36 * rough * smoothstep(18., 120., dist) * smoothstep(.3, .62, mid.w) * (1. - .5 * hollow);
        // Avalanche tongues on the slip face.
        float tongue = texture2D(uBlot, vec2(w.y / 34., w.x / 260.)).w - .5; rs += vec2(0., tongue * .2) * slip;
        rs += (fine.ww - .333) * .14 * smoothstep(60., 6., dist) * vec2(1., -1.);
        vec2 s = b.xy + WIND * rs.x + vec2(-WIND.y, WIND.x) * rs.y;
        vec3 n = normalize(vec3(-s.x, 1., -s.y)), nb = normalize(vec3(-b.x, 1., -b.y));

        // Iron-red grains, paler where the wind sorts them, coarse and dull in the hollows.
        vec3 sand = mix(vec3(.60, .315, .135), vec3(.69, .425, .215), clamp(big.x * 1.5 - .4 + crest * .35, 0., 1.));
        sand = mix(sand, vec3(.55, .37, .225), hollow * (.35 + .4 * mid.y));
        sand *= .93 + .14 * mid.w; sand *= 1. - .16 * (1. - r1.z) * rough * smoothstep(140., 10., dist);
        sand *= 1. + (fine.w - .5) * .5 * smoothstep(45., 3., dist);

        // Lime rings on the landing ground.
        float td = length(vW.xz - uTarget);
        if (td < 30.) { float ring = max(smoothstep(.75, .45, abs(td - 24.)), max(smoothstep(.75, .45, abs(td - 13.)), smoothstep(2.6, 2.3, td))); sand = mix(sand, vec3(.86, .82, .74), ring * smoothstep(.18, .5, mid.y * .6 + fine.w * .55)); }

        // Direct sun: dune shadow, then the wing and the things standing on the sand.
        float lit = smoothstep(.55, -.35, b.z + (mid.x - .5) * .3);
        float wing = castMask(uGliderMap, uGliderMat, vW, uGliderBlur), props = castMask(uPropMap, uPropMat, vW, .0012);
        lit *= (1. - .93 * wing) * (1. - .93 * props);
        float ndl = max(dot(n, SUN), 0.) * smoothstep(-.02, .1, dot(nb, SUN)), nv = max(dot(n, V), 0.);
        vec3 c = sand * uSunE * ndl * lit;
        // Loose grains scatter forward at a low angle, which gives sunward slopes their sheen.
        vec3 hv = normalize(V + SUN); float graze = pow(1. - max(dot(V, hv), 0.), 3.);
        c += uSunE * lit * smoothstep(0., .15, ndl) * (vec3(1., .72, .44) * graze * .42 * pow(max(dot(n, hv), 0.), 6.));
        float spark = hash(floor(vW.xz * 34.)); c += uSunE * lit * ndl * step(.9972, spark) * smoothstep(26., 3., dist) * pow(max(dot(normalize(n + (spark - .9985) * 90.), hv), 0.), 4.) * 1.7;
        // Shade: blue from above, warm bounce from the lit sand around.
        float ao = clamp(1. + b.w * .07, .55, 1.1);
        vec3 sky = mix(vec3(.35, .30, .28), vec3(.27, .33, .47), clamp(n.y * 1.25 - .2 - n.x * .12, 0., 1.));
        c += sand * (sky + vec3(.30, .15, .06) * smoothstep(.1, .55, length(b.xy))) * ao * 1.05;

        // Sand snaking off the crests.
        vec2 q = vec2(w.x / 120. - uTime * .042, w.y / 38.); float blow = texture2D(uBlot, q + mid.xy * .16).y * texture2D(uBlot, q * 1.9 + .4).x;
        c = mix(c, (vec3(.55, .37, .24) + sand * .5) * mix(.45, 1.25, lit), smoothstep(.27, .55, blow) * (crest * .55 + .12) * (1. - slip) * .34);

        gl_FragColor = vec4(applyHaze(c, vW, cameraPosition), 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }` });
  const mesh = new THREE.Mesh(geo, mat); mesh.frustumCulled = false;
  const frustum = new THREE.Frustum(), pv = new THREE.Matrix4(), ball = new THREE.Sphere();
  mesh.update = (camera, time) => {
    uniforms.uTime.value = time; const o = uniforms.uOrigin.value.set(Math.round(camera.position.x / SNAP) * SNAP, Math.round(camera.position.z / SNAP) * SNAP);
    frustum.setFromProjectionMatrix(pv.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse));
    let n = 0; const a = inst.array;
    for (const [i, j, cell] of tiles) { ball.center.set(o.x + (i + TILE / 2) * cell, 35, o.y + (j + TILE / 2) * cell); ball.radius = TILE / 2 * cell * 1.42 + 42; if (frustum.intersectsSphere(ball)) { a[n * 3] = i; a[n * 3 + 1] = j; a[n++ * 3 + 2] = cell; } }
    geo.instanceCount = n; inst.needsUpdate = true;
  };
  mesh.uniforms = uniforms; return mesh;
}
