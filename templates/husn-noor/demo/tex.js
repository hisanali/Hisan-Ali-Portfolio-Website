// Husn Al Noor: textures painted in code. Sarooj plaster, gravel, teak, palm fronds, the woven ceiling and the gallery rug.
import { THREE, ctex, pix, noise2, rng, clamp } from '/templates/husn-noor/demo/kit.js';

const cache = {};
const once = (k, f) => cache[k] || (cache[k] = f());
const S = (v) => clamp(Math.round(v), 0, 255);

// Hand-laid lime and sarooj plaster: soft trowel waves, re-plastered patches, rain streaks, small pits.
export const plaster = (tone = [206, 170, 128], key = 'p') => once('plaster' + key, () => {
  const n = noise2(11), m = noise2(23), q = noise2(37), R = 512, h = new Float32Array(R * R), col = [];
  const r = rng(5), pits = [];
  for (let i = 0; i < 140; i++) pits.push([r() * R, r() * R, 0.5 + r() * 1.1]);
  for (let j = 0; j < R; j++) for (let i = 0; i < R; i++) {
    const u = i / R, v = j / R;
    const low = n.fbm(u, v, 4, 4), mid = m.fbm(u, v, 16, 3), patch = q.fbm(u, v, 3, 3);
    const streak = Math.pow(m(u * 48, v * 3, 48), 3) * 0.6 * (0.6 + low);
    const pa = clamp((patch - 0.55) * 7, 0, 1);
    h[j * R + i] = 0.5 + (low - 0.5) * 0.7 + (mid - 0.5) * 0.35 + pa * 0.06;
    const k = 0.9 + (low - 0.5) * 0.22 + (mid - 0.5) * 0.08 + pa * 0.07 - streak * 0.1;
    col.push(k, pa);
  }
  const map = ctex(R, R, (x) => {
    pix(x, R, R, (u, v, i, j) => { const o = (j * R + i) * 2, k = col[o], pa = col[o + 1]; return [S(tone[0] * k + pa * 6), S(tone[1] * k + pa * 4), S(tone[2] * k)]; });
    pits.forEach(([px, py, s]) => { x.fillStyle = 'rgba(90,60,35,.12)'; x.beginPath(); x.arc(px, py, s, 0, 7); x.fill(); });
  });
  const bump = ctex(R, R, (x) => {
    pix(x, R, R, (u, v, i, j) => { const g = S(h[j * R + i] * 255); return [g, g, g]; });
    pits.forEach(([px, py, s]) => { x.fillStyle = 'rgba(0,0,0,.35)'; x.beginPath(); x.arc(px, py, s, 0, 7); x.fill(); });
  }, { srgb: false });
  [map, bump].forEach((t) => t.repeat.set(0.25, 0.25));
  return { map, bump };
});

