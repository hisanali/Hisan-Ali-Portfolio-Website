// Human-scale views of Gate A01. Both are true elevations taken from the plan positions in data.mjs.
// V1 looks east across the stand (north on the left). V2 looks south at the facade (east on the left).
import { r, C, FONT, MONO, esc, rng, signed, callout } from './lib.mjs';
import { STAND, A01, ASTER } from './data.mjs';
import { acSide, acFront, tractorSide, cartSide, loaderSide, cateringSide, person } from './art.mjs';

const frame = (w, h, title, ar, sub, code, body, defs) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" font-family="${FONT}" role="img" aria-label="${esc(title)}">
<title>${esc(title)}</title><defs>${defs}</defs><rect width="${w}" height="${h}" fill="${C.paper}"/>
${body}
<rect x="14" y="14" width="${w - 28}" height="${h - 28}" fill="none" stroke="${C.ink}" stroke-width="2"/>
<g id="title-block"><rect x="14" y="${h - 74}" width="${w - 28}" height="60" fill="${C.ink}"/>
<text x="34" y="${h - 38}" font-size="24" font-weight="600" fill="${C.paper}">${esc(title)}</text>
<text x="34" y="${h - 22}" font-size="12" fill="${C.goldSoft}">${esc(sub)} · ${ar}</text>
<text x="${w - 34}" y="${h - 42}" font-size="13" text-anchor="end" fill="${C.paper}" font-family="${MONO}">${code} · Ground Control · Phase 00</text>
<text x="${w - 34}" y="${h - 24}" font-size="10.5" text-anchor="end" fill="${C.paperLine}">Illustrative planning drawing. Fictional airport, airline, aircraft and procedures. Not for operational use.</text></g></svg>`;

const mast = (x, gy, s, dirn = -1) => `<path d="M${x} ${gy}V${gy - 25 * s}" stroke="#6f797e" stroke-width="${r(.38 * s)}"/><path d="M${x - .5 * s} ${gy}h${s}" stroke="#444c51" stroke-width="${r(.5 * s)}"/><rect x="${r(x - 1.7 * s)}" y="${r(gy - 25.6 * s)}" width="${r(3.4 * s)}" height="${r(.8 * s)}" fill="#3b4247"/><g fill="#fff6c9">${[-1.3, -.4, .5].map(o => `<rect x="${r(x + o * s)}" y="${r(gy - 24.9 * s)}" width="${r(.8 * s)}" height="${r(.3 * s)}"/>`).join('')}</g><path d="M${x} ${r(gy - 24.6 * s)}L${r(x + dirn * 34 * s)} ${gy}L${r(x + dirn * 4 * s)} ${gy}Z" fill="url(#beam)"/>`;
const bench = (x, y, s, n = 4, col = '#2f6f79') => `<rect x="${r(x)}" y="${r(y - .46 * s)}" width="${r(n * .6 * s)}" height="${r(.1 * s)}" fill="${col}"/><path d="${Array.from({ length: n }, (_, i) => `M${r(x + (i * .6 + .05) * s)} ${r(y - .5 * s)}v${r(-.42 * s)}h${r(.5 * s)}v${r(.42 * s)}`).join('')}" fill="${col}" opacity=".85"/><path d="M${r(x + .1 * s)} ${r(y)}v${r(-.36 * s)}M${r(x + (n * .6 - .1) * s)} ${r(y)}v${r(-.36 * s)}" stroke="#59636a" stroke-width="${r(.06 * s)}"/>`;
const palmPot = (x, y, s, k = 1) => `<rect x="${r(x - .45 * s * k)}" y="${r(y - .7 * s * k)}" width="${r(.9 * s * k)}" height="${r(.7 * s * k)}" rx="${r(.1 * s)}" fill="#d9c7a0" stroke="#a8946e" stroke-width="${r(.03 * s)}"/><path d="M${x} ${r(y - .7 * s * k)}V${r(y - 2.3 * s * k)}" stroke="#7a5c40" stroke-width="${r(.1 * s * k)}"/><path d="${[-1.1, -.75, -.3, .3, .75, 1.1].map(a => `M${x} ${r(y - 2.3 * s * k)}q${r(a * .7 * s * k)} ${r(-.9 * s * k)} ${r(a * 1.25 * s * k)} ${r((-.15 + Math.abs(a) * .5) * s * k)}`).join('')}" stroke="${C.palm}" stroke-width="${r(.13 * s * k)}" fill="none" stroke-linecap="round"/>`;
const pendant = (x, y, s, l) => `<path d="M${x} ${y}v${r(l * s)}" stroke="#8e979d" stroke-width="${r(.03 * s)}"/><ellipse cx="${x}" cy="${r(y + l * s)}" rx="${r(.34 * s)}" ry="${r(.16 * s)}" fill="${C.goldSoft}"/><ellipse cx="${x}" cy="${r(y + (l + .5) * s)}" rx="${r(1.1 * s)}" ry="${r(.5 * s)}" fill="#fff3b8" opacity=".25"/>`;
const sign = (x, y, s, w, en, ar) => `<rect x="${r(x - w / 2 * s)}" y="${r(y)}" width="${r(w * s)}" height="${r(.9 * s)}" rx="${r(.08 * s)}" fill="${C.ink}"/><rect x="${r(x - w / 2 * s)}" y="${r(y)}" width="${r(.9 * s)}" height="${r(.9 * s)}" rx="${r(.08 * s)}" fill="${C.gold}"/><text x="${r(x - (w / 2 - 1.15) * s)}" y="${r(y + .6 * s)}" font-size="${r(.46 * s)}" font-weight="600" fill="#fff" font-family="${FONT}">${en}</text><text x="${r(x + (w / 2 - .2) * s)}" y="${r(y + .62 * s)}" font-size="${r(.44 * s)}" fill="${C.goldSoft}" font-family="${FONT}" direction="rtl" unicode-bidi="embed" text-anchor="start">${ar}</text>`;
const defsCommon = `<linearGradient id="beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3b8" stop-opacity=".5"/><stop offset="1" stop-color="#fff3b8" stop-opacity=".04"/></linearGradient>
<linearGradient id="skyE" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3f6f93"/><stop offset=".55" stop-color="#a9bfc7"/><stop offset=".85" stop-color="#f1d3a6"/><stop offset="1" stop-color="#f5c58a"/></linearGradient>
<linearGradient id="skyS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4f86ad"/><stop offset=".6" stop-color="#bcd3d8"/><stop offset="1" stop-color="#f3dcb4"/></linearGradient>
<linearGradient id="glassG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fc4d4" stop-opacity=".55"/><stop offset="1" stop-color="#cfe6ea" stop-opacity=".3"/></linearGradient>
<pattern id="mash" width="14" height="14" patternUnits="userSpaceOnUse"><path d="M7 0L14 7L7 14L0 7ZM7 4L10 7L7 10L4 7Z" fill="none" stroke="${C.gold}" stroke-width="1.1"/></pattern>
<pattern id="stone" width="36" height="14" patternUnits="userSpaceOnUse"><rect width="36" height="14" fill="#dccba6"/><path d="M0 0H36M0 7H36M0 0V7M18 7V14" stroke="#c4b086" stroke-width=".8" fill="none"/></pattern>`;

// ------------------------------------------------------------------ V1: looking east
export function viewEast() {
  const s = 12, OX = 96, GY = 470, Z0 = -434, Z1 = -300, W = OX + (Z1 - Z0) * s + 60, H = 620;
  const X = Z => r(OX + (Z - Z0) * s), Y = h => r(GY - h * s), R = rng(7);
  const nz = A01.nose[1];
  let b = `<rect x="${OX}" y="74" width="${(Z1 - Z0) * s}" height="${GY - 74}" fill="url(#skyE)"/>`;
  // far: sea horizon to the north, haze, birds
  b += `<rect x="${OX}" y="${Y(1.1)}" width="${(-345 - Z0) * s}" height="${r(1.1 * s)}" fill="#7fb0b8" opacity=".55"/><path d="M${OX} ${Y(1.1)}H${X(-345)}" stroke="#e9f6f3" stroke-width="1" opacity=".7"/>`;
  b += `<path d="M${X(-420)} ${Y(1.3)}l10 -4l18 0l6 4Z" fill="#5a7c86" opacity=".6"/><path d="M${X(-405)} ${Y(21)}q5 -4 10 0q5 -4 10 0M${X(-396)} ${Y(23.5)}q4 -3 8 0q4 -3 8 0" stroke="#3b4f5a" stroke-width="1.2" fill="none" opacity=".6"/>`;
  // remote apron masts and a distant tail, in haze
  for (const z of [-428, -414, -398]) b += `<path d="M${X(z)} ${Y(0)}V${Y(8)}" stroke="#7f95a0" stroke-width="1.2" opacity=".5"/><rect x="${X(z) - 5}" y="${Y(8.4)}" width="10" height="3" fill="#7f95a0" opacity=".5"/>`;
  // ---- terminal section
  const fz = STAND.facadeZ;
  // roof: curved shell with overhang
  b += `<path d="M${X(-300)} ${Y(18.2)}Q${X(-318)} ${Y(17.6)} ${X(-330)} ${Y(15.9)}Q${X(-336)} ${Y(15)} ${X(-341.5)} ${Y(13.7)}L${X(-341.5)} ${Y(13.35)}Q${X(-336)} ${Y(14.1)} ${X(-330)} ${Y(14.7)}Q${X(-318)} ${Y(16.2)} ${X(-300)} ${Y(16.8)}Z" fill="#f7f6f1" stroke="#59636a" stroke-width="1.4"/>`;
  b += `<path d="M${X(-300)} ${Y(16.8)}Q${X(-318)} ${Y(16.2)} ${X(-330)} ${Y(14.7)}Q${X(-336)} ${Y(14.1)} ${X(-341.5)} ${Y(13.35)}" fill="none" stroke="${C.gold}" stroke-width="2.4"/>`;
  // interior back wall, level 1
  b += `<rect x="${X(fz)}" y="${Y(14.7)}" width="${(Z1 - fz) * s}" height="${r(8.7 * s)}" fill="#efe9da"/><rect x="${X(fz)}" y="${Y(14.7)}" width="${(Z1 - fz) * s}" height="${r(2.2 * s)}" fill="url(#mash)" opacity=".5"/>`;
  b += `<rect x="${X(-312)}" y="${Y(9.2)}" width="${12 * s}" height="${r(3.2 * s)}" fill="#e3dccb"/><path d="M${X(-312)} ${Y(9.2)}V${Y(6)}" stroke="#c9bf9f" stroke-width="1.2"/>`;
  // level 0: plant behind the cut
  b += `<rect x="${X(fz)}" y="${Y(5.5)}" width="${(Z1 - fz) * s}" height="${r(5.5 * s)}" fill="#cfd2d0"/><rect x="${X(-327)}" y="${Y(4.6)}" width="${10 * s}" height="${r(1.1 * s)}" rx="4" fill="#aeb4b7" stroke="#6f797e" stroke-width="1"/><rect x="${X(-314)}" y="${Y(3.2)}" width="${9 * s}" height="${r(3.2 * s)}" fill="#b9bec0" stroke="#6f797e" stroke-width="1"/><path d="M${X(-322)} ${Y(3.5)}V${Y(0)}M${X(-319)} ${Y(3.5)}V${Y(0)}" stroke="#8e979d" stroke-width="5"/>`;
  b += `<text x="${X(-315)}" y="${Y(1.2)}" font-size="11" text-anchor="middle" fill="${C.inkSoft}">Level 0 · plant and baggage hall</text>`;
  // slabs (cut, solid)
  b += `<rect x="${X(fz)}" y="${Y(6)}" width="${(Z1 - fz) * s}" height="${r(.5 * s)}" fill="#3b4247"/><rect x="${X(fz) - 2}" y="${Y(5.5)}" width="5" height="${r(5.5 * s)}" fill="url(#stone)" stroke="#8d7c56" stroke-width="1"/><rect x="${X(fz)}" y="${GY}" width="${(Z1 - fz) * s}" height="8" fill="#3b4247"/>`;
  // lounge fittings and people
  let lg = sign(X(-322), Y(11.6), s, 5.6, 'Gate A01', 'بوابة A01') + `<path d="M${X(-324)} ${Y(14.7)}V${Y(11.6) + .9 * s}M${X(-320)} ${Y(14.7)}V${Y(11.6) + .9 * s}" stroke="#8e979d" stroke-width="1"/>`;
  for (const z of [-327.5, -322.5, -317.5, -306]) lg += pendant(X(z), Y(14.6), s, 2.4 + (z % 2 ? .4 : 0));
  lg += palmPot(X(-328.6), Y(6), s, 1.1) + palmPot(X(-313.2), Y(6), s, 1.2);
  lg += bench(X(-326.5), Y(6), s, 4) + bench(X(-321), Y(6), s, 5, '#b88a3a') + bench(X(-316.6), Y(6), s, 4);
  const paxR = ['paxA', 'paxC', 'paxB', 'paxD', 'paxE', 'paxC', 'paxA', 'paxD'];
  [[-325.9, 1.34, 'paxB'], [-324.6, 1.3, 'paxC'], [-320.4, 1.36, 'paxA'], [-319.2, 1.28, 'paxE'], [-318.2, 1.3, 'paxD'], [-315.8, 1.3, 'paxC']].forEach(q => { lg += person(X(q[0]), Y(6) + .34 * s, s, q[2], { h: q[1] * 1.3 }); });
  [[-329, 'paxD', true], [-323.2, 'paxA', false], [-311.4, 'captain', '#1c2f4f'], [-310.4, 'officer', '#1c2f4f'], [-309.2, 'cabin', C.tealDark], [-308.2, 'cabinM', C.tealDark], [-306.6, 'paxB', false], [-305.2, 'paxE', true], [-303.6, 'paxC', false], [-302.4, 'gate', false]].forEach(q => { lg += person(X(q[0]), Y(6), s, q[1], { bag: q[2] }); });
  lg += person(X(-304.4), Y(6), s, 'paxC', { h: 1.15 });
  b += lg;
  // glass curtain wall (in elevation beyond the cut: drawn as the cut line plus glazing sheen)
  b += `<path d="M${X(fz)} ${Y(6)}L${X(fz - .9)} ${Y(14.9)}" stroke="${C.glassDark}" stroke-width="3.2"/><path d="M${X(fz) + 3} ${Y(6)}L${X(fz - .9) + 3} ${Y(14.9)}" stroke="${C.glass}" stroke-width="1.6"/>`;
  for (const h of [8.2, 10.4, 12.6]) b += `<path d="M${X(fz - (h - 6) * .1) - 5} ${Y(h)}h10" stroke="#3b4247" stroke-width="2"/>`;
  b += `<path d="M${X(-331)} ${Y(0)}L${X(-337)} ${Y(13.9)}" stroke="#f1f1ee" stroke-width="5"/><path d="M${X(-331)} ${Y(0)}L${X(-337)} ${Y(13.9)}" stroke="#6f797e" stroke-width="1" transform="translate(3 0)"/>`;
  // docking display and stand sign on the facade line
  b += `<rect x="${X(fz) - 16}" y="${Y(8.4)}" width="14" height="${r(1.6 * s)}" fill="#1c1f22" stroke="${C.markYellow}" stroke-width="1"/><path d="M${X(fz) - 13} ${Y(7.6)}h8M${X(fz) - 9} ${Y(8.2)}v${r(1.1 * s)}" stroke="${C.markYellow}" stroke-width="1.4"/>`;
  // ---- boarding bridge (east of the aircraft, so behind it)
  const rz = STAND.rotunda[1], cz = STAND.cab[1];
  b += `<rect x="${X(rz)}" y="${Y(8.9)}" width="${(fz - rz) * s}" height="${r(2.9 * s)}" fill="#eceeed" stroke="#59636a" stroke-width="1.2"/><rect x="${X(rz) + 6}" y="${Y(8.1)}" width="${(fz - rz) * s - 12}" height="${r(1.2 * s)}" fill="url(#glassG)" stroke="${C.glassDark}" stroke-width=".8"/>`;
  b += `<path d="M${X(rz)} ${Y(5.7)}L${X(cz + 1.6)} ${Y(3.3)}L${X(cz + 1.6)} ${Y(6.0)}L${X(rz)} ${Y(8.6)}Z" fill="#f3f4f3" stroke="#59636a" stroke-width="1.2"/><path d="M${X(rz - .6)} ${Y(6.75)}L${X(cz + 2.2)} ${Y(4.45)}L${X(cz + 2.2)} ${Y(5.45)}L${X(rz - .6)} ${Y(7.75)}Z" fill="url(#glassG)" stroke="${C.glassDark}" stroke-width=".8"/>`;
  b += `<path d="M${X(cz + 3.4)} ${Y(3.6)}V${Y(.9)}M${X(cz + 4.8)} ${Y(3.85)}V${Y(.9)}" stroke="#6f797e" stroke-width="4"/><rect x="${X(cz + 2.6)}" y="${Y(1)}" width="${r(3 * s)}" height="${r(.45 * s)}" fill="#444c51"/><circle cx="${X(cz + 3.2)}" cy="${Y(.42)}" r="${r(.42 * s)}" fill="#22282c"/><circle cx="${X(cz + 5)}" cy="${Y(.42)}" r="${r(.42 * s)}" fill="#22282c"/>`;
  b += `<rect x="${X(rz - 2.4)}" y="${Y(9.1)}" width="${r(4.8 * s)}" height="${r(3.6 * s)}" rx="6" fill="#f6f7f6" stroke="#59636a" stroke-width="1.2"/><rect x="${X(rz - .45)}" y="${Y(5.5)}" width="${r(.9 * s)}" height="${r(5.5 * s)}" fill="#aab1b5" stroke="#59636a" stroke-width="1"/>`;
  b += `<rect x="${X(cz - 1.9)}" y="${Y(6.3)}" width="${r(3.6 * s)}" height="${r(3.1 * s)}" rx="4" fill="#f6f7f6" stroke="#59636a" stroke-width="1.2"/>`;
  [[-349, 'paxC'], [-346.5, 'paxA'], [-352.4, 'paxD']].forEach((q, i) => { b += `<g opacity=".55">${person(X(q[0]), Y(5.15 - (rz - q[0]) * .17), s, q[1], { h: 1.5 })}</g>`; });
  // ---- aircraft, starboard side, nose to the right
  b += acSide(X(nz), GY, s, -1, { side: 'starboard' });
  b += `<rect x="${X(nz - 5.25)}" y="${GY - 4}" width="${r(.5 * s)}" height="4" fill="${C.markYellow}"/><rect x="${X(nz - 19.9)}" y="${GY - 4}" width="${r(.5 * s)}" height="4" fill="${C.markYellow}"/>`;
  // ---- catering truck, seen from behind (it points east at door R1)
  const kz = STAND.catering.tip[1], kx = X(kz);
  b += `<g id="catering-rear"><rect x="${r(kx - 1.05 * s)}" y="${Y(.9)}" width="${r(.4 * s)}" height="${r(.9 * s)}" rx="2" fill="#22282c"/><rect x="${r(kx + .65 * s)}" y="${Y(.9)}" width="${r(.4 * s)}" height="${r(.9 * s)}" rx="2" fill="#22282c"/><rect x="${r(kx - 1.15 * s)}" y="${Y(1.1)}" width="${r(2.3 * s)}" height="${r(.32 * s)}" fill="#59636a"/>
