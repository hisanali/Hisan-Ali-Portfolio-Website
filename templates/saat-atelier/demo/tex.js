// Saat Atelier: every texture is painted in code: dial, rehaut, movement finishes, leather, stone, engraving.
import { THREE, ctex, rng, clamp } from '/templates/saat-atelier/demo/kit.js';

export const FONT_DISP = '"Gilda Display", Georgia, serif';
export const FONT_SANS = '"Work Sans", Arial, sans-serif';
export const FONT_AR = 'Amiri, "Noto Naskh Arabic", serif';

// Height canvas to tangent-space normal map.
export function normalFrom(src, strength = 2, wrap = true) {
  const w = src.width, h = src.height, d = src.getContext('2d').getImageData(0, 0, w, h).data;
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const x = c.getContext('2d'), out = x.createImageData(w, h), o = out.data;
  const H = (i, j) => { if (wrap) { i = (i + w) % w; j = (j + h) % h; } else { i = clamp(i, 0, w - 1); j = clamp(j, 0, h - 1); } return d[(j * w + i) * 4] / 255; };
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const dx = (H(i + 1, j) - H(i - 1, j)) * strength, dy = (H(i, j + 1) - H(i, j - 1)) * strength;
    const l = Math.hypot(dx, dy, 1), k = (j * w + i) * 4;
    o[k] = (-dx / l * 0.5 + 0.5) * 255; o[k + 1] = (dy / l * 0.5 + 0.5) * 255; o[k + 2] = (1 / l * 0.5 + 0.5) * 255; o[k + 3] = 255;
  }
  x.putImageData(out, 0, 0);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.NoColorSpace; t.anisotropy = 8;
  if (wrap) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}
function noiseCanvas(w, h, seed, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h, rng(seed)); return c;
}
const asTex = (c, srgb = true, rep) => {
  const t = new THREE.CanvasTexture(c); t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.anisotropy = 8;
  t.wrapS = t.wrapT = THREE.RepeatWrapping; if (rep) t.repeat.set(rep[0], rep[1]); return t;
};

/* ---------- direction maps for brushed and sunray finishes (anisotropy) ---------- */
// mode 'radial' or 'tangent'. UV 0..1 across a disc centred at 0.5.
export function dirMap(mode = 'tangent', size = 256) {
  const c = document.createElement('canvas'); c.width = c.height = size;
  const x = c.getContext('2d'), im = x.createImageData(size, size), o = im.data;
  for (let j = 0; j < size; j++) for (let i = 0; i < size; i++) {
    let dx = (i + 0.5) / size - 0.5, dy = 0.5 - (j + 0.5) / size; const l = Math.hypot(dx, dy) || 1; dx /= l; dy /= l;
    if (mode === 'tangent') { const t = dx; dx = -dy; dy = t; }
    const k = (j * size + i) * 4; o[k] = (dx * 0.5 + 0.5) * 255; o[k + 1] = (dy * 0.5 + 0.5) * 255; o[k + 2] = 255; o[k + 3] = 255;
  }
  x.putImageData(im, 0, 0);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.NoColorSpace; t.generateMipmaps = false; t.minFilter = THREE.LinearFilter;
  return t;
}

