// Render core: baked light volume, material patching, sky, planar wet reflections, post.
import * as THREE from '../vendor/three.module.js';
import { isOpen, below, blocksLight, downOpen, heightAt, vault } from './layout.js';

export const SUN = new THREE.Vector3(-0.93, 0.17, -0.32).normalize();   // afterglow over the water
const WEST = 'vec3(-0.9455,0.0,-0.3253)';

/** Where the full moon stands over the fields behind the Far Bank: low in the west, a little to the left of the way the gallery looks. */
export const MOON = new THREE.Vector3(-0.905, 0.262, 0.335).normalize();
const MOONGL = `vec3(${MOON.toArray().map(v => v.toFixed(4)).join(',')})`;

export const WHO = 8;
export const U = {   // shared by every patched material
  uVolIrr: { value: null }, uVolDir: { value: null },
  uVolMin: { value: new THREE.Vector3(-94, -1, -52) }, uVolInv: { value: new THREE.Vector3() },
  uNight: { value: 0 }, uFog: { value: 0 }, uDeep: { value: 0 }, uMoon: { value: 0 }, uWild: { value: 0 }, /* uWild: 1 in the depth of Hollow Wood */ /* uMoon: 1 out on the gallery behind the Far Bank, on a clear night; uDeep: 1 in the Undermarket, where there is no sky */ // how far night has fallen, and how much thicker the air is than at dusk
  uBoat: { value: Array.from({ length: 3 }, () => new THREE.Vector4()) }, // the lanterns in the bows of the ferry and the two working boats, which go where they go: where, and how bright
  uCarry: { value: Array.from({ length: 4 }, () => new THREE.Vector4()) }, // lanterns that walk about in the hands of others: where, and how bright
  uBeam: { value: new THREE.Vector4() }, uBeamD: { value: new THREE.Vector3(0, 0, 1) }, // the lamps of the motor car: from where, how bright, and which way
  uWho: { value: Array.from({ length: WHO }, () => new THREE.Vector4()) }, // the people nearest the eye, for the shadows the lamps throw behind them: where their feet are, and how tall (whole centimetres) with how dark (the fraction)
  uLamp: { value: 1 }, uTime: { value: 0 }, uGard: { value: 1 }, uWind: { value: 1 }, // uGard: how far the garden lamps are up
  uRefl: { value: null }, uReflM: { value: new THREE.Matrix4() }, uReflOn: { value: 0 },
  uReflW: { value: null }, uReflWM: { value: new THREE.Matrix4() }, uReflWOn: { value: 0 }, // the same, taken from the level of the water
};
export const WATER_Y = -0.75, HULLS = 12;
// Four crossing swells: [direction x, z, wavelength, height, phase]. The water mesh, its shading and the boats all read these.
const SWELL = [[-0.82, 0.57, 7.3, 0.020, 0], [-0.31, 0.95, 4.7, 0.014, 1.7], [-0.97, -0.24, 2.9, 0.008, 4.1], [0.44, 0.90, 1.9, 0.0045, 2.6]].map(([x, z, l, a, f]) => { const k = 6.28318 / l, n = Math.hypot(x, z); return { x: x / n * k, z: z / n * k, a, w: Math.sqrt(9.81 * k) * 0.72, f }; });
const calm = x => { const t = Math.min(1, Math.max(0, (x + 34) / 5)); return 1 - 0.5 * t * t * (3 - 2 * t); }; // the basin and canal lie quieter than the river
/** Height of the water above its resting level. */
export function waveAt(x, z, t) { let h = 0; for (const s of SWELL) h += s.a * Math.sin(x * s.x + z * s.z - t * s.w + s.f); return h * calm(x); }
export const WAVE_GLSL = `
float wcalm(float x){ return 1.0-0.5*smoothstep(-34.0,-29.0,x); }
float waveAt(vec2 p){ return wcalm(p.x)*(${SWELL.map(s => `${s.a.toFixed(4)}*sin(p.x*${s.x.toFixed(4)}+p.y*${s.z.toFixed(4)}-uTime*${s.w.toFixed(4)}+${s.f.toFixed(2)})`).join('+')}); }
vec2 waveGrad(vec2 p){ return wcalm(p.x)*(${SWELL.map(s => `vec2(${(s.x * s.a).toFixed(5)},${(s.z * s.a).toFixed(5)})*cos(p.x*${s.x.toFixed(4)}+p.y*${s.z.toFixed(4)}-uTime*${s.w.toFixed(4)}+${s.f.toFixed(2)})`).join('+')}); }`;

// ---- lamps -----------------------------------------------------------------
export const lamps = [], PAPER = new THREE.Color(0xffe2c0); // lamplight leans towards white so timber and brick keep their own colours
export function addLamp(x, y, z, color = 0xffa050, power = 1, radius = 8, halo = 1) {
  const l = { x, y, z, c: new THREE.Color(color).lerp(PAPER, (color >> 8 & 255) < 0x98 ? 0.06 : 0.24) /* fire keeps its red; oil and gas burn paler */, power, radius, halo }; lamps.push(l); return l;
}
const IRR_SCALE = 7, HOMELY = new THREE.Color(1.0, 0.75, 0.59), lum = c => 0.2126 * c.r + 0.7152 * c.g + 0.0722 * c.b;
/** The light of a lamp as it is within four walls: the eye settles to it, so it reads as warm and not as orange. A fire keeps more of its own colour. */
const homely = L => { const fire = L.c.g < 0.36 * L.c.r, c = L.c.clone().lerp(HOMELY, fire ? 0.35 : 0.62); return c.multiplyScalar(lum(L.c) / lum(c)); };
/** What keeps lamplight off things though it is no wall: awnings (a corner, two edges, and how much comes through the cloth) and the counters of stalls (a box). */
const SHADES = [];
export const shadeSheet = (o, u, v, through = 0.16) => { const n = new THREE.Vector3().crossVectors(u, v); SHADES.push({ o, n, uu: new THREE.Vector3().crossVectors(v, n).divideScalar(n.lengthSq()), vv: new THREE.Vector3().crossVectors(n, u).divideScalar(n.lengthSq()), c: o.clone().addScaledVector(u, 0.5).addScaledVector(v, 0.5), r: (u.length() + v.length()) / 2, through }); };
export const shadeBox = (a, b) => { const lo = a.clone().min(b), hi = a.clone().max(b); SHADES.push({ lo, hi, c: lo.clone().lerp(hi, 0.5), r: lo.distanceTo(hi) / 2, through: 0 }); };
/** How much of the light of L reaches x, y, z past those. */
function past(list, L, x, y, z) {
  let k = 1; const dx = x - L.x, dy = y - L.y, dz = z - L.z;
  for (const s of list) {
    if (s.n) { const q = s.n.x * dx + s.n.y * dy + s.n.z * dz; if (Math.abs(q) < 1e-6) continue; const t = (s.n.x * (s.o.x - L.x) + s.n.y * (s.o.y - L.y) + s.n.z * (s.o.z - L.z)) / q; if (t < 0.02 || t > 0.98) continue; const px = L.x + dx * t - s.o.x, py = L.y + dy * t - s.o.y, pz = L.z + dz * t - s.o.z, a = px * s.uu.x + py * s.uu.y + pz * s.uu.z, b = px * s.vv.x + py * s.vv.y + pz * s.vv.z; if (a < 0 || a > 1 || b < 0 || b > 1) continue; }
    else { if (x > s.lo.x && x < s.hi.x && y > s.lo.y && y < s.hi.y && z > s.lo.z && z < s.hi.z) continue; let t0 = 0, t1 = 1, out = false; for (const [p, d, a, b] of [[L.x, dx, s.lo.x, s.hi.x], [L.y, dy, s.lo.y, s.hi.y], [L.z, dz, s.lo.z, s.hi.z]]) { let m = (a - p) / (d || 1e-6), M = (b - p) / (d || 1e-6); if (m > M) [m, M] = [M, m]; if (m > t0) t0 = m; if (M < t1) t1 = M; if (t0 > t1) { out = true; break; } } if (out) continue; }
    k *= s.through; if (!k) return 0;
  }
  return k;
}