<path d="M${r(kx - .8 * s)} ${Y(1.1)}V${Y(3.4)}M${r(kx + .8 * s)} ${Y(1.1)}V${Y(3.4)}M${r(kx - .8 * s)} ${Y(1.4)}L${r(kx + .8 * s)} ${Y(3.1)}M${r(kx + .8 * s)} ${Y(1.4)}L${r(kx - .8 * s)} ${Y(3.1)}" stroke="#6f797e" stroke-width="3"/>
<path d="M${r(kx - 1.6 * s)} ${Y(1)}V${GY}M${r(kx + 1.6 * s)} ${Y(1)}V${GY}M${r(kx - 1.6 * s)} ${Y(1)}H${r(kx + 1.6 * s)}" stroke="#444c51" stroke-width="2.6" fill="none"/>
<rect x="${r(kx - 1.25 * s)}" y="${Y(5.65)}" width="${r(2.5 * s)}" height="${r(2.25 * s)}" rx="2" fill="#fbfbf8" stroke="#59636a" stroke-width="1.2"/><path d="${Array.from({ length: 7 }, (_, i) => `M${r(kx - 1.05 * s)} ${Y(5.35 - i * .22)}h${r(2.1 * s)}`).join('')}" stroke="#c9ced1" stroke-width="1"/>
<rect x="${r(kx - 1.25 * s)}" y="${Y(3.95)}" width="${r(2.5 * s)}" height="${r(.22 * s)}" fill="${C.gold}"/><rect x="${r(kx - 1.25 * s)}" y="${Y(3.7)}" width="${r(2.5 * s)}" height="${r(.2 * s)}" fill="${C.teal}"/><text x="${kx}" y="${Y(4.5)}" font-size="${r(.42 * s)}" font-weight="600" text-anchor="middle" fill="${C.tealDark}">CT-2</text><rect x="${r(kx - .1 * s)}" y="${Y(5.82)}" width="${r(.2 * s)}" height="${r(.17 * s)}" fill="${C.hi}"/></g>`;
  // ---- belt loader, seen from behind (it points east at the aft hold)
  const lz = STAND.loader.tip[1], lx = X(lz);
  b += `<g id="loader-rear"><rect x="${r(lx - .95 * s)}" y="${Y(.7)}" width="${r(.34 * s)}" height="${r(.7 * s)}" rx="2" fill="#22282c"/><rect x="${r(lx + .61 * s)}" y="${Y(.7)}" width="${r(.34 * s)}" height="${r(.7 * s)}" rx="2" fill="#22282c"/><rect x="${r(lx - 1 * s)}" y="${Y(.88)}" width="${r(2 * s)}" height="${r(.56 * s)}" rx="3" fill="#f6f6f2" stroke="#59636a" stroke-width="1"/><rect x="${r(lx - 1 * s)}" y="${Y(.56)}" width="${r(2 * s)}" height="${r(.16 * s)}" fill="${C.markYellow}"/>
