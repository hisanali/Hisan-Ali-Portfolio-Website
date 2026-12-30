// Draws the vector art for the plan: map overlay, lap profile and cockpit layout. Usage: node src/build-art.mjs
import {writeFileSync} from 'node:fs';
import * as W from './world.mjs';
const art = new URL('../art/', import.meta.url);
const F = 'font-family="Inter, Helvetica, Arial, sans-serif"';
const r1 = (v) => Math.round(v * 10) / 10;
export const TIER = {1: '#7cc4ff', 2: '#7cc4ff', 3: '#ffffff', 4: '#ffb454', 5: '#ff7a59'};
const line = W.racingLine(24);

/* ---------------- map overlay: 2400 x 1600, 0.4 px per metre ---------------- */
{
  const k = 0.4, P = (x, y) => `${r1(x * k)},${r1(y * k)}`; let s = '';
  const halo = 'paint-order="stroke" stroke="#07101f" stroke-width="5" stroke-linejoin="round"';
  // sea wash to give the coast a clean edge
  let coast = `M0,1600 L0,${r1(W.coastY(0) * k)}`; const B = W.BAY;
  const a0 = Math.asin(0.4), xl = B.x - B.rx * Math.cos(a0), xr = B.x + B.rx * Math.cos(a0);
  for (let x = 0; x < xl; x += 20) coast += ` L${P(x, W.coastY(x))}`;
  for (let t = 0; t <= 1.0001; t += 0.02) { const a = Math.PI + a0 - t * (Math.PI + 2 * a0); coast += ` L${P(B.x + B.rx * Math.cos(a), B.y - B.ry * Math.sin(a))}`; }
  for (let x = xr; x <= 6000; x += 20) coast += ` L${P(x, W.coastY(x))}`;
  coast += ' L2400,1600 Z';
  s += `<path d="${coast}" fill="#0b2740" opacity="0.92"/><path d="${coast}" fill="none" stroke="#cfe6ff" stroke-width="1.6" opacity="0.75"/>`;
  for (let i = 1; i < 12; i += 1) s += `<line x1="${i * 200}" y1="0" x2="${i * 200}" y2="1600" stroke="#ffffff" stroke-width="1" opacity="0.13"/>`;
  for (let j = 1; j < 8; j += 1) s += `<line x1="0" y1="${j * 200}" x2="2400" y2="${j * 200}" stroke="#ffffff" stroke-width="1" opacity="0.13"/>`;
  for (let i = 0; i < 12; i += 1) s += `<text x="${i * 200 + 100}" y="22" ${F} font-size="15" font-weight="600" fill="#ffffff" opacity="0.75" text-anchor="middle" ${halo}>${String.fromCharCode(65 + i)}</text>`;
  for (let j = 0; j < 8; j += 1) s += `<text x="12" y="${j * 200 + 106}" ${F} font-size="15" font-weight="600" fill="#ffffff" opacity="0.75" ${halo}>${j + 1}</text>`;
  // roads
  const smooth = (pts) => W.openLine(pts.map(([x, y]) => [x, y, 0]), 10).map(([x, y]) => P(x, y)).join(' ');
  s += `<polyline points="${smooth(W.ROADS.coastal)}" fill="none" stroke="#1b1f2a" stroke-width="9" stroke-linejoin="round"/><polyline points="${smooth(W.ROADS.coastal)}" fill="none" stroke="#f3d38a" stroke-width="4.5"/>`;
  s += `<polyline points="${smooth(W.ROADS.loop)}" fill="none" stroke="#1b1f2a" stroke-width="6.5"/><polyline points="${smooth(W.ROADS.loop)}" fill="none" stroke="#e9e4d6" stroke-width="3"/>`;
  const T = W.PLACES.tunnel; s += `<line x1="${T.a.x * k}" y1="${T.a.y * k}" x2="${T.b.x * k}" y2="${T.b.y * k}" stroke="#1b1f2a" stroke-width="8"/><line x1="${T.a.x * k}" y1="${T.a.y * k}" x2="${T.b.x * k}" y2="${T.b.y * k}" stroke="#e9e4d6" stroke-width="3" stroke-dasharray="7 6"/>`;
  // bridge towers and spire
  const Bq = W.PLACES.bridge; Bq.towers.forEach((tx) => { s += `<rect x="${tx * k - 5}" y="${Bq.y * k - 11}" width="10" height="22" fill="#ffffff" stroke="#07101f" stroke-width="1.5"/>`; });
  const Sp = W.PLACES.spire; s += `<circle cx="${Sp.x * k}" cy="${Sp.y * k}" r="26" fill="#4aa8ff" opacity="0.28"/><circle cx="${Sp.x * k}" cy="${Sp.y * k}" r="9" fill="#4aa8ff" stroke="#ffffff" stroke-width="2.5"/>`;
  // alternates
  W.ALTS.forEach((a) => { const pts = W.openLine(a.pts, 14), mid = pts[Math.floor(pts.length / 2)]; s += `<polyline points="${pts.map(([x, y]) => P(x, y)).join(' ')}" fill="none" stroke="#07101f" stroke-width="7" opacity="0.7"/><polyline points="${pts.map(([x, y]) => P(x, y)).join(' ')}" fill="none" stroke="#ffb454" stroke-width="3.5" stroke-dasharray="11 7"/>`;
    const off = {A: [-40, 0], B: [14, 30], C: [30, 26], D: [0, 36]}[a.id]; s += `<g transform="translate(${r1(mid[0] * k + off[0])},${r1(mid[1] * k + off[1])})"><rect x="-15" y="-15" width="30" height="30" rx="6" fill="#ffb454" stroke="#07101f" stroke-width="2"/><text y="7" ${F} font-size="20" font-weight="700" fill="#07101f" text-anchor="middle">${a.id}</text></g>`; });
  // racing line with direction chevrons
  const pl = line.map((p) => P(p.x, p.y)).join(' ') + ' ' + P(line[0].x, line[0].y);
  s += `<polyline points="${pl}" fill="none" stroke="#07101f" stroke-width="10" opacity="0.75" stroke-linejoin="round"/><polyline points="${pl}" fill="none" stroke="#4aa8ff" stroke-width="5" stroke-linejoin="round"/>`;
  for (let i = 12; i < line.length; i += 24) { const a = line[i - 1], b = line[i + 1], ang = Math.atan2(b.y - a.y, b.x - a.x) * 180 / Math.PI; s += `<path d="M-9,-8 L7,0 L-9,8" transform="translate(${P(line[i].x, line[i].y)}) rotate(${r1(ang)})" fill="none" stroke="#ffffff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>`; }
  // gates
  const lab = {1: [34, 8, 's'], 2: [34, 30, 's'], 3: [-34, 26, 'e'], 4: [-30, -26, 'e'], 5: [0, -38, 'm'], 6: [38, -6, 's'], 7: [36, 10, 's'], 8: [-30, 50, 'e'], 9: [36, 22, 's'], 10: [36, 8, 's'], 11: [20, -34, 's'], 12: [0, -40, 'm'], 13: [0, -40, 'm'], 14: [-36, 0, 'e'], 15: [-36, 8, 'e'], 16: [-36, 14, 'e']};
  W.GATES.forEach((g, i) => { const a = line[(i * 24 - 1 + line.length) % line.length], b = line[i * 24 + 1], ang = Math.atan2(b.y - a.y, b.x - a.x) * 180 / Math.PI, [dx, dy, an] = lab[g.n], anchor = {s: 'start', e: 'end', m: 'middle'}[an];
    s += `<g transform="translate(${P(g.x, g.y)})"><line x1="0" y1="-30" x2="0" y2="30" transform="rotate(${r1(ang)})" stroke="${g.n === 1 ? '#ffb454' : '#ffffff'}" stroke-width="5" stroke-linecap="round"/><circle r="19" fill="#07101f" stroke="${TIER[g.tier]}" stroke-width="4"/><text y="7.5" ${F} font-size="21" font-weight="700" fill="#ffffff" text-anchor="middle">${g.n}</text>`;
    s += `<text x="${dx}" y="${dy}" ${F} font-size="19" font-weight="700" fill="#ffffff" text-anchor="${anchor}" ${halo}>${g.name}</text><text x="${dx}" y="${dy + 22}" ${F} font-size="17" font-weight="500" fill="#cfe0ff" text-anchor="${anchor}" ${halo}>${g.alt} m · T${g.tier}</text></g>`; });
  // place names
  const place = (x, y, t, size = 24, sp = 4, fill = '#ffffff', op = 0.92) => { s += `<text x="${x * k}" y="${y * k}" ${F} font-size="${size}" font-weight="700" letter-spacing="${sp}" fill="${fill}" opacity="${op}" text-anchor="middle" ${halo}>${t}</text>`; };
  place(3000, 250, 'JABAL SAHWA RANGE', 30, 10); place(3760, 1700, 'SIGNAL DISTRICT'); place(3760, 2010, 'Signal Spire · 340 m', 17, 0.5, '#9fd0ff', 1); place(2560, 2180, 'MARINA NOOR', 19, 3); place(4950, 1330, 'SAFFRON HEIGHTS'); place(2290, 1180, 'QARN TUNNEL', 17, 3, '#ffd9a0', 1); place(1560, 1960, 'WADI QARN', 19, 4); place(650, 2480, 'WEST HEADLAND', 19, 4); place(2200, 3010, 'SIDRA STRAIT BRIDGE · deck 68 m', 17, 1, '#ffffff', 1); place(4300, 3450, 'GULF  OF  SIDRA', 34, 14, '#9fc4e8', 0.8); place(2130, 2330, 'HARBOUR BAY', 19, 5, '#9fc4e8', 0.85); place(3600, 2900, 'Corniche Highway', 17, 1, '#f3d38a', 1);
  // scale bar and north arrow
  s += `<g transform="translate(1900,1520)"><rect x="-22" y="-44" width="470" height="92" rx="10" fill="#07101f" opacity="0.82"/><rect x="0" y="0" width="200" height="10" fill="#ffffff"/><rect x="200" y="0" width="200" height="10" fill="#4aa8ff"/><text x="0" y="-12" ${F} font-size="17" font-weight="600" fill="#ffffff">0</text><text x="200" y="-12" ${F} font-size="17" font-weight="600" fill="#ffffff" text-anchor="middle">500 m</text><text x="400" y="-12" ${F} font-size="17" font-weight="600" fill="#ffffff" text-anchor="middle">1 km</text><text x="0" y="36" ${F} font-size="15" fill="#cfe0ff">Scale 1 px = 2.5 m · grid 500 m</text></g>`;
  s += `<g transform="translate(2310,110)"><circle r="46" fill="#07101f" opacity="0.82"/><path d="M0,-34 L13,16 L0,6 L-13,16 Z" fill="#ffffff"/><text y="38" ${F} font-size="17" font-weight="700" fill="#ffffff" text-anchor="middle">N</text></g>`;
  writeFileSync(new URL('map-overlay.svg', art), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 2400 1600" width="2400" height="1600">${s}</svg>`);
}

/* ---------------- lap profile: 1480 x 520 ---------------- */
{
  const w = 1480, h = 520, L = 70, Rm = 24, Tp = 40, Bm = 58, total = line.length_m, X = (d) => L + (d / total) * (w - L - Rm), Y = (a) => h - Bm - (a / 650) * (h - Tp - Bm); let s = `<rect width="${w}" height="${h}" rx="14" fill="#0e1730"/>`;
  [0, 100, 200, 300, 400, 500, 600].forEach((a) => { s += `<line x1="${L}" y1="${Y(a)}" x2="${w - Rm}" y2="${Y(a)}" stroke="#ffffff" opacity="${a ? 0.1 : 0.4}"/><text x="${L - 10}" y="${Y(a) + 5}" ${F} font-size="15" fill="#b6c3df" text-anchor="end">${a}</text>`; });
  for (let km = 0; km <= 12; km += 1) s += `<text x="${X(km * 1000)}" y="${h - 30}" ${F} font-size="15" fill="#b6c3df" text-anchor="middle">${km}</text><line x1="${X(km * 1000)}" y1="${Y(0)}" x2="${X(km * 1000)}" y2="${Y(0) + 6}" stroke="#b6c3df"/>`;
  s += `<text x="${w - Rm}" y="${h - 8}" ${F} font-size="15" fill="#b6c3df" text-anchor="end">Lap distance, km (total ${(total / 1000).toFixed(2)} km)</text><text x="${L - 54}" y="24" ${F} font-size="15" fill="#b6c3df">Height above sea level, m</text>`;
  const pts = [...line, {...line[0], d: total}];
  s += `<path d="M${X(0)},${Y(0)} ${pts.map((p) => `L${r1(X(p.d))},${r1(Y(W.elevation(p.x, p.y)))}`).join(' ')} L${X(total)},${Y(0)} Z" fill="#6b5a4c"/>`;
  const mark = (d, top, label, fill = '#8fa3c8') => { s += `<rect x="${X(d) - 5}" y="${Y(top)}" width="10" height="${Y(0) - Y(top)}" fill="${fill}" opacity="0.8"/><text x="${X(d)}" y="${Y(top) - 8}" ${F} font-size="14" fill="#dfe7f7" text-anchor="middle">${label}</text>`; };
  const gd = W.GATES.map((g, i) => line[i * 24].d);
  s += `<rect x="${X(gd[1]) - 26}" y="${Y(68)}" width="52" height="5" fill="#dfe7f7"/><text x="${X(gd[1])}" y="${Y(68) - 10}" ${F} font-size="14" fill="#dfe7f7" text-anchor="middle">deck 68 m</text>`;
  mark(gd[4] - 60, 262, 'towers 262 m'); mark(gd[5] - 90, 340, 'spire 340 m', '#4aa8ff');
  const D = W.ALTS[3], dA = gd[11], dB = gd[13], dp = W.openLine(D.pts, 12); s += `<polyline points="${dp.map((p, i) => `${r1(X(dA + (dB - dA) * i / (dp.length - 1)))},${r1(Y(p[2]))}`).join(' ')}" fill="none" stroke="#ffb454" stroke-width="3" stroke-dasharray="9 6"/><text x="${X((dA + dB) / 2)}" y="${Y(190)}" ${F} font-size="14" font-weight="600" fill="#ffb454" text-anchor="middle">D · tunnel line</text>`;
  s += `<polyline points="${pts.map((p) => `${r1(X(p.d))},${r1(Y(p.alt))}`).join(' ')}" fill="none" stroke="#4aa8ff" stroke-width="4" stroke-linejoin="round"/>`;
  W.GATES.forEach((g, i) => { s += `<circle cx="${X(gd[i])}" cy="${Y(g.alt)}" r="14" fill="#07101f" stroke="${TIER[g.tier]}" stroke-width="3"/><text x="${X(gd[i])}" y="${Y(g.alt) + 5.5}" ${F} font-size="15" font-weight="700" fill="#ffffff" text-anchor="middle">${g.n}</text>`; });
  writeFileSync(new URL('profile.svg', art), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${s}</svg>`);
}

/* ---------------- cockpit layout: 1480 x 860 ---------------- */
{
  let s = `<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a1636"/><stop offset="0.7" stop-color="#2a3f86"/><stop offset="1" stop-color="#8a6f9c"/></linearGradient><linearGradient id="panel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#23262d"/><stop offset="1" stop-color="#101216"/></linearGradient><linearGradient id="glass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d1a33"/><stop offset="1" stop-color="#071022"/></linearGradient><pattern id="cf" width="12" height="12" patternUnits="userSpaceOnUse"><rect width="12" height="12" fill="#15171b"/><rect width="6" height="6" fill="#23262c"/><rect x="6" y="6" width="6" height="6" fill="#23262c"/></pattern></defs>`;
  s += `<rect width="1480" height="860" rx="14" fill="url(#sky)"/>`;
  // outside world hint: horizon, spire, gate
  s += `<path d="M0,330 L200,300 L420,318 L640,286 L900,310 L1150,280 L1480,322 L1480,420 L0,420 Z" fill="#141c3c"/><rect x="0" y="372" width="1480" height="60" fill="#0b1430"/><rect x="734" y="170" width="8" height="200" fill="#1b2a55"/><circle cx="738" cy="166" r="30" fill="#4aa8ff" opacity="0.35"/><circle cx="738" cy="166" r="7" fill="#bfe0ff"/>`;
  for (let i = 0; i < 60; i += 1) { const x = 380 + ((i * 97) % 760), hh = 20 + ((i * 53) % 70); s += `<rect x="${x}" y="${372 - hh}" width="16" height="${hh}" fill="#18234a"/><rect x="${x + 4}" y="${372 - hh + 6 + (i % 5) * 6}" width="4" height="3" fill="#ffd9a0"/>`; }
  // canopy bow and frame
  s += `<path d="M-20,120 Q740,-150 1500,120 L1500,60 Q740,-210 -20,60 Z" fill="url(#cf)"/><path d="M110,470 Q60,220 300,40 L262,30 Q10,220 60,480 Z" fill="url(#cf)"/><path d="M1370,470 Q1420,220 1180,40 L1218,30 Q1470,220 1420,480 Z" fill="url(#cf)"/>`;
  // HUD combiner
  s += `<path d="M560,150 L920,150 L950,400 L530,400 Z" fill="#7fd0ff" opacity="0.07" stroke="#9fd8ff" stroke-width="2"/><g stroke="#7dffb0" fill="none" stroke-width="2.5"><circle cx="740" cy="280" r="10"/><line x1="700" y1="280" x2="724" y2="280"/><line x1="756" y1="280" x2="780" y2="280"/><line x1="740" y1="256" x2="740" y2="266"/><rect x="688" y="196" width="104" height="70" rx="4" stroke="#4aa8ff"/><line x1="600" y1="320" x2="660" y2="320"/><line x1="820" y1="320" x2="880" y2="320"/></g><text x="590" y="286" ${F} font-size="19" font-weight="700" fill="#7dffb0">306</text><text x="846" y="286" ${F} font-size="19" font-weight="700" fill="#7dffb0">228</text><text x="740" y="188" ${F} font-size="15" font-weight="700" fill="#4aa8ff" text-anchor="middle">GATE 06 · 0.4 km</text>`;
  // glareshield and main panel
  s += `<path d="M150,470 Q740,400 1330,470 L1360,520 L120,520 Z" fill="#0c0d10"/><path d="M120,520 L1360,520 L1400,860 L80,860 Z" fill="url(#panel)"/>`;
  const screen = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="#050608"/><rect x="${x + 8}" y="${y + 8}" width="${w - 16}" height="${h - 16}" rx="5" fill="url(#glass)"/>`;
  s += screen(330, 545, 250, 215) + screen(600, 545, 280, 215) + screen(900, 545, 250, 215);
  // left MFD: course map
  s += `<path d="M370,720 C380,640 430,650 450,600 S540,580 540,640 S500,730 440,730 Z" fill="none" stroke="#4aa8ff" stroke-width="3"/><circle cx="450" cy="600" r="6" fill="#ffb454"/><path d="M398,676 l8,-14 l8,14 z" fill="#ffffff"/><text x="350" y="580" ${F} font-size="13" font-weight="700" fill="#9fd0ff">COURSE · LAP 2/3</text>`;
  // centre PFD
  s += `<clipPath id="pfd"><rect x="608" y="553" width="264" height="199" rx="5"/></clipPath><g clip-path="url(#pfd)"><g transform="rotate(-14 740 652)"><rect x="500" y="400" width="480" height="252" fill="#234a8f"/><rect x="500" y="652" width="480" height="252" fill="#5a4636"/><line x1="500" y1="652" x2="980" y2="652" stroke="#ffffff" stroke-width="2"/><g stroke="#ffffff" stroke-width="1.5"><line x1="715" y1="622" x2="765" y2="622"/><line x1="725" y1="682" x2="755" y2="682"/><line x1="705" y1="592" x2="775" y2="592"/></g></g><rect x="608" y="553" width="46" height="199" fill="#050a14" opacity="0.75"/><rect x="826" y="553" width="46" height="199" fill="#050a14" opacity="0.75"/></g><path d="M700,652 h26 l14,10 l14,-10 h26" fill="none" stroke="#ffb454" stroke-width="4"/><text x="631" y="658" ${F} font-size="15" font-weight="700" fill="#ffffff" text-anchor="middle">306</text><text x="849" y="658" ${F} font-size="15" font-weight="700" fill="#ffffff" text-anchor="middle">228</text>`;
  // right MFD: systems
  [['THRUST', 0.82, '#4aa8ff'], ['BOOST', 0.45, '#ffb454'], ['SHIELD', 0.66, '#7dffb0'], ['G-LOAD', 0.38, '#ffffff']].forEach(([t, v, c], i) => { s += `<text x="922" y="${592 + i * 42}" ${F} font-size="13" font-weight="700" fill="#cfe0ff">${t}</text><rect x="1000" y="${580 + i * 42}" width="130" height="14" rx="3" fill="#1a2440"/><rect x="1000" y="${580 + i * 42}" width="${130 * v}" height="14" rx="3" fill="${c}"/>`; });
  // upfront strip, annunciators, standby
  s += `<rect x="600" y="500" width="280" height="34" rx="6" fill="#050608"/><text x="740" y="523" ${F} font-size="16" font-weight="700" fill="#7dffb0" text-anchor="middle">+2 STREAK ×3   01:12.4</text>`;
  ['MASTER', 'TERRAIN', 'GATE'].forEach((t, i) => { s += `<rect x="${352 + i * 76}" y="502" width="68" height="28" rx="4" fill="${i === 1 ? '#ffb454' : '#22262e'}"/><text x="${386 + i * 76}" y="521" ${F} font-size="11" font-weight="700" fill="${i === 1 ? '#07101f' : '#aeb7c8'}" text-anchor="middle">${t}</text>`; });
  s += `<circle cx="1010" cy="516" r="15" fill="#050608" stroke="#555b66" stroke-width="2"/><line x1="1010" y1="516" x2="1018" y2="506" stroke="#ffffff" stroke-width="2"/><circle cx="1056" cy="516" r="15" fill="#050608" stroke="#555b66" stroke-width="2"/><line x1="1056" y1="516" x2="1046" y2="510" stroke="#ffffff" stroke-width="2"/><circle cx="1102" cy="516" r="15" fill="#050608" stroke="#555b66" stroke-width="2"/>`;
  // consoles: throttle (left), sidestick (right), pedals
  s += `<path d="M90,640 L300,600 L310,860 L70,860 Z" fill="url(#cf)"/><path d="M1390,640 L1180,600 L1170,860 L1410,860 Z" fill="url(#cf)"/>`;
  s += `<rect x="150" y="690" width="110" height="150" rx="10" fill="#0a0b0d"/><rect x="196" y="700" width="18" height="130" rx="8" fill="#1d2026"/><rect x="170" y="716" width="70" height="46" rx="12" fill="#3a3f48" stroke="#4aa8ff" stroke-width="3"/><circle cx="188" cy="739" r="8" fill="#ffb454"/>`;
  s += `<ellipse cx="1290" cy="806" rx="52" ry="20" fill="#0a0b0d"/><path d="M1272,800 Q1268,720 1284,690 Q1300,676 1314,692 Q1322,740 1310,800 Z" fill="#30343c" stroke="#4aa8ff" stroke-width="3"/><circle cx="1296" cy="704" r="7" fill="#ff7a59"/><rect x="1276" y="730" width="12" height="18" rx="3" fill="#ffb454"/>`;
  s += `<rect x="560" y="790" width="130" height="56" rx="8" fill="#0a0b0d" stroke="#3a3f48" stroke-width="2"/><rect x="790" y="790" width="130" height="56" rx="8" fill="#0a0b0d" stroke="#3a3f48" stroke-width="2"/>`;
  // numbered callouts
  const tag = (n, x, y) => `<circle cx="${x}" cy="${y}" r="17" fill="#ffffff" stroke="#07101f" stroke-width="3"/><text x="${x}" y="${y + 6.5}" ${F} font-size="18" font-weight="700" fill="#07101f" text-anchor="middle">${n}</text>`;
  s += tag(1, 940, 170) + tag(2, 740, 478) + tag(3, 330, 545) + tag(4, 600, 545) + tag(5, 1150, 545) + tag(6, 330, 500) + tag(7, 1136, 500) + tag(8, 150, 690) + tag(9, 1340, 700) + tag(10, 740, 818) + tag(11, 180, 250) + tag(12, 738, 120);
  writeFileSync(new URL('cockpit.svg', art), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1480 860" width="1480" height="860">${s}</svg>`);
}
console.log('art written, lap', Math.round(line.length_m));