/** One volume holds lamp irradiance (rgb) + sky visibility (a); the other holds dominant direction + strength.
 *  A lamp marked `deep` burns under the houses and lights only what is dug out there (2: it hangs at the door and does both).
 *  The river city and the Drowned Quarter each have their own; `useVolume` says which one the eye is in. */
export const CITY = { o: new THREE.Vector3(-106, -1, -52), cs: 0.75, csy: 0.8, nx: 192, ny: 20, nz: 250 }, DROWN = { o: new THREE.Vector3(-141.4, -6.4, -170.6), cs: 0.6, csy: 0.6, nx: 148, ny: 27, nz: 145, cellar: true }, STATION = { o: new THREE.Vector3(30, -12.5, 40.5), cs: 0.5, csy: 0.5, nx: 84, ny: 32, nz: 52, down: true };
export function useVolume(v) { if (U.uVolIrr.value === v.irr) return; U.uVolIrr.value = v.irr; U.uVolDir.value = v.dir; U.uVolMin.value.copy(v.o); U.uVolInv.value.set(1 / (v.nx * v.cs), 1 / (v.ny * v.csy), 1 / (v.nz * v.cs)); }
/** Lamps with a `level` can be lit and put out: this turns one up or down and works the change into the volume that holds it. */
export function setLamp(L, level) { if (L.level === level) return; const k = level - L.level; L.level = level; L.shift?.(k); }
export async function bakeVolume(v, rooms = []) {
  const { o, cs, csy, nx, ny, nz } = v, N = nx * ny * nz;
  const irr = new Float32Array(N * 3), dir = new Float32Array(N * 3), blocked = v.walls ? (x, z) => v.walls.some(r => x > r[0] && x < r[2] && z > r[1] && z < r[3]) : blocksLight; /* out in the country everything is open but the house itself */
  const V = (i, a) => a + i;
  // visibility on the plan; low awnings and stalls are left to shadow maps and vertex AO
  const vis = (ax, az, bx, bz, shut) => {
    const d = Math.hypot(bx - ax, bz - az), n = Math.ceil(d / 0.45);
    for (let i = 1; i < n; i++) { const t = i / n; if (shut(ax + (bx - ax) * t, az + (bz - az) * t)) return false; }
    return true;
  };
  const under = (x, y, z) => !!(v.cellar && (y < -1 || below(x, z) && vault(x, z))); /* always a yes or no: it is compared with one */
  for (const L of lamps) {
    if (v.down ? !L.down : L.down && (L.down < 2 || v.cellar)) continue; /* the station's lamps are its own, but for the one at its door */
    const shut = L.down ? (x, z) => !downOpen(x, z) : L.deep ? (x, z) => !vault(x, z) && (L.deep < 2 || blocksLight(x, z)) : blocked; if (L.deep && !v.cellar) continue;
    const near = v === CITY ? SHADES.filter(s => s.c.distanceTo(L) < L.radius + s.r) : [];
    const hc = v.home && homely(L), R = L.radius, mine = L.level === undefined ? null : [], at = L.level ?? 1;
    const i0 = Math.max(0, Math.floor((L.x - R - o.x) / cs)), i1 = Math.min(nx - 1, Math.ceil((L.x + R - o.x) / cs));
    const j0 = Math.max(0, Math.floor((L.y - R - o.y) / csy)), j1 = Math.min(ny - 1, Math.ceil((L.y + R - o.y) / csy));
    const k0 = Math.max(0, Math.floor((L.z - R - o.z) / cs)), k1 = Math.min(nz - 1, Math.ceil((L.z + R - o.z) / cs));
    for (let k = k0; k <= k1; k++) for (let i = i0; i <= i1; i++) {
      const x = o.x + (i + 0.5) * cs, z = o.z + (k + 0.5) * cs, h2 = (x - L.x) ** 2 + (z - L.z) ** 2;
      if (h2 > R * R) continue;
      const roof = L.y > 8;
      const C = hc && v.home(x, z) ? hc : L.c; if (!roof && (shut(x, z) || !vis(L.x, L.z, x, z, shut))) continue;
      for (let j = j0; j <= j1; j++) {
        const y = o.y + (j + 0.5) * csy, d2 = h2 + (y - L.y) ** 2; if (d2 > R * R || (L.deep !== 2 && under(x, y, z) !== !!L.deep)) continue;
        const q = d2 / (R * R), w = 1 - q * q /* true to the inverse square till close to the end of its reach */, e = L.power * w * w * 3.4 / (d2 + 0.55) * (near.length ? past(near, L, x, y, z) : 1), d = Math.sqrt(d2) + 1e-3, p = ((k * ny + j) * nx + i) * 3;
        const s = (L.c.r + L.c.g + L.c.b) / 3 * e / d;
        if (mine) { mine.push(p, C.r * e, C.g * e, C.b * e, (L.x - x) * s, (L.y - y) * s, (L.z - z) * s); if (!at) continue; }
        irr[p] += C.r * e * at; irr[p + 1] += C.g * e * at; irr[p + 2] += C.b * e * at;
        dir[p] += (L.x - x) * s * at; dir[p + 1] += (L.y - y) * s * at; dir[p + 2] += (L.z - z) * s * at;
      }
    }
    if (mine?.length) L.shift = k => { for (let i = 0; i < mine.length; i += 7) { const p = mine[i]; for (let q = 0; q < 3; q++) { irr[p + q] += mine[i + 1 + q] * k; dir[p + q] += mine[i + 4 + q] * k; } } encode(i0 - 1, i1 + 1, j0, j1, k0 - 1, k1 + 1); v.irr.needsUpdate = v.dir.needsUpdate = true; };
  }
  await new Promise(r => setTimeout(r));
  // sky openness: horizon scan over the plan with ~11 m rooflines
  const sky = new Float32Array(nx * ny * nz), DIRS = 12;
  for (let k = 0; k < nz; k++) for (let i = 0; i < nx; i++) {
    const x = o.x + (i + 0.5) * cs, z = o.z + (k + 0.5) * cs;
    if (v.down || z < 44 && downOpen(x, z)) { for (let j = 0; j < ny; j++) sky[(k * ny + j) * nx + i] = downOpen(x, z) ? v.down ? 0.035 : 0.06 : -1; continue; }
    if (blocked(x, z)) { const a = v.cellar && vault(x, z); for (let j = 0; j < ny; j++) { const y = o.y + (j + 0.5) * csy; sky[(k * ny + j) * nx + i] = a && under(x, y, z) ? 0.05 + 0.14 * Math.min(1, Math.max(0, y + 1.6) / 2.4) : -1; } continue; }
    const dist = [];
    for (let a = 0; a < DIRS; a++) {
      const ca = Math.cos(a / DIRS * 6.2832), sa = Math.sin(a / DIRS * 6.2832); let t = 0.5;
      while (t < 26 && !blocked(x + ca * t, z + sa * t)) t += 0.7;
      dist.push(t);
    }
    for (let j = 0; j < ny; j++) {
      const y = o.y + (j + 0.5) * csy; let s = 0; if (under(x, y, z)) { sky[(k * ny + j) * nx + i] = vault(x, z) ? 0.05 : -1; continue; }
      for (const t of dist) { const h = Math.max(0, 11 + Math.min(3, heightAt(x, z)) - y); s += t >= 26 ? 1 : 1 - h / Math.hypot(h, t); }
      sky[(k * ny + j) * nx + i] = s / DIRS;
    }
  }
  // shop rooms: the people inside are lit by that room's own two lamps
  for (const s of rooms) {
    const a = new THREE.Vector3(s.walk || s.up ? (s.walk ?? s.up).x0 : 0.1, 0, -s.D).applyMatrix4(s.frame), b = new THREE.Vector3(s.walk || s.up ? (s.walk ?? s.up).x1 : s.w - 0.1, s.GH, s.walk ? -0.3 : s.up ? s.up.part === 'stair' ? -4.95 : 0 : -0.9).applyMatrix4(s.frame), L = s.lamps.map(l => [new THREE.Vector3(...l).applyMatrix4(s.frame), l[3]]), lo = a.clone().min(b), hi = a.clone().max(b), idx = (v, c) => Math.ceil((v - c) / cs - 0.5);
    for (let k = idx(lo.z, o.z); o.z + (k + 0.5) * cs < hi.z; k++) for (let i = idx(lo.x, o.x); o.x + (i + 0.5) * cs < hi.x; i++) for (let j = 0; j < ny; j++) {
      const y = o.y + (j + 0.5) * csy; if (y < lo.y - (s.up?.part === 'room' ? 0.15 : 0.6) || y > hi.y + 0.4) continue; const x = o.x + (i + 0.5) * cs, z = o.z + (k + 0.5) * cs, c = (k * ny + j) * nx + i; if (i < 0 || k < 0 || i >= nx || k >= nz) continue; if (!s.keep) { irr.fill(0, c * 3, c * 3 + 3); dir.fill(0, c * 3, c * 3 + 3); } sky[c] = s.sky ?? 0.14; if (s.keep) continue; /* a room whose lamps can be put out keeps only what they give it */
      for (const [p, w] of L) { const d2 = (p.x - x) ** 2 + (p.y - y) ** 2 + (p.z - z) ** 2, e = w * 1.5 / (d2 + 0.6), d = Math.sqrt(d2) + 1e-3, t = (s.light.r + s.light.g + s.light.b) / 3 * e / d; irr[c * 3] += s.light.r * (e + 0.35); irr[c * 3 + 1] += s.light.g * (e + 0.35); irr[c * 3 + 2] += s.light.b * (e + 0.35); dir[c * 3] += (p.x - x) * t; dir[c * 3 + 1] += (p.y - y) * t; dir[c * 3 + 2] += (p.z - z) * t; }
    }
  }
  // bleed open values one cell into walls so filtering never picks up black
  const A = new Uint8Array(N * 4), B = new Uint8Array(N * 4), nb = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, 1], [1, -1], [-1, -1]];
  const encode = (ia, ib, ja, jb, ka, kb) => { for (let k = Math.max(0, ka); k <= Math.min(nz - 1, kb); k++) for (let j = Math.max(0, ja); j <= Math.min(ny - 1, jb); j++) for (let i = Math.max(0, ia); i <= Math.min(nx - 1, ib); i++) {
    const c = (k * ny + j) * nx + i; let r = irr[c * 3], g = irr[c * 3 + 1], b = irr[c * 3 + 2], x = dir[c * 3], y = dir[c * 3 + 1], z = dir[c * 3 + 2], s = sky[c];
    if (s < 0) {
      let n = 0; s = 0;
      for (const [a, d] of nb) {
        const I = i + a, K = k + d; if (I < 0 || K < 0 || I >= nx || K >= nz) continue;
        const q = (K * ny + j) * nx + I; if (sky[q] < 0) continue;
        r += irr[q * 3]; g += irr[q * 3 + 1]; b += irr[q * 3 + 2]; x += dir[q * 3]; y += dir[q * 3 + 1]; z += dir[q * 3 + 2]; s += sky[q]; n++;
      }
      if (n) { r /= n; g /= n; b /= n; x /= n; y /= n; z /= n; s /= n; } else s = v.down ? 0.035 : v.cellar && j < 9 ? 0.05 : j > 13 ? 0.9 : 0.5;
    }
    const m = Math.max((r + g + b) / 3, 1e-4), p = c * 4, own = v.hue ? Math.min(1, IRR_SCALE / Math.max(r, g, b, 1e-4)) : 1 /* firelight keeps its colour right up to the fire */, enc = v => Math.min(255, Math.sqrt(Math.max(0, v * own) / IRR_SCALE) * 255);
    A[p] = enc(r); A[p + 1] = enc(g); A[p + 2] = enc(b); A[p + 3] = Math.min(1, s) * 255;
    B[p] = (x / m * 0.5 + 0.5) * 255; B[p + 1] = (y / m * 0.5 + 0.5) * 255; B[p + 2] = (z / m * 0.5 + 0.5) * 255; B[p + 3] = 255;
  } };
  encode(0, nx, 0, ny, 0, nz);
  const mk = d => { const t = new THREE.Data3DTexture(d, nx, ny, nz); t.format = THREE.RGBAFormat; t.minFilter = t.magFilter = THREE.LinearFilter; t.unpackAlignment = 1; t.needsUpdate = true; return t; };
  v.irr = mk(A); v.dir = mk(B);
}

