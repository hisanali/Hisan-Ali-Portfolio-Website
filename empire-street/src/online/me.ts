// Who the player is to everybody else: a name and a look, chosen once and used in every way to play.
import { cityCharacters, DEFAULT_CHARACTER, LOOK_NAMES, OUTFITS, portraitUrl, type Outfit, type Profile } from './looks';

const PROFILE = 'es-online-profile', LOOK = 'empire-street-character';
const outfits = Object.keys(OUTFITS) as Outfit[];
/** Every look there is to choose from, the city's own first. */
export const LOOKS = [...cityCharacters, 0, 1, 2, 3, 4, 5, 6, 7];

export function me(): { name: string; look: number } {
  let name = '', look: number | undefined;
  try {
    const p = JSON.parse(localStorage.getItem(PROFILE) ?? '{}') ?? {};
    if (typeof p.name === 'string') name = p.name.slice(0, 18);
    const own = localStorage.getItem(LOOK);
    if (own !== null && LOOK_NAMES[Number(own)]) look = Number(own);
    else look = lookOf(p);
  } catch { /* a first visit, or private browsing */ }
  return { name, look: look ?? DEFAULT_CHARACTER };
}
/** Which portrait a person known to the room service has. */
export const lookOf = (p: Partial<Profile>) => p.character !== undefined && LOOK_NAMES[p.character] ? p.character : p.outfit && outfits.includes(p.outfit) ? outfits.indexOf(p.outfit) * 2 + (p.gender === 'female' ? 1 : 0) : undefined;
/** The same person as the room service knows them. */
export function profileOf(name: string, look: number): Profile {
  const plain = look < 8;
  return { name, gender: plain && look % 2 ? 'female' : 'male', outfit: plain ? outfits[look >> 1] : 'courier', ...(plain ? {} : { character: look }) } as Profile;
}
export function setMe(name: string, look: number) {
  try {
    localStorage.setItem(PROFILE, JSON.stringify(profileOf(name, look)));
    localStorage.setItem(LOOK, String(look));
  } catch { /* it holds for this visit */ }
}
/** Portraits to pick from, as a set of radio buttons called `look`. */
export const lookPicker = (now: number) => `<fieldset class="looks"><legend>Your look</legend><div>${LOOKS.map(i => `<label><input type="radio" name="look" value="${i}" ${i === now ? 'checked' : ''}><img src="${portraitUrl(i)}" alt="${LOOK_NAMES[i]}"></label>`).join('')}</div></fieldset>`;
