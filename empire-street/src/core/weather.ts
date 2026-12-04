import type { WeatherKind } from '../config/types';

// Weather arrives with Commercial Street. It changes every couple of minutes and shifts
// how many customers some businesses get (see BusinessDef.weather).

export const WEATHER: Record<WeatherKind, { name: string; icon: string; weight: number; toast: string; kind: string }> = {
  sunny: { name: 'Sunny', icon: 'sun', weight: 40, toast: 'The sun is out', kind: 'gold' },
  cloudy: { name: 'Cloudy', icon: 'cloud', weight: 24, toast: 'Clouds are rolling in', kind: 'blue' },
  rain: { name: 'Rain', icon: 'rain', weight: 20, toast: 'It is raining. Fewer people want ice cream, more want coffee', kind: 'blue' },
  heat: { name: 'Heat wave', icon: 'heat', weight: 16, toast: 'Heat wave! Everyone wants ice cream', kind: 'red' },
};

/** Seconds one spell of weather lasts. */
export const WEATHER_SECONDS: [number, number] = [75, 130];

/** Picks what comes next. The same weather never follows itself. */
export function nextWeather(prev: WeatherKind, roll = Math.random()): WeatherKind {
  const kinds = (Object.keys(WEATHER) as WeatherKind[]).filter((k) => k !== prev);
  const total = kinds.reduce((a, k) => a + WEATHER[k].weight, 0);
  let r = roll * total;
  for (const k of kinds) { r -= WEATHER[k].weight; if (r <= 0) return k; }
  return kinds[kinds.length - 1];
}