// ---- shared GLSL -------------------------------------------------------------
/** Clear air under the moon, looking along d: silver low down, deep blue overhead, and brighter towards the moon itself. */
const MOONAIR = /* glsl */`
vec3 moonAir(vec3 d){ float y = max(d.y,0.0), a = acos(clamp(dot(d,${MOONGL}),-1.0,1.0));
  vec3 c = mix(vec3(0.060,0.088,0.138), vec3(0.020,0.036,0.078), smoothstep(0.0,0.35,y)); c = mix(c, vec3(0.009,0.017,0.044), smoothstep(0.25,0.95,y));
  return c + vec3(0.115,0.140,0.180)*exp(-a*3.2) + vec3(0.17,0.195,0.225)*exp(-a*13.0); }
`;
export const VOL_GLSL = /* glsl */`
precision highp sampler3D;
uniform sampler3D uVolIrr, uVolDir; uniform vec3 uVolMin, uVolInv; uniform float uLamp, uTime, uGard, uNight, uFog, uDeep, uMoon, uWild;
${MOONAIR}
vec4 volIrr(vec3 p){ vec4 a = texture(uVolIrr, (p-uVolMin)*uVolInv); float gd = smoothstep(-13.0,-14.5,p.x)*smoothstep(20.0,22.0,p.z)*step(-45.0,p.x); vec3 c = a.rgb*a.rgb*${IRR_SCALE}.0*(1.0+0.75*smoothstep(0.16,0.34,a.a)*(1.0-uNight)); /* out of doors at dusk the eye is opened for the far edge of each pool of light */ float m = max(c.r,max(c.g,c.b)), o = max(m-1.1,0.0); c *= (min(m,1.1)+o/(1.0+0.75*o))/max(m,1e-4); /* close under a lamp the eye closes a little: cloth keeps its folds there */ return vec4(c*uLamp*mix(1.0,uGard,gd), a.a); }
vec3 airColor(vec3 d){
  if (uMoon > 0.995) return moonAir(d);
  float w = max(dot(normalize(vec3(d.x,0.0,d.z)+1e-4), ${WEST}), 0.0);
  vec3 c = mix(vec3(0.036,0.056,0.098), vec3(0.062,0.080,0.118), clamp(1.0-abs(d.y)*2.0,0.0,1.0));
  vec3 o = mix(c + vec3(0.20,0.085,0.05)*pow(w,6.0)*exp(-max(d.y,0.0)*5.0), mix(vec3(0.0085,0.0125,0.0175), vec3(0.0165,0.0225,0.0290), clamp(1.0-abs(d.y-0.05)*2.2,0.0,1.0)), uNight)*(1.0-0.72*uDeep) + vec3(0.0030,0.0022,0.0014)*uDeep; return uMoon > 0.0 ? mix(o, moonAir(d), uMoon) : o;
}
vec3 applyAir(vec3 col, vec3 wp){
  vec3 v = wp-cameraPosition; float d = length(v); v /= max(d,1e-3);
  float hgt = exp(-max((wp.y+cameraPosition.y)*0.5-1.0,0.0)*0.05);
  float f = 1.0-exp(-pow(d*(0.0125+uFog)*hgt*(1.0-0.70*uMoon+0.62*uWild),1.45));
  if (uMoon > 0.0 && wp.x < -99.0) f = 1.0-(1.0-f)*(1.0-uMoon*0.36*smoothstep(12.0,150.0,d)*exp(-max(wp.y-(wp.x < -300.0 ? 3.2*smoothstep(-300.0,-380.0,wp.x) : 0.0),0.0)*0.62)*(0.62+0.5*uWild*smoothstep(-262.0,-300.0,wp.x)+0.38*sin(wp.x*0.043+uTime*0.05+2.0*sin(wp.z*0.031))*sin(wp.z*0.057-uTime*0.03))); // mist lying on the fields
  vec3 mid = cameraPosition+v*min(d*0.6,16.0);
  vec3 glow = volIrr(mid).rgb*0.0042 + volIrr(cameraPosition+v*min(d*0.9,30.0)).rgb*0.0034;
  return mix(col, airColor(v), f) + glow*(1.0-exp(-d*0.05));
}
`;

