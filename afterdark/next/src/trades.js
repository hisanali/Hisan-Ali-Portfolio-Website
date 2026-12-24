// Which sign belongs to which trade, and where the person behind the counter stands. Numbers only.
export const TRADE = { 3: 'bakery', 4: 'tailor', 5: 'halwa', 6: 'incense', 7: 'pharmacy', 8: 'silver', 9: 'textiles', 10: 'grill', 11: 'juice', 12: 'books', 13: 'spices', 14: 'hotel', 15: 'souvenirs', 16: 'barber', 17: 'mobiles', 18: 'fish', 19: 'carpets' };
/** which trade has the shop standing at x, z. It depends on the place alone, so a shop is the same shop whenever you come back; neighbours never sell the same thing */
export const tradeNo = (x, z) => { const n = Math.floor((x + z) / 3.6), k = Math.floor(n / 17), h = Math.abs(Math.imul(k + 77, 2654435761 | 0)) >>> 3; return 3 + (((n - k * 17) * (2 + h % 14) + (h >> 5)) % 17); };
/** the i-th shop of a building */
export const shopsIn = w => Math.max(1, Math.round(w / 5)), tradeAt = (L, i = 0) => { const w = L.w ?? L.x1 - L.x0, u = w * (i + .5) / shopsIn(w), a = L.ry || 0; return tradeNo((L.ox ?? L.x0) + Math.cos(a) * u, (L.oz ?? 18) - Math.sin(a) * u); };
/** what each trade puts out on the pavement; a shop that sells nothing you could stand outside has its chairs, a plant or a sign there */
const OUT = { bakery: ['board', 'tea'], tailor: ['robes'], halwa: ['tea', 'board'], incense: ['sacks', 'jars'], pharmacy: ['plants'], silver: ['tea', 'plants'], textiles: ['robes'], grill: ['board', 'tea'], juice: ['fruit'], books: ['tea', 'board'], spices: ['sacks'], hotel: ['plants', 'bike'], souvenirs: ['jars'], barber: ['tea', 'plants'], mobiles: ['board', 'bike'], fish: ['water', 'board'], carpets: ['jars', 'tea'] };
export const outside = (id, n) => { const l = OUT[TRADE[id]]; return l[n % l.length]; };
/** half the shops are fitted the other way round */
export const flipped = s => (s.seed >> 4) & 1;
/** where the shopkeeper stands, in the shop's own frame: x, z, how likely, facing the street */
const spot = s => { const t = TRADE[s.id], W = s.x1 - s.x0, D = s.D; return t === 'carpets' ? [W * .52, 1.15] : t === 'barber' ? [W * .5, 1.5] : t === 'books' ? D > 3 ? [W - 1, D - .5] : null : t === 'tailor' || t === 'textiles' ? [W * .5, D - .56] : [W * .45, D - .62]; };
export const keeper = s => { const k = spot(s); return k && flipped(s) ? [s.x1 - s.x0 - k[0], k[1]] : k; };
