// Decodes terrain tiles off the main thread.
// In:  { id, url, spacing }  spacing = metres between elevation samples
//      { type: 'shadow', id, levels: [{ heights, z, x, y, spacing, max }], ux, uz, tanE }  ->  { id, shadow: Uint8Array(259*259) }
// Out: { id, heights: Uint16Array(259*259) half-metres, shade: Uint8Array(259*259*4), min, max, water }
//      shade = slope east, slope south (square-root packed), share of water, spare

const N = 259;
let canvas, ctx;

async function decode(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error('HTTP ' + res.status + ' ' + url);
  const bmp = await createImageBitmap(await res.blob(), { premultiplyAlpha: 'none', colorSpaceConversion: 'none' });
  if (!canvas) { canvas = new OffscreenCanvas(N, N); ctx = canvas.getContext('2d', { willReadFrequently: true }); }
  ctx.globalCompositeOperation = 'copy';
  ctx.drawImage(bmp, 0, 0);
  bmp.close();
  return ctx.getImageData(0, 0, N, N).data;
}

const SLOPE_MAX = 4;
function pack(s) {
  const v = Math.sqrt(Math.min(Math.abs(s), SLOPE_MAX) / SLOPE_MAX);
  return Math.round(127.5 + (s < 0 ? -v : v) * 127.5);
}

// Cast shadows for one tile. levels[0] is the tile, the rest its ancestors from fine to coarse;
// a ray walks toward the sun through whichever of them still covers it.
function shadow(levels, ux, uz, tanE) {
  const own = levels[0], out = new Uint8Array(N * N), sp = own.spacing, soft = 0.045;
  let top = 0;
  for (const l of levels) top = Math.max(top, l.max);
  const L = levels.map((l) => { const s = 1 / (1 << (own.z - l.z)); return { h: l.heights, s, ox: (own.x * s - l.x) * 256 + 1, oy: (own.y * s - l.y) * 256 + 1, min: sp / s * 0.75 }; });
  const hi = tanE + soft, lo = tanE - soft, sx = ux / sp, sz = uz / sp, count = L.length;
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const h0 = own.heights[j * N + i] * 0.5;
    let best = lo, li = 0, d = sp * 1.5, step = sp, n = 0;
    for (;;) {
      if ((top - h0) / d <= best) break;
      const ti = i - 1 + sx * d, tj = j - 1 + sz * d;
      let lv, a, b;
      for (;;) {
        lv = L[li]; a = ti * lv.s + lv.ox; b = tj * lv.s + lv.oy;
        if (a >= 0 && b >= 0 && a < N - 1 && b < N - 1) break;
        if (++li >= count) break;
      }
      if (li >= count) break;
      const ia = a | 0, ib = b | 0, fa = a - ia, fb = b - ib, p = ib * N + ia, H = lv.h;
      const h = ((H[p] * (1 - fa) + H[p + 1] * fa) * (1 - fb) + (H[p + N] * (1 - fa) + H[p + N + 1] * fa) * fb) * 0.5;
      const t = (h - h0) / d;
      if (t > best) { best = t; if (best >= hi) break; }
      if (++n > 20) step *= 1.1;
      if (step < lv.min) step = lv.min;
      d += step;
    }
    out[j * N + i] = Math.round(255 * Math.min(1, Math.max(0, (hi - best) / (2 * soft))));
  }
  return out;
}

self.onmessage = async (e) => {
  if (e.data.type === 'shadow') {
    const out = shadow(e.data.levels, e.data.ux, e.data.uz, e.data.tanE);
    self.postMessage({ id: e.data.id, shadow: out }, [out.buffer]);
    return;
  }
  const { id, url, spacing } = e.data;
  try {
    const px = await decode(url);
    const heights = new Uint16Array(N * N);
    const shade = new Uint8Array(N * N * 4);
    let min = 65535, max = 0, water = 0;
    for (let i = 0, p = 0; i < N * N; i++, p += 4) {
      const c = (px[p] << 8) | px[p + 1];
      heights[i] = c;
      if (c < min) min = c;
      if (c > max) max = c;
      water += px[p + 2];
    }
    const k = 0.5 / spacing;      // half metres to metres, over the sample spacing
    for (let y = 0; y < N; y++) {
      const y0 = y > 0 ? y - 1 : y, y1 = y < N - 1 ? y + 1 : y;
      for (let x = 0; x < N; x++) {
        const x0 = x > 0 ? x - 1 : x, x1 = x < N - 1 ? x + 1 : x;
        const i = y * N + x;
        const sx = (heights[y * N + x1] - heights[y * N + x0]) * k / (x1 - x0);
        const sz = (heights[y1 * N + x] - heights[y0 * N + x]) * k / (y1 - y0);
        shade[i * 4] = pack(sx);
        shade[i * 4 + 1] = pack(sz);
        // The share of water, lightly blurred so the shoreline it draws runs smooth instead of in steps.
        const r0 = y0 * N * 4 + 2, r1 = y * N * 4 + 2, r2 = y1 * N * 4 + 2;
        shade[i * 4 + 2] = (px[r0 + x0 * 4] + 2 * px[r0 + x * 4] + px[r0 + x1 * 4]
          + 2 * px[r1 + x0 * 4] + 4 * px[r1 + x * 4] + 2 * px[r1 + x1 * 4]
          + px[r2 + x0 * 4] + 2 * px[r2 + x * 4] + px[r2 + x1 * 4] + 8) >> 4;
        shade[i * 4 + 3] = 255;
      }
    }
    self.postMessage({ id, heights, shade, min: min * 0.5, max: max * 0.5, water: water / (255 * N * N) },
      [heights.buffer, shade.buffer]);
  } catch (err) {
    self.postMessage({ id, error: String(err && err.message || err) });
  }
};