/** People between a surface and the lamps that light it: each is an upright capsule, and the shadow softens the further it falls. Also the dark where they stand. */
const SHADOWED = /* glsl */`uniform vec4 uWho[${WHO}];
vec2 whoShade(vec3 p, vec3 N, vec3 L){ float s = 1.0, f = 1.0, lh = max(dot(L.xz,L.xz),0.02);
  for (int i=0;i<${WHO};i++) { vec4 W = uWho[i]; if (W.w <= 0.0) break; vec2 d = W.xz-p.xz; float r2 = dot(d,d); if (r2 > 22.0) continue; float tall = floor(W.w)*0.01, k = fract(W.w);
    if (abs(p.y-W.y) < 0.35) f *= 1.0-k*max(N.y,0.0)*(0.52*exp(-r2*9.0)+0.34*exp(-r2*2.0));
    float t = clamp(dot(d,L.xz)/lh,0.0,6.0); vec3 q = vec3(W.x, clamp(p.y+L.y*t, W.y+0.10, W.y+tall-0.10), W.z)-p; float a = dot(q,L); if (a < 0.03) continue;
    float e = length(q-L*a), w = 0.05+0.20*a; s *= 1.0-k*0.94*min(1.0,0.34/(0.20+w*0.55))*(1.0-smoothstep(max(0.19-w*0.6,0.0),0.20+w,e))*smoothstep(4.6,3.0,a); }
  return vec2(s,f); }`;

/** Teach a standard material about the light volume and the atmosphere. */
export function patch(mat, opt = {}) {
  mat.onBeforeCompile = s => {
    for (const k in U) s.uniforms[k] = U[k];
    if (opt.uniforms) Object.assign(s.uniforms, opt.uniforms);
    s.vertexShader = s.vertexShader
      .replace('#include <common>', `#include <common>\nvarying vec3 vWP; uniform float uTime; ${opt.wind ? 'attribute float aWind; uniform float uWind;' : ''}\n${opt.vpars || ''}`)
      .replace('#include <project_vertex>', `
        ${opt.wind ? `{ vec4 q4 = vec4(transformed,1.0);
          #ifdef USE_INSTANCING
            q4 = instanceMatrix*q4;
          #endif
          vec3 q = (modelMatrix*q4).xyz; float t = uTime; // the same gusts that move the coats, see windAt in cloth.js
          float gu = max(0.0, sin(t*0.43+q.x*0.06-q.z*0.04)*0.7+sin(t*0.97+q.z*0.11)*0.45), s = (0.45+gu*gu*2.6)*uWind;
          float g = sin(t*1.3+q.x*0.6+q.z*0.5)+0.5*sin(t*2.7+q.x*1.7+q.y*2.0)+0.3*sin(t*5.3+q.x*2.3+q.z*1.9)*min(s,1.6);
          transformed += (vec3(0.93,0.0,0.35)*s*0.020+vec3(0.05,0.015,0.045)*g*(0.45+0.4*min(s,2.5)))*aWind*${opt.amp || '1.0'}; }` : ''}
        ${opt.vmain || ''}
        #include <project_vertex>
        { vec4 q = vec4(transformed,1.0);
        #ifdef USE_INSTANCING
          q = instanceMatrix*q;
        #endif
          vWP = (modelMatrix*q).xyz; }`);
    let f = s.fragmentShader
      .replace('#include <common>', `#include <common>\nvarying vec3 vWP;\n${VOL_GLSL}\nuniform vec4 uCarry[4], uBoat[3], uBeam; uniform vec3 uBeamD;\n${opt.who ? SHADOWED : ''}\n${opt.pars || ''}`)
      .replace('#include <tonemapping_fragment>', `gl_FragColor.rgb = clamp(applyAir(gl_FragColor.rgb, vWP), 0.0, 48.0); // an edge sample can run away; keep it in range before it is blended`)
      .replace('#include <colorspace_fragment>', '');
    if (mat.isMeshStandardMaterial) f = f.replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
      {
        vec3 wN = inverseTransformDirection(normal, viewMatrix), gN = inverseTransformDirection(nonPerturbedNormal, viewMatrix);
        vec3 sp = vWP + gN*0.55; vec4 A = volIrr(sp); vec3 dv = texture(uVolDir,(sp-uVolMin)*uVolInv).xyz*2.0-1.0;
        float dl = clamp(length(dv),0.0,1.0); vec3 L = dv/max(dl,1e-3); float nl = dot(wN,L);
        float wrap = ${opt.wrap || '0.18'};
        float w = mix(0.42, clamp((nl+wrap)/(1.0+wrap),0.0,1.0)*1.25, dl*dl);
        ${opt.who ? 'vec2 ws = whoShade(vWP, gN, L); ws.x = mix(1.0, ws.x, min(1.0,dl*1.9)); w *= ws.x*ws.y; reflectedLight.indirectDiffuse *= ws.y; reflectedLight.directDiffuse *= ws.y;' : ''}
        reflectedLight.directDiffuse += A.rgb*(w+0.07)*material.diffuseContribution*${opt.key === 'wet' ? '(0.56+0.52*(1.0-uNight))' : opt.who ? '(0.56+0.16*(1.0-uNight))' : '0.56'}; // the little more is what the street itself throws back
        vec3 vw = normalize(cameraPosition-vWP), Hh = normalize(L+vw); float nh = max(dot(wN,Hh),0.0);
        float a2 = max(pow(material.roughness,4.0),0.004), dd = nh*nh*(a2-1.0)+1.0;
        float fr = 0.04+0.96*pow(1.0-clamp(dot(vw,Hh),0.0,1.0),5.0);
        vec3 F0 = mix(vec3(fr), material.diffuseColor, material.metalness);
        reflectedLight.directSpecular += A.rgb*F0*min(a2/(3.1416*dd*dd),14.0)*max(nl,0.0)*dl*0.32${opt.who ? '*ws.x' : ''};
        float ao = mix(0.10,1.0,A.a);
        reflectedLight.indirectDiffuse *= ao; reflectedLight.indirectSpecular *= ao;
        reflectedLight.indirectSpecular += A.rgb*F0*0.10*(1.0-material.roughness);
        for (int i = 0; i < 3; i++) if (uBoat[i].w > 0.0) { vec3 cv = uBoat[i].xyz-vWP; float cd = length(cv); if (cd > 6.5) continue; float cf = 1.0-cd/6.5; cv /= max(cd,1e-3); reflectedLight.directDiffuse += vec3(1.0,0.60,0.27)*uBoat[i].w*2.6*cf*cf/(0.35+cd*cd)*clamp((dot(wN,cv)+wrap)/(1.0+wrap),0.0,1.0)*material.diffuseContribution; }
        if (uNight > 0.5 || uWild > 0.0) for (int i = 0; i < 4; i++) if (uCarry[i].w > 0.0) { vec3 cv = uCarry[i].xyz-vWP; float cd = length(cv), cf = clamp(1.0-cd/7.0,0.0,1.0); cv /= max(cd,1e-3); reflectedLight.directDiffuse += vec3(1.0,0.60,0.27)*uCarry[i].w*2.6*cf*cf/(0.35+cd*cd)*clamp((dot(wN,cv)+wrap)/(1.0+wrap),0.0,1.0)*material.diffuseContribution; }
        if (uBeam.w > 0.0) { vec3 cv = uBeam.xyz-vWP; float cd = length(cv); cv /= max(cd,1e-3); float ca = dot(-cv,uBeamD); if (ca > 0.80 && cd < 34.0) { float cf = 1.0-cd/34.0, cs = 0.14*smoothstep(0.80,0.95,ca)+0.86*smoothstep(0.925,0.990,ca); reflectedLight.directDiffuse += vec3(1.0,0.80,0.52)*uBeam.w*34.0*cs*cf*cf/(3.2+0.085*cd*cd)*sqrt(clamp((dot(wN,cv)+wrap)/(1.0+wrap),0.0,1.0))*material.diffuseContribution; } }
        ${opt.lit || ''}
      }`);
    if (opt.edge) f = f.replace('#include <lights_fragment_begin>', THREE.ShaderChunk.lights_fragment_begin.replace('getPointLightInfo( pointLight, geometryPosition, directLight );', 'getPointLightInfo( pointLight, geometryPosition, directLight ); directLight.color *= mix( smoothstep( 0.04, 0.30, dot( geometryNormal, geometryViewDir ) ), 1.0, smoothstep( -0.35, 0.25, dot( directLight.direction, geometryViewDir ) ) );\n float rake = dot( nonPerturbedNormal, directLight.direction ); vec3 clothN = normalize( mix( nonPerturbedNormal, geometryNormal, 0.15 + 0.85 * smoothstep( 0.10, 0.70, rake ) ) ); directLight.color *= smoothstep( -0.05, 0.22, rake );').replace(/(pointLightShadow[\s\S]*?RE_Direct\( directLight, geometryPosition, )geometryNormal/, '$1clothN')); /* a flame that only grazes the cloth would turn every thread of its folds into a black crag: there the shape of the sleeve decides, not its grain */ /* cloth seen edge-on is a pixel wide: a lamp on its far side would draw it as a string of bright dots */
    if (opt.nmap) f = f.replace('#include <normal_fragment_maps>', opt.nmap);
    if (opt.normal) f = f.replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>\n${opt.normal}`);
    if (opt.rough) f = f.replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>\n${opt.rough}`);
    if (opt.color) f = f.replace('#include <color_fragment>', `#include <color_fragment>\n${opt.color}`);
    if (opt.end) f = f.replace('#include <opaque_fragment>', `${opt.end}\n#include <opaque_fragment>`);
    s.fragmentShader = f;
  };
  mat.customProgramCacheKey = () => JSON.stringify([opt.key || '', !!opt.who, !!opt.wind, mat.type, !!mat.alphaTest]);
  mat.toneMapped = false;
  return mat;
}

