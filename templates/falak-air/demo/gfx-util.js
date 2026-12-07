// Falak Airways: small geometry and texture helpers shared by the 3D film.
import * as THREE from '/templates/lib/three.module.min.js';
export { THREE };

export const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
export const lerp = (a, b, t) => a + (b - a) * t;
export const sstep = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
export const easeIO = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
export const easeOut = (t) => 1 - Math.pow(1 - t, 3);

// Seeded random so the cabin and clouds are the same on every visit.
export function rng(seed) {
  let s = seed >>> 0;
  return () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

// Merge geometries (each optionally transformed and tinted) into one non-indexed geometry.
export function merge(parts) {
  let n = 0;
  const gs = parts.map((p) => {
    const g = p.g.index ? p.g.toNonIndexed() : p.g.clone();
    if (p.m) g.applyMatrix4(p.m);
    n += g.attributes.position.count;
    return g;
  });
  const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), uv = new Float32Array(n * 2);
  const useC = parts.some((p) => p.c);
  const col = useC ? new Float32Array(n * 3) : null;
  let o = 0;
  gs.forEach((g, i) => {
    const c = g.attributes.position.count;
    pos.set(g.attributes.position.array, o * 3);
    nor.set(g.attributes.normal.array, o * 3);
    if (g.attributes.uv) uv.set(g.attributes.uv.array, o * 2);
    if (col) {
      const cc = parts[i].c || [1, 1, 1];
      const gc = g.attributes.color;
      for (let k = 0; k < c; k++) {
        col[(o + k) * 3] = cc[0] * (gc ? gc.getX(k) : 1);
        col[(o + k) * 3 + 1] = cc[1] * (gc ? gc.getY(k) : 1);
        col[(o + k) * 3 + 2] = cc[2] * (gc ? gc.getZ(k) : 1);
      }
    }
    o += c;
    g.dispose();
  });
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  out.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
  out.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  if (col) out.setAttribute('color', new THREE.BufferAttribute(col, 3));
  return out;
}

export const mat4 = (x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = sx, sz = sx) =>
  new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz, 'YXZ')), new THREE.Vector3(sx, sy, sz));

// Mirror a geometry across x = 0 and keep it facing outwards.
export function mirrorX(g) {
  const m = g.index ? g.toNonIndexed() : g.clone();
  m.scale(-1, 1, 1);
  const flip = (a, s) => { for (let i = 0; i < a.length; i += 3 * s) for (let k = 0; k < s; k++) { const t = a[i + s + k]; a[i + s + k] = a[i + 2 * s + k]; a[i + 2 * s + k] = t; } };
  flip(m.attributes.position.array, 3);
  flip(m.attributes.normal.array, 3);
  if (m.attributes.uv) flip(m.attributes.uv.array, 2);
  if (m.attributes.color) flip(m.attributes.color.array, 3);
  return m;
}

// A box with properly rounded edges and corners (soft cushions, panels, consoles).
export function rbox(w, h, d, r, s = 2) {
  const seg = s * 2 + 1;
  r = Math.min(r, w / 2, h / 2, d / 2);
  const g = new THREE.BoxGeometry(1, 1, 1, seg, seg, seg).toNonIndexed();
  const P = g.attributes.position, N = g.attributes.normal;
  const bx = w / 2 - r, by = h / 2 - r, bz = d / 2 - r, hs = 0.5 / seg;
  const v = new THREE.Vector3(), n = new THREE.Vector3();
  for (let i = 0; i < P.count; i++) {
    v.fromBufferAttribute(P, i);
    n.copy(v);
    n.x -= Math.sign(n.x) * hs; n.y -= Math.sign(n.y) * hs; n.z -= Math.sign(n.z) * hs;
    n.normalize();
    P.setXYZ(i, bx * Math.sign(v.x) + n.x * r, by * Math.sign(v.y) + n.y * r, bz * Math.sign(v.z) + n.z * r);
    N.setXYZ(i, n.x, n.y, n.z);
  }
  return g;
}

