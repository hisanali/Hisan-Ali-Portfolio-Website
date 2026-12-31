// How this device likes the game: sound, picture and camera. Kept apart from every save, so the same
// choices hold in the city, on Maple Street, in a room and in the public city.
import type { SaveData } from './state';

export type Prefs = Partial<SaveData['settings']> & { /** Fill the screen and turn sideways on a phone. */ wide?: boolean };
const KEY = 'empire-street-prefs';
const CHOICES: Record<string, readonly unknown[]> = {
  music: [true, false], sfx: [true, false], haptics: [true, false], wide: [true, false],
  quality: ['auto', 'low', 'high'], view: ['chase', 'right', 'left', 'straight'], bikeSpeed: [60, 80, 100], vehicleSpeed: [60, 80, 100], drive: ['wheel', 'arrows', 'stick'],
};
let held: Prefs | undefined;

export function prefs(): Prefs {
  if (held) return held;
  held = {};
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) ?? '{}') ?? {};
    for (const [key, all] of Object.entries(CHOICES)) if (all.includes(raw[key])) (held as Record<string, unknown>)[key] = raw[key];
    if (Number.isFinite(raw.zoom) && raw.zoom > 0.3 && raw.zoom < 4) held.zoom = raw.zoom;
  } catch { /* the usual settings, then */ }
  return held;
}
export function setPrefs(change: Prefs) {
  const now = prefs();
  if (Object.entries(change).every(([k, v]) => (now as Record<string, unknown>)[k] === v)) return;
  Object.assign(now, change);
  try { localStorage.setItem(KEY, JSON.stringify(now)); } catch { /* they hold for this visit */ }
}
/** The sound switches, which mean the same in every part of the game. */
export function soundPrefs(): Prefs { const { music, sfx, haptics } = prefs(); return tidy({ music, sfx, haptics }); }
/** Everything a save calls settings. */
export function gamePrefs(): Prefs { const { wide, ...rest } = prefs(); return tidy(rest); }
const tidy = (p: Prefs): Prefs => Object.fromEntries(Object.entries(p).filter(([, v]) => v !== undefined));
