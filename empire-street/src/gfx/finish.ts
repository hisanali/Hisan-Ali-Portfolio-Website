// What things are made of. Every prop in the game is one vertex-coloured mesh, so its material cannot
// come from texture sheets: instead each part remembers its own shape and what it is made of, and the
// shader works out the grain of the timber, the brushing of the steel, the weave of the cloth, the worn
// edges and the way each of them takes the light. Highlights are a real microfacet model (GGX with
// Fresnel), reflections come from the room or the sky round the thing, and all detail fades out before
// it is finer than a pixel, so nothing shimmers.

import * as THREE from 'three';

export const KIND = { plain: 0, wood: 1, paint: 2, lacquer: 3, steel: 4, iron: 5, brass: 6, cloth: 7, glaze: 8, rubber: 9, leaf: 10, glass: 11, leather: 12, stone: 13, coat: 14, chrome: 15, window: 16, lens: 17, lamp: 18 } as const;
export type Kind = keyof typeof KIND;

const c = new THREE.Color(), hsl = { h: 0, s: 0, l: 0 };
const guessed = new Map<number, Kind>();
/** What something this colour is most likely made of. Anything else is said where the part is made. */
export function guess(color: number): Kind {
  let k = guessed.get(color); if (k) return k;
  c.set(color).getHSL(hsl, THREE.SRGBColorSpace); const { h, s, l } = hsl;
  if (s < 0.14) k = l > 0.8 ? 'glaze' : l > 0.36 ? 'steel' : 'iron';
  else if (h > 0.085 && h < 0.135 && s > 0.42 && l > 0.34 && l < 0.72) k = 'brass';
  else if (h > 0.03 && h < 0.115 && s < 0.62 && l < 0.7) k = 'wood';
  else if (h > 0.5 && h < 0.66 && s < 0.34 && l > 0.36 && l < 0.8) k = 'steel';
  else if (h > 0.2 && h < 0.42 && s < 0.6 && l < 0.6 && l > 0.2) k = 'leaf';
  else k = l > 0.84 ? 'glaze' : 'paint';
  guessed.set(color, k); return k;
}

/** Sizes are kept in 1/512 m, which is finer than anything seen, and reaches 64 m. */
const FINE = 512;
export type Shape = 'box' | 'rod' | 'ball';
let count = 0;
/** Remember where each corner is on its own part, longest side first, before the part is put in its place. */
export function mark(g: THREE.BufferGeometry, scale: [number, number, number], shape: Shape, kind: Kind) {
  const p = g.getAttribute('position'), n = p.count, at = new Int16Array(n * 4), half = new Int16Array(n * 4), lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9];
  const get = (i: number, a: number) => (a === 0 ? p.getX(i) : a === 1 ? p.getY(i) : p.getZ(i)) * scale[a];
  for (let i = 0; i < n; i++) for (let a = 0; a < 3; a++) { const v = get(i, a); if (v < lo[a]) lo[a] = v; if (v > hi[a]) hi[a] = v; }
  const h = [0, 1, 2].map(a => Math.min(63, (hi[a] - lo[a]) / 2)), mid = [0, 1, 2].map(a => (hi[a] + lo[a]) / 2);
  // A rod's grain runs along it. A wide flat round is a turned board instead.
  let order = [0, 1, 2], form = 0;
  if (shape === 'rod') { if (h[1] < h[0] * 0.6) { order = [0, 2, 1]; form = 2; } else { order = [1, 0, 2]; form = 1; } }
  else { order.sort((a, b) => h[b] - h[a]); form = shape === 'ball' ? 3 : 0; }
  const seed = (count = (count * 73 + 41) % 251), w = KIND[kind] + 32 * form + 128 * seed;
  for (let i = 0; i < n; i++) {
    for (let a = 0; a < 3; a++) { at[i * 4 + a] = Math.max(-32767, Math.min(32767, Math.round((get(i, order[a]) - mid[order[a]]) * FINE))); half[i * 4 + a] = Math.round(h[order[a]] * FINE); }
    at[i * 4 + 3] = w;
  }
  g.setAttribute('aPart', new THREE.BufferAttribute(at, 4)); g.setAttribute('aHalf', new THREE.BufferAttribute(half, 4));
}