// Skin a surface over a list of rings (each ring an array of [x, y, z]).
export function loft(rings, { closed = true, flip = false } = {}) {
  const m = rings.length, n = rings[0].length, cols = closed ? n + 1 : n;
  const pos = new Float32Array(m * cols * 3), uv = new Float32Array(m * cols * 2), idx = [];
  for (let i = 0; i < m; i++) for (let j = 0; j < cols; j++) {
    const p = rings[i][j % n], k = i * cols + j;
    pos[k * 3] = p[0]; pos[k * 3 + 1] = p[1]; pos[k * 3 + 2] = p[2];
    uv[k * 2] = i / (m - 1); uv[k * 2 + 1] = j / (cols - 1);
  }
  for (let i = 0; i < m - 1; i++) for (let j = 0; j < cols - 1; j++) {
    const a = i * cols + j, b = a + 1, c = a + cols, d = c + 1;
    if (flip) idx.push(a, c, b, b, c, d); else idx.push(a, b, c, b, d, c);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  if (closed) {
    const N = g.attributes.normal;
    for (let i = 0; i < m; i++) {
      const a = i * cols, b = a + cols - 1;
      const x = N.getX(a) + N.getX(b), y = N.getY(a) + N.getY(b), z = N.getZ(a) + N.getZ(b), l = Math.hypot(x, y, z) || 1;
      N.setXYZ(a, x / l, y / l, z / l); N.setXYZ(b, x / l, y / l, z / l);
    }
  }
  return g;
}

// Extrude a 2D profile ([x, y] points) along z.
export function sweepZ(profile, z0, z1, opt = {}) {
  const ring = (z) => profile.map((p) => [p[0], p[1], z]);
  const g = loft([ring(z0), ring(z1)], { closed: false, ...opt });
  const uvA = g.attributes.uv, n = profile.length;
  let len = 0; const acc = [0];
  for (let i = 1; i < n; i++) { len += Math.hypot(profile[i][0] - profile[i - 1][0], profile[i][1] - profile[i - 1][1]); acc.push(len); }
  for (let i = 0; i < 2; i++) for (let j = 0; j < n; j++) uvA.setXY(i * n + j, i ? z1 : z0, acc[j] / len);
  return g;
}

// Smooth a polyline of [x, y] points with a Catmull-Rom spline.
export function smooth2(pts, n = 24, tension = 0.5) {
  const c = new THREE.SplineCurve(pts.map((p) => new THREE.Vector2(p[0], p[1])));
  c.tension = tension;
  return c.getPoints(n).map((p) => [p.x, p.y]);
}

// Points around a rounded rectangle, counter-clockwise from the right-hand edge.
export function rrectPts(hw, hh, r, n = 12) {
  r = Math.min(r, hw, hh);
  const out = [], cs = [[hw - r, hh - r, 0], [-(hw - r), hh - r, 1], [-(hw - r), -(hh - r), 2], [hw - r, -(hh - r), 3]];
  for (const [cx, cy, q] of cs) for (let i = 0; i <= n; i++) {
    const a = (q + i / n) * Math.PI / 2;
    out.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]);
  }
  return out;
}

export function canvasTex(w, h, draw, { srgb = true, repeat = false, aniso = 8, mip = true } = {}) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = aniso;
  if (!mip) { t.generateMipmaps = false; t.minFilter = THREE.LinearFilter; }
  return t;
}

// The invented Falak wordmark, drawn as strokes so it never depends on a font.
// Each letter: width and a list of polylines in a 0..1 box (y down).
export const WORDMARK = [
  [0.62, [[[0.62, 0], [0, 0], [0, 1]], [[0, 0.5], [0.5, 0.5]]]],
  [0.92, [[[0, 1], [0.46, 0], [0.92, 1]]]],
  [0.6, [[[0, 0], [0, 1], [0.6, 1]]]],
  [0.92, [[[0, 1], [0.46, 0], [0.92, 1]]]],
  [0.68, [[[0, 0], [0, 1]], [[0.68, 0], [0, 0.56]], [[0.2, 0.4], [0.68, 1]]]]
];
export function drawWordmark(ctx, x, y, h, gap = 0.5) {
  let cx = x;
  ctx.beginPath();
  for (const [w, lines] of WORDMARK) {
    for (const l of lines) l.forEach((p, i) => (i ? ctx.lineTo(cx + p[0] * h, y + p[1] * h) : ctx.moveTo(cx + p[0] * h, y + p[1] * h)));
    cx += (w + gap) * h;
  }
  ctx.stroke();
  return cx - gap * h - x;
}
export const wordmarkWidth = (h, gap = 0.5) => WORDMARK.reduce((s, l) => s + l[0] * h, 0) + gap * h * (WORDMARK.length - 1);

