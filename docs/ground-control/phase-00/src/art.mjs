// Reusable drawings: the Aster 360, ground vehicles and people.
// Top views are drawn in metres at a local origin and placed with a transform.
// Side and front views take an origin and a scale and return finished coordinates,
// so their lettering stays a sensible size in any editor.
import { r, C, FONT, esc } from './lib.mjs';

// ---------------------------------------------------------------- aircraft, top view
// Nose at (0,0) pointing up the page, tail at y = 38.6, starboard wing on +x.
const FUS = 'M0 0C1.2 .6 1.95 2.6 1.95 5L1.95 29C1.95 33 .9 37 .25 38.6L-.25 38.6C-.9 37-1.95 33-1.95 29L-1.95 5C-1.95 2.6-1.2 .6 0 0Z';
const wing = s => `M${s * 1.9} 14.2L${s * 17} 22.3L${s * 17.7} 22.7L${s * 17.7} 24L${s * 6.5} 22.4L${s * 1.9} 22.8Z`;
const stab = s => `M${s * .8} 33L${s * 6.2} 36.7L${s * 6.2} 37.9L${s * .5} 37.5Z`;
const eng = s => `M${s * 5.75 - 1.1} 12.9a1.1 1 0 0 1 2.2 0v3.1a1.1 .6 0 0 1-2.2 0Z`;
export const AC_OUTLINE = `${FUS}${wing(1)}${wing(-1)}${stab(1)}${stab(-1)}${eng(1)}${eng(-1)}`;

// Small version for the master map (placed with <use>).
export const acSymbol = (id, tail = C.teal) => `<g id="${id}"><path d="${wing(1)}${wing(-1)}${stab(1)}${stab(-1)}" fill="#e9ebe9" stroke="#8d969b" stroke-width=".25"/><path d="${eng(1)}${eng(-1)}" fill="#c9ced1" stroke="#7e878c" stroke-width=".2"/><path d="${FUS}" fill="#fbfbf9" stroke="#8d969b" stroke-width=".25"/><path d="M-.9 2.1Q0 1.2 .9 2.1L.7 2.7Q0 2.2-.7 2.7Z" fill="#26424d"/><path d="M-.28 31.5L.28 31.5L.2 38.3L-.2 38.3Z" fill="${tail}"/><path d="M-1.9 29C-1.9 33-.9 37-.25 38.6L.25 38.6C.9 37 1.9 33 1.9 29Z" fill="${tail}" opacity=".35"/></g>`;

// Detailed version for the Gate A01 plan and the design sheet.
export function acTopDetail() {
  const flap = s => `<path d="M${s * 3} 22.2L${s * 6.5} 21.9L${s * 16.6} 23.5M${s * 6.5} 21.9L${s * 6.5} 22.4M${s * 11.5} 22.7L${s * 11.5} 23.2M${s * 3.2} 15.4L${s * 16.4} 22.4" stroke="#9aa3a8" stroke-width=".07" fill="none"/>`;
  const exits = [17.1, 18.0].map(y => `<path d="M-1.95 ${y}h.5M1.95 ${y}h-.5" stroke="${C.markRed}" stroke-width=".12"/>`).join('');
  const doors = [5.5, 32.6].map(y => `<path d="M-1.95 ${y - .45}v.9M1.95 ${y - .45}v.9" stroke="${C.ink}" stroke-width=".22"/>`).join('');
  const holds = [9.5, 28.5].map(y => `<path d="M-1.95 ${y - .9}v1.8" stroke="${C.gold}" stroke-width=".28"/>`).join('');
  return `<g class="aster-top">
<path d="${wing(1)}${wing(-1)}" fill="#eceeec" stroke="#7d868b" stroke-width=".12"/>${flap(1)}${flap(-1)}
<path d="M17.7 22.7L17.7 24M-17.7 22.7L-17.7 24" stroke="${C.gold}" stroke-width=".35"/>
<path d="${stab(1)}${stab(-1)}" fill="#eceeec" stroke="#7d868b" stroke-width=".12"/>
<path d="${eng(1)}${eng(-1)}" fill="#f4f5f3" stroke="#7d868b" stroke-width=".1"/><path d="M4.65 13h2.2M-6.85 13h2.2" stroke="${C.teal}" stroke-width=".3"/>
<path d="${FUS}" fill="#fcfcfa" stroke="#6f797e" stroke-width=".12"/>
<path d="M-1.9 29C-1.9 33-.9 37-.25 38.6L.25 38.6C.9 37 1.9 33 1.9 29C1 30.4-1 30.4-1.9 29Z" fill="${C.teal}"/>
<path d="M-.22 30.6L.22 30.6L.16 38.4L-.16 38.4Z" fill="${C.gold}"/>
<path d="M-1.05 2.3Q0 1.1 1.05 2.3L.85 3Q0 2.3-.85 3Z" fill="#26424d"/>
<path d="M0 3.4V30" stroke="#d9dcda" stroke-width=".08"/>${doors}${exits}${holds}
<circle cx="-17.5" cy="23.3" r=".16" fill="#1fa34a"/><circle cx="17.5" cy="23.3" r=".16" fill="${C.markRed}"/>
</g>`;
}
// The far side of the page is port when the nose points up: holds and service doors are starboard (-x after the 180 degree turn on Stand A01).