/** One small tile everything is made with: soft cloudiness, fine tooth, long fibres, and scratches. Mip levels take it away with distance. */
let tile: THREE.DataTexture | undefined;
export function nap() {
  if (tile) return tile;
  const N = 256, out = new Uint8Array(N * N * 4); let seed = 90210;
  const rnd = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  const field = (cx: number, cy: number, gain: number, into: Float32Array) => {
    const g = new Float32Array(cx * cy); for (let i = 0; i < g.length; i++) g[i] = rnd();
    for (let y = 0; y < N; y++) {
      const v = y * cy / N, j = Math.floor(v), fy = v - j, sy = fy * fy * (3 - 2 * fy), a = j % cy * cx, b = (j + 1) % cy * cx;
      for (let x = 0; x < N; x++) { const u = x * cx / N, i = Math.floor(u), fx = u - i, sx = fx * fx * (3 - 2 * fx), i1 = (i + 1) % cx; into[y * N + x] += gain * ((g[a + i] * (1 - sx) + g[a + i1] * sx) * (1 - sy) + (g[b + i] * (1 - sx) + g[b + i1] * sx) * sy); }
    }
  };
  const soft = new Float32Array(N * N), tooth = new Float32Array(N * N), fibre = new Float32Array(N * N), marks = new Float32Array(N * N);
  field(4, 4, 0.5, soft); field(8, 8, 0.27, soft); field(16, 16, 0.15, soft); field(32, 32, 0.08, soft);
  field(64, 64, 0.45, tooth); field(128, 128, 0.55, tooth);
  field(3, 24, 0.4, fibre); field(4, 64, 0.35, fibre); field(9, 128, 0.25, fibre);
  for (let i = 0; i < 90; i++) { let x = rnd() * N, y = rnd() * N; const a = (rnd() - 0.5) * 1.1 + (rnd() > 0.7 ? 1.5 : 0), long = 12 + rnd() * 60, k = 0.35 + rnd() * 0.65; for (let j = 0; j < long; j++) { const e = Math.sin(j / long * Math.PI) * k, q = ((y | 0) & 255) * N + ((x | 0) & 255); marks[q] = Math.max(marks[q], e); x += Math.cos(a); y += Math.sin(a); } }
  const put = (f: Float32Array, k: number, spread = 1) => { for (let i = 0; i < f.length; i++) out[i * 4 + k] = Math.max(0, Math.min(255, ((f[i] - 0.5) * spread + 0.5) * 255)); };
  put(soft, 0, 1.7); put(tooth, 1, 1.4); put(fibre, 2, 1.8); for (let i = 0; i < marks.length; i++) out[i * 4 + 3] = marks[i] * 255;
  tile = new THREE.DataTexture(out, N, N); tile.wrapS = tile.wrapT = THREE.RepeatWrapping; tile.generateMipmaps = true; tile.minFilter = THREE.LinearMipmapLinearFilter; tile.magFilter = THREE.LinearFilter; tile.anisotropy = 4; tile.needsUpdate = true;
  return tile;
}

export const LAMPS = 4;
/** What there is to be seen in a polished surface, and what lights it: shared by everything, set once a frame. */
export const around = {
  uNap: { value: null as THREE.Texture | null },
  uLookZenith: { value: new THREE.Color(0x3187da) }, uLookRim: { value: new THREE.Color(0xa9defa) }, uLookEarth: { value: new THREE.Color(0x6d6a5c) },
  /** Towards the sun, and how strongly it shines. */
  uLookSun: { value: new THREE.Vector4(0, 1, 0, 1) }, uLookGlow: { value: new THREE.Color(0xfff3dd) },
  uLookSky: { value: null as THREE.Texture | null }, /** Drift of the clouds, how covered the sky is, and how dark. */ uLookAir: { value: new THREE.Vector4() },
  /** The room round the player: middle and turn, then half its width, half its depth, its floor and its height. */
  uRoomAt: { value: new THREE.Vector4(0, 0, 1, 0) }, uRoomBox: { value: new THREE.Vector4(0, 0, 0, 0) },
  uRoomWall: { value: new THREE.Color(0xd8c7a6) }, uRoomFloor: { value: new THREE.Color(0x7a5638) }, uRoomLit: { value: new THREE.Color(1, 1, 1) }, uRoomDay: { value: new THREE.Color(1, 1, 1) },
  uLamp: { value: Array.from({ length: LAMPS }, () => new THREE.Vector4(0, -99, 0, 0)) }, uLampColor: { value: new THREE.Color(0xffd9ac) },
  /** The last picture and its depths, for what stands behind a shiny floor or beyond the water. */
  uLast: { value: null as THREE.Texture | null }, uLastEye: { value: new THREE.Matrix4() }, uLastLens: { value: new THREE.Vector4(1, 1, 0, 0) },
};

