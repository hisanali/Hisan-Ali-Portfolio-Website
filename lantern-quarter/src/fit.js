import * as THREE from '../vendor/three.module.js';
// Alterations made once to shared garments: layers kept in order at the neck, seams that shade as one cloth, a pressed hat crown.
const smooth = (x, a, b) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); }, TAU = Math.PI * 2;

/** Interleaved attributes, laid out plainly so they can be read and extended by index. */
function plain(g) {
  for (const k in g.attributes) { const a = g.attributes[k]; if (!a.isInterleavedBufferAttribute) continue; const n = a.itemSize, src = a.data.array, m = new src.constructor(a.count * n); for (let i = 0; i < a.count; i++) for (let c = 0; c < n; c++) m[i * n + c] = src[i * a.data.stride + a.offset + c]; g.setAttribute(k, new THREE.BufferAttribute(m, n, a.normalized)); }
}
/** Which separate piece of cloth each vertex belongs to, and which vertices share a place. */
function pieces(g) {
  const P = g.attributes.position, I = g.index, n = P.count, f = new Int32Array(n).map((_, i) => i), find = i => { while (f[i] !== i) i = f[i] = f[f[i]]; return i; }, key = new Map(), weld = new Int32Array(n);
  for (let i = 0; i < n; i++) { const k = `${Math.round(P.getX(i) * 2e4)},${Math.round(P.getY(i) * 2e4)},${Math.round(P.getZ(i) * 2e4)}`; if (key.has(k)) f[find(i)] = find(weld[i] = key.get(k)); else key.set(k, weld[i] = i); }
  for (let i = 0; i < I.count; i += 3) { const a = find(I.getX(i)); f[find(I.getX(i + 1))] = a; f[find(I.getX(i + 2))] = a; } const of = f.map((_, i) => find(i)), box = new Map(); for (let i = 0; i < n; i++) { let b = box.get(of[i]); if (!b) box.set(of[i], b = { n: 0, y0: 9, y1: -9, x0: 9, x1: -9, z0: 9, z1: -9 }); b.n++; const x = P.getX(i), y = P.getY(i), z = P.getZ(i); b.x0 = Math.min(b.x0, x); b.x1 = Math.max(b.x1, x); b.y0 = Math.min(b.y0, y); b.y1 = Math.max(b.y1, y); b.z0 = Math.min(b.z0, z); b.z1 = Math.max(b.z1, z); }
  return { of, box, weld };
}
/** Keep the coat outside the shirt round the neck: what lay inside it moves out, layers staying in order. */
export function overShirt(coat, body, rig) {
  plain(coat);
  const NA = 60, NY = 14, y0 = 1.36, dy = 0.0165, at = k => new THREE.Vector3().setFromMatrixPosition(rig.restW[rig.at[k]]), n = at('Neck'), h = at('Head'), axis = y => n.z + (h.z - n.z) * (y - n.y) / (h.y - n.y) + 0.004, P = coat.attributes.position, B = body.attributes.position, J = body.attributes.skinIndex, W = body.attributes.skinWeight;
  const polar = (Q, i) => { const x = Q.getX(i), y = Q.getY(i), z = Q.getZ(i) - axis(y); return [(((Math.atan2(x, z) + TAU) % TAU) / TAU) * NA, (y - y0) / dy, Math.hypot(x, z), x, z]; }, grid = v => Array.from({ length: NY }, () => new Float32Array(NA).fill(v)), out = grid(0), lo = grid(9), hi = grid(0);
  for (let i = 0; i < B.count; i++) { let head = 0, arm = 0; for (let k = 0; k < 4; k++) { const m = rig.names[J.getComponent(i, k)], w = W.getComponent(i, k); if (/Head|Jaw|Eye|Lip|Brow|Cheek|Tongue/.test(m)) head += w; if (/Arm|Forearm|Hand/.test(m)) arm += w; } const [a, y, r] = polar(B, i); if (head > 0.45 || arm > 0.5 || r > 0.17 || y < 0 || y >= NY) continue; for (let v = -1; v <= 1; v++) for (let u = -1; u <= 1; u++) { const q = Math.floor(y) + v; if (q >= 0 && q < NY) { const k = (Math.floor(a) + u + NA) % NA; out[q][k] = Math.max(out[q][k], r); } } }
  const pc = pieces(coat), hat = new Set([...pc.box].filter(([, b]) => b.y0 > 1.62).map(e => e[0])), sel = []; for (let i = 0; i < P.count; i++) { if (hat.has(pc.of[i])) continue; const [a, y, r] = polar(P, i); if (y < 0 || y >= NY || r > 0.2) continue; sel.push(i); const u = Math.floor(a) % NA, v = Math.floor(y); lo[v][u] = Math.min(lo[v][u], r); hi[v][u] = Math.max(hi[v][u], r); }
  const need = grid(0); for (let v = 0; v < NY; v++) for (let u = 0; u < NA; u++) if (out[v][u] && lo[v][u] < 9) need[v][u] = Math.max(0, out[v][u] + 0.004 - lo[v][u]) * smooth(v, 0, 2.5);
  for (let k = 0; k < 2; k++) { const s = need.map(r => r.slice()); for (let v = 0; v < NY; v++) for (let u = 0; u < NA; u++) { let t = 0; for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) t = Math.max(t, s[Math.min(NY - 1, Math.max(0, v + a))][(u + b + NA) % NA] * (k ? 1 : 0)) || t; let m = 0, c = 0; for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) { m += s[Math.min(NY - 1, Math.max(0, v + a))][(u + b + NA) % NA]; c++; } need[v][u] = Math.max(s[v][u] * 0.8, m / c); } }
  const look = (T, a, y) => { const u = Math.floor(a - 0.5), v = Math.max(0, Math.min(NY - 2, Math.floor(y - 0.5))), fu = a - 0.5 - u, fv = Math.min(1, Math.max(0, y - 0.5 - v)), g = (q, w) => T[q][(w + NA) % NA]; return (g(v, u) * (1 - fu) + g(v, u + 1) * fu) * (1 - fv) + (g(v + 1, u) * (1 - fu) + g(v + 1, u + 1) * fu) * fv; };
  for (const i of sel) { const [a, y, r, x, z] = polar(P, i), d = look(need, a, y); if (d < 1e-4) continue; const depth = r - lo[Math.floor(y)][Math.floor(a) % NA], s = 1 + d * (1 - 0.55 * smooth(depth, 0.01, 0.07)) * (1 - smooth(r, 0.15, 0.2)) / r; P.setXYZ(i, x * s, P.getY(i), z * s + axis(P.getY(i))); }
  P.needsUpdate = true;
}
/** Sleeves are set into the body of a coat: near the join both take on a shared normal, so light runs across it. */
export function setSleeves(g) {
  plain(g);
  const P = g.attributes.position, N = g.attributes.normal, { of, box } = pieces(g), big = [...box].filter(([, b]) => b.n > 220 && b.y1 > 1.35 && b.y0 < 1.45 && b.y1 < 1.6), arm = new Set(big.filter(([, b]) => b.x0 > 0.1 && b.x1 > 0.4 || b.x1 < -0.1 && b.x0 < -0.4).map(e => e[0])), rest = new Set(big.filter(([k, b]) => !arm.has(k) && b.x0 < -0.15 && b.x1 > 0.15).map(e => e[0])), A = [], R = [], O = Float32Array.from({ length: P.count * 3 }, (_, i) => N.getComponent(i / 3 | 0, i % 3)), RAD = 0.055;
  for (let i = 0; i < P.count; i++) { const x = Math.abs(P.getX(i)), y = P.getY(i); if (y < 1.12 || x < 0.08 || x > 0.34) continue; if (arm.has(of[i])) A.push(i); else if (rest.has(of[i])) R.push(i); }
  const cell = 0.055, hash = L => { const m = new Map(); for (const i of L) { const k = [P.getX(i), P.getY(i), P.getZ(i)].map(v => Math.floor(v / cell)).join(); (m.get(k) || m.set(k, []).get(k)).push(i); } return m; };
  const mix = (L, H) => { for (const i of L) { const x = P.getX(i), y = P.getY(i), z = P.getZ(i), c = [x, y, z].map(v => Math.floor(v / cell)); let sx = 0, sy = 0, sz = 0, sw = 0, near = 9; for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) for (let e = -1; e <= 1; e++) for (const j of H.get([c[0] + a, c[1] + b, c[2] + e].join()) || []) { const d = Math.hypot(P.getX(j) - x, P.getY(j) - y, P.getZ(j) - z), t = O[i * 3] * O[j * 3] + O[i * 3 + 1] * O[j * 3 + 1] + O[i * 3 + 2] * O[j * 3 + 2]; if (d > RAD || t < 0.1) continue; near = Math.min(near, d); const w = (1 - d / RAD) ** 2 * t; sx += O[j * 3] * w; sy += O[j * 3 + 1] * w; sz += O[j * 3 + 2] * w; sw += w; }
    if (!sw) continue; const l = Math.hypot(sx, sy, sz) || 1, k = 0.5 * (1 - smooth(near, 0.008, RAD)), nx = O[i * 3] * (1 - k) + sx / l * k, ny = O[i * 3 + 1] * (1 - k) + sy / l * k, nz = O[i * 3 + 2] * (1 - k) + sz / l * k, m = Math.hypot(nx, ny, nz) || 1; N.setXYZ(i, nx / m, ny / m, nz / m); } };
  const ha = hash(A), hr = hash(R); mix(A, hr); mix(R, ha); N.needsUpdate = true;
}
/** The straps round a coat's wrists were loose ribbons: they bent apart from the sleeve and showed dark slits, so they come off (the sleeve is whole beneath). */
export function dropStraps(g) {
  const I = g.index, { of, box } = pieces(g), off = new Set([...box].filter(([, b]) => b.n < 700 && Math.max(Math.abs(b.x0), Math.abs(b.x1)) < 0.6 && Math.min(Math.abs(b.x0), Math.abs(b.x1)) > 0.36 && b.x0 * b.x1 > 0 && b.y1 - b.y0 > 0.07 && b.z1 - b.z0 > 0.07).map(e => e[0])), keep = [];
  for (let t = 0; t < I.count; t += 3) if (!off.has(of[I.getX(t)])) keep.push(I.getX(t), I.getX(t + 1), I.getX(t + 2));
  g.setIndex(keep); return off.size;
}
/** A felt crown pressed down the middle, in place of a cone of long triangles that met at a point. */
export function pressCrown(g) {
  plain(g);
  const P = g.attributes.position, I = g.index, { of, box, weld } = pieces(g); let id = null, B = null; for (const [k, b] of box) if (b.n > 400 && b.y0 > 1.6 && (!B || b.y1 > B.y1)) { id = k; B = b; } if (!B) return;
  let band = null; for (const [k, b] of box) if (k !== id && b.y0 > 1.6 && b.x1 - b.x0 > 0.15) band = b; const cz = band ? (band.z0 + band.z1) / 2 : (B.z0 + B.z1) / 2, dist = new Map(), adj = new Map(), T = [];
  for (let t = 0; t < I.count; t += 3) { const v = [0, 1, 2].map(k => I.getX(t + k)); if (of[v[0]] !== id) continue; T.push([t, v]); const w = v.map(i => weld[i]); for (let k = 0; k < 3; k++) { (adj.get(w[k]) || adj.set(w[k], new Set()).get(w[k])).add(w[(k + 1) % 3]).add(w[(k + 2) % 3]); } }
  let q = []; for (const i of adj.keys()) if (Math.hypot(P.getX(i), P.getZ(i) - cz) < 0.012 && P.getY(i) > B.y1 - 0.06) { dist.set(i, 0); q.push(i); } if (!q.length) return;
  for (let d = 1; d <= 4; d++) { const nx = []; for (const i of q) for (const j of adj.get(i)) if (!dist.has(j)) { dist.set(j, d); nx.push(j); } q = nx; }
  const drop = new Set(); for (const [t, v] of T) if (v.every(i => dist.has(weld[i]))) drop.add(t); const rim = q.map(i => [Math.atan2(P.getX(i), P.getZ(i) - cz), i]).sort((a, b) => a[0] - b[0]).map(e => e[1]), n = rim.length, base = P.count, M = 12; if (n < 12) return;
  const yb = rim.reduce((s, i) => s + P.getY(i), 0) / n; let sz = 0, sy = 0, zz = 0; for (const i of rim) { const z = P.getZ(i) - cz; sz += z; zz += z * z; sy += z * (P.getY(i) - yb); } const slope = sy / zz, add = {}; for (const k in g.attributes) add[k] = [];
  const u = g.attributes.uv, uc = u.getX(rim[n >> 1]), vc = u.getY(rim[n >> 1]), us = rim.map(i => u.getX(i)), span = (Math.max(...us) - Math.min(...us)) / 0.5, U0 = Math.min(...us) + (Math.max(...us) - Math.min(...us)) / 2, pos = [];
  for (let j = 0; j <= M; j++) for (let i = 0; i < n; i++) { const t = j / M, s = rim[i], bx = P.getX(s), bz = P.getZ(s) - cz, x = bx * (1 - t), z = bz * (1 - t), rise = 0.010 * (1 - (1 - t) ** 2.2), along = smooth(z, -0.075, -0.035) * (1 - smooth(z, 0.045, 0.085)), dent = 0.024 * Math.exp(-((x / (0.026 + 0.10 * Math.max(0, z))) ** 2)) * along * smooth(t, 0, 0.35);
    const y = (P.getY(s) - slope * bz) * (1 - smooth(t, 0, 0.5)) + yb * smooth(t, 0, 0.5) + slope * z + rise - dent; pos.push(x, y, z + cz); for (const k in g.attributes) { const a = g.attributes[k]; if (k === 'position') add[k].push(x, y, z + cz); else if (k === 'uv') add[k].push(U0 + x * span, vc + z * span * 0.12); else if (k === 'normal') add[k].push(0, 1, 0); else for (let c = 0; c < a.itemSize; c++) add[k].push(a.array[s * a.itemSize + c]); } }
  const idx = []; for (let t = 0; t < I.count; t += 3) if (!drop.has(t)) idx.push(I.getX(t), I.getX(t + 1), I.getX(t + 2)); const tri = []; for (let j = 0; j < M; j++) for (let i = 0; i < n; i++) { const a = j * n + i, b = j * n + (i + 1) % n, c = a + n, d = b + n; tri.push(a, b, d); if (j < M - 1) tri.push(a, d, c); }
  const tmp = new THREE.BufferGeometry(); tmp.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); tmp.setIndex(tri); tmp.computeVertexNormals(); const N = tmp.attributes.normal; if (N.getY(n * 3) < 0) { for (let i = 0; i < tri.length; i += 3) [tri[i + 1], tri[i + 2]] = [tri[i + 2], tri[i + 1]]; for (let i = 0; i < N.count; i++) N.setXYZ(i, -N.getX(i), -N.getY(i), -N.getZ(i)); }
  let mx = 0, my = 0, mz = 0; for (let i = 0; i < n; i++) { mx += N.getX(M * n + i); my += N.getY(M * n + i); mz += N.getZ(M * n + i); } const ml = Math.hypot(mx, my, mz) || 1; for (let i = 0; i < n; i++) N.setXYZ(M * n + i, mx / ml, my / ml, mz / ml);
  const O = g.attributes.normal; for (let i = 0; i < n; i++) { const s = rim[i], a = [N.getX(i) + O.getX(s), N.getY(i) + O.getY(s), N.getZ(i) + O.getZ(s)], l = Math.hypot(...a) || 1; N.setXYZ(i, a[0] / l, a[1] / l, a[2] / l); for (let k = 0; k < P.count; k++) if (weld[k] === s && of[k] === id) O.setXYZ(k, a[0] / l, a[1] / l, a[2] / l); } add.normal = Array.from(N.array);
  for (const k in g.attributes) { const a = g.attributes[k], m = new (a.array.constructor)((base + (M + 1) * n) * a.itemSize); m.set(a.array); m.set(k === 'normal' || k === 'position' || k === 'uv' ? add[k].map(v => a.normalized && !(a.array instanceof Float32Array) ? THREE.MathUtils.normalize(v, a.array) : v) : add[k], base * a.itemSize); g.setAttribute(k, new THREE.BufferAttribute(m, a.itemSize, a.normalized)); }
  g.setIndex([...idx, ...tri.map(i => i + base)]);
}

