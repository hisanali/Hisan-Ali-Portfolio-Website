// What a lamp looks like when it is off: a silvered bowl with its reflections, a bulb, fine flutes in the glass.
export function glow(m, canvasTex) {
  const lamp = canvasTex(256, 256, (x, w) => {
    const c = w / 2, g = x.createConicGradient(0.5, c, c); [[0, '#fff'], [0.07, '#8f9498'], [0.15, '#5d6266'], [0.23, '#c9cdd0'], [0.3, '#fff'], [0.4, '#9da2a6'], [0.5, '#f4f6f7'], [0.58, '#7b8084'], [0.68, '#50555a'], [0.77, '#d5d8da'], [0.86, '#fff'], [0.94, '#a8adb1'], [1, '#fff']].forEach(([a, k]) => g.addColorStop(a, k)); x.fillStyle = g; x.fillRect(0, 0, w, w);
    const r = x.createRadialGradient(c, c, 0, c, c, c * 1.35); [[0, '#fff'], [0.1, '#fffbe9'], [0.13, 'rgba(40,43,46,.9)'], [0.2, 'rgba(60,64,68,.55)'], [0.34, 'rgba(255,255,255,.25)'], [0.55, 'rgba(255,255,255,0)'], [0.66, 'rgba(50,54,58,.35)'], [0.75, 'rgba(25,27,30,.75)'], [1, 'rgba(120,125,130,.5)']].forEach(([a, k]) => r.addColorStop(a, k)); x.fillStyle = r; x.fillRect(0, 0, w, w);
    x.globalAlpha = 0.09; for (let i = 0; i < 26; i++) { x.fillStyle = i % 2 ? '#fff' : '#101418'; x.fillRect(i / 26 * w, 0, w / 26, w); }
  }), red = canvasTex(128, 128, (x, w) => { x.fillStyle = '#fff'; x.fillRect(0, 0, w, w); for (let i = 0; i < 64; i++) { x.fillStyle = (i + (i >> 3)) % 2 ? '#d6d6d6' : '#a4a4a4'; x.fillRect(i % 8 * 16 + 1, (i >> 3) * 16 + 1, 14, 14); } });
  for (const k of ['head', 'pod', 'tail', 'amber']) { const t = k > 'q' || k < 'b' ? red : lamp; m[k].map = m[k].emissiveMap = t; if (t === lamp) { m[k].color.set(0xffffff); m[k].metalness = 0.15; } m[k].needsUpdate = true; }
}