// Wet paving: puddles from noise, rough reflections from a mip-mapped mirror pass.
export const WET = {
  pars: /* glsl */`
uniform sampler2D uRefl; uniform mat4 uReflM; uniform float uReflOn;
float h2(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
float vn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y); }
float gWet, gPud;`,
  color: `{ float n = vn(vWP.xz*0.45)*0.6+vn(vWP.xz*1.3)*0.28+vn(vWP.xz*4.0)*0.12; gPud = smoothstep(0.53,0.70,n)*step(vWP.y,0.05); gWet = smoothstep(0.22,0.62,n);
    float grime = vn(vWP.xz*0.23+9.0); diffuseColor.rgb *= mix(1.0,0.56,gWet)*(0.72+0.5*grime); }`,
  rough: `roughnessFactor = mix(roughnessFactor, mix(0.40,0.06,gPud), gWet*0.85);`,
  normal: `{ float r = gPud; normal = normalize(mix(normal, nonPerturbedNormal, r*0.93)); }`,
  lit: `if (uReflOn > 0.5 && vWP.y < 0.04) {
      vec4 rc = uReflM*vec4(vWP,1.0); vec2 ruv = rc.xy/rc.w + wN.xz*vec2(0.10,0.05);
      float lod = mix(4.2, 0.6, gPud); vec3 rcol = vec3(0.0);
      for (int i=0;i<7;i++){ float o = (float(i)-3.0); rcol += textureLod(uRefl, ruv+vec2(0.0,o*mix(0.034,0.0045,gPud)), lod).rgb*(1.0-0.085*o*o); } // rough stone draws every lamp out towards the eye
      rcol *= 0.2155; float fz = 0.045+0.955*pow(1.0-clamp(dot(vw,mix(wN,vec3(0,1,0),0.75)),0.0,1.0),4.0);
      float k = clamp(fz*mix(0.75,1.35,gPud)*(0.35+0.65*gWet),0.0,0.9);
      reflectedLight.indirectSpecular = mix(reflectedLight.indirectSpecular, rcol, k); reflectedLight.directDiffuse *= 1.0-k*0.6; }
    else if (gWet > 0.15 && vWP.y < 0.04) { // without the mirror the lamps still glance off the wet: the light that hangs where the eye is thrown
      vec3 R = reflect(-vw, normalize(mix(vec3(0,1,0), wN, 0.30))); R.y = max(R.y,0.04); vec3 g = volIrr(vWP+R*3.4).rgb*0.45+volIrr(vWP+R*7.5).rgb*0.55; g *= smoothstep(0.10,0.85,max(g.r,g.b)); float fz = 0.045+0.955*pow(1.0-clamp(dot(vw,vec3(0,1,0)),0.0,1.0),4.0);
      g *= fz*gWet*mix(0.05,0.12,gPud); reflectedLight.directDiffuse *= 1.0-0.62*gPud; reflectedLight.indirectSpecular *= 1.0-0.45*fz; reflectedLight.indirectSpecular += g/(1.0+9.0*max(g.r,g.b)); }`,
};
export function patchWet(mat) { return patch(mat, { key: 'wet', who: true, ...WET }); }
// Each hull: xz + heading, then half length, half beam, how hard it is working against the water.
export const HULL = { uHull: { value: Array.from({ length: HULLS }, () => new THREE.Vector4(0, 999, 0, 1)) }, uHullS: { value: Array.from({ length: HULLS }, () => new THREE.Vector4(1, 1, 0, 0)) } };
export const ROOMS = { uRoom: { value: Array.from({ length: 4 }, () => new THREE.Vector4(1, 1, 0, 0)) } }; // flooded rooms, where no sky reaches the water
export function makeWater() {
  const m = new THREE.MeshStandardMaterial({ color: 0x070d10, roughness: 0.08, metalness: 0 });
  return patch(m, { key: 'water', uniforms: { ...HULL, ...ROOMS }, vpars: WAVE_GLSL, vmain: 'transformed.z += waveAt((modelMatrix*vec4(transformed,1.0)).xz);',
    pars: `${WET.pars} ${WAVE_GLSL} uniform sampler2D uReflW; uniform mat4 uReflWM; uniform float uReflWOn; uniform vec4 uHull[${HULLS}], uHullS[${HULLS}], uRoom[4]; float gShade, gFoam;
      float beam(float t, float b){ float s = min(abs(t),1.0); return t>0.0 ? (b*pow(max(1.0-pow(s,2.3),0.0),0.8)+0.02)*(1.0-0.42*s*s*s) : b*(1.0-0.45*pow(s,2.2))*(1.0-0.26*s*s*s-0.38*pow(s,14.0)); } // the hull's half width where the water meets it, not at the rail`,
    normal: `{ vec2 p = vWP.xz, gr = waveGrad(p); float t = uTime*0.5; float a = vn(p*1.1+t)-vn(p*1.1+vec2(0.3,0.0)+t), b = vn(p*1.3-t*0.8)-vn(p*1.3+vec2(0.0,0.3)-t*0.8);
      float c = vn(p*3.6+t*1.6)-vn(p*3.6+vec2(0.2,0.1)+t*1.6); vec2 sl = vec2(a*0.42+c*0.22,b*0.42+c*0.22)-gr*1.5; gShade = 1.0; gFoam = 0.0;
      for (int i=0;i<${HULLS};i++) { vec4 H = uHull[i], S = uHullS[i]; vec2 d = p-H.xy; if (dot(d,d) > (S.x+3.2)*(S.x+3.2)) continue;
        vec2 l = vec2(d.x*H.w-d.y*H.z, d.x*H.z+d.y*H.w); float tt = l.y/S.x, bm = beam(clamp(tt,-1.0,1.0),S.y*0.80), ax = abs(l.x);
        if (abs(tt) < 0.985 && ax < bm-0.035) discard; // nothing but boat here
        vec2 o = vec2(max(ax-bm,0.0)*sign(l.x), max(abs(l.y)-S.x*0.985,0.0)*sign(l.y)); float r = length(o); vec2 n = r > 1e-4 ? o/r : vec2(sign(l.x),0.0);
        float e = S.z*exp(-r*1.5), ph = r*15.0-uTime*4.6+l.y*0.7+S.w; float rp = cos(ph)+0.45*cos(r*27.0-uTime*7.3+l.y*1.3); vec2 w = n*rp*e; // rings shed as she rocks
        sl += vec2(w.x*H.w+w.y*H.z, -w.x*H.z+w.y*H.w); gShade *= 1.0-0.62*exp(-r*5.5); gFoam += smoothstep(0.045,0.0,r)*(0.35+0.65*vn(l*9.0+uTime*0.6))*0.6; }
      normal = normalize((viewMatrix*vec4(normalize(vec3(sl.x,1.0,sl.y)),0.0)).xyz); }`,
    lit: `reflectedLight.directDiffuse += A.rgb*gFoam*0.05; reflectedLight.directDiffuse *= gShade;
      if (uReflWOn > 0.5) { vec4 rc = uReflWM*vec4(vWP.x,${WATER_Y.toFixed(2)},vWP.z,1.0); vec2 ruv = rc.xy/rc.w + wN.xz*vec2(0.30,0.42);
        float fz = 0.04+0.96*pow(1.0-clamp(dot(vw,wN),0.0,1.0),4.0); vec3 c = vec3(0.0); for(int i=0;i<4;i++) c += textureLod(uReflW, ruv+vec2(0.0,(float(i)-1.5)*0.007), 0.8).rgb;
        reflectedLight.indirectSpecular = mix(reflectedLight.indirectSpecular, c*0.25, clamp(fz*1.35+0.05,0.0,1.0)); }
      else if (uReflOn > 0.5) { vec4 rc = uReflM*vec4(vWP.x,0.0,vWP.z,1.0); vec2 ruv = rc.xy/rc.w + wN.xz*vec2(0.35,0.5);
        float fz = 0.04+0.96*pow(1.0-clamp(dot(vw,wN),0.0,1.0),4.0); vec3 c = vec3(0.0); for(int i=0;i<4;i++) c += textureLod(uRefl, ruv+vec2(0.0,(float(i)-1.5)*0.012), 1.6).rgb;
        reflectedLight.indirectSpecular = mix(reflectedLight.indirectSpecular, c*0.25, clamp(fz*1.2,0.0,1.0)); }
      reflectedLight.indirectSpecular *= mix(0.72,1.0,gShade);
      for (int i=0;i<4;i++) { vec4 R = uRoom[i]; vec2 q = min(vWP.xz-R.xy, R.zw-vWP.xz); if (min(q.x,q.y) > 0.0) { reflectedLight.indirectSpecular *= i == 3 ? 0.85 : 0.10; reflectedLight.indirectDiffuse *= i == 3 ? 1.0 : 0.2; /* the chapel roof lets the moon in */
        if (i == 3) { vec3 r = reflect(-vw, normalize(wN*vec3(1.6,1.0,1.6))); if (r.y > 0.05) { vec2 h = vWP.xz+r.xz*(8.7/r.y)-vec2(-107.6,-131.6); float m = smoothstep(1.7,0.9,abs(h.x))*smoothstep(1.5,0.7,abs(h.y)); float fr = 0.05+0.95*pow(1.0-clamp(dot(vw,wN),0.0,1.0),4.0); reflectedLight.indirectSpecular += vec3(0.42,0.62,0.95)*m*fr*3.0; }
          vec2 g = (vWP.xz-vec2(-106.9,-132.4))/vec2(1.7,1.3); reflectedLight.indirectDiffuse += vec3(0.024,0.038,0.056)*exp(-dot(g,g))*(0.8+0.5*vn(vWP.xz*2.3+uTime*0.5)); } } }` });
}
/** Boat timber. Vertex colour is the paint; wear, drips and the wet line at the actual water surface come from here. */
export function makeTimber(mat, paint) {
  return patch(mat, { key: paint ? 'hull' : 'timber', pars: `${WET.pars} ${WAVE_GLSL} float gSoak;`,
    color: `{ vec3 pc = max(vColor.rgb,vec3(0.012)), tx = diffuseColor.rgb/pc; vec2 q = vMapUv; float g1 = vn(q*vec2(23.0,2.6)), g2 = vn(q*vec2(74.0,7.0)+3.0), g3 = vn(q*vec2(3.0,1.1)+7.0), lum = dot(tx,vec3(0.333));
      ${paint ? `float worn = smoothstep(0.60,0.68,g1*0.42+g2*0.30+g3*0.36); vec3 coat = pc*(0.78+0.5*lum)*(0.86+0.28*g3), bare = tx*vec3(0.36,0.31,0.25); diffuseColor.rgb = mix(coat, bare, worn); diffuseColor.rgb *= 1.0-0.28*smoothstep(0.55,0.62,g1*0.42+g2*0.30+g3*0.36)*(1.0-worn);`
      : `diffuseColor.rgb *= mix(vec3(0.72,0.75,0.78),vec3(1.08,1.0,0.92),g3)*(0.80+0.34*g2);`}
      float h = vWP.y-(${WATER_Y.toFixed(2)})-waveAt(vWP.xz)-0.05*g1; gSoak = ${paint ? '1.0-smoothstep(0.0,0.085,h)' : '0.0'}; diffuseColor.rgb *= 1.0-0.5*gSoak; }`,
    rough: `roughnessFactor = mix(clamp(roughnessFactor*${paint ? '0.8' : '0.95'},0.3,1.0), 0.16, gSoak);` });
}

