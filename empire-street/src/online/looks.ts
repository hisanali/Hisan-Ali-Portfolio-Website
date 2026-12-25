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
export const LOOK_NAMES = [...Object.values(OUTFITS).flatMap(o => [o.name + ' · M', o.name + ' · F']), 'Server', 'Chef', 'Manager', 'Cleaner', 'Kit', 'Neighbour'];
// Presentation order is independent of the saved and network character IDs.
export const DEFAULT_CHARACTER=12; // Kit
export const cityCharacters=[DEFAULT_CHARACTER,13,8,9,10,11];
export const portraitUrl=(slot:number)=>import.meta.env.BASE_URL+'portraits/'+slot+'.webp';
