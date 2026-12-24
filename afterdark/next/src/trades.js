// Which sign belongs to which trade, and where the person behind the counter stands. Numbers only.
import { rng } from './build-rng.js';
export const TRADE = { 0: 'lobby', 3: 'bakery', 4: 'tailor', 5: 'halwa', 6: 'incense', 7: 'pharmacy', 8: 'silver', 9: 'textiles', 10: 'grill', 11: 'juice', 12: 'books', 13: 'spices', 14: 'hotel', 15: 'souvenirs', 16: 'barber', 17: 'mobiles', 18: 'fish', 19: 'carpets' };
/** which trade has the shop standing at x, z. It depends on the place alone, so a shop is the same shop whenever you come back; neighbours never sell the same thing */
export const tradeNo = (x, z) => { const n = Math.floor((x + z) / 3.6), k = Math.floor(n / 17), h = Math.abs(Math.imul(k + 77, 2654435761 | 0)) >>> 3; return 3 + (((n - k * 17) * (2 + h % 14) + (h >> 5)) % 17); };
/** the i-th shop of a building */
export const shopsIn = w => Math.max(1, Math.round(w / 5)), tradeAt = (L, i = 0) => { const w = L.w ?? L.x1 - L.x0, u = w * (i + .5) / shopsIn(w), a = L.ry || 0; return tradeNo((L.ox ?? L.x0) + Math.cos(a) * u, (L.oz ?? 18) - Math.sin(a) * u); };
/** what each trade puts out on the pavement; a shop that sells nothing you could stand outside has its chairs, a plant or a sign there */
const OUT = { bakery: ['board', 'tea'], tailor: ['robes'], halwa: ['tea', 'board'], incense: ['sacks', 'jars'], pharmacy: ['plants'], silver: ['tea', 'plants'], textiles: ['robes'], grill: ['board', 'tea'], juice: ['fruit'], books: ['tea', 'board'], spices: ['sacks'], hotel: ['plants', 'bike'], souvenirs: ['jars'], barber: ['tea', 'plants'], mobiles: ['board', 'bike'], fish: ['water', 'board'], carpets: ['jars', 'tea'] };
export const outside = (id, n) => { const l = OUT[TRADE[id]]; return l[n % l.length]; };
/** half the shops are fitted the other way round */
export const flipped = s => (s.seed >> 4) & 1;
/** the entrance hall of a tower, from its seed: where the door is, how it is fitted, where the desk stands (x, z, turned by) in the hall's own frame before any mirroring */
export const lobbyOf = (L, w) => { const r = rng((L.seed || 1) + 33), D = r.r(5.3, 7), W = 7.76, nx = Math.round((L.ox || 0) / 20), nz = Math.round((L.oz || 0) / 20), look = ((nx + nz * 3) % 5 + 5 + (r() < .25 ? 1 : 0)) % 5, back = r() < .5, across = !back && r() < .5, desk = across ? [.62, D * r.r(.5, .62), -Math.PI / 2] : [back ? r.r(1.7, 2.3) : W * r.r(.34, .5), D - r.r(.75, 1.0), 0]; return { x0: w / 2 - 3.9, x1: w / 2 + 3.9, D, look, back, desk, door: w / 2 + r.r(-1.6, 1.6), way: r() * 3 | 0, lifts: Math.max(1, Math.min(3, (L.floors || 8) / 9 + r() | 0)), tone: r() * 5 | 0, gates: L.sign === 31 || L.sign === 38 || r() < .2, seat: r() * 4 | 0, lamp: r() * 4 | 0, seed: Math.abs((L.seed || 1) * 7 + 3) | 0 }; };
/** where the shopkeeper stands, in the shop's own frame: x, z, how likely, facing the street */
const spot = s => { if (s.L) return s.L.desk; const t = TRADE[s.id], W = s.x1 - s.x0, D = s.D; return t === 'carpets' ? [W * .52, 1.15] : t === 'barber' ? [W * .5, 1.5] : t === 'books' ? D > 3 ? [W - 1, D - .5] : null : t === 'tailor' || t === 'textiles' ? [W * .5, D - .56] : [W * .45, D - .62]; };
export const keeper = s => { const k = spot(s); return k && flipped(s) ? [s.x1 - s.x0 - k[0], k[1], -(k[2] || 0)] : k; };
