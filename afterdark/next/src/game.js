// Everything the preview remembers: money, energy, the clock, belongings. No screen and no browser needed, so it can be tested on its own.
import { clamp } from './math.js';
export const START = () => ({ v: 1, money: 45, energy: 78, day: 1, hour: 16.9, sky: 'clear', bag: {}, look: 0, legs: 0, paint: 0, fuel: 46, done: {}, own: { home: 1, suv: 1 }, jobs: 0, earned: 0, spent: 0, km: 0, at: null });
export const TANK = 85, LITRE = .239;
/** prices in rials, energy in points */
export const GOODS = { karak: { n: 'Karak tea', p: .3, e: 8, k: 'cup' }, qahwa: { n: 'Omani coffee and dates', p: .8, e: 12, k: 'cup' }, juice: { n: 'Lemon and mint', p: 1.2, e: 10, k: 'juice', c: 0xc6d27a }, omelette: { n: 'Chips Oman omelette wrap', p: .7, e: 24, k: 'wrap' }, shuwa: { n: 'Shuwa rice plate', p: 3.4, e: 46, k: 'box', c: 0xc8a25a }, water: { n: 'Water', p: .1, e: 5, k: 'bottle', c: 0xe9f2f6 }, laban: { n: 'Laban', p: .25, e: 9, k: 'bottle', c: 0xfdfcf6 }, dates: { n: 'Box of dates', p: 2.5, e: 30, k: 'box', c: 0x7a4a26 }, chips: { n: 'Chips Oman', p: .1, e: 7, k: 'bag' }, bukhoor: { n: 'Frankincense', p: 4, gift: 1 }, ring: { n: 'Silver ring with red agate', p: 9, gift: 1 }, bangle: { n: 'Engraved silver bangle', p: 18, gift: 1 }, pot: { n: 'Small brass coffee pot', p: 14, gift: 1 }, halwa: { n: 'Omani halwa', p: 3, e: 26, gift: 1, k: 'box', c: 0x8a2f24 },
  paratha: { n: 'Paratha roll', p: .2, e: 16, k: 'wrap' }, orange: { n: 'Fresh orange juice', p: .5, e: 11, k: 'juice', c: 0xf09a24 }, mango: { n: 'Mango juice', p: .6, e: 13, k: 'juice', c: 0xf2b430 }, melonjuice: { n: 'Watermelon juice', p: .5, e: 10, k: 'juice', c: 0xe0463c }, cane: { n: 'Sugarcane juice', p: .4, e: 12, k: 'juice', c: 0xb9b65c },
  beef: { n: 'Beef mishkak skewer', p: .3, e: 13, k: 'skewer', c: 0x6a3320 }, chicken: { n: 'Chicken mishkak skewer', p: .25, e: 12, k: 'skewer', c: 0xb87432 }, corn: { n: 'Charcoal corn', p: .3, e: 11, k: 'corn' }, slice: { n: 'Slice of cold melon', p: .2, e: 7, k: 'slice' }, orangefruit: { n: 'Orange', p: .1, e: 5, k: 'fruit', c: 0xe88a24, f: 0xf0a23c }, apple: { n: 'Apple', p: .15, e: 6, k: 'fruit', c: 0xb02a26 }, cone: { n: 'Paper cone of dates', p: .5, e: 14, k: 'cone' } };
/** what is drunk; the rest is eaten */
export const DRINK = { cup: 1, juice: 1, bottle: 1 };
export const MENU = { cafe: ['karak', 'qahwa', 'juice', 'omelette', 'shuwa'], mart: ['water', 'laban', 'chips', 'dates', 'halwa', 'bukhoor'] };
export const rial = v => v.toFixed(3).replace(/0$/, '') + ' OMR';
export const TOPS = [['White linen', null], ['Navy', '#27324c'], ['Olive', '#5d6344'], ['Terracotta', '#a5553a'], ['Sea blue', '#3f6d8c'], ['Charcoal', '#33353b']], LEGS = [['Denim', null], ['Stone', '#a79a83'], ['Black', '#22242a'], ['Olive', '#50543c']];
/** the weather for a day and hour: the same answer every time, in three-hour spells; the first day stays fair */
export function forecast(day, hour) { const b = Math.floor(hour / 3), n = day * 8 + b; if (n < 16) return n === 15 ? 'haze' : 'clear'; const r = Math.abs(Math.sin(n * 127.1 + 3.7) * 43758.5453) % 1; return r < .56 ? 'clear' : r < .76 ? 'haze' : r < .87 ? 'dust' : 'rain'; }

export class Game {
  constructor(store) { this.store = store; this.s = START(); this.on = {}; this.dirty = 0; try { const o = JSON.parse(store?.get('save') || 'null'); if (o && o.v === 1) for (const k in this.s) if (typeof o[k] === typeof this.s[k] || this.s[k] === null) this.s[k] = o[k]; } catch { /* a damaged save starts fresh */ } const n = (k, a, b, d) => { this.s[k] = Number.isFinite(this.s[k]) ? clamp(this.s[k], a, b) : d; }; n('money', 0, 1e7, 45); n('energy', 0, 100, 78); n('fuel', 0, TANK, 46); n('hour', 0, 24, 16.9); n('day', 1, 1e6, 1); }
  save() { this.dirty = 0; this.store?.set('save', JSON.stringify(this.s)); }
  touch() { this.dirty ||= 2; }
  pay(v) { if (this.s.money + 1e-9 < v) return false; this.s.money = Math.round((this.s.money - v) * 1000) / 1000; this.s.spent += v; this.touch(); return true; }
  earn(v) { this.s.money = Math.round((this.s.money + v) * 1000) / 1000; this.s.earned += v; this.touch(); }
  /** a stall may ask its own price */
  buy(id, p = GOODS[id]?.p) { const g = GOODS[id]; if (!g || !(p >= 0) || !this.pay(p)) return false; this.s.bag[id] = (this.s.bag[id] || 0) + 1; return true; }
  use(id) { const g = GOODS[id]; if (!g || !g.e || !(this.s.bag[id] > 0)) return false; if (!--this.s.bag[id]) delete this.s.bag[id]; this.s.energy = clamp(this.s.energy + g.e, 0, 100); this.touch(); return true; }
  /** first thing in the bag that can be eaten or drunk */
  snack() { return Object.keys(this.s.bag).find(k => GOODS[k]?.e && !GOODS[k].gift); }
  /** pump up to `l` litres, as far as the tank and the wallet go; returns litres */
  fill(l) { const n = Math.min(l, TANK - this.s.fuel, this.s.money / LITRE); if (n <= 1e-4) return 0; this.s.fuel += n; this.s.money = Math.max(0, this.s.money - n * LITRE); this.s.spent += n * LITRE; this.touch(); return n; }
  burn(m, thr, dt) { this.s.km += m / 1000; this.s.fuel = Math.max(0, this.s.fuel - m * 14.5 / 1e5 * 6 - thr * dt * .004); } // a tank lasts about 90 km of these short roads
  /** dt in real seconds, `h` game hours that went by */
  pass(dt, h, run) { this.s.energy = clamp(this.s.energy - h * 2.6 - run * dt * .10, 0, 100); if (this.dirty && (this.dirty -= dt) <= 0) this.save(); }
  clock(hour) { if (hour < this.s.hour - 12) this.s.day++; this.s.hour = hour; }
  sleep(to = 7) { this.s.day += this.s.hour >= to ? 1 : 0; this.s.hour = to; this.s.energy = 100; this.save(); }
}