// ---------------------------------------------------------------- aircraft, side view
// dir = 1 draws the nose at the left, -1 at the right. (ox, oy) is the nose on the ground line. s = units per metre.
// side: 'port' shows passenger doors only, 'starboard' adds the two hold doors.
export function acSide(ox, oy, s, dir = 1, { side = 'port', titles = true } = {}) {
  const X = x => r(ox + dir * x * s), Y = h => r(oy - h * s), P = (x, h) => `${X(x)} ${Y(h)}`;
  const fus = `M${P(0, 3.2)}C${P(.2, 4.2)} ${P(1.8, 5.1)} ${P(4.2, 5.55)}L${P(27.5, 5.6)}C${P(32, 5.6)} ${P(36, 5.3)} ${P(38.6, 4.75)}L${P(38.6, 4.25)}C${P(35, 3.6)} ${P(30, 2.2)} ${P(25, 1.75)}L${P(5, 1.65)}C${P(2.5, 1.7)} ${P(.3, 2.3)} ${P(0, 3.2)}Z`;
  const belly = `M${P(1.2, 2.55)}C${P(2.8, 1.8)} ${P(4, 1.68)} ${P(5, 1.65)}L${P(25, 1.75)}C${P(30, 2.2)} ${P(35, 3.6)} ${P(38.6, 4.25)}L${P(38.6, 4.4)}C${P(34, 4)} ${P(29, 2.95)} ${P(25, 2.75)}L${P(5, 2.7)}C${P(3, 2.7)} ${P(2, 2.65)} ${P(1.2, 2.55)}Z`;
  const fin = `M${P(29.3, 5.6)}L${P(35.3, 11.9)}Q${P(35.6, 12.1)} ${P(36.2, 12.1)}L${P(37.5, 12.1)}Q${P(37.9, 12.1)} ${P(37.8, 11.6)}L${P(36.4, 5.2)}Z`;
  const finBand = `M${P(33.6, 10.1)}L${P(35.3, 11.9)}Q${P(35.6, 12.1)} ${P(36.2, 12.1)}L${P(37.5, 12.1)}Q${P(37.9, 12.1)} ${P(37.8, 11.6)}L${P(37.45, 10.1)}Z`;
  const hstab = `M${P(33.3, 5.15)}L${P(38, 5.6)}L${P(38.4, 5.3)}L${P(34.4, 4.75)}Z`;
  const wingS = `M${P(14.2, 2.15)}L${P(17, 2.05)}L${P(22.8, 2.5)}L${P(24.1, 3.55)}L${P(24.7, 5.9)}L${P(24, 5.9)}L${P(23.2, 3.75)}L${P(22, 3.0)}L${P(14.2, 2.62)}Z`;
  const fairing = `M${P(12.6, 1.72)}Q${P(18.5, 1.25)} ${P(24.6, 1.74)}L${P(24, 2.2)}L${P(13, 2.2)}Z`;
  const nac = `M${P(11.7, 1.75)}C${P(11.7, 2.9)} ${P(12.6, 2.85)} ${P(13.4, 2.85)}L${P(15.4, 2.7)}L${P(16.5, 2.25)}L${P(16.5, 1.3)}L${P(15.4, .82)}L${P(13.4, .68)}C${P(12.6, .68)} ${P(11.7, .62)} ${P(11.7, 1.75)}Z`;
  const win = []; for (let x = 6.9; x < 31.6; x += .56) { if (Math.abs(x - 17.1) < .35 || Math.abs(x - 18.0) < .35) continue; win.push(`<rect x="${r(Math.min(X(x), X(x + .22)))}" y="${Y(4.52)}" width="${r(.22 * s)}" height="${r(.32 * s)}" rx="${r(.08 * s)}"/>`); }
  const door = (x, sill, w, h, col = '#6f797e') => `<rect x="${r(Math.min(X(x - w / 2), X(x + w / 2)))}" y="${Y(sill + h)}" width="${r(w * s)}" height="${r(h * s)}" rx="${r(.12 * s)}" fill="none" stroke="${col}" stroke-width="${r(.05 * s)}"/>`;
  const wheel = (x, rad) => `<circle cx="${X(x)}" cy="${Y(rad)}" r="${r(rad * s)}" fill="#22282c"/><circle cx="${X(x)}" cy="${Y(rad)}" r="${r(rad * .42 * s)}" fill="#aab1b5"/>`;
  const star = (x, h, R) => { let d = ''; for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8, q = i % 2 ? R * .46 : R; d += (i ? 'L' : 'M') + r(X(x) + Math.cos(a) * q * s) + ' ' + r(Y(h) + Math.sin(a) * q * s); } return d + 'Z'; };
  const anchor = dir === 1 ? 'start' : 'end', tx = dir === 1 ? 7.4 : 16.2;
  return `<g class="aster-side">
<path d="${fin}" fill="${C.teal}"/><path d="${finBand}" fill="${C.gold}"/><path d="${star(35.5, 8.6, .95)}" fill="${C.goldSoft}"/>
<path d="${hstab}" fill="#e3e6e4" stroke="#7d868b" stroke-width="${r(.04 * s)}"/>
<path d="${fus}" fill="#fcfcfa" stroke="#6f797e" stroke-width="${r(.05 * s)}"/>
<path d="${belly}" fill="#dfe3e2"/>
<path d="M${P(2.2, 3.55)}L${P(26.5, 3.62)}C${P(31, 3.9)} ${P(34.6, 4.6)} ${P(38.6, 4.72)}" fill="none" stroke="${C.gold}" stroke-width="${r(.16 * s)}"/>
<path d="M${P(1.55, 4.22)}L${P(2.2, 4.95)}L${P(3.7, 5.2)}L${P(3.85, 4.5)}Z" fill="#26424d"/><path d="M${P(2.75, 4.38)}L${P(2.95, 5.08)}" stroke="#fcfcfa" stroke-width="${r(.06 * s)}"/>
<g fill="#3a5560">${win.join('')}</g>
${door(5.5, 3.4, .85, 1.85)}${door(32.6, 3.55, .8, 1.8)}${door(17.1, 4.15, .5, .95)}${door(18.0, 4.15, .5, .95)}
${side === 'starboard' ? door(9.5, 2.0, 1.8, 1.2, C.gold) + door(28.5, 2.3, 1.8, 1.1, C.gold) : ''}
<path d="${fairing}" fill="#d5d9d8" stroke="#7d868b" stroke-width="${r(.04 * s)}"/>
<path d="M${P(5, 1.7)}V${Y(.5)}M${P(18.6, 1.6)}V${Y(.6)}" stroke="#59636a" stroke-width="${r(.16 * s)}"/>${wheel(5, .38)}${wheel(18.15, .56)}${wheel(19.2, .56)}
<path d="${wingS}" fill="#e6e9e7" stroke="#7d868b" stroke-width="${r(.05 * s)}"/><path d="M${P(24.2, 4.4)}L${P(24.7, 5.9)}L${P(24, 5.9)}L${P(23.6, 4.5)}Z" fill="${C.gold}"/>
<path d="M${P(13.4, 2.85)}L${P(16.2, 2.45)}L${P(17.2, 2.1)}L${P(14.4, 2.12)}Z" fill="#cfd4d3"/>
<path d="${nac}" fill="#f7f8f6" stroke="#6f797e" stroke-width="${r(.05 * s)}"/><path d="M${P(11.72, 1.75)}C${P(11.7, 2.9)} ${P(12.1, 2.86)} ${P(12.35, 2.86)}L${P(12.35, .66)}C${P(12.1, .64)} ${P(11.7, .62)} ${P(11.72, 1.75)}Z" fill="${C.teal}"/>
<path d="M${P(38.6, 4.75)}L${P(38.6, 4.25)}" stroke="#444c51" stroke-width="${r(.14 * s)}"/>
${titles ? `<text x="${X(tx)}" y="${Y(5.0)}" font-size="${r(.62 * s)}" font-weight="600" fill="${C.tealDark}" text-anchor="start" font-family="${FONT}">Noor Airways</text><text x="${X(dir === 1 ? 13.4 : 10.0)}" y="${Y(5.0)}" font-size="${r(.6 * s)}" font-weight="600" fill="${C.gold}" text-anchor="end" font-family="${FONT}" direction="rtl" unicode-bidi="embed">طيران النور</text><text x="${X(dir === 1 ? 29.6 : 31.9)}" y="${Y(3.85)}" font-size="${r(.42 * s)}" fill="${C.ink}" text-anchor="start" font-family="${FONT}">NR-AST</text>` : ''}
</g>`;
}

