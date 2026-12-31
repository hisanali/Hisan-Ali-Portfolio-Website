// The names and pictures of the looks a player can choose, without the 3D models behind them, so the
// start screen can show them straight away.

export const OUTFITS = {
  courier: { name: 'Courier', color: '#34887b', paper: '#d6ece4' },
  varsity: { name: 'Varsity', color: '#235254', paper: '#e2eee6' },
  bistro: { name: 'Bistro', color: '#9c6928', paper: '#f4e7b9' },
  midnight: { name: 'Midnight', color: '#635590', paper: '#e9e2f4' },
};
export type Outfit = keyof typeof OUTFITS;
export interface Profile {
  name: string;
  gender: 'male' | 'female';
  outfit: Outfit;
  character?:number;
}

/** One per look, in the order the room sends them. */
export const LOOK_NAMES = ['Courier', 'Courier', 'Explorer', 'Explorer', 'Baker', 'Baker', 'City coat', 'City coat', 'Server', 'Chef', 'Manager', 'Ranger', 'Kit', 'Neighbour'];
// Saved games and rooms know people by these numbers, so every look stays; only a few are offered.
export const DEFAULT_CHARACTER = 12; // Kit
export const OFFERED = [DEFAULT_CHARACTER, 1, 2, 5, 7, 13];
/** The people to choose from, always six. Somebody who already plays as another keeps them, in the place of the one most like them. */
export const choices = (now: number) => {
  if (OFFERED.includes(now) || !LOOK_NAMES[now]) return OFFERED;
  const twin = OFFERED.findIndex(i => LOOK_NAMES[i] === LOOK_NAMES[now]);
  return OFFERED.map((i, at) => at === (twin < 0 ? OFFERED.length - 1 : twin) ? now : i);
};
/** Taken from the game's own people by tools/people/portraits.mjs. */
export const portraitUrl = (slot: number) => import.meta.env.BASE_URL + 'faces/' + slot + '.webp';