/** Light, reflections and lamps, wherever they are wanted. Needs `vWorldAt`. */
/** Phones keep to the sky and the room in their reflections, so they need not even prepare the search through the last picture. */
const MIRRORS = typeof matchMedia === 'undefined' || !matchMedia('(pointer: coarse)').matches;
export const LOOKS = /* glsl */`
uniform sampler2D uNap, uLookSky, uLast; uniform vec3 uLookZenith, uLookRim, uLookEarth, uLookGlow, uRoomWall, uRoomFloor, uRoomLit, uRoomDay, uLampColor;
uniform vec4 uLookSun, uLookAir, uRoomAt, uRoomBox, uLastLens, uLamp[${LAMPS}]; uniform mat4 uLastEye;
/** The sky, the haze along the ground and the roofs in front of it, as they show in something shiny. */
vec3 skyLook(vec3 r, float rough) {
  float y = max(r.y, 0.), soft = .04 + rough * .5;
  vec3 sky = mix(uLookRim, uLookZenith, smoothstep(-rough * .4, .6 + rough * .4, y));
  float cloud = textureLod(uLookSky, r.xz * .32 / (.13 + y) + vec2(uLookAir.x, .36 * uLookAir.x), rough * 7.).r;
  sky = mix(sky, mix(uLookRim * .8, vec3(.96, .95, .92), .7) * uLookAir.z, smoothstep(.45, .7, cloud + .2 * uLookAir.y) * smoothstep(.02, .3, y) * .7);
  // Rooftops along the skyline, never the same height for long.
  float way = atan(r.x, r.z), roofs = .1 + .07 * sin(way * 5. + 1.) + .05 * sin(way * 13.);
  sky = mix(mix(uLookEarth, uLookRim, .35) * .75, sky, smoothstep(roofs - soft, roofs + soft, r.y));
  sky = mix(sky, uLookEarth, 1. - smoothstep(-soft, soft * .5, r.y));
  float d = max(0., dot(r, uLookSun.xyz)); sky += uLookGlow * uLookSun.w * (.22 * pow(d, 6.) + .5 * pow(d, 40.)) * (1. - rough);
  return sky;
}
vec3 roomLocal(vec3 p) { vec2 d = p.xz - uRoomAt.xy; return vec3(d.x * uRoomAt.z - d.y * uRoomAt.w, p.y - uRoomBox.z - uRoomBox.w * .5, d.x * uRoomAt.w + d.y * uRoomAt.z); }
/** How far inside the player's room a point is: 0 outside, 1 well in. */
float roomed(vec3 q) { vec3 h = vec3(uRoomBox.x, uRoomBox.w * .5, uRoomBox.y); if (h.x < .1) return 0.; vec3 e = h + .1 - abs(q); return clamp(min(e.x, min(e.y, e.z)) * 12., 0., 1.); }
/** The room itself, seen from a point in it: its real walls, floor and ceiling, bright windows on the street, and its lamps. */
vec3 roomLook(vec3 q, vec3 r, float rough) {
  vec3 l = vec3(r.x * uRoomAt.z - r.z * uRoomAt.w, r.y, r.x * uRoomAt.w + r.z * uRoomAt.z), h = vec3(uRoomBox.x, uRoomBox.w * .5, uRoomBox.y);
  vec3 s = sign(l + 1e-5), t3 = (s * h - q) / (l + s * 1e-4); float t = max(.0, min(t3.x, min(t3.y, t3.z))), soft = .06 + rough * 1.4; vec3 e = q + l * t;
  vec3 look = uRoomWall * mix(.62, .95, smoothstep(-h.y, h.y, e.y));
  look = mix(look, uRoomWall * 1.05, smoothstep(h.y - soft - .1, h.y, e.y)); look = mix(look, uRoomFloor * .8, 1. - smoothstep(-h.y, -h.y + soft + .1, e.y));
  look *= uRoomLit;
  // Glazing along the front, with its bars.
  float front = smoothstep(h.z - soft - .15, h.z - .05, e.z), pane = smoothstep(-1.1 - soft, -1.1 + soft, e.y) * (1. - smoothstep(.9 - soft, .9 + soft, e.y)), bar = mix(smoothstep(.05, .11, abs(fract(e.x * .72) - .5) * 1.39), 1., min(1., rough * 2.5));
  look = mix(look, uRoomDay, front * pane * bar * .9);
  return look;
}
/** Whatever was in the last picture along a reflected ray. The alpha says how sure it is. */
${MIRRORS ? `/** How far away the thing at that dot is. Never blended with its neighbour: halfway between a post and the hill behind it there is nothing. */
float lastFar(vec2 at) { vec2 size = vec2(textureSize(uLast, 0)); return texelFetch(uLast, ivec2(clamp(at * size, vec2(0.), size - 1.)), 0).a; }
vec4 lastLook(vec3 p, vec3 r, float reach) {
  if (uLastLens.w < .5) return vec4(0.);
  float was = 0., lo = 0., hi = -1., go = reach / 14.; bool front = true;
  for (int i = 1; i <= 14; i++) {
    float t = go * (float(i) - .5) * (.35 + float(i) * .065); vec4 v = uLastEye * vec4(p + r * t, 1.); float deep = max(.5, -v.z);
    vec2 at = v.xy * uLastLens.xy / deep * .5 + .5; bool here = -v.z > 1. && at.x > 0. && at.x < 1. && at.y > 0. && at.y < 1.;
    // Where it goes from in front of things to behind them, look closer below. A little slack, or a surface would find itself.
    bool behind = here && deep * .994 - .02 > lastFar(at);
    if (behind && front && hi < 0.) { float most = .4 + (t - was) * 1.1 + .02 * deep; if (deep - lastFar(at) < most) { lo = was; hi = t; } }
    front = here && !behind; was = t;
  }
  float found = step(0., hi); vec4 seen = vec4(0.); vec2 at = vec2(.5); float past = 0., width = max(0., hi - lo) / 32.; lo = max(lo, 0.); hi = max(hi, .01);
  for (int k = 0; k < 6; k++) {
    float m = k == 5 ? hi : (lo + hi) * .5; vec4 v = uLastEye * vec4(p + r * m, 1.); float deep = max(.5, -v.z); vec2 q = clamp(v.xy * uLastLens.xy / deep * .5 + .5, 0., 1.); float there = lastFar(q);
    if (k == 5) { seen = vec4(textureLod(uLast, q, 0.).rgb, there); at = q; past = deep - there; } else if (deep * .994 - .02 > there) hi = m; else lo = m;
  }
  // It either met something there, or it only slipped behind an edge.
  float most = .15 + width * 2. + .02 * min(seen.a, 200.); past = clamp(past, -99., 99.); vec2 rim = smoothstep(vec2(0.), vec2(.12), at) * (1. - smoothstep(vec2(.88), vec2(1.), at));
  return vec4(max(seen.rgb, 0.), found * rim.x * rim.y * (1. - smoothstep(.6, 1., hi / reach)) * (1. - smoothstep(.45, 1., past / most)));
}
` : 'vec4 lastLook(vec3 p, vec3 r, float reach) { return vec4(0.); }\n'}float ggx(float nh, float a) { float a2 = a * a, d = nh * nh * (a2 - 1.) + 1.; return a2 / (3.14159 * d * d); }
/** What the outside of a car gives back: a clear, hard skin over the paint (or a window, or bright trim) with the sky, the roofs, the road and on a computer the street itself in it. */
vec3 bodyLook(vec3 at, vec3 n, vec3 v, vec3 f0, float dim) {
  float nv = max(dot(n, v), 0.); vec3 r = reflect(-v, n), look = skyLook(r, .02);
  // The road right beside a car is darker than the country beyond it.
  look *= mix(.13, .5, smoothstep(-.45, -.02, r.y)) + .5 * smoothstep(-.05, .02, r.y);
  // And the sky is brightest just over the roofs, which is the light line along every polished flank.
  float band = (r.y - .26) * 7.; look += (uLookRim * 1.15 + uLookGlow * .16 * uLookSun.w) * exp(-band * band);
  // The sun as a small hard star.
  look += uLookGlow * uLookSun.w * (pow(max(0., dot(r, uLookSun.xyz)), 1400.) * 9. + pow(max(0., dot(r, uLookSun.xyz)), 90.) * .35);
  return look * (f0 + (max(vec3(.62), f0) - f0) * pow(1. - nv, 4.8)) * dim;
}
/** Microfacet highlight, without the light's colour. */
vec3 shine(vec3 n, vec3 v, vec3 l, vec3 f0, float rough) {
  vec3 h = normalize(l + v); float nl = max(dot(n, l), 0.), nv = max(dot(n, v), .05), nh = max(dot(n, h), 0.), vh = max(dot(v, h), 0.), a = max(rough * rough, .006), k = (rough + 1.) * (rough + 1.) * .125;
  float g = 1. / ((nl * (1. - k) + k) * (nv * (1. - k) + k) * 4.);
  return (f0 + (1. - f0) * pow(1. - vh, 5.)) * min(ggx(nh, a) * g, 60.) * nl;
}
/** How much of its surroundings a surface gives back at this angle. */
vec3 gives(float nv, vec3 f0, float rough) { float s = 1. - rough; return f0 * (1. - rough * .35) + (max(vec3(s * s), f0) - f0) * pow(1. - nv, 5.); }
`;