// ---------------------------------------------------------------- aircraft, front or rear view
export function acFront(ox, oy, s, { rear = false } = {}) {
  const X = x => r(ox + x * s), Y = h => r(oy - h * s), P = (x, h) => `${X(x)} ${Y(h)}`;
  const half = k => `<path d="M${P(k * 1.7, 2.75)}L${P(k * 16.9, 3.75)}L${P(k * 17.75, 5.9)}L${P(k * 17.45, 5.9)}L${P(k * 16.6, 4.05)}L${P(k * 1.7, 3.2)}Z" fill="#e6e9e7" stroke="#7d868b" stroke-width="${r(.05 * s)}"/><path d="M${P(k * 17.2, 4.9)}L${P(k * 17.75, 5.9)}L${P(k * 17.45, 5.9)}L${P(k * 16.95, 4.95)}Z" fill="${C.gold}"/>
<path d="M${P(k * 1.2, 5.0)}L${P(k * 6.2, 5.75)}L${P(k * 6.2, 5.95)}L${P(k * 1.2, 5.35)}Z" fill="#e3e6e4" stroke="#7d868b" stroke-width="${r(.04 * s)}"/>
<path d="M${P(k * 5.75, 2.9)}V${Y(2.7)}" stroke="#aab1b5" stroke-width="${r(.3 * s)}"/><circle cx="${X(k * 5.75)}" cy="${Y(1.75)}" r="${r(1.07 * s)}" fill="#f7f8f6" stroke="#6f797e" stroke-width="${r(.05 * s)}"/><circle cx="${X(k * 5.75)}" cy="${Y(1.75)}" r="${r(.86 * s)}" fill="${rear ? '#5b666c' : '#2b3439'}"/><circle cx="${X(k * 5.75)}" cy="${Y(1.75)}" r="${r(.24 * s)}" fill="#c9ced1"/>
<path d="M${P(k * 3.8, 2.3)}V${Y(.6)}" stroke="#59636a" stroke-width="${r(.18 * s)}"/><rect x="${r(X(k * 3.8) - .62 * s)}" y="${Y(1.12)}" width="${r(.5 * s)}" height="${r(1.12 * s)}" rx="${r(.12 * s)}" fill="#22282c"/><rect x="${r(X(k * 3.8) + .12 * s)}" y="${Y(1.12)}" width="${r(.5 * s)}" height="${r(1.12 * s)}" rx="${r(.12 * s)}" fill="#22282c"/>`;
  return `<g class="aster-front">
<path d="M${P(-.22, 5.4)}L${P(-.12, 12.1)}L${P(.12, 12.1)}L${P(.22, 5.4)}Z" fill="${C.teal}"/><path d="M${P(-.15, 10.1)}L${P(-.12, 12.1)}L${P(.12, 12.1)}L${P(.15, 10.1)}Z" fill="${C.gold}"/>
${half(1)}${half(-1)}
<circle cx="${X(0)}" cy="${Y(3.62)}" r="${r(1.98 * s)}" fill="#fcfcfa" stroke="#6f797e" stroke-width="${r(.05 * s)}"/>
<path d="M${P(-1.72, 2.65)}A${r(1.98 * s)} ${r(1.98 * s)} 0 0 0 ${P(1.72, 2.65)}Z" fill="#dfe3e2"/>
${rear ? `<circle cx="${X(0)}" cy="${Y(4.5)}" r="${r(.3 * s)}" fill="#444c51"/>` : `<path d="M${P(-1.25, 4.55)}L${P(-1.0, 5.1)}L${P(-.12, 5.22)}L${P(-.12, 4.6)}ZM${P(1.25, 4.55)}L${P(1.0, 5.1)}L${P(.12, 5.22)}L${P(.12, 4.6)}Z" fill="#26424d"/>`}
<path d="M${P(0, 1.7)}V${Y(.5)}" stroke="#59636a" stroke-width="${r(.14 * s)}"/><rect x="${r(X(0) - .42 * s)}" y="${Y(.76)}" width="${r(.34 * s)}" height="${r(.76 * s)}" rx="${r(.1 * s)}" fill="#22282c"/><rect x="${r(X(0) + .08 * s)}" y="${Y(.76)}" width="${r(.34 * s)}" height="${r(.76 * s)}" rx="${r(.1 * s)}" fill="#22282c"/>
</g>`;
}

