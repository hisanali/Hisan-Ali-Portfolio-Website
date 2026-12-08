/* Mirage Fest — everything drawn: merch in SVG, artist art, the site map and the e-ticket canvas. */
(() => {
  'use strict';
  let uid = 0;
  const id = (p) => `${p}${++uid}`;

  // a small seeded random so every artist gets the same art each visit
  function seeded(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return () => { h += 0x6D2B79F5; let t = h; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }

  /* --------------------------------------------------------------- artist art */
  function artist(name) {
    const r = seeded(name);
    const h1 = Math.floor(r() * 360), h2 = (h1 + 60 + Math.floor(r() * 120)) % 360, h3 = (h1 + 200 + Math.floor(r() * 60)) % 360;
    const x1 = 20 + r() * 60, y1 = 15 + r() * 50, x2 = 20 + r() * 60, y2 = 40 + r() * 50, ang = Math.floor(r() * 360);
    return `radial-gradient(circle at ${x1.toFixed(0)}% ${y1.toFixed(0)}%,hsl(${h1} 95% 66%) 0%,transparent 46%),`
      + `radial-gradient(circle at ${x2.toFixed(0)}% ${y2.toFixed(0)}%,hsl(${h2} 90% 60%) 0%,transparent 52%),`
      + `conic-gradient(from ${ang}deg at 50% 60%,hsl(${h3} 70% 22%),hsl(${h1} 80% 38%),hsl(${h2} 75% 26%),hsl(${h3} 70% 22%))`;
  }
  function initials(name) {
    const w = name.replace(/&/g, '').split(/\s+/).filter(Boolean);
    return (w[0][0] + (w[1] ? w[1][0] : w[0][1] || '')).toUpperCase();
  }

  /* --------------------------------------------------------------- merch */
  const sunPrint = (cx, cy, s, g) => `<g transform="translate(${cx} ${cy}) scale(${s})"><circle r="16" fill="url(#${g})"/><g fill="none" stroke="url(#${g})" stroke-width="2.6" stroke-linecap="round"><path d="M-24 22c6-4 10 4 16 0s10 4 16 0 10 4 16 0"/><path d="M-20 29c5-3 9 3 13 0s9 3 13 0 9 3 13 0"/></g></g>`;
  function defs(g, extra = '') {
    return `<defs><linearGradient id="${g}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3ef2d0"/><stop offset=".5" stop-color="#c9b8ff"/><stop offset="1" stop-color="#ff4fb8"/></linearGradient>${extra}</defs>`;
  }
  const shadow = '<ellipse cx="100" cy="182" rx="58" ry="7" fill="#05020e" opacity=".45"/>';
  const dark = (c) => /^#(1|2|0)/.test(c);

  const drawers = {
    tee(c, v = 'sun') {
      const g = id('g'), ink = dark(c) ? '#f6f2ff' : '#1b1238';
      let print = sunPrint(100, 82, 1.1, g);
      if (v === 'haze') print = `<g clip-path="url(#${g}c)">${[0, 1, 2, 3, 4, 5, 6, 7].map((k) => `<path d="M40 ${60 + k * 14}c15-8 25 8 40 0s25 8 40 0 25 8 40 0" fill="none" stroke="url(#${g})" stroke-width="6" opacity="${.9 - k * .07}"/>`).join('')}</g>`;
      if (v === 'lineup') print = `<g fill="${ink}" font-family="Unbounded,Arial Black,sans-serif" text-anchor="middle"><text x="100" y="72" font-size="15" font-weight="900">MIRAGE</text><text x="100" y="86" font-size="7" letter-spacing="2">FEST 2027</text>${[0, 1, 2, 3, 4].map((k) => `<rect x="${72 + (k % 2) * 4}" y="${94 + k * 9}" width="${56 - (k % 2) * 8}" height="3.4" rx="1.7" opacity=".75"/>`).join('')}</g>`;
      const body = 'M62 38 82 30c5 9 31 9 36 0l20 8 30 26-18 20-12-9v95H62V75l-12 9-18-20Z';
      return `<svg viewBox="0 0 200 200" aria-hidden="true">${defs(g, `<clipPath id="${g}c"><path d="${body}"/></clipPath><linearGradient id="${g}s" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity=".22"/><stop offset=".25" stop-color="#000" stop-opacity="0"/><stop offset=".75" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".22"/></linearGradient>`)}${shadow}<path d="${body}" fill="${c}" stroke="#c9b8ff" stroke-opacity=".4" stroke-width="1.5"/><path d="${body}" fill="url(#${g}s)"/><path d="M82 30c5 9 31 9 36 0" fill="none" stroke="#000" stroke-opacity=".25" stroke-width="3"/>${print}</svg>`;
    },
    hoodie(c) {
      const g = id('g');
      return `<svg viewBox="0 0 200 200" aria-hidden="true">${defs(g)}${shadow}<path d="M70 40c4-18 56-18 60 0l26 14 22 92-22 6-14-60v84H58V92l-14 60-22-6 22-92Z" fill="${c}" stroke="#c9b8ff" stroke-opacity=".4" stroke-width="1.5"/><path d="M78 40c2-10 42-10 44 0-4 14-40 14-44 0Z" fill="#000" opacity=".3"/><path d="M76 132h48v22H76z" fill="#000" opacity=".18" rx="6"/><path d="M92 50v20M108 50v20" stroke="#f6f2ff" stroke-width="2" stroke-linecap="round" opacity=".7"/><text x="100" y="112" text-anchor="middle" font-family="Unbounded,Arial Black,sans-serif" font-weight="900" font-size="17" fill="url(#${g})">MIRAGE</text></svg>`;
    },
    cap(c) {
      const g = id('g');
      return `<svg viewBox="0 0 200 200" aria-hidden="true">${defs(g, `<linearGradient id="${g}m" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".45" stop-color="#b9adf5"/><stop offset=".55" stop-color="#4b3d8c"/><stop offset="1" stop-color="#e6fff9"/></linearGradient>`)}${shadow}<path d="M44 124c0-44 26-70 58-70s56 26 56 70Z" fill="${c}" stroke="#c9b8ff" stroke-opacity=".4" stroke-width="1.5"/><path d="M44 124c40-12 74-12 114 0 10 3 30 10 26 22-30-10-90-16-140-10Z" fill="${c}" stroke="#000" stroke-opacity=".25" stroke-width="2"/><path d="M100 54v70M70 64c10 18 14 40 14 60M130 64c-10 18-14 40-14 60" stroke="#000" stroke-opacity=".16" stroke-width="2" fill="none"/><circle cx="100" cy="54" r="5" fill="url(#${g}m)"/>${sunPrint(100, 92, .85, g)}</svg>`;
    },
    bucket(c) {
      const g = id('g');
      return `<svg viewBox="0 0 200 200" aria-hidden="true">${defs(g)}${shadow}<ellipse cx="100" cy="132" rx="82" ry="22" fill="${c}" stroke="#000" stroke-opacity=".25" stroke-width="2"/><path d="M58 128l10-62c4-12 60-12 64 0l10 62c-26 8-58 8-84 0Z" fill="${c}"/><path d="M60 116c26 7 54 7 80 0" stroke="url(#${g})" stroke-width="7" fill="none"/><path d="M68 66c10-6 54-6 64 0" stroke="#000" stroke-opacity=".2" stroke-width="2" fill="none"/></svg>`;
    },
    bottle(c, v) {
      const g = id('g');
      const frost = v === 'frost';
      return `<svg viewBox="0 0 200 200" aria-hidden="true">${defs(g, `<linearGradient id="${g}b" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".0"/><stop offset=".22" stop-color="#fff" stop-opacity=".55"/><stop offset=".35" stop-color="#fff" stop-opacity="0"/><stop offset=".85" stop-color="#000" stop-opacity=".25"/></linearGradient>`)}${shadow}<rect x="86" y="18" width="28" height="22" rx="5" fill="#2a1d52"/><rect x="82" y="34" width="36" height="10" rx="3" fill="#3b2c6e"/><path d="M74 54c0-8 6-12 14-12h24c8 0 14 4 14 12v116c0 6-4 10-10 10H84c-6 0-10-4-10-10Z" fill="${c}" ${frost ? 'opacity=".8"' : ''}/>${frost ? `<path d="M80 110h40v56c0 4-3 7-7 7H87c-4 0-7-3-7-7Z" fill="url(#${g})" opacity=".85"/>` : `<rect x="74" y="92" width="52" height="46" fill="url(#${g})"/><text x="100" y="120" text-anchor="middle" font-family="Unbounded,Arial Black,sans-serif" font-weight="900" font-size="10" fill="#120a24">MIRAGE</text>`}<path d="M74 54c0-8 6-12 14-12h24c8 0 14 4 14 12v116c0 6-4 10-10 10H84c-6 0-10-4-10-10Z" fill="url(#${g}b)"/></svg>`;
    },
    poster(c, v) {
      const g = id('g');
      const sky = { one: ['#ff4fb8', '#3a1468'], sunrise: ['#ffc85a', '#ff4fb8'], lineup: ['#3ef2d0', '#1b1238'] }[v] || ['#c9b8ff', '#1b1238'];
      let art = `<circle cx="100" cy="86" r="30" fill="url(#${g})"/>${[0, 1, 2, 3, 4].map((k) => `<path d="M50 ${118 + k * 10}c12-6 22 6 34 0s22 6 34 0 22 6 32 0" fill="none" stroke="#fff" stroke-opacity="${.7 - k * .1}" stroke-width="3"/>`).join('')}`;
      if (v === 'lineup') art = `<text x="100" y="62" text-anchor="middle" font-family="Unbounded,Arial Black,sans-serif" font-weight="900" font-size="15" fill="url(#${g})">MIRAGE</text>${[0, 1, 2, 3, 4, 5, 6, 7].map((k) => `<rect x="${60 + (k % 3) * 4}" y="${76 + k * 9}" width="${80 - (k % 3) * 8}" height="${k < 2 ? 5 : 3}" rx="1.5" fill="#f6f2ff" opacity="${k < 2 ? .95 : .6}"/>`).join('')}`;
      if (v === 'sunrise') art = `<circle cx="100" cy="120" r="38" fill="#fff6d8" opacity=".9"/><rect x="46" y="120" width="108" height="44" fill="#3a1468"/>${[0, 1, 2, 3].map((k) => `<path d="M50 ${128 + k * 9}c12-5 22 5 34 0s22 5 34 0 22 5 32 0" fill="none" stroke="#ffc85a" stroke-opacity="${.85 - k * .15}" stroke-width="3"/>`).join('')}<path d="M46 120l20-26 16 14 18-30 22 26 14-10 18 26Z" fill="#1b1238"/>`;
      return `<svg viewBox="0 0 200 200" aria-hidden="true">${defs(g, `<linearGradient id="${g}p" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sky[1]}"/><stop offset="1" stop-color="${sky[0]}"/></linearGradient><clipPath id="${g}k"><rect x="46" y="22" width="108" height="142"/></clipPath>`)}${shadow}<rect x="42" y="18" width="116" height="150" rx="3" fill="#f6f2ff"/><g clip-path="url(#${g}k)"><rect x="46" y="22" width="108" height="142" fill="url(#${g}p)"/>${art}</g><text x="100" y="${v === 'lineup' ? 158 : 40}" text-anchor="middle" font-family="Syne Mono,monospace" font-size="7" fill="#fff" letter-spacing="2">18–19 FEB 2027</text></svg>`;
    },
    tote(c) {
      const g = id('g');
      return `<svg viewBox="0 0 200 200" aria-hidden="true">${defs(g)}${shadow}<path d="M76 66c0-34 48-34 48 0" fill="none" stroke="${c}" stroke-width="7" filter="brightness(.8)"/><path d="M76 66c0-34 48-34 48 0" fill="none" stroke="#000" stroke-opacity=".25" stroke-width="7"/><path d="M50 64h100l8 110H42Z" fill="${c}" stroke="#c9b8ff" stroke-opacity=".4" stroke-width="1.5"/>${sunPrint(100, 112, 1.3, g)}</svg>`;
    },
    shades() {
      const g = id('g');
      return `<svg viewBox="0 0 200 200" aria-hidden="true">${defs(g, `<linearGradient id="${g}l" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3ef2d0"/><stop offset=".35" stop-color="#9fd9ff"/><stop offset=".6" stop-color="#c9b8ff"/><stop offset=".8" stop-color="#ff4fb8"/><stop offset="1" stop-color="#ffc85a"/></linearGradient>`)}${shadow}<path d="M18 86l18-6M182 86l-18-6" stroke="#e9e4ff" stroke-width="5" stroke-linecap="round"/><path d="M30 82c0-8 6-12 14-12h40c8 0 12 4 12 10 0 22-10 40-34 40-22 0-32-18-32-38Z" fill="url(#${g}l)" stroke="#e9e4ff" stroke-width="4"/><path d="M170 82c0-8-6-12-14-12h-40c-8 0-12 4-12 10 0 22 10 40 34 40 22 0 32-18 32-38Z" fill="url(#${g}l)" stroke="#e9e4ff" stroke-width="4"/><path d="M96 82c3-4 5-4 8 0" stroke="#e9e4ff" stroke-width="4" fill="none"/><path d="M42 80c6-4 16-4 24 0M126 80c6-4 16-4 24 0" stroke="#fff" stroke-opacity=".8" stroke-width="3" stroke-linecap="round" fill="none"/></svg>`;
    },
    pins() {
      const g = id('g');
      return `<svg viewBox="0 0 200 200" aria-hidden="true">${defs(g)}${shadow}<g stroke="#e9e4ff" stroke-width="4"><circle cx="66" cy="78" r="30" fill="#1b1238"/><path d="M118 52l38 0 10 30-28 24-30-24Z" fill="#ff4fb8"/><rect x="74" y="116" width="62" height="46" rx="14" fill="#3ef2d0"/></g>${sunPrint(66, 74, .7, g)}<path d="M137 70l0 20" stroke="#120a24" stroke-width="5" stroke-linecap="round"/><circle cx="137" cy="62" r="3" fill="#120a24"/><path d="M86 134c8-5 14 5 22 0s14 5 22 0M86 146c8-5 14 5 22 0s14 5 22 0" stroke="#120a24" stroke-width="3.5" fill="none" stroke-linecap="round"/></svg>`;
    },
    bandana(c) {
      const g = id('g');
      const dots = [];
      const r = seeded('bandana');
      for (let k = 0; k < 26; k++) dots.push(`<circle cx="${(40 + r() * 120).toFixed(0)}" cy="${(40 + r() * 120).toFixed(0)}" r="${(2 + r() * 4).toFixed(1)}" fill="${['#3ef2d0', '#ffc85a', '#ff4fb8', '#f6f2ff'][k % 4]}"/>`);
      return `<svg viewBox="0 0 200 200" aria-hidden="true">${defs(g, `<clipPath id="${g}q"><path d="M100 20l80 80-80 80-80-80Z"/></clipPath>`)}${shadow}<path d="M100 20l80 80-80 80-80-80Z" fill="${c}"/><g clip-path="url(#${g}q)">${dots.join('')}<path d="M100 34l66 66-66 66-66-66Z" fill="none" stroke="url(#${g})" stroke-width="4"/>${sunPrint(100, 94, .9, g)}</g></svg>`;
    },
    fan(c) {
      const g = id('g');
      const ribs = [];
      for (let k = 0; k <= 10; k++) { const a = Math.PI + (k / 10) * Math.PI; ribs.push(`<path d="M100 150L${(100 + Math.cos(a) * 82).toFixed(1)} ${(150 + Math.sin(a) * 82).toFixed(1)}" stroke="#120a24" stroke-opacity=".35" stroke-width="2"/>`); }
      return `<svg viewBox="0 0 200 200" aria-hidden="true">${defs(g)}${shadow}<path d="M18 150A82 82 0 0 1 182 150L100 150Z" fill="url(#${g})"/>${ribs.join('')}<path d="M52 150A48 48 0 0 1 148 150" fill="none" stroke="${c}" stroke-width="5"/><rect x="94" y="146" width="12" height="34" rx="4" fill="#e9e4ff"/></svg>`;
    },
    glow() {
      const g = id('g');
      return `<svg viewBox="0 0 200 200" aria-hidden="true">${defs(g, `<filter id="${g}f" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4"/></filter>`)}${shadow}${['#3ef2d0', '#ff4fb8', '#ffc85a', '#c9b8ff'].map((col, k) => `<g transform="rotate(${-30 + k * 20} 100 110)"><ellipse cx="100" cy="110" rx="${70 - k * 8}" ry="${30 - k * 3}" fill="none" stroke="${col}" stroke-width="8" filter="url(#${g}f)" opacity=".7"/><ellipse cx="100" cy="110" rx="${70 - k * 8}" ry="${30 - k * 3}" fill="none" stroke="${col}" stroke-width="4"/></g>`).join('')}</svg>`;
    },
  };
  function merch(p, colour) {
    const fn = drawers[p.draw] || drawers.tee;
    return fn(colour || (p.colours ? p.colours[0].hex : '#1b1238'), p.variant);
  }

  /* --------------------------------------------------------------- site map */
  function mapSVG() {
    const g = id('m');
    const waves = [0, 1, 2, 3, 4].map((k) => `<path d="M0 ${536 + k * 18}c40-10 80 10 120 0s80 10 120 0 80 10 120 0 80 10 120 0 80 10 120 0 80 10 120 0 80 10 120 0 80 10 120 0 80 10 120 0" fill="none" stroke="#9ef7e6" stroke-opacity="${.45 - k * .07}" stroke-width="2"/>`).join('');
    return `<svg viewBox="0 0 1000 620" preserveAspectRatio="none" aria-hidden="true"><defs>
<linearGradient id="${g}sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1d6f7a"/><stop offset="1" stop-color="#0a2a3a"/></linearGradient>
<linearGradient id="${g}sand" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b1d4f"/><stop offset="1" stop-color="#3a2a5c"/></linearGradient>
<radialGradient id="${g}glow" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#c9b8ff" stop-opacity=".55"/><stop offset="1" stop-color="#c9b8ff" stop-opacity="0"/></radialGradient>
<pattern id="${g}grid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M40 0H0v40" fill="none" stroke="#c9b8ff" stroke-opacity=".06"/></pattern></defs>
<rect width="1000" height="620" fill="url(#${g}sand)"/>
<path d="M0 0h1000v96c-60 10-120-26-190-6s-120 30-190 4-140 22-210 8-120-26-190-8S80 110 0 92Z" fill="#170f30"/>
<path d="M0 0h1000v54c-80 22-140-16-210-4s-150 30-230 6-120-18-200 0S70 70 0 50Z" fill="#100a22"/>
<rect width="1000" height="620" fill="url(#${g}grid)"/>
<path d="M0 520c120-18 240 14 370 0s260-26 380-6 180 18 250 10V620H0Z" fill="url(#${g}sea)"/>${waves}
<path d="M0 520c120-18 240 14 370 0s260-26 380-6 180 18 250 10" fill="none" stroke="#f6f2ff" stroke-opacity=".5" stroke-width="3"/>
<rect x="20" y="20" width="200" height="70" rx="10" fill="#241848" stroke="#c9b8ff" stroke-opacity=".25"/>
${[0, 1, 2, 3, 4, 5, 6, 7].map((k) => `<rect x="${32 + k * 23}" y="34" width="14" height="22" rx="3" fill="#3a2a5c"/>`).join('')}
<path d="M0 104h1000" stroke="#4b3d7a" stroke-width="12"/><path d="M0 104h1000" stroke="#ffc85a" stroke-opacity=".35" stroke-width="1.5" stroke-dasharray="14 12"/>
<g fill="none" stroke="#c9b8ff" stroke-opacity=".38" stroke-width="5" stroke-linecap="round" stroke-dasharray="2 12">
<path d="M170 160C260 200 360 220 520 250S760 300 800 360"/><path d="M520 250C470 320 360 360 260 360"/><path d="M520 250c40 80 0 140-80 190"/><path d="M170 160c-40 80-20 200 20 280"/><path d="M800 360c60-40 90-100 80-200"/></g>
<rect x="110" y="140" width="120" height="44" rx="10" fill="#1b1238" stroke="#f6f2ff" stroke-opacity=".5" stroke-dasharray="6 6"/>
<ellipse cx="520" cy="250" rx="150" ry="70" fill="url(#${g}glow)"/>
<path d="M430 186h180l-24 46H454Z" fill="#c9b8ff" opacity=".9"/><path d="M440 232h160v14H440z" fill="#8f6bff"/>
${[0, 1, 2, 3, 4, 5].map((k) => `<path d="M${450 + k * 28} 186l${-40 + k * 16} -80" stroke="${['#3ef2d0', '#ff4fb8', '#ffc85a'][k % 3]}" stroke-opacity=".4" stroke-width="3"/>`).join('')}
<ellipse cx="800" cy="360" rx="78" ry="46" fill="#2a1d52" stroke="#c9b8ff" stroke-opacity=".7" stroke-width="3"/><path d="M730 360c20-30 120-30 140 0" fill="none" stroke="#c9b8ff" stroke-opacity=".5" stroke-width="2"/>
<circle cx="260" cy="360" r="62" fill="#2a1d52" stroke="#3ef2d0" stroke-opacity=".7" stroke-width="3"/><path d="M200 360a60 60 0 0 1 120 0M215 360a45 45 0 0 1 90 0M230 360a30 30 0 0 1 60 0" fill="none" stroke="#3ef2d0" stroke-opacity=".35" stroke-width="2"/>
<g fill="#ffc85a" opacity=".55">${[0, 1, 2, 3, 4, 5].map((k) => `<rect x="${600 + (k % 3) * 34}" y="${150 + Math.floor(k / 3) * 30}" width="24" height="18" rx="4"/>`).join('')}</g>
${[0, 1, 2, 3, 4, 5].map((k) => `<path d="M${828 + (k % 3) * 44} ${132 - Math.floor(k / 3) * 34}l16-22 16 22Z" fill="#f6f2ff" opacity=".4"/>`).join('')}
<path d="M600 520c-10 40 10 70 60 90" fill="none" stroke="#ffc85a" stroke-opacity=".25" stroke-width="2"/>
<text x="500" y="612" text-anchor="middle" font-family="Syne Mono,monospace" font-size="16" fill="#e6fff9" opacity=".85" letter-spacing="6">SEA OF OMAN</text>
<text x="980" y="40" text-anchor="end" font-family="Syne Mono,monospace" font-size="14" fill="#d3cbef" opacity=".8" letter-spacing="3">YITI ROAD</text>
<g transform="translate(950 470)"><circle r="26" fill="#120a26" stroke="#c9b8ff" stroke-opacity=".5"/><path d="M0-18l6 18H-6Z" fill="#ff4fb8"/><path d="M0 18l6-18H-6Z" fill="#c9b8ff"/><text y="-30" text-anchor="middle" font-family="Syne Mono,monospace" font-size="13" fill="#f6f2ff">N</text></g>
</svg>`;
  }

  /* --------------------------------------------------------------- e-ticket (decorative) */
  function ticket(cv, info) {
    const W = 1200, H = 520; const dpr = Math.min(devicePixelRatio || 1, 2);
    cv.width = W * dpr / 1.5; cv.height = H * dpr / 1.5;
    const c = cv.getContext('2d'); c.setTransform(dpr / 1.5, 0, 0, dpr / 1.5, 0, 0);
    const r = seeded(info.code);
    // body with notches
    c.save();
    c.beginPath();
    const rad = 34;
    c.moveTo(rad, 0); c.lineTo(W - rad, 0); c.quadraticCurveTo(W, 0, W, rad); c.lineTo(W, H - rad); c.quadraticCurveTo(W, H, W - rad, H); c.lineTo(rad, H); c.quadraticCurveTo(0, H, 0, H - rad); c.lineTo(0, rad); c.quadraticCurveTo(0, 0, rad, 0);
    c.closePath(); c.clip();
    const bg = c.createLinearGradient(0, 0, W, H);
    bg.addColorStop(0, '#1b1238'); bg.addColorStop(1, '#0b0618'); c.fillStyle = bg; c.fillRect(0, 0, W, H);
    // iridescent liquid bands
    for (let k = 0; k < 9; k++) {
      const gr = c.createLinearGradient(0, 0, 820, 0);
      gr.addColorStop(0, `hsla(${170 + k * 22},95%,65%,.0)`); gr.addColorStop(.5, `hsla(${170 + k * 22},95%,65%,.55)`); gr.addColorStop(1, `hsla(${300 + k * 8},95%,65%,.0)`);
      c.strokeStyle = gr; c.lineWidth = 18 - k;
      c.beginPath();
      for (let x = -20; x <= 840; x += 20) { const y = 300 + k * 22 + Math.sin(x / 70 + k * .8 + r() * .2) * 26; x === -20 ? c.moveTo(x, y) : c.lineTo(x, y); }
      c.stroke();
    }
    c.fillStyle = 'rgba(11,6,24,.55)'; c.fillRect(0, 0, 820, H);
    // text
    c.fillStyle = '#3ef2d0'; c.font = '400 22px "Syne Mono", monospace'; c.fillText('E-TICKET · ' + info.code, 56, 70);
    const tg = c.createLinearGradient(56, 90, 56, 190); tg.addColorStop(0, '#ffffff'); tg.addColorStop(.45, '#b9adf5'); tg.addColorStop(.52, '#4b3d8c'); tg.addColorStop(1, '#e6fff9');
    c.fillStyle = tg; c.font = '900 92px "Unbounded", "Arial Black", sans-serif'; c.fillText('MIRAGE', 50, 172);
    c.fillStyle = '#f6f2ff'; c.font = '300 44px "Unbounded", "Arial Black", sans-serif'; c.fillText('FEST ’27', 56, 228);
    c.font = '600 28px "Space Grotesk", sans-serif'; c.fillStyle = '#f6f2ff'; c.fillText(info.name || 'Guest', 56, 400);
    c.font = '400 22px "Space Grotesk", sans-serif'; c.fillStyle = '#d3cbef'; c.fillText(info.what, 56, 438);
    c.fillText('Yiti beach, Muscat · gates 17:00', 56, 472);
    // stub
    c.setLineDash([10, 10]); c.strokeStyle = 'rgba(201,184,255,.5)'; c.lineWidth = 3; c.beginPath(); c.moveTo(820, 24); c.lineTo(820, H - 24); c.stroke(); c.setLineDash([]);
    c.fillStyle = '#f6f2ff'; c.fillRect(870, 70, 280, 280);
    // QR-style pattern (decorative only)
    const n = 25, cell = 248 / n, ox = 886, oy = 86;
    c.fillStyle = '#120a24';
    const finder = (x, y) => { c.fillRect(ox + x * cell, oy + y * cell, 7 * cell, 7 * cell); c.fillStyle = '#f6f2ff'; c.fillRect(ox + (x + 1) * cell, oy + (y + 1) * cell, 5 * cell, 5 * cell); c.fillStyle = '#120a24'; c.fillRect(ox + (x + 2) * cell, oy + (y + 2) * cell, 3 * cell, 3 * cell); };
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      const inF = (x < 8 && y < 8) || (x > n - 9 && y < 8) || (x < 8 && y > n - 9);
      if (!inF && r() > .52) c.fillRect(ox + x * cell, oy + y * cell, cell + .5, cell + .5);
    }
    finder(0, 0); finder(n - 7, 0); finder(0, n - 7);
    c.fillStyle = '#d3cbef'; c.font = '400 18px "Syne Mono", monospace'; c.textAlign = 'center';
    c.fillText('DEMO — NOT A REAL TICKET', 1010, 392);
    c.fillStyle = '#ffc85a'; c.font = '700 22px "Space Grotesk", sans-serif'; c.fillText(info.nights, 1010, 432);
    c.textAlign = 'left';
    c.restore();
  }

  window.MirageArt = { artist, initials, merch, mapSVG, ticket, seeded };
})();