<path d="M${r(lx - .45 * s)} ${Y(.95)}L${r(lx - .28 * s)} ${Y(2.32)}L${r(lx + .28 * s)} ${Y(2.32)}L${r(lx + .45 * s)} ${Y(.95)}Z" fill="#3b4247" stroke="#22282c" stroke-width="1"/><path d="${Array.from({ length: 7 }, (_, i) => `M${r(lx - (.43 - i * .022) * s)} ${Y(1.05 + i * .19)}h${r((.86 - i * .044) * s)}`).join('')}" stroke="#6c757b" stroke-width="1"/>
<path d="M${r(lx - .62 * s)} ${Y(.95)}L${r(lx - .4 * s)} ${Y(2.85)}M${r(lx + .62 * s)} ${Y(.95)}L${r(lx + .4 * s)} ${Y(2.85)}" stroke="${C.markYellow}" stroke-width="1.6"/></g>`;
  b += person(X(lz + 1.9), GY, s, 'ramp', { arm: 1 });
  // ---- tractor and three carts, parked in the cart box (nearest the viewer)
  const tz = STAND.train.tractor[1] + 1.6;       // tractor front
  b += cartSide(X(tz - 3.2 - 7.8), GY, s, -1, { seed: 2, num: 'BC-33' }) + cartSide(X(tz - 3.2 - 3.9), GY, s, -1, { seed: 1, num: 'BC-32' }) + cartSide(X(tz - 3.2), GY, s, -1, { seed: 0, num: 'BC-31' }) + tractorSide(X(tz), GY, s, -1);
  // ---- crew on the near side
  b += person(X(-346.2), GY, s, 'marshal', { arm: 1 }) + person(X(-351.2), GY, s, 'lead') + person(X(-394.6), GY, s, 'ramp') + person(X(-372.6), GY, s, 'ramp', { h: 1.7 }) + person(X(-363.4), GY, s, 'captain');
  for (const z of [-352.6 + 1.4, -392.2, -377.3]) b += `<path d="M${X(z) - 4} ${GY}L${X(z)} ${GY - 9}L${X(z) + 4} ${GY}Z" fill="${C.hi}"/><path d="M${X(z) - 2.4} ${GY - 4}h4.8" stroke="#fff" stroke-width="1.4"/>`;
  // ---- floodlight mast and stand sign (near side)
  b += mast(X(STAND.masts[0][1]), GY, s, -1);
  b += `<path d="M${X(-343.4)} ${GY}V${Y(4.2)}" stroke="#444c51" stroke-width="3"/><rect x="${X(-343.4) - 17}" y="${Y(5.6)}" width="34" height="${r(1.4 * s)}" fill="#1c1f22" stroke="${C.markYellow}" stroke-width="1.2"/><text x="${X(-343.4)}" y="${Y(4.6)}" font-size="12" font-weight="700" text-anchor="middle" fill="${C.markYellow}" font-family="${MONO}">A01</text>`;
  // ---- ground strip: joints, road, paint, coordinates
  let gd = `<rect x="${OX}" y="${GY}" width="${(fz - Z0) * s}" height="26" fill="${C.concrete}"/><rect x="${X(-340)}" y="${GY}" width="${8 * s}" height="26" fill="${C.asphalt}"/><path d="M${OX} ${GY}H${X(Z1)}" stroke="#3b4247" stroke-width="2"/>`;
  for (let z = -430; z <= -340; z += 5) gd += `<path d="M${X(z)} ${GY}v${z % 25 ? 12 : 26}" stroke="${z % 25 ? '#9da09b' : '#6f716c'}" stroke-width="${z % 25 ? 1 : 2}"/>`;
  const chip = (z0, z1, col) => `<rect x="${X(z0)}" y="${GY + 1}" width="${Math.max(3, (z1 - z0) * s)}" height="5" fill="${col}"/>`;
  gd += chip(-425.1, -424.9, C.markYellow) + chip(STAND.rear - .1, STAND.rear + .1, C.markRed) + chip(-396.1, -395.9, C.markRed) + chip(STAND.cartBox.z[0], STAND.cartBox.z[1], C.markWhite) + chip(-375.8, -375.6, C.markRed) + chip(-357.15, -356.85, C.markYellow) + chip(-346.1, -345.9, C.markRed) + chip(-339.8, -339.6, C.markWhite) + chip(-332.4, -332.2, C.markWhite);
  for (let z = -430; z <= -300; z += 10) gd += `<path d="M${X(z)} ${GY + 26}v8" stroke="${C.ink}" stroke-width="1.2"/><text x="${X(z)}" y="${GY + 48}" font-size="12" text-anchor="middle" fill="${C.ink}" font-family="${MONO}">Z ${signed(z)}</text>`;
  b += gd;
  // height scale
  let hs = `<path d="M${OX} 74V${GY}" stroke="${C.ink}" stroke-width="1.2"/>`;
  for (let h = 0; h <= 30; h += 5) hs += `<path d="M${OX} ${Y(h)}h-8" stroke="${C.ink}" stroke-width="1.2"/><text x="${OX - 12}" y="${Y(h) + 4}" font-size="12" text-anchor="end" fill="${C.ink}" font-family="${MONO}">Y ${signed(h)}</text>`;
  b += hs + `<rect x="${OX}" y="74" width="${(Z1 - Z0) * s}" height="${GY - 74 + 26}" fill="none" stroke="${C.ink}" stroke-width="1.4"/>`;
  // callouts
  const co = (z, h, lz2, lh, t, o = {}) => callout(X(z), Y(h), X(lz2), Y(lh), t, { size: 12, ...o });
  b += co(nz - 36.6, 12.1, -400, 23, 'Tail fin 12.1 m, Noor star in gold', { anchor: 'end' }) + co(nz - 28.5, 2.9, -399, 8.6, 'Aft hold door, sill 2.3 m', { anchor: 'end' }) + co(lz - .4, 2.6, -399, 6.4, 'Belt loader BL-03 at the aft hold', { anchor: 'end' })
    + co(STAND.train.tractor[1], 1.95, -372.5, 9.4, 'Tractor T-07 and carts BC-31 to BC-33 in the cart box', { anchor: 'middle' }) + co(kz, 5.65, -360, 19.5, 'Catering truck CT-2 raised to door R1', { anchor: 'middle' })
    + co(rz, 9.1, -350, 16.5, 'Boarding bridge: rotunda, glazed tunnel, cab at door L1', { anchor: 'end' }) + co(-336, 14.3, -352, 22.5, 'Roof overhang shades the glass and the service road', { anchor: 'end' }) + co(fz - .5, 11, -343, 12.4, 'Glass curtain wall', { anchor: 'end' })
    + co(-322, 11.2, -301, 24.4, 'Lounge at +6.0 m: bilingual gate sign, pendant lights, palms', { anchor: 'end' }) + co(STAND.masts[0][1], 25, -356, 27.4, 'Floodlight mast 25 m, warm white, aimed across the stand', { anchor: 'end' }) + co(-346.2, 1.9, -343, 2.9, 'Marshaller', { anchor: 'start' }) + co(-394.6, 1.7, -404, 3.6, 'Wing walker at the tail cone', { anchor: 'end' });
  b += `<text x="${OX}" y="52" font-size="14" font-weight="600" fill="${C.ink}">View V1 · looking east across Stand A01 from the equipment lane · 12 drawing units per metre</text><text x="${W - 60}" y="52" font-size="12" text-anchor="end" fill="${C.inkSoft}">north ← · → south. Coloured chips on the ground strip are the painted lines from the plan.</text>`;
  return frame(W, H, 'Gate A01 · view east at human scale', 'بوابة A01 · منظر نحو الشرق', 'Section through the terminal edge with the stand in elevation', 'GC-00-V1', b, defsCommon);
}

// ------------------------------------------------------------------ V2: looking south at the facade
export function viewSouth() {
  const s = 14, OX = 96, GY = 520, XE = 190, XW = 92, W = OX + (XE - XW) * s + 60, H = 670;
  const X = wx => r(OX + (XE - wx) * s), Y = h => r(GY - h * s), R = rng(11), nx = A01.nose[0];
  let b = `<rect x="${OX}" y="74" width="${(XE - XW) * s}" height="${GY - 74}" fill="url(#skyS)"/>`;
  // mountains behind the terminal
  const ridge = (base, amp, seed, col, op) => { const q = rng(seed); let d = `M${OX} ${Y(base)}`; for (let x = OX; x <= OX + (XE - XW) * s; x += 26) d += `L${x} ${r(Y(base + amp * (.35 + q() * .65)))}`; return `<path d="${d}L${OX + (XE - XW) * s} ${GY}L${OX} ${GY}Z" fill="${col}" opacity="${op}"/>`; };
  b += ridge(21, 5.5, 3, '#9a8f8a', .55) + ridge(18.5, 4.5, 4, '#9c7f62', .7) + ridge(16.6, 3, 5, '#7f6248', .8);
  // roof: long low wave with gold edge, on raking columns
  const roofY = wx => 16.6 + 1.1 * Math.sin((wx - 96) / 15);
  let rf = `M${X(XE)} ${Y(roofY(XE))}`; for (let wx = XE; wx >= XW; wx -= 2) rf += `L${X(wx)} ${Y(roofY(wx))}`;
  b += `<path d="${rf}L${X(XW)} ${Y(14.6)}L${X(XE)} ${Y(14.6)}Z" fill="#f7f6f1" stroke="#59636a" stroke-width="1.2"/><path d="${rf}" fill="none" stroke="${C.gold}" stroke-width="2.6"/><rect x="${OX}" y="${Y(14.6)}" width="${(XE - XW) * s}" height="${r(.5 * s)}" fill="#d9d5c8"/>`;
  // level 1 glazing with the lounge visible behind it
  b += `<rect x="${OX}" y="${Y(14.1)}" width="${(XE - XW) * s}" height="${r(8.1 * s)}" fill="#e9e3d2"/>`;
  let inn = '';
  for (let wx = 100; wx < 188; wx += 9) inn += pendant(X(wx), Y(14.1), s, 2.2 + (wx % 2) * .5);
  for (const wx of [101, 119, 137.4, 168, 184]) inn += palmPot(X(wx), Y(6), s, 1.15);
  for (const wx of [108.5, 114.9, 126.8, 133.8, 144.2]) inn += bench(X(wx), Y(6), s, 7, wx % 2 > 1 ? '#b88a3a' : '#2f6f79');
  inn += sign(X(160), Y(11.4), s, 6, 'Gate A01', 'بوابة A01') + `<rect x="${X(158.6)}" y="${Y(7.2)}" width="${r(3.2 * s)}" height="${r(1.2 * s)}" rx="3" fill="${C.tealDark}"/>`;
  inn += `<rect x="${X(181)}" y="${Y(9.4)}" width="${10 * s}" height="${r(3.4 * s)}" rx="5" fill="#f4efe0" stroke="${C.gold}" stroke-width="2"/><text x="${X(176)}" y="${Y(8.6)}" font-size="12" text-anchor="middle" fill="#6b4a2e" font-weight="600">Qahwa bar · ركن القهوة</text>`;
  const roles = ['paxA', 'paxC', 'paxB', 'paxD', 'paxE', 'paxC', 'paxA', 'paxD', 'paxB'];
  for (let i = 0; i < 30; i++) { const wx = 99 + R() * 86, sit = R() < .45; if (Math.abs(wx - 160) < 3 || Math.abs(wx - 140) < 2.4) continue; inn += person(X(wx), Y(6) + (sit ? .32 * s : 0), s, roles[i % 9], { h: sit ? 1.72 : 1.6 + R() * .22, bag: !sit && R() < .35 }); }
  inn += person(X(164.2), Y(6), s, 'captain', { bag: C.navy }) + person(X(165.2), Y(6), s, 'officer') + person(X(166.3), Y(6), s, 'cabin', { bag: C.tealDark }) + person(X(167.2), Y(6), s, 'cabinM') + person(X(157.4), Y(6), s, 'gate') + person(X(162.4), Y(6), s, 'gate');
  b += `<g opacity=".8">${inn}</g>`;
  b += `<rect x="${OX}" y="${Y(14.1)}" width="${(XE - XW) * s}" height="${r(8.1 * s)}" fill="url(#glassG)"/><rect x="${OX}" y="${Y(14.1)}" width="${(XE - XW) * s}" height="${r(1.9 * s)}" fill="url(#mash)" opacity=".75"/>`;
  let mul = ''; for (let wx = 96; wx <= 186; wx += 3) mul += `M${X(wx)} ${Y(14.1)}V${Y(6)}`;
  b += `<path d="${mul}" stroke="#4b5a60" stroke-width="1.4"/><path d="M${OX} ${Y(12.2)}H${X(XW)}M${OX} ${Y(9)}H${X(XW)}" stroke="#4b5a60" stroke-width="1"/>`;
  // level 0 base: stone, louvres, doors
  b += `<rect x="${OX}" y="${Y(6)}" width="${(XE - XW) * s}" height="${r(.5 * s)}" fill="#3b4247"/><rect x="${OX}" y="${Y(5.5)}" width="${(XE - XW) * s}" height="${r(5.5 * s)}" fill="url(#stone)"/>`;
  for (const [a, c] of [[178, 170], [150, 141], [132, 118]]) b += `<rect x="${X(a)}" y="${Y(4.6)}" width="${(a - c) * s}" height="${r(1.5 * s)}" fill="#b9bec0" stroke="#6f797e" stroke-width="1"/><path d="${Array.from({ length: 6 }, (_, i) => `M${X(a)} ${Y(4.4 - i * .24)}h${(a - c) * s}`).join('')}" stroke="#8e979d" stroke-width="1"/>`;
  b += `<rect x="${X(161)}" y="${Y(2.3)}" width="${2 * s}" height="${r(2.3 * s)}" fill="#7f8a90" stroke="#3b4247" stroke-width="1"/><rect x="${X(98)}" y="${Y(4.4)}" width="${6 * s}" height="${r(4.4 * s)}" fill="#55595c"/><text x="${X(92.6)}" y="${Y(4.8)}" font-size="11" text-anchor="end" fill="${C.ink}">Baggage dock BD-1</text>`;
  for (let wx = 102; wx <= 186; wx += 12) b += `<path d="M${X(wx)} ${GY}L${X(wx + 1.2)} ${Y(14.6)}M${X(wx)} ${GY}L${X(wx - 1.2)} ${Y(14.6)}" stroke="#f4f4f1" stroke-width="4"/><path d="M${X(wx)} ${GY}L${X(wx + 1.2)} ${Y(14.6)}M${X(wx)} ${GY}L${X(wx - 1.2)} ${Y(14.6)}" stroke="#8e979d" stroke-width=".8" transform="translate(2.4 0)"/>`;
  // docking display and stand number on the facade
  b += `<rect x="${X(nx + 1.2)}" y="${Y(8.4)}" width="${r(2.4 * s)}" height="${r(1.8 * s)}" fill="#1c1f22" stroke="${C.markYellow}" stroke-width="1.2"/><path d="M${X(nx)} ${Y(8.1)}v${r(1.2 * s)}M${X(nx + .7)} ${Y(7.5)}h${r(1.4 * s)}" stroke="${C.markYellow}" stroke-width="2"/><rect x="${X(nx + 2.2)}" y="${Y(10.9)}" width="${r(4.4 * s)}" height="${r(1.9 * s)}" fill="#1c1f22" stroke="${C.markYellow}" stroke-width="1.4"/><text x="${X(nx)}" y="${Y(9.45)}" font-size="${r(1.3 * s)}" font-weight="700" text-anchor="middle" fill="${C.markYellow}" font-family="${MONO}">A01</text>`;
  // boarding bridge coming toward the viewer
  const rx = STAND.rotunda[0], cx = STAND.cab[0];
  b += `<rect x="${X(rx + 1.5)}" y="${Y(8.9)}" width="${3 * s}" height="${r(2.9 * s)}" fill="#e3e6e5" stroke="#59636a" stroke-width="1.2"/><rect x="${X(rx + .45)}" y="${Y(5.2)}" width="${r(.9 * s)}" height="${r(5.2 * s)}" fill="#aab1b5" stroke="#59636a" stroke-width="1"/>`;
  b += `<path d="M${X(rx - 1.4)} ${Y(8.5)}L${X(cx + 1.2)} ${Y(6.05)}L${X(cx + 1.2)} ${Y(3.35)}L${X(rx - 1.4)} ${Y(5.7)}Z" fill="#f3f4f3" stroke="#59636a" stroke-width="1.2"/><path d="M${X(rx - 2)} ${Y(7.6)}L${X(cx + 1.8)} ${Y(5.35)}L${X(cx + 1.8)} ${Y(4.35)}L${X(rx - 2)} ${Y(6.6)}Z" fill="url(#glassG)" stroke="${C.glassDark}" stroke-width=".8"/>`;
  b += `<rect x="${X(rx + 2.4)}" y="${Y(9.1)}" width="${r(4.8 * s)}" height="${r(3.7 * s)}" rx="7" fill="#f6f7f6" stroke="#59636a" stroke-width="1.2"/><path d="M${X(cx + 5)} ${Y(4.6)}V${Y(.9)}M${X(cx + 6.4)} ${Y(4.85)}V${Y(.9)}" stroke="#6f797e" stroke-width="4.5"/><rect x="${X(cx + 7.2)}" y="${Y(1)}" width="${r(3 * s)}" height="${r(.45 * s)}" fill="#444c51"/><circle cx="${X(cx + 6.6)}" cy="${Y(.42)}" r="${r(.42 * s)}" fill="#22282c"/><circle cx="${X(cx + 4.8)}" cy="${Y(.42)}" r="${r(.42 * s)}" fill="#22282c"/>`;
  b += `<rect x="${X(cx + 1.6)}" y="${Y(6.3)}" width="${r(3.6 * s)}" height="${r(3.1 * s)}" rx="5" fill="#f6f7f6" stroke="#59636a" stroke-width="1.2"/><rect x="${X(cx - 1.4)}" y="${Y(6.1)}" width="${r(.8 * s)}" height="${r(2.8 * s)}" rx="4" fill="#22282c"/>`;
  // GPU on the east side of the nose
  b += `<rect x="${X(STAND.gpu[0] + 1.1)}" y="${Y(1.3)}" width="${r(2.2 * s)}" height="${r(1 * s)}" rx="3" fill="${C.markYellow}" stroke="#59636a" stroke-width="1"/><circle cx="${X(STAND.gpu[0] + .7)}" cy="${Y(.3)}" r="${r(.3 * s)}" fill="#22282c"/><circle cx="${X(STAND.gpu[0] - .7)}" cy="${Y(.3)}" r="${r(.3 * s)}" fill="#22282c"/>`;
  // catering truck side-on at door R1 (beyond the wing)
  b += cateringSide(X(STAND.catering.tip[0]), GY, s, 1);
  b += person(X(STAND.catering.tip[0] + .2), Y(3.4), s, 'catering', { h: 1.7 }) + person(X(120), GY, s, 'lead') + person(X(nx + 3.6), GY, s, 'captain');
  // aircraft from behind
  b += acFront(X(nx), GY, s, { rear: true });
  // belt loader side-on at the aft hold (nearer than the wing)
  b += loaderSide(X(STAND.loader.tip[0]), GY, s, 1, { tip: 2.3 }) + person(X(132.6), GY, s, 'ramp', { arm: 1 });
  // last cart from behind
  const tx = X(STAND.cartBox.centre);
  b += `<g id="cart-rear"><rect x="${r(tx - .7 * s)}" y="${Y(.5)}" width="${r(.24 * s)}" height="${r(.5 * s)}" rx="2" fill="#22282c"/><rect x="${r(tx + .46 * s)}" y="${Y(.5)}" width="${r(.24 * s)}" height="${r(.5 * s)}" rx="2" fill="#22282c"/><rect x="${r(tx - .75 * s)}" y="${Y(.62)}" width="${r(1.5 * s)}" height="${r(.12 * s)}" fill="#59636a"/>