// ---------------------------------------------------------------- vehicles, top view (metres, centred, nose toward -y)
export const tractorTop = () => `<g class="tractor-top"><rect x="-.75" y="-1.6" width="1.5" height="3.2" rx=".22" fill="#f6f6f2" stroke="#59636a" stroke-width=".06"/><rect x="-.75" y="-1.6" width="1.5" height=".42" rx=".2" fill="${C.markYellow}"/><rect x="-.66" y="-.55" width="1.32" height="1.75" rx=".12" fill="${C.teal}"/><rect x="-.5" y="-.2" width=".46" height=".5" rx=".08" fill="#22282c"/><rect x=".06" y="-.2" width=".46" height=".5" rx=".08" fill="#22282c"/><circle cx="0" cy="-.38" r=".11" fill="${C.hi}"/><rect x="-.1" y="1.6" width=".2" height=".3" fill="#444c51"/></g>`;
export const cartTop = (seed = 0) => { const cols = ['#b04a3a', '#2f5d8a', '#3b3f45', '#c9a23a', '#4d7a55', '#6b4a7a', '#1d2a33', '#8b8f95']; let bags = ''; for (let i = 0; i < 8; i++) { const c = cols[(i * 3 + seed * 5) % cols.length]; bags += `<rect x="${r(-.62 + (i % 2) * .64)}" y="${r(-1.32 + Math.floor(i / 2) * .66)}" width=".58" height=".6" rx=".08" fill="${c}"/>`; } return `<g class="cart-top"><rect x="-.07" y="-2.4" width=".14" height=".95" fill="#59636a"/><rect x="-.75" y="-1.5" width="1.5" height="3" rx=".1" fill="#e8e9e5" stroke="#59636a" stroke-width=".06"/>${bags}<rect x="-.75" y="-1.5" width="1.5" height="3" rx=".1" fill="${C.teal}" opacity=".18"/><path d="M-.75 -1.5h1.5M-.75 1.5h1.5" stroke="${C.teal}" stroke-width=".14"/></g>`; };
// Belt loader: boom tip at (0,0) pointing toward -y, body trails to +y.
export const loaderTop = () => `<g class="loader-top"><rect x="-1" y="1.2" width="2" height="5.6" rx=".2" fill="#f6f6f2" stroke="#59636a" stroke-width=".06"/><rect x="-.45" y="0" width=".9" height="7.6" rx=".1" fill="#3b4247"/><path d="${Array.from({ length: 18 }, (_, i) => `M-.45 ${r(.3 + i * .41)}h.9`).join('')}" stroke="#6c757b" stroke-width=".05"/><rect x=".5" y="3.2" width=".5" height="1.1" rx=".08" fill="${C.teal}"/><rect x="-1" y="6.4" width="2" height=".4" fill="${C.markYellow}"/><circle cx=".75" cy="2.9" r=".1" fill="${C.hi}"/></g>`;
// Catering truck: platform edge at (0,0) pointing toward -y.
export const cateringTop = () => `<g class="catering-top"><rect x="-1.25" y=".5" width="2.5" height="5.7" rx=".1" fill="#fbfbf8" stroke="#59636a" stroke-width=".06"/><rect x="-1.1" y="0" width="2.2" height="1.2" fill="#c9ced1" stroke="#59636a" stroke-width=".05"/><path d="M-1.1 0v1.2M1.1 0v1.2" stroke="${C.markYellow}" stroke-width=".1"/><rect x="-1.15" y="6.3" width="2.3" height="1.9" rx=".25" fill="#f6f6f2" stroke="#59636a" stroke-width=".06"/><rect x="-1" y="7.3" width="2" height=".5" rx=".1" fill="#26424d"/><path d="M-1.25 2.2h2.5" stroke="${C.gold}" stroke-width=".3"/><path d="M-1.25 2.75h2.5" stroke="${C.teal}" stroke-width=".3"/><path d="M-1.9 1.4h.65M1.25 1.4h.65M-1.9 5.6h.65M1.25 5.6h.65" stroke="#59636a" stroke-width=".16"/></g>`;
export const personTop = (col = C.hi, hat = '#f4f2ea') => `<g class="person-top"><ellipse rx=".27" ry=".16" fill="${col}" stroke="#1c2a30" stroke-width=".03"/><circle r=".11" fill="${hat}" stroke="#1c2a30" stroke-width=".03"/></g>`;