/** Declarations and the work itself, for a material whose parts have been marked. */
const HEAD = /* glsl */`
varying vec3 vPartAt, vPartHalf, vWorldAt; varying float vPartKind;
float fRough = .85, fMetal = 0., fLift = 0., fSheen = 0., fCoat = 0.; float fHeight = 0.;
void craft(inout vec3 col) {
  float code = floor(vPartKind + .5), kind = mod(code, 32.), form = mod(floor(code / 32.), 4.), seed = fract(floor(code / 128.) * .6180339);
  vec3 p = vPartAt, h = vPartHalf; if (h.x < .001) { return; }
  float px = length(fwidth(p)) + 1e-5;
  // How far the nearest edge is, on whichever side of the part this is.
  vec3 q = h - abs(p); float e;
  if (form < .5) { float a = min(q.x, min(q.y, q.z)), b = max(q.x, max(q.y, q.z)); e = q.x + q.y + q.z - a - b; }
  else if (form < 1.5) e = max(h.y - length(p.yz * vec2(1., h.y / max(h.z, .001))), q.x); else if (form < 2.5) e = max(h.x - length(p.xy), q.z); else e = 1.;
  float thin = min(h.y, h.z), bevel = min(.011, thin * .45), close = 1. - smoothstep(.35, 1.6, px / max(bevel, .0005));
  if (form < 2.5) { float k = clamp(1. - e / bevel, 0., 1.); fHeight = -k * k * bevel * .42 * close; }
  float fine = 1. - smoothstep(.0015, .008, px);
  vec4 cloud = texture2D(uNap, p.xy * .55 + p.zx * .37 + seed * vec2(7.3, 3.1));
  vec4 tooth = texture2D(uNap, (p.xy + p.zz * vec2(.7, 1.3)) * 2.6 + seed * 5.);
  float worn = close * (1. - smoothstep(0., bevel * 1.7, e + (cloud.r - .5) * bevel * 2.2));
  if (kind < .5) { col *= .95 + .1 * cloud.r; fRough = .82; }
  else if (kind < 1.5) { // timber, sawn along its length, in boards where it is wide
    float wide = h.y * 2., n = max(1., floor(wide / .17 + .5)), b = 0., gap = 1.;
    if (n > 1.5 && form < 2.5) { float w = (p.y + h.y) / wide * n; b = floor(clamp(w, 0., n - .01)); float d = min(fract(w), 1. - fract(w)) * wide / n; gap = d < .5 * wide / n && w > .02 && w < n - .02 ? smoothstep(.0008, .0035 + px, d) : 1.; p.y -= (b + .5) * wide / n - h.y; }
    float s = fract(seed + b * .377), ring = length(vec2(p.y + (s - .5) * .09, p.z * 1.3 + .06 + s * .08));
    float grain = texture2D(uNap, vec2(p.x * .42 + s * 3., ring * 2.3 + s * 5.)).b, broad = texture2D(uNap, vec2(p.x * .13 + s, ring * .8 + s * 2.)).r, pore = texture2D(uNap, vec2(p.x * 1.5 + s, ring * 9. + s)).b;
    float rings = .5 + .5 * sin(ring * 260. + broad * 9. + grain * 2.); rings = mix(.5, rings, 1. - smoothstep(.004, .012, px));
    float dark = (grain - .5) * .62 + (rings - .5) * .2 + (broad - .5) * .5 + (pore - .5) * .2 * fine;
    col *= (.9 + .2 * s) * (1. - dark * .52); col = mix(col, col * vec3(1.1, .96, .82), (broad - .3) * .5);
    col = mix(col * .34, col, mix(1., gap, close * .5 + .5)); col = mix(col, col * 1.32 + .02, worn * .6);
    fRough = .46 + .22 * grain + .12 * (1. - gap); fHeight += (grain * .0004 + (gap - 1.) * .0016) * fine;
  } else if (kind < 2.5) { // brushed paint, rubbed through to the timber on its edges
    col *= .965 + .07 * cloud.r + (texture2D(uNap, vec2(p.x * .9, p.y * 3.5 + p.z * 3.5) + seed).b - .5) * .06;
    float rub = worn * smoothstep(.42, .62, cloud.r + tooth.g * .25); col = mix(col, vec3(.36, .24, .14), rub * .6); col *= 1. - tooth.a * .1 * fine;
    fRough = .42 + .2 * cloud.g; fHeight += (texture2D(uNap, vec2(p.x * .9, p.y * 6. + p.z * 6.) + seed).b) * .00022 * fine;
  } else if (kind < 3.5) { // sprayed and polished
    fRough = .3 + .06 * cloud.r; fCoat = 1.;
  } else if (kind < 4.5) { // brushed steel, with the odd scratch and a clouded patch where it has been wiped
    float brush = texture2D(uNap, vec2(p.x * .7 + seed, (p.y + p.z) * 7.)).b;
    col = mix(col, vec3(dot(col, vec3(.33))), .35) * (.93 + .16 * brush); fMetal = 1.; fRough = .25 + .14 * brush + .13 * cloud.r + .1 * tooth.a * fine; col = mix(col, col * 1.25, worn * .7); fHeight += brush * .00016 * fine;
  } else if (kind < 5.5) { // blackened iron
    col = col * (.8 + .4 * cloud.r) + vec3(.008); col = mix(col, vec3(.34, .31, .27), worn * .55); fMetal = .62; fRough = .44 + .22 * tooth.r;
  } else if (kind < 6.5) { // brass, bright where hands go and dull where they do not
    col = mix(col * vec3(.72, .66, .58), col * 1.12, smoothstep(.25, .7, cloud.r + worn * .5)); fMetal = 1.; fRough = .2 + .2 * (1. - cloud.r) + .08 * tooth.a;
  } else if (kind < 7.5) { // woven
    vec2 w = abs(p.z) > h.z * .82 || form > 1.5 ? p.xy : abs(p.y) > h.y * .82 ? p.xz : p.yz; w *= 420.; float weave = sin(w.x) * sin(w.y) * .5 + .5 * sin(w.x + w.y);
    float see = 1. - smoothstep(.0012, .0045, px); col *= .93 + .12 * cloud.r + .13 * weave * see; fRough = 1.; fSheen = .5; fHeight += weave * .0004 * see + cloud.r * .004;
  } else if (kind < 8.5) { col *= .975 + .04 * cloud.r; col = mix(col, col * vec3(.8, .74, .64), worn * step(.66, cloud.g) * .5); fRough = .13 + .1 * cloud.r; fHeight += cloud.r * .0009; } // glazed and fired
  else if (kind < 9.5) { col *= .9 + .2 * tooth.g * fine + .05; fRough = .66; }
  else if (kind < 10.5) { col *= .86 + .28 * cloud.r; fRough = .5; fSheen = .15; }
  else if (kind < 11.5) { fRough = .05; fCoat = 1.; }
  else if (kind < 12.5) { col *= .86 + .24 * cloud.r; col = mix(col, col * 1.3, worn * .5); fRough = .42 + .2 * tooth.r; fHeight += (tooth.g * .0007 + cloud.r * .003) * (1. - smoothstep(.002, .01, px)); }
  else if (kind > 13.5 && kind < 14.5) { // a car's paint: deep colour under clear lacquer, on panels that all swell a little
    col = mix(vec3(dot(col, vec3(.3, .6, .1))), col, 1.28) * .74; fRough = .34; fCoat = 2.; fHeight -= .012 * dot(p, p);
  } else if (kind > 17.5) { // red or amber glass, moulded in fine ribs
    col = mix(vec3(dot(col, vec3(.3, .6, .1))), col, 1.2) * (.92 + .16 * smoothstep(-.5, .5, sin(p.y * 420.)) * fine); fRough = .08; fCoat = 4.;
  } else if (kind > 16.5) { // a headlamp: clear glass over a deep dark housing whose curved floor catches the light
    float lit = smoothstep(.62, .8, dot(col, vec3(.3, .6, .1))), floorLight = smoothstep(h.y * .25, -h.y * .95, p.y);
    col = mix(vec3(.035, .04, .05) + vec3(.34, .37, .41) * floorLight * floorLight * (.8 + .2 * smoothstep(-.4, .4, sin(p.x * 200.)) * fine), col, lit); fRough = .06; fCoat = 4.;
  } else if (kind > 15.5) { col *= .3; fRough = .05; fCoat = 4.; fHeight -= .10 * dot(p, p) * smoothstep(.2, .45, h.x); } // a window: a dark cabin behind bent glass
  else if (kind > 14.5) { { float pale = dot(col, vec3(.3, .6, .1)); col = mix(col, vec3(.80, .81, .82), .75 * smoothstep(.06, .32, pale)); } fMetal = 1.; fRough = .10; fCoat = 3.; }
  else { col *= .88 + .24 * tooth.g * (.4 + .6 * fine) + .04; fRough = .36; }
  // Ends and undersides stay a touch darker, where dust and hands leave them.
}
vec3 fF0 = vec3(.04); vec3 fAlbedo = vec3(0.);
`;
export const BUMP = /* glsl */`
{ vec3 dpx = dFdx(-vViewPosition), dpy = dFdy(-vViewPosition), r1 = cross(dpy, normal), r2 = cross(normal, dpx); float det = dot(dpx, r1), hx = dFdx(fHeight), hy = dFdy(fHeight);
  vec3 g = sign(det) * (hx * r1 + hy * r2); float cap = abs(det) * .9 + 1e-12; g *= min(1., cap / (length(g) + 1e-12)); normal = normalize(abs(det) * normal - g); }
`;
/** Add the finish to a Lambert shader that has already been given its snow and night. `marked` parts carry their own shape; the rest say how they shine in `gloss`. */
const LIGHT = /* glsl */`
#undef RE_Direct
void RE_Direct_Craft(const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight) {
  float nl = saturate(dot(geometryNormal, directLight.direction)); reflectedLight.directDiffuse += nl * directLight.color * BRDF_Lambert(material.diffuseColor);
  reflectedLight.directSpecular += shine(geometryNormal, geometryViewDir, directLight.direction, fF0, fRough) * directLight.color * .5;
  if (fCoat > .5 && fCoat < 2.5) reflectedLight.directSpecular += shine(geometryNormal, geometryViewDir, directLight.direction, vec3(.045), .09) * directLight.color * .4;
}
#define RE_Direct RE_Direct_Craft
`;
const GATHER = /* glsl */`
{ vec3 wn = normalize((vec4(normal, 0.) * viewMatrix).xyz), wv = normalize(cameraPosition - vWorldAt), wr = reflect(-wv, wn); float nv = max(dot(wn, wv), .001);
  vec3 q = roomLocal(vWorldAt); float inside = roomed(q);
  vec3 look = inside < .999 ? skyLook(wr, fRough) : vec3(0.); if (inside > .001) look = mix(look, roomLook(q, wr, fRough), inside);
  vec3 back = gives(nv, fF0, fRough); outgoingLight += reflectedLight.directSpecular;
  // A surface facing down or into a corner sees less of all this.
  float open = .55 + .45 * smoothstep(-.9, .3, wn.y);
  // Light hardly reaches the tucked-in lower half of a car, so its paint is deeper there.
  if (fCoat > 1.5 && fCoat < 2.5) outgoingLight *= mix(.66, 1., smoothstep(-.6, .5, wn.y));
  if (fCoat > 1.5 && inside < .5) outgoingLight += bodyLook(vWorldAt, wn, wv, fCoat > 3.5 ? vec3(.07) : fCoat > 2.5 ? fF0 * .95 : vec3(.062) + fAlbedo * .1, open);
  else outgoingLight += look * back * open * SHARE; if (fCoat > .5 && (fCoat < 1.5 || inside >= .5)) outgoingLight += (inside < .5 ? skyLook(wr, .02) : roomLook(q, wr, .03)) * gives(nv, vec3(.045), .05) * .9;
  if (inside > .001) for (int i = 0; i < ${LAMPS}; i++) { vec4 lamp = uLamp[i]; if (lamp.w <= 0.) continue; vec3 l = lamp.xyz - vWorldAt; float d2 = dot(l, l), k = clamp(1. - d2 / 30., 0., 1.); if (k <= 0.) continue; l *= inversesqrt(d2 + 1e-4);
    vec3 c = uLampColor * (lamp.w * k * k / (d2 * .55 + 1.7) * inside); outgoingLight += c * (max(dot(wn, l) * .85 + .15, 0.) * fAlbedo + shine(wn, wv, l, fF0, max(.16, fRough)) * 1.4); }
  outgoingLight += fSheen * fAlbedo * pow(1. - nv, 3.) * (reflectedLight.indirectDiffuse + .1) * 1.6;
}
`;

