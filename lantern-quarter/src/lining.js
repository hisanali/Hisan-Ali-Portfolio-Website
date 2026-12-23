import * as THREE from '../vendor/three.module.js';
// What fills the neck of a coat: a folded shirt collar round the neck and the yoke below it, out to the coat's own lining.
// Bodies are cut away where a coat hides them, so without this one could look down the back of a collar and out at the street.
const NA = 72, TAU = Math.PI * 2, wrapA = a => Math.atan2(Math.sin(a), Math.cos(a)), smooth = (x, a, b) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

/** body, coat: geometries in rest pose (only drawn triangles of the body count). Returns one skinned geometry. */
export function neckLining(body, coat, rig) {
  const at = k => new THREE.Vector3().setFromMatrixPosition(rig.restW[rig.at[k]]), n = at('Neck'), h = at('Head'), axis = y => n.z + (h.z - n.z) * Math.min(1.2, Math.max(-0.4, (y - n.y) / (h.y - n.y)));
  const used = g => { const s = new Set(), I = g.index, e = Math.min(I.count, g.drawRange.start + g.drawRange.count); for (let i = g.drawRange.start; i < e; i++) s.add(I.getX(i)); return [...s]; }, bv = used(body), cv = used(coat);
  /** Radius by direction at a height, gaps bridged and noise smoothed. */
  const ring = (g, list, y, dy, pick, lo, hi) => {
    const P = g.attributes.position, b = Array.from({ length: NA }, () => []); for (const i of list) { if (Math.abs(P.getY(i) - y) > dy) continue; const x = P.getX(i), z = P.getZ(i) - axis(y), r = Math.hypot(x, z); if (r < lo || r > hi) continue; const k = Math.round(((Math.atan2(x, z) + TAU) % TAU) / TAU * NA) % NA; for (const j of [-1, 0, 1]) b[(k + j + NA) % NA].push(r); }
    let v = b.map(q => q.length ? pick(q) : null); if (v.every(q => q === null)) return null; v = v.map((q, i) => { if (q !== null) return q; let a = 1, c = 1; while (v[(i - a + NA) % NA] === null) a++; while (v[(i + c) % NA] === null) c++; return (v[(i - a + NA) % NA] * c + v[(i + c) % NA] * a) / (a + c); });
    for (let k = 0; k < 3; k++) v = v.map((q, i) => (v[(i + NA - 1) % NA] + 2 * q + v[(i + 1) % NA]) / 4); return v;
  };
  const min = q => Math.min(...q), max = q => Math.max(...q), top = h.y - 0.006, skin = ring(body, bv, top, 0.014, max, 0.03, 0.078), deep = [0.10, 0.125, 0.155].map(d => [h.y - d, ring(coat, cv, h.y - d, 0.014, min, 0.05, 0.24)]);
  const pos = [], uv = [], J = [], W = [], idx = [], cP = coat.attributes.position, cU = coat.attributes.uv;
  // a clean piece of cloth from the middle of the coat's back, laid at its own scale
  let c0 = 0, best = 9; for (const i of cv) { const d = Math.hypot(cP.getX(i), cP.getY(i) - 1.28) + (cP.getZ(i) > n.z ? 9 : 0); if (d < best) { best = d; c0 = i; } } let su = 0, sv = 0; for (const i of cv) { const dx = cP.getX(i) - cP.getX(c0), dy = cP.getY(i) - cP.getY(c0), dz = cP.getZ(i) - cP.getZ(c0); if (Math.hypot(dx, dy, dz) > 0.05) continue; if (Math.abs(dx) > 0.015 && Math.abs(dy) < 0.012) su = (cU.getX(i) - cU.getX(c0)) / dx; if (Math.abs(dy) > 0.015 && Math.abs(dx) < 0.012) sv = (cU.getY(i) - cU.getY(c0)) / dy; }
  const near = (g, list, x, y, z) => { const P = g.attributes.position; let b = 0, bd = 9; for (const i of list) { const d = (P.getX(i) - x) ** 2 + (P.getY(i) - y) ** 2 + (P.getZ(i) - z) ** 2; if (d < bd) { bd = d; b = i; } } const m = {}; for (let k = 0; k < 4; k++) { const j = g.attributes.skinIndex.getComponent(b, k); if (j < rig.core) m[j] = (m[j] || 0) + g.attributes.skinWeight.getComponent(b, k); } return m; };
  // profile, inside of the band first: [drop below the top edge, how far off the skin]
  const band = [[0.020, 0.0005], [0.002, 0.0015], [-0.002, 0.004], [0.001, 0.0068], [0.014, 0.0095], [0.030, 0.0125], [0.0345, 0.0135], [0.034, 0.011], [0.028, 0.0065], [0.046, 0.0085]], rows = band.length + deep.length, spine = rig.at.Spine2, neck = rig.at.Neck;
  for (let j = 0; j < rows; j++) for (let i = 0; i <= NA; i++) {
    const a = i / NA * TAU, k = i % NA, front = Math.abs(wrapA(a)), dip = 1 - smooth(front, 0.55, 1.25), s = skin ? skin[k] : 0.055; let y, r, m;
    if (j < band.length) { y = top - band[j][0] - 0.050 * dip; r = Math.min(s, 0.062) + band[j][1] * (1 - 0.6 * dip); const x = Math.sin(a) * r, z = axis(y) + Math.cos(a) * r; m = { [neck]: 1 }; const q = near(body, bv, x, y, z); if (front > 1.25) for (const b in q) m[b] = (m[b] || 0) + q[b]; else m[spine] = dip * 0.6; }
    else { const [yy, R] = deep[j - band.length]; y = yy; r = Math.min(R ? R[k] - 0.006 : 0.10, 0.105 + 0.045 * Math.abs(Math.cos(a))); r = r * (1 - 0.25 * dip); const x = Math.sin(a) * r, z = axis(y) + Math.cos(a) * r; m = near(coat, cv, x, y, z); }
    const x = Math.sin(a) * r, z = axis(y) + Math.cos(a) * r; pos.push(x, y, z); uv.push(cU.getX(c0) + (i / NA - 0.5) * 0.12 * su, cU.getY(c0) + (y - top + 0.06) * 0.8 * sv);
    const L = Object.entries(m).filter(e => e[1] > 0).sort((p, q) => q[1] - p[1]).slice(0, 4), t = L.reduce((p, q) => p + q[1], 0); for (let q = 0; q < 4; q++) { J.push(L[q] ? +L[q][0] : 0); W.push(L[q] ? L[q][1] / t : 0); }
  }
  for (let j = 0; j < rows - 1; j++) for (let i = 0; i < NA; i++) { const a = j * (NA + 1) + i, b = a + NA + 1; idx.push(a, a + 1, b, a + 1, b + 1, b); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(J, 4)); g.setAttribute('skinWeight', new THREE.Float32BufferAttribute(W, 4)); g.setIndex(idx); g.computeVertexNormals();
  const N = g.attributes.normal; for (let j = 0; j < rows; j++) { const a = j * (NA + 1), b = a + NA, x = N.getX(a) + N.getX(b), y = N.getY(a) + N.getY(b), z = N.getZ(a) + N.getZ(b), l = Math.hypot(x, y, z) || 1; N.setXYZ(a, x / l, y / l, z / l); N.setXYZ(b, x / l, y / l, z / l); }
  return g;
}

