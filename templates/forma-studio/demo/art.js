/* Forma drawings: every image on the page is drawn here as SVG.
   Elevations (before/after), floor plans, team portraits, process and journal sketches. */
(() => {
  const R = (x, y, w, h, c = '', rx = 0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}"${rx ? ` rx="${rx}"` : ''} class="${c}"/>`;
  const L = (x1, y1, x2, y2, c = 't') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="${c}"/>`;
  const P = (d, c = 'k') => `<path d="${d}" class="${c}"/>`;
  const C = (cx, cy, r, c = 'k') => `<circle cx="${cx}" cy="${cy}" r="${r}" class="${c}"/>`;
  const T = (x, y, s, c = 'tx', a = 'start') => `<text x="${x}" y="${y}" class="${c}" text-anchor="${a}">${s}</text>`;
  const svg = (inner, vb, label, cls = 'art') => `<svg class="${cls}" viewBox="${vb}" role="img" aria-label="${label}">${inner}</svg>`;

  const ground = (y = 420, w = 800) => R(0, y, w, 18, 'h') + L(0, y, w, y, 'k');
  const dim = (x1, x2, y, label) => L(x1, y, x2, y, 't') + L(x1 - 4, y + 4, x1 + 4, y - 4, 'k') + L(x2 - 4, y + 4, x2 + 4, y - 4, 'k') + L(x1, y - 8, x1, y + 8, 't') + L(x2, y - 8, x2, y + 8, 't') + T((x1 + x2) / 2, y - 7, label, 'tx', 'middle');
  const glass = (x, y, w, h, n = 0) => { let s = R(x, y, w, h, 'g t'); for (let i = 1; i < n; i++) s += L(x + w * i / n, y, x + w * i / n, y + h, 't'); return s; };
  const screen = (x, y, w, h) => R(x, y, w, h, 'm t');
  const tree = (x, y, s = 1) => R(x - 3 * s, y - 60 * s, 6 * s, 60 * s, 'c3 k') + C(x, y - 78 * s, 30 * s, 'c3 k') + C(x - 24 * s, y - 60 * s, 20 * s, 'c3 k') + C(x + 24 * s, y - 64 * s, 22 * s, 'c3 k');
  const palm = (x, y, s = 1) => P(`M${x} ${y}c${2 * s} ${-40 * s} ${-2 * s} ${-80 * s} ${6 * s} ${-110 * s}`, 'k nofill') +
    [[-46, -4], [-36, 22], [40, -2], [34, 24], [4, -30]].map(([dx, dy]) => P(`M${x + 6 * s} ${y - 110 * s}q${dx * s * 0.5} ${-18 * s} ${dx * s} ${dy * s}`, 'k nofill w2')).join('');
  const person = (x, y, s = 1) => C(x, y - 62 * s, 5.5 * s, 'pp') + P(`M${x - 7 * s} ${y}l${2 * s} ${-28 * s}l${-3 * s} ${-24 * s}q${8 * s} ${-6 * s} ${16 * s} 0l${-3 * s} ${24 * s}l${2 * s} ${28 * s}z`, 'pp');
  const sun = (x, y, r) => C(x, y, r, 'a') ;

  // ---------------------------------------------------------------- elevations
  const A = {};
  A.courtyardAfter = () => {
    let s = ground() + dim(70, 730, 140, '27 000');
    s += tree(400, 205, 1.05);
    s += R(90, 405, 620, 15, 'c2 k');
    s += glass(105, 300, 590, 105, 10) + glass(105, 200, 590, 90, 10);
    [110, 230, 350, 440, 560, 680].forEach((x) => { s += R(x, 300, 9, 105, 'c2 k') + R(x, 200, 9, 90, 'c2 k'); });
    for (let i = 0; i < 10; i++) { if (i === 3 || i === 7) continue; s += screen(104 + i * 59.4, 201, 57, 89); }
    s += screen(104 + 3 * 59.4 + 34, 203, 57, 87) + screen(104 + 7 * 59.4 - 34, 203, 57, 87);
    [470, 545, 620].forEach((x) => { s += screen(x, 304, 70, 101); });
    s += R(100, 290, 600, 10, 'c1 k') + R(100, 200, 600, 22, 'sh') + R(70, 178, 660, 12, 'c1 k');
    s += R(130, 412, 170, 6, 'g k');
    s += person(330, 405) + person(600, 405, 0.95) + person(616, 405, 0.9);
    return s;
  };
  A.courtyardBefore = () => {
    let s = ground() + palm(640, 420, 1);
    s += R(70, 178, 660, 227, 'k nofill dash');
    s += R(240, 300, 320, 105, 'c2 k h2') + P('M240 300h320v-10h-20v6h-20v-6h-20v6h-20v-6h-20v6h-20v-6h-20v6h-20v-6h-20v6h-20v-6h-20v6h-20v-6h-20v6h-20v-6h-20v6h-20v-6h-20z', 'c2 k');
    [270, 340, 430, 500].forEach((x) => { s += R(x, 330, 30, 34, 'w k'); });
    s += R(385, 350, 34, 55, 'c3 k');
    s += R(30, 380, 190, 40, 'c1 k') + R(580, 380, 190, 40, 'c1 k');
    s += T(400, 282, 'EXISTING VILLA · 1986', 'tx', 'middle') + T(76, 170, 'PROPOSED OUTLINE', 'tx');
    return s;
  };
  A.sidrAfter = () => {
    let s = ground() + dim(60, 740, 120, '4 × 14 000');
    [[60, 210], [235, 170], [410, 210], [585, 170]].forEach(([x, h], i) => {
      const top = 420 - h;
      s += R(x, top, 155, h, 'c1 k') + R(x - 8, top - 8, 171, 8, 'c1 k');
      s += glass(x + 14, 340, 70, 80, 2);
      s += i % 2 ? screen(x + 92, top + 22, 48, h - 120) : screen(x + 16, top + 22, 60, 90);
      s += i % 2 ? glass(x + 16, top + 22, 60, 50, 1) : glass(x + 92, top + 22, 48, 90, 1);
    });
    s += R(30, 392, 740, 28, 'c2 k');
    [220, 400, 575].forEach((x) => { s += tree(x, 392, 0.62); });
    s += person(150, 420, 0.9) + person(500, 420, 0.9);
    return s;
  };
  A.sidrBefore = () => {
    let s = ground() + P('M0 420q120-26 240-6t260-10 300 8', 'k nofill');
    [[60, 210], [235, 170], [410, 210], [585, 170]].forEach(([x, h]) => { s += R(x, 420 - h, 155, h, 'k nofill dash'); });
    [80, 260, 440, 610, 740].forEach((x) => { s += L(x, 420, x, 380, 'k') + P(`M${x} 380l18 6-18 6z`, 'a'); });
    s += tree(700, 420, 0.5) + T(60, 196, 'SURVEYED PLOT · 2021', 'tx');
    return s;
  };
  A.rimalAfter = () => {
    let s = ground() + palm(36, 420, 1.1) + palm(770, 420, 1.2) + dim(60, 740, 150, '62 000');
    s += R(60, 300, 680, 120, 'c1 k');
    for (let i = 0; i < 9; i++) { const x = 78 + i * 73; s += P(`M${x} 420V350a28 28 0 0 1 56 0V420z`, 'g k'); }
    s += R(100, 222, 600, 78, 'c1 k');
    for (let i = 0; i < 6; i++) s += screen(122 + i * 98, 236, 70, 52);
    s += R(90, 214, 620, 8, 'c2 k');
    for (let x = 110; x <= 690; x += 20) s += L(x, 190, x, 214, 't');
    s += L(100, 190, 700, 190, 'k') + R(60, 296, 680, 6, 'sh');
    s += person(400, 420, 0.9);
    return s;
  };
  A.rimalBefore = () => {
    let s = ground();
    s += P('M90 420V260l80-50v50l80-50v50l80-50v50l80-50v50l80-50v50l80-50v50l80-50V420z', 'c2 k h2');
    for (let x = 100; x < 700; x += 14) s += L(x, 268, x, 420, 't faint');
    s += R(330, 330, 120, 90, 'c3 k') + R(60, 170, 680, 250, 'k nofill dash');
    s += T(400, 160, 'WAREHOUSE · 1979', 'tx', 'middle');
    return s;
  };
  const room = (s) => R(40, 80, 720, 340, 'w k') + L(0, 420, 800, 420, 'k') + R(0, 420, 800, 18, 'h') + L(40, 80, 760, 80, 'k w3') + s;
  A.roasteryAfter = () => room(
    P('M300 330V200a100 100 0 0 1 200 0V330z', 'g k') + L(400, 104, 400, 330, 't') + L(300, 240, 500, 240, 't') +
    R(60, 150, 160, 6, 'c2 k') + R(60, 210, 160, 6, 'c2 k') + [70, 96, 122, 160, 190].map((x, i) => R(x, i % 2 ? 128 : 134, 16, i % 2 ? 22 : 16, i === 2 ? 'a k' : 'c3 k')).join('') +
    [74, 112, 150, 186].map((x, i) => R(x, 188, 18, 22, i === 1 ? 'a k' : 'c3 k')).join('') +
    R(70, 322, 330, 10, 'c1 k') + R(80, 332, 310, 88, 'c2 k') + L(80, 360, 390, 360, 't') +
    [110, 200, 290].map((x) => L(x, 80, x, 190, 't') + P(`M${x - 18} 212l18-22 18 22z`, 'a k')).join('') +
    L(600, 80, 600, 252, 'k') + C(600, 300, 46, 'c3 k') + C(600, 300, 22, 'c2 k') + R(560, 345, 90, 75, 'c2 k') + P('M630 252l26-26h20l-10 26z', 'c3 k') +
    R(680, 380, 60, 40, 'c1 k') + person(240, 322, 0.95) + [440, 470].map((x) => L(x, 360, x - 8, 420, 'k') + L(x, 360, x + 8, 420, 'k') + R(x - 12, 352, 24, 8, 'c3 k')).join('')
  );
  A.roasteryBefore = () => room(
    [150, 400, 650].map((x) => R(x - 12, 80, 24, 340, 'c2 k h2')).join('') + L(40, 100, 760, 100, 'k') + L(40, 112, 760, 112, 'k') +
    [120, 300, 520, 700].map((x) => C(x, 106, 6, 'c3 k')).join('') + R(200, 200, 140, 220, 'k nofill dash') + L(200, 200, 340, 420, 'k dash') + L(340, 200, 200, 420, 'k dash') +
    R(470, 360, 50, 60, 'c3 k') + T(60, 66, 'BARE SHELL · 2024', 'tx')
  );
  A.ledgerAfter = () => {
    let s = ground() + R(40, 260, 140, 160, 'k nofill dash') + R(620, 220, 150, 200, 'k nofill dash') + dim(200, 600, 110, '24 000');
    s += R(200, 140, 400, 280, 'c1 k') + glass(222, 352, 356, 68, 6);
    for (const y of [140, 210, 280, 350]) s += L(200, y, 600, y, 'k');
    for (let i = 0; i < 4; i++) s += glass(206, 146 + i * 70 - (i === 3 ? 0 : 0), 388, 58, 1);
    for (let x = 204; x <= 592; x += 15) s += R(x, 140, 5, 210, ((x - 204) / 15) % 5 === 2 ? 'sd t' : 'c2 t');
    s += R(196, 132, 408, 8, 'c1 k') + tree(260, 132, 0.4) + tree(540, 132, 0.45) + person(320, 420, 0.9) + person(470, 420, 0.9);
    return s;
  };
  A.ledgerBefore = () => {
    let s = ground() + R(200, 140, 400, 280, 'k nofill dash');
    [230, 330, 430, 530].forEach((x) => { s += R(x, 392, 70, 26, 'c2 k', 10) + C(x + 16, 418, 7, 'c3 k') + C(x + 54, 418, 7, 'c3 k'); });
    s += L(160, 420, 160, 300, 'k') + R(150, 296, 24, 6, 'a k') + T(400, 128, 'CAR PARK · CORNER PLOT', 'tx', 'middle');
    return s;
  };
  A.galleryAfter = () => room(
    R(520, 130, 220, 250, 'g k') + L(520, 300, 740, 300, 't') + L(630, 130, 630, 380, 'k') + C(690, 250, 18, 'a') +
    P('M70 380V190a60 60 0 0 1 120 0V380z', 'c2 k') + [240, 290, 340].map((y) => L(78, y, 182, y, 'k')).join('') + C(110, 226, 12, 'c3 k') + R(140, 270, 22, 20, 'a k') + C(118, 328, 14, 'c3 k') +
    R(260, 170, 150, 100, 'c1 k') + R(278, 188, 60, 64, 'a') + R(346, 188, 46, 64, 'c3') +
    R(230, 350, 250, 46, 'c2 k', 8) + R(240, 330, 70, 30, 'c1 k', 8) + R(318, 330, 70, 30, 'c1 k', 8) + R(396, 330, 74, 30, 'c1 k', 8) + L(250, 396, 250, 420, 'k') + L(460, 396, 460, 420, 'k') +
    L(500, 420, 500, 200, 'k') + P('M480 200h40l-8-26h-24z', 'c3 k') + P('M200 420q160-16 330 0', 'k nofill')
  );
  A.galleryBefore = () => room(
    L(40, 140, 760, 140, 'k dash') + R(300, 140, 26, 280, 'c2 k h2') + R(326, 300, 70, 120, 'w k') + R(560, 200, 90, 90, 'g k') + L(605, 200, 605, 290, 't') +
    R(80, 340, 160, 56, 'c3 k') + R(90, 320, 140, 24, 'c2 k') + R(430, 360, 90, 60, 'c2 k') + T(60, 66, '1998 LAYOUT', 'tx') + T(52, 132, 'FALSE CEILING', 'tx')
  );

  // ---------------------------------------------------------------- plans
  const plan = (rooms, label) => {
    let s = '';
    rooms.forEach(([x, y, w, h, name, area, kind]) => {
      const c = kind === 'court' ? 'pl-court' : kind === 'out' ? 'pl-out' : 'pl-room';
      s += `<g class="pl-g" tabindex="-1">${R(x, y, w, h, c)}`;
      if (kind === 'court') s += C(x + w / 2 + 6, y + h / 2 - 4, Math.min(w, h) * 0.22, 'c3 k');
      if (kind === 'void') s += L(x, y, x + w, y + h, 't') + L(x + w, y, x, y + h, 't');
      s += T(x + w / 2, y + h / 2 + (area ? -2 : 4), name, 'pl-t', 'middle') + (area ? T(x + w / 2, y + h / 2 + 13, area + ' m²', 'pl-a', 'middle') : '') + '</g>';
    });
    s += `<g class="pl-n"><circle cx="560" cy="44" r="16" class="k nofill"/><path d="M560 30l7 20-7-5-7 5z" class="pp"/><text x="560" y="74" class="tx" text-anchor="middle">N</text></g>`;
    s += `<g>${R(40, 372, 40, 6, 'pp')}${R(80, 372, 40, 6, 'k nofill')}${R(120, 372, 40, 6, 'pp')}${T(40, 366, '0', 'tx')}${T(160, 366, '6 m', 'tx', 'middle')}</g>`;
    return svg(s, '0 0 600 400', label, 'art plan');
  };
  const PLANS = {
    courtyard: [
      ['Ground floor', [[40, 40, 150, 120, 'Majlis', 42], [190, 40, 100, 120, 'Dining', 30], [290, 40, 190, 120, 'Kitchen + family', 58], [40, 160, 150, 140, 'Garage', 40], [190, 160, 110, 110, 'Courtyard', 36, 'court'], [300, 160, 180, 140, 'Living', 52], [190, 270, 110, 30, 'Hall', 0], [40, 300, 440, 50, 'Terrace + pool', 70, 'out']]],
      ['First floor', [[40, 40, 150, 120, 'Bedroom 1', 34], [190, 40, 100, 120, 'Study', 22], [290, 40, 190, 120, 'Main suite', 56], [40, 160, 150, 140, 'Bedroom 2', 32], [190, 160, 110, 110, 'Open to court', 0, 'void'], [300, 160, 180, 140, 'Family room', 44], [190, 270, 110, 30, 'Stair', 0]]],
    ],
    sidr: [['Villa type A', [[40, 40, 200, 140, 'Living', 46], [240, 40, 120, 140, 'Kitchen', 24], [360, 40, 140, 140, 'Majlis', 30], [40, 180, 140, 120, 'Bedroom', 24], [180, 180, 120, 120, 'Patio', 20, 'court'], [300, 180, 200, 120, 'Bedroom + bath', 34], [40, 300, 460, 50, 'Shared garden', 0, 'out']]]],
    rimal: [['Ground floor', [[40, 40, 140, 150, 'Reception', 60], [180, 40, 200, 150, 'Courtyard', 110, 'court'], [380, 40, 120, 150, 'Dining', 70], [40, 190, 460, 60, 'Arcade', 90, 'out'], [40, 250, 115, 100, 'Room 1', 32], [155, 250, 115, 100, 'Room 2', 32], [270, 250, 115, 100, 'Room 3', 32], [385, 250, 115, 100, 'Room 4', 32]]]],
    roastery: [['Plan', [[40, 40, 300, 160, 'Café floor', 96], [340, 40, 160, 160, 'Roastery', 48], [40, 200, 200, 110, 'Bar + counter', 34], [240, 200, 140, 110, 'Store', 18], [380, 200, 120, 110, 'Cupping room', 14], [40, 310, 460, 40, 'Harbour terrace', 0, 'out']]]],
    ledger: [['Typical floor', [[40, 40, 220, 160, 'Open studio', 210], [260, 40, 120, 160, 'Core', 0, 'void'], [380, 40, 120, 160, 'Meeting rooms', 90], [40, 200, 160, 110, 'Focus rooms', 70], [200, 200, 160, 110, 'Tea point', 50], [360, 200, 140, 110, 'Open studio', 120], [40, 310, 460, 40, 'Balcony behind fins', 0, 'out']]]],
    gallery: [['Plan', [[40, 40, 260, 160, 'Living + gallery', 96], [300, 40, 200, 160, 'Kitchen + dining', 64], [40, 200, 150, 150, 'Main bedroom', 44], [190, 200, 110, 150, 'Library', 26], [300, 200, 200, 110, 'Guest suite', 38], [300, 310, 200, 40, 'Sea balcony', 0, 'out']]]],
  };

  const DRAW = (name, label) => svg(A[name](), '0 0 800 470', label);

  // ---------------------------------------------------------------- people
  const face = (glasses) => P('M86 104q4-3 8 0M106 104q4-3 8 0', 'k nofill') + P('M100 106v14l-4 3', 'k nofill') + P('M92 134q8 5 16 0', 'k nofill') +
    (glasses === 'round' ? C(90, 106, 10, 'k nofill') + C(110, 106, 10, 'k nofill') + L(100, 106, 100, 106, 'k') : glasses === 'sq' ? R(79, 98, 19, 15, 'k nofill', 3) + R(102, 98, 19, 15, 'k nofill', 3) + L(98, 104, 102, 104, 'k') : '');
  const PEOPLE = {
    maryam: () => P('M30 230c6-50 40-70 70-70s64 20 70 70z', 'c3 k') + P('M58 210c0-40 10-60 42-60s42 20 42 60', 'c2 k') + P('M60 120c0-44 20-66 40-66s40 22 40 66c0 30-14 52-40 52s-40-22-40-52z', 'c2 k') + P('M70 116c0-30 12-46 30-46s30 16 30 46c0 24-12 40-30 40s-30-16-30-40z', 'sk k') + face('round') + L(150, 178, 168, 136, 'a-s'),
    tariq: () => P('M30 230c6-50 40-68 70-68s64 18 70 68z', 'w k') + L(100, 170, 100, 214, 'k') + P('M100 214l-4 12h8z', 'a') + P('M68 118c0-32 14-50 32-50s32 18 32 50c0 26-14 44-32 44s-32-18-32-44z', 'sk k') + P('M66 82c4-26 64-26 68 0z', 'c1 k') + [74, 86, 100, 114, 126].map((x) => C(x, 76, 2, 'a')).join('') + P('M70 120c2 26 14 42 30 42s28-16 30-42c-6 14-16 18-30 18s-24-4-30-18z', 'c3 k') + face('') ,
    noor: () => P('M30 230c6-50 40-68 70-68s64 18 70 68z', 'c2 k') + P('M58 150c-6-56 12-90 42-90s48 34 42 90c-10 8-18-2-20-40-8 14-34 18-54 10-2 24-6 34-10 30z', 'c3 k') + P('M72 118c0-30 12-46 28-46s28 16 28 46c0 24-12 42-28 42s-28-18-28-42z', 'sk k') + face('') + C(70, 132, 6, 'a') + C(130, 132, 6, 'a'),
    idris: () => P('M30 230c6-50 40-68 70-68s64 18 70 68z', 'c3 k') + P('M84 166l16 18 16-18', 'k nofill') + P('M68 118c0-32 14-50 32-50s32 18 32 50c0 26-14 44-32 44s-32-18-32-44z', 'sk k') + P('M64 84c0-30 16-40 36-40s36 10 36 40z', 'a k') + R(58, 82, 84, 7, 'a k', 3) + face('sq'),
  };
  const portrait = (id, label) => svg(PEOPLE[id](), '0 0 200 230', label, 'art face');

  // ---------------------------------------------------------------- process + journal sketches
  const STEP = [
    () => R(60, 50, 280, 200, 'w k') + L(200, 50, 200, 250, 't') + P('M80 200q40-90 100-60', 'k nofill dash') + C(150, 100, 14, 'a') + P('M220 190h90v-70h-50v30h-40z', 'k nofill') + P('M230 180q30-40 70-30', 'k nofill') + L(90, 230, 180, 230, 't') + T(214, 236, 'SITE + SUN', 'tx'),
    () => R(60, 40, 280, 220, 'w k') + P('M90 70h220v160H90z', 'k nofill w3') + L(180, 70, 180, 160, 'k w3') + L(90, 160, 240, 160, 'k w3') + R(190, 170, 50, 50, 'pl-court') + L(240, 100, 310, 100, 'k w3') + T(130, 120, 'MAJLIS', 'tx', 'middle') + T(270, 145, 'LIVING', 'tx', 'middle') + dim(90, 310, 26, '24 000'),
    () => R(110, 30, 180, 240, 'w k') + [70, 95, 120, 145].map((y) => L(135, y, 265, y, 't')).join('') + [180, 205].map((y) => R(135, y - 8, 10, 10, 'k nofill') + L(155, y - 3, 240, y - 3, 't')).join('') + C(250, 228, 28, 'a-o') + T(250, 232, 'OK', 'tx a-t', 'middle') + P('M140 176l3 4 5-7', 'k nofill'),
    () => L(60, 260, 340, 260, 'k') + R(130, 160, 140, 100, 'k nofill') + [130, 176, 222, 270].map((x) => L(x, 160, x, 260, 'k')).join('') + L(130, 210, 270, 210, 'k') + L(300, 260, 300, 40, 'k w3') + L(140, 50, 340, 50, 'k w3') + L(300, 40, 320, 60, 't') + L(180, 50, 180, 110, 't') + R(168, 110, 24, 14, 'a k') + P('M300 60l-14 14M300 90l-14 14M300 120l-14 14', 't'),
    () => R(140, 60, 120, 200, 'c1 k') + R(156, 76, 88, 168, 'w k') + C(228, 164, 5, 'pp') + P('M60 230h60', 'k') + C(310, 170, 18, 'a-o') + P('M310 188v60h14M310 222h10', 'a-s') + T(200, 46, 'HANDOVER', 'tx', 'middle'),
  ];
  const step = (i, label) => svg(STEP[i](), '0 0 400 290', label, 'art step');

  const JOURNAL = [
    () => L(20, 170, 300, 170, 'k') + R(40, 90, 80, 80, 'c1 k') + R(200, 90, 80, 80, 'c1 k') + R(30, 82, 260, 8, 'c1 k') + C(160, 120, 18, 'c3 k') + R(158, 136, 4, 34, 'k') + P('M90 40q70 40 70 90M230 40q-70 40-70 90', 'a-s nofill dash'),
    () => R(40, 20, 240, 160, 'm k'),
    () => R(80, 20, 160, 160, 'w k') + [50, 70, 90].map((y) => L(100, y, 220, y, 't')).join('') + C(190, 140, 24, 'a-o') + T(190, 144, 'OK', 'tx a-t', 'middle'),
  ];
  const journal = (i, label) => svg(JOURNAL[i](), '0 0 320 200', label, 'art jn');

  const IDEA = {
    court: () => L(10, 110, 290, 110, 'k') + R(30, 50, 80, 60, 'c1 k') + R(190, 50, 80, 60, 'c1 k') + R(24, 44, 252, 6, 'c1 k') + P('M150 10v70M140 70l10 12 10-12', 'a-s nofill') + P('M140 96h-70M180 96h70', 'a-s nofill dash'),
    vent: () => L(10, 110, 290, 110, 'k') + R(40, 40, 220, 70, 'k nofill') + R(36, 34, 228, 6, 'c1 k') + P('M0 80h110q30 0 40-30V10M300 80h-110', 'a-s nofill') + P('M144 22l6-12 6 12', 'a-s nofill'),
    shade: () => L(10, 110, 290, 110, 'k') + R(90, 40, 120, 70, 'c1 k') + R(80, 32, 170, 8, 'c1 k') + L(210, 40, 210, 110, 'k w3') + C(280, 12, 8, 'a') + P('M272 18L250 40L238 110', 'a-s nofill dash'),
    screen: () => R(60, 14, 180, 96, 'm k'),
  };
  const idea = (id, label) => svg(IDEA[id](), '0 0 300 120', label, 'art idea');

  window.FormaArt = { DRAW, plan, PLANS, portrait, step, journal, idea };
})();
