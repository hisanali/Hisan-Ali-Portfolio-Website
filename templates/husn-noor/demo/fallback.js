// Husn Al Noor: the illustrated tour, for screens without WebGL (or ?nogl). The same eight chapters as layered
// drawings, the gate that swings open, the tower room's cases and a 2D viewer you can drag, zoom and explore.
(() => {
  const HN = window.HN, html = document.documentElement, $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)];
  const fb = $('#fb'), stage = $('#stage');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const R = (seed) => () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };

  /* ---------- shared drawing pieces ---------- */
  const defs = `<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>
<linearGradient id="fb-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e6c08c"/><stop offset="1" stop-color="#c99a62"/></linearGradient>
<linearGradient id="fb-tower" x1="0" x2="1"><stop offset="0" stop-color="#b98652"/><stop offset=".35" stop-color="#ecc792"/><stop offset=".7" stop-color="#dcb07a"/><stop offset="1" stop-color="#a87444"/></linearGradient>
<linearGradient id="fb-teak" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6e3e20"/><stop offset="1" stop-color="#4a2612"/></linearGradient>
<radialGradient id="fb-glow"><stop offset="0" stop-color="#ffd27a" stop-opacity=".9"/><stop offset=".4" stop-color="#ffb04a" stop-opacity=".35"/><stop offset="1" stop-color="#ff9a30" stop-opacity="0"/></radialGradient>
<radialGradient id="fb-sun"><stop offset="0" stop-color="#fff4d6"/><stop offset=".18" stop-color="#ffe2a0"/><stop offset=".45" stop-color="#ffc070" stop-opacity=".45"/><stop offset="1" stop-color="#ffb060" stop-opacity="0"/></radialGradient>
<symbol id="fb-palm" viewBox="-60 -150 120 152" overflow="visible"><path d="M-3 0c-2-50 2-100 6-138l4 0c-2 40-4 90-1 138Z" fill="#7a5232"/><path d="M-1-30h6M-2-60h7M-1-90h6M0-115h5" stroke="#5a3a20" stroke-width="2"/><g fill="#4f6e2e"><path d="M3-140c-24-12-50-6-62 10 22-8 40-8 62-10Z"/><path d="M3-140c24-12 50-6 62 10-22-8-40-8-62-10Z"/><path d="M3-140c-14-20-36-26-52-20 20 2 36 8 52 20Z"/><path d="M3-140c14-20 36-26 52-20-20 2-36 8-52 20Z"/><path d="M3-140c-26 0-44 16-48 36 12-16 28-28 48-36Z"/><path d="M3-140c26 0 44 16 48 36-12-16-28-28-48-36Z"/><path d="M3-140c-4-16-2-26 4-32 0 10 0 20-4 32Z"/></g><g fill="#3c5622"><path d="M3-140c-20 6-30 22-30 40 8-16 16-28 30-40Z"/><path d="M3-140c20 6 30 22 30 40-8-16-16-28-30-40Z"/></g></symbol>
<symbol id="fb-lamp" viewBox="-30 -30 60 60" overflow="visible"><circle r="30" fill="url(#fb-glow)"/><path d="M-5-10h10l3 4v10l-3 4H-5l-3-4V-6Z" fill="#ffd98a" stroke="#5a3a1a" stroke-width="1.5"/><path d="M0-16v6" stroke="#5a3a1a" stroke-width="1.5"/></symbol>
</defs></svg>`;
  const palm = (x, y, s, o = '') => `<use href="#fb-palm" x="${x - 60 * s}" y="${y - 150 * s}" width="${120 * s}" height="${152 * s}"${o}/>`;
  const merlons = (x, y, w, col, k = 1) => { const step = 26 * k, n = Math.max(1, Math.floor(w / step)); let d = ''; for (let i = 0; i < n; i++) { const x0 = x + (w - n * step) / 2 + i * step + 4 * k; d += `M${x0.toFixed(1)} ${y}v${(-13 * k).toFixed(1)}l${(9 * k).toFixed(1)} ${(-9 * k).toFixed(1)}l${(9 * k).toFixed(1)} ${(9 * k).toFixed(1)}v${(13 * k).toFixed(1)}Z`; } return `<path d="${d}" fill="${col}"/>`; };
  // a fort front: walls, two round towers, the gatehouse and the great tower behind
  function fort(cx, base, k, light) {
    const w = 620 * k, h = 150 * k, gx = cx, x0 = cx - w / 2, wallC = light ? '#e3bb86' : '#c79a66', shade = light ? '#c89660' : '#a07548';
    const tw = 86 * k, th = 200 * k, gw = 150 * k, gh = 210 * k;
    const tower = (tx) => `<rect x="${tx - tw / 2}" y="${base - th}" width="${tw}" height="${th}" fill="url(#fb-tower)"/>${merlons(tx - tw / 2 - 4 * k, base - th, tw + 8 * k, shade, k)}<rect x="${tx - tw / 2}" y="${base - th + 30 * k}" width="${tw}" height="${4 * k}" fill="${shade}" opacity=".6"/><rect x="${tx - 3 * k}" y="${base - th * 0.6}" width="${6 * k}" height="${14 * k}" fill="#3a2414"/>`;
    return `<g>
<rect x="${cx - 330 * k}" y="${base - 300 * k}" width="${150 * k}" height="${170 * k}" fill="url(#fb-tower)"/>${merlons(cx - 334 * k, base - 300 * k, 158 * k, shade, k)}
<rect x="${x0}" y="${base - h}" width="${w}" height="${h}" fill="${wallC}"/>${merlons(x0, base - h, w, wallC, k)}
<path d="M${x0} ${base - h * 0.35}h${w}" stroke="${shade}" stroke-width="${2 * k}" opacity=".35"/>
${[0.18, 0.32, 0.68, 0.82].map((f) => `<rect x="${x0 + w * f}" y="${base - h * 0.62}" width="${5 * k}" height="${12 * k}" fill="#3a2414"/>`).join('')}
${tower(x0)}${tower(x0 + w)}
<rect x="${gx - gw / 2}" y="${base - gh}" width="${gw}" height="${gh}" fill="${wallC}"/>${merlons(gx - gw / 2, base - gh, gw, wallC, k)}
<rect x="${gx - gw / 2 + 18 * k}" y="${base - gh + 26 * k}" width="${gw - 36 * k}" height="${22 * k}" fill="${shade}"/>
${[-1, -0.5, 0, 0.5, 1].map((f) => `<rect x="${gx + f * 52 * k - 3 * k}" y="${base - gh + 56 * k}" width="${6 * k}" height="${6 * k}" fill="#5a3a20"/>`).join('')}
<path d="M${gx - 36 * k} ${base}V${base - 78 * k}q0-${46 * k} ${36 * k}-${58 * k}q${36 * k} ${12 * k} ${36 * k} ${58 * k}V${base}Z" fill="#4a2612"/>
<path d="M${gx} ${base - 130 * k}V${base}" stroke="#2a1408" stroke-width="${2 * k}"/>
</g>`;
  }
  const sky = (id, stops) => `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`;
  const mountains = (far, near, y = 560) => `<path d="M0 ${y}L120 ${y - 70}l90 40 140-110 120 80 110-50 150 90 130-120 160 100 120-40 140 70 120-60 100 40V${y + 60}H0Z" fill="${far}"/><path d="M0 ${y + 40}l160-40 130 30 170-70 140 60 180-30 150 50 170-60 140 40 160-20 100 30V${y + 80}H0Z" fill="${near}"/>`;
  function town(x, y, k, lit) {
    const r = R(7); let s = '';
    for (let i = 0; i < 9; i++) { const w = (40 + r() * 50) * k, h = (30 + r() * 40) * k, xx = x + i * 46 * k; s += `<rect x="${xx}" y="${y - h}" width="${w}" height="${h}" fill="${lit ? '#2a2238' : '#d6ae7a'}"/>`; if (lit && r() > 0.3) s += `<rect x="${xx + w * 0.3}" y="${y - h * 0.6}" width="${6 * k}" height="${8 * k}" fill="#ffc46b"/>`; else if (!lit) s += `<rect x="${xx + w * 0.4}" y="${y - h * 0.6}" width="${5 * k}" height="${7 * k}" fill="#6a4a2e"/>`; }
    return s;
  }
  const stars = () => { const r = R(11); let s = ''; for (let i = 0; i < 140; i++) s += `<circle cx="${(r() * 1600).toFixed(0)}" cy="${(r() * 520).toFixed(0)}" r="${(0.6 + r() * 1.6).toFixed(1)}" fill="#fff" opacity="${(0.4 + r() * 0.6).toFixed(2)}"/>`; return s; };
  const studs = (x, y, w, h) => { let s = ''; for (let yy = y + 20; yy < y + h - 10; yy += 26) for (let xx = x + 16; xx < x + w - 8; xx += 26) s += `<circle cx="${xx}" cy="${yy}" r="3.2"/>`; return s; };
  function leaf(x, w, top, bot, mirror) {
    const rose = (cx, cy) => `<circle cx="${cx}" cy="${cy}" r="30" fill="#5a2e14" stroke="#8a5a2c" stroke-width="3"/><path d="M${cx} ${cy - 24}l7 17 17 7-17 7-7 17-7-17-17-7 17-7Z" fill="#8a5a2c"/>`;
    return `<g class="fb-leaf ${mirror ? 'fb-leaf-r' : 'fb-leaf-l'}"><rect x="${x}" y="${top}" width="${w}" height="${bot - top}" fill="url(#fb-teak)" stroke="#2a1408" stroke-width="3"/>
<rect x="${x + 14}" y="${top + 16}" width="${w - 28}" height="${(bot - top) * 0.42}" fill="none" stroke="#8a5a2c" stroke-width="3"/><rect x="${x + 14}" y="${top + (bot - top) * 0.5}" width="${w - 28}" height="${(bot - top) * 0.44}" fill="none" stroke="#8a5a2c" stroke-width="3"/>
${rose(x + w / 2, top + 16 + (bot - top) * 0.21)}${rose(x + w / 2, top + (bot - top) * 0.72)}
<g fill="#e0b65a">${studs(x, top, w, bot - top)}</g>
<circle cx="${mirror ? x + 22 : x + w - 22}" cy="${(top + bot) / 2}" r="12" fill="none" stroke="#e0b65a" stroke-width="4"/></g>`;
  }

  /* ---------- the eight scenes ---------- */
  let portrait = innerWidth / Math.max(1, innerHeight) < 0.9;
  const caseX = () => (portrait ? [585, 692, 800, 908, 1015] : [430, 615, 800, 985, 1170]);
  const S = {
    arrive: () => `<defs>${sky('s1', [[0, '#7ea2cf'], [0.45, '#e9b98a'], [0.62, '#ffc98a']])}<linearGradient id="g1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e2b682"/><stop offset="1" stop-color="#b98654"/></linearGradient></defs>
<rect width="1600" height="1000" fill="url(#s1)"/><circle cx="1260" cy="470" r="260" fill="url(#fb-sun)"/><circle cx="1260" cy="470" r="34" fill="#fff4d6"/>
${mountains('#b88f8a', '#9c6e60', 540)}<rect y="600" width="1600" height="400" fill="url(#g1)"/>
${town(1020, 640, 0.9, false)}${palm(460, 640, 0.6)}${palm(500, 650, 0.7)}${palm(540, 636, 0.55)}${palm(1120, 652, 0.6)}
${fort(800, 700, 0.62, true)}
<path d="M-20 1000C200 900 420 820 560 780s180-40 240-80" fill="none" stroke="#a8c8d4" stroke-width="10" stroke-linecap="round"/><path d="M-20 1000C200 900 420 820 560 780s180-40 240-80" fill="none" stroke="#7b5a3a" stroke-width="16" stroke-linecap="round" opacity=".25"/>
${palm(150, 960, 1.9)}${palm(1430, 990, 2.2)}${palm(300, 900, 1.2)}`,
    oasis: () => `<defs>${sky('s2', [[0, '#86a8d2'], [0.5, '#eabb8c'], [0.66, '#ffcf92']])}<linearGradient id="g2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ddb07a"/><stop offset="1" stop-color="#b58452"/></linearGradient></defs>
<rect width="1600" height="1000" fill="url(#s2)"/><circle cx="1300" cy="430" r="230" fill="url(#fb-sun)"/>${mountains('#b88f8a', '#a07264', 480)}
<rect y="560" width="1600" height="440" fill="url(#g2)"/>${palm(330, 610, 0.9)}${palm(380, 600, 0.8)}${palm(1250, 610, 0.9)}
${fort(800, 700, 1.05, true)}
<path d="M560 1000C640 880 720 780 790 704" fill="none" stroke="#9cc4d2" stroke-width="14"/><path d="M548 1000C628 880 708 780 778 704" fill="none" stroke="#e9d2a8" stroke-width="6"/>
${palm(260, 1010, 2.6)}${palm(1360, 1000, 2.4)}${palm(1520, 960, 1.7)}<path d="M0 1000h1600" stroke="#000" opacity=".1" stroke-width="80"/>`,
    gate: () => `<defs><linearGradient id="g3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e7c28e"/><stop offset="1" stop-color="#c79862"/></linearGradient><linearGradient id="gin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe0a8"/><stop offset="1" stop-color="#e0b47a"/></linearGradient><clipPath id="gclip"><path d="M590 940V420q0-150 210-200q210 50 210 200V940Z"/></clipPath></defs>
<rect width="1600" height="1000" fill="url(#g3)"/>${merlons(0, 70, 1600, '#e7c28e')}<rect width="1600" height="50" y="0" fill="#8fb0d6"/>
<g opacity=".18" fill="#8a5a30">${(() => { const r = R(5); let s = ''; for (let i = 0; i < 90; i++) s += `<circle cx="${(r() * 1600).toFixed(0)}" cy="${(80 + r() * 900).toFixed(0)}" r="${(2 + r() * 6).toFixed(1)}"/>`; return s; })()}</g>
<rect x="560" y="120" width="480" height="70" fill="#b07a44"/>${[620, 700, 780, 860, 940].map((x) => `<rect x="${x}" y="196" width="16" height="16" fill="#5a3a20"/>`).join('')}
<path d="M560 940V420q0-170 240-226q240 56 240 226V940Z" fill="#a8743f"/>
<g clip-path="url(#gclip)"><rect x="590" y="200" width="420" height="740" fill="url(#gin)"/>${palm(900, 820, 2)}<rect x="590" y="800" width="420" height="140" fill="#d9b07a"/><path d="M590 870h420" stroke="#9cc4d2" stroke-width="6"/>
${leaf(590, 210, 200, 940, false)}${leaf(800, 210, 200, 940, true)}</g>
<rect x="0" y="940" width="1600" height="60" fill="#b58452"/>${palm(150, 1000, 3)}`,
    court: () => `<defs>${sky('s4', [[0, '#7fa3d0'], [1, '#f2cc98']])}</defs><rect width="1600" height="520" fill="url(#s4)"/>
<rect x="0" y="330" width="1600" height="300" fill="#e3bb86"/>${merlons(0, 330, 1600, '#e3bb86')}
<rect x="80" y="120" width="300" height="510" fill="url(#fb-tower)"/>${merlons(70, 120, 320, '#c89660')}<path d="M380 630 L560 470h40V630Z" fill="#d6aa72"/><rect x="200" y="440" width="44" height="80" fill="#3a2414"/>
${[0, 1, 2, 3, 4, 5].map((i) => { const x = 640 + i * 150; return `<path d="M${x} 640V500q0-60 60-80q60 20 60 80V640Z" fill="#6a4426"/><use href="#fb-lamp" x="${x + 35}" y="470" width="50" height="50"/>`; }).join('')}
<rect x="620" y="380" width="920" height="40" fill="#cfa06a"/>
<rect y="620" width="1600" height="380" fill="#dcb582"/><path d="M0 760h1600" stroke="#c29a66" stroke-width="2" opacity=".5"/>
<ellipse cx="560" cy="790" rx="120" ry="34" fill="#a7784a"/><rect x="440" y="740" width="240" height="50" fill="#c49162"/><ellipse cx="560" cy="740" rx="120" ry="30" fill="#e0bb86"/><ellipse cx="560" cy="740" rx="86" ry="20" fill="#3a2a1a"/>
<path d="M470 740V620h180v120M460 620h200" fill="none" stroke="#5a3a1e" stroke-width="10"/><use href="#fb-lamp" x="535" y="640" width="50" height="50"/>
${palm(1060, 880, 3)}<path d="M0 1000V900c300-30 600-30 900 0s500 20 700 0v100Z" fill="#000" opacity=".08"/>`,
    tower: () => `<defs>${sky('s5', [[0, '#7c9fcd'], [1, '#f0c890']])}</defs><rect width="1600" height="1000" fill="url(#s5)"/>
<rect x="430" y="60" width="560" height="940" fill="url(#fb-tower)"/>${merlons(418, 60, 584, '#c08c58')}<rect x="430" y="140" width="560" height="8" fill="#a8743f" opacity=".5"/>
<rect x="990" y="330" width="610" height="670" fill="#e0b884"/>${merlons(990, 330, 610, '#e0b884')}
<path d="M660 560h120v-130q-60-40-120 0Z" fill="#3a2414"/><rect x="640" y="420" width="160" height="22" fill="#6a4426"/><use href="#fb-lamp" x="810" y="470" width="70" height="70"/>
<path d="M600 1000 L1240 600 V1000Z" fill="#d6aa72"/><path d="M640 560h300 L1240 600 L600 1000Z" fill="#c99a64"/>
${Array.from({ length: 14 }, (_, i) => `<path d="M${640 + i * 43} ${1000 - i * 32}h40" stroke="#a87444" stroke-width="3"/>`).join('')}
<rect x="640" y="560" width="300" height="14" fill="#b88654"/><rect x="560" y="200" width="12" height="30" fill="#3a2414"/><rect x="850" y="200" width="12" height="30" fill="#3a2414"/>`,
    collection: () => { const xs = caseX(); return `<defs><radialGradient id="rm" cx=".5" cy=".4" r=".8"><stop offset="0" stop-color="#8a5e3a"/><stop offset="1" stop-color="#2a1a10"/></radialGradient><linearGradient id="bm" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe2a8" stop-opacity=".5"/><stop offset="1" stop-color="#ffe2a8" stop-opacity="0"/></linearGradient><linearGradient id="gl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff4dc" stop-opacity=".22"/><stop offset="1" stop-color="#fff4dc" stop-opacity=".06"/></linearGradient></defs>
<rect width="1600" height="1000" fill="url(#rm)"/><rect width="1600" height="150" fill="#3a2414"/>${Array.from({ length: 22 }, (_, i) => `<rect x="${i * 76}" y="0" width="30" height="150" fill="#5a3418"/>`).join('')}<rect y="150" width="1600" height="14" fill="#6a4426"/>
<path d="M1280 260h90v170h-90Z" fill="#ffe7b4"/><path d="M1280 260h90v170h-90Z" fill="none" stroke="#5a3418" stroke-width="10"/><path d="M1280 430 L1370 430 L1100 1000 L760 1000Z" fill="url(#bm)"/>
<use href="#fb-lamp" x="160" y="280" width="120" height="120"/><use href="#fb-lamp" x="1440" y="300" width="110" height="110"/><use href="#fb-lamp" x="740" y="190" width="120" height="120"/>
<path d="M0 700 Q800 640 1600 700 V1000H0Z" fill="#b08458"/><ellipse cx="800" cy="900" rx="520" ry="80" fill="#8a1f1a"/><ellipse cx="800" cy="900" rx="470" ry="62" fill="none" stroke="#e8c27a" stroke-width="6"/><ellipse cx="800" cy="900" rx="400" ry="46" fill="none" stroke="#1d3a5a" stroke-width="8"/>
${xs.map((x, i) => `<g><rect x="${x - 46}" y="640" width="92" height="140" fill="#3a2010"/><rect x="${x - 50}" y="634" width="100" height="10" fill="#c9963c"/><rect x="${x - 46}" y="470" width="92" height="166" fill="url(#gl)" stroke="#c9963c" stroke-width="3"/><svg x="${x - 40}" y="500" width="80" height="130" viewBox="0 0 200 200" preserveAspectRatio="xMidYMax meet">${HN.ART[HN.artIds[i]]('fb' + i).replace(/^<svg[^>]*>|<\/svg>$/g, '')}</svg><ellipse cx="${x}" cy="470" rx="60" ry="14" fill="url(#fb-glow)" opacity=".7"/></g>`).join('')}`; },
    roof: () => `<defs>${sky('s7', [[0, '#2e2f62'], [0.45, '#8d5a86'], [0.68, '#f09a6a']])}</defs><rect width="1600" height="1000" fill="url(#s7)"/>
<circle cx="380" cy="600" r="260" fill="url(#fb-sun)" opacity=".8"/><circle cx="380" cy="612" r="40" fill="#ffe2b0"/>${mountains('#6a4a6c', '#4e3858', 560)}
<rect y="620" width="1600" height="380" fill="#4a3a4a"/>${Array.from({ length: 26 }, (_, i) => palm(30 + i * 62, 700 + (i % 3) * 18, 0.8 + (i % 4) * 0.12, ' style="filter:brightness(.55)"')).join('')}
<rect y="780" width="1600" height="220" fill="#b0806a"/><rect y="770" width="1600" height="16" fill="#c99478"/>${Array.from({ length: 8 }, (_, i) => `<path d="M${40 + i * 210} 770V690l60-60 60 60v80Z" fill="#b88870"/>`).join('')}
<use href="#fb-lamp" x="410" y="590" width="120" height="120"/>`,
    night: () => `<defs>${sky('s8', [[0, '#080b22'], [0.6, '#1d2350'], [1, '#2a2a58']])}</defs><rect width="1600" height="1000" fill="url(#s8)"/>${stars()}
<circle cx="1260" cy="180" r="34" fill="#f6ead0"/><circle cx="1276" cy="170" r="31" fill="#0b0e28"/>
<path d="M0 620l160-50 130 30 170-70 140 60 180-30 150 50 170-60 140 40 160-20 100 30V700H0Z" fill="#141631"/>
<rect y="640" width="1600" height="360" fill="#161427"/>${town(240, 700, 1.4, true)}${town(900, 690, 1.2, true)}
${Array.from({ length: 6 }, (_, i) => `<use href="#fb-lamp" x="${620 + i * 70}" y="760" width="40" height="40"/>`).join('')}
<rect y="800" width="1600" height="200" fill="#3a2a2a"/><rect y="790" width="1600" height="16" fill="#4a3434"/>${Array.from({ length: 8 }, (_, i) => `<path d="M${40 + i * 210} 790V710l60-60 60 60v80Z" fill="#4a3634"/>`).join('')}
<use href="#fb-lamp" x="330" y="610" width="160" height="160"/><use href="#fb-lamp" x="1170" y="610" width="160" height="160"/>`,
  };
  const ids = HN.chapters.map((c) => c.id);
  const scene = (id) => `<svg class="fbs" data-s="${id}" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">${S[id]()}</svg>`;
  fb.innerHTML = defs + ids.map(scene).join('');
  fb.setAttribute('role', 'img');
  const label = () => fb.setAttribute('aria-label', HN.lang === 'ar' ? 'جولة مرسومة في حصن النور: ' + HN.t(HN.chapters[ch]) : 'Illustrated tour of Husn Al Noor: ' + HN.t(HN.chapters[ch]));

  /* ---------- chapters ---------- */
  let ch = 0, doorT = 0;
  function show(i) {
    ch = Math.max(0, Math.min(ids.length - 1, i));
    $$('.fbs').forEach((s) => s.classList.toggle('is-on', s.dataset.s === ids[ch]));
    clearTimeout(doorT);
    const gate = fb.querySelector('[data-s="gate"]');
    gate.classList.remove('is-open');
    if (ids[ch] === 'gate') doorT = setTimeout(() => gate.classList.add('is-open'), reduce.matches ? 0 : 900);
    label(); placeCases();
    HN.emit('chapter', { index: ch, id: ids[ch] });
  }
  function caseCenter(i) {
    const r = stage.getBoundingClientRect(), k = Math.max(r.width / 1600, r.height / 1000), ox = (r.width - 1600 * k) / 2, oy = (r.height - 1000 * k) / 2;
    return [ox + caseX()[i] * k, oy + 470 * k];
  }
  const caseEls = $$('[data-case]'), hotEls = $$('[data-hot]');
  function placeCases() {
    const on = ids[ch] === 'collection' && view.open < 0;
    caseEls.forEach((el, i) => {
      if (on) { const [x, y] = caseCenter(i); el.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0)`; }
      el.classList.toggle('is-on', on); el.tabIndex = on ? 0 : -1; el.setAttribute('aria-hidden', on ? 'false' : 'true');
    });
  }

  /* ---------- the 2D viewer ---------- */
  const v2d = $('#v2d'), obj = $('#v2d-obj');
  const view = { open: -1, yaw: 0, pitch: 0, zoom: 1 };
  function paint() {
    obj.style.transform = `rotateX(${(-view.pitch * 26).toFixed(1)}deg) rotateY(${(view.yaw * 52).toFixed(1)}deg) scale(${view.zoom.toFixed(3)})`;
    requestAnimationFrame(placeHots); setTimeout(placeHots, 280);
  }
  function placeHots() {
    const sr = stage.getBoundingClientRect();
    hotEls.forEach((el, i) => {
      const a = obj.querySelector(`[data-a="${i}"]`), on = view.open >= 0 && !!a;
      if (on) { const r = a.getBoundingClientRect(); el.style.transform = `translate3d(${(r.left - sr.left).toFixed(1)}px,${(r.top - sr.top).toFixed(1)}px,0)`; }
      el.classList.toggle('is-on', on); el.tabIndex = on ? 0 : -1; el.setAttribute('aria-hidden', on ? 'false' : 'true');
    });
  }
  function open(i) {
    i = ((i % 5) + 5) % 5;
    const id = HN.artIds[i];
    view.open = i; view.yaw = 0.35; view.pitch = 0.08; view.zoom = 1;
    obj.innerHTML = HN.ART[id]('v' + i) + HN.HOT2D[id].map(([x, y], k) => `<span class="a2d" data-a="${k}" style="left:${x}%;top:${y}%"></span>`).join('');
    obj.classList.remove('lift'); void obj.offsetWidth; obj.classList.add('lift');
    html.classList.add('is-viewing'); v2d.setAttribute('aria-hidden', 'true');
    placeCases(); paint();
    HN.emit('viewer', { open: i, id });
  }
  function close() {
    if (view.open < 0) return;
    view.open = -1; html.classList.remove('is-viewing'); placeHots(); placeCases();
    HN.emit('viewer', { open: -2 }); setTimeout(() => HN.emit('viewer', { open: -1 }), 300);
  }
  let drag = null;
  v2d.addEventListener('pointerdown', (e) => { drag = { x: e.clientX, y: e.clientY, yaw: view.yaw, pitch: view.pitch }; v2d.setPointerCapture(e.pointerId); stage.classList.add('is-dragging'); obj.style.transition = 'none'; });
  v2d.addEventListener('pointermove', (e) => { if (!drag) return; view.yaw = Math.max(-1.35, Math.min(1.35, drag.yaw + (e.clientX - drag.x) * 0.006)); view.pitch = Math.max(-1, Math.min(1, drag.pitch + (e.clientY - drag.y) * 0.004)); paint(); });
  const end = () => { drag = null; stage.classList.remove('is-dragging'); obj.style.transition = ''; };
  v2d.addEventListener('pointerup', end); v2d.addEventListener('pointercancel', end);
  v2d.addEventListener('wheel', (e) => { e.preventDefault(); view.zoom = Math.max(0.7, Math.min(1.5, view.zoom * Math.exp(-e.deltaY * 0.0012))); paint(); }, { passive: false });

  addEventListener('resize', () => {
    const p2 = innerWidth / Math.max(1, innerHeight) < 0.9;
    if (p2 !== portrait) { portrait = p2; const old = fb.querySelector('[data-s="collection"]'); old.outerHTML = scene('collection'); show(ch); }
    placeCases(); placeHots();
  });
  document.addEventListener('hn:lang', label);

  HN.film = {
    p: () => HN.chapters[ch].p,
    setP(v) { let b = 0; HN.chapters.forEach((c, i) => { if (Math.abs(c.p - v) < Math.abs(HN.chapters[b].p - v)) b = i; }); show(b); },
    go(i) { close(); show(i); const r = stage.getBoundingClientRect(); if (r.top < -10 || r.bottom > innerHeight + 10) stage.scrollIntoView({ behavior: reduce.matches ? 'auto' : 'smooth', block: 'end' }); },
    open, close,
    turn(dx, dy) { if (view.open < 0) return; view.yaw = Math.max(-1.35, Math.min(1.35, view.yaw + dx)); view.pitch = Math.max(-1, Math.min(1, view.pitch + dy)); paint(); },
    zoom(k) { if (view.open < 0) return; view.zoom = Math.max(0.7, Math.min(1.5, view.zoom * k)); paint(); },
    render() { placeCases(); placeHots(); },
  };
  const qp = new URLSearchParams(location.search).get('p');
  show(0); if (qp !== null) HN.film.setP(parseFloat(qp) || 0);
})();