// ---- sky ---------------------------------------------------------------------
const SKY_FRAG = /* glsl */`
varying vec3 vD; uniform float uTime, uEnv, uNight, uMoon;
${MOONAIR}
float h2(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
float vn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y); }
float fbm(vec2 p){ float a=0.5,s=0.0; for(int i=0;i<5;i++){ s+=a*vn(p); p=p*2.03+vec2(1.7,9.2); a*=0.5; } return s; }
void main(){
  vec3 d = normalize(vD); float y = max(d.y,0.0); float w = max(dot(normalize(vec3(d.x,0.0,d.z)), ${WEST}),0.0);
  vec3 c = mix(vec3(0.115,0.120,0.165), vec3(0.030,0.052,0.105), smoothstep(0.0,0.55,y));
  c = mix(c, vec3(0.019,0.032,0.070), smoothstep(0.4,1.0,y));
  c += vec3(1.10,0.42,0.16)*pow(w,5.0)*exp(-y*10.0)*0.8 + vec3(0.30,0.13,0.17)*pow(w,1.6)*exp(-y*3.4)*0.34;
  vec2 q = d.xz/(y+0.16); float n = fbm(q*vec2(0.55,1.1)+vec2(uTime*0.006,3.0)), n2 = fbm(q*1.7+n*1.6);
  float cl = smoothstep(0.42,0.78,n*0.65+n2*0.4)*smoothstep(0.0,0.10,y);
  vec3 cc = vec3(0.040,0.046,0.070) + vec3(0.80,0.27,0.11)*pow(w,2.0)*exp(-y*3.4)*(0.3+n2);
  c = mix(c, cc, cl*0.8);
  if (uEnv < 0.5) { vec2 g = d.xz/(d.y+0.4)*150.0, s = floor(g), o = vec2(h2(s+7.0),h2(s+13.0))*0.6+0.2; float r = length(fract(g)-o), w = max(fwidth(g.x),fwidth(g.y))*0.75+0.02, st = step(0.9982,h2(s))*pow(h2(s+3.0),2.0)*exp(-r*r/(w*w)); c += st*0.34*(1.0-cl)*smoothstep(0.35,0.85,y); }
  if (uEnv > 0.5) c = mix(c, vec3(0.055,0.036,0.024), smoothstep(0.06,-0.25,d.y));
  if (uEnv < 0.5 && d.y < 0.0) c = mix(c, vec3(0.06,0.06,0.08), smoothstep(0.0,-0.1,d.y));
  if (uNight > 0.0) { vec3 m = mix(vec3(0.0165,0.0225,0.0290), vec3(0.0070,0.0105,0.0165), smoothstep(0.02,0.6,y)); // a moon somewhere behind the cloud, and the fog lying under it
    float g = max(dot(d, vec3(0.545,0.640,-0.541)),0.0); m += vec3(0.030,0.037,0.044)*pow(g,14.0)*(0.35+0.9*n2) + vec3(0.05,0.058,0.062)*pow(g,260.0)*(1.0-cl*0.7); c = mix(c, m*(0.8+0.4*n), uNight); }
  if (uMoon > 0.0) { // over the fields: a clear night and a full moon
    vec3 M = ${MOONGL}, m = moonAir(vec3(d.x,max(d.y,0.0),d.z)); float a = acos(clamp(dot(d,M),-1.0,1.0)), veil = smoothstep(0.47,0.80,n*0.62+n2*0.42)*smoothstep(0.015,0.16,y);
    m = mix(m, vec3(0.060,0.076,0.104) + vec3(0.36,0.41,0.47)*exp(-a*4.6) + vec3(0.42,0.44,0.46)*exp(-a*17.0), veil*0.62);
    if (uEnv < 0.5) { vec2 g = d.xz/(d.y+0.4)*120.0, s = floor(g), o = vec2(h2(s+7.0),h2(s+13.0))*0.6+0.2; float r = length(fract(g)-o), w = max(fwidth(g.x),fwidth(g.y))*0.75+0.02, st = step(0.9965,h2(s))*(0.12+0.88*pow(h2(s+3.0),3.0))*exp(-r*r/(w*w)); m += st*0.62*mix(vec3(0.75,0.86,1.0),vec3(1.0,0.90,0.76),h2(s+5.0))*(1.0-veil)*smoothstep(0.03,0.32,y)*(1.0-0.9*exp(-a*5.0))*(0.86+0.14*sin(uTime*2.0+h2(s)*40.0)); }
    vec3 X = normalize(cross(vec3(0,1,0),M)), Y = cross(M,X); vec2 p = vec2(dot(d,X),dot(d,Y))/0.0255; float R = length(p), e = max(fwidth(R),0.02);
    if (R < 1.3 && dot(d,M) > 0.0) { vec3 N = vec3(p, sqrt(max(1.0-R*R,0.0))); vec2 u = N.xy/(0.55+0.45*N.z)*1.55; float sea = smoothstep(0.44,0.66,fbm(u*1.15+vec2(3.7,8.1)))*0.75 + smoothstep(0.50,0.72,fbm(u*2.6+vec2(11.0,2.0)))*0.30, ray = fbm(u*7.0+5.0);
      vec3 face = vec3(1.62,1.56,1.40)*(1.0-0.40*clamp(sea,0.0,1.0))*(0.90+0.20*ray)*(0.80+0.20*N.z); m = mix(m, face, (1.0-smoothstep(1.0-e,1.0+e,R))*(1.0-0.30*veil)); }
    if (uEnv > 0.5) m = mix(m, vec3(0.020,0.026,0.034), smoothstep(0.05,-0.2,d.y)); c = mix(c, m, uMoon); }
  gl_FragColor = vec4(c,1.0);
}`;
/** What a pool in the fields gives back: the sky, the moon broken up on it, and the dark line of the trees beyond. */
export function makePaddy() {
  return new THREE.ShaderMaterial({ toneMapped: false, vertexColors: true, uniforms: U, vertexShader: 'varying vec3 vWP; void main(){ vWP = (modelMatrix*vec4(position,1.0)).xyz; gl_Position = projectionMatrix*viewMatrix*vec4(vWP,1.0); }',
    fragmentShader: `varying vec3 vWP; ${VOL_GLSL}
      float h2(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); } float vn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y); }
      void main(){ vec3 v = vWP-cameraPosition; float d = length(v); v /= d; vec2 p = vWP.xz; float t = uTime*0.35, k = 1.0/(1.0+d*0.012);
        float gust = 0.35+0.65*smoothstep(0.35,0.75,vn(p*0.06+vec2(t*0.22,t*0.08))); vec2 s = vec2(vn(p*1.7+vec2(t*1.3,0.0))-vn(p*1.7+vec2(0.25,t*1.1)), vn(p*2.1+vec2(4.0,t))-vn(p*2.1+vec2(t,4.25)))*0.060 + vec2(vn(p*6.0+t*2.2)-0.5, vn(p*6.4-t*2.0+9.0)-0.5)*0.030*k; s *= gust;
        vec3 n = normalize(vec3(s.x,1.0,s.y)), r = reflect(v,n); r.y = abs(r.y); float a = acos(clamp(dot(r,${MOONGL}),-1.0,1.0)), F = 0.03+0.97*pow(1.0-clamp(dot(-v,n),0.0,1.0),5.0);
        float az = atan(r.x,r.z)*40.0, trees = 0.028+0.030*vn(vec2(az,1.0))+0.016*vn(vec2(az*3.7,5.0)); vec3 c = moonAir(r); c = mix(vec3(0.010,0.015,0.020), c, smoothstep(trees-0.012,trees+0.012,r.y));
        c = c*max(F,0.16) + vec3(1.5,1.46,1.34)*F*(1.0-smoothstep(0.020,0.032,a))*1.4 + vec3(0.55,0.58,0.60)*F*exp(-a*15.0) + vec3(0.006,0.009,0.010);
        gl_FragColor = vec4(applyAir(c, vWP),1.0); }` });
}
export function makeSky(renderer, scene) {
  const mk = env => new THREE.Mesh(new THREE.SphereGeometry(400, 32, 20), new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, depthTest: env ? true : false, toneMapped: false, uniforms: { uTime: U.uTime, uNight: env ? { value: 0 } : U.uNight, uMoon: env ? { value: 0 } : U.uMoon, uEnv: { value: env } },
    vertexShader: 'varying vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix*mat4(mat3(modelViewMatrix))*vec4(position,1.0); p.z = p.w*0.99999; gl_Position = p; }', fragmentShader: SKY_FRAG }));
  const sky = mk(0); sky.renderOrder = -10; sky.frustumCulled = false; scene.add(sky);
  const es = new THREE.Scene(), em = mk(1); em.material.vertexShader = 'varying vec3 vD; void main(){ vD = position; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }'; es.add(em);
  const pm = new THREE.PMREMGenerator(renderer), rt = pm.fromScene(es, 0.02, 1, 1000);
  em.material.uniforms.uMoon.value = 1; const lit = pm.fromScene(es, 0.02, 1, 1000); scene.environment = rt.texture; sky.envs = [rt.texture, lit.texture]; pm.dispose();
  return sky;
}