// The invented Falak emblem: an orbit, a smaller crescent path and a four-point star riding the orbit.
export function drawEmblem(ctx, cx, cy, r, color, lw = r * 0.06) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = lw; ctx.lineCap = 'round';
  ctx.save(); ctx.rotate(-0.42);
  ctx.beginPath(); ctx.ellipse(0, 0, r, r * 0.46, 0, 0.26, Math.PI * 2 - 0.02); ctx.stroke();
  ctx.restore();
  ctx.beginPath(); ctx.arc(0, 0, r * 0.4, Math.PI * 0.62, Math.PI * 1.9); ctx.stroke();
  const sx = Math.cos(-0.42) * r, sy = Math.sin(-0.42) * r, s = r * 0.26;
  ctx.beginPath();
  for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 - Math.PI / 2, q = i % 2 ? s * 0.22 : s; ctx.lineTo(sx + Math.cos(a) * q, sy + Math.sin(a) * q); }
  ctx.closePath(); ctx.fill();
  ctx.restore();
}

// Soft round glow used for lamps, strobes and sun flares.
export function glowTex(size = 128, stops = [[0, 'rgba(255,255,255,1)'], [0.25, 'rgba(255,255,255,.55)'], [0.6, 'rgba(255,255,255,.12)'], [1, 'rgba(255,255,255,0)']]) {
  return canvasTex(size, size, (c, w) => {
    const g = c.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2);
    stops.forEach(([o, col]) => g.addColorStop(o, col));
    c.fillStyle = g; c.fillRect(0, 0, w, w);
  }, { srgb: true, mip: true });
}

// Piecewise cubic through keyed values with limited tangents: smooth, and it never overshoots.
export function track(keys, dim) {
  const n = keys.length, ps = keys.map((k) => k[0]), vs = keys.map((k) => k[1]);
  const m = vs.map(() => new Array(dim).fill(0));
  for (let d = 0; d < dim; d++) {
    for (let i = 1; i < n - 1; i++) {
      const h0 = ps[i] - ps[i - 1], h1 = ps[i + 1] - ps[i];
      const d0 = (vs[i][d] - vs[i - 1][d]) / h0, d1 = (vs[i + 1][d] - vs[i][d]) / h1;
      if (d0 * d1 <= 0) { m[i][d] = 0; continue; }
      let t = (d0 * h1 + d1 * h0) / (h0 + h1);
      const lim = 3 * Math.min(Math.abs(d0), Math.abs(d1));
      if (Math.abs(t) > lim) t = Math.sign(t) * lim;
      m[i][d] = t;
    }
  }
  return (p, out) => {
    if (p <= ps[0]) { for (let d = 0; d < dim; d++) out[d] = vs[0][d]; return out; }
    if (p >= ps[n - 1]) { for (let d = 0; d < dim; d++) out[d] = vs[n - 1][d]; return out; }
    let i = 0; while (p > ps[i + 1]) i++;
    const h = ps[i + 1] - ps[i], t = (p - ps[i]) / h, t2 = t * t, t3 = t2 * t;
    const a = 2 * t3 - 3 * t2 + 1, b = (t3 - 2 * t2 + t) * h, c = -2 * t3 + 3 * t2, e = (t3 - t2) * h;
    for (let d = 0; d < dim; d++) out[d] = a * vs[i][d] + b * m[i][d] + c * vs[i + 1][d] + e * m[i + 1][d];
    return out;
  };
}