type Shader = THREE.WebGLProgramParametersWithUniforms;
/** Lets a material of its own look at the sky, the room and the last picture: put LOOKS in front of its code. */
export function surround(shader: Shader) { around.uNap.value ??= nap(); Object.assign(shader.uniforms, around); }

/**
 * A pane: clear straight on, a mirror at a slant. What is behind it stays plain to see, and the street, the sky and
 * the low sun lie on top. `warm` is how much the lit room behind it colours it (0..1).
 */
export function glaze(mat: THREE.Material, key: string, warm = { value: 0 }) {
  const tint = key === 'car' ? .5 : 0; // Car glass is smoked a little, and curved, so it holds more of the sky.
  mat.customProgramCacheKey = () => 'glazed-' + key;
  mat.onBeforeCompile = (shader) => {
    surround(shader); shader.uniforms.uPaneWarm = warm;
    shader.vertexShader = 'varying vec3 vPaneAt;\n' + shader.vertexShader.replace('#include <project_vertex>', `#include <project_vertex>
      vPaneAt = (modelMatrix * vec4(transformed, 1.)).xyz;`);
    shader.fragmentShader = shader.fragmentShader.replace('#include <common>', `#include <common>\nvarying vec3 vPaneAt; uniform float uPaneWarm;\n${LOOKS}`)
      .replace('#include <opaque_fragment>', `{
        vec3 see = normalize(vPaneAt - cameraPosition), n = inverseTransformDirection(normal, viewMatrix); if (dot(n, see) > 0.) n = -n;
        // Drawn glass is never quite flat.
        vec4 roll = texture2D(uNap, vPaneAt.xy * .21 + vPaneAt.zx * .17); n = normalize(n + (roll.r - .5) * vec3(.05, .03, -.05));
        float nv = max(dot(n, -see), 0.), back = min(1., ${tint ? '.13' : '.06'} + 1.5 * pow(1. - nv, ${tint ? '3.2' : '4.'})); vec3 r = reflect(see, n), look = skyLook(r, .03);
        vec4 seen = lastLook(vPaneAt + n * .05, r, 14.); look = mix(look, seen.rgb, seen.a);
        look += uLookGlow * uLookSun.w * pow(max(0., dot(r, uLookSun.xyz)), 900.) * 3.;
        back *= 1. - .75 * roomed(roomLocal(cameraPosition));
        float dust = .035 + .03 * smoothstep(.4, .9, roll.r) * (1. - uPaneWarm), a = min(.92, back + dust + ${tint.toFixed(2)} + .07 * uPaneWarm);
        outgoingLight = (look * back + outgoingLight * dust + vec3(1., .66, .3) * .07 * uPaneWarm) / a; diffuseColor.a = a;
      }
      #include <opaque_fragment>`);
  };
}

