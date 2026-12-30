// The drive from one built place to another. Each place is a page of its own, so only the one you are in is ever downloaded; the clock, money, fuel, bag and clothes come along in the same save.
import { sheet, fade } from './ui.js';
import { rial } from './game.js';
/** km and minutes by the expressway, rounded */
const KM = 55, HOURS = .8, USE = 7;
export const SPOT = { muttrah: { name: 'Muttrah', note: 'Corniche, harbour, souq and old quarter', page: 'index.html' }, mabela: { name: "Al Ma'bela", note: 'Bella Bathwares, workshops, shops and homes', page: 'mabela.html' } };
const el = (t, x) => { const e = document.createElement(t); if (x) e.textContent = x; return e; };
/** the credit the map data asks for, with its links */
function credit() { const p = el('p'); p.className = 'note'; const a = (t, h) => { const e = el('a', t); e.href = h; e.target = '_blank'; e.rel = 'noopener'; e.style.color = 'inherit'; return e; }; p.append("Al Ma'bela's streets and building outlines: ", a('© OpenStreetMap contributors', 'https://www.openstreetmap.org/copyright'), ' and ', a('Overture Maps Foundation', 'https://overturemaps.org'), '.'); return p; }
/** pays for the road: time, and petrol, with a stop to fill up when the tank would not last */
export function travel(game, world) {
  const s = game.s; let paid = 0; if (s.fuel < USE + 3) { const was = s.money; game.fill(60); paid = was - s.money; } s.fuel = Math.max(4, s.fuel - USE); s.km += KM; const h = world.hour + HOURS; if (h >= 24) s.day++; s.hour = h % 24; game.save(); return paid;
}
export function places({ here, game, world, go = url => location.assign(url) }) {
  let off = 0; sheet.show({ title: 'Places', body: credit(), rows: Object.entries(SPOT).map(([id, p]) => ({ label: p.name, note: p.note, side: id === here ? 'You are here' : `${KM} km`, off: id === here, on: () => { if (off) return true; off = 1; const paid = travel(game, world); sheet.close(); fade(`Driving to ${p.name}${paid > .01 ? `, with ${rial(paid)} of petrol on the way` : ''}`, () => go(p.page + location.search), 9000); return true; } })) });
}
