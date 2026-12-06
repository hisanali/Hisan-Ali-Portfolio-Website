/* Circuit Lab — isometric SVG drawing kit.
   Every device on the page is built here from extruded shapes: no photos, no image files.
   Units are roughly centimetres. Viewer looks down the (1,1,1) axis. */
(() => {
  'use strict';
  const C = Math.cos(Math.PI / 6);
  const INK = '#0e0e10';
  const r1 = n => Math.round(n * 10) / 10;

  const hex = h => { h = h.slice(1); if (h.length === 3) h = [...h].map(c => c + c).join(''); const n = parseInt(h, 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; };
  const toHex = a => '#' + a.map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('');
  const shade = (h, f) => { if (h[0] !== '#') return h; const c = hex(h); return toHex(f <= 1 ? c.map(v => v * f) : c.map(v => v + (255 - v) * (f - 1))); };
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const nrm = v => { const l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; };
  const newell = P => { const n = [0, 0, 0]; for (let i = 0; i < P.length; i++) { const a = P[i], b = P[(i + 1) % P.length]; n[0] += (a[1] - b[1]) * (a[2] + b[2]); n[1] += (a[2] - b[2]) * (a[0] + b[0]); n[2] += (a[0] - b[0]) * (a[1] + b[1]); } return nrm(n); };
  const vis = n => n[0] + n[1] + n[2] > 1e-4;
  const lit = n => 0.68 * n[0] * n[0] + 0.85 * n[1] * n[1] + 1 * n[2] * n[2];
  const depth = P => P.reduce((s, p) => s + p[0] + p[1] + p[2], 0) / P.length;

  class Scene {
    constructor() { this.o = []; this.T = [[0, 0, 0, 1]]; this.b = [Infinity, Infinity, -Infinity, -Infinity]; this.tags = []; }
    push(x, y, z, s = 1) { const [a, b, c, t] = this.T[this.T.length - 1]; this.T.push([a + x * t, b + y * t, c + z * t, t * s]); return this; }
    pop() { this.T.pop(); return this; }
    get s() { return this.T[this.T.length - 1][3]; }
    tf(p) { const [a, b, c, t] = this.T[this.T.length - 1]; return [a + p[0] * t, b + p[1] * t, c + p[2] * t]; }
    pr(p, track = true) {
      const x = (p[0] - p[1]) * C, y = (p[0] + p[1]) * 0.5 - p[2];
      if (track) { const b = this.b; if (x < b[0]) b[0] = x; if (y < b[1]) b[1] = y; if (x > b[2]) b[2] = x; if (y > b[3]) b[3] = y; }
      return [x, y];
    }
    d(P, track) { return 'M' + P.map(p => { const q = this.pr(p, track); return r1(q[0]) + ' ' + r1(q[1]); }).join('L') + 'Z'; }
    face(P, fill, cls) { this.o.push(`<path d="${this.d(P)}" fill="${fill}"${cls ? ` class="${cls}"` : ''}/>`); }
    /* flat polygon in local coordinates (decals, screens, shadows) */
    poly(pts, fill, cls = 'dc') { this.face(pts.map(p => this.tf(p)), fill, cls); return this; }
    /* extrude a planar polygon along a vector; back faces culled, simple painter order */
    ext(base, v, col, o = {}) {
      const s = this.s, B = base.map(p => this.tf(p)), V = [v[0] * s, v[1] * s, v[2] * s];
      const Tp = B.map(p => [p[0] + V[0], p[1] + V[1], p[2] + V[2]]);
      const nb = newell(B), dt = nb[0] * V[0] + nb[1] * V[1] + nb[2] * V[2];
      const nTop = dt >= 0 ? nb : nb.map(x => -x), nBase = nTop.map(x => -x);
      const sides = [];
      for (let i = 0; i < B.length; i++) {
        const a = B[i], b = B[(i + 1) % B.length], n = nrm(cross(sub(b, a), nb));
        if (vis(n)) sides.push({ P: [a, b, Tp[(i + 1) % B.length], Tp[i]], n });
      }
      sides.sort((p, q) => depth(p.P) - depth(q.P));
      const cls = o.cls || '';
      const top = o.top || col;
      const smooth = o.smooth != null ? o.smooth : B.length > 9;
      if (vis(nBase)) this.face(B, shade(col, lit(nBase)), cls);
      if (smooth && sides.length) {
        const fills = sides.map(f => o.flat ? col : shade(o.side || col, lit(f.n)));
        this.o.push('<g class="sm">' + sides.map(f => `<path d="${this.d(f.P)}" fill="${INK}" stroke-width="3"/>`).join('') + '</g>');
        this.o.push('<g class="sm2">' + sides.map((f, i) => `<path d="${this.d(f.P)}" fill="${fills[i]}" stroke="${fills[i]}" stroke-width="1"/>`).join('') + '</g>');
      } else for (const f of sides) this.face(f.P, o.flat ? col : shade(o.side || col, lit(f.n)), cls);
      if (vis(nTop)) this.face(Tp, o.flat ? top : shade(top, lit(nTop)), cls);
      return this;
    }
    box(x, y, z, w, d, h, col, o) { return this.ext([[x, y, z], [x + w, y, z], [x + w, y + d, z], [x, y + d, z]], [0, 0, h], col, o); }
    /* polyline (cables, booms) — drawn twice for an inked outline */
    line(pts, col, w = 4, o = {}) {
      const P = pts.map(p => this.tf(p));
      const d = 'M' + P.map(p => { const q = this.pr(p); return r1(q[0]) + ' ' + r1(q[1]); }).join('L');
      this.o.push(`<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w + 3}" stroke-linecap="round" stroke-linejoin="round" class="ln"/>`);
      this.o.push(`<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" class="ln"/>`);
      if (o.dash) this.o.push(`<path d="${d}" fill="none" stroke="${o.dash}" stroke-width="${Math.max(1, w / 3)}" stroke-dasharray="2 5" stroke-linecap="round" class="ln"/>`);
      return this;
    }
    /* hatched hard shadow on the floor, offset to the front-right */
    shadow(x, y, w, d, off = 1.6, z = 0) { return this.poly([[x + off, y + off, z], [x + w + off, y + off, z], [x + w + off, y + d + off, z], [x + off, y + d + off, z]], 'url(#cl-hatch)', 'sh'); }
    shadowPts(pts, off = 1.6, z = 0) { return this.poly(pts.map(p => [p[0] + off, p[1] + off, z]), 'url(#cl-hatch)', 'sh'); }
    tag(p, n) { const q = this.pr(this.tf(p)); this.tags.push([q[0], q[1], n]); return this; }
    svg(label, o = {}) {
      const b = this.b, pad = o.pad == null ? 4 : o.pad;
      const w = b[2] - b[0] + pad * 2, h = b[3] - b[1] + pad * 2, x0 = b[0] - pad, y0 = b[1] - pad;
      let tags = '';
      if (this.tags.length) {
        const r = Math.max(w, h) * (o.tagR || 0.026);
        tags = this.tags.map(([x, y, n]) => `<g class="tg"><circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(r)}" fill="#ff5b14" stroke="${INK}"/><text x="${r1(x)}" y="${r1(y + r * 0.36)}" font-size="${r1(r * 1.05)}" text-anchor="middle">${n}</text></g>`).join('');
      }
      const a = label ? `role="img" aria-label="${label.replace(/"/g, '&quot;')}"` : 'aria-hidden="true" focusable="false"';
      const hs = r1(Math.max(w, h) / (o.hatch || 95));
      const defs = `<defs><pattern id="__PID__" width="${hs}" height="${hs}" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="${r1(hs * 0.3) || 0.1}" height="${hs}" fill="${INK}"/></pattern></defs>`;
      return `<svg class="iso${o.cls ? ' ' + o.cls : ''}" viewBox="${r1(x0)} ${r1(y0)} ${r1(w)} ${r1(h)}" ${a} preserveAspectRatio="xMidYMid meet">${defs}<g stroke="${INK}" stroke-width="${o.sw || 1.5}" stroke-linejoin="round">${this.o.join('').replace(/url\(#cl-hatch\)/g, 'url(#__PID__)')}</g>${tags}</svg>`;
    }
  }

  /* ---------- shapes ---------- */
  const ring = (cx, cy, r, n = 24, ry = r, a0 = 0, a1 = Math.PI * 2) => { const out = []; const full = Math.abs(a1 - a0 - Math.PI * 2) < 1e-6; const k = full ? n : n + 1; for (let i = 0; i < k; i++) { const a = a0 + (a1 - a0) * i / n; out.push([cx + Math.cos(a) * r, cy + Math.sin(a) * ry]); } return out; };
  const xy = (pts, z) => pts.map(p => [p[0], p[1], z]);
  const yz = (pts, x) => pts.map(p => [x, p[0], p[1]]);
  const xz = (pts, y) => pts.map(p => [p[0], y, p[1]]);
  const cyl = (S, cx, cy, z, r, h, col, n = 18, o) => S.ext(xy(ring(cx, cy, r, n), z), [0, 0, h], col, o);
  const rrect = (x, y, w, d, r, n = 4) => { const p = []; const c = [[x + w - r, y + r, -Math.PI / 2], [x + w - r, y + d - r, 0], [x + r, y + d - r, Math.PI / 2], [x + r, y + r, Math.PI]]; for (const [cx, cy, a] of c) for (let i = 0; i <= n; i++) { const t = a + (Math.PI / 2) * i / n; p.push([cx + Math.cos(t) * r, cy + Math.sin(t) * r]); } return p; };
  const spline = (pts, seg = 4) => { const out = [], n = pts.length; for (let i = 0; i < n; i++) { const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n]; for (let k = 0; k < seg; k++) { const t = k / seg, t2 = t * t, t3 = t2 * t; out.push([0, 1].map(j => 0.5 * ((2 * p1[j]) + (-p0[j] + p2[j]) * t + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * t2 + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * t3))); } } return out; };

  /* ---------- devices ---------- */
  const ROWS = {
    f: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
    r1: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 1],
    r2: [1.5, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.5, 1],
    r3: [1.75, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2.25, 1],
    r4: [2.25, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.75, 1, 1],
    r5: [1.25, 1.25, 1.25, 6.25, 1, 1, 1, 1, 1, 1]
  };
  function keyboard(S, o = {}) {
    const u = 1.9, pad = 0.9, g = 0.13;
    const body = o.body || '#26272d', key = o.key || '#efede6', acc = o.acc || '#ff5b14', acc2 = o.acc2 || acc, mod = o.mod || key;
    const lay = o.layout || '75';
    const rows = lay === '65' ? ['r1', 'r2', 'r3', 'r4', 'r5'] : ['f', 'r1', 'r2', 'r3', 'r4', 'r5'];
    const np = lay === 'full';
    const W = (16 + (np ? 4.5 : 0)) * u + pad * 2, D = rows.length * u + pad * 2 + (lay === '65' ? 0 : 0.35), H = o.lp ? 0.9 : 1.7;
    S.shadow(0, 0, W, D, 1.4);
    S.ext(xy(rrect(0, 0, W, D, 0.7, 3), 0), [0, 0, H], body);
    const kh = o.lp ? 0.45 : 0.95, z = H;
    rows.forEach((rk, ri) => {
      let x = pad; const y = pad + ri * u + (ri > 0 && lay !== '65' ? 0.35 : 0);
      ROWS[rk].forEach((w, ci) => {
        let col = key;
        const last = ci === ROWS[rk].length - 1;
        if (rk === 'f' && ci === 0) col = acc;
        else if ((rk === 'r3' && ci === 12)) col = acc2;
        else if (rk === 'r5' && ci === 3) col = o.space || key;
        else if (w > 1.1 || last) col = mod;
        if (rk === 'f' && last && o.knob !== false) { S.ext(xy(ring(x + u / 2, y + u / 2, u * 0.38, 14), z), [0, 0, 1.3], o.knobCol || '#c9ccd1'); }
        else S.box(x + g, y + g, z, w * u - g * 2, u - g * 2, kh, col, { cls: 'k' });
        x += w * u;
      });
      if (np && ri > 0) {
        const xs = pad + 16.5 * u; const wn = ri === rows.length - 1 ? [2, 1, 1] : [1, 1, 1, 1];
        let xx = xs; wn.forEach((w, i) => { S.box(xx + g, y + g, z, w * u - g * 2, u - g * 2, kh, (ri === 4 && i === 3) ? acc2 : mod, { cls: 'k' }); xx += w * u; });
      }
    });
    if (o.cable) S.line([[W * 0.3, 0.1, 0.8], [W * 0.3, -3, 0.4], [W * 0.18, -6, 0.3], [W * 0.05, -7, 0.3]], o.cable, 2.4);
    return { W, D };
  }

  function mouse(S, o = {}) {
    const c = o.c || '#1b1c22', acc = o.acc || '#ff5b14', a = 3.1 * (o.k || 1), b = 5.8 * (o.k || 1);
    const out = (sc, dy) => { const p = []; for (let i = 0; i < 26; i++) { const t = i / 26 * Math.PI * 2, s = Math.sin(t); p.push([a * Math.cos(t) * (0.84 + 0.16 * s) * sc, (b * s) * sc + dy]); } return p; };
    S.shadowPts(xy(out(1, 0), 0), 1.2);
    if (o.cable) S.line([[0, -b + 0.2, 0.6], [0.2, -b - 2.5, 0.3], [-1.2, -b - 5, 0.3], [-0.6, -b - 8, 0.3]], o.cable, 2);
    S.ext(xy(out(1, 0), 0), [0, 0, 1.0], c);
    S.ext(xy(out(0.95, 0.25), 1.0), [0, 0, 1.2], o.c2 || c);
    S.poly([[-0.05, -b * 0.92 + 0.3, 2.21], [0.05, -b * 0.92 + 0.3, 2.21], [0.05, -b * 0.2, 2.21], [-0.05, -b * 0.2, 2.21]], '#0e0e10', 'dc');
    S.box(-0.32, -b * 0.66, 2.2, 0.64, 1.5, 0.5, acc, { cls: 'k' });
    S.ext(xy(out(0.8, 0.95), 2.2), [0, 0, 1.0], o.c3 || o.c2 || c);
    S.ext(xy(out(0.56, 1.7), 3.2), [0, 0, 0.65], o.c3 || o.c2 || c);
    if (o.led) S.poly(xy(ring(0, b * 0.36, 0.5, 10), 3.86), o.led, 'dc');
    return { W: a * 2, D: b * 2 };
  }

  function screen(S, x0, x1, z0, z1, y, o = {}) {
    const P = (u, v) => [x0 + (x1 - x0) * u, y, z0 + (z1 - z0) * v];
    S.poly([P(0, 0), P(1, 0), P(1, 1), P(0, 1)], o.bg || '#141634', 'scr');
    const m = o.mode || 'sun';
    if (m === 'sun') {
      const sun = []; for (let i = 0; i <= 12; i++) { const t = Math.PI * i / 12; sun.push([0.62 + Math.cos(t) * 0.17, 0.42 + Math.sin(t) * 0.3]); }
      S.poly(sun.map(q => P(q[0], q[1])), o.a || '#ff5b14', 'dc');
      for (let i = 0; i < 3; i++) S.poly([P(0.42, 0.47 + i * 0.07), P(0.82, 0.47 + i * 0.07), P(0.82, 0.5 + i * 0.07), P(0.42, 0.5 + i * 0.07)], o.bg || '#141634', 'dcn');
      S.poly([[0, 0], [0.16, 0.34], [0.3, 0.2], [0.48, 0.5], [0.68, 0.22], [0.82, 0.36], [1, 0.12], [1, 0], [0, 0]].map(q => P(q[0], q[1] * 0.9)), o.b || '#2433ff', 'dc');
      for (let i = 1; i < 4; i++) S.poly([P(0, 0.035 * i * i * 0.6), P(1, 0.035 * i * i * 0.6), P(1, 0.035 * i * i * 0.6 + 0.012), P(0, 0.035 * i * i * 0.6 + 0.012)], o.a || '#ff5b14', 'dcn');
    } else if (m === 'ui') {
      S.poly([P(0.05, 0.82), P(0.95, 0.82), P(0.95, 0.92), P(0.05, 0.92)], o.a || '#ff5b14', 'dcn');
      S.poly([P(0.05, 0.1), P(0.38, 0.1), P(0.38, 0.74), P(0.05, 0.74)], o.b || '#2433ff', 'dcn');
      for (let i = 0; i < 5; i++) S.poly([P(0.44, 0.66 - i * 0.12), P(0.44 + 0.5 * (1 - i * 0.13), 0.66 - i * 0.12), P(0.44 + 0.5 * (1 - i * 0.13), 0.7 - i * 0.12), P(0.44, 0.7 - i * 0.12)], '#efede6', 'dcn');
    } else if (m === 'chart') {
      const pts = [0.2, 0.35, 0.3, 0.55, 0.48, 0.62, 0.78, 0.7];
      pts.forEach((h, i) => S.poly([P(0.08 + i * 0.11, 0.1), P(0.15 + i * 0.11, 0.1), P(0.15 + i * 0.11, 0.1 + h * 0.8), P(0.08 + i * 0.11, 0.1 + h * 0.8)], i % 3 === 2 ? (o.a || '#ff5b14') : (o.b || '#2433ff'), 'dcn'));
    }
  }

  function monitor(S, o = {}) {
    const size = o.size || 27, c = o.c || '#1b1c22', W = size * 2.1, H = W * 9 / 16, T = 2.2, zb = o.zb || 11;
    S.shadow(W / 2 - 11, -9, 22, 15, 1.4);
    S.box(W / 2 - 11, -9, 0, 22, 15, 1.1, o.stand || c);
    S.box(W / 2 - 2.6, -5.2, 1.1, 5.2, 3, zb + H * 0.45, o.stand || c);
    S.box(0, 0, zb, W, T, H, c);
    const bz = 1.0;
    screen(S, bz, W - bz, zb + 2.0, zb + H - bz, T + 0.03, o);
    S.poly([[W / 2 - 1.2, T + 0.03, zb + 0.7], [W / 2 + 1.2, T + 0.03, zb + 0.7], [W / 2 + 1.2, T + 0.03, zb + 1.2], [W / 2 - 1.2, T + 0.03, zb + 1.2]], o.led || '#ff5b14', 'dcn');
    return { W, H };
  }

  function laptop(S, o = {}) {
    const W = o.W || 31, D = o.D || 21, c = o.c || '#3a3d44', h = 1.5;
    S.shadow(0, 0, W, D, 1.6);
    const ang = (o.tilt || 16) * Math.PI / 180, up = [0, -Math.sin(ang), Math.cos(ang)], nf = [0, Math.cos(ang), Math.sin(ang)];
    const L = D * 0.94, t = 0.8;
    const A = [0, 0, h], B = [W, 0, h];
    const at = (p, k, n = 0) => [p[0] + up[0] * k + nf[0] * n, p[1] + up[1] * k + nf[1] * n, p[2] + up[2] * k + nf[2] * n];
    S.ext([at(A, 0, -t), at(B, 0, -t), at(B, L, -t), at(A, L, -t)], nf.map(v => v * t), o.lid || c);
    const sc = (u, v) => { const p = [u * W, 0, h]; return at(p, v * L, 0.04); };
    S.poly([sc(0.035, 0.07), sc(0.965, 0.07), sc(0.965, 0.95), sc(0.035, 0.95)], '#0e0e10', 'dc');
    const g = (u, v) => sc(0.06 + u * 0.88, 0.1 + v * 0.82);
    const scr = (q, col, cls = 'dcn') => S.poly(q.map(p => g(p[0], p[1])), col, cls);
    scr([[0, 0], [1, 0], [1, 1], [0, 1]], o.bg || '#141634', 'scr');
    if (o.mode === 'code') {
      for (let i = 0; i < 7; i++) { const w = [0.5, 0.7, 0.35, 0.62, 0.8, 0.44, 0.56][i]; scr([[0.06 + (i % 3 === 1 ? 0.06 : 0), 0.84 - i * 0.11], [0.06 + w, 0.84 - i * 0.11], [0.06 + w, 0.88 - i * 0.11], [0.06 + (i % 3 === 1 ? 0.06 : 0), 0.88 - i * 0.11]], i % 2 ? (o.b || '#2433ff') : (o.a || '#ff5b14')); }
    } else {
      scr([[0, 0], [0.3, 0.4], [0.5, 0.18], [0.75, 0.55], [1, 0.25], [1, 0]], o.b || '#2433ff');
      const sun = []; for (let i = 0; i <= 10; i++) { const tt = Math.PI * i / 10; sun.push([0.3 + Math.cos(tt) * 0.13, 0.5 + Math.sin(tt) * 0.22]); }
      scr(sun, o.a || '#ff5b14');
    }
    S.ext(xy(rrect(0, 0, W, D, 0.8, 3), 0), [0, 0, h], c);
    const kx = W * 0.09, kw = W * 0.82, ky = D * 0.08, kd = D * 0.46, cols = 14, rows = 5;
    S.poly([[kx - 0.3, ky - 0.3, h + 0.01], [kx + kw + 0.3, ky - 0.3, h + 0.01], [kx + kw + 0.3, ky + kd + 0.3, h + 0.01], [kx - 0.3, ky + kd + 0.3, h + 0.01]], shade(c, 0.6), 'dcn');
    for (let r = 0; r < rows; r++) for (let k = 0; k < cols; k++) {
      if (r === 4 && k > 4 && k < 9) { if (k === 5) S.poly([[kx + 5 * kw / cols + 0.12, ky + r * kd / rows + 0.12, h + 0.02], [kx + 9 * kw / cols - 0.12, ky + r * kd / rows + 0.12, h + 0.02], [kx + 9 * kw / cols - 0.12, ky + (r + 1) * kd / rows - 0.12, h + 0.02], [kx + 5 * kw / cols + 0.12, ky + (r + 1) * kd / rows - 0.12, h + 0.02]], o.key || '#26272d', 'dcn'); continue; }
      const x0 = kx + k * kw / cols + 0.12, y0 = ky + r * kd / rows + 0.12, x1 = kx + (k + 1) * kw / cols - 0.12, y1 = ky + (r + 1) * kd / rows - 0.12;
      S.poly([[x0, y0, h + 0.02], [x1, y0, h + 0.02], [x1, y1, h + 0.02], [x0, y1, h + 0.02]], (r === 0 && k === 0 && o.a) ? o.a : (o.key || '#26272d'), 'dcn');
    }
    S.poly([[W * 0.33, D * 0.62, h + 0.01], [W * 0.67, D * 0.62, h + 0.01], [W * 0.67, D * 0.93, h + 0.01], [W * 0.33, D * 0.93, h + 0.01]], shade(c, 0.82), 'dc');
    if (o.vent) S.poly([[W * 0.02, D, 0.4], [W * 0.98, D, 0.4], [W * 0.98, D, 0.9], [W * 0.02, D, 0.9]].map(p => [p[0], p[1] + 0.02, p[2]]), o.vent, 'dcn');
    return { W, D };
  }

  function headset(S, o = {}) {
    const c = o.c || '#1b1c22', acc = o.acc || '#ff5b14', W = 17, R = 4, dep = 2.8, zc = R + 0.3;
    if (!o.noShadow) S.shadow(0, -R, W, R * 2, 1.4);
    const cupL = ring(0, zc, R, 20), cupR = ring(0, zc, R, 20);
    S.ext(yz(cupL, 0), [dep, 0, 0], c);
    S.poly(yz(ring(0, zc, R * 0.8, 20), dep + 0.03), o.cush || '#2a2b31', 'dc');
    S.poly(yz(ring(0, zc, R * 0.45, 16), dep + 0.06), shade(o.cush || '#2a2b31', 1.25), 'dcn');
    const cx = W / 2, cz = zc + R - 0.6, rx = W / 2 - dep / 2, rz = 7.2, th = 1.15;
    const outer = ring(cx, cz, rx, 22, rz, 0, Math.PI), inner = ring(cx, cz, rx - th, 22, rz - th, Math.PI, 0);
    S.ext(xz(outer.concat(inner), -1.1), [0, 2.2, 0], o.band || c);
    S.poly(xz(ring(cx, cz, rx - 0.35, 18, rz - 0.35, Math.PI * 0.18, Math.PI * 0.82).concat(ring(cx, cz, rx - 0.8, 18, rz - 0.8, Math.PI * 0.82, Math.PI * 0.18)), 1.13), acc, 'dcn');
    S.ext(yz(cupR, W - dep), [dep, 0, 0], c);
    S.poly(yz(ring(0, zc, R * 0.55, 18), W + 0.03), acc, 'dc');
    S.poly(yz(ring(0, zc, R * 0.25, 12), W + 0.06), o.c || '#1b1c22', 'dcn');
    if (o.mic) { S.line([[dep * 0.5, R * 0.7, zc - 1.2], [dep * 0.4, R + 2.4, zc - 2.6], [dep * 0.9, R + 4.2, zc - 3.2]], o.c2 || '#3a3d44', 2.4); S.box(dep * 0.9 - 0.6, R + 4.2 - 0.6, zc - 3.8, 1.2, 1.2, 1.2, acc); }
    if (o.cable) S.line([[dep * 0.5, 0, 0.6], [dep * 0.5, 2.5, -1.4], [2, 6, -1.6], [-1, 9, -1.6]], o.cable, 2);
    return { W };
  }

  function controller(S, o = {}) {
    const c = o.c || '#efede6', acc = o.acc || '#ff5b14', bl = o.b || '#2433ff';
    const P = [[2.5, 1.2], [5, 0.5], [8, 0.8], [11, 0.5], [13.5, 1.2], [15.4, 3.6], [16, 7.6], [14.8, 9.9], [12.8, 9.5], [10.6, 6.6], [8, 6.2], [5.4, 6.6], [3.2, 9.5], [1.2, 9.9], [0, 7.6], [0.6, 3.6]];
    const out = spline(P, 3);
    S.shadowPts(xy(out, 0), 1.3);
    S.ext(xy(out, 0), [0, 0, 1.5], c);
    const inner = out.map(p => [8 + (p[0] - 8) * 0.9, 4.6 + (p[1] - 4.6) * 0.86]);
    S.ext(xy(inner, 1.5), [0, 0, 0.6], o.c2 || c);
    const z = 2.1;
    S.box(2.6, 3.2, z, 2.6, 0.9, 0.35, '#26272d', { cls: 'k' });
    S.box(3.45, 2.35, z, 0.9, 2.6, 0.35, '#26272d', { cls: 'k' });
    [[12.3, 2.4, acc], [13.4, 3.5, bl], [11.2, 3.5, '#26272d'], [12.3, 4.6, '#26272d']].forEach(([x, y, col]) => cyl(S, x, y, z, 0.48, 0.4, col, 12, { cls: 'k' }));
    cyl(S, 5.9, 5.4, z, 1.15, 0.5, '#26272d', 16); cyl(S, 5.9, 5.4, z + 0.5, 0.9, 0.5, '#3a3d44', 16, { cls: 'k' });
    cyl(S, 10.1, 5.4, z, 1.15, 0.5, '#26272d', 16); cyl(S, 10.1, 5.4, z + 0.5, 0.9, 0.5, '#3a3d44', 16, { cls: 'k' });
    S.poly(xy(ring(8, 2.4, 0.5, 10), z + 0.01), acc, 'dcn');
    return { W: 16, D: 10 };
  }

  function dock(S, o = {}) {
    const c = o.c || '#efede6', acc = o.acc || '#ff5b14';
    S.shadow(0, 0, 17, 8, 1.4);
    S.ext(xy(rrect(0, 0, 17, 8, 1.4, 3), 0), [0, 0, 2.4], c);
    S.ext(xy(rrect(1.4, 2.6, 6, 2.6, 0.6, 2), 2.4), [0, 0, 0.3], '#26272d');
    S.ext(xy(rrect(9.6, 2.6, 6, 2.6, 0.6, 2), 2.4), [0, 0, 0.3], '#26272d');
    S.poly([[3, 8.03, 0.9], [6, 8.03, 0.9], [6, 8.03, 1.4], [3, 8.03, 1.4]], acc, 'dcn');
    S.poly([[11, 8.03, 0.9], [14, 8.03, 0.9], [14, 8.03, 1.4], [11, 8.03, 1.4]], o.b || '#2433ff', 'dcn');
    S.push(1.2, 0.4, 2.7, 0.62); controller(S, { c: o.pad || '#1b1c22', acc, b: o.b }); S.pop();
    return { W: 17 };
  }

  function capture(S, o = {}) {
    const c = o.c || '#1b1c22', acc = o.acc || '#ff5b14';
    S.shadow(0, 0, 13, 8, 1.3);
    S.ext(xy(rrect(0, 0, 13, 8, 0.9, 3), 0), [0, 0, 2.2], c);
    for (let i = 0; i < 6; i++) S.poly([[2 + i * 1.1, 1.4, 2.21], [2.5 + i * 1.1, 1.4, 2.21], [2.5 + i * 1.1, 5.2, 2.21], [2 + i * 1.1, 5.2, 2.21]], '#3a3d44', 'dcn');
    S.poly([[9.6, 1.4, 2.21], [11.6, 1.4, 2.21], [11.6, 6.6, 2.21], [9.6, 6.6, 2.21]], acc, 'dc');
    [[1.2, 3.2], [4.8, 6.8]].forEach(([a, b]) => S.poly([[a, 8.02, 0.6], [b, 8.02, 0.6], [b, 8.02, 1.5], [a, 8.02, 1.5]], '#0e0e10', 'dcn'));
    S.poly([[13.02, 2, 0.7], [13.02, 4, 0.7], [13.02, 4, 1.4], [13.02, 2, 1.4]], '#0e0e10', 'dcn');
    S.line([[13, 3, 1], [16, 3.5, 0.6], [18, 6, 0.4], [17, 9, 0.4]], o.cable || '#2433ff', 2.2);
    return { W: 13 };
  }

  function cable(S, o = {}) {
    const c = o.c || '#2433ff', plug = o.plug || '#1b1c22';
    const pts = []; const loops = o.loops || 3;
    for (let i = 0; i <= loops * 28; i++) { const t = i / 28 * Math.PI * 2; pts.push([8 + Math.cos(t) * 6 + i * 0.05, 7 + Math.sin(t) * 4.2, 0.6 + i * 0.004]); }
    S.shadowPts(xy(ring(9.5, 7, 6.6, 20, 4.8), 0), 1.2);
    S.line([[0, 2, 0.6]].concat(pts.slice(0, 20)), c, 3.2);
    S.line(pts.slice(19), c, 3.2);
    S.line([pts[pts.length - 1], [18.5, 12, 0.6], [21, 13, 0.6]], c, 3.2);
    S.box(-3.4, 1.2, 0.1, 3.4, 1.6, 1.1, plug); S.box(-4.6, 1.5, 0.35, 1.2, 1.0, 0.6, o.tip || '#c9ccd1');
    S.box(21, 12.2, 0.1, 3.4, 1.6, 1.1, plug); S.box(24.4, 12.5, 0.35, 1.2, 1.0, 0.6, o.tip || '#c9ccd1');
    S.poly([[21.6, 13.82, 0.5], [23.6, 13.82, 0.5], [23.6, 13.82, 0.8], [21.6, 13.82, 0.8]], o.acc || '#ff5b14', 'dcn');
    return { W: 26 };
  }

  function hub(S, o = {}) {
    const c = o.c || '#c9ccd1', acc = o.acc || '#ff5b14';
    S.shadow(0, 0, 14, 5, 1.3);
    S.ext(xy(rrect(0, 0, 14, 5, 1.1, 3), 0), [0, 0, 1.5], c);
    [[1, 2.3], [2.9, 4.2], [4.8, 6.1], [7.6, 9.6], [10.4, 12.6]].forEach(([a, b], i) => S.poly([[a, 5.02, 0.45], [b, 5.02, 0.45], [b, 5.02, 1.05], [a, 5.02, 1.05]], i === 4 ? acc : '#0e0e10', 'dcn'));
    [[1, 2.2], [3, 4.2]].forEach(([a, b]) => S.poly([[14.02, a, 0.45], [14.02, b, 0.45], [14.02, b, 1.05], [14.02, a, 1.05]], '#0e0e10', 'dcn'));
    S.poly([[1, 1, 1.51], [3.5, 1, 1.51], [3.5, 1.6, 1.51], [1, 1.6, 1.51]], acc, 'dcn');
    S.line([[0, 2.5, 0.75], [-3, 2.5, 0.6], [-5.5, 5, 0.4], [-6, 8.5, 0.4]], o.cable || '#1b1c22', 2.4);
    S.box(-7, 8.5, 0.1, 2, 2.8, 0.9, o.cable || '#1b1c22');
    return { W: 14 };
  }

  /* ---------- desk scene ---------- */
  const FINISH = { oak: '#c9a46c', ink: '#2a2b31', signal: '#ff5b14', paper: '#e9e5d8' };
  function desk(S, k = {}) {
    const top = FINISH[k.finish] || FINISH.oak, legs = '#1b1c22';
    const DW = 128, DD = 62, DZ = 38;
    S.poly([[-14, -10, 0], [DW + 14, -10, 0], [DW + 14, DD + 14, 0], [-14, DD + 14, 0]], '#e2ded1', 'floor');
    S.shadow(3, 3, DW - 6, DD - 6, 6);
    S.box(4, 5, 0, 4, DD - 10, DZ, legs);
    S.box(DW - 8, 5, 0, 4, DD - 10, DZ, legs);
    S.box(8, DD / 2 - 1, DZ - 10, DW - 16, 2, 3, legs);
    S.box(0, 0, DZ, DW, DD, 2.6, top);
    const z = DZ + 2.6;
    S.box(30, 31, z, 70, 26, 0.3, k.mat || '#26272d', { flat: false });
    S.push(14, 14, z); cyl(S, 0, 0, 0, 3.2, 8, '#2433ff', 18); S.poly(xy(ring(0, 0, 2.5, 16), 8.02), '#3d2a1a', 'dcn'); S.pop();
    S.push(4, 34, z); S.box(0, 0, 0, 9, 13, 1.2, '#efede6'); S.box(0.6, 0.6, 1.2, 7.8, 11.8, 0.7, '#ff5b14'); S.pop();
    if (k.monitor) { const W = k.monitor.size * 2.1; S.push(DW / 2 - W / 2 - 4, 13, z); monitor(S, k.monitor); S.pop(); }
    S.push(104, 8, z); S.box(0, 0, 0, 12, 10, 1, '#1b1c22'); S.box(5, 4, 1, 2, 2, 25, '#1b1c22'); S.box(1.5, 4, 26, 9, 2, 1.2, '#1b1c22'); S.pop();
    if (k.headset) { S.push(104 + 6 - 8.5, 13, z + 27.2 - 14.9); headset(S, Object.assign({ noShadow: true }, k.headset)); S.pop(); }
    if (k.keyboard) { const full = k.keyboard.layout === 'full'; S.push(full ? 36 : 42, 36, z + 0.3); keyboard(S, Object.assign({}, k.keyboard, { cable: null })); S.pop(); }
    if (k.mouse) { S.push(92, 46, z + 0.3); mouse(S, Object.assign({}, k.mouse, { cable: null })); S.pop(); }
  }

  const MODELS = { keyboard, mouse, monitor, laptop, headset, controller, dock, capture, cable, hub };
  const cache = new Map(); let uid = 0;
  function draw(model, opts = {}, label, svgOpts) {
    const key = model + JSON.stringify(opts) + (label || '') + JSON.stringify(svgOpts || {});
    let out = cache.get(key);
    if (!out) {
      const S = new Scene();
      if (model === 'desk') desk(S, opts); else MODELS[model](S, opts);
      if (opts.tags) opts.tags.forEach(([p, n]) => S.tag(p, n));
      out = S.svg(label, svgOpts);
      if (cache.size > 400) cache.clear();
      cache.set(key, out);
    }
    return out.replace(/__PID__/g, 'clh' + (++uid));
  }
  window.CLISO = { draw, shade, FINISH };
})();