/** `share` is how much of its surroundings shows in it. */
export function finish(shader: Shader, colour: string, head: string, bump: string, share: string) {
  around.uNap.value ??= nap();
  Object.assign(shader.uniforms, around);
  shader.fragmentShader = shader.fragmentShader
    .replace('#include <common>', `#include <common>\n${LOOKS}\n${head}`)
    .replace('#include <lights_lambert_pars_fragment>', `#include <lights_lambert_pars_fragment>\n${LIGHT}`)
    .replace('#include <color_fragment>', `#include <color_fragment>\n${colour}`)
    .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>\n${bump}`)
    .replace('#include <lights_lambert_fragment>', `fF0 = mix(vec3(.04), diffuseColor.rgb, fMetal); if (fCoat > 1.5 && fCoat < 2.5) fF0 = diffuseColor.rgb * .07 + .004; diffuseColor.rgb *= 1. - fMetal * .72; fAlbedo = diffuseColor.rgb;\n#include <lights_lambert_fragment>`)
    .replace('#include <envmap_fragment>', `#include <envmap_fragment>\n${GATHER.replace('SHARE', share)}`);
}
const WORLD = `vWorldAt = (modelMatrix *
  #ifdef USE_INSTANCING
    instanceMatrix *
  #endif
    vec4(transformed, 1.)).xyz;`;