// Desert gravel: sand with scattered pebbles of a few tones.
export const gravel = () => once('gravel', () => {
  const n = noise2(91), R = 512, r = rng(17);
  const peb = [];
  for (let i = 0; i < 2600; i++) {
    const t = r();
    peb.push([r() * R, r() * R, 1 + Math.pow(r(), 2.2) * 6.5, r() * Math.PI, t < 0.4 ? [150, 118, 88] : t < 0.7 ? [178, 146, 108] : t < 0.85 ? [120, 96, 80] : [196, 170, 134]]);
  }
  const draw = (x, bump) => {
    pix(x, R, R, (u, v) => { const k = n.fbm(u, v, 8, 4); if (bump) { const g = S(110 + k * 60); return [g, g, g]; } return [S(196 * (0.86 + k * 0.24)), S(162 * (0.86 + k * 0.24)), S(118 * (0.86 + k * 0.22))]; });
    peb.forEach(([px, py, s, a, c]) => {
      for (let ox = -R; ox <= R; ox += R) for (let oy = -R; oy <= R; oy += R) {
        if (px + ox < -10 || px + ox > R + 10 || py + oy < -10 || py + oy > R + 10) continue;
        x.save(); x.translate(px + ox, py + oy); x.rotate(a);
        if (bump) { const g = x.createRadialGradient(0, -s * 0.2, 0, 0, 0, s); g.addColorStop(0, 'rgba(255,255,255,.9)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; } else { x.fillStyle = `rgb(${c[0]},${c[1]},${c[2]})`; }
        x.beginPath(); x.ellipse(0, 0, s, s * 0.72, 0, 0, 7); x.fill();
        if (!bump) { x.fillStyle = 'rgba(255,240,215,.18)'; x.beginPath(); x.ellipse(-s * 0.2, -s * 0.25, s * 0.5, s * 0.3, 0, 0, 7); x.fill(); }
        x.restore();
      }
    });
  };
  const map = ctex(R, R, (x) => draw(x, false)), bump = ctex(R, R, (x) => draw(x, true), { srgb: false });
  [map, bump].forEach((t) => t.repeat.set(1 / 3, 1 / 3));
  return { map, bump };
});

// Old teak: vertical planks with a long grain.
export const teak = () => once('teak', () => {
  const n = noise2(61), R = 256;
  const map = ctex(R, R * 2, (x, w, h) => pix(x, w, h, (u, v) => {
    const plank = Math.floor(u * 4), pu = u * 4 - plank, g = n((u * 40) + plank * 7, v * 3, 40) * 0.6 + n(u * 160, v * 12, 160) * 0.4;
    const seam = pu < 0.03 || pu > 0.97 ? 0.62 : 1, k = (0.78 + g * 0.3 + (plank % 2) * 0.05) * seam;
    return [S(112 * k), S(72 * k), S(44 * k)];
  }));
  map.repeat.set(1, 0.5);
  return map;
});

// The carved leaves of the great gate: a border band, three panels with rosettes, a wicket door outline.
export function doorLeaf(mirror = false) {
  const W = 420, H = 1000, n = noise2(mirror ? 71 : 72);
  const heights = document.createElement('canvas'); heights.width = W; heights.height = H;
  const hx = heights.getContext('2d');
  hx.fillStyle = '#808080'; hx.fillRect(0, 0, W, H);
  const groove = (f) => { hx.save(); f(hx); hx.restore(); };
  const band = 34;
  // raised frame and recessed panels
  hx.fillStyle = '#b0b0b0'; hx.fillRect(0, 0, W, H);
  const panels = [[band, band, W - band * 2, 290], [band, 360, W - band * 2, 300], [band, 700, W - band * 2, 266]];
  panels.forEach(([x, y, w, h]) => {
    hx.fillStyle = '#5a5a5a'; hx.fillRect(x, y, w, h);
    hx.strokeStyle = '#d0d0d0'; hx.lineWidth = 6; hx.strokeRect(x + 12, y + 12, w - 24, h - 24);
  });
  // rope band down the frame
  groove((g) => {
    g.strokeStyle = '#3c3c3c'; g.lineWidth = 3;
    for (let y = 8; y < H; y += 16) { g.beginPath(); g.moveTo(8, y); g.lineTo(26, y + 12); g.stroke(); g.beginPath(); g.moveTo(W - 26, y); g.lineTo(W - 8, y + 12); g.stroke(); }
  });
  // rosettes and leaf scrolls
  const rosette = (cx, cy, r) => {
    hx.save(); hx.translate(cx, cy);
    hx.fillStyle = '#c8c8c8'; hx.beginPath(); hx.arc(0, 0, r, 0, 7); hx.fill();
    for (let k = 0; k < 8; k++) { hx.rotate(Math.PI / 4); hx.fillStyle = '#e6e6e6'; hx.beginPath(); hx.ellipse(r * 0.5, 0, r * 0.42, r * 0.17, 0, 0, 7); hx.fill(); hx.fillStyle = '#404040'; hx.beginPath(); hx.ellipse(r * 0.5, 0, r * 0.26, r * 0.06, 0, 0, 7); hx.fill(); }
    hx.fillStyle = '#f4f4f4'; hx.beginPath(); hx.arc(0, 0, r * 0.2, 0, 7); hx.fill();
    hx.restore();
  };
  rosette(W / 2, 175, 92); rosette(W / 2, 840, 76);
  hx.strokeStyle = '#dadada'; hx.lineWidth = 9; hx.lineCap = 'round';
  for (let k = 0; k < 3; k++) { const y = 420 + k * 82; hx.beginPath(); hx.moveTo(90, y + 40); hx.bezierCurveTo(140, y - 20, 210, y + 70, W / 2, y + 10); hx.bezierCurveTo(W - 140, y - 30, W - 110, y + 60, W - 80, y + 10); hx.stroke(); }
  // wicket door (the small door cut into the big one)
  if (!mirror) { hx.strokeStyle = '#2a2a2a'; hx.lineWidth = 5; hx.strokeRect(70, 640, W - 140, 340); }
  // ink a colour version from the heights
  const hd = hx.getImageData(0, 0, W, H).data;
  const map = ctex(W, H, (x) => pix(x, W, H, (u, v, i, j) => {
    const hv = hd[(j * W + i) * 4] / 255, g = n(u * 18, v * 60, 18) * 0.7 + n(u * 90, v * 220, 90) * 0.3;
    const k = (0.62 + g * 0.35) * (0.72 + hv * 0.5);
    return [S(118 * k), S(76 * k), S(46 * k)];
  }), { repeat: false });
  const bump = new THREE.CanvasTexture(heights); bump.colorSpace = THREE.NoColorSpace;
  if (mirror) { map.wrapS = bump.wrapS = THREE.RepeatWrapping; map.repeat.x = bump.repeat.x = -1; }
  return { map, bump };
}

// Date palm frond: a midrib with leaflets in a V, painted on transparent.
export const frond = () => once('frond', () => ctex(128, 512, (x, w, h) => {
  const r = rng(3);
  x.clearRect(0, 0, w, h);
  for (let j = 18; j < h - 6; j += 5) {
    const t = j / h, len = w * 0.48 * Math.sin(Math.PI * Math.min(1, t * 1.05 + 0.04)) * (0.8 + r() * 0.25);
    const g = 70 + t * 40 + r() * 25;
    x.strokeStyle = `rgb(${S(g * 0.78)},${S(g * 1.0)},${S(g * 0.46)})`; x.lineWidth = 2.2 + (1 - t) * 1.5;
    [-1, 1].forEach((s) => { x.beginPath(); x.moveTo(w / 2, j); x.quadraticCurveTo(w / 2 + s * len * 0.5, j - 12, w / 2 + s * len, j - 24 - r() * 10); x.stroke(); });
  }
  x.strokeStyle = '#7d8a3c'; x.lineWidth = 4; x.beginPath(); x.moveTo(w / 2, 0); x.lineTo(w / 2, h); x.stroke();
}, { repeat: false, aniso: 4 }));

// Palm trunk: diamond pattern of old frond bases.
export const bark = () => once('bark', () => {
  const R = 128;
  const draw = (x, bump) => {
    x.fillStyle = bump ? '#606060' : '#6b5137'; x.fillRect(0, 0, R, R * 2);
    for (let row = -1; row < 9; row++) for (let c = -1; c < 5; c++) {
      const cx = c * 32 + (row % 2 ? 16 : 0), cy = row * 32;
      const g = x.createLinearGradient(0, cy - 16, 0, cy + 16);
      if (bump) { g.addColorStop(0, '#303030'); g.addColorStop(0.75, '#e0e0e0'); g.addColorStop(1, '#404040'); } else { g.addColorStop(0, '#4a3624'); g.addColorStop(0.7, '#9a7a56'); g.addColorStop(1, '#5b4430'); }
      x.fillStyle = g; x.beginPath(); x.moveTo(cx, cy - 16); x.lineTo(cx + 15, cy + 2); x.lineTo(cx, cy + 16); x.lineTo(cx - 15, cy + 2); x.closePath(); x.fill();
    }
  };
  const map = ctex(R, R * 2, (x) => draw(x, false)), bump = ctex(R, R * 2, (x) => draw(x, true), { srgb: false });
  [map, bump].forEach((t) => t.repeat.set(1, 0.6));
  return { map, bump };
});

// Woven palm-rib mat laid over the ceiling beams.
export const mat = () => once('mat', () => {
  const map = ctex(256, 256, (x, w) => {
    x.fillStyle = '#8a6a44'; x.fillRect(0, 0, w, w);
    for (let j = 0; j < 16; j++) for (let i = 0; i < 16; i++) {
      const hz = (i + j) % 2 === 0, g = x.createLinearGradient(i * 16, j * 16, i * 16 + (hz ? 16 : 0), j * 16 + (hz ? 0 : 16));
      g.addColorStop(0, '#9c7b50'); g.addColorStop(0.5, '#c4a272'); g.addColorStop(1, '#8e6d45');
      x.fillStyle = g; x.fillRect(i * 16 + 1, j * 16 + 1, 14, 14);
      x.strokeStyle = 'rgba(70,48,28,.5)'; x.lineWidth = 1;
      for (let k = 4; k < 16; k += 4) { x.beginPath(); if (hz) { x.moveTo(i * 16 + 1, j * 16 + k); x.lineTo(i * 16 + 15, j * 16 + k); } else { x.moveTo(i * 16 + k, j * 16 + 1); x.lineTo(i * 16 + k, j * 16 + 15); } x.stroke(); }
    }
  });
  map.repeat.set(0.8, 0.8);
  return map;
});

// The gallery rug: indigo field, madder border, rows of diamonds.
export const rug = () => once('rug', () => ctex(512, 320, (x, w, h) => {
  x.fillStyle = '#7a2a22'; x.fillRect(0, 0, w, h);
  x.fillStyle = '#e8d6b0'; x.fillRect(14, 14, w - 28, h - 28);
  x.fillStyle = '#26304f'; x.fillRect(22, 22, w - 44, h - 44);
  x.fillStyle = '#9a3328'; x.fillRect(40, 40, w - 80, h - 80);
  x.fillStyle = '#2c3658'; x.fillRect(52, 52, w - 104, h - 104);
  const dia = (cx, cy, s, c) => { x.fillStyle = c; x.beginPath(); x.moveTo(cx, cy - s); x.lineTo(cx + s * 0.7, cy); x.lineTo(cx, cy + s); x.lineTo(cx - s * 0.7, cy); x.closePath(); x.fill(); };
  for (let i = 0; i < 9; i++) { dia(30 + i * 56, 31, 8, '#e8b04a'); dia(30 + i * 56, h - 31, 8, '#e8b04a'); }
  for (let c = 0; c < 4; c++) for (let r2 = 0; r2 < 2; r2++) { const cx = 112 + c * 96, cy = 118 + r2 * 84; dia(cx, cy, 34, '#a73a2c'); dia(cx, cy, 22, '#e9d3a6'); dia(cx, cy, 11, '#2d7a6a'); }
  x.fillStyle = 'rgba(0,0,0,.06)'; for (let k = 0; k < h; k += 3) x.fillRect(0, k, w, 1);
}, { repeat: false }));

// Painted bands for the beams (red, green, black, the old ceiling palette).
export const beamPaint = () => once('beam', () => {
  const t = ctex(64, 256, (x, w, h) => {
    x.fillStyle = '#6e4a2c'; x.fillRect(0, 0, w, h);
    const cols = ['#8e2f24', '#2f5b45', '#1e1a16', '#c79a4a'];
    for (let y = 0; y < h; y += 64) cols.forEach((c, i) => { x.fillStyle = c; x.fillRect(0, y + i * 6 + 6, w, 4); });
    for (let y = 30; y < h; y += 64) { x.fillStyle = '#c79a4a'; for (let i = 0; i < w; i += 16) { x.beginPath(); x.moveTo(i, y); x.lineTo(i + 8, y + 8); x.lineTo(i + 16, y); x.fill(); } }
  });
  t.repeat.set(1, 1.2);
  return t;
});

// The carved fan over the gate: rays from the lintel, a scalloped band and a rosette.
export const tympanum = () => once('tymp', () => {
  const W = 512, H = 300, hc = document.createElement('canvas'); hc.width = W; hc.height = H;
  const x = hc.getContext('2d');
  x.fillStyle = '#707070'; x.fillRect(0, 0, W, H);
  x.save(); x.translate(W / 2, H);
  for (let i = 0; i < 17; i++) { const a = Math.PI + (i + 0.5) * (Math.PI / 17); x.fillStyle = i % 2 ? '#9a9a9a' : '#c8c8c8'; x.beginPath(); x.moveTo(0, 0); x.arc(0, 0, 250, a - 0.07, a + 0.07); x.closePath(); x.fill(); }
  x.fillStyle = '#505050'; x.beginPath(); x.arc(0, 0, 120, Math.PI, 0); x.fill();
  for (let i = 0; i < 9; i++) { const a = Math.PI + (i + 0.5) * (Math.PI / 9); x.fillStyle = '#d8d8d8'; x.beginPath(); x.arc(Math.cos(a) * 100, Math.sin(a) * 100, 16, 0, 7); x.fill(); }
  x.fillStyle = '#e8e8e8'; x.beginPath(); x.arc(0, 0, 58, Math.PI, 0); x.fill(); x.fillStyle = '#606060'; x.beginPath(); x.arc(0, 0, 30, Math.PI, 0); x.fill();
  x.restore();
  const n = noise2(83), hd = x.getImageData(0, 0, W, H).data;
  const map = ctex(W, H, (c) => pix(c, W, H, (u, v, i, j) => { const hv = hd[(j * W + i) * 4] / 255, g = n(u * 20, v * 50, 20); const k = (0.6 + g * 0.35) * (0.7 + hv * 0.55); return [S(118 * k), S(76 * k), S(46 * k)]; }));
  const bump = new THREE.CanvasTexture(hc); bump.colorSpace = THREE.NoColorSpace; bump.wrapS = bump.wrapT = THREE.RepeatWrapping;
  return { map, bump };
});