/* ---------- movement finishes ---------- */
// Côtes de Genève: parallel waves, 1 texture = 12 mm.
export function cotes() {
  const S = 512, per = S / 6;
  const col = noiseCanvas(S, S, 7, (x, w, h, r) => {
    for (let i = -1; i < 8; i++) {
      for (let y = 0; y < h; y += 2) {
        const bow = Math.sin((y / h) * Math.PI * 2) * 4;
        const g = x.createLinearGradient(i * per + bow, 0, (i + 1) * per + bow, 0);
        g.addColorStop(0, '#6e737a'); g.addColorStop(0.2, '#c9cdd2'); g.addColorStop(0.5, '#f2f3f5'); g.addColorStop(0.8, '#b5bac0'); g.addColorStop(1, '#62676e');
        x.fillStyle = g; x.fillRect(i * per + bow, y, per, 2);
      }
    }
    x.globalAlpha = 0.06; for (let k = 0; k < 3000; k++) { x.fillStyle = r() > 0.5 ? '#fff' : '#000'; x.fillRect(r() * w, r() * h, 1, 3); }
  });
  const rough = noiseCanvas(S, S, 8, (x, w, h) => {
    for (let i = 0; i < 6; i++) {
      const g = x.createLinearGradient(i * per, 0, (i + 1) * per, 0);
      g.addColorStop(0, '#d0d0d0'); g.addColorStop(0.5, '#6a6a6a'); g.addColorStop(1, '#d0d0d0');
      x.fillStyle = g; x.fillRect(i * per, 0, per, h);
    }
  });
  const map = asTex(col, true, [1 / 12, 1 / 12]), rm = asTex(rough, false, [1 / 12, 1 / 12]);
  map.rotation = rm.rotation = 0.42;
  return { map, rough: rm };
}
// Perlage: overlapping swirled circles, 1 texture = 4 mm.
export function perlage() {
  const S = 256, n = 6, step = S / n, rad = step * 0.82;
  const col = noiseCanvas(S, S, 3, (x) => {
    x.fillStyle = '#b9bcc0'; x.fillRect(0, 0, S, S);
    for (let row = -1; row <= n; row++) for (let i = -1; i <= n; i++) {
      const cx = i * step + (row % 2 ? step / 2 : 0), cy = row * step;
      let g;
      if (x.createConicGradient) {
        g = x.createConicGradient((row * 1.3 + i) % 6, cx, cy);
        g.addColorStop(0, '#f3f4f5'); g.addColorStop(0.25, '#a6aab0'); g.addColorStop(0.5, '#e4e6e8'); g.addColorStop(0.75, '#9a9ea4'); g.addColorStop(1, '#f3f4f5');
      } else { g = x.createRadialGradient(cx, cy, 0, cx, cy, rad); g.addColorStop(0, '#eceef0'); g.addColorStop(1, '#a4a8ae'); }
      x.fillStyle = g; x.beginPath(); x.arc(cx, cy, rad, 0, Math.PI * 2); x.fill();
      x.strokeStyle = 'rgba(60,64,70,.35)'; x.lineWidth = 1; x.stroke();
    }
  });
  return { map: asTex(col, true, [1 / 4, 1 / 4]) };
}
// Circular graining ("soleil") colour for wheels and the ratchet: faint concentric rings.
export function soleil(tint = '#d9b56c') {
  return ctex(512, 512, (x, w) => {
    x.fillStyle = tint; x.fillRect(0, 0, w, w);
    for (let r = 4; r < w * 0.72; r += 3) { x.strokeStyle = `rgba(${r % 2 ? '255,255,255' : '0,0,0'},.05)`; x.lineWidth = 1.5; x.beginPath(); x.arc(w / 2, w / 2, r, 0, Math.PI * 2); x.stroke(); }
  });
}