/** Give a Lambert material made for marked parts its finish, on top of whatever `base` already does to it. */
export function craftMaterial(base: THREE.Material): THREE.MeshLambertMaterial {
  const m = new THREE.MeshLambertMaterial({ vertexColors: true });
  m.onBeforeCompile = (shader, renderer) => {
    base.onBeforeCompile(shader, renderer);
    shader.vertexShader = 'attribute vec4 aPart, aHalf; varying vec3 vPartAt, vPartHalf, vWorldAt; varying float vPartKind;\n' + shader.vertexShader.replace('#include <project_vertex>', `#include <project_vertex>
  vPartAt = aPart.xyz / ${FINE}.; vPartHalf = aHalf.xyz / ${FINE}.; vPartKind = aPart.w; ${WORLD}`);
    finish(shader, 'craft(diffuseColor.rgb);', HEAD, BUMP, '1.');
  };
  m.customProgramCacheKey = () => base.customProgramCacheKey() + '-craft';
  return m;
}
/** A painted floor or wall: `rough` 0..1 for the whole of it, varied a little, with joints and bumps read from the picture itself. */
export function polish(material: THREE.MeshLambertMaterial, rough: number, mirror = false) {
  const base = material.onBeforeCompile, key = material.customProgramCacheKey;
  material.onBeforeCompile = (shader, renderer) => {
    base.call(material, shader, renderer);
    shader.uniforms.uPolish = { value: rough };
    shader.vertexShader = 'varying vec3 vWorldAt;\n' + shader.vertexShader.replace('#include <project_vertex>', `#include <project_vertex>\n${WORLD}`);
    finish(shader, /* glsl */`{ float lum = dot(diffuseColor.rgb, vec3(.3, .6, .1)); vec2 at = vMapUv; vec4 soft = texture2D(uNap, vWorldAt.xz * .31 + vWorldAt.y * vec2(.23, .41)), fineT = texture2D(uNap, vWorldAt.xz * 1.9 + vWorldAt.y * vec2(1.7, 2.3));
  float px = length(fwidth(vWorldAt)); diffuseColor.rgb *= .95 + .1 * soft.r + (fineT.g - .5) * .09 * (1. - smoothstep(.003, .012, px)); fRough = clamp(uPolish + (soft.r - .5) * .22 + fineT.a * .1, .06, 1.);
  fHeight = (lum * .004 + fineT.g * .0006 + soft.r * .003) * (1. - smoothstep(.004, .02, px)); }`,
    'varying vec3 vWorldAt; uniform float uPolish; float fRough = .85, fMetal = 0., fSheen = 0., fCoat = 0., fHeight = 0.; vec3 fF0 = vec3(.04), fAlbedo = vec3(0.);', BUMP, '1.');
    if (mirror) shader.fragmentShader = shader.fragmentShader.replace('outgoingLight += look * back', `{ vec4 near = lastLook(vWorldAt + wn * .02, normalize(wr + vec3(0., .02, 0.)), 7.); look = mix(look, near.rgb, near.a * (1. - smoothstep(.3, .8, fRough))); }\n  outgoingLight += look * back`);
  };
  material.customProgramCacheKey = () => key.call(material) + '-polish' + (mirror ? '-mirror' : '');
  return material;
}

