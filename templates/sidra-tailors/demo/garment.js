/* Sidra Tailors: the garment drawing.
   One function per garment turns a design (style, fabric, colour, details, measurements in cm)
   into an SVG picture of it on a wooden hanger: the cut follows the measurements, the cloth has
   a weave, seams and stitching are drawn, and collars, cuffs, tassels, embroidery and trims are
   built from the choices. Nothing here is a photo or an image file. */
(() => {
  const W = 600, H = 880, CX = 300, YN = 150, S = 4.4; // px per cm
  const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const hex = (c) => '#' + c.map((v) => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, '0')).join('');
  const mix = (a, b, t) => { const x = rgb(a), y = rgb(b); return hex(x.map((v, i) => v + (y[i] - v) * t)); };
  const lum = (h) => { const [r, g, b] = rgb(h); return (0.299 * r + 0.587 * g + 0.114 * b) / 255; };
  const f = (n) => (Math.round(n * 10) / 10).toString();
  const p = (pt) => `${f(pt[0])} ${f(pt[1])}`;
  const add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k];
  const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);

  const TEX = {
    fine: ['1.1 1.1', 2, 0.05], blend: ['0.9 1.3', 2, 0.065], spun: ['1.3 1.3', 1, 0.04], sheen: ['0.5 0.9', 2, 0.035],
    linen: ['0.06 1.3', 3, 0.15], wool: ['0.7 0.7', 3, 0.15], crepe: ['1.5 1.5', 2, 0.11], nida: ['0.8 0.8', 2, 0.045], chiffon: ['0.9 0.3', 2, 0.08],
  };

  /* stitched rails for embroidery and trims: each rail is [offset, width, dash, opacity] */
  const RAILS = {
    classic: [[0, 1.1, '', 1], [3.2, 1.3, '3.4 2.2', 1], [6.4, 1.1, '', 1]],
    suri: [[0, 2.5, '0 4.6', 1], [3.6, 1, '', 0.9], [7.2, 2.5, '0 4.6', 1], [10.4, 1, '', 0.9]],
    hand: [[0, 1, '', 1], [3, 2.2, '5 1.6 0.1 1.6', 1], [6.6, 3.2, '0 6.2', 1], [10.2, 2.2, '5 1.6 0.1 1.6', 1], [13.2, 1, '', 1]],
    piping: [[0, 2.4, '', 1]],
    lace: [[0, 3, '0 5', 0.95], [5, 9, '', 0.3], [5, 1, '2 2', 0.9], [10, 3, '0 5', 0.95]],
    crystals: [[0, 3.4, '0 9', 1], [5, 2, '0 9', 0.7]],
    embroidery: [[0, 1, '', 1], [4, 4, '0 7.5', 1], [4, 1.2, '3 4.5', 0.8], [8, 1, '', 1]],
  };
  const rails = (kind, colour, make) => (RAILS[kind] || []).map(([o, w, dash, op]) => `<path d="${make(o)}" fill="none" stroke="${colour}" stroke-width="${w}" ${dash ? `stroke-dasharray="${dash}"` : ''} stroke-linecap="round" opacity="${op}"/>`).join('');

  const frame = (id, colour, tex, clip, inner) => {
    const [freq, oct, op] = TEX[tex] || TEX.fine, dark = lum(colour) < 0.4, k = dark ? 1 : 0;
    return `<defs>
<filter id="${id}w" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="${freq}" numOctaves="${oct}" seed="4"/><feColorMatrix values="0 0 0 0 ${k} 0 0 0 0 ${k} 0 0 0 0 ${k} 1.7 0 0 0 -0.62"/></filter>
<filter id="${id}b" x="-20%" y="-10%" width="140%" height="120%"><feGaussianBlur stdDeviation="5"/></filter>
<filter id="${id}s" x="-30%" y="-10%" width="160%" height="130%"><feDropShadow dx="6" dy="16" stdDeviation="14" flood-color="#3a2c1c" flood-opacity=".22"/></filter>
<linearGradient id="${id}g" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity=".16"/><stop offset=".2" stop-color="#000" stop-opacity="0"/><stop offset=".78" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".2"/></linearGradient>
<linearGradient id="${id}h" x1="0" x2="1"><stop offset=".3" stop-color="#fff" stop-opacity="0"/><stop offset=".42" stop-color="#fff" stop-opacity="${tex === 'sheen' ? 0.14 : tex === 'nida' ? 0.07 : 0.04}"/><stop offset=".56" stop-color="#fff" stop-opacity="0"/></linearGradient>
<linearGradient id="${id}r" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9b877"/><stop offset=".45" stop-color="#a8843f"/><stop offset="1" stop-color="#6f5524"/></linearGradient>
<clipPath id="${id}c">${clip}</clipPath></defs>${inner}`;
  };
  const rail = (id) => `<rect x="-2400" y="47" width="5400" height="11" rx="5.5" fill="url(#${id}r)"/><rect x="-2400" y="49" width="5400" height="2" fill="#fff" opacity=".35"/>`;
  const hanger = (hs, id, neckPath) => `<clipPath id="${id}n"><path d="${neckPath}"/></clipPath><path d="M${CX} ${YN + 3} V78 A14 14 0 1 0 ${CX - 14} 62" fill="none" stroke="#8d8f93" stroke-width="3.4" stroke-linecap="round"/>
<g clip-path="url(#${id}n)"><path d="M${CX - hs + 6} ${YN + 22} Q${CX - hs * 0.4} ${YN + 4} ${CX} ${YN + 1} Q${CX + hs * 0.4} ${YN + 4} ${CX + hs - 6} ${YN + 22}" fill="none" stroke="#9c7445" stroke-width="8" stroke-linecap="round"/>
<path d="M${CX - hs + 6} ${YN + 20} Q${CX - hs * 0.4} ${YN + 2} ${CX} ${YN - 1} Q${CX + hs * 0.4} ${YN + 2} ${CX + hs - 6} ${YN + 20}" fill="none" stroke="#c79a62" stroke-width="3.4" stroke-linecap="round"/></g>`;
  const label = (y) => `<rect x="${CX - 13}" y="${y}" width="26" height="10" rx="1" fill="#f3ead8"/><text x="${CX}" y="${y + 7.4}" text-anchor="middle" font-size="5.6" font-family="Newsreader, Georgia, serif" font-style="italic" fill="#5b4a2f">Sidra</text>`;
  const button = (x, y, kind, r = 3.4) => {
    const c = { plain: ['#f6f5f1', '#c9c7c0'], pearl: ['#f4efe4', '#bdb39f'], gold: ['#d9b45c', '#8a6a23'] }[kind] || ['#f6f5f1', '#c9c7c0'];
    return `<circle cx="${f(x)}" cy="${f(y)}" r="${r}" fill="${c[0]}" stroke="${c[1]}" stroke-width=".8"/>${kind === 'gold' ? '' : `<circle cx="${f(x - 0.9)}" cy="${f(y)}" r=".55" fill="${c[1]}"/><circle cx="${f(x + 0.9)}" cy="${f(y)}" r=".55" fill="${c[1]}"/>`}${kind === 'pearl' ? `<circle cx="${f(x - 1)}" cy="${f(y - 1.2)}" r="1" fill="#fff" opacity=".8"/>` : ''}`;
  };
  const dimLine = (a, b, text, off = [0, 0]) => {
    const d = [b[0] - a[0], b[1] - a[1]], l = Math.hypot(...d) || 1, n = [-d[1] / l * 6, d[0] / l * 6], m = lerp(a, b, 0.5);
    const k = (window.SidraDraw && window.SidraDraw.dimScale) || 1, tw = (text.length * 6.4 + 14) * k; // k: bigger labels when the picture is small (phones)
    return `<g class="dim"><path d="M${p(a)} L${p(b)} M${p(add(a, n))} L${p(add(a, n, -1))} M${p(add(b, n))} L${p(add(b, n, -1))}" stroke="#1f1d1a" stroke-width="${f(1.4 * k)}" fill="none"/><rect x="${f(m[0] + off[0] * k - tw / 2)}" y="${f(m[1] + off[1] * k - 11 * k)}" width="${f(tw)}" height="${f(22 * k)}" rx="${f(11 * k)}" fill="#1f1d1a"/><text x="${f(m[0] + off[0] * k)}" y="${f(m[1] + off[1] * k + 4.2 * k)}" text-anchor="middle" font-size="${f(12 * k)}" font-weight="600" font-family="Hanken Grotesk, system-ui, sans-serif" fill="#fff">${text}</text></g>`;
  };

  /* shared: sleeve geometry for one side (sg = -1 left of the picture, 1 right) */
  const sleeve = (sg, sh, arm, len, cuffHalf, deg) => {
    const t = deg * Math.PI / 180, dir = [Math.cos(t) * sg, Math.sin(t)], nrm = [-Math.sin(t) * sg, Math.cos(t)];
    const top = add(sh, dir, len), bot = add(top, nrm, cuffHalf * 2);
    const at = (d) => [add(top, dir, -d), lerp(bot, arm, d / dist(bot, arm))]; // a line across the sleeve, d back from the cuff
    return { sh, arm, top, bot, dir, nrm, at, path: `M${p(sh)} L${p(top)} L${p(bot)} L${p(arm)} Z` };
  };

  /* ---------------- dishdasha ---------------- */
  function dishdasha(o, opt = {}) {
    const id = opt.id || 'g', m = o.m, col = o.colour, dark = lum(col) < 0.4;
    const line = dark ? mix(col, '#ffffff', 0.22) : mix(col, '#2a2118', 0.22), inner = mix(col, '#1a140c', dark ? 0.45 : 0.3);
    const ease = { slim: 4, regular: 8, loose: 13 }[o.fit] ?? 8;
    const hs = m.shoulder * S / 2, C = (m.chest / 2 + ease) * S / 2, L = m.length * S, Hh = C + L * 0.05;
    const nw = m.neck / (2 * Math.PI) * S * 1.2, collar = o.style === 'saudi' || o.style === 'kuwaiti', nd = collar ? 11 : 19;
    const shY = YN + 13, armY = shY + 23 * S, hemY = YN + L, nY = YN + 4;
    const nL = [CX - nw, nY], nR = [CX + nw, nY], neckBottom = nY + nd;
    const sl = [-1, 1].map((sg) => sleeve(sg, [CX + sg * hs, shY], [CX + sg * C, armY], m.sleeve * S, 8 * S / 2 * (o.fit === 'loose' ? 1.12 : 1), 62));
    const body = `M${p(nL)} L${CX - hs} ${shY} Q${CX - C - 2} ${shY + 40} ${CX - C} ${armY} L${CX - Hh} ${hemY} Q${CX} ${hemY + 12} ${CX + Hh} ${hemY} L${CX + C} ${armY} Q${CX + C + 2} ${shY + 40} ${CX + hs} ${shY} L${p(nR)} Q${CX} ${nY + nd * 2} ${p(nL)} Z`;
    const neckCurve = (off = 0) => `M${f(CX - nw - off * 0.6)} ${f(nY - off * 0.1)} Q${CX} ${f(nY + nd * 2 + off * 2)} ${f(CX + nw + off * 0.6)} ${f(nY - off * 0.1)}`;
    const thread = o.thread === 'tone' ? (dark ? mix(col, '#ffffff', 0.4) : mix(col, '#6b5a43', 0.45)) : o.thread;
    let out = '';

    // what you see through the neck, the hanger, then the cloth
    const hole = `M${f(CX - nw - 1)} ${nY + 1} Q${CX} ${nY - 13} ${f(CX + nw + 1)} ${nY + 1} Q${CX} ${nY + nd * 2 + 2} ${f(CX - nw - 1)} ${nY + 1} Z`;
    out += `<g filter="url(#${id}s)"><path d="${hole}" fill="${inner}"/>${label(nY - 3)}${hanger(hs, id, hole)}`;
    out += sl.map((s) => `<path d="${s.path}" fill="${mix(col, '#000000', 0.045)}"/>`).join('') + `<path d="${body}" fill="${col}"/></g>`;
    // light and shade, folds, weave
    const [, , texOp] = TEX[o.tex] || TEX.fine;
    out += `<g clip-path="url(#${id}c)"><rect x="${CX - Hh - 10}" y="${YN}" width="${Hh * 2 + 20}" height="${L + 30}" fill="url(#${id}g)"/><rect x="${CX - Hh}" y="${YN}" width="${Hh * 2}" height="${L + 30}" fill="url(#${id}h)"/>`;
    out += `<g filter="url(#${id}b)" fill="none">` + [[-0.62, -0.7, 0.1], [-0.2, -0.3, 0.06], [0.28, 0.36, 0.07], [0.66, 0.74, 0.11]].map(([a, b, op]) => `<path d="M${f(CX + C * a)} ${f(armY + 110)} Q${f(CX + C * a * 1.1)} ${f((armY + hemY) / 2)} ${f(CX + Hh * b)} ${hemY}" stroke="#000" stroke-width="9" opacity="${op}"/><path d="M${f(CX + C * a + 14)} ${f(armY + 130)} Q${f(CX + C * a * 1.1 + 15)} ${f((armY + hemY) / 2)} ${f(CX + Hh * b + 16)} ${hemY}" stroke="#fff" stroke-width="7" opacity="${dark ? 0.05 : 0.16}"/>`).join('');
    out += sl.map((s) => `<path d="M${p(s.arm)} L${p(s.bot)}" stroke="#000" stroke-width="16" opacity=".12"/><path d="M${p(lerp(s.sh, s.arm, 0.3))} L${p(lerp(s.top, s.bot, 0.3))}" stroke="#fff" stroke-width="9" opacity="${dark ? 0.05 : 0.14}"/>`).join('') + '</g>';
    out += `<rect width="${W}" height="${H}" filter="url(#${id}w)" opacity="${texOp}"/></g>`;
    // seams and hems
    out += `<g fill="none" stroke="${line}" stroke-width="1.1" stroke-linejoin="round"><path d="${body}"/>${sl.map((s) => `<path d="${s.path}"/><path d="M${p(s.sh)} Q${f(s.arm[0] + (s.sh[0] > CX ? 5 : -5))} ${f(s.sh[1] + 50)} ${p(s.arm)}" opacity=".7"/>`).join('')}<path d="M${f(CX - Hh + 2)} ${hemY - 9} Q${CX} ${hemY + 3} ${f(CX + Hh - 2)} ${hemY - 9}" stroke-dasharray="3 2.4" opacity=".65"/></g>`;

    // neck, collar, placket
    if (!collar) {
      const band = o.style === 'omani' ? 7.5 : 4.5;
      out += `<path d="${neckCurve(band / 3)}" fill="none" stroke="${mix(col, dark ? '#ffffff' : '#000000', 0.05)}" stroke-width="${band}"/><path d="${neckCurve(band / 3 + band / 2.2)}" fill="none" stroke="${line}" stroke-width=".9"/><path d="${neckCurve(-0.4)}" fill="none" stroke="${line}" stroke-width="1"/>`;
      const pl = o.style === 'omani' ? 66 : 54, py = neckBottom + (o.style === 'omani' ? 4 : 2);
      out += `<path d="M${CX} ${py} V${py + pl}" stroke="${line}" stroke-width="1.2"/><path d="M${CX - 6.5} ${py + 3} V${py + pl} H${CX + 6.5} V${py + 3}" fill="none" stroke="${line}" stroke-width=".8" stroke-dasharray="3 2.4" opacity=".7"/>`;
      if (o.emb !== 'none' && o.style === 'omani') {
        out += rails(o.emb, thread, (off) => neckCurve(band + 2.5 + off));
        out += rails(o.emb, thread, (off) => `M${f(CX - 10 - off)} ${f(py + 8)} V${f(py + pl + 4 + off)} H${f(CX + 10 + off)} V${f(py + 8)}`);
      }
      if (o.tassel !== 'none') {
        const tc = o.tasselColour === 'match' ? mix(col, dark ? '#ffffff' : '#3b2f20', 0.12) : o.tasselColour, td = mix(tc, '#000000', 0.25);
        const tx = o.style === 'omani' ? CX + 15 : CX, ty = o.style === 'omani' ? neckBottom - 3 : neckBottom + 3;
        const tl = (o.style === 'omani' ? { short: 38, classic: 58, long: 84 } : { short: 120, classic: 170, long: 220 })[o.tassel] || 58;
        const cord = o.style === 'omani' ? 9 : tl * 0.55, bw = o.style === 'omani' ? 5.2 : 3.6, by = ty + cord, bl = tl - cord;
        out += `<g><path d="M${tx} ${ty} V${f(by)}" stroke="${td}" stroke-width="2.2"/><ellipse cx="${tx}" cy="${f(by + 3)}" rx="${bw * 0.72}" ry="3.6" fill="${tc}" stroke="${td}" stroke-width=".7"/><path d="M${f(tx - bw * 0.7)} ${f(by + 5)} L${f(tx - bw)} ${f(by + bl)} Q${tx} ${f(by + bl + 3)} ${f(tx + bw)} ${f(by + bl)} L${f(tx + bw * 0.7)} ${f(by + 5)} Z" fill="${tc}" stroke="${td}" stroke-width=".7"/>${[-0.5, 0, 0.5].map((k) => `<path d="M${f(tx + bw * k * 0.9)} ${f(by + 8)} L${f(tx + bw * k * 1.3)} ${f(by + bl)}" stroke="${td}" stroke-width=".6" opacity=".7"/>`).join('')}</g>`;
      }
    } else {
      const h = o.style === 'saudi' ? 21 : 15, top = nY - h;
      out += `<path d="M${f(CX - nw + 2)} ${top + 3} Q${CX} ${top - 12} ${f(CX + nw - 2)} ${top + 3} L${p(nR)} Q${CX} ${nY + nd * 2} ${p(nL)} Z" fill="${inner}"/>${label(top - 1)}`;
      out += `<path d="M${p(nL)} Q${CX} ${nY + nd * 2} ${p(nR)} L${f(CX + nw - 2)} ${top + 3} Q${CX} ${f(top + nd * 2 + 1)} ${f(CX - nw + 2)} ${top + 3} Z" fill="${mix(col, dark ? '#ffffff' : '#000000', 0.03)}" stroke="${line}" stroke-width="1.1" stroke-linejoin="round"/>`;
      out += `<path d="M${f(CX - nw + 4)} ${top + 7} Q${CX} ${f(top + nd * 2 + 5)} ${f(CX + nw - 4)} ${top + 7}" fill="none" stroke="${line}" stroke-width=".7" stroke-dasharray="3 2.4" opacity=".7"/><path d="M${CX + 0.5} ${f(top + nd + 1)} V${f(neckBottom)}" stroke="${line}" stroke-width="1.1"/>`;
      out += o.style === 'saudi' ? button(CX - 6, top + nd + 6.5, o.buttons, 2.6) + button(CX - 6, top + nd + 15, o.buttons, 2.6) : button(CX - 6.5, top + nd + 8.5, o.buttons, 2.8);
      const py = neckBottom, pl = o.style === 'saudi' ? 250 : 210;
      if (o.style === 'saudi') {
        out += `<rect x="${CX - 12}" y="${py - 1}" width="24" height="${pl}" fill="${mix(col, dark ? '#ffffff' : '#000000', 0.025)}" stroke="${line}" stroke-width="1"/><path d="M${CX - 8.5} ${py + 2} V${py + pl - 4} M${CX + 8.5} ${py + 2} V${py + pl - 4}" stroke="${line}" stroke-width=".7" stroke-dasharray="3 2.4" opacity=".7"/>`;
        for (let i = 0; i < 4; i++) out += button(CX, py + 30 + i * 58, o.buttons);
      } else out += `<path d="M${CX} ${py} V${py + pl}" stroke="${line}" stroke-width="1.1"/><path d="M${CX + 15} ${py + 3} V${py + pl} H${CX}" fill="none" stroke="${line}" stroke-width=".7" stroke-dasharray="3 2.4" opacity=".7"/>`;
    }

    // cuffs
    for (const s of sl) {
      const seg = (d) => { const [a, b] = s.at(d); return `M${p(a)} L${p(b)}`; };
      if (o.cuff === 'open') out += `<path d="${seg(9)}" stroke="${line}" stroke-width=".8" stroke-dasharray="3 2.4" opacity=".7" fill="none"/>`;
      else {
        const d = o.cuff === 'link' ? 30 : 21, [a, b] = s.at(d), [a0, b0] = s.at(0);
        out += `<path d="M${p(a)} L${p(b)} L${p(b0)} L${p(a0)} Z" fill="${mix(col, dark ? '#ffffff' : '#000000', 0.03)}" stroke="${line}" stroke-width="1"/><path d="${seg(d - 3.5)}" stroke="${line}" stroke-width=".7" stroke-dasharray="3 2.4" opacity=".7" fill="none"/>`;
        const c = lerp(lerp(a, a0, 0.5), lerp(b, b0, 0.5), 0.3);
        out += o.cuff === 'link' ? `<rect x="${f(c[0] - 3.6)}" y="${f(c[1] - 3.6)}" width="7.2" height="7.2" rx="1.4" fill="#cfd2d6" stroke="#7d8187" stroke-width=".8"/><rect x="${f(c[0] - 1.6)}" y="${f(c[1] - 1.6)}" width="3.2" height="3.2" fill="#1f2a44"/>` : button(c[0], c[1], o.buttons, 3);
      }
      if (o.emb !== 'none' && o.style === 'omani') out += rails(o.emb, thread, (off) => seg((o.cuff === 'open' ? 15 : o.cuff === 'link' ? 36 : 27) + off));
    }
    // pocket
    if (o.pocket === 'chest') {
      const px = CX + C * 0.46, py = YN + 44 * S * 0.62, w = 23, hgt = 54;
      out += `<path d="M${f(px - w)} ${f(py)} H${f(px + w)} V${f(py + hgt - 12)} L${f(px)} ${f(py + hgt)} L${f(px - w)} ${f(py + hgt - 12)} Z" fill="${mix(col, dark ? '#ffffff' : '#000000', 0.02)}" stroke="${line}" stroke-width="1"/><path d="M${f(px - w + 3)} ${f(py + 7)} H${f(px + w - 3)}" stroke="${line}" stroke-width=".7" stroke-dasharray="3 2.4" opacity=".7"/>`;
    }
    // side pockets are in every dishdasha: a short stitched opening on each hip
    out += [-1, 1].map((sg) => { const y = armY + 70, x = CX + sg * (C + (y - armY) / (hemY - armY) * (Hh - C) - 7); return `<path d="M${f(x)} ${y} L${f(x + sg * 4)} ${y + 62}" stroke="${line}" stroke-width=".9" opacity=".7"/>`; }).join('');

    // a kumma on the shelf beside it
    if (o.kumma) {
      const kx = 528, ky = 560, kc = dark ? '#f1ece2' : '#fbf8f1', kt = o.thread === 'tone' ? '#5b4a36' : o.thread;
      out += `<g><rect x="${kx - 58}" y="${ky + 46}" width="116" height="8" rx="2" fill="#b58a56"/><rect x="${kx - 58}" y="${ky + 54}" width="116" height="3" fill="#000" opacity=".12"/><path d="M${kx - 36} ${ky + 46} V${ky + 10} Q${kx} ${ky - 6} ${kx + 36} ${ky + 10} V${ky + 46} Z" fill="${kc}" stroke="#b9ad98" stroke-width="1"/><ellipse cx="${kx}" cy="${ky + 9}" rx="36" ry="8" fill="${mix(kc, '#000000', 0.04)}" stroke="#b9ad98" stroke-width="1"/>${[18, 27, 36].map((y, i) => `<path d="M${kx - 35} ${ky + y} Q${kx} ${ky + y + 7} ${kx + 35} ${ky + y}" fill="none" stroke="${kt}" stroke-width="${i === 1 ? 3.4 : 1.2}" ${i === 1 ? 'stroke-dasharray="0 6.5" stroke-linecap="round"' : ''}/>`).join('')}<circle cx="${kx}" cy="${ky + 9}" r="3" fill="none" stroke="${kt}" stroke-width="1.2"/></g>`;
    }

    // measuring lines
    const u = opt.unit || ((cm) => `${cm} cm`);
    if (opt.dim === 'length') out += dimLine([CX - Hh - 34, shY], [CX - Hh - 34, hemY], u(m.length), [0, 0]);
    if (opt.dim === 'shoulder') out += dimLine([CX - hs, shY - 30], [CX + hs, shY - 30], u(m.shoulder), [0, -16]);
    if (opt.dim === 'chest') out += dimLine([CX - C, armY + 16], [CX + C, armY + 16], u(m.chest), [0, 0]);
    if (opt.dim === 'sleeve') out += dimLine(add(sl[1].sh, sl[1].nrm, -18), add(sl[1].top, sl[1].nrm, -18), u(m.sleeve), [0, 0]);
    if (opt.dim === 'neck') out += dimLine([CX - nw, nY + nd * 2 + 26], [CX + nw, nY + nd * 2 + 26], u(m.neck), [0, 18]);

    const cuffC = lerp(sl[1].top, sl[1].bot, 0.5);
    return {
      svg: frame(id, col, o.tex, `<path d="${body}"/>${sl.map((s) => `<path d="${s.path}"/>`).join('')}`, (opt.bare ? '' : rail(id)) + out),
      views: { full: [0, 0, W, H], collar: [CX - 120, YN - 62, 240, 240], cuff: [cuffC[0] - 125, cuffC[1] - 150, 230, 230], chest: [CX - 150, YN + 30, 300, 300], hem: [CX - 230, hemY - 250, 460, 300] },
    };
  }

  /* ---------------- abaya ---------------- */
  function abaya(o, opt = {}) {
    const id = opt.id || 'g', m = o.m, col = o.colour, dark = lum(col) < 0.4;
    const line = dark ? mix(col, '#ffffff', 0.26) : mix(col, '#2a2118', 0.24), inner = mix(col, dark ? '#000000' : '#1a140c', dark ? 0.5 : 0.3);
    const ease = { slim: 7, regular: 12, loose: 18 }[o.fit] ?? 12;
    const hs = m.shoulder * S / 2, C = Math.max((m.bust / 2 + ease) * S / 2, (m.hips / 2 + ease - 4) * S / 2), L = m.length * S, Hh = C + L * (o.cut === 'butterfly' ? 0.2 : 0.15);
    const nw = 29, open = o.cut === 'open', nd = open ? 30 : 15;
    const shY = YN + 12, armY = shY + 24 * S, hemY = YN + L, nY = YN + 4, nL = [CX - nw, nY], nR = [CX + nw, nY];
    const cuffHalf = { straight: 10, bell: 17, cuffed: 6.2 }[o.sleeve] * S / 2;
    const fly = o.cut === 'butterfly';
    const sl = [-1, 1].map((sg) => sleeve(sg, [CX + sg * hs, shY], [CX + sg * C, armY + (fly ? 150 : 0)], m.sleeve * S, fly ? 11 * S / 2 : cuffHalf, fly ? 44 : 60));
    const neck = open ? `L${CX} ${nY + nd * 2}` : `Q${CX} ${nY + nd * 2}`;
    const body = `M${p(nL)} L${CX - hs} ${shY} ${fly ? `L${p(sl[0].top)} L${p(sl[0].bot)} Q${f(CX - C - 40)} ${f(armY + 90)} ${f(CX - C)} ${f(armY + 150)}` : `Q${CX - C - 2} ${shY + 40} ${CX - C} ${armY}`} L${CX - Hh} ${hemY} Q${CX} ${hemY + 14} ${CX + Hh} ${hemY} ${fly ? `L${f(CX + C)} ${f(armY + 150)} Q${f(CX + C + 40)} ${f(armY + 90)} ${p(sl[1].bot)} L${p(sl[1].top)} L${CX + hs} ${shY}` : `L${CX + C} ${armY} Q${CX + C + 2} ${shY + 40} ${CX + hs} ${shY}`} L${p(nR)} ${neck} ${p(nL)} Z`;
    const trimC = { tone: dark ? mix(col, '#ffffff', 0.38) : mix(col, '#000000', 0.35), gold: '#c9a24e', silver: '#c8ccd2', copper: '#b9774f', pearl: '#efe7d6' }[o.trimColour] || '#c9a24e';
    let out = '';

    const hole = `M${CX - nw - 1} ${nY + 1} Q${CX} ${nY - 13} ${CX + nw + 1} ${nY + 1} ${open ? 'L' : 'Q'}${CX} ${nY + nd * 2 + 2} ${open ? '' : `${CX - nw - 1} ${nY + 1}`} Z`;
    out += `<g filter="url(#${id}s)"><path d="${hole}" fill="${inner}"/>${label(nY - 3)}${hanger(hs, id, hole)}`;
    out += (fly ? '' : sl.map((s) => `<path d="${s.path}" fill="${mix(col, dark ? '#ffffff' : '#000000', dark ? 0.03 : 0.05)}"/>`).join('')) + `<path d="${body}" fill="${col}"/></g>`;
    const [, , texOp] = TEX[o.tex] || TEX.nida;
    out += `<g clip-path="url(#${id}c)"><rect x="${CX - Hh - 150}" y="${YN}" width="${Hh * 2 + 300}" height="${L + 30}" fill="url(#${id}g)" opacity="${dark ? 1.6 : 1}"/><rect x="${CX - Hh}" y="${YN}" width="${Hh * 2}" height="${L + 30}" fill="url(#${id}h)"/>`;
    out += `<g filter="url(#${id}b)" fill="none">` + [[-0.7, -0.78, 0.16], [-0.34, -0.46, 0.1], [0.1, 0.14, 0.08], [0.42, 0.56, 0.1], [0.72, 0.82, 0.16]].map(([a, b, op]) => `<path d="M${f(CX + C * a)} ${f(armY + 70)} Q${f(CX + C * a * 1.15)} ${f((armY + hemY) / 2)} ${f(CX + Hh * b)} ${hemY}" stroke="#000" stroke-width="10" opacity="${op}"/><path d="M${f(CX + C * a + 15)} ${f(armY + 90)} Q${f(CX + C * a * 1.15 + 16)} ${f((armY + hemY) / 2)} ${f(CX + Hh * b + 18)} ${hemY}" stroke="#fff" stroke-width="8" opacity="${dark ? 0.07 : 0.16}"/>`).join('');
    out += sl.map((s) => `<path d="M${p(s.arm)} L${p(s.bot)}" stroke="#000" stroke-width="16" opacity=".14"/><path d="M${p(lerp(s.sh, s.arm, 0.3))} L${p(lerp(s.top, s.bot, 0.3))}" stroke="#fff" stroke-width="10" opacity="${dark ? 0.06 : 0.14}"/>`).join('') + '</g>';
    out += `<rect width="${W}" height="${H}" filter="url(#${id}w)" opacity="${texOp}"/></g>`;
    out += `<g fill="none" stroke="${line}" stroke-width="1.1" stroke-linejoin="round"><path d="${body}"/>${fly ? sl.map((s) => `<path d="M${p(lerp(s.top, s.bot, 0.5))} Q${f(s.arm[0] + (s.sh[0] > CX ? 30 : -30))} ${f(armY + 60)} ${f(CX + (s.sh[0] > CX ? 1 : -1) * C * 0.82)} ${f(armY + 210)}" stroke-dasharray="3 2.4" opacity=".55"/>`).join('') : sl.map((s) => `<path d="${s.path}"/><path d="M${p(s.sh)} Q${f(s.arm[0] + (s.sh[0] > CX ? 5 : -5))} ${f(s.sh[1] + 50)} ${p(s.arm)}" opacity=".7"/>`).join('')}<path d="M${f(CX - Hh + 2)} ${hemY - 9} Q${CX} ${hemY + 5} ${f(CX + Hh - 2)} ${hemY - 9}" stroke-dasharray="3 2.4" opacity=".6"/></g>`;
    // neckline and front
    if (open) out += `<path d="M${p(nL)} L${CX} ${nY + nd * 2} L${p(nR)}" fill="none" stroke="${line}" stroke-width="1.2"/><path d="M${CX + 3} ${nY + nd * 2 + 4} V${hemY + 5}" stroke="#000" stroke-width="5" opacity=".22" filter="url(#${id}b)"/><path d="M${CX} ${nY + nd * 2} V${hemY + 6}" stroke="${line}" stroke-width="1.3"/>`;
    else out += `<path d="M${p(nL)} Q${CX} ${nY + nd * 2} ${p(nR)}" fill="none" stroke="${mix(col, dark ? '#ffffff' : '#000000', 0.06)}" stroke-width="5"/><path d="M${f(CX - nw - 2)} ${nY} Q${CX} ${nY + nd * 2 + 7} ${f(CX + nw + 2)} ${nY}" fill="none" stroke="${line}" stroke-width=".9"/>`;
    // sleeves: gathered cuff or a plain stitched hem
    for (const s of sl) {
      const seg = (d) => { const [a, b] = s.at(d); return `M${p(a)} L${p(b)}`; };
      if (o.sleeve === 'cuffed' && !fly) { const [a, b] = s.at(20), [a0, b0] = s.at(0); out += `<path d="M${p(a)} L${p(b)} L${p(b0)} L${p(a0)} Z" fill="${mix(col, dark ? '#ffffff' : '#000000', 0.04)}" stroke="${line}" stroke-width="1"/>` + [0.2, 0.4, 0.6, 0.8].map((t) => `<path d="M${p(lerp(a, b, t))} L${p(add(lerp(a, b, t), s.dir, -16))}" stroke="${line}" stroke-width=".7" opacity=".6"/>`).join(''); }
      else out += `<path d="${seg(7)}" stroke="${line}" stroke-width=".8" stroke-dasharray="3 2.4" opacity=".6" fill="none"/>`;
      if (o.trim !== 'none' && o.trimAt.cuffs) out += rails(o.trim, trimC, (off) => seg((o.sleeve === 'cuffed' && !fly ? 4 : 14) + off));
    }
    if (o.trim !== 'none' && o.trimAt.front) out += open ? rails(o.trim, trimC, (off) => `M${f(CX - 9 - off)} ${hemY - 2} V${f(nY + nd * 2 + 14 + off * 1.6)} L${f(CX - nw + 6 - off * 0.7)} ${f(nY + 8)}`) + rails(o.trim, trimC, (off) => `M${f(CX + 9 + off)} ${hemY - 2} V${f(nY + nd * 2 + 14 + off * 1.6)} L${f(CX + nw - 6 + off * 0.7)} ${f(nY + 8)}`) : rails(o.trim, trimC, (off) => `M${f(CX - nw - 3 - off * 0.5)} ${nY + 1} Q${CX} ${f(nY + nd * 2 + 12 + off * 2)} ${f(CX + nw + 3 + off * 0.5)} ${nY + 1}`) + rails(o.trim, trimC, (off) => `M${f(CX - 7 + off)} ${f(nY + nd + 22)} V${f(nY + nd + 200)}`);
    if (o.trim !== 'none' && o.trimAt.hem) out += rails(o.trim, trimC, (off) => `M${f(CX - Hh + 3 + off * 0.14)} ${f(hemY - 22 - off)} Q${CX} ${f(hemY - 8 - off)} ${f(CX + Hh - 3 - off * 0.14)} ${f(hemY - 22 - off)}`);

    // the matching sheila, folded over the rail
    if (o.sheila) {
      const sx = 508, sw = 58, sy = 52, shh = 250, sc = mix(col, dark ? '#ffffff' : '#000000', 0.03);
      out += `<g filter="url(#${id}s)"><path d="M${sx - sw / 2} ${sy} Q${sx} ${sy - 9} ${sx + sw / 2} ${sy} V${sy + shh} Q${sx} ${sy + shh + 7} ${sx - sw / 2} ${sy + shh} Z" fill="${sc}"/></g><path d="M${sx - sw / 2} ${sy} Q${sx} ${sy - 9} ${sx + sw / 2} ${sy} V${sy + shh} Q${sx} ${sy + shh + 7} ${sx - sw / 2} ${sy + shh} Z" fill="none" stroke="${line}" stroke-width="1"/><path d="M${sx - 8} ${sy + 2} V${sy + shh + 3} M${sx + 12} ${sy + 2} V${sy + shh + 2}" stroke="${dark ? '#fff' : '#000'}" stroke-width="5" opacity=".07" filter="url(#${id}b)"/>${o.trim !== 'none' ? rails(o.trim, trimC, (off) => `M${sx - sw / 2 + 2} ${f(sy + shh - 12 - off)} Q${sx} ${f(sy + shh - 6 - off)} ${sx + sw / 2 - 2} ${f(sy + shh - 12 - off)}`) : ''}`;
    }

    const u = opt.unit || ((cm) => `${cm} cm`);
    if (opt.dim === 'length') out += dimLine([CX - Hh - 30, shY], [CX - Hh - 30, hemY], u(m.length));
    if (opt.dim === 'shoulder') out += dimLine([CX - hs, shY - 30], [CX + hs, shY - 30], u(m.shoulder), [0, -16]);
    if (opt.dim === 'bust') out += dimLine([CX - C, armY + 16], [CX + C, armY + 16], u(m.bust));
    if (opt.dim === 'hips') out += dimLine([CX - C - 14, armY + 130], [CX + C + 14, armY + 130], u(m.hips));
    if (opt.dim === 'sleeve') out += dimLine(add(sl[1].sh, sl[1].nrm, -18), add(sl[1].top, sl[1].nrm, -18), u(m.sleeve));

    const cuffC = lerp(sl[1].top, sl[1].bot, 0.5);
    return {
      svg: frame(id, col, o.tex, `<path d="${body}"/>${fly ? '' : sl.map((s) => `<path d="${s.path}"/>`).join('')}`, (opt.bare ? '' : rail(id)) + out),
      views: { full: [0, 0, W, H], collar: [CX - 130, YN - 62, 260, 260], cuff: [cuffC[0] - 135, cuffC[1] - 160, 250, 250], chest: [CX - 150, YN + 30, 300, 300], hem: [CX - 240, hemY - 250, 480, 310] },
    };
  }

  window.SidraDraw = { dishdasha, abaya, W, H };
})();