/** Overlapping panels of one garment were modelled with their own shading, which shows as patches on the shoulders. Blend what lies together and faces the same way. */
export function evenShade(g, R = 0.034) {
  const P = g.attributes.position, N = g.attributes.normal, H = new Map(), key = (x, y, z) => (x + 64) * 16384 + (y + 64) * 128 + z + 64, c = v => Math.floor(v / R), o = new Float32Array(P.count * 3);
  for (let i = 0; i < P.count; i++) { const k = key(c(P.getX(i)), c(P.getY(i)), c(P.getZ(i))); let l = H.get(k); if (!l) H.set(k, l = []); l.push(i); }
  for (let i = 0; i < P.count; i++) {
    const x = P.getX(i), y = P.getY(i), z = P.getZ(i), a = N.getX(i), b = N.getY(i), d = N.getZ(i), X = c(x), Y = c(y), Z = c(z); let p = a * 0.2, q = b * 0.2, r = d * 0.2; const low = Math.min(1, Math.max(0, (y - 1.05) / 0.12)); // the skirts below are cloth and shade themselves
    if (low > 0) for (let u = -1; u < 2; u++) for (let v = -1; v < 2; v++) for (let w = -1; w < 2; w++) { const l = H.get(key(X + u, Y + v, Z + w)); if (!l) continue; for (const j of l) { const e = N.getX(j), f = N.getY(j), h = N.getZ(j), t = a * e + b * f + d * h; if (t < 0.35) continue; const D = (P.getX(j) - x) ** 2 + (P.getY(j) - y) ** 2 + (P.getZ(j) - z) ** 2, m = Math.max(0, 1 - D / (R * R)) * (t - 0.35) * low; p += e * m; q += f * m; r += h * m; } }
    const l = Math.hypot(p, q, r) || 1; o[i * 3] = p / l; o[i * 3 + 1] = q / l; o[i * 3 + 2] = r / l;
  }
  N.array.length === o.length && N.array instanceof Float32Array ? N.array.set(o) : g.setAttribute('normal', new THREE.BufferAttribute(o, 3)); g.attributes.normal.needsUpdate = true;
}
