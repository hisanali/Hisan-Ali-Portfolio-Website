/* Bloom & Bay: hand-drawn flora. Every flower, plant and gift box in the demo is drawn here in SVG,
   plus the live bouquet engine used by the hero and the bouquet studio (springy stems, sway, drag). */
(() => {
  'use strict';
  const TAU = Math.PI * 2;
  const INK = '#3b2c22';
  const STEM = '#6c8957';
  const LEAF = '#88a56f';
  const LEAF2 = '#5f7c4b';
  const f = (n) => Math.round(n * 10) / 10;
  const f2 = (n) => Math.round(n * 100) / 100;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  function rng(seed) {
    let s = seed | 0;
    return () => {
      s = (s + 0x6D2B79F5) | 0;
      let t = Math.imul(s ^ (s >>> 15), 1 | s);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  /* a wobbly hand-drawn closed shape */
  function blob(cx, cy, rx, ry, n, amp, seed, rot = 0) {
    const r = rng(seed);
    const pts = [];
    for (let i = 0; i < n; i++) {
      const a = rot + (i / n) * TAU;
      const k = 1 + (r() * 2 - 1) * amp;
      pts.push([cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k]);
    }
    let d = '';
    for (let i = 0; i < n; i++) {
      const p = pts[i];
      const q = pts[(i + 1) % n];
      if (i === 0) { const pm = pts[n - 1]; d += `M${f((pm[0] + p[0]) / 2)},${f((pm[1] + p[1]) / 2)}`; }
      d += `Q${f(p[0])},${f(p[1])} ${f((p[0] + q[0]) / 2)},${f((p[1] + q[1]) / 2)}`;
    }
    return d + 'Z';
  }

  /* scalloped edge, for ruffled petals */
  function scallop(cx, cy, r, n, depth, seed, rot = 0) {
    const R = rng(seed);
    const rv = [];
    for (let i = 0; i < n; i++) rv.push(r * (1 - depth) * (1 + (R() - 0.5) * 0.1));
    let d = '';
    for (let i = 0; i <= n; i++) {
      const a = rot + (i / n) * TAU;
      const v = rv[i % n];
      const x = cx + Math.cos(a) * v;
      const y = cy + Math.sin(a) * v;
      if (i === 0) { d = `M${f(x)},${f(y)}`; continue; }
      const am = rot + ((i - 0.5) / n) * TAU;
      const rc = r * (1.2 + (R() - 0.5) * 0.22);
      d += `Q${f(cx + Math.cos(am) * rc)},${f(cy + Math.sin(am) * rc)} ${f(x)},${f(y)}`;
    }
    return d + 'Z';
  }

  const petal = (l, w) => `M0,0C${f(w)},${f(-l * 0.3)} ${f(w * 0.8)},${f(-l * 0.88)} 0,${f(-l)}C${f(-w * 0.8)},${f(-l * 0.88)} ${f(-w)},${f(-l * 0.3)} 0,0Z`;
  const P = (d, fill, sw = 1.3, extra = '') => `<path d="${d}" fill="${fill}" stroke="${INK}" stroke-width="${sw}" stroke-linejoin="round"${extra}/>`;
  const SH = (d, fill, dx = 1.7, dy = 1.7) => `<path d="${d}" fill="${fill}" transform="translate(${dx} ${dy})"/>`;
  const PS = (d, fill, shade, sw) => SH(d, shade) + P(d, fill, sw);
  const L = (d, w = 1, c = INK, op = 1) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${op < 1 ? ` opacity="${op}"` : ''}/>`;
  const C = (x, y, r, fill, sw = 1) => `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${fill}" stroke="${INK}" stroke-width="${sw}"/>`;
  const G = (x, y, a, inner, s = 1) => `<g transform="translate(${f(x)} ${f(y)})${a ? ` rotate(${f(a)})` : ''}${s !== 1 ? ` scale(${s})` : ''}">${inner}</g>`;
  const leaf = (x, y, a, l, w, fill = LEAF, shade = LEAF2) => G(x, y, a, PS(petal(l, w), fill, shade, 1.1) + L(`M0,-1L0,${f(-l * 0.78)}`, 0.8, INK, 0.55));

  /* ---------- flower types ---------- */
  const FL = {
    'rose-blush': { name: 'Blush rose', price: 0.9, layer: 1, c: ['#f6c0b2', '#e2907f'], kind: 'rose', life: [7, 10] },
    'rose-red': { name: 'Red rose', price: 1.1, layer: 1, c: ['#cc3341', '#8e1f2b'], kind: 'rose', life: [7, 10] },
    'rose-white': { name: 'White rose', price: 1.0, layer: 1, c: ['#fcf7ee', '#e8d4bc'], kind: 'rose', life: [7, 10] },
    tulip: { name: 'Coral tulip', price: 0.8, layer: 1, c: ['#f38b6c', '#cf5f45'], kind: 'tulip', life: [5, 7] },
    peony: { name: 'Peony', price: 2.2, layer: 2, c: ['#f6aabd', '#de7a96', '#fcd8e0'], kind: 'peony', life: [5, 7] },
    lily: { name: 'Oriental lily', price: 1.8, layer: 0, c: ['#fffaf1', '#ee9daa', '#a94e2c'], kind: 'lily', life: [10, 14] },
    desert: { name: 'Desert rose', price: 1.5, layer: 1, c: ['#e66e8f', '#b64365', '#fff1e6'], kind: 'desert', life: [5, 8] },
    ranunculus: { name: 'Ranunculus', price: 1.2, layer: 2, c: ['#f8b57e', '#df8648'], kind: 'ranunculus', life: [7, 10] },
    bougain: { name: 'Bougainvillea', price: 1.0, layer: 0, c: ['#cd3f8d', '#93275e'], kind: 'bougain', life: [4, 6] },
    eucalyptus: { name: 'Eucalyptus', price: 0.6, layer: 0, c: ['#a9c2b5', '#7b978a'], kind: 'euc', life: [12, 18] },
    gyp: { name: "Baby's breath", price: 0.5, layer: 2, c: ['#ffffff', '#d7cfc2'], kind: 'gyp', life: [8, 12] },
    jasmine: { name: 'Arabian jasmine', price: 0.7, layer: 2, c: ['#fffdf6', '#efe1c6', '#f1cd5b'], kind: 'jasmine', life: [3, 5] },
  };

  const DRAW = {
    rose(c, s) {
      const cy = -15;
      let o = leaf(3, 27, 52, 17, 6.5) + leaf(-2, 46, -58, 15, 6);
      o += leaf(-4, -3, -128, 10, 4) + leaf(4, -3, 128, 10, 4);
      o += PS(scallop(0, cy, 17, 5, 0.2, s, -0.3), c[0], c[1]);
      o += P(blob(0, cy - 1.5, 10, 8.6, 7, 0.1, s + 3), c[0]);
      o += L(`M-1.5,${cy - 1}q2.5,-3 5,-.5q1.5,4.5 -4.5,5.5q-6.5,.5 -7,-6q.5,-7 9,-7.5`, 1.1);
      o += L(`M-13,${cy + 5}q6,6 13,5.5M5,${cy + 10}q6,-1 9,-6`, 1, INK, 0.65);
      return o;
    },
    tulip(c) {
      let o = PS('M1,46C-12,36 -17,12 -12,-3C-7,11 -3,27 1,46Z', LEAF, LEAF2, 1.1);
      o += P('M-6,-10C-7,-24 -2,-33 2,-37C6,-30 8,-22 6,-10Z', c[1]);
      o += PS('M-10.5,-7C-13,-21 -7,-31 -2.5,-34L0,-26L3,-34C8,-31 13,-21 10.5,-7C8,1 -8,1 -10.5,-7Z', c[0], c[1]);
      o += L('M0,-26C-1,-17 -.5,-9 0,-1', 1) + L('M-6,-8C-8,-17 -6,-24 -3,-29', 0.9, INK, 0.6);
      return o;
    },
    peony(c, s) {
      const cy = -20;
      let o = leaf(4, 26, 58, 18, 7) + leaf(-6, 2, -120, 12, 5) + leaf(6, 2, 120, 12, 5);
      o += PS(scallop(0, cy, 23, 9, 0.24, s), c[0], c[1]);
      o += P(scallop(0, cy - 1, 16, 7, 0.3, s + 5, 0.4), c[2]);
      o += P(scallop(0, cy - 2, 9, 5, 0.32, s + 9), c[0]);
      o += L(`M-6,${cy - 2}q5,-4 10,1M-3,${cy + 3}q4,2 7,-1`, 1, INK, 0.7);
      return o;
    },
    lily(c, s) {
      const cy = -19;
      let o = leaf(-2, 30, -48, 26, 6.5);
      let back = '';
      let front = '';
      for (let k = 0; k < 6; k++) {
        const a = k * 60 + 30 + (s % 3) * 4;
        const g = G(0, cy, a, PS('M0,0C6.5,-8 6.5,-20 0,-28C-6.5,-20 -6.5,-8 0,0Z', c[0], '#e7d9c6', 1.2)
          + L('M0,-4L0,-19', 2.2, c[1]) + `<circle cx="1.8" cy="-11" r=".8" fill="${c[2]}"/><circle cx="-1.6" cy="-15" r=".8" fill="${c[2]}"/>`);
        if (k % 2) front += g; else back += g;
      }
      o += back + front;
      for (let k = 0; k < 5; k++) {
        const a = (-70 + k * 35) * (Math.PI / 180);
        const x = Math.sin(a) * 13;
        const y = cy - Math.cos(a) * 13;
        o += L(`M0,${cy}L${f(x)},${f(y)}`, 0.9, '#8f9f58') + `<ellipse cx="${f(x)}" cy="${f(y)}" rx="1.4" ry="2.6" fill="${c[2]}" transform="rotate(${f(a * 57.3)} ${f(x)} ${f(y)})"/>`;
      }
      return o;
    },
    desert(c, s) {
      const cy = -14;
      let o = leaf(3, 24, 60, 16, 6) + leaf(-3, 4, -112, 13, 5);
      for (let k = 0; k < 5; k++) {
        o += G(0, cy, k * 72 + (s % 5) * 6, PS('M0,0C9,-3 12,-14 5,-17.5C2,-18.5 -2,-18.5 -5,-17.5C-12,-14 -9,-3 0,0Z', c[0], c[1], 1.2) + L('M0,-4L0,-11', 1.4, c[1]));
      }
      o += C(0, cy, 5.2, c[2], 1.1) + `<circle cx="0" cy="${cy}" r="1.6" fill="${c[1]}"/>`;
      return o;
    },
    ranunculus(c, s) {
      const cy = -15;
      let o = leaf(-3, 26, -56, 17, 6.5) + leaf(-5, -2, -122, 10, 4) + leaf(5, -2, 122, 10, 4);
      o += PS(blob(0, cy, 16, 15, 9, 0.06, s), c[0], c[1]);
      o += P(blob(0, cy - 1, 12.4, 11.4, 8, 0.07, s + 1), c[0], 1.1);
      o += P(blob(0, cy - 1.8, 8.6, 8, 7, 0.08, s + 2), c[0], 1.1);
      o += P(blob(0, cy - 2.4, 5, 4.6, 6, 0.08, s + 4), c[1], 1);
      o += `<circle cx="0" cy="${cy - 2.6}" r="1.8" fill="${LEAF2}"/>`;
      return o;
    },
    bougain(c) {
      let o = L('M0,0C-2,-8 -6,-12 -9,-17M0,0C2,-10 5,-16 8,-23M-1,-6C0,-16 -1,-24 0,-31M0,-2C5,-6 9,-8 11,-10', 1.4, '#7c6a49');
      o += leaf(-3, -4, -72, 12, 5) + leaf(4, -7, 66, 11, 4.6);
      const br = 'M0,0C5,-2 8,-8 5,-11.5C3,-12.5 1,-10.5 0,-8.5C-1,-10.5 -3,-12.5 -5,-11.5C-8,-8 -5,-2 0,0Z';
      [[-9, -17, 10], [8, -23, 40], [0, -32, -20], [11, -11, 70]].forEach(([x, y, a], i) => {
        let g = '';
        for (let k = 0; k < 3; k++) g += G(0, 0, a + k * 120, PS(br, c[0], c[1], 1.05));
        g += `<circle r="1.7" fill="#fff8ea" stroke="${INK}" stroke-width=".6"/>`;
        o += G(x, y, 0, g, i === 3 ? 0.8 : 1);
      });
      return o;
    },
    euc(c, s) {
      let o = L('M0,0C1.5,-20 -1.5,-40 2,-62', 1.6, '#6f7d68');
      const ys = [-8, -19, -30, -41, -51, -60];
      const rs = [6.8, 6.4, 6, 5.4, 4.6, 3.8];
      ys.forEach((y, i) => {
        const side = i % 2 ? 1 : -1;
        const x = i === 5 ? 3 : side * (7.2 - i * 0.5);
        const xm = (i === 5 ? 2 : 0) + (i / 6) * 1.5;
        o += L(`M${f(xm)},${y}L${f(x)},${y - 1}`, 0.9, '#6f7d68');
        o += PS(blob(x, y - 1, rs[i], rs[i] * 0.92, 7, 0.07, s + i), c[0], c[1], 1.05);
        if (i < 5) {
          const x2 = -side * (6.2 - i * 0.5);
          o += PS(blob(x2, y - 5, rs[i] * 0.82, rs[i] * 0.76, 7, 0.07, s + i + 20), c[0], c[1], 1);
        }
      });
      return o;
    },
    gyp(c, s) {
      const R = rng(s + 11);
      const tips = [[-16, -25], [-8, -34], [1, -29], [9, -36], [16, -24], [5, -19], [-7, -18]];
      let tw = '';
      let dots = '';
      tips.forEach(([x, y]) => {
        tw += `M0,-9L${x},${y}`;
        for (let k = 0; k < 4; k++) {
          const dx = x + (R() - 0.5) * 9;
          const dy = y + (R() - 0.5) * 8;
          tw += `M${x},${y}L${f(dx)},${f(dy)}`;
          dots += C(dx, dy, 2.3 + R() * 0.6, c[0], 0.7);
        }
      });
      return L('M0,0L0,-9' + tw, 0.8, '#7b9468') + dots;
    },
    jasmine(c, s) {
      let o = L('M0,0C-1,-10 -5,-16 -8,-21M0,-4C2,-14 5,-20 6,-27M0,-2C2,-6 3,-9 3,-12M-2,-14C-1,-24 -1,-30 -1,-34M-5,-17C-8,-22 -11,-26 -12,-30', 1.1, '#5d7a49');
      o += leaf(-2, -6, -64, 14, 5.4, '#557a45', '#3f5e33') + leaf(3, -10, 58, 13, 5, '#557a45', '#3f5e33');
      o += `<ellipse cx="-1" cy="-35" rx="2.2" ry="4" fill="${c[1]}" stroke="${INK}" stroke-width=".8"/><ellipse cx="-12" cy="-31" rx="2" ry="3.6" fill="${c[1]}" stroke="${INK}" stroke-width=".8" transform="rotate(-25 -12 -31)"/>`;
      [[-8, -21, 1], [6, -27, 0.95], [3, -12, 0.85]].forEach(([x, y, sc], i) => {
        let g = '';
        for (let k = 0; k < 5; k++) g += G(0, 0, k * 72 + i * 11 + (s % 4) * 5, PS(petal(6.8, 3.3), c[0], c[1], 0.9));
        g += `<circle r="1.5" fill="${c[2]}"/>`;
        o += G(x, y, 0, g, sc);
      });
      return o;
    },
  };

  const headCache = {};
  function head(type) {
    if (!headCache[type]) { const d = FL[type]; headCache[type] = DRAW[d.kind](d.c, type.length * 7 + 3); }
    return headCache[type];
  }

  /* ---------- wraps, ribbons, sizes ---------- */
  const WRAPS = {
    kraft: { name: 'Kraft', front: '#c99a6a', back: '#b48457', fold: '#dcb98f', price: 0, pat: 'pat-speck' },
    blush: { name: 'Blush tissue', front: '#f2cbbd', back: '#e3ab9b', fold: '#f9e2d9', price: 0.5 },
    sage: { name: 'Sage paper', front: '#aabc9e', back: '#8ea283', fold: '#c8d5bd', price: 0.5 },
    ivory: { name: 'Ivory linen', front: '#f4ebdb', back: '#ddcfb6', fold: '#fbf7ee', price: 1, pat: 'pat-linen' },
    terra: { name: 'Terracotta', front: '#cf7b58', back: '#b05e3d', fold: '#e3a083', price: 0.5 },
    news: { name: 'Newsprint', front: '#ece5d8', back: '#d6cdbd', fold: '#f7f2e8', price: 0, pat: 'pat-news' },
  };
  const RIBBONS = {
    blush: { name: 'Blush satin', c: '#e7a094' },
    sage: { name: 'Sage', c: '#6f8d69' },
    terra: { name: 'Terracotta', c: '#a9492b' },
    ivory: { name: 'Ivory', c: '#f8f1e2' },
    gold: { name: 'Old gold', c: '#c99b45' },
    ink: { name: 'Ink', c: '#3b2c22' },
  };
  const SIZES = {
    classic: { name: 'Classic', S: 0.84, spread: 34, len: 150, max: 12, base: 4 },
    grand: { name: 'Grand', S: 0.93, spread: 42, len: 164, max: 20, base: 6.5 },
    luxe: { name: 'Luxe', S: 1, spread: 50, len: 178, max: 28, base: 9.5 },
  };
  const HS = 1.42;
  const TX = 200;
  const TY = 300;

  const wrapBack = (w) => {
    const W = WRAPS[w] || WRAPS.kraft;
    const d = 'M187,302C152,258 86,218 60,156C84,140 108,134 130,136C152,122 176,118 200,124C224,118 248,122 270,136C292,134 316,140 340,156C314,218 248,258 213,302Z';
    return SH(d, 'rgba(59,44,34,.18)', 3, 4) + P(d, W.back, 1.3) + (W.pat ? `<path d="${d}" fill="url(#${W.pat})" opacity=".7"/>` : '')
      + L('M130,136C148,180 172,240 194,298M270,136C252,180 228,240 206,298', 1, INK, 0.35);
  };
  const wrapFront = (w) => {
    const W = WRAPS[w] || WRAPS.kraft;
    const d = 'M80,226C112,244 156,232 200,250C244,236 288,246 320,224C304,262 246,288 216,302L184,302C154,288 96,262 80,226Z';
    const skirt = 'M184,301C176,320 166,340 156,358C184,349 216,349 244,358C234,340 224,320 216,301Z';
    let o = SH(d, 'rgba(59,44,34,.2)', 2, 3) + P(d, W.front, 1.4);
    if (W.pat) o += `<path d="${d}" fill="url(#${W.pat})" opacity=".8"/>`;
    o += P('M80,226C100,231 118,237 134,246L113,262C100,252 88,240 80,226Z', W.fold, 1.2);
    o += P('M320,224C306,234 290,240 272,243L286,258C300,248 312,238 320,224Z', W.fold, 1.2);
    o += L('M140,244C160,264 178,284 191,299M262,240C244,262 226,284 209,299M200,252L200,296', 1, INK, 0.38);
    o += SH(skirt, 'rgba(59,44,34,.18)', 2, 3) + P(skirt, W.front, 1.3);
    if (W.pat) o += `<path d="${skirt}" fill="url(#${W.pat})" opacity=".8"/>`;
    o += L('M196,304L192,352M206,304L211,351', 0.9, INK, 0.35);
    return o;
  };
  const ribbonSVG = (r) => {
    const c = (RIBBONS[r] || RIBBONS.blush).c;
    const sh = 'rgba(59,44,34,.22)';
    let o = P('M181,296h38v11h-38Z', c, 1.2);
    o += P('M197,305C191,322 186,338 177,353L185,351L187,360C194,342 198,325 200,307Z', c, 1.2);
    o += P('M203,305C209,322 214,338 223,353L215,351L213,360C206,342 202,325 200,307Z', c, 1.2);
    o += P('M199,300C181,281 158,284 162,298C165,312 186,311 199,304Z', c, 1.2) + `<path d="M199,301C186,292 172,292 170,298" fill="none" stroke="${sh}" stroke-width="3" stroke-linecap="round"/>`;
    o += P('M201,300C219,281 242,284 238,298C235,312 214,311 201,304Z', c, 1.2) + `<path d="M201,301C214,292 228,292 230,298" fill="none" stroke="${sh}" stroke-width="3" stroke-linecap="round"/>`;
    o += `<ellipse cx="200" cy="302" rx="5.4" ry="6" fill="${c}" stroke="${INK}" stroke-width="1.2"/>`;
    return o;
  };

  /* ---------- arrangement ---------- */
  const LF = [{ sp: 1.1, len: 1.07 }, { sp: 0.84, len: 1 }, { sp: 0.6, len: 0.84 }];
  function arrange(stems, size, seed) {
    const R = rng(seed || 7);
    const cfg = SIZES[size] || SIZES.grand;
    const layers = [[], [], []];
    stems.forEach((s) => { if (!s.pinned && !s.dying) layers[FL[s.type].layer].push(s); });
    layers.forEach((Ls, li) => {
      const groups = {};
      Ls.forEach((s) => (groups[s.type] = groups[s.type] || []).push(s));
      const keys = Object.keys(groups);
      const order = [];
      for (let i = 0, more = true; more; i++) {
        more = false;
        keys.forEach((k) => { if (groups[k][i]) { order.push(groups[k][i]); more = true; } });
      }
      const n = order.length;
      // spread the interleaved order outwards from the middle so focal stems sit centre
      const slots = [];
      for (let i = 0; i < n; i++) slots.push(n === 1 ? 0 : (i / (n - 1)) * 2 - 1);
      const mid = [];
      const idx = slots.map((t, i) => i).sort((a, b) => Math.abs(slots[a]) - Math.abs(slots[b]) || slots[a] - slots[b]);
      idx.forEach((si, k) => { mid[k] = slots[si]; });
      order.forEach((s, i) => {
        const t = mid[i];
        const row = n > 6 && i % 2 ? 1 : 0;
        const twoRow = n > 6;
        const sp = cfg.spread * LF[li].sp * (n === 1 ? 0 : Math.min(1, 0.45 + n * 0.12));
        s.ta = t * sp + (R() - 0.5) * 5 + (twoRow && row ? 3 : 0);
        s.tl = cfg.len * LF[li].len * (1 - 0.2 * t * t) * (row ? 0.86 : 1) + (R() - 0.5) * 10;
      });
    });
    stems.forEach((s) => {
      if (s.bend === undefined) s.bend = (R() - 0.5) * 12;
      if (s.low === undefined) s.low = (R() - 0.5) * 10;
    });
    return stems;
  }
  const drawOrder = (stems) => stems.slice().sort((a, b) => FL[a.type].layer - FL[b.type].layer || b.tl - a.tl);

  const lowD = (ang, len, low) => `M${TX},${TY}L${f(TX - Math.sin((ang * Math.PI) / 180) * 24 + low)},${f(TY + 108 + Math.abs(low) * 0.4)}`;
  const stemD = (len, bend) => `M0,0Q${f(bend)},${f(-len / 2)} 0,${f(-len)}`;
  const bqT = (S) => `translate(${TX} 330) scale(${f2(S)}) translate(${-TX} -330)`;

  function bouquetInner(stems, o) {
    const S = (SIZES[o.size] || SIZES.grand).S;
    let lows = '';
    let st = '';
    drawOrder(stems).forEach((s) => {
      lows += `<path d="${lowD(s.ta, s.tl, s.low)}"/>`;
      st += `<g transform="translate(${TX} ${TY}) rotate(${f(s.ta)})"><path d="${stemD(s.tl, s.bend)}" fill="none" stroke="${STEM}" stroke-width="2.4" stroke-linecap="round"/><use href="#fh-${s.type}" transform="translate(0 ${f(-s.tl)}) rotate(${f(-s.ta * 0.3)}) scale(${HS})"/></g>`;
    });
    let vase = '';
    if (o.vase) vase = VASE[o.vase] || '';
    return `<ellipse cx="200" cy="446" rx="${o.vase ? 120 : 92}" ry="12" fill="rgba(59,44,34,.12)"/>`
      + `<g transform="${bqT(S)}">${wrapBack(o.wrap)}<g fill="none" stroke="${STEM}" stroke-width="2.4" stroke-linecap="round">${lows}</g>${st}${wrapFront(o.wrap)}${ribbonSVG(o.ribbon)}</g>${vase}`;
  }

  function bouquetSVG(o) {
    const stems = [];
    o.recipe.forEach(([t, n]) => { for (let i = 0; i < n; i++) stems.push({ type: t }); });
    arrange(stems, o.size || 'grand', o.seed || 5);
    return wrapSvg(bouquetInner(stems, o), o.label, BQVB);
  }
  const BQVB = '14 34 372 426';
  const wrapSvg = (inner, label, vb = '0 0 400 480') => `<svg viewBox="${vb}" ${label ? `role="img" aria-label="${label.replace(/"/g, '&quot;')}"` : 'aria-hidden="true"'} focusable="false">${inner}</svg>`;

  /* vases for the quick view add-on (drawn beside the bouquet) */
  const VASE = {
    glass: `<g transform="translate(318 330)"><path d="M-18,0C-20,-30 -8,-48 -8,-70L8,-70C8,-48 20,-30 18,0C16,18 10,30 0,30C-10,30 -16,18 -18,0Z" fill="rgba(190,222,220,.55)" stroke="${INK}" stroke-width="1.3"/><path d="M-10,-6C-11,-22 -4,-36 -4,-54" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".8"/><path d="M-15,6C-6,10 6,10 15,6" fill="none" stroke="${INK}" stroke-width=".8" opacity=".4"/><ellipse cx="0" cy="-70" rx="8" ry="2.4" fill="#e9f3f1" stroke="${INK}" stroke-width="1.1"/></g>`,
    ceramic: `<g transform="translate(320 330)"><path d="M-14,-62C-14,-52 -30,-40 -30,-10C-30,18 -18,32 0,32C18,32 30,18 30,-10C30,-40 14,-52 14,-62Z" fill="#c96f4c" stroke="${INK}" stroke-width="1.3"/><path d="M-29,-12C-10,-6 10,-6 29,-12M-27,4C-9,10 9,10 27,4" fill="none" stroke="#f3dccb" stroke-width="2.2" stroke-linecap="round"/><path d="M-22,-30q6,-4 12,0q6,4 12,0q6,-4 12,0" fill="none" stroke="#3b2c22" stroke-width="1.1" stroke-linecap="round" opacity=".7"/><ellipse cx="0" cy="-62" rx="14" ry="3.4" fill="#a85538" stroke="${INK}" stroke-width="1.1"/></g>`,
  };

  /* ---------- plants and gift boxes ---------- */
  const ground = (rx = 120) => `<ellipse cx="200" cy="446" rx="${rx}" ry="12" fill="rgba(59,44,34,.12)"/>`;
  function pot(cx, top, w, h, fill, shade, band) {
    const rim = `M${cx - w / 2 - 7},${top}h${w + 14}v17h-${w + 14}Z`;
    const body = `M${cx - w / 2},${top + 17}L${f(cx - w / 2 + w * 0.12)},${top + h}H${f(cx + w / 2 - w * 0.12)}L${cx + w / 2},${top + 17}Z`;
    let o = PS(body, fill, shade) + PS(rim, fill, shade);
    if (band) o += L(`M${f(cx - w / 2 + 6)},${top + 40}C${cx - w / 4},${top + 46} ${cx + w / 4},${top + 34} ${f(cx + w / 2 - 6)},${top + 40}`, 2.2, band);
    o += L(`M${f(cx - w / 2 + 14)},${top + 24}L${f(cx - w / 2 + 22)},${top + h - 10}`, 2.4, 'rgba(255,255,255,.35)');
    return o;
  }
  function snake() {
    const R = rng(4);
    let o = ground();
    const blades = [[150, 120, -14, 15], [176, 70, -6, 17], [198, 44, 2, 18], [222, 82, 8, 17], [246, 130, 14, 15], [168, 150, -20, 13], [236, 160, 22, 13]];
    blades.forEach(([x, ty, tilt, w], i) => {
      const base = 338;
      const tx = x + tilt * 2;
      const d = `M${x - w},${base}C${x - w * 1.1},${base - 90} ${tx - w * 0.6},${ty + 40} ${tx},${ty}C${tx + w * 0.6},${ty + 40} ${x + w * 1.1},${base - 90} ${x + w},${base}Z`;
      o += `<path d="${d}" fill="none" stroke="#d8c25f" stroke-width="5"/>` + PS(d, i % 2 ? '#4f7349' : '#5a7f50', '#3a5634');
      let st = '';
      for (let y = base - 20; y > ty + 34; y -= 18 + R() * 6) {
        const t = (base - y) / (base - ty);
        const cx = x + (tx - x) * t;
        const ww = w * (1 - t * 0.75) * 0.7;
        st += `M${f(cx - ww)},${f(y)}q${f(ww * 0.5)},-4 ${f(ww)},0q${f(ww * 0.5)},4 ${f(ww)},0`;
      }
      o += L(st, 2, '#8fb07a', 0.8);
    });
    o += pot(200, 330, 170, 112, '#c8714c', '#a55538', '#f1d9c2');
    return o;
  }
  function orchid() {
    let o = ground(100);
    o += L('M232,364C236,300 238,220 236,150', 2, '#b9935e');
    o += L('M200,366C190,300 186,220 196,160C204,126 236,118 268,128', 2.4, '#6f7f4c');
    o += L('M206,366C214,320 224,280 244,252C258,234 280,228 296,232', 2.2, '#6f7f4c');
    const fl = (x, y, s, a) => {
      let g = '';
      [-90, 30, 150].forEach((r) => { g += G(0, 0, r + 90, PS(petal(17, 6.5), '#fdf8f4', '#e8d2da', 1.1)); });
      g += G(0, 0, -40, PS(blob(0, -10, 12, 10, 8, 0.05, 3), '#fdf8f4', '#e8d2da', 1.1)) + G(0, 0, 40, PS(blob(0, -10, 12, 10, 8, 0.05, 5), '#fdf8f4', '#e8d2da', 1.1));
      g += L('M-4,-8L-9,-16M4,-8L9,-16M-3,-6L-12,-6M3,-6L12,-6', 1.1, '#d6739f', 0.9);
      g += PS('M-5,2C-6,10 6,10 5,2C3,-1 -3,-1 -5,2Z', '#c9407e', '#952a5c', 1) + `<circle cx="0" cy="-1" r="2.4" fill="#f2c94c" stroke="${INK}" stroke-width=".8"/>`;
      return G(x, y, a, g, s * 1.4);
    };
    o += fl(196, 162, 1.05, -8) + fl(226, 126, 1, 6) + fl(262, 128, 0.92, 14) + fl(244, 252, 0.95, 4) + fl(274, 232, 0.88, 12) + fl(184, 204, 0.95, -14);
    o += `<ellipse cx="300" cy="234" rx="3" ry="5" fill="#e7d9c3" stroke="${INK}" stroke-width=".9"/><ellipse cx="274" cy="126" rx="3" ry="5" fill="#e7d9c3" stroke="${INK}" stroke-width=".9"/>`;
    o += G(160, 366, -70, PS(blob(0, -34, 16, 36, 9, 0.04, 2), '#3f6a3b', '#2e4f2b')) + G(240, 366, 66, PS(blob(0, -32, 15, 34, 9, 0.04, 6), '#4a7744', '#2e4f2b')) + G(204, 366, -12, PS(blob(0, -28, 13, 30, 9, 0.04, 8), '#55834c', '#2e4f2b'));
    o += pot(200, 362, 128, 82, '#f5efe6', '#dcd0bd', '#8ea283');
    return o;
  }
  function olive() {
    const R = rng(21);
    let o = ground(110);
    o += PS('M192,356C196,320 184,290 194,262C200,246 188,232 196,212L206,212C202,232 214,246 208,264C200,290 212,322 210,356Z', '#8a6b4c', '#6b5039');
    o += L('M198,250C184,232 168,226 150,214M204,236C220,220 238,214 252,200M200,222C196,200 204,182 200,160', 3, '#7b5d42');
    let leaves = '';
    for (let i = 0; i < 86; i++) {
      const a = R() * TAU;
      const rr = Math.sqrt(R());
      const x = 200 + Math.cos(a) * rr * 112;
      const y = 172 + Math.sin(a) * rr * 74;
      const cl = ['#8ea486', '#a8b99f', '#728b6b', '#9caf93'][i % 4];
      leaves += G(x, y, R() * 360, `<path d="${petal(17, 3.8)}" fill="${cl}" stroke="${INK}" stroke-width=".6"/>`);
    }
    o += leaves;
    for (let i = 0; i < 9; i++) {
      const x = 130 + R() * 140;
      const y = 140 + R() * 80;
      o += `<ellipse cx="${f(x)}" cy="${f(y)}" rx="4" ry="5.4" fill="#4d3a4f" stroke="${INK}" stroke-width=".8"/><circle cx="${f(x - 1.2)}" cy="${f(y - 2)}" r="1.1" fill="#fff" opacity=".6"/>`;
    }
    o += pot(200, 350, 150, 94, '#d5ccbd', '#b5ab99', '#8f6f52');
    return o;
  }
  function succulents() {
    let o = ground(150);
    // echeveria
    let e = '';
    [[8, 26, 9, 0], [7, 19, 8, 18], [6, 12, 6, 6]].forEach(([n, l, w, off], ring) => {
      for (let k = 0; k < n; k++) e += G(0, 0, off + k * (360 / n), PS(petal(l, w), ['#9fbfb0', '#b2cdbd', '#c7dccd'][ring], '#7c9e8e', 1));
    });
    o += G(108, 330, 0, `<g transform="scale(1 .62)">${e}</g>`, 1.15);
    o += pot(108, 336, 86, 84, '#c8714c', '#a55538');
    // barrel cactus
    o += PS('M262,338C236,336 230,290 240,262C250,236 286,236 296,262C306,290 300,336 274,338Z', '#6f9a5e', '#507a43');
    o += L('M268,244L268,336M252,250C246,280 248,316 256,334M284,250C290,280 288,316 280,334', 1.2, INK, 0.6);
    let sp = '';
    for (let y = 256; y < 330; y += 13) sp += `M268,${y}l-3,-3M268,${y}l3,-3M254,${y + 5}l-3,-2M282,${y + 5}l3,-2`;
    o += L(sp, 0.9, '#f4efe2');
    o += G(268, 244, 0, PS(scallop(0, -4, 8, 6, 0.3, 4), '#f19ab4', '#cf6f90', 1) + `<circle cy="-4" r="2.4" fill="#f6d36b"/>`);
    o += pot(270, 336, 92, 84, '#f3ede3', '#d9cdb9', '#a9492b');
    // aloe in the middle, back
    let al = '';
    [[-50, 70], [-28, 86], [-8, 96], [14, 92], [34, 84], [54, 66]].forEach(([a, l]) => { al += G(0, 0, a, PS(petal(l, 8), '#7fa070', '#5b7c4e', 1.1) + L(`M-3,-12l-3,-2M3,-22l3,-2M-3,-34l-3,-2M3,-46l3,-2`, 0.9, '#e9e2c9')); });
    o = o.replace(ground(150), ground(150) + G(190, 316, 0, al, 0.9));
    o += pot(190, 330, 84, 112, '#a9bb9c', '#879b7b', '#f5efe4');
    return o;
  }
  function monstera() {
    let o = ground(120);
    const lf = (x, y, a, s, tone) => {
      let g = '<g transform="translate(0 -104) scale(1 -1)">' + PS('M0,0C-30,-5 -56,-34 -50,-70C-46,-100 -16,-116 0,-104C16,-116 46,-100 50,-70C56,-34 30,-5 0,0Z', tone, '#2f5230');
      g += L('M0,0L0,-102', 1.4, '#a7c28e', 0.9);
      g += L('M-49,-58L-24,-50M-50,-82L-22,-70M-34,-24L-14,-30M49,-58L24,-50M50,-82L22,-70M34,-24L14,-30', 3.2, '#f4ecdf');
      g += L('M-49,-58L-24,-50M-50,-82L-22,-70M-34,-24L-14,-30M49,-58L24,-50M50,-82L22,-70M34,-24L14,-30', 0.8, INK, 0.7);
      g += `<ellipse cx="-16" cy="-86" rx="4" ry="6" fill="#f4ecdf" stroke="${INK}" stroke-width=".8"/><ellipse cx="17" cy="-40" rx="4" ry="6" fill="#f4ecdf" stroke="${INK}" stroke-width=".8"/></g>`;
      return G(x, y, a, g, s);
    };
    o += L('M196,352C186,300 150,260 128,232M200,352C200,290 206,220 210,170M204,352C224,300 256,270 282,246M198,352C190,320 170,300 150,300', 3.2, '#5e7e4d');
    o += lf(128, 236, -38, 0.95, '#4c7a49') + lf(282, 250, 36, 0.92, '#4f7f4b') + lf(210, 176, 4, 1.05, '#5a8a52') + lf(150, 304, -70, 0.66, '#5a8a52');
    o += pot(200, 350, 150, 94, '#4b403a', '#2f2723', '#c99b45');
    return o;
  }
  const headAt = (type, x, y, s = 1, a = 0) => `<use href="#fh-${type}" transform="translate(${f(x)} ${f(y)}) rotate(${a}) scale(${s})"/>`;
  function hatbox() {
    let o = ground(130);
    o += PS('M92,300L92,404C92,440 308,440 308,404L308,300Z', '#a7b99a', '#859978');
    o += P('M92,300C92,336 308,336 308,300', 'none', 1.2) + L('M184,334L184,436M216,334L216,436', 7, '#c99b45') + L('M184,334L184,436M216,334L216,436', 1, INK, 0.5);
    let top = '';
    [['eucalyptus', 104, 312, 1.3, -60], ['eucalyptus', 296, 312, 1.3, 60], ['eucalyptus', 160, 300, 1.2, -20], ['gyp', 248, 304, 1.3, 20],
      ['rose-white', 130, 318, 1.45, -16], ['desert', 268, 318, 1.4, 14], ['rose-blush', 200, 300, 1.6, 0], ['rose-white', 236, 320, 1.4, 8],
      ['jasmine', 158, 326, 1.3, -10], ['rose-blush', 168, 318, 1.4, -6], ['ranunculus', 298, 326, 1.2, 20]].forEach(([t, x, y, s, a]) => { top += headAt(t, x, y + 8, s, a); });
    o += PS('M92,300C92,264 308,264 308,300C308,336 92,336 92,300Z', '#b8c9aa', '#859978') + top;
    o += L('M300,372C318,382 326,392 330,404', 1.2, INK) + G(336, 418, 8, P('M-16,-14h32v34h-32Z', '#f8f1e2', 1.2) + L('M6,-4C-2,-6 -6,2 -4,8C-1,13 7,14 10,8C4,10 0,6 1,1C2,-3 4,-4 6,-4Z', 1.2, '#a9492b') + `<path d="M6,-4C-2,-6 -6,2 -4,8C-1,13 7,14 10,8C4,10 0,6 1,1C2,-3 4,-4 6,-4Z" fill="#c99b45"/>`);
    return o;
  }
  function babybox() {
    let o = ground(130);
    let top = '';
    [['gyp', 136, 262, 1.5, -24], ['gyp', 262, 262, 1.5, 24], ['rose-white', 158, 268, 1.5, -10], ['ranunculus', 226, 262, 1.6, 8], ['rose-blush', 196, 256, 1.5, 0], ['gyp', 200, 246, 1.3, 0], ['peony', 252, 280, 1.3, 16]].forEach(([t, x, y, s, a]) => { top += headAt(t, x, y + 12, s, a); });
    o += top;
    // bunny
    o += G(132, 258, -8, PS('M-12,0C-16,-20 -14,-46 -8,-48C-2,-46 -2,-20 -4,0Z', '#fbf3e6', '#e3d3bc', 1.2) + PS('M4,0C4,-20 6,-46 12,-48C18,-46 18,-20 12,0Z', '#fbf3e6', '#e3d3bc', 1.2) + PS(blob(0, 14, 22, 19, 9, 0.04, 3), '#fbf3e6', '#e3d3bc') + `<circle cx="-7" cy="12" r="2" fill="${INK}"/><circle cx="7" cy="12" r="2" fill="${INK}"/><path d="M-2,19q2,2 4,0" fill="none" stroke="${INK}" stroke-width="1.1"/><circle cx="-12" cy="19" r="3.4" fill="#f2b6a8" opacity=".7"/><circle cx="12" cy="19" r="3.4" fill="#f2b6a8" opacity=".7"/>`);
    o += PS('M96,290h208v128h-208Z', '#bcd3dc', '#93b0bb') + L('M200,290v128', 9, '#efb6a6') + L('M200,290v128', 1, INK, 0.5);
    o += PS('M88,276h224v24h-224Z', '#cfe0e6', '#93b0bb');
    o += L('M120,330l4,8l9,1l-7,6l2,9l-8,-5l-8,5l2,-9l-7,-6l9,-1Z', 1.1, '#c99b45') + L('M272,372l3,6l7,1l-5,4l1,7l-6,-4l-6,4l1,-7l-5,-4l7,-1Z', 1.1, '#c99b45');
    o += `<path d="M186,276C176,262 166,262 168,270C170,278 182,278 194,278M214,276C224,262 234,262 232,270C230,278 218,278 206,278" fill="#efb6a6" stroke="${INK}" stroke-width="1.2"/>`;
    return o;
  }
  function chocbox() {
    let o = ground(140);
    o += PS('M70,250h176v176h-176Z', '#efc3b6', '#d79c8b');
    let heads = '';
    const pts = [[98, 282], [128, 270], [158, 282], [188, 270], [218, 282], [92, 314], [124, 306], [158, 316], [192, 306], [224, 314], [102, 346], [138, 340], [176, 346], [212, 340], [118, 376], [158, 372], [198, 376], [138, 402], [178, 402]];
    pts.forEach(([x, y], i) => { heads += headAt(i % 5 === 3 ? 'gyp' : 'rose-red', x, y + 14, 1.15, (i * 23) % 30 - 15); });
    o += `<g>${heads}</g>`;
    o += L('M70,250h176v176h-176Z', 1.3);
    o += PS('M246,344h96v82h-96Z', '#6b3f2a', '#4a2a1b') + P('M240,330h108v16h-108Z', '#7d4a31', 1.2);
    let tr = '';
    [[268, 368], [294, 368], [320, 368], [268, 398], [294, 398], [320, 398]].forEach(([x, y], i) => { tr += C(x, y, 10, i % 2 ? '#a86a43' : '#5a3322', 1.1) + L(`M${x - 5},${y - 2}q5,-4 10,0`, 1, '#e8c9a8', 0.8); });
    o += tr + L('M158,250v176', 6, '#c99b45');
    return o;
  }
  function datestray() {
    let o = ground(160);
    o += PS('M50,360C50,330 350,330 350,360C350,394 50,394 50,360Z', '#d6a84f', '#a77c2e');
    o += P('M66,358C66,338 334,338 334,358C334,380 66,380 66,358Z', '#e7c06e', 1.1);
    o += L('M80,360C130,372 270,372 320,360', 1, INK, 0.3);
    let d = '';
    const R = rng(9);
    for (let i = 0; i < 16; i++) {
      const x = 104 + (i % 8) * 24 + (i > 7 ? 12 : 0);
      const y = 350 + (i > 7 ? 12 : 0) + (R() - 0.5) * 3;
      d += `<ellipse cx="${x}" cy="${f(y)}" rx="11" ry="6.4" fill="${i % 3 ? '#6e3a1f' : '#5a2d17'}" stroke="${INK}" stroke-width="1" transform="rotate(${f((R() - 0.5) * 30)} ${x} ${f(y)})"/><path d="M${x - 5},${f(y - 2)}q5,-3 9,0" stroke="#b7774c" stroke-width="1" fill="none"/>`;
    }
    o += d;
    // small bowl with jasmine
    o += PS('M248,300C248,330 316,330 316,300Z', '#f5efe6', '#d9cdb9') + P('M244,300h76', 'none', 1.3);
    o += headAt('jasmine', 268, 300, 1.4, -14) + headAt('jasmine', 296, 302, 1.4, 16) + headAt('jasmine', 120, 340, 1.3, -40) + headAt('rose-white', 92, 342, 1.2, -20);
    // lantern
    o += G(150, 300, 0, P('M-14,-30h28l6,10v34h-40v-34Z', '#c99b45', 1.2) + P('M-8,-20h16v28h-16Z', '#fbe4a6', 1) + `<circle cy="-36" r="5" fill="none" stroke="${INK}" stroke-width="1.3"/>` + L('M0,-14v14', 2, '#f19a4a'));
    return o;
  }
  const ART = { snake, orchid, olive, succulents, monstera, hatbox, babybox, chocbox, datestray };
  const artCache = {};
  const ZOOM = { datestray: [1.3, 200, 420], babybox: [1.15, 200, 440], chocbox: [1.1, 200, 440], succulents: [1.08, 200, 440] };
  const art = (name, label) => { if (!artCache[name]) { const z = ZOOM[name]; const inner = ART[name](); artCache[name] = z ? `<g transform="translate(${z[1]} ${z[2]}) scale(${z[0]}) translate(${-z[1]} ${-z[2]})">${inner}</g>` : inner; } return wrapSvg(artCache[name], label); };

  /* ---------- sprite: flower heads + paper patterns ---------- */
  function sprite() {
    let defs = '';
    Object.keys(FL).forEach((t) => { defs += `<g id="fh-${t}">${head(t)}</g>`; });
    defs += `<pattern id="pat-speck" width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="4" cy="5" r=".9" fill="#7d5a3a"/><circle cx="15" cy="9" r=".7" fill="#7d5a3a"/><circle cx="9" cy="17" r=".8" fill="#f2dcc0"/><circle cx="19" cy="19" r=".6" fill="#7d5a3a"/></pattern>`;
    defs += `<pattern id="pat-linen" width="8" height="8" patternUnits="userSpaceOnUse"><path d="M0,2h8M0,6h8" stroke="#c9b897" stroke-width=".6" opacity=".7"/><path d="M2,0v8M6,0v8" stroke="#c9b897" stroke-width=".5" opacity=".5"/></pattern>`;
    defs += `<pattern id="pat-news" width="60" height="40" patternUnits="userSpaceOnUse"><path d="M4,6h22M4,11h20M4,16h22M4,21h14M34,6h22M34,11h18M34,16h22M34,21h21M4,30h52M4,35h40" stroke="#8b8172" stroke-width="1.6" opacity=".55"/></pattern>`;
    return `<svg width="0" height="0" style="position:absolute;width:0;height:0;overflow:hidden" aria-hidden="true" focusable="false"><defs>${defs}</defs></svg>`;
  }
  const icon = (type, label) => `<svg viewBox="-30 -50 60 62" ${label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"'} focusable="false"><use href="#fh-${type}"/></svg>`;

  /* ---------- the live bouquet ---------- */
  const NS = 'http://www.w3.org/2000/svg';
  const el = (tag, attrs) => { const e = document.createElementNS(NS, tag); if (attrs) for (const k in attrs) e.setAttribute(k, attrs[k]); return e; };
  const reduceMQ = window.matchMedia ? matchMedia('(prefers-reduced-motion: reduce)') : { matches: false, addEventListener() {} };
  let uid = 0;

  class Bouquet {
    constructor(svg, o = {}) {
      this.svg = svg;
      this.o = o;
      this.size = o.size || 'grand';
      this.wrap = o.wrap || 'kraft';
      this.ribbon = o.ribbon || 'blush';
      this.seed = o.seed || 3;
      this.stems = [];
      this.S = SIZES[this.size].S;
      this.vS = 0;
      this.t = Math.random() * 10;
      this.running = false;
      this.visible = true;
      this.wind = 0;
      this.onChange = o.onChange || (() => {});
      svg.setAttribute('viewBox', '0 0 400 480');
      svg.innerHTML = `<ellipse cx="200" cy="446" rx="96" ry="12" fill="rgba(59,44,34,.12)"/><g class="bq"><g class="wb"></g><g class="lows" fill="none" stroke="${STEM}" stroke-width="2.4" stroke-linecap="round"></g><g class="stems"></g><g class="wf"></g><g class="rb"></g></g>`;
      this.bq = svg.querySelector('.bq');
      this.gStems = svg.querySelector('.stems');
      this.gLows = svg.querySelector('.lows');
      this.byEl = new Map();
      this.paintWrap();
      this.bq.setAttribute('transform', bqT(this.S));
      if ('IntersectionObserver' in window) {
        new IntersectionObserver((es) => { this.visible = es[0].isIntersecting; if (this.visible) this.kick(); }, { rootMargin: '80px' }).observe(svg);
      }
      document.addEventListener('visibilitychange', () => { if (!document.hidden) this.kick(); });
      reduceMQ.addEventListener && reduceMQ.addEventListener('change', () => this.kick());
      if (o.interactive) this.bindDrag();
      if (o.wind) this.bindWind(o.wind);
    }
    get count() { return this.stems.filter((s) => !s.dying).length; }
    paintWrap() {
      this.svg.querySelector('.wb').innerHTML = wrapBack(this.wrap);
      this.svg.querySelector('.wf').innerHTML = wrapFront(this.wrap);
      this.svg.querySelector('.rb').innerHTML = ribbonSVG(this.ribbon);
    }
    setWrap(w) { this.wrap = w; this.paintWrap(); this.onChange('wrap'); }
    setRibbon(r) { this.ribbon = r; this.svg.querySelector('.rb').innerHTML = ribbonSVG(r); this.onChange('ribbon'); }
    setSize(sz) { this.size = sz; this.arrange(); this.onChange('size'); }
    makeStem(type, instant) {
      const s = { id: ++uid, type, ang: (Math.random() - 0.5) * 8, len: 50, va: 0, vl: 0, s: instant ? 1 : 0, vs: 0, ts: 1, ph: Math.random() * TAU, dl: -1 };
      s.el = el('g', { class: 'stem' });
      s.path = el('path', { fill: 'none', stroke: STEM, 'stroke-width': '2.4', 'stroke-linecap': 'round' });
      s.hd = el('g', { class: 'fh' });
      s.hd.append(el('use', { href: `#fh-${type}` }));
      if (this.o.interactive) {
        s.hd.setAttribute('tabindex', '0');
        s.hd.setAttribute('role', 'button');
        s.hd.setAttribute('aria-label', `${FL[type].name}. Drag, or use arrow keys to move. Delete removes it.`);
        s.hd.prepend(el('circle', { class: 'hit', cx: '0', cy: '-17', r: '22' }));
        s.hd.append(el('circle', { class: 'ring', cx: '0', cy: '-17', r: '25' }));
      }
      s.lowEl = el('path');
      s.el.append(s.path, s.hd);
      this.byEl.set(s.hd, s);
      return s;
    }
    add(type, o = {}) {
      if (!FL[type]) return null;
      const s = this.makeStem(type, o.instant);
      this.stems.push(s);
      this.gLows.append(s.lowEl);
      if (!o.batch) { this.arrange(o.instant); this.onChange('add', s); }
      return s;
    }
    setRecipe(recipe, instant) {
      this.stems.forEach((s) => { s.el.remove(); s.lowEl.remove(); });
      this.stems = [];
      this.byEl.clear();
      recipe.forEach(([t, n]) => { for (let i = 0; i < n; i++) this.add(t, { batch: true, instant }); });
      this.arrange(instant);
      if (instant) this.stems.forEach((s) => { s.ang = s.ta; s.len = s.tl; s.s = 1; });
      this.render(0);
      this.onChange('recipe');
    }
    removeStem(s) {
      if (!s || s.dying) return;
      s.dying = true;
      s.ts = 0;
      this.byEl.delete(s.hd);
      s.hd.removeAttribute('tabindex');
      this.arrange();
      this.onChange('remove', s);
      if (reduceMQ.matches) this.reap();
    }
    removeType(type) {
      const list = this.stems.filter((s) => s.type === type && !s.dying);
      this.removeStem(list[list.length - 1]);
    }
    clear() { this.stems.forEach((s) => { if (!s.dying) { s.dying = true; s.ts = 0; this.byEl.delete(s.hd); } }); this.onChange('clear'); if (reduceMQ.matches) this.reap(); else this.kick(); }
    reap() {
      this.stems = this.stems.filter((s) => { if (s.dying && (s.s < 0.04 || reduceMQ.matches)) { s.el.remove(); s.lowEl.remove(); return false; } return true; });
      this.render(0);
    }
    tidy() { this.stems.forEach((s) => { s.pinned = false; }); this.seed++; this.arrange(); this.onChange('tidy'); }
    arrange(instant) {
      arrange(this.stems, this.size, this.seed);
      drawOrder(this.stems.filter((s) => !s.dying)).forEach((s) => this.gStems.append(s.el));
      if (instant) this.stems.forEach((s) => { s.ang = s.ta; s.len = s.tl; });
      this.kick();
    }
    counts() {
      const c = {};
      this.stems.forEach((s) => { if (!s.dying) c[s.type] = (c[s.type] || 0) + 1; });
      return c;
    }
    snapshot(label) {
      const stems = this.stems.filter((s) => !s.dying).map((s) => ({ type: s.type, ta: s.ta, tl: s.tl, bend: s.bend, low: s.low }));
      return wrapSvg(bouquetInner(stems, { size: this.size, wrap: this.wrap, ribbon: this.ribbon }), label, BQVB);
    }
    kick() {
      if (reduceMQ.matches) {
        this.stems.forEach((s) => { s.ang = s.ta; s.len = s.tl; s.s = s.ts; s.va = s.vl = s.vs = 0; });
        this.S = SIZES[this.size].S;
        this.reap();
        return;
      }
      if (this.running || !this.visible || document.hidden) return;
      this.running = true;
      this.last = performance.now();
      requestAnimationFrame((t) => this.tick(t));
    }
    tick(now) {
      if (!this.visible || document.hidden || reduceMQ.matches) { this.running = false; if (reduceMQ.matches) this.kick(); return; }
      const dt = Math.min(0.033, Math.max(0.001, (now - this.last) / 1000));
      this.last = now;
      this.render(dt);
      requestAnimationFrame((t) => this.tick(t));
    }
    render(dt) {
      this.t += dt;
      const red = reduceMQ.matches;
      // size spring
      const tS = SIZES[this.size].S;
      if (dt && Math.abs(tS - this.S) + Math.abs(this.vS) > 0.0004) {
        this.vS += ((tS - this.S) * 120 - this.vS * 16) * dt;
        this.S += this.vS * dt;
        this.bq.setAttribute('transform', bqT(this.S));
      } else if (!dt) { this.S = tS; this.bq.setAttribute('transform', bqT(this.S)); }
      this.wind *= 0.92;
      let dead = false;
      for (const s of this.stems) {
        if (dt) {
          if (this.drag && this.drag.s === s) {
            s.va += ((s.ta - s.ang) * 260 - s.va * 22) * dt;
            s.vl += ((s.tl - s.len) * 260 - s.vl * 22) * dt;
          } else {
            s.va += ((s.ta - s.ang) * 70 - s.va * 9) * dt;
            s.vl += ((s.tl - s.len) * 60 - s.vl * 10) * dt;
          }
          s.vs += ((s.ts - s.s) * 150 - s.vs * 13) * dt;
          s.ang += s.va * dt;
          s.len += s.vl * dt;
          s.s = Math.max(0, s.s + s.vs * dt);
          if (s.dying && s.s < 0.04) dead = true;
        }
        const sway = red ? 0 : Math.sin(this.t * 1.15 + s.ph) * 1.3 * (s.len / 170) + Math.sin(this.t * 0.47 + s.ph * 2) * 0.7;
        const disp = s.ang + sway;
        s.el.setAttribute('transform', `translate(${TX} ${TY}) rotate(${f2(disp)})`);
        if (Math.abs(s.len - s.dl) > 0.05) { s.path.setAttribute('d', stemD(s.len, s.bend)); s.dl = s.len; }
        s.hd.setAttribute('transform', `translate(0 ${f2(-s.len)}) rotate(${f2(-disp * 0.3 + sway * 1.4)}) scale(${f2(Math.max(0.001, s.s) * HS)})`);
        s.lowEl.setAttribute('d', lowD(s.ang, s.len, s.low));
      }
      if (dead) this.reap();
    }
    local(e) {
      const pt = this.svg.createSVGPoint();
      pt.x = e.clientX;
      pt.y = e.clientY;
      const m = this.bq.getScreenCTM();
      return m ? pt.matrixTransform(m.inverse()) : { x: TX, y: TY - 150 };
    }
    aim(s, p) {
      s.ta = clamp((Math.atan2(p.x - TX, TY - p.y) * 180) / Math.PI, -72, 72);
      s.tl = clamp(Math.hypot(p.x - TX, p.y - TY) - 14, 84, 222);
    }
    bindDrag() {
      const svg = this.svg;
      svg.addEventListener('pointerdown', (e) => {
        const hd = e.target.closest && e.target.closest('.fh');
        const s = hd && this.byEl.get(hd);
        if (!s) return;
        e.preventDefault();
        try { hd.setPointerCapture(e.pointerId); } catch (_) { /* fine */ }
        this.drag = { s, id: e.pointerId };
        s.pinned = true;
        this.gStems.append(s.el);
        svg.classList.add('is-dragging');
        hd.focus({ preventScroll: true });
        this.kick();
      });
      svg.addEventListener('pointermove', (e) => {
        if (!this.drag || this.drag.id !== e.pointerId) return;
        this.aim(this.drag.s, this.local(e));
        if (reduceMQ.matches) this.kick();
      }, { passive: true });
      const end = (e) => {
        if (!this.drag || this.drag.id !== e.pointerId) return;
        const s = this.drag.s;
        this.drag = null;
        svg.classList.remove('is-dragging');
        this.onChange('move', s);
      };
      svg.addEventListener('pointerup', end);
      svg.addEventListener('pointercancel', end);
      svg.addEventListener('keydown', (e) => {
        const s = this.byEl.get(e.target);
        if (!s) return;
        const k = e.key;
        let moved = true;
        if (k === 'ArrowLeft') s.ta = clamp(s.ta - 4, -72, 72);
        else if (k === 'ArrowRight') s.ta = clamp(s.ta + 4, -72, 72);
        else if (k === 'ArrowUp') s.tl = clamp(s.tl + 8, 84, 222);
        else if (k === 'ArrowDown') s.tl = clamp(s.tl - 8, 84, 222);
        else if (k === 'Delete' || k === 'Backspace') {
          e.preventDefault();
          const live = this.stems.filter((x) => !x.dying);
          const i = live.indexOf(s);
          this.removeStem(s);
          const next = live[i + 1] || live[i - 1];
          if (next && next !== s) next.hd.focus({ preventScroll: true });
          else this.onChange('focus-out');
          return;
        } else moved = false;
        if (moved) { e.preventDefault(); s.pinned = true; this.kick(); this.onChange('move', s); }
      });
    }
    bindWind(area) {
      let lx = null;
      let lt = 0;
      area.addEventListener('pointermove', (e) => {
        if (reduceMQ.matches || e.pointerType === 'touch') return;
        const p = this.local(e);
        const now = performance.now();
        if (lx !== null && now - lt < 120) {
          const vx = clamp((p.x - lx) / Math.max(8, now - lt), -3, 3);
          for (const s of this.stems) {
            const hx = TX + Math.sin((s.ang * Math.PI) / 180) * s.len;
            const hy = TY - Math.cos((s.ang * Math.PI) / 180) * s.len;
            const d = Math.hypot(hx - p.x, hy - p.y);
            if (d < 110) s.va += vx * 26 * (1 - d / 110);
          }
          this.kick();
        }
        lx = p.x;
        lt = now;
      }, { passive: true });
      area.addEventListener('pointerleave', () => { lx = null; }, { passive: true });
    }
  }

  window.Flora = { FL, WRAPS, RIBBONS, SIZES, sprite, icon, bouquetSVG, art, Bouquet, VASE, rng, reduceMQ };
})();
