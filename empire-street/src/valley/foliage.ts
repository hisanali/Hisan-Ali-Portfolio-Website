// Leaves. A crown is a handful of round shapes; this covers them in real leaves, each catching the light its own
// way, dark between them, ragged against the sky, and glowing when the sun stands behind.

import * as THREE from 'three';

let tile: THREE.DataTexture | undefined;
/** A square metre or two of overlapping leaves: r and g are which way each one tips, b how light it is, a whether there is one. */
export function leafTile() {
  if (tile) return tile;
  const N = 256, out = new Uint8Array(N * N * 4); let seed = 4711;
  const rnd = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  for (let i = 0; i < N * N; i++) out.set([128, 128, 70, 0], i * 4);
  // The later a leaf is laid, the nearer the light it hangs.
  const COUNT = 760;
  for (let k = 0; k < COUNT; k++) {
    const cx = rnd() * N, cy = rnd() * N, a = rnd() * 6.283, long = 9 + rnd() * 7, wide = long * (0.42 + rnd() * 0.16), ux = Math.cos(a), uy = Math.sin(a);
    const tx = (rnd() - 0.5) * 1.5, ty = (rnd() - 0.35) * 1.4, light = 105 + 105 * (k / COUNT) + (rnd() - 0.5) * 46, R = Math.ceil(long) + 1;
    for (let j = -R; j <= R; j++) for (let i = -R; i <= R; i++) {
      const u = (i * ux + j * uy) / long, v = (-i * uy + j * ux) / wide; if (Math.abs(u) > 1 || Math.abs(v) > (1 - u * u) * (0.86 - 0.3 * u)) continue;
      const at = (((Math.floor(cy) + j) & 255) * N + ((Math.floor(cx) + i) & 255)) * 4, fold = v > 0 ? 0.45 : -0.45, rib = Math.abs(v) < 0.09 ? 1.16 : 1;
      out[at] = Math.max(0, Math.min(255, 128 + 110 * (tx - uy * fold))); out[at + 1] = Math.max(0, Math.min(255, 128 + 110 * (ty + ux * fold)));
      out[at + 2] = Math.max(0, Math.min(255, light * rib * (0.9 + 0.14 * u))); out[at + 3] = 255;
    }
  }
  tile = new THREE.DataTexture(out, N, N); tile.wrapS = tile.wrapT = THREE.RepeatWrapping; tile.generateMipmaps = true;
  tile.minFilter = THREE.LinearMipmapLinearFilter; tile.magFilter = THREE.LinearFilter; tile.anisotropy = 4; tile.needsUpdate = true;
  return tile;
}

/** Marks what is leaf on a tree: its normals are made twice as long, and the wood keeps its own. `all` marks everything but dark wood. */
export function leaved<T extends THREE.BufferGeometry>(geo: T, all = false): T {
  const c = geo.getAttribute('color'), n = geo.getAttribute('normal');
  for (let i = 0; i < c.count; i++) { const r = c.getX(i), g = c.getY(i); if (all ? r > 0.3 || g > r : g > r * 0.8) n.setXYZ(i, n.getX(i) * 2, n.getY(i) * 2, n.getZ(i) * 2); }
  return geo;
}

/**
 * Sprigs that stand out from a crown, `count` of them: real leaves that break its outline and stir with it.
 * They are laid where the crown is widest open, and coloured like the leaf they grow from.
 */