/* ---------- leather, suede and stone ---------- */
export function leather(color, kind = 'leather', plain = false) {
  const W = 256, H = 512, suede = kind === 'suede';
  const height = noiseCanvas(W, H, suede ? 21 : 11, (x, w, h, r) => {
    x.fillStyle = '#808080'; x.fillRect(0, 0, w, h);
    const n = suede ? 9000 : 5000;
    for (let i = 0; i < n; i++) {
      const v = Math.floor(r() * 50 + (suede ? 95 : 103)); x.fillStyle = `rgb(${v},${v},${v})`;
      const s = suede ? 1 + r() * 1.5 : 0.8 + r() * 1.5;
      x.beginPath(); x.ellipse(r() * w, r() * h, s, s * (0.6 + r() * 0.6), r() * 3, 0, Math.PI * 2); x.fill();
    }
    if (!suede) { x.strokeStyle = 'rgba(60,60,60,.35)'; x.lineWidth = 0.8; for (let i = 0; i < 200; i++) { x.beginPath(); const a = r() * w, b = r() * h; x.moveTo(a, b); x.lineTo(a + (r() - 0.5) * 14, b + (r() - 0.5) * 14); x.stroke(); } }
  });
  const col = noiseCanvas(W, H, 5, (x, w, h, r) => {
    x.fillStyle = color; x.fillRect(0, 0, w, h);
    x.globalAlpha = suede ? 0.22 : 0.16; x.drawImage(height, 0, 0); x.globalAlpha = 1;
    x.globalCompositeOperation = 'multiply'; x.globalAlpha = 0.25; x.drawImage(height, 0, 0); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over';
    if (plain) return;
    // painted edges at u .40-.50 and .90-1.0, stitches on the top face near both edges
    const edge = (u0, u1) => { x.fillStyle = 'rgba(12,8,6,.82)'; x.fillRect(u0 * w, 0, (u1 - u0) * w, h); };
    edge(0.405, 0.495); edge(0.905, 0.995);
    const stitch = (u) => { for (let y = 0; y < h; y += 16) { x.fillStyle = suede ? '#e9dcc4' : '#e6d7bd'; x.globalAlpha = 0.92; x.fillRect(u * w - 2, y + 2, 4, 10); x.globalAlpha = 1; x.fillStyle = 'rgba(0,0,0,.3)'; x.fillRect(u * w - 2, y + 12, 4, 2); } };
    stitch(0.045); stitch(0.355);
  });
  const rough = noiseCanvas(W, H, 9, (x, w, h) => { x.fillStyle = suede ? '#f2f2f2' : '#9c9c9c'; x.fillRect(0, 0, w, h); x.globalAlpha = 0.16; x.drawImage(height, 0, 0); x.globalAlpha = 1; if (plain) return; x.fillStyle = '#5a5a5a'; x.fillRect(0.405 * w, 0, 0.09 * w, h); x.fillRect(0.905 * w, 0, 0.09 * w, h); });
  return { map: asTex(col), normalMap: normalFrom(height, suede ? 0.8 : 0.75), roughnessMap: asTex(rough, false) };
}
export function stone() {
  const S = 1024;
  const h = noiseCanvas(S, S, 41, (x, w, hh, r) => {
    x.fillStyle = '#7f7f7f'; x.fillRect(0, 0, w, hh);
    for (let i = 0; i < 14000; i++) { const v = 100 + r() * 60; x.fillStyle = `rgba(${v},${v},${v},.35)`; x.fillRect(r() * w, r() * hh, 1 + r() * 2, 1 + r() * 2); }
  });
  const col = noiseCanvas(S, S, 42, (x, w, hh, r) => {
    const g = x.createLinearGradient(0, 0, w, hh); g.addColorStop(0, '#1d1c1b'); g.addColorStop(1, '#151413'); x.fillStyle = g; x.fillRect(0, 0, w, hh);
    x.globalAlpha = 0.18; x.drawImage(h, 0, 0); x.globalAlpha = 1;
    // fine pale veins
    for (let k = 0; k < 9; k++) {
      x.strokeStyle = `rgba(190,180,165,${0.05 + r() * 0.08})`; x.lineWidth = 0.6 + r() * 1.4; x.beginPath();
      let px = r() * w, py = 0; x.moveTo(px, py);
      while (py < hh) { px += (r() - 0.5) * 40; py += 10 + r() * 30; x.lineTo(px, py); }
      x.stroke();
    }
  });
  return { map: asTex(col), normalMap: normalFrom(h, 0.8) };
}