/** Under a scarf the neck and whatever collar the body was modelled with are drawn in, so nothing breaks through the wool. */
export function tuckNeck(P, rig) {
  const v = k => new THREE.Vector3().setFromMatrixPosition(rig.restW[rig.at[k]]), n = v('Neck'), h = v('Head'), o = new Float32Array(P.count * 3);
  for (let i = 0; i < P.count; i++) { const x = P.getX(i), y = P.getY(i), z = P.getZ(i), cz = n.z + (h.z - n.z) * Math.min(1.2, Math.max(-0.4, (y - n.y) / (h.y - n.y))), r = Math.hypot(x, z - cz), a = Math.abs(Math.atan2(x, z - cz)), up = h.y - 1.522, lo = (a < 1 ? 1.44 : 1.41) + up, k = smooth(y, lo, lo + 0.03) * (1 - smooth(y, 1.525 + up, 1.55 + up)) * (1 - smooth(r, 0.085, 0.1)), s = r > 0.045 ? 1 + (Math.min(r, 0.045 + (r - 0.045) * 0.35) / r - 1) * k : 1; o[i * 3] = x * s; o[i * 3 + 1] = y; o[i * 3 + 2] = cz + (z - cz) * s; }
  return new THREE.BufferAttribute(o, 3);
}
const INNER = new Map(), CA = 90, CY = 26;
/** A shirt collar stays inside the coat that is worn over it: its points stabbed out through the lapels. */
export function tuckCollar(P, body, coat, rig) {
  const v = k => new THREE.Vector3().setFromMatrixPosition(rig.restW[rig.at[k]]), n = v('Neck'), h = v('Head'), axis = y => n.z + (h.z - n.z) * Math.min(1.2, Math.max(-0.4, (y - n.y) / (h.y - n.y))), y0 = h.y - 0.21, dy = 0.0075;
  if (!INNER.has(coat)) { // how far out the coat's inner face lies, by height and direction
    const cP = coat.attributes.position, I = coat.index, T = [], G = new Float32Array(CA * CY).fill(9), H = new THREE.Vector3(), s = new THREE.Vector3(), q = new THREE.Vector3(), o = new THREE.Vector3(), d = new THREE.Vector3(), V = i => new THREE.Vector3().fromBufferAttribute(cP, i);
    for (let t = 0; t < I.count; t += 3) { const p = [0, 1, 2].map(k => V(I.getX(t + k))), lo = Math.min(p[0].y, p[1].y, p[2].y), hi = Math.max(p[0].y, p[1].y, p[2].y); if (hi < y0 || lo > y0 + CY * dy || p.some(e => Math.abs(e.x) > 0.2)) continue; T.push([p[0], p[1].sub(p[0]), p[2].sub(p[0]), lo, hi]); }
    for (let j = 0; j < CY; j++) { const y = y0 + (j + 0.5) * dy, L = T.filter(t => t[3] <= y && t[4] >= y); o.set(0, y, axis(y)); for (let i = 0; i < CA; i++) { const a = (i + 0.5) / CA * TAU; d.set(Math.sin(a), 0, Math.cos(a)); for (const [A, e, f] of L) { H.crossVectors(d, f); const k = e.dot(H); if (Math.abs(k) < 1e-10) continue; s.subVectors(o, A); const u = s.dot(H) / k; if (u < 0 || u > 1) continue; q.crossVectors(s, e); const w = d.dot(q) / k; if (w < 0 || u + w > 1) continue; const r = f.dot(q) / k; if (r > 0.04 && r < G[j * CA + i]) G[j * CA + i] = r; } } }
    INNER.set(coat, G);
  }
  const G = INNER.get(coat), o = new Float32Array(P.count * 3), J = body.attributes.skinIndex, W = body.attributes.skinWeight;
  for (let i = 0; i < P.count; i++) {
    const x = P.getX(i), y = P.getY(i), z = P.getZ(i); o[i * 3] = x; o[i * 3 + 1] = y; o[i * 3 + 2] = z; const j = Math.floor((y - y0) / dy); if (j < 0 || j >= CY) continue; const cz = axis(y), r = Math.hypot(x, z - cz); if (r < 0.04 || r > 0.2) continue;
    let off = 0; for (let k = 0; k < 4; k++) if (/Head|Jaw|Lip|Arm|Forearm|Hand/.test(rig.names[J.getComponent(i, k)])) off += W.getComponent(i, k); if (off > 0.4) continue; const a = ((Math.atan2(x, z - cz) + TAU) % TAU) / TAU * CA, lim = Math.min(G[j * CA + Math.floor(a) % CA], G[j * CA + Math.floor(a + 0.5) % CA], G[j * CA + (Math.floor(a - 0.5) + CA) % CA]) - 0.005; if (r <= lim) continue;
    const k = 1 + (lim / r - 1) * smooth(j, 0, 4); o[i * 3] = x * k; o[i * 3 + 2] = cz + (z - cz) * k;
  }
  return new THREE.BufferAttribute(o, 3);
}
/** A wool scarf wound twice round the neck, filling the space between skin and collar. */
export function scarf(body, coat, rig) {
  const v = k => new THREE.Vector3().setFromMatrixPosition(rig.restW[rig.at[k]]), n = v('Neck'), h = v('Head'), axis = y => n.z + (h.z - n.z) * Math.min(1.2, Math.max(-0.4, (y - n.y) / (h.y - n.y))), N = 96, cP = coat.attributes.position, cU = coat.attributes.uv, bP = body.attributes.position, pos = [], uv = [], J = [], W = [], idx = [];
  // outline of the wrap, from inside the top edge over both turns and back under: [drop, distance from the neck axis]
  const S0 = [[0.034, 0.050], [0.012, 0.055], [0.001, 0.061], [-0.003, 0.068], [0.000, 0.075], [0.008, 0.080], [0.018, 0.081], [0.026, 0.0775], [0.030, 0.073], [0.031, 0.075], [0.036, 0.081], [0.046, 0.086], [0.058, 0.086], [0.068, 0.081], [0.074, 0.072], [0.074, 0.060]], S = S0.flatMap((q, j) => { if (j === S0.length - 1) return [q]; const o = S0[Math.max(0, j - 1)], e = S0[j + 1], z = S0[Math.min(S0.length - 1, j + 2)]; return [q, [0, 1].map(k => (9 * (q[k] + e[k]) - o[k] - z[k]) / 16)]; }), room = [];
  for (let i = 0; i <= N; i++) room.push([]); const ang = (x, z) => ((Math.atan2(x, z) + TAU) % TAU) / TAU * N; for (let i = 0; i < cP.count; i++) { const y = cP.getY(i); if (y < h.y - 0.072 || y > h.y + 0.078) continue; const x = cP.getX(i), z = cP.getZ(i) - axis(y), r = Math.hypot(x, z); if (r > 0.2) continue; const k = Math.round(ang(x, z)) % N; for (const j of [-1, 0, 1]) room[(k + j + N) % N].push([y, r]); }
  const near = (g, P, x, y, z) => { let b = 0, bd = 9; for (let i = 0; i < P.count; i++) { const d = (P.getX(i) - x) ** 2 + (P.getY(i) - y) ** 2 + (P.getZ(i) - z) ** 2; if (d < bd) { bd = d; b = i; } } return b; };
  let c0 = 0, best = 9; for (let i = 0; i < cP.count; i++) { const d = Math.hypot(cP.getX(i), cP.getY(i) - 1.2) + (cP.getZ(i) > n.z ? 9 : 0); if (d < best) { best = d; c0 = i; } }
  const w = N + 1, neck = rig.at.Neck, spine = rig.at.Spine2, skull = rig.at.Head; S.forEach(([d, r0], j) => { for (let i = 0; i <= N; i++) {
    const a = i / N * TAU, f = 1 - smooth(Math.abs(wrapA(a)), 0.4, 1.5), low = smooth(d, 0.02, 0.05), /* it dips under the chin and climbs behind the ears; one turn crosses over the other, and the wool is gathered into slanting folds */
      chin = Math.exp(-((Math.abs(wrapA(a)) / 0.6) ** 1.7)), pleat = q => 1 - 2 * Math.abs(Math.sin(q)) ** 0.7, fold = Math.sin(a * 2 + 0.6) * 0.003 + pleat(a * 2.5 + d * 62 + Math.sin(a) * 0.8) * 0.0027 + pleat(a * 4 - d * 38 + 1.3 + Math.sin(a * 2 + 1) * 0.7) * 0.0018 + Math.sin(a * 11 + d * 160) * 0.0005, y = h.y + 0.021 - 0.053 * chin - d * (1 + 0.14 * f) + Math.sin(a + 0.5) * 0.004 * low + Math.sin(a - 0.5) * 0.009 * Math.exp(-(((d - 0.029) / 0.02) ** 2));
    let r = r0 + (r0 > 0.062 ? fold : 0) + f * (0.002 + low * 0.012) * (r0 > 0.062 ? 1 : 0.3); if (f < 0.4) { let lim = 9; for (const [yy, q] of room[i % N]) if (Math.abs(yy - y) < 0.022) lim = Math.min(lim, q); r = Math.min(r, Math.max(0.05, lim - 0.004)); }
    const x = Math.sin(a) * r * 0.97, z = axis(y) + Math.cos(a) * r; pos.push(x, y, z); uv.push(cU.getX(c0) + (i / N - 0.5) * 0.05, cU.getY(c0) + d * 0.3);
    const m = { [neck]: 1.2 * (1 - low * 0.5), [spine]: 0.25 + low * 0.6 }, b = near(body, bP, x, y, z); for (let k = 0; k < 4; k++) { const q = body.attributes.skinIndex.getComponent(b, k); if (q === neck || q === spine) m[q] += body.attributes.skinWeight.getComponent(b, k); }
    /* under the jaw the wool goes where the chin pushes it */ const jaw = (1 - smooth(Math.abs(wrapA(a)), 1.1, 2.3)) * (1 - 0.8 * smooth(d, 0.012, 0.062)) * 0.9, t = (m[neck] + m[spine]) / (1 - jaw); J.push(neck, spine, skull, 0); W.push(m[neck] / t, m[spine] / t, jaw, 0); } });
  for (let j = 0; j < S.length - 1; j++) for (let i = 0; i < N; i++) { const a = j * w + i, b = a + w; idx.push(a, a + 1, b, a + 1, b + 1, b); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(J, 4)); g.setAttribute('skinWeight', new THREE.Float32BufferAttribute(W, 4)); g.setIndex(idx); g.computeVertexNormals();
  const M = g.attributes.normal; for (let j = 0; j < S.length; j++) { const a = j * w, b = a + N, q = [0, 1, 2].map(k => M.getComponent(a, k) + M.getComponent(b, k)), l = Math.hypot(...q) || 1; M.setXYZ(a, ...q.map(e => e / l)); M.setXYZ(b, ...q.map(e => e / l)); }
  return g;
}
