// The time of day and the sky in the city people share. Both are worked out from the time in the world
// outside, so everybody sees the same evening without anything having to be sent.
import { ECON } from '../config/economy';
import type { WeatherKind } from '../config/types';

/** One kind of weather lasts this many seconds. */
const SPELL = 180;
const SKIES: [WeatherKind, number][] = [['sunny', 46], ['cloudy', 20], ['mist', 7], ['drizzle', 9], ['rain', 9], ['heat', 6], ['squall', 3]];

/** `skew`: how far this device's clock is behind the server's, in milliseconds. */
export function cityClock(skew: number) {
  const t = (Date.now() + skew) / 1000, days = t / ECON.day.length, spell = Math.floor(t / SPELL);
  let n = Math.imul(spell ^ (spell >>> 15), 0x2c1b3c6d); n = Math.imul(n ^ (n >>> 12), 0x297a2d39); n = ((n ^ (n >>> 15)) >>> 0) % 100;
  let weather: WeatherKind = 'sunny';
  for (const [kind, share] of SKIES) { if (n < share) { weather = kind; break; } n -= share; }
  return { day: 1 + Math.floor(days) % 3000, clock: days % 1, weather };
}