/* ---------- dial ---------- */
export const DIALS = {
  midnight: { c: '#16233f', ink: '#efe7d6', light: false },
  slate: { c: '#2b2e33', ink: '#ece6da', light: false },
  teal: { c: '#14423f', ink: '#efe7d6', light: false },
  sand: { c: '#d7c4a1', ink: '#2a2119', light: true },
  ivory: { c: '#efe8da', ink: '#1f1a15', light: true },
  salmon: { c: '#d99a7f', ink: '#2b1a14', light: true },
};
const AR_DIG = ['١٢', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩', '١٠', '١١'];
const EN_DIG = ['12', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11'];
// Paint the dial face. R is the dial radius in mm; the canvas spans the full diameter.
export function paintDial(x, S, cfg, R) {
  const d = DIALS[cfg.dial] || DIALS.midnight, k = S / (2 * R), C = S / 2;
  const mm = (v) => v * k;
  x.save();
  // base and texture shading
  const base = x.createRadialGradient(C, C, 0, C, C, C);
  base.addColorStop(0, shade(d.c, cfg.texture === 'enamel' ? 0.06 : 0.1)); base.addColorStop(0.75, d.c); base.addColorStop(1, shade(d.c, -0.18));
  x.fillStyle = base; x.fillRect(0, 0, S, S);
  const r = rng(13);
  if (cfg.texture === 'sunburst') {
    x.translate(C, C);
    for (let i = 0; i < 720; i++) { x.rotate((Math.PI * 2) / 720); x.fillStyle = `rgba(${i % 2 ? '255,255,255' : '0,0,0'},${0.018 + r() * 0.02})`; x.fillRect(0, -0.6, C, 1.2); }
    x.setTransform(1, 0, 0, 1, 0, 0);
  } else if (cfg.texture === 'grained') {
    for (let i = 0; i < S * 18; i++) { x.fillStyle = `rgba(${r() > 0.5 ? '255,255,255' : '0,0,0'},${0.05 + r() * 0.05})`; x.fillRect(r() * S, r() * S, 1.4, 1.4); }
  } else if (cfg.texture === 'guilloche') {
    // engine-turned "barleycorn" waves around the centre
    x.lineWidth = Math.max(1, S / 700);
    for (let ring = 0; ring < 46; ring++) {
      const rr = mm(1.2 + ring * 0.25);
      if (rr > mm(R * 0.78)) break;
      x.strokeStyle = `rgba(${ring % 2 ? '255,255,255' : '0,0,0'},.16)`; x.beginPath();
      for (let a = 0; a <= 360; a += 1.5) { const t = (a * Math.PI) / 180, w = rr + Math.sin(t * 24 + ring * 0.6) * mm(0.11); x.lineTo(C + w * Math.cos(t), C + w * Math.sin(t)); }
      x.stroke();
    }
    // flat chapter ring outside the guilloché
    x.strokeStyle = shade(d.c, 0.08); x.lineWidth = mm(0.08); x.beginPath(); x.arc(C, C, mm(R * 0.785), 0, Math.PI * 2); x.stroke();
  }
  // minute track
  const ink = cfg.texture === 'enamel' && !d.light ? d.ink : d.ink;
  x.strokeStyle = ink; x.fillStyle = ink;
  for (let i = 0; i < 60; i++) {
    const a = (i / 60) * Math.PI * 2 - Math.PI / 2, five = i % 5 === 0;
    const r0 = mm(R - (five ? 1.55 : 1.1)), r1 = mm(R - 0.45);
    x.lineWidth = mm(five ? 0.22 : 0.09); x.beginPath(); x.moveTo(C + r0 * Math.cos(a), C + r0 * Math.sin(a)); x.lineTo(C + r1 * Math.cos(a), C + r1 * Math.sin(a)); x.stroke();
  }
  x.lineWidth = mm(0.06); x.beginPath(); x.arc(C, C, mm(R - 1.7), 0, Math.PI * 2); x.stroke();
  // numerals
  if (cfg.numerals !== 'baton') {
    const ar = cfg.numerals === 'arabic', digits = ar ? AR_DIG : EN_DIG, rN = mm(R - 4.25);
    x.textAlign = 'center'; x.textBaseline = 'middle';
    digits.forEach((t, i) => {
      const a = (i / 12) * Math.PI * 2 - Math.PI / 2, sz = ar ? mm(i % 3 === 0 ? 3.5 : 2.9) : mm(i % 3 === 0 ? 3.2 : 2.55);
      x.font = ar ? `700 ${sz}px ${FONT_AR}` : `400 ${sz}px ${FONT_DISP}`;
      x.fillText(t, C + rN * Math.cos(a), C + rN * Math.sin(a) + (ar ? mm(0.35) : mm(0.1)));
    });
  }
  // brand and words
  x.textAlign = 'center'; x.textBaseline = 'middle';
  x.font = `500 ${mm(1.25)}px ${FONT_SANS}`;
  letter(x, 'SAAT ATELIER', C, C - mm(6.4), mm(0.42));
  x.font = `700 ${mm(1.9)}px ${FONT_AR}`; x.fillText('ساعة', C, C - mm(4.3));
  x.font = `400 ${mm(0.78)}px ${FONT_SANS}`;
  letter(x, 'AUTOMATIC', C, C + mm(5.6), mm(0.3));
  x.font = `400 ${mm(0.68)}px ${FONT_SANS}`;
  letter(x, 'MUSCAT', C, C + mm(6.9), mm(0.3));
  x.font = `400 ${mm(0.5)}px ${FONT_SANS}`; x.globalAlpha = 0.8;
  letter(x, 'HAND-FINISHED IN OMAN', C, C + mm(R - 2.55), mm(0.14));
  x.restore();
}
function letter(x, t, cx, cy, sp) {
  const ws = [...t].map((ch) => x.measureText(ch).width), tot = ws.reduce((a, b) => a + b, 0) + sp * (t.length - 1);
  let px = cx - tot / 2; x.textAlign = 'left';
  [...t].forEach((ch, i) => { x.fillText(ch, px, cy); px += ws[i] + sp; });
  x.textAlign = 'center';
}
export function shade(hex, k) {
  const n = parseInt(hex.slice(1), 16); let r = n >> 16, g = (n >> 8) & 255, b = n & 255;
  const f = (v) => Math.round(clamp(k >= 0 ? v + (255 - v) * k : v * (1 + k), 0, 255));
  r = f(r); g = f(g); b = f(b); return `rgb(${r},${g},${b})`;
}
// guilloché / grain height for the dial normal map (same layout as paintDial)
export function paintDialHeight(x, S, cfg, R) {
  const k = S / (2 * R), C = S / 2, mm = (v) => v * k;
  x.fillStyle = '#808080'; x.fillRect(0, 0, S, S);
  if (cfg.texture === 'guilloche') {
    x.lineWidth = mm(0.12);
    for (let ring = 0; ring < 46; ring++) {
      const rr = mm(1.2 + ring * 0.25); if (rr > mm(R * 0.78)) break;
      x.strokeStyle = ring % 2 ? '#b0b0b0' : '#505050'; x.beginPath();
      for (let a = 0; a <= 360; a += 1.5) { const t = (a * Math.PI) / 180, w = rr + Math.sin(t * 24 + ring * 0.6) * mm(0.11); x.lineTo(C + w * Math.cos(t), C + w * Math.sin(t)); }
      x.stroke();
    }
  } else if (cfg.texture === 'grained') {
    const r = rng(77); for (let i = 0; i < S * 20; i++) { const v = 90 + r() * 80; x.fillStyle = `rgb(${v},${v},${v})`; x.fillRect(r() * S, r() * S, 1.5, 1.5); }
  }
}

/* ---------- rehaut: printed minute ring, u runs around ---------- */
export function paintRehaut(x, w, h, ink, bg) {
  x.fillStyle = bg; x.fillRect(0, 0, w, h);
  x.fillStyle = ink;
  for (let i = 0; i < 240; i++) {
    const big = i % 20 === 0, mid = i % 4 === 0;
    const px = w - (i / 240) * w; x.globalAlpha = big ? 1 : mid ? 0.85 : 0.5;
    x.fillRect(px - (big ? 1.5 : 0.75), h * (big ? 0.25 : mid ? 0.42 : 0.58), big ? 3 : 1.5, h);
  }
  x.globalAlpha = 1;
}

/* ---------- engraving (rotor and caseback) ---------- */
// Draw a string along an arc with correct shaping for any script: render it flat, then bend it slice by slice.
export function arcText(x, text, font, cx, cy, r, mid, maxSpan, dir = 1, color = '#000', flip = false) {
  const tmp = document.createElement('canvas'), tx = tmp.getContext('2d');
  const px = parseFloat(font.match(/(\d+(\.\d+)?)px/)[1]);
  tx.font = font; const tw = Math.ceil(tx.measureText(text).width) + 4, th = Math.ceil(px * 1.6);
  tmp.width = Math.max(4, tw); tmp.height = th;
  tx.font = font; tx.fillStyle = color; tx.textBaseline = 'middle'; tx.textAlign = 'left';
  tx.fillText(text, 2, th / 2);
  const span = Math.min(maxSpan, tw / r), scale = span * r / tw, step = 2;
  for (let i = 0; i < tw; i += step) {
    const t = (i + step / 2) / tw - 0.5, a = mid + dir * t * span * (flip ? -1 : 1);
    x.save(); x.translate(cx + r * Math.cos(a), cy + r * Math.sin(a));
    x.rotate(a + (dir > 0 ? Math.PI / 2 : -Math.PI / 2));
    if (flip) x.scale(-1, 1);
    x.drawImage(tmp, i, 0, step, th, -step * scale / 2 - 0.3, -th / 2, step * scale + 0.6, th);
    x.restore();
  }
}