// ---- mirror pass for y = 0 -----------------------------------------------------
export class Mirror {
  /** y: level of the reflecting plane; layer: draw only what is marked with it. */
  constructor(y = 0, layer = null, names = ['uRefl', 'uReflM', 'uReflOn']) { this.cam = new THREE.PerspectiveCamera(); this.rt = null; this.t = new THREE.Vector3(); this.y = y; this.n = names; if (layer !== null) this.cam.layers.set(layer); this.clip = layer !== null; this.pl = new THREE.Vector4(); this.q = new THREE.Vector4(); }
  size(w, h) {
    this.rt?.dispose();
    this.rt = new THREE.WebGLRenderTarget(Math.max(64, w | 0), Math.max(64, h | 0), { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter });
    U[this.n[0]].value = this.rt.texture;
  }
  render(renderer, scene, cam, hide) {
    const c = this.cam, d = cam.getWorldDirection(this.t);
    c.position.set(cam.position.x, 2 * this.y - cam.position.y, cam.position.z);
    c.up.set(0, 1, 0);
    c.lookAt(c.position.x + d.x, c.position.y - d.y, c.position.z + d.z);
    // looking up from below with +Y up gives an image flipped in Y relative to the main view; the matrix accounts for it
    c.fov = cam.fov; c.aspect = cam.aspect; c.near = cam.near; c.far = this.clip ? 170 : 90; c.updateProjectionMatrix(); c.updateMatrixWorld();
    U[this.n[1]].value.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1).multiply(c.projectionMatrix).multiply(c.matrixWorldInverse);
    if (this.clip) { // slide the near plane onto the water so nothing below it is seen
      const e = c.matrixWorldInverse.elements, p = this.pl.set(e[4], e[5], e[6], 0); p.w = -(p.x * (e[4] * (this.y - 0.02) + e[12]) + p.y * (e[5] * (this.y - 0.02) + e[13]) + p.z * (e[6] * (this.y - 0.02) + e[14]));
      const P = c.projectionMatrix.elements, q = this.q.set((Math.sign(p.x) + P[8]) / P[0], (Math.sign(p.y) + P[9]) / P[5], -1, (1 + P[10]) / P[14]); p.multiplyScalar(2 / p.dot(q)); P[2] = p.x; P[6] = p.y; P[10] = p.z + 1; P[14] = p.w; c.projectionMatrixInverse.copy(c.projectionMatrix).invert(); }
    const vis = hide.map(o => o.visible); hide.forEach(o => o.visible = false);
    const on = U.uReflOn.value, w = U.uReflWOn.value; U.uReflOn.value = U.uReflWOn.value = 0; U[this.n[0]].value = null; /* nothing may read the picture it is being drawn into */
    renderer.setRenderTarget(this.rt); renderer.clear(); renderer.render(scene, c); renderer.setRenderTarget(null);
    U[this.n[0]].value = this.rt.texture; U.uReflOn.value = on; U.uReflWOn.value = w; hide.forEach((o, i) => o.visible = vis[i]);
  }
}