// ---------------------------------------------------------------- vehicles, side view
const mk = (ox, oy, s, dir) => ({ X: x => r(ox + dir * x * s), Y: h => r(oy - h * s), W: v => r(v * s), box(x, h0, w, h, attrs) { return `<rect x="${r(Math.min(ox + dir * x * s, ox + dir * (x + w) * s))}" y="${r(oy - (h0 + h) * s)}" width="${r(w * s)}" height="${r(h * s)}" ${attrs}/>`; } });
const tyre = (m, x, rad) => `<circle cx="${m.X(x)}" cy="${m.Y(rad)}" r="${m.W(rad)}" fill="#22282c"/><circle cx="${m.X(x)}" cy="${m.Y(rad)}" r="${m.W(rad * .45)}" fill="#b6bcbf"/>`;

// Tractor: front at x = 0, hitch at x = 3.2.
export function tractorSide(ox, oy, s, dir = 1, { driver = true, num = 'T-07' } = {}) {
  const m = mk(ox, oy, s, dir), { X, Y, W } = m;
  return `<g class="tractor-side">
${m.box(.05, .32, 3.1, .62, `rx="${W(.1)}" fill="#f6f6f2" stroke="#59636a" stroke-width="${W(.03)}"`)}
<path d="M${X(.05)} ${Y(.94)}L${X(.2)} ${Y(1.12)}L${X(1.15)} ${Y(1.16)}L${X(1.25)} ${Y(.94)}Z" fill="#f6f6f2" stroke="#59636a" stroke-width="${W(.03)}"/>
${m.box(.05, .32, .16, .5, `fill="${C.markYellow}"`)}${m.box(.3, .5, 2.7, .16, `fill="${C.teal}"`)}
${m.box(1.9, .94, .75, .1, `fill="#22282c"`)}${m.box(2.5, .94, .12, .62, `fill="#22282c"`)}
<path d="M${X(1.2)} ${Y(1.16)}L${X(1.05)} ${Y(1.9)}M${X(2.95)} ${Y(.94)}V${Y(1.9)}" stroke="#59636a" stroke-width="${W(.06)}" fill="none"/>
${m.box(.95, 1.88, 2.1, .09, `rx="${W(.04)}" fill="#f6f6f2" stroke="#59636a" stroke-width="${W(.03)}"`)}
<path d="M${X(1.35)} ${Y(1.1)}L${X(1.6)} ${Y(1.38)}" stroke="#22282c" stroke-width="${W(.05)}"/><circle cx="${X(1.62)}" cy="${Y(1.4)}" r="${W(.13)}" fill="none" stroke="#22282c" stroke-width="${W(.04)}"/>
${m.box(1.9, 1.97, .16, .13, `rx="${W(.05)}" fill="${C.hi}"`)}
${m.box(3.15, .4, .22, .1, `fill="#444c51"`)}
${tyre(m, .7, .33)}${tyre(m, 2.5, .33)}
${driver ? `<g>${personSeated(X(2.12), Y(1.02), s, dir)}</g>` : ''}
<text x="${X(dir === 1 ? .42 : 1.15)}" y="${Y(.68)}" font-size="${W(.2)}" font-weight="600" fill="${C.ink}" font-family="${FONT}">${num}</text>
</g>`;
}
function personSeated(x, y, s, dir) {
  const k = v => r(v * s), dx = v => r(x + dir * v * s);
  return `<path d="M${dx(0)} ${r(y)}L${dx(-.5)} ${r(y)}L${dx(-.52)} ${r(y + .42 * s)}" stroke="${C.navy}" stroke-width="${k(.16)}" fill="none" stroke-linecap="round"/><rect x="${r(Math.min(dx(-.02), dx(.2)))}" y="${r(y - .58 * s)}" width="${k(.26)}" height="${k(.6)}" rx="${k(.08)}" fill="${C.hi}"/><path d="M${dx(.02)} ${r(y - .28 * s)}h${k(.26 * dir)}" stroke="#e9ecea" stroke-width="${k(.05)}"/><path d="M${dx(.04)} ${r(y - .46 * s)}L${dx(-.42)} ${r(y - .34 * s)}" stroke="${C.hi}" stroke-width="${k(.1)}" stroke-linecap="round"/><circle cx="${dx(.08)}" cy="${r(y - .72 * s)}" r="${k(.12)}" fill="#b98a66"/><path d="M${dx(-.06)} ${r(y - .76 * s)}a${k(.13)} ${k(.13)} 0 0 1 ${k(.28) * 1} 0Z" fill="${C.tealDark}"/>`;
}
// Cart: drawbar eye at x = 0, body from .9 to 3.9.
export function cartSide(ox, oy, s, dir = 1, { seed = 0, num = '' } = {}) {
  const m = mk(ox, oy, s, dir), { X, Y, W } = m; const cols = ['#b04a3a', '#2f5d8a', '#3b3f45', '#c9a23a', '#4d7a55', '#6b4a7a', '#1d2a33', '#8b8f95']; let bags = '';
  for (let i = 0; i < 9; i++) { const c = cols[(i * 3 + seed * 5) % cols.length], col = i % 4, rowN = Math.floor(i / 4), hh = .42 + ((i * 7 + seed) % 3) * .06; bags += m.box(1.0 + col * .7 + rowN * .25, .62 + rowN * .5, .62, hh, `rx="${W(.07)}" fill="${c}"`); }
  return `<g class="cart-side"><path d="M${X(0)} ${Y(.42)}L${X(.9)} ${Y(.5)}" stroke="#59636a" stroke-width="${W(.07)}"/><circle cx="${X(0)}" cy="${Y(.42)}" r="${W(.07)}" fill="none" stroke="#444c51" stroke-width="${W(.04)}"/>
${bags}${m.box(.9, .5, 3.0, .12, `fill="#59636a"`)}
<path d="M${X(.95)} ${Y(.6)}V${Y(1.72)}M${X(3.85)} ${Y(.6)}V${Y(1.72)}M${X(2.4)} ${Y(.6)}V${Y(1.76)}" stroke="#59636a" stroke-width="${W(.06)}"/>
<path d="M${X(.85)} ${Y(1.7)}Q${X(2.4)} ${Y(1.96)} ${X(3.95)} ${Y(1.7)}L${X(3.95)} ${Y(1.6)}Q${X(2.4)} ${Y(1.84)} ${X(.85)} ${Y(1.6)}Z" fill="${C.teal}"/>
<path d="M${X(2.45)} ${Y(1.76)}L${X(3.82)} ${Y(1.66)}L${X(3.82)} ${Y(.66)}L${X(2.45)} ${Y(.66)}Z" fill="${C.teal}" opacity=".28"/>
${tyre(m, 1.45, .25)}${tyre(m, 3.35, .25)}${num ? `<text x="${X(dir === 1 ? 2.6 : 3.7)}" y="${Y(1.3)}" font-size="${W(.2)}" fill="${C.ink}" font-family="${FONT}">${num}</text>` : ''}</g>`;
}
// Belt loader: boom tip at x = 0 (raised to the hold sill), rear at x = 7.6.
export function loaderSide(ox, oy, s, dir = 1, { tip = 2.3 } = {}) {
  const m = mk(ox, oy, s, dir), { X, Y, W } = m;
  return `<g class="loader-side">${m.box(1.4, .3, 5.2, .55, `rx="${W(.1)}" fill="#f6f6f2" stroke="#59636a" stroke-width="${W(.03)}"`)}${m.box(1.6, .45, 4.8, .14, `fill="${C.teal}"`)}${m.box(6.4, .3, .2, .55, `fill="${C.markYellow}"`)}
<path d="M${X(3)} ${Y(.85)}L${X(2.4)} ${Y(tip * .62 + .3)}M${X(5.4)} ${Y(.85)}L${X(5.6)} ${Y(1.05)}" stroke="#59636a" stroke-width="${W(.1)}"/>
<path d="M${X(0)} ${Y(tip)}L${X(7.5)} ${Y(.92)}L${X(7.5)} ${Y(.68)}L${X(0)} ${Y(tip - .26)}Z" fill="#3b4247" stroke="#22282c" stroke-width="${W(.03)}"/>
<path d="M${X(.3)} ${Y(tip + .55)}L${X(6.8)} ${Y(1.62)}M${X(.3)} ${Y(tip + .55)}V${Y(tip - .05)}M${X(3.5)} ${Y(tip * .54 + 1.07)}V${Y(tip * .54 + .5)}M${X(6.8)} ${Y(1.62)}V${Y(1.05)}" stroke="${C.markYellow}" stroke-width="${W(.05)}" fill="none"/>
${m.box(3.9, .85, .9, .75, `rx="${W(.08)}" fill="#e9ebe8" stroke="#59636a" stroke-width="${W(.03)}"`)}${m.box(4.2, 1.6, .14, .12, `rx="${W(.04)}" fill="${C.hi}"`)}
${tyre(m, 2.2, .34)}${tyre(m, 5.6, .34)}</g>`;
}
// Catering truck: platform lip at x = 0, cab at the far end. lift = box floor height.
export function cateringSide(ox, oy, s, dir = 1, { lift = 3.4 } = {}) {
  const m = mk(ox, oy, s, dir), { X, Y, W } = m; const raised = lift > 1.5;
  const sc = raised ? `<path d="M${X(1.2)} ${Y(1.2)}L${X(5.4)} ${Y(lift)}M${X(5.4)} ${Y(1.2)}L${X(1.2)} ${Y(lift)}" stroke="#59636a" stroke-width="${W(.1)}"/><circle cx="${X(3.3)}" cy="${Y((lift + 1.2) / 2)}" r="${W(.1)}" fill="#22282c"/><path d="M${X(.9)} ${Y(1)}V${Y(0)}M${X(5.9)} ${Y(1)}V${Y(0)}" stroke="#444c51" stroke-width="${W(.12)}"/><path d="M${X(.6)} ${Y(.03)}H${X(1.2)}M${X(5.6)} ${Y(.03)}H${X(6.2)}" stroke="#444c51" stroke-width="${W(.08)}"/>` : '';
  return `<g class="catering-side">${m.box(.6, .75, 7.2, .3, `fill="#59636a"`)}${sc}
${m.box(.5, lift, 5.7, 2.25, `rx="${W(.06)}" fill="#fbfbf8" stroke="#59636a" stroke-width="${W(.04)}"`)}${m.box(.5, lift + .55, 5.7, .22, `fill="${C.gold}"`)}${m.box(.5, lift + .3, 5.7, .2, `fill="${C.teal}"`)}
${m.box(-.7, lift - .06, 1.2, .1, `fill="#8e979d"`)}<path d="M${X(-.7)} ${Y(lift)}V${Y(lift + 1.05)}H${X(.5)}M${X(-.1)} ${Y(lift)}V${Y(lift + 1.05)}" stroke="${C.markYellow}" stroke-width="${W(.05)}" fill="none"/>
<path d="M${X(6.3)} ${Y(1.05)}V${Y(2.2)}Q${X(6.35)} ${Y(2.5)} ${X(6.7)} ${Y(2.5)}L${X(7.6)} ${Y(2.5)}Q${X(7.95)} ${Y(2.3)} ${X(8)} ${Y(1.7)}L${X(8)} ${Y(1.05)}Z" fill="#f6f6f2" stroke="#59636a" stroke-width="${W(.04)}"/><path d="M${X(6.95)} ${Y(1.65)}V${Y(2.3)}L${X(7.55)} ${Y(2.3)}Q${X(7.8)} ${Y(2.1)} ${X(7.85)} ${Y(1.65)}Z" fill="#26424d"/>
${tyre(m, 1.9, .45)}${tyre(m, 2.85, .45)}${tyre(m, 7.1, .45)}
<text x="${X(dir === 1 ? 1.5 : 5.2)}" y="${Y(lift + 1.4)}" font-size="${W(.42)}" font-weight="600" fill="${C.tealDark}" font-family="${FONT}">Noor Table</text></g>`;
}