<rect x="${r(tx - .66 * s)}" y="${Y(1.1)}" width="${r(.6 * s)}" height="${r(.48 * s)}" rx="2" fill="#b04a3a"/><rect x="${r(tx + .02 * s)}" y="${Y(1.16)}" width="${r(.62 * s)}" height="${r(.54 * s)}" rx="2" fill="#2f5d8a"/><rect x="${r(tx - .5 * s)}" y="${Y(1.56)}" width="${r(.9 * s)}" height="${r(.44 * s)}" rx="2" fill="#c9a23a"/>
<path d="M${r(tx - .72 * s)} ${Y(.62)}V${Y(1.7)}M${r(tx + .72 * s)} ${Y(.62)}V${Y(1.7)}" stroke="#59636a" stroke-width="2"/><path d="M${r(tx - .8 * s)} ${Y(1.66)}Q${tx} ${Y(2.02)} ${r(tx + .8 * s)} ${Y(1.66)}L${r(tx + .8 * s)} ${Y(1.56)}Q${tx} ${Y(1.9)} ${r(tx - .8 * s)} ${Y(1.56)}Z" fill="${C.teal}"/><text x="${tx}" y="${Y(.82)}" font-size="8" text-anchor="middle" fill="${C.ink}" font-family="${MONO}">BC-33</text></g>`;
  b += person(X(124.9), GY, s, 'ramp') + person(X(121.2), GY, s, 'ramp', { h: 1.7 }) + person(X(158.8), GY, s, 'ramp');
  for (const wx of [nx - 17.7, nx + 17.7, nx]) b += `<path d="M${X(wx) - 4.5} ${GY}L${X(wx)} ${GY - 10}L${X(wx) + 4.5} ${GY}Z" fill="${C.hi}"/><path d="M${X(wx) - 2.6} ${GY - 4.4}h5.2" stroke="#fff" stroke-width="1.5"/>`;
  b += mast(X(STAND.masts[0][0]), GY, s, -1) + mast(X(STAND.masts[1][0]), GY, s, 1);
  // ground strip
  let gd = `<rect x="${OX}" y="${GY}" width="${(XE - XW) * s}" height="26" fill="${C.concrete}"/><path d="M${OX} ${GY}H${X(XW)}" stroke="#3b4247" stroke-width="2"/>`;
  for (let wx = 95; wx <= 190; wx += 5) gd += `<path d="M${X(wx)} ${GY}v${wx % 25 ? 12 : 26}" stroke="${wx % 25 ? '#9da09b' : '#6f716c'}" stroke-width="${wx % 25 ? 1 : 2}"/>`;
  const chip = (a, c, col) => `<rect x="${X(c)}" y="${GY + 1}" width="${Math.max(3, (c - a) * s)}" height="5" fill="${col}"/>`;
  gd += chip(118.9, 119.1, C.markRed) + chip(160.9, 161.1, C.markRed) + chip(nx - .1, nx + .1, C.markYellow) + chip(STAND.cartBox.x[0], STAND.cartBox.x[1], C.markWhite) + chip(STAND.lane[0], STAND.lane[0] + .15, C.markWhite) + chip(STAND.lane[1], STAND.lane[1] + .15, C.markWhite);
  for (let wx = 100; wx <= 190; wx += 10) gd += `<path d="M${X(wx)} ${GY + 26}v8" stroke="${C.ink}" stroke-width="1.2"/><text x="${X(wx)}" y="${GY + 48}" font-size="12" text-anchor="middle" fill="${C.ink}" font-family="${MONO}">X ${signed(wx)}</text>`;
  b += gd;
  let hs = `<path d="M${OX} 74V${GY}" stroke="${C.ink}" stroke-width="1.2"/>`;
  for (let h = 0; h <= 30; h += 5) hs += `<path d="M${OX} ${Y(h)}h-8" stroke="${C.ink}" stroke-width="1.2"/><text x="${OX - 12}" y="${Y(h) + 4}" font-size="12" text-anchor="end" fill="${C.ink}" font-family="${MONO}">Y ${signed(h)}</text>`;
  b += hs + `<rect x="${OX}" y="74" width="${(XE - XW) * s}" height="${GY - 74 + 26}" fill="none" stroke="${C.ink}" stroke-width="1.4"/>`;
  const co = (wx, h, lx2, lh, t, o = {}) => callout(X(wx), Y(h), X(lx2), Y(lh), t, { size: 12, ...o });
  b += co(nx, 12.1, 150, 21.5, 'Aster 360 seen from the taxilane, tail first', { anchor: 'end' }) + co(126, 16.9, 128, 23.5, 'Wave roof, white with a gold edge', { anchor: 'middle' }) + co(111, 13.2, 104, 20.4, 'Patterned screen glass above 12 m', { anchor: 'middle' })
    + co(172, 10.2, 176, 23, 'Lounge glass, 3 m bays', { anchor: 'middle' }) + co(rx, 12.8, 166.5, 20, 'Bridge rotunda', { anchor: 'middle' }) + co(131, 5.65, 114, 9.4, 'Catering truck at door R1', { anchor: 'middle' }) + co(133.5, 1.6, 113, 3.4, 'Belt loader', { anchor: 'start' }) + co(126.9, 1.9, 113, 6.2, 'Cart train, end on', { anchor: 'start' });
  b += `<text x="${OX}" y="52" font-size="14" font-weight="600" fill="${C.ink}">View V2 · looking south at the terminal facade from Taxilane T · 14 drawing units per metre</text><text x="${W - 60}" y="52" font-size="12" text-anchor="end" fill="${C.inkSoft}">east ← · → west. Jibal Al Sahab behind the roof.</text>`;
  return frame(W, H, 'Gate A01 · facade view south', 'بوابة A01 · واجهة المبنى', 'Terminal facade, glass lounge, bridge and stand in elevation', 'GC-00-V2', b, defsCommon);
}
