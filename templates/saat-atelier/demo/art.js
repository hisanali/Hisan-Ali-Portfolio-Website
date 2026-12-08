// Saat Atelier: drawings in SVG. Product pictures, the illustrated film (no WebGL) and the 2D configurator.
(() => {
  const SA = window.SA;
  let uid = 0;
  const METAL = {
    steel: ['#f5f7f9', '#9aa2ab', '#e3e7eb', '#6f7680'],
    bronze: ['#eebd90', '#8e5d36', '#d9a06e', '#6b4325'],
    gold: ['#fde9b4', '#b98b3f', '#f3d28b', '#8a6526'],
  };
  const DIAL = { midnight: ['#2a3c66', '#121c33'], slate: ['#4a4e55', '#1f2226'], teal: ['#21615c', '#0d2f2c'], sand: ['#e9dcc2', '#c8b28b'], ivory: ['#fbf7ef', '#e2d9c8'], salmon: ['#eab49d', '#c98268'] };
  const INK = { midnight: '#efe7d6', slate: '#ece6da', teal: '#efe7d6', sand: '#2a2119', ivory: '#1f1a15', salmon: '#2b1a14' };
  const STRAP = { espresso: '#4a2c1d', cognac: '#94532a', black: '#1a1716', oxblood: '#5c1d1c', navy: '#1e2b45', sand: '#a98c66', bracelet: '#b9bec4' };
  const AR_D = ['١٢', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩', '١٠', '١١'];
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const f = (n) => +n.toFixed(2);

  function defs(id, cfg) {
    const m = METAL[cfg.metal] || METAL.steel, d = DIAL[cfg.dial] || DIAL.midnight;
    return `<defs>
      <linearGradient id="m${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${m[0]}"/><stop offset=".45" stop-color="${m[1]}"/><stop offset=".7" stop-color="${m[2]}"/><stop offset="1" stop-color="${m[3]}"/></linearGradient>
      <linearGradient id="mb${id}" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${m[0]}"/><stop offset=".5" stop-color="${m[3]}"/><stop offset="1" stop-color="${m[2]}"/></linearGradient>
      <radialGradient id="d${id}" cx=".42" cy=".36" r=".75"><stop offset="0" stop-color="${d[0]}"/><stop offset="1" stop-color="${d[1]}"/></radialGradient>
      <linearGradient id="g${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".34"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/></linearGradient>
      <linearGradient id="r${id}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#f6d796"/><stop offset=".5" stop-color="#c8994a"/><stop offset="1" stop-color="#f0cf8a"/></linearGradient>
    </defs>`;
  }
  function strapSVG(id, cfg, top) {
    const c = STRAP[cfg.strap] || STRAP.espresso, y0 = top ? -23 : 23, y1 = top ? -64 : 64, s = top ? -1 : 1;
    if (cfg.strap === 'bracelet') {
      let o = '';
      for (let y = 23; y < 64; y += 4.6) { const w = 20 - (y - 23) * 0.07; o += `<rect x="${f(-w / 2)}" y="${f(s > 0 ? y : -y - 4.2)}" width="${f(w * 0.3)}" height="4.2" rx="1" fill="url(#mb${id})"/><rect x="${f(-w * 0.18)}" y="${f(s > 0 ? y + 0.2 : -y - 4)}" width="${f(w * 0.36)}" height="3.8" rx="1.2" fill="url(#m${id})"/><rect x="${f(w * 0.2)}" y="${f(s > 0 ? y : -y - 4.2)}" width="${f(w * 0.3)}" height="4.2" rx="1" fill="url(#mb${id})"/>`; }
      return o;
    }
    const w0 = 10, w1 = 8.2;
    return `<path d="M${-w0} ${y0} L${w0} ${y0} L${w1} ${y1 - s * 3} Q${w1} ${y1} ${w1 - 3} ${y1} L${-w1 + 3} ${y1} Q${-w1} ${y1} ${-w1} ${y1 - s * 3} Z" fill="${c}"/>
      <path d="M${-w0 + 1.4} ${y0} L${-w1 + 1.4} ${y1 - s * 2}M${w0 - 1.4} ${y0} L${w1 - 1.4} ${y1 - s * 2}" stroke="#eadcc2" stroke-opacity=".8" stroke-width=".35" stroke-dasharray="1.2 .9" fill="none"/>
      ${top ? '' : [0, 1, 2, 3].map((i) => `<ellipse cx="0" cy="${44 + i * 5}" rx=".9" ry="1.1" fill="#050403" opacity=".85"/>`).join('')}`;
  }
  // a watch seen from the front (or the back). Units: millimetres, centred on the case.
  function watch(cfg, o = {}) {
    const id = 'w' + (++uid), d = DIAL[cfg.dial] ? cfg.dial : 'midnight', ink = INK[d];
    const time = o.time || { h: 10, m: 9, s: 31 };
    const hA = ((time.h % 12) + time.m / 60) * 30, mA = time.m * 6 + time.s / 10, sA = time.s * 6;
    let g = defs(id, cfg);
    if (o.straps !== false) g += strapSVG(id, cfg, true) + strapSVG(id, cfg, false);
    // lugs
    g += [[-12.6, -24], [10, -24], [-12.6, 14], [10, 14]].map(([x, y]) => `<rect x="${x}" y="${y}" width="2.6" height="10" rx="1.2" fill="url(#m${id})"/>`).join('');
    g += `<rect x="19" y="-2.8" width="4.6" height="5.6" rx="1.1" fill="url(#mb${id})"/>${[0, 1, 2, 3].map((i) => `<line x1="${20.4 + i * 0.9}" y1="-2.6" x2="${20.4 + i * 0.9}" y2="2.6" stroke="#000" stroke-opacity=".25" stroke-width=".3"/>`).join('')}`;
    g += `<circle r="19.6" fill="url(#mb${id})"/><circle r="18.8" fill="url(#m${id})"/>`;
    if (o.back) {
      g += `<circle r="17.6" fill="url(#mb${id})"/><circle r="17.4" fill="url(#m${id})" opacity=".9"/>
        <path id="ep${id}" d="M-15 0 A15 15 0 0 1 15 0" fill="none"/><path id="eb${id}" d="M-15.2 0 A15.2 15.2 0 0 0 15.2 0" fill="none"/>
        <text font-size="2.1" fill="#5b5f66" font-family="Gilda Display, Amiri, serif" text-anchor="middle"><textPath href="#ep${id}" startOffset="50%">${esc((cfg.engraving || '').trim() || '· · ·')}</textPath></text>
        <text font-size="1.25" fill="#5b5f66" letter-spacing=".25" font-family="Work Sans, sans-serif" text-anchor="middle" dy="1"><textPath href="#eb${id}" startOffset="50%">SAPPHIRE · 50 M · No. 0427</textPath></text>
        <circle r="12.3" fill="#9da3aa"/><path d="M-11.8 0 A11.8 11.8 0 0 0 11.8 0 Z" fill="url(#r${id})"/>
        ${[3, 5, 7, 9, 11].map((r) => `<path d="M${-r} 0 A${r} ${r} 0 0 0 ${r} 0" fill="none" stroke="#7d5d2c" stroke-opacity=".25" stroke-width=".25"/>`).join('')}
        <circle r="2.6" fill="#d9dde2"/><circle r="1" fill="#2a4fa6"/><circle r="12.3" fill="url(#g${id})"/>`;
      return wrap(g, o);
    }
    g += `<circle r="16.1" fill="#d9d4c9"/><circle r="15.7" fill="url(#d${id})"/>`;
    if (cfg.texture === 'sunburst') g += `<g opacity=".22">${Array.from({ length: 36 }, (_, i) => `<line x1="0" y1="0" x2="${f(15.6 * Math.cos(i * 0.1745))}" y2="${f(15.6 * Math.sin(i * 0.1745))}" stroke="#fff" stroke-width=".22"/>`).join('')}</g>`;
    if (cfg.texture === 'guilloche') g += `<g fill="none" stroke="#fff" stroke-opacity=".16" stroke-width=".18">${Array.from({ length: 14 }, (_, i) => `<circle r="${1.5 + i * 0.85}"/>`).join('')}</g>`;
    if (cfg.texture === 'grained') g += `<circle r="15.7" fill="#000" opacity=".06"/>`;
    if (cfg.texture === 'enamel') g += `<ellipse cx="-4" cy="-7" rx="9" ry="5" fill="#fff" opacity=".12"/>`;
    // minute track
    g += `<g stroke="${ink}">${Array.from({ length: 60 }, (_, i) => { const a = (i * 6 - 90) * Math.PI / 180, r0 = i % 5 ? 14.6 : 14.1; return `<line x1="${f(r0 * Math.cos(a))}" y1="${f(r0 * Math.sin(a))}" x2="${f(15.25 * Math.cos(a))}" y2="${f(15.25 * Math.sin(a))}" stroke-width="${i % 5 ? 0.1 : 0.24}"/>`; }).join('')}</g>`;
    if (cfg.numerals === 'baton') {
      g += Array.from({ length: 12 }, (_, i) => { const a = i * 30; return i === 0 ? `<g transform="rotate(0)"><rect x="-1.25" y="-13.7" width=".95" height="2.6" rx=".3" fill="url(#m${id})"/><rect x=".3" y="-13.7" width=".95" height="2.6" rx=".3" fill="url(#m${id})"/></g>` : `<rect x="-.48" y="${i % 3 ? -13.9 : -13.6}" width=".95" height="${i % 3 ? 2.4 : 2.8}" rx=".3" fill="url(#m${id})" transform="rotate(${a})"/>`; }).join('');
    } else {
      const ar = cfg.numerals === 'arabic';
      g += Array.from({ length: 12 }, (_, i) => { const a = (i * 30 - 90) * Math.PI / 180; return `<text x="${f(11.5 * Math.cos(a))}" y="${f(11.5 * Math.sin(a) + (ar ? 1.1 : 1.0))}" font-size="${ar ? (i % 3 ? 2.9 : 3.4) : (i % 3 ? 2.6 : 3.1)}" fill="${ink}" text-anchor="middle" font-family="${ar ? 'Amiri, serif' : 'Gilda Display, serif'}" font-weight="${ar ? 700 : 400}">${ar ? AR_D[i] : i || 12}</text>`; }).join('');
      g += Array.from({ length: 12 }, (_, i) => { const a = (i * 30 - 90) * Math.PI / 180; return `<circle cx="${f(14 * Math.cos(a))}" cy="${f(14 * Math.sin(a))}" r=".42" fill="url(#m${id})"/>`; }).join('');
    }
    g += `<text y="-6" font-size="1.25" letter-spacing=".42" fill="${ink}" text-anchor="middle" font-family="Work Sans, sans-serif">SAAT ATELIER</text><text y="-3.6" font-size="1.9" fill="${ink}" text-anchor="middle" font-family="Amiri, serif" font-weight="700">ساعة</text><text y="6" font-size=".8" letter-spacing=".3" fill="${ink}" text-anchor="middle" font-family="Work Sans, sans-serif">AUTOMATIC</text>`;
    const hc = cfg.finish === 'blued' ? '#2a4fa6' : `url(#m${id})`;
    const hand = (len, w, ang, lume) => {
      let p;
      if (cfg.hands === 'leaf') p = `M0 1.6 C${w * 0.7} .6 ${w * 0.85} ${-len * 0.45} 0 ${-len} C${-w * 0.85} ${-len * 0.45} ${-w * 0.7} .6 0 1.6Z`;
      else if (cfg.hands === 'sword') p = `M${-w * 0.4} 1.8 L${w * 0.4} 1.8 L${w / 2} ${-len * 0.84} L0 ${-len} L${-w / 2} ${-len * 0.84}Z`;
      else p = `M0 ${-len} L${w / 2} ${-len * 0.15} L0 2.2 L${-w / 2} ${-len * 0.15}Z`;
      let s = `<g transform="rotate(${f(ang)})"><path d="${p}" fill="${hc}"/>`;
      if (cfg.hands === 'dauphine') s += `<path d="M0 ${-len} L${w / 2} ${-len * 0.15} L0 2.2Z" fill="#000" opacity=".22"/>`;
      if (lume && cfg.hands === 'sword') s += `<path d="M${-w * 0.2} ${-len * 0.3} L${w * 0.2} ${-len * 0.3} L${w * 0.25} ${-len * 0.8} L${-w * 0.25} ${-len * 0.8}Z" fill="#ece2c7"/>`;
      return s + '</g>';
    };
    g += hand(9.4, 1.55, hA, 1) + hand(14.2, 1.3, mA, 1);
    g += `<g transform="rotate(${f(sA)})"><rect x="-.1" y="-15" width=".2" height="19" fill="${hc}"/><circle cy="3.4" r=".8" fill="${hc}"/></g><circle r=".8" fill="${hc}"/>`;
    g += `<path d="M-14 -6 A15 15 0 0 1 6 -14.2 A17 17 0 0 0 -14 -6Z" fill="#fff" opacity=".18"/><circle r="15.7" fill="url(#g${id})" opacity=".5"/>`;
    return wrap(g, o);
  }
  function wrap(g, o) {
    if (o.inner) return g;
    const vb = o.vb || (o.straps === false ? '-26 -26 52 52' : '-34 -66 68 132');
    return `<svg viewBox="${vb}" class="${o.cls || ''}" aria-hidden="true" focusable="false">${g}</svg>`;
  }

  /* ---------- the movement, in 2D ---------- */
  function gearPath(teeth, rp, cx = 0, cy = 0) {
    const m = (2 * rp) / teeth, ra = rp + m * 0.95, rd = rp - m * 1.2, st = (Math.PI * 2) / teeth;
    let d = '';
    for (let i = 0; i < teeth; i++) {
      const a = i * st, h = st * 0.24;
      const P = (r, t) => `${f(cx + r * Math.cos(t))} ${f(cy + r * Math.sin(t))}`;
      d += (i ? 'L' : 'M') + P(rd, a - st / 2) + 'L' + P(rd, a - h) + 'L' + P(rp, a - h) + 'Q' + P(ra * 1.04, a) + ' ' + P(rp, a + h) + 'L' + P(rd, a + h);
    }
    return d + 'Z';
  }
  function movement(id, anim) {
    const C = [0, 0], B = [-4.6, -5.75], T3 = [5.3, 3.0], T4 = [3.0, 7.4], E = [0.1, 9.4], BAL = [-7.25, 6.15];
    const wheel = (p, n, r, sp) => `<g class="${sp || ''}" style="transform-origin:${p[0]}px ${p[1]}px"><path d="${gearPath(n, r, p[0], p[1])}" fill="url(#gw${id})"/><circle cx="${p[0]}" cy="${p[1]}" r="${f(r * 0.72)}" fill="url(#pl${id})" opacity=".9"/>${[0, 1, 2, 3, 4].map((k) => { const a = k * 1.2566; return `<line x1="${p[0]}" y1="${p[1]}" x2="${f(p[0] + r * 0.8 * Math.cos(a))}" y2="${f(p[1] + r * 0.8 * Math.sin(a))}" stroke="url(#gw${id})" stroke-width="${f(r * 0.12)}"/>`; }).join('')}<circle cx="${p[0]}" cy="${p[1]}" r="${f(r * 0.2)}" fill="#c9a050"/></g>`;
    const bridge = (pts, w) => `<path d="M${pts.map((q) => q.join(' ')).join(' L')}" stroke="#4d5157" stroke-width="${w + 0.5}" stroke-linecap="round" stroke-linejoin="round" fill="none"/><path d="M${pts.map((q) => q.join(' ')).join(' L')}" stroke="url(#ct${id})" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
    const jewel = (p) => `<circle cx="${p[0]}" cy="${p[1]}" r=".9" fill="#d8b066"/><circle cx="${p[0]}" cy="${p[1]}" r=".5" fill="#b3122c"/><circle cx="${p[0] - 0.15}" cy="${p[1] - 0.15}" r=".15" fill="#ff8a9a"/>`;
    const screw = (p, a) => `<circle cx="${p[0]}" cy="${p[1]}" r=".85" fill="#2a4fa6"/><line x1="${f(p[0] - 0.8 * Math.cos(a))}" y1="${f(p[1] - 0.8 * Math.sin(a))}" x2="${f(p[0] + 0.8 * Math.cos(a))}" y2="${f(p[1] + 0.8 * Math.sin(a))}" stroke="#0d1b3d" stroke-width=".22"/>`;
    let spiral = 'M'; for (let i = 0; i <= 160; i++) { const t = i / 160, a = t * Math.PI * 2 * 9, r = 0.8 + t * 2.7; spiral += `${f(BAL[0] + r * Math.cos(a))} ${f(BAL[1] + r * Math.sin(a))} `; }
    return `<defs>
      <pattern id="pl${id}" width="1.4" height="1.2" patternUnits="userSpaceOnUse"><rect width="1.4" height="1.2" fill="#a9adb3"/><circle cx=".7" cy=".6" r=".62" fill="#cfd2d6" stroke="#8d9198" stroke-width=".06"/><circle cx="0" cy="0" r=".62" fill="#c3c6ca" stroke="#8d9198" stroke-width=".06"/><circle cx="1.4" cy="1.2" r=".62" fill="#c3c6ca" stroke="#8d9198" stroke-width=".06"/></pattern>
      <pattern id="ct${id}" width="2" height="2" patternUnits="userSpaceOnUse" patternTransform="rotate(24)"><rect width="2" height="2" fill="#dfe2e6"/><rect width=".5" height="2" fill="#b5bac0"/><rect x="1.5" width=".5" height="2" fill="#c4c8cd"/><rect x=".8" width=".4" height="2" fill="#f4f5f7"/></pattern>
      <linearGradient id="gw${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f3d58e"/><stop offset=".5" stop-color="#b98a3d"/><stop offset="1" stop-color="#e9c47a"/></linearGradient>
    </defs>
    <circle r="16.8" fill="url(#pl${id})"/>
    <path d="${gearPath(84, 6.05, B[0], B[1])}" fill="url(#gw${id})"/>
    ${wheel(C, 72, 5.2, anim ? 'spin-s' : '')}${wheel(T3, 60, 4.15, anim ? 'spin-m' : '')}${wheel(T4, 64, 2.75, anim ? 'spin-f' : '')}
    <path d="${gearPath(15, 2.25, E[0], E[1])}" fill="#c9cdd2"/>
    ${bridge([[-12.4, -9.7], B], 9.8)}${bridge([[13.5, -5.6], T3, [0.2, -0.3]], 3.6)}${bridge([[9.9, 11.8], T4, E], 3.1)}${bridge([[-2.6, 8.2], [-4.1, 13.6]], 2.4)}
    <circle cx="${B[0]}" cy="${B[1]}" r="4.1" fill="#d8dce1"/><path d="${gearPath(48, 4.1, B[0], B[1])}" fill="#cdd1d6"/><circle cx="${B[0]}" cy="${B[1]}" r="1.25" fill="#eef0f2"/>
    <g class="${anim ? 'swing' : ''}" style="transform-origin:${BAL[0]}px ${BAL[1]}px"><circle cx="${BAL[0]}" cy="${BAL[1]}" r="4.3" fill="none" stroke="url(#gw${id})" stroke-width=".55"/>${[0, 1, 2].map((k) => { const a = k * 2.094; return `<line x1="${BAL[0]}" y1="${BAL[1]}" x2="${f(BAL[0] + 4.1 * Math.cos(a))}" y2="${f(BAL[1] + 4.1 * Math.sin(a))}" stroke="url(#gw${id})" stroke-width=".38"/>`; }).join('')}${Array.from({ length: 12 }, (_, k) => { const a = k * 0.5236; return `<circle cx="${f(BAL[0] + 4.65 * Math.cos(a))}" cy="${f(BAL[1] + 4.65 * Math.sin(a))}" r=".28" fill="#e9c47a"/>`; }).join('')}<path d="${spiral}" fill="none" stroke="#2a4fa6" stroke-width=".09"/></g>
    ${bridge([[-14.1, 1.9], BAL], 2.8)}
    ${[T3, T4, E, [-2.6, 8.2], [8.3, -1.6], [-9.9, -6.7], BAL].map(jewel).join('')}
    ${[[-12.4, -9.7], [-8.9, -2.4], [13.5, -5.6], [9.9, 11.8], [-4.1, 13.6], [6.9, -2.6], [-14.1, 1.9]].map((p, i) => screw(p, i * 1.7)).join('')}`;
  }

  /* ---------- accessories ---------- */
  const ACC = {
    strap: (c) => `<svg viewBox="-40 -40 80 80" aria-hidden="true"><path d="M-30 -8 C-10 -14 10 -14 30 -8 L30 6 C10 0 -10 0 -30 6Z" fill="${c}"/><path d="M-28 -6.5 C-10 -12 10 -12 28 -6.5M-28 4 C-10 -1.5 10 -1.5 28 4" stroke="#eadcc2" stroke-width=".5" stroke-dasharray="1.6 1.1" fill="none"/><rect x="-36" y="-10" width="8" height="18" rx="2.5" fill="none" stroke="#c9ced4" stroke-width="2"/><rect x="-33" y="-2" width="7" height="1.6" rx=".8" fill="#c9ced4"/>${[0, 1, 2, 3].map((i) => `<ellipse cx="${10 + i * 5}" cy="${-1.8 - (i > 1 ? 0.6 : 0.3)}" rx=".9" ry="1.1" fill="#050403"/>`).join('')}</svg>`,
    bracelet: () => `<svg viewBox="-40 -40 80 80" aria-hidden="true"><defs><linearGradient id="bl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4f6f8"/><stop offset="1" stop-color="#8d949c"/></linearGradient></defs>${Array.from({ length: 13 }, (_, i) => { const x = -33 + i * 5.2, y = -6 + Math.pow((x / 33), 2) * 9; return `<rect x="${f(x)}" y="${f(y - 9)}" width="4.8" height="5.6" rx="1.2" fill="url(#bl)"/><rect x="${f(x + 0.3)}" y="${f(y - 3.2)}" width="4.2" height="6" rx="1.4" fill="#e9ecef"/><rect x="${f(x)}" y="${f(y + 3)}" width="4.8" height="5.6" rx="1.2" fill="url(#bl)"/>`; }).join('')}</svg>`,
    winder: (c) => `<svg viewBox="-40 -40 80 80" aria-hidden="true"><rect x="-26" y="-24" width="52" height="50" rx="6" fill="${c}"/><rect x="-22" y="-20" width="44" height="42" rx="4" fill="#1a1512"/><circle cx="0" cy="1" r="15" fill="#2b231e"/><circle cx="0" cy="1" r="12" fill="#3b2f27"/>${watch({ metal: 'steel', dial: 'ivory', texture: 'sunburst', numerals: 'baton', hands: 'leaf', finish: 'blued', strap: 'black' }, { inner: true, straps: false }).replace(/^/, '<g transform="translate(0 1) scale(.5)">')}</g><rect x="-26" y="22" width="52" height="4" rx="2" fill="#000" opacity=".25"/></svg>`,
    roll: (c) => `<svg viewBox="-40 -40 80 80" aria-hidden="true"><rect x="-32" y="-12" width="64" height="26" rx="13" fill="${c}"/><ellipse cx="-32" cy="1" rx="6" ry="13" fill="#000" opacity=".25"/><path d="M-20 -12 V14 M0 -12 V14 M20 -12 V14" stroke="#000" stroke-opacity=".18" stroke-width="1"/><rect x="-6" y="-14" width="12" height="30" rx="2" fill="#000" opacity=".2"/><rect x="-4" y="-14" width="8" height="30" rx="2" fill="${c}"/><circle cx="0" cy="8" r="1.6" fill="#d8b066"/><path d="M-30 -9 H30 M-30 11 H30" stroke="#eadcc2" stroke-width=".5" stroke-dasharray="1.6 1.1"/></svg>`,
    kit: () => `<svg viewBox="-40 -40 80 80" aria-hidden="true"><rect x="-30" y="-6" width="40" height="28" rx="3" fill="#2b3550"/><path d="M-30 4 H10 M-30 14 H10" stroke="#fff" stroke-opacity=".08"/><rect x="-6" y="-26" width="4" height="34" rx="1.6" fill="#c9ced4" transform="rotate(28)"/><rect x="-7" y="-28" width="6" height="12" rx="2" fill="#7a2f28" transform="rotate(28)"/><circle cx="20" cy="2" r="11" fill="#1a1716"/><circle cx="20" cy="2" r="8" fill="#9fb4c8" opacity=".5"/><circle cx="17" cy="-1" r="3" fill="#fff" opacity=".4"/></svg>`,
    loupe: () => `<svg viewBox="-40 -40 80 80" aria-hidden="true"><path d="M-14 -16 L14 -16 L10 16 L-10 16Z" fill="#1a1716"/><ellipse cx="0" cy="-16" rx="14" ry="4.5" fill="#2b2522"/><ellipse cx="0" cy="-16" rx="11" ry="3.4" fill="#9fb4c8" opacity=".65"/><ellipse cx="-4" cy="-17" rx="4" ry="1.2" fill="#fff" opacity=".5"/><ellipse cx="0" cy="16" rx="10" ry="3" fill="#0e0c0b"/><path d="M-12 -4 H12" stroke="#d8b066" stroke-width="1"/></svg>`,
    service: () => `<svg viewBox="-40 -40 80 80" aria-hidden="true"><g transform="scale(1.6)">${movement('sv', false)}</g></svg>`,
    gift: (v) => `<svg viewBox="-40 -40 80 80" aria-hidden="true"><rect x="-32" y="-20" width="64" height="40" rx="5" fill="#16233f"/><rect x="-32" y="-20" width="64" height="40" rx="5" fill="url(#gg)" opacity=".5"/><defs><linearGradient id="gg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".2"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs><text x="-26" y="-8" font-size="5" fill="#e9c47a" font-family="Gilda Display, serif">Saat Atelier</text><text x="-26" y="12" font-size="9" fill="#f3eee6" font-family="Gilda Display, serif">OMR ${v}</text><circle cx="22" cy="-8" r="5" fill="none" stroke="#e9c47a" stroke-width=".8"/><path d="M22 -11 V-8 L24 -6.6" stroke="#e9c47a" stroke-width=".8" fill="none"/></svg>`,
  };

  /* ---------- the illustrated film, one scene per chapter ---------- */
  function scene(ch, cfg, view = 'front') {
    const bg = `<defs><radialGradient id="fbg" cx=".62" cy=".45" r=".7"><stop offset="0" stop-color="#3a2a20"/><stop offset=".6" stop-color="#16110e"/><stop offset="1" stop-color="#070605"/></radialGradient></defs><rect x="-200" y="-150" width="400" height="300" fill="url(#fbg)"/>`;
    const tray = `<rect x="-120" y="-92" width="240" height="190" rx="22" fill="#2b1d16"/><rect x="-108" y="-80" width="216" height="166" rx="14" fill="#211915"/><rect x="-114" y="-86" width="228" height="178" rx="18" fill="none" stroke="#cdb48f" stroke-opacity=".7" stroke-width=".7" stroke-dasharray="2.4 1.6"/>`;
    const W = (o, tr) => `<g transform="${tr}">${watch(cfg, { ...o, inner: true })}</g>`;
    let g = bg;
    switch (ch) {
      case 'rest': g += `<g transform="translate(38 4) rotate(-28)">${tray}${W({}, 'scale(1.15)')}</g>`; break;
      case 'case': g += `<g transform="translate(34 -8) scale(1.9)"><rect x="-150" y="22" width="320" height="80" fill="#211915"/><path d="M-62 16 L-40 -6 H40 L62 16Z" fill="url(#side)"/><rect x="-46" y="-14" width="92" height="12" rx="6" fill="#d9dde2"/><rect x="-42" y="-20" width="84" height="8" rx="4" fill="#eef0f2"/><rect x="-50" y="-6" width="100" height="24" rx="5" fill="url(#side)"/><rect x="50" y="0" width="10" height="13" rx="3" fill="#c9ced4"/>${Array.from({ length: 6 }, (_, i) => `<line x1="${52 + i * 1.5}" y1="1" x2="${52 + i * 1.5}" y2="12" stroke="#000" stroke-opacity=".3" stroke-width=".5"/>`).join('')}<path d="M-50 6 H50" stroke="#fff" stroke-opacity=".5"/><defs><linearGradient id="side" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4f6f8"/><stop offset=".5" stop-color="#8f969e"/><stop offset="1" stop-color="#d8dce1"/></linearGradient></defs></g>`; break;
      case 'dial': g += W({ straps: true }, 'translate(30 0) scale(3.6)'); break;
      case 'macro': g += W({ straps: false }, 'translate(10 30) scale(7.5)'); break;
      case 'calibre': g += `<g transform="translate(30 0) scale(3.6)"><circle r="19.6" fill="#b8bec5"/><circle r="18.8" fill="#dfe3e7"/>${movement('fc', true)}</g>`; break;
      case 'balance': g += `<g transform="translate(110 -60) scale(9)">${movement('fb', true)}</g>`; break;
      case 'parts': {
        const L = [['crystal', '#9fb4c8', 0.35], ['bezel', '#dfe3e7', 1], ['hands', '#c9ced4', 1], ['dial', DIAL[cfg.dial][0], 1], ['bridges', '#cfd3d8', 1], ['plate', '#a9adb3', 1], ['case', '#c3c8ce', 1], ['rotor', '#d9b56c', 1], ['back', '#b8bec5', 1]];
        g += `<g transform="translate(30 -96)">${L.map(([id, c, op], i) => `<g transform="translate(0 ${i * 22})"><ellipse rx="52" ry="12" fill="${c}" opacity="${op}" stroke="#000" stroke-opacity=".25"/><ellipse rx="52" ry="12" fill="url(#fbg)" opacity=".15"/><text x="64" y="3" font-size="7" fill="#e9dcc8" font-family="Work Sans, sans-serif" data-fl="${id}">${esc(SA.labelName ? SA.labelName(id) : id)}</text><line x1="53" y1="0" x2="61" y2="0" stroke="#c9a56a" stroke-width=".6"/></g>`).join('')}</g>`;
        break;
      }
      case 'back': g += W({ back: true }, 'translate(30 0) scale(3.4)'); break;
      case 'build': {
        if (view === 'wrist') g += `<g transform="translate(40 0)"><defs><linearGradient id="wr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6f5e4c"/><stop offset=".3" stop-color="#cdb79c"/><stop offset=".55" stop-color="#d9c4a8"/><stop offset="1" stop-color="#5d4d3e"/></linearGradient></defs><path d="M-200 -46 C-60 -54 60 -50 200 -40 L200 40 C60 52 -60 56 -200 48Z" fill="url(#wr)"/>${W({}, `scale(${1.3 * (cfg.size || 39) / 39})`)}</g>`;
        else g += W({ back: view === 'back' }, `translate(48 0) scale(${2.1 * (cfg.size || 39) / 39})`);
        break;
      }
      default: g += W({}, 'scale(2)');
    }
    return `<svg viewBox="-200 -150 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">${g}</svg>`;
  }

  SA.art = { watch, movement, ACC, scene, gearPath, METAL, DIAL, STRAP };
})();
