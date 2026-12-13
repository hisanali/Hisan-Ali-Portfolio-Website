import type { WeatherKind } from '../config/types';

// Weather arrives with Commercial Street. It changes every couple of minutes and shifts
// how many customers some businesses get (see BusinessDef.weather).
// The year turns too: the last days of every SEASON.year are winter, when it snows instead of
// raining, the snow settles on the whole city and the ploughs come out.

export const WEATHER: Record<WeatherKind, { name: string; icon: string; weight: number; winter: number; toast: string; kind: string }> = {
  mist: { name: 'Coastal mist', icon: 'cloud', weight: 10, winter: 0, toast: 'Mist is drifting in from the coast', kind: 'blue' },
  drizzle: { name: 'Light drizzle', icon: 'rain', weight: 12, winter: 0, toast: 'A light drizzle has started', kind: 'blue' },
  squall: { name: 'Windy showers', icon: 'rain', weight: 7, winter: 0, toast: 'Gusts are sweeping rain across the street', kind: 'blue' },
  sunny: { name: 'Sunny', icon: 'sun', weight: 40, winter: 24, toast: 'The sun is out', kind: 'gold' },
  cloudy: { name: 'Cloudy', icon: 'cloud', weight: 24, winter: 26, toast: 'Clouds are rolling in', kind: 'blue' },
  rain: { name: 'Rain', icon: 'rain', weight: 12, winter: 0, toast: 'It is raining. Fewer people want ice cream, more want coffee', kind: 'blue' },
  heat: { name: 'Heat wave', icon: 'heat', weight: 16, winter: 0, toast: 'Heat wave! Everyone wants ice cream', kind: 'red' },
  snow: { name: 'Snow', icon: 'snow', weight: 0, winter: 50, toast: 'It is snowing! Hot drinks and warm coats sell, ice cream does not', kind: 'blue' },
};

/** Seconds one spell of weather lasts. */
export const WEATHER_SECONDS: [number, number] = [75, 130];

/** The game's year, in game days, and how many of its last days are winter. */
export const SEASON = { year: 8, winter: 2 };

/** True on a winter day: days 7 and 8 of every 8, counting from day 1. */
export function isWinterDay(day: number): boolean {
  return (day - 1) % SEASON.year >= SEASON.year - SEASON.winter;
}

/** Game days from `day` until the next winter starts (0 on a winter day). */
export function daysToWinter(day: number): number {
  if (isWinterDay(day)) return 0;
  return SEASON.year - SEASON.winter - ((day - 1) % SEASON.year);
}

/** Picks what comes next, from the kinds the season allows. The same weather never follows itself. */
export function nextWeather(prev: WeatherKind, roll = Math.random(), winter = false): WeatherKind {
  const w = (k: WeatherKind) => (winter ? WEATHER[k].winter : WEATHER[k].weight);
  const kinds = (Object.keys(WEATHER) as WeatherKind[]).filter((k) => k !== prev && w(k) > 0);
  const total = kinds.reduce((a, k) => a + w(k), 0);
  let r = roll * total;
  for (const k of kinds) { r -= w(k); if (r <= 0) return k; }
  return kinds[kinds.length - 1];
}

/** True when this kind of weather can happen in the season. */
export function inSeason(kind: WeatherKind, winter: boolean): boolean {
  return (winter ? WEATHER[kind].winter : WEATHER[kind].weight) > 0;
}