export function sprigged<T extends THREE.BufferGeometry>(geo: T, count: number, size: number): THREE.BufferGeometry {
  const p = geo.getAttribute('position'), n = geo.getAttribute('normal'), c = geo.getAttribute('color'), ix = geo.index, faces = (ix ? ix.count : p.count) / 3;
  const at = (f: number, k: number) => ix ? ix.getX(f * 3 + k) : f * 3 + k, long = (i: number) => Math.hypot(n.getX(i), n.getY(i), n.getZ(i));
  const A = new THREE.Vector3(), B = new THREE.Vector3(), C = new THREE.Vector3(), N = new THREE.Vector3(), T = new THREE.Vector3(), U = new THREE.Vector3(), W = new THREE.Vector3();
  const sum: number[] = [], who: number[] = []; let all = 0;
  for (let f = 0; f < faces; f++) { const a = at(f, 0); if (long(a) < 1.5) continue; A.fromBufferAttribute(p, a); B.fromBufferAttribute(p, at(f, 1)).sub(A); C.fromBufferAttribute(p, at(f, 2)).sub(A); all += B.cross(C).length(); sum.push(all); who.push(f); }
  if (!all) return geo;
  let seed = 77; const rnd = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  const P: number[] = [], M: number[] = [], K: number[] = [];
  for (let i = 0; i < count; i++) {
    const want = rnd() * all; let lo = 0, hi = sum.length - 1; while (lo < hi) { const m = (lo + hi) >> 1; if (sum[m] < want) lo = m + 1; else hi = m; }
    const f = who[lo], a = at(f, 0), b = at(f, 1), d = at(f, 2); let u = rnd(), v = rnd(); if (u + v > 1) { u = 1 - u; v = 1 - v; } const w = 1 - u - v;
    A.fromBufferAttribute(p, a).multiplyScalar(w).addScaledVector(B.fromBufferAttribute(p, b), u).addScaledVector(C.fromBufferAttribute(p, d), v);
    N.fromBufferAttribute(n, a).normalize(); A.addScaledVector(N, -0.02); T.set(rnd() - 0.5, rnd() - 0.6, rnd() - 0.5).cross(N).normalize();
    const tone = 0.8 + rnd() * 0.42, r = c.getX(a) * tone, g = c.getY(a) * tone, l = c.getZ(a) * tone, t = rnd() * 6.28;
    {
      U.copy(T).applyAxisAngle(N, t); W.crossVectors(N, U); U.multiplyScalar(0.8).addScaledVector(N, 0.35 + 0.75 * rnd()); const s = size * (0.75 + rnd() * 0.5);
      const tip = [A.x + U.x * s, A.y + U.y * s, A.z + U.z * s], mid = [A.x + U.x * s * 0.45, A.y + U.y * s * 0.45, A.z + U.z * s * 0.45], e = s * 0.26, L = [mid[0] + W.x * e, mid[1] + W.y * e, mid[2] + W.z * e], R = [mid[0] - W.x * e, mid[1] - W.y * e, mid[2] - W.z * e], O = [A.x, A.y, A.z], side = i % 2 ? 1 : -1;
      for (const q of side > 0 ? [O, R, L, L, R, tip] : [O, L, R, L, tip, R]) {
        P.push(...q); const away = 0.75, x = N.x * away + W.x * side * 0.4, y = N.y * away + W.y * side * 0.4 + 0.25, z = N.z * away + W.z * side * 0.4, h = Math.hypot(x, y, z); M.push(x / h * 1.2, y / h * 1.2, z / h * 1.2); const lit = q === tip ? 1.12 : q === O ? 0.7 : 1; K.push(r * lit, g * lit, l * lit);
      }
    }
  }
  const out = new THREE.BufferGeometry(), was = p.count, more = P.length / 3, join = (old: THREE.BufferAttribute | THREE.InterleavedBufferAttribute, add: number[]) => {
    const to = new Float32Array((was + more) * 3); for (let i = 0; i < was; i++) { to[i * 3] = old.getX(i); to[i * 3 + 1] = old.getY(i); to[i * 3 + 2] = old.getZ(i); } to.set(add, was * 3); return new THREE.BufferAttribute(to, 3); };
  out.setAttribute('position', join(p, P)); out.setAttribute('normal', join(n, M)); out.setAttribute('color', join(c, K));
  const index: number[] = []; for (let i = 0; i < (ix ? ix.count : was); i++) index.push(ix ? ix.getX(i) : i); for (let i = 0; i < more; i++) index.push(was + i); out.setIndex(index);
  return out;
}

export const LEAF_GLSL = `
      leafy = smoothstep(1.25, 1.75, vLeaf.w);
      if (leafy > 0.) {
        vec3 m = abs(normalize(vSnowN)); m *= m; m *= m; m /= m.x + m.y + m.z; vec3 q = vLeaf.xyz * .74;
        vec4 a = texture2D(uLeaves, q.zy), b = texture2D(uLeaves, q.xz + .37), c = texture2D(uLeaves, q.xy + .71), all = a * m.x + b * m.y + c * m.z;
        leafTilt = (vec3(0., a.g - .5, a.r - .5) * m.x + vec3(b.r - .5, 0., b.g - .5) * m.y + vec3(c.r - .5, c.g - .5, 0.) * m.z) * leafy;
        float clump = kNoise(q.xz * 2.6 + q.y * 1.7), here = all.a;
        diffuseColor.rgb *= mix(vec3(1.), mix(vec3(.42, .48, .44), vec3(.62) + all.b * vec3(.80, .74, .56), here) * (.86 + .28 * clump), leafy);
        leafLeft = here;
      }`;
export const LEAF_TILT = `
      if (leafy > 0.) {
        float slant = abs(dot(normal, normalize(vViewPosition)));
        // Against the sky only whole leaves are left, so the outline is leaves and not the edge of a ball.
        leafLeft = mix(1., mix(smoothstep(.30, .62, leafLeft + slant * .75), 1., smoothstep(.34, .6, slant)), leafy);
        if (leafLeft < .04) discard;
        normal = normalize(normal + (viewMatrix * vec4(leafTilt, 0.)).xyz * 1.15);
      } else leafLeft = 1.;`;
export const LEAF_LIT = `
      if (vLeaf.w > 1.1) {
        vec3 see = normalize(vSnowW - cameraPosition); float through = pow(max(0., dot(see, uLookSun.xyz)), 3.) * uLookSun.w;
        outgoingLight += diffuseColor.rgb * uLookGlow * vec3(1., 1.12, .42) * through * .55;
      }`;