// ---- post: HDR scene -> bloom pyramid -> grade --------------------------------
const FSV = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy,0.0,1.0); }';
export class Post {
  constructor(renderer) {
    this.r = renderer; this.scene = new THREE.Scene(); this.cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    this.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); this.quad.frustumCulled = false; this.scene.add(this.quad);
    const mk = (f, u, extra) => new THREE.ShaderMaterial({ vertexShader: FSV, fragmentShader: f, uniforms: u, depthTest: false, depthWrite: false, toneMapped: false, ...extra });
    this.down = mk(`varying vec2 vUv; uniform sampler2D t; uniform vec2 px; uniform float first;
      vec3 s(vec2 o){ vec3 c = clamp(texture2D(t,vUv+o*px).rgb, 0.0, 24.0); if(first>0.5){ float l=max(c.r,max(c.g,c.b)); c*=smoothstep(0.75,2.6,l); c/=1.0+l*0.10; } return c; }
      void main(){ vec3 c=s(vec2(0.0))*4.0; c+=s(vec2(-1,-1))+s(vec2(1,-1))+s(vec2(-1,1))+s(vec2(1,1)); gl_FragColor=vec4(c/8.0,1.0); }`,
      { t: { value: null }, px: { value: new THREE.Vector2() }, first: { value: 0 } });
    this.up = mk(`varying vec2 vUv; uniform sampler2D t; uniform vec2 px; uniform float g;
      void main(){ vec3 c=vec3(0.0); c+=texture2D(t,vUv+vec2(-2,0)*px).rgb+texture2D(t,vUv+vec2(2,0)*px).rgb+texture2D(t,vUv+vec2(0,2)*px).rgb+texture2D(t,vUv+vec2(0,-2)*px).rgb;
      c+=2.0*(texture2D(t,vUv+vec2(-1,1)*px).rgb+texture2D(t,vUv+vec2(1,1)*px).rgb+texture2D(t,vUv+vec2(1,-1)*px).rgb+texture2D(t,vUv+vec2(-1,-1)*px).rgb); gl_FragColor=vec4(c/12.0*g,1.0); }`,
      { t: { value: null }, px: { value: new THREE.Vector2() }, g: { value: 1 } }, { blending: THREE.AdditiveBlending, transparent: true });
    this.fin = mk(`varying vec2 vUv; uniform sampler2D t, b; uniform float time, bloom, fade, asp, crisp, deep; uniform vec2 px; float lu(vec2 o){ float l=dot(texture2D(t,vUv+o*px).rgb,vec3(0.2126,0.7152,0.0722)); return l/(0.35+l); }
      float h(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453); }
      vec3 aces(vec3 x){ return clamp((x*(2.51*x+0.03))/(x*(2.43*x+0.59)+0.14),0.0,1.0); }
      void main(){ vec2 c=vUv-0.5; float r2=dot(c*vec2(asp,1.0),c*vec2(asp,1.0));
        vec3 col=texture2D(t,vUv).rgb; if(bloom>0.0){ vec2 ca=c*r2*0.0016; col.r=texture2D(t,vUv+ca).r; col.b=texture2D(t,vUv-ca).b; }
        if(crisp>0.0){ float m=lu(vec2(0.0)), a=lu(vec2(1,0)), e=lu(vec2(-1,0)), f=lu(vec2(0,1)), g=lu(vec2(0,-1)); float lo=min(m,min(min(a,e),min(f,g))), hi=max(m,max(max(a,e),max(f,g))); float s=clamp(m+(m-(a+e+f+g)*0.25)*crisp, lo, hi); col*=clamp((s*(1.0-m)+0.004)/(m*(1.0-s)+0.004),0.6,1.6); }
        col = max(col,0.0) + texture2D(b,vUv).rgb*bloom;
        col *= 1.72*(1.0-0.34*smoothstep(0.14,1.1,r2));
        col = aces(col);
        float l=dot(col,vec3(0.2126,0.7152,0.0722));
        col = mix(vec3(l),col,0.98);
        col += (1.0-smoothstep(0.0,0.35,l))*mix(vec3(-0.010,0.004,0.022), vec3(0.002,0.001,0.002), deep);     // cool shadows
        col *= mix(vec3(1.0),vec3(1.01,1.0,0.98),smoothstep(0.3,0.9,l)); // warm lights
        col = pow(max(col,0.0),vec3(1.0/2.2));
        col += (h(vUv*vec2(1613.0,911.0)+fract(time)*7.0)-0.5)*0.022;
        gl_FragColor=vec4(col*fade,1.0); }`,
      { t: { value: null }, b: { value: null }, time: U.uTime, bloom: { value: 0.55 }, fade: { value: 1 }, asp: { value: 1 }, crisp: { value: 0 }, deep: U.uDeep, px: { value: new THREE.Vector2(1, 1) } });
    this.lv = [];
  }
  size(w, h, samples, bloom) {
    this.rt?.dispose(); this.lv.forEach(x => x.dispose()); this.lv = [];
    this.rt = new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, samples });
    this.fin.uniforms.asp.value = w / h; this.fin.uniforms.px.value.set(1 / w, 1 / h); this.fin.uniforms.bloom.value = bloom ? 0.24 : 0;
    if (bloom) for (let i = 0; i < 6; i++) { w = Math.max(2, w >> 1); h = Math.max(2, h >> 1); this.lv.push(new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, depthBuffer: false })); }
  }
  pass(mat, target) { this.quad.material = mat; this.r.setRenderTarget(target); this.r.render(this.scene, this.cam); }
  render(scene, cam) {
    const r = this.r; r.autoClear = false;
    r.setRenderTarget(this.rt); r.clear(); r.render(scene, cam);
    let src = this.rt; const d = this.down.uniforms, u = this.up.uniforms;
    if (this.lv.length) {
      this.lv.forEach((l, i) => { d.t.value = src.texture; d.px.value.set(1 / src.width, 1 / src.height); d.first.value = i ? 0 : 1; this.pass(this.down, l); src = l; });
      for (let i = this.lv.length - 1; i > 0; i--) { u.t.value = this.lv[i].texture; u.px.value.set(1 / this.lv[i].width, 1 / this.lv[i].height); u.g.value = 0.85; this.pass(this.up, this.lv[i - 1]); }
    }
    this.fin.uniforms.t.value = this.rt.texture; this.fin.uniforms.b.value = this.lv[0]?.texture ?? null;
    this.pass(this.fin, null);
  }
}