// ---------------------------------------------------------------- people, standing, side-on or front-on
// role decides the uniform. Feet at (ox, oy). s = units per metre. h = height in metres.
export const ROLES = {
  ramp: { top: C.hi, legs: C.navy, band: true, head: 'cap', skin: '#b98a66', hat: C.tealDark },
  lead: { top: C.lime, legs: C.navy, band: true, head: 'cap', skin: '#8a5f43', hat: C.gold },
  marshal: { top: C.hi, legs: C.navy, band: true, head: 'cap', skin: '#c49a78', hat: C.tealDark, wands: true },
  catering: { top: '#f6f6f2', legs: '#3b4247', band: false, head: 'cap', skin: '#a8785a', hat: '#f6f6f2', vest: C.lime },
  captain: { top: '#f8f8f6', legs: C.navy, band: false, head: 'peak', skin: '#b98a66', hat: C.navy, jacket: C.navy, bars: 4 },
  officer: { top: '#f8f8f6', legs: C.navy, band: false, head: 'peak', skin: '#d1a888', hat: C.navy, bars: 3 },
  cabin: { top: C.teal, legs: C.teal, band: false, head: 'pill', skin: '#c49a78', hat: C.tealDark, skirt: true, scarf: C.gold },
  cabinM: { top: C.tealDark, legs: C.navy, band: false, head: 'none', skin: '#8a5f43', hair: '#1c1c1c', tie: C.gold },
  gate: { top: C.tealDark, legs: C.tealDark, band: false, head: 'scarf', skin: '#c49a78', hat: C.goldSoft, skirt: true },
  paxA: { top: '#f7f6f1', legs: '#f7f6f1', band: false, head: 'kuma', skin: '#b98a66', hat: '#e8e2d2', robe: true },
  paxB: { top: '#22282c', legs: '#22282c', band: false, head: 'scarf', skin: '#c49a78', hat: '#3b3f45', robe: true },
  paxC: { top: '#7b8fa6', legs: '#3b4247', band: false, head: 'none', skin: '#d1a888', hair: '#5a3d26' },
  paxD: { top: '#b04a3a', legs: '#2f5d8a', band: false, head: 'none', skin: '#8a5f43', hair: '#1c1c1c' },
  paxE: { top: '#c9a23a', legs: '#6b7075', band: false, head: 'none', skin: '#c49a78', hair: '#2a2420', skirt: true }
};
export function person(ox, oy, s, role = 'ramp', { h = 1.76, bag = false, arm = 0, detail = false } = {}) {
  const u = ROLES[role], k = h / 1.76, W = v => r(v * s * k), X = x => r(ox + x * s * k), Y = y => r(oy - y * s * k);
  const hip = .92, sh = 1.46, head = 1.64;
  let g = '';
  if (u.robe) g += `<path d="M${X(-.2)} ${Y(sh)}Q${X(0)} ${Y(sh + .06)} ${X(.2)} ${Y(sh)}L${X(.27)} ${Y(.06)}L${X(-.27)} ${Y(.06)}Z" fill="${u.top}" stroke="#00000022" stroke-width="${W(.02)}"/><path d="M${X(-.14)} ${Y(.06)}v${W(.06)}M${X(.14)} ${Y(.06)}v${W(.06)}" stroke="#3b2f26" stroke-width="${W(.1)}"/>`;
  else {
    g += u.skirt ? `<path d="M${X(-.17)} ${Y(hip + .04)}L${X(.17)} ${Y(hip + .04)}L${X(.2)} ${Y(.5)}L${X(-.2)} ${Y(.5)}Z" fill="${u.legs}"/><path d="M${X(-.09)} ${Y(.5)}V${Y(.05)}M${X(.09)} ${Y(.5)}V${Y(.05)}" stroke="${u.skin}" stroke-width="${W(.09)}"/>`
      : `<path d="M${X(-.1)} ${Y(hip)}V${Y(.06)}M${X(.1)} ${Y(hip)}V${Y(.06)}" stroke="${u.legs}" stroke-width="${W(.16)}" stroke-linecap="round"/>`;
    g += `<path d="M${X(-.15)} ${Y(.03)}h${W(.12)}M${X(.05)} ${Y(.03)}h${W(.12)}" stroke="#1c1c1c" stroke-width="${W(.08)}" stroke-linecap="round"/>`;
    g += `<rect x="${X(-.2)}" y="${Y(sh)}" width="${W(.4)}" height="${W(sh - hip + .06)}" rx="${W(.09)}" fill="${u.jacket || u.top}"/>`;
    if (u.jacket) g += `<path d="M${X(-.04)} ${Y(sh)}L${X(0)} ${Y(1.12)}L${X(.04)} ${Y(sh)}Z" fill="${u.top}"/>`;
    if (u.tie) g += `<path d="M${X(0)} ${Y(sh - .02)}V${Y(1.1)}" stroke="${u.tie}" stroke-width="${W(.05)}"/>`;
    if (u.vest) g += `<rect x="${X(-.2)}" y="${Y(sh - .02)}" width="${W(.4)}" height="${W(.42)}" rx="${W(.06)}" fill="${u.vest}" opacity=".9"/>`;
    if (u.band) g += `<path d="M${X(-.2)} ${Y(1.2)}h${W(.4)}M${X(-.2)} ${Y(1.06)}h${W(.4)}" stroke="#eef0ee" stroke-width="${W(.045)}"/><path d="M${X(-.1)} ${Y(sh)}V${Y(1.2)}M${X(.1)} ${Y(sh)}V${Y(1.2)}" stroke="#eef0ee" stroke-width="${W(.04)}"/>`;
    if (u.scarf) g += `<path d="M${X(-.09)} ${Y(sh)}L${X(.02)} ${Y(sh - .12)}L${X(.1)} ${Y(sh)}Z" fill="${u.scarf}"/>`;
  }
  const armCol = u.robe ? u.top : (u.jacket || u.top), ax = arm ? .5 : .27, ay = arm ? sh + .32 : .9;
  g += `<path d="M${X(-.22)} ${Y(sh - .05)}L${X(-.27)} ${Y(.92)}" stroke="${armCol}" stroke-width="${W(.1)}" stroke-linecap="round"/><path d="M${X(.22)} ${Y(sh - .05)}L${X(ax)} ${Y(ay)}" stroke="${armCol}" stroke-width="${W(.1)}" stroke-linecap="round"/>`;
  g += `<circle cx="${X(-.27)}" cy="${Y(.88)}" r="${W(.05)}" fill="${u.skin}"/><circle cx="${X(ax)}" cy="${Y(ay + (arm ? .04 : -.04))}" r="${W(.05)}" fill="${u.skin}"/>`;
  if (u.bars) g += `<path d="M${X(-.25)} ${Y(1.0)}h${W(.07)}M${X(.21)} ${Y(1.0)}h${W(.07)}" stroke="${C.gold}" stroke-width="${W(.05)}"/>`;
  if (u.wands) g += `<path d="M${X(ax)} ${Y(ay + .04)}L${X(ax + .08)} ${Y(ay + .5)}M${X(-.27)} ${Y(.88)}L${X(-.4)} ${Y(.5)}" stroke="#ff5a1f" stroke-width="${W(.06)}" stroke-linecap="round"/>`;
  g += `<rect x="${X(-.035)}" y="${Y(head - .1)}" width="${W(.07)}" height="${W(.1)}" fill="${u.skin}"/><circle cx="${X(0)}" cy="${Y(head)}" r="${W(.115)}" fill="${u.skin}"/>`;
  if (u.head === 'cap') g += `<path d="M${X(-.125)} ${Y(head + .02)}a${W(.125)} ${W(.125)} 0 0 1 ${W(.25)} 0Z" fill="${u.hat}"/><path d="M${X(.1)} ${Y(head + .025)}h${W(.11)}" stroke="${u.hat}" stroke-width="${W(.035)}" stroke-linecap="round"/><path d="M${X(-.14)} ${Y(head - .02)}v${W(.09)}M${X(.14)} ${Y(head - .02)}v${W(.09)}" stroke="#22282c" stroke-width="${W(.06)}" stroke-linecap="round"/>`;
  else if (u.head === 'peak') g += `<path d="M${X(-.14)} ${Y(head + .05)}Q${X(0)} ${Y(head + .2)} ${X(.14)} ${Y(head + .05)}Z" fill="${u.hat}"/><path d="M${X(-.15)} ${Y(head + .045)}h${W(.3)}" stroke="${C.gold}" stroke-width="${W(.03)}"/>`;
  else if (u.head === 'pill') g += `<rect x="${X(-.11)}" y="${Y(head + .16)}" width="${W(.2)}" height="${W(.09)}" rx="${W(.03)}" fill="${u.hat}"/><path d="M${X(-.12)} ${Y(head + .04)}Q${X(-.15)} ${Y(head - .12)} ${X(-.08)} ${Y(head - .14)}" stroke="#2a2420" stroke-width="${W(.05)}" fill="none"/>`;
  else if (u.head === 'scarf') g += `<path d="M${X(-.14)} ${Y(head - .16)}Q${X(-.17)} ${Y(head + .15)} ${X(0)} ${Y(head + .15)}Q${X(.17)} ${Y(head + .15)} ${X(.14)} ${Y(head - .16)}Q${X(0)} ${Y(head - .22)} ${X(-.14)} ${Y(head - .16)}Z" fill="${u.hat}"/><ellipse cx="${X(0)}" cy="${Y(head - .01)}" rx="${W(.085)}" ry="${W(.1)}" fill="${u.skin}"/>`;
  else if (u.head === 'kuma') g += `<rect x="${X(-.1)}" y="${Y(head + .15)}" width="${W(.2)}" height="${W(.1)}" rx="${W(.03)}" fill="${u.hat}" stroke="${C.gold}" stroke-width="${W(.015)}"/>`;
  else g += `<path d="M${X(-.12)} ${Y(head + .02)}a${W(.12)} ${W(.13)} 0 0 1 ${W(.24)} 0Z" fill="${u.hair || '#2a2420'}"/>`;
  if (bag) g += `<rect x="${X(.34)}" y="${Y(.62)}" width="${W(.3)}" height="${W(.52)}" rx="${W(.05)}" fill="${bag === true ? '#3b4f63' : bag}"/><path d="M${X(.4)} ${Y(.62)}V${Y(.98)}H${X(.34)}" stroke="#444c51" stroke-width="${W(.025)}" fill="none"/><circle cx="${X(.4)}" cy="${Y(.05)}" r="${W(.045)}" fill="#1c1c1c"/><circle cx="${X(.58)}" cy="${Y(.05)}" r="${W(.045)}" fill="#1c1c1c"/>`;
  return `<g class="person ${role}">${g}</g>`;
}
