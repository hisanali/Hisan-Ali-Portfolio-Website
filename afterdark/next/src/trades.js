// Which sign belongs to which trade, and where the person behind the counter stands. Numbers only.
export const TRADE = { 3: 'bakery', 4: 'tailor', 5: 'halwa', 6: 'incense', 7: 'pharmacy', 8: 'silver', 9: 'textiles', 10: 'grill', 11: 'juice', 12: 'books', 13: 'spices', 14: 'hotel', 15: 'souvenirs', 16: 'barber', 17: 'mobiles', 18: 'fish', 19: 'carpets' };
/** where the shopkeeper stands, in the shop's own frame: x, z, how likely, facing the street */
export const keeper = s => { const t = TRADE[s.id], W = s.x1 - s.x0, D = s.D; return t === 'carpets' ? [W * .52, 1.15] : t === 'barber' ? [W * .5, 1.5] : t === 'books' ? D > 3 ? [W - 1, D - .5] : null : t === 'tailor' || t === 'textiles' ? [W * .5, D - .56] : [W * .45, D - .62]; };

