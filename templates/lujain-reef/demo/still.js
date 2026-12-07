// Lujain Reef: the illustrated film. Layered SVG scenes for browsers without WebGL (and ?nogl),
// plus the small "view from your table" pictures used in the booking summary.
(() => {
  const LR = window.LR;
  const NS = 'http://www.w3.org/2000/svg';
  let seed = 7;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
  const R = (a, b) => a + rnd() * (b - a);

  const defs = `
  <defs>
    <linearGradient id="lr-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7d8fb8"/><stop offset=".45" stop-color="#e9b48e"/><stop offset=".62" stop-color="#ffd8a8"/></linearGradient>
    <linearGradient id="lr-sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fb7c4"/><stop offset=".25" stop-color="#2a9bb0"/><stop offset="1" stop-color="#0a5a7c"/></linearGradient>
    <linearGradient id="lr-lagoon" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5fd6cf"/><stop offset="1" stop-color="#1b8fa8"/></linearGradient>
    <linearGradient id="lr-uw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3cc4dc"/><stop offset=".45" stop-color="#0f6f96"/><stop offset="1" stop-color="#05304f"/></linearGradient>
    <linearGradient id="lr-deep" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1586a8"/><stop offset=".55" stop-color="#0a4a6e"/><stop offset="1" stop-color="#031a2e"/></linearGradient>
    <linearGradient id="lr-sand" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5aa7a8"/><stop offset="1" stop-color="#2d6f7c"/></linearGradient>
    <linearGradient id="lr-ray" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d8fbff" stop-opacity=".55"/><stop offset="1" stop-color="#d8fbff" stop-opacity="0"/></linearGradient>
    <radialGradient id="lr-sun" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff5dc"/><stop offset=".3" stop-color="#ffd59a" stop-opacity=".8"/><stop offset="1" stop-color="#ffb070" stop-opacity="0"/></radialGradient>
    <radialGradient id="lr-glow" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffd7a0" stop-opacity=".9"/><stop offset="1" stop-color="#ffb070" stop-opacity="0"/></radialGradient>
    <radialGradient id="lr-dome" cx=".5" cy=".35" r=".7"><stop offset="0" stop-color="#9ff3ff" stop-opacity=".45"/><stop offset="1" stop-color="#1a7fa6" stop-opacity=".25"/></radialGradient>
    <radialGradient id="lr-floor" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#e2b483"/><stop offset=".7" stop-color="#a8774f"/><stop offset="1" stop-color="#6d4a33"/></radialGradient>
    <radialGradient id="lr-snell" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff1d0"/><stop offset=".5" stop-color="#a9eef5"/><stop offset="1" stop-color="#2aa6c4" stop-opacity="0"/></radialGradient>
  </defs>`;

  /* ---------- pieces ---------- */
  const palm = (x, y, s, lean) => {
    let g = `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0 Q ${lean * 0.5} -60 ${lean} -120" stroke="#5b3d24" stroke-width="7" fill="none" stroke-linecap="round"/>`;
    for (let i = 0; i < 7; i++) { const a = -Math.PI + (i / 6) * Math.PI, ex = lean + Math.cos(a) * 70, ey = -120 + Math.sin(a) * 34 + 22; g += `<path d="M${lean} -120 Q ${lean + Math.cos(a) * 40} ${-140 + Math.sin(a) * 20} ${ex} ${ey}" stroke="#2f5a36" stroke-width="9" fill="none" stroke-linecap="round"/>`; }
    return g + '</g>';
  };
  const fish = (x, y, s, c, flip) => `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})"><path d="M0 0 C 12 -9 30 -9 40 0 C 30 9 12 9 0 0 Z M-2 0 L -12 -8 L -10 0 L -12 8 Z" fill="${c}"/></g>`;
  const school = (cx, cy, n, spread, s, c, cls) => { let g = `<g class="fish ${cls || ''}">`; for (let i = 0; i < n; i++) g += fish(cx + R(-spread, spread), cy + R(-spread * 0.35, spread * 0.35), s * R(0.7, 1.1), c); return g + '</g>'; };
  const rays = (n, x0, x1, top, h, op) => { let g = `<g opacity="${op}">`; for (let i = 0; i < n; i++) { const x = R(x0, x1), w = R(30, 90); g += `<path d="M${x} ${top} L${x + w} ${top} L${x + w * 2.4 + 120} ${top + h} L${x + 120} ${top + h} Z" fill="url(#lr-ray)"/>`; } return g + '</g>'; };
  const coral = (x, y, s, c) => {
    let g = `<g transform="translate(${x} ${y}) scale(${s})" stroke="${c}" stroke-linecap="round" fill="none">`;
    const br = (x0, y0, a, l, w, d) => { if (d > 4 || l < 6) return; const x1 = x0 + Math.cos(a) * l, y1 = y0 + Math.sin(a) * l; g += `<path d="M${x0.toFixed(1)} ${y0.toFixed(1)} L${x1.toFixed(1)} ${y1.toFixed(1)}" stroke-width="${w.toFixed(1)}"/>`; br(x1, y1, a - R(0.25, 0.6), l * 0.74, w * 0.72, d + 1); br(x1, y1, a + R(0.25, 0.6), l * 0.74, w * 0.72, d + 1); };
    br(0, 0, -Math.PI / 2, 40, 9, 0);
    return g + '</g>';
  };
  const fan = (x, y, s, c) => { let g = `<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke="${c}" stroke-width="2.4" opacity=".9">`; for (let i = 0; i < 14; i++) { const a = -Math.PI * 0.9 + (i / 13) * Math.PI * 0.8; g += `<path d="M0 0 Q ${Math.cos(a) * 40} ${Math.sin(a) * 70} ${Math.cos(a) * 80} ${Math.sin(a) * 110}"/>`; } return g + `<path d="M-60 -70 Q 0 -130 60 -70" stroke-width="1.4"/></g>`; };
  const table = (x, y, s, c) => `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="6" rx="62" ry="22" fill="#e3b17c" opacity=".55"/><ellipse cx="0" cy="0" rx="60" ry="20" fill="#2b2a2e"/><ellipse cx="0" cy="-4" rx="58" ry="19" fill="#ede6da"/><circle cx="-18" cy="-6" r="7" fill="#fff" opacity=".9"/><circle cx="18" cy="-6" r="7" fill="#fff" opacity=".9"/><rect x="-3" y="-30" width="6" height="22" rx="2" fill="#fff" opacity=".7"/><circle cx="0" cy="-33" r="5" fill="${c || '#ffcf7a'}"/></g>`;
  const shark = (x, y, s, flip) => `<g transform="translate(${x} ${y}) scale(${flip ? -s : s} ${s})" fill="#2c5f80" opacity=".85"><path d="M-80 0 C -40 -16 40 -18 90 -2 C 60 8 -20 12 -80 0 Z"/><path d="M0 -14 L 14 -44 L 26 -12 Z"/><path d="M-78 0 L -110 -26 L -100 0 L -112 22 Z"/><path d="M10 6 L 30 26 L 36 6 Z"/></g>`;
  const ray = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})" fill="#1f5878" opacity=".85"><path d="M0 0 C 30 -10 60 -40 110 -20 C 60 -4 40 20 0 24 C -40 20 -60 -4 -110 -20 C -60 -40 -30 -10 0 0 Z"/><path d="M0 22 Q 6 60 -10 110" stroke="#1f5878" stroke-width="3" fill="none"/></g>`;
  const rock = (x, y, w, h, c) => `<path d="M${x - w} ${y} C ${x - w} ${y - h * 0.9} ${x - w * 0.3} ${y - h} ${x} ${y - h} C ${x + w * 0.5} ${y - h} ${x + w} ${y - h * 0.7} ${x + w} ${y} Z" fill="${c}"/>`;

  function seaFloor(y, tone) {
    seed = 11;
    let g = `<path d="M0 ${y} C 400 ${y - 40} 800 ${y + 30} 1600 ${y - 20} L1600 1000 L0 1000 Z" fill="url(#lr-sand)"/>`;
    for (let i = 0; i < 9; i++) g += rock(R(0, 1600), y + R(20, 160), R(60, 150), R(40, 100), tone || '#2e5d6b');
    for (let i = 0; i < 12; i++) g += coral(R(0, 1600), y + R(30, 200), R(0.8, 1.6), ['#f39b76', '#e8c37a', '#9fd3c8', '#c77ad0'][i % 4]);
    for (let i = 0; i < 4; i++) g += fan(R(0, 1600), y + R(60, 220), R(0.9, 1.4), ['#d0457f', '#e7643f', '#a056d8'][i % 3]);
    return g;
  }

  /* ---------- scenes ---------- */
  const S = [];
  // 0: golden hour above the island
  S[0] = () => {
    seed = 3;
    let g = `<rect width="1600" height="1000" fill="url(#lr-sky)"/><circle cx="260" cy="300" r="260" fill="url(#lr-sun)"/>
    <path d="M0 360 L 220 330 L 380 350 L 560 320 L 760 352 L 1000 336 L 1300 350 L 1600 330 L1600 380 L0 380Z" fill="#c69b86" opacity=".55"/>
    <rect y="372" width="1600" height="628" fill="url(#lr-sea)"/>`;
    for (let i = 0; i < 46; i++) { const y = R(380, 980), w = R(30, 160) * (y / 600); g += `<rect x="${R(0, 1600)}" y="${y}" width="${w}" height="${1 + y / 400}" rx="1" fill="#ffe2b8" opacity="${R(0.15, 0.45) * (y < 600 ? 1 : 0.6)}"/>`; }
    g += `<ellipse cx="800" cy="610" rx="380" ry="120" fill="#5fd6cf" opacity=".55"/><ellipse cx="800" cy="600" rx="250" ry="72" fill="#f1dcb6"/><ellipse cx="790" cy="586" rx="200" ry="50" fill="#9fb27a"/>`;
    for (let i = 0; i < 6; i++) g += `<rect x="${640 + i * 50}" y="${560 + (i % 2) * 8}" width="34" height="20" rx="3" fill="#f6efe2"/><rect x="${636 + i * 50}" y="${554 + (i % 2) * 8}" width="42" height="8" rx="2" fill="#8a6447"/>`;
    for (let i = 0; i < 9; i++) g += palm(620 + i * 42, 600 - (i % 3) * 6, 0.42, R(-14, 14));
    g += `<path d="M960 600 L 1180 660" stroke="#6b4a32" stroke-width="7"/><g class="bob"><path d="M1150 650 L 1230 650 L 1220 672 L 1160 672 Z" fill="#f6f6f2"/><rect x="1172" y="638" width="34" height="13" rx="2" fill="#fff"/></g>`;
    g += `<ellipse cx="1290" cy="760" rx="70" ry="30" fill="#bff7ff" opacity=".35"/><rect x="1330" y="680" width="16" height="90" fill="#e9e5dc" opacity=".8"/>`;
    return g;
  };
  // 1: the island closer
  S[1] = () => {
    seed = 5;
    let g = `<rect width="1600" height="1000" fill="url(#lr-sky)"/><circle cx="180" cy="260" r="220" fill="url(#lr-sun)"/><rect y="330" width="1600" height="670" fill="url(#lr-sea)"/>
    <path d="M300 640 C 500 520 1100 520 1400 640 Z" fill="#5fd6cf" opacity=".6"/><path d="M380 620 C 560 520 1050 520 1300 620 Z" fill="#f1dcb6"/><path d="M460 590 C 620 500 1000 500 1200 590 Z" fill="#a9b480"/>`;
    for (let i = 0; i < 7; i++) g += `<g><rect x="${520 + i * 95}" y="${540 + (i % 2) * 10}" width="70" height="40" rx="4" fill="#f6efe2"/><rect x="${512 + i * 95}" y="${528 + (i % 2) * 10}" width="86" height="14" rx="3" fill="#8a6447"/><rect x="${540 + i * 95}" y="${556 + (i % 2) * 10}" width="26" height="24" fill="#3c6f7a"/></g>`;
    for (let i = 0; i < 11; i++) g += palm(480 + i * 72, 560 + (i % 2) * 6, R(0.7, 0.95), R(-24, 24));
    for (let i = 0; i < 4; i++) g += `<g><rect x="${180 + i * 120}" y="${690 + (i % 2) * 30}" width="80" height="44" rx="4" fill="#f4ebda"/><path d="M${172 + i * 120} ${694 + (i % 2) * 30} L ${220 + i * 120} ${662 + (i % 2) * 30} L ${268 + i * 120} ${694 + (i % 2) * 30} Z" fill="#7a5236"/><path d="M${190 + i * 120} ${734 + (i % 2) * 30} v 50 M${250 + i * 120} ${734 + (i % 2) * 30} v 50" stroke="#5b3d24" stroke-width="5"/></g>`;
    return g;
  };
  // 2: the jetty and dive boat
  S[2] = () => {
    seed = 9;
    let g = `<rect width="1600" height="1000" fill="url(#lr-sky)"/><path d="M700 300 L 900 250 L 1100 280 L 1300 240 L 1600 290 L1600 330 L700 330Z" fill="#c69b86" opacity=".6"/><rect y="320" width="1600" height="680" fill="url(#lr-lagoon)"/>`;
    for (let i = 0; i < 40; i++) { const y = R(340, 990); g += `<rect x="${R(0, 1600)}" y="${y}" width="${R(40, 200)}" height="2" fill="#fff" opacity="${R(0.15, 0.35)}"/>`; }
    for (let i = 0; i < 8; i++) g += coral(R(0, 1600), R(760, 980), R(0.8, 1.2), '#e5f6f0');
    g += `<path d="M0 420 L 1100 470 L 1100 486 L 0 436 Z" fill="#5a3a26"/>`;
    for (let x = 60; x < 1100; x += 120) g += `<rect x="${x}" y="${420 + x * 0.045}" width="10" height="${90 + x * 0.05}" fill="#3d2818" opacity=".9"/>`;
    g += `<g class="bob"><path d="M520 560 L 1180 560 L 1120 660 L 590 660 Z" fill="#f4f4ef"/><path d="M590 660 L 1120 660 L 1110 674 L 600 674 Z" fill="#0b2235"/><rect x="700" y="490" width="300" height="72" rx="10" fill="#fbfbf8"/><rect x="730" y="510" width="230" height="26" rx="4" fill="#2b5c6e"/><rect x="900" y="470" width="60" height="22" rx="4" fill="#1d2a33"/>`;
    for (let i = 0; i < 5; i++) g += `<rect x="${600 + i * 18}" y="526" width="12" height="36" rx="5" fill="#f2c94c"/>`;
    g += `</g><path d="M560 680 C 620 740 1080 740 1140 680" stroke="#fff" stroke-opacity=".25" stroke-width="6" fill="none"/>`;
    return g;
  };
  // 3: through the surface: the sky in a circle of light
  S[3] = () => {
    seed = 13;
    let g = `<rect width="1600" height="1000" fill="url(#lr-uw)"/><ellipse cx="800" cy="120" rx="560" ry="240" fill="url(#lr-snell)"/>`;
    g += rays(12, 100, 1400, 0, 1000, 0.6);
    g += `<path d="M560 40 L 1140 40 L 1100 150 L 600 150 Z" fill="#0b3a58" opacity=".75"/><path d="M600 150 L 1100 150" stroke="#06223a" stroke-width="10"/>`;
    for (let i = 0; i < 30; i++) g += `<circle cx="${R(400, 1200)}" cy="${R(200, 900)}" r="${R(2, 7)}" fill="none" stroke="#dffaff" stroke-opacity=".6"/>`;
    g += seaFloor(820, '#2f6474');
    return g;
  };
  // 4: the reef
  S[4] = () => {
    seed = 21;
    let g = `<rect width="1600" height="1000" fill="url(#lr-uw)"/>` + rays(14, -200, 1500, 0, 900, 0.5);
    g += `<path d="M0 620 C 300 560 600 640 900 600 C 1200 560 1400 620 1600 590 L1600 1000 L0 1000Z" fill="#1d6f86" opacity=".7"/>`;
    g += school(1000, 360, 34, 260, 1.1, '#f3e07a') + school(400, 300, 22, 180, 0.9, '#a8e6f5', 'f2');
    g += seaFloor(700);
    g += `<g opacity=".7"><ellipse cx="1240" cy="640" rx="130" ry="80" fill="url(#lr-dome)" stroke="#9feaf5" stroke-width="3"/><circle cx="1240" cy="620" r="40" fill="url(#lr-glow)"/></g>`;
    return g;
  };
  // 5: the dome
  S[5] = () => {
    seed = 31;
    let g = `<rect width="1600" height="1000" fill="url(#lr-deep)"/>` + rays(10, 100, 1500, 0, 800, 0.35);
    g += `<rect x="1060" y="80" width="90" height="640" fill="#58a3b6" opacity=".55"/>`;
    for (let i = 0; i < 6; i++) g += `<circle cx="1105" cy="${140 + i * 95}" r="14" fill="#c8f6ff" opacity=".6"/>`;
    g += seaFloor(740, '#24505f');
    g += `<ellipse cx="760" cy="740" rx="420" ry="60" fill="#18485a"/><path d="M380 730 A 380 360 0 0 1 1140 730 Z" fill="url(#lr-dome)" stroke="#9feaf5" stroke-width="5"/>`;
    for (let i = 1; i < 6; i++) { const a = (i / 6) * Math.PI; g += `<path d="M760 370 Q ${760 - Math.cos(a) * 520} ${470} ${760 - Math.cos(a) * 380} 730" stroke="#7fd8e8" stroke-width="5" fill="none" opacity=".7"/>`; }
    g += `<path d="M420 600 Q 760 560 1100 600" stroke="#7fd8e8" stroke-width="4" fill="none" opacity=".6"/><circle cx="760" cy="520" r="160" fill="url(#lr-glow)" opacity=".7"/>`;
    for (let i = 0; i < 6; i++) g += table(470 + i * 115, 690 - Math.sin((i / 5) * Math.PI) * 10, 0.55);
    g += school(300, 420, 18, 120, 0.9, '#f3e07a');
    return g;
  };
  // 6: the plan (top view): the stage shows it large, the panel holds the buttons
  S[6] = (rtl, tall) => {
    const CX = tall ? 800 : rtl ? 600 : 1000;
    let g = `<rect width="1600" height="1000" fill="#0a4a6e"/>`;
    seed = 41; for (let i = 0; i < 40; i++) g += coral(R(0, 1600), R(0, 1000), R(0.6, 1.2), ['#2f7f8c', '#3d8f86', '#5a6fa0'][i % 3]);
    g += `<circle cx="${CX}" cy="500" r="360" fill="#0c3550" stroke="#9feaf5" stroke-width="8"/><circle cx="${CX}" cy="500" r="330" fill="url(#lr-floor)"/>`;
    for (let i = 0; i < 40; i++) g += `<path d="M${CX - 320 + i * 16} 200 V 800" stroke="#7b5236" stroke-opacity=".25" stroke-width="2" clip-path="url(#lr-clip${tall ? 't' : rtl ? 'r' : ''})"/>`;
    g += `<path d="M${CX + Math.cos(0.35) * 360} ${500 + Math.sin(0.35) * 360} l ${Math.cos(0.35) * 160} ${Math.sin(0.35) * 160}" stroke="#58a3b6" stroke-width="70" stroke-linecap="round"/><circle cx="${CX}" cy="500" r="70" fill="#ece5d7" stroke="#d4a860" stroke-width="6"/><circle cx="${CX}" cy="500" r="40" fill="#3c8f8a"/>`;
    for (let i = 0; i < 11; i++) { const a = (i / 11) * Math.PI * 2; g += `<path d="M${CX + Math.cos(a) * 340} ${500 + Math.sin(a) * 340} L ${CX + Math.cos(a) * 362} ${500 + Math.sin(a) * 362}" stroke="#9feaf5" stroke-width="10"/>`; }
    LR.TABLES.forEach((t, i) => {
      const a = 0.9 + i * 0.576, x = CX + Math.cos(a) * 250, y = 500 + Math.sin(a) * 250, r = t.seats > 4 ? 46 : t.seats > 2 ? 38 : 30;
      g += `<g class="tbl" data-t="${i}"><circle class="tbl-hl" cx="${x}" cy="${y}" r="${r + 22}" fill="none" stroke="#f0a868" stroke-width="6" opacity="0"/>`;
      for (let k = 0; k < t.seats; k++) { const b = (k / t.seats) * Math.PI * 2; g += `<circle cx="${x + Math.cos(b) * (r + 13)}" cy="${y + Math.sin(b) * (r + 13)}" r="11" fill="#134b52"/>`; }
      g += `<circle cx="${x}" cy="${y}" r="${r}" fill="#f2ece2"/><text x="${x}" y="${y + 7}" text-anchor="middle" font-size="22" font-weight="700" font-family="Mulish,sans-serif" fill="#0b2235">${t.id}</text></g>`;
    });
    return g;
  };
  // 7: the view from your table: drawn per view type
  function viewArt(view, w, h, big) {
    seed = view === 'reef' ? 51 : view === 'shark' ? 61 : 71;
    let g = '';
    if (view === 'reef') {
      g += `<rect width="1600" height="1000" fill="url(#lr-uw)"/>` + rays(10, 0, 1500, 0, 800, 0.5) + school(1000, 320, 30, 260, 1.2, '#f3e07a') + seaFloor(560);
    } else if (view === 'shark') {
      g += `<rect width="1600" height="1000" fill="url(#lr-deep)"/>` + rays(6, 200, 1400, 0, 700, 0.3);
      g += `<path d="M0 560 C 300 600 500 760 800 780 C 1100 760 1300 600 1600 560 L1600 1000 L0 1000Z" fill="#0b3448"/>`;
      g += `<g class="fish">${shark(560, 430, 1.4)}</g><g class="fish f2">${shark(1100, 330, 0.9, true)}</g>` + school(400, 250, 14, 120, 0.9, '#a8e6f5', 'f2');
      seed = 63; for (let i = 0; i < 7; i++) g += fan(R(0, 1600), R(800, 980), R(0.8, 1.3), ['#a056d8', '#d0457f'][i % 2]);
    } else {
      g += `<rect width="1600" height="1000" fill="url(#lr-uw)"/>` + rays(12, -100, 1500, 0, 900, 0.45);
      g += `<path d="M0 700 C 500 660 1100 720 1600 680 L1600 1000 L0 1000Z" fill="url(#lr-sand)"/>`;
      g += `<g class="fish">${ray(700, 380, 1.3)}</g><g class="fish f2">${ray(1200, 260, 0.8)}</g>`;
      seed = 73; for (let i = 0; i < 26; i++) { const x = R(100, 1500), y = R(730, 900); g += `<path d="M${x} ${y} q 6 -30 -2 -${R(30, 60)}" stroke="#d8d1b8" stroke-width="4" fill="none" stroke-linecap="round"/>`; }
    }
    // the dome frame and your table
    g += `<path d="M0 0 H1600 V1000 H0 Z M80 1000 C 80 300 400 60 800 60 C 1200 60 1520 300 1520 1000 Z" fill="#07263a" fill-rule="evenodd" opacity=".92"/>`;
    g += `<path d="M80 1000 C 80 300 400 60 800 60 C 1200 60 1520 300 1520 1000" stroke="#4fb6c6" stroke-width="12" fill="none"/><path d="M800 60 V 1000" stroke="#4fb6c6" stroke-width="9" opacity=".6"/>`;
    if (big) g += `<g transform="translate(800 1010)"><ellipse cx="0" cy="0" rx="520" ry="120" fill="#ede6da"/><ellipse cx="0" cy="-6" rx="520" ry="116" fill="#f3eee4"/><circle cx="-160" cy="-40" r="34" fill="#fff"/><circle cx="160" cy="-40" r="34" fill="#fff"/><rect x="-8" y="-150" width="16" height="90" rx="5" fill="#fff" opacity=".8"/><circle cx="0" cy="-160" r="12" fill="#ffcf7a"/><circle cx="0" cy="-160" r="60" fill="url(#lr-glow)"/></g>`;
    return g;
  }
  S[7] = (t) => viewArt(LR.TABLES[t].view, 1600, 1000, true);

  /* ---------- public ---------- */
  let host = null, cur = -1, curT = -1, curDir = 'ltr';
  const svg = (inner, cls) => `<svg class="${cls || ''}" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" xmlns="${NS}" focusable="false">${inner}</svg>`;
  LR.still = {
    mount(el) {
      host = el;
      host.innerHTML = svg(defs + '<clipPath id="lr-clip"><circle cx="1000" cy="500" r="330"/></clipPath><clipPath id="lr-clipr"><circle cx="600" cy="500" r="330"/></clipPath><clipPath id="lr-clipt"><circle cx="800" cy="500" r="330"/></clipPath>', 'defs-only') + S.map((f, i) => i === 7 ? `<div class="sc" data-s="7"></div>` : `<div class="sc" data-s="${i}">${svg(f())}</div>`).join('');
      host.addEventListener('click', (e) => {
        const g = e.target.closest('.tbl'); if (!g) return;
        LR.set({ table: +g.dataset.t, sit: true });
      });
    },
    show(i, t) {
      if (!host) return;
      const tall = host.clientHeight > host.clientWidth * 1.2, dir = (document.documentElement.dir || 'ltr') + (tall ? '-tall' : '');
      if (dir !== curDir) { curDir = dir; host.querySelector('[data-s="6"]').innerHTML = svg(S[6](dir.startsWith('rtl'), tall)); }
      if (i === 7 && t !== curT) { curT = t; host.querySelector('[data-s="7"]').innerHTML = svg(S[7](t)); }
      if (i !== cur) { cur = i; host.querySelectorAll('.sc').forEach((s) => s.classList.toggle('is-on', +s.dataset.s === i)); }
      host.querySelectorAll('.tbl').forEach((g) => g.querySelector('.tbl-hl').setAttribute('opacity', +g.dataset.t === t ? 1 : 0));
    },
    // small picture of the view from a table, used in the booking summary
    view(view) { return svg(defs.replace(/id="lr-/g, 'id="lv-').replace(/url\(#lr-/g, 'url(#lv-') + viewArt(view, 1600, 1000, false).replace(/url\(#lr-/g, 'url(#lv-')); },
  };
})();