/** Whatever lamps are nearest shine on the things round them, each fading as another takes over. */
export class Lamplight {
  private slots = Array.from({ length: LAMPS }, () => ({ at: -1, k: 0 })); private list: { x: number; y: number; z: number; k: number }[] = [];
  /** The lamps of the room the player is in, in the world. */
  set(list: { x: number; y: number; z: number; k: number }[]) { if (list === this.list) return; this.list = list; for (const s of this.slots) { s.at = -1; s.k = 0; } }
  update(dt: number, x: number, y: number, z: number, power: number) {
    const near = this.list.map((l, i) => ({ i, d: (l.x - x) ** 2 + (l.z - z) ** 2 + 2 * (l.y - y - 1) ** 2 })).sort((a, b) => a.d - b.d).slice(0, LAMPS).map(q => q.i), { slots } = this;
    for (const s of slots) if (s.at >= 0 && !near.includes(s.at)) { s.k -= dt * 2; if (s.k <= 0) s.at = -1; } else if (s.at >= 0) s.k = Math.min(1, s.k + dt * 2);
    for (const i of near) if (!slots.some(s => s.at === i)) { const free = slots.find(s => s.at < 0); if (free) { free.at = i; free.k = 0; } }
    slots.forEach((s, i) => { const l = this.list[s.at], v = around.uLamp.value[i]; if (l) v.set(l.x, l.y, l.z, l.k * s.k * power); else v.w = 0; });
  }
}

/** How long a normal is on each part of a car that is drawn together with many others, where there is no room for more: see `flockMaterial`. */
const SAID: Partial<Record<Kind, number>> = { coat: 1.15, chrome: 1.25, window: 1.35, lens: 1.45, lamp: 1.15 };
/** A car made with a finish, for standing about: each part keeps what it is made of in the length of its normals. */
export function shorthand(g: THREE.BufferGeometry): THREE.BufferGeometry {
  const at = g.getAttribute('aPart'), nor = g.getAttribute('normal'); if (!at) return g;
  const by = new Map(Object.entries(SAID).map(([k, v]) => [KIND[k as Kind] as number, v]));
  for (let i = 0; i < at.count; i++) { const k = by.get(((at.getW(i) % 32) + 32) % 32); if (k) nor.setXYZ(i, nor.getX(i) * k, nor.getY(i) * k, nor.getZ(i) * k); }
  g.deleteAttribute('aPart'); g.deleteAttribute('aHalf'); return g;
}
