import {castLook} from '../gfx/market-cast';
import { PLAYER_LOOK, staffLook, type Look } from '../gfx/characters';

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

export function avatarLook(profile: Profile): Look {
  const female = profile.gender === 'female';
  const index={courier:0,varsity:1,bistro:2,midnight:3}[profile.outfit]+(female?4:0);
  const base: Look = { ...PLAYER_LOOK, costume:profile.outfit, hairStyle: female ? 1 : 5, hat: 'none', bag: 0, ...castLook(index) };
  switch (profile.outfit) {
    case 'courier':
      return {
        ...base,
        attire: 'knit', shirt: 0x2f9989,
        pants: 0x263c48,
        bag: 0xe5a944,
        hat: 'cap',
        hatColor: 0x286c62,
        hairStyle: female ? 2 : 0,
      };
    case 'varsity':
      return { ...base, woodland:true,hairStyle:4,attire: 'hoodie', shirt: 0x235254, pants: 0x405774, sleeves: true, shoes: 0xffeaca };
    case 'bistro':
      return { ...base, shirt: 0xfff1d8, pants: 0x554439, apron: 0xc58d3b, hairStyle: female ? 3 : 4 };
    case 'midnight':
      return {
        ...base,
        shirt: 0x584872,
        pants: 0x333245,
        hat: 'tie',
        hatColor: 0xf2ca6a,
        skirt: female ? 0x443c5c : 0,
        sleeves: true,
      };
  }
}

// Keep the order stable: the room sends an index, never arbitrary meshes or colours.
export const cast=Object.entries(OUTFITS).flatMap(([id,item])=>
  (['male','female'] as const).map(gender=>({
    label:item.name+' · '+(gender==='male'?'M':'F'),
    look:avatarLook({name:'',gender,outfit:id as Outfit})
  })));
cast.push(
  {label:'Server',look:staffLook({shirt:0xbc4934,pants:0x393850,hat:'cap'},5,'server')},
  {label:'Chef',look:staffLook({shirt:0xf4ead7,pants:0x32354a,hat:'chef'},2)},
  {label:'Manager',look:staffLook({shirt:0x3b5072,pants:0x32354a,hat:'tie',hatColor:0xd39132},3)},
  {label:'Cleaner',look:staffLook({shirt:0x27989d,pants:0x393850,hat:'cap'},7,'cleaner')},
  {label:'Kit',look:{...PLAYER_LOOK,kit:true}},
  {label:'Neighbour',look:{...staffLook({shirt:0x946da9,pants:0x343c53,hat:'none'},3),apron:0,attire:'hoodie',sleeves:true}}
);
// Presentation order is independent of the saved and network character IDs.
export const DEFAULT_CHARACTER=12; // Kit
export const cityCharacters=[DEFAULT_CHARACTER,13,8,9,10,11];
export const portraitUrl=(slot:number)=>import.meta.env.BASE_URL+'portraits/'+slot+'.webp';
