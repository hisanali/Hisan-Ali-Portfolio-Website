import * as THREE from 'three';
import { Builder } from '../gfx/builder';
import { itemGeometry } from '../gfx/items';
import { signMesh } from '../gfx/labels';
import { CinemaFilm } from '../gfx/cinema-film';
import type { Site } from './site';
import type { ItemKind } from '../config/types';

const styles: Record<string,[string,number,ItemKind[]]> = {
  burger:['The Diner',0xb34536,['burger','soda','burger']],
  coffee:['Roasting Room',0x245849,['coffee','beans','croissant']],
  pizza:['Slice Club',0x973832,['pizza','bottle','pizza']],
  bakery:['Pastry Parlour',0xad6746,['croissant','bread','donut']],
  boba:['Pearl Tea Room',0x875a98,['boba','chocolate','boba']],
  noodles:['Lantern Room',0x893d2b,['noodles','bottle','noodles']],
  icecream:['Sundae Bar',0x3996a1,['icecream','shake','icecream']],
  supermarket:['Market Hall',0x507342,['produce','fruit','milk']],
  carwash:['Detail Studio',0x236d83,['wax','soap','towel']],
  petrol:['Motor Club',0x274457,['oil','gearbox','fuel']],
  fashion:['Runway Suite',0x924560,['handbag','tee','sneakers']],
  electronics:['Demo Lab',0x1c4762,['laptop','phone','robot']],
  cinema:['Private Screening',0x69223a,['popcorn','ticket','soda']],
  gym:['Training Floor',0x376067,['water','smoothie','towel']],
  hotel:['Sky Lounge',0x3d526c,['suitcase','keycard','tray']],
  arcade:['Retro Games Floor',0x423577,['token','robot','soda']],
  factory:['Prototype Lab',0x3c5561,['coil','robot','gearbox']],
  warehouse:['Dispatch Floor',0x72523e,['freight','parcel','parcel']],
  furniture:['Design Studio',0x755343,['chair','sidetable','sofa']],
  mall:['Style Gallery',0x525588,['perfume','handbag','sneakers']],
  airport:['Departure Lounge',0x28567d,['boardingpass','suitcase','souvenir']],
};

/** What the upstairs room of a shop is called, on its back wall and on the front of its storey. */
export function loungeName(id:string){return styles[id]?.[0]??'Lounge';}

/** Keep the middle aisle and both stair landings clear. All display pieces are batched. */
export function lounge(group:THREE.Group,b:Builder,site:Site){
  const id=site.def.id, [name,wall,items]=styles[id]??[site.def.name,site.theme.wallTrim,['coffee']];
  const oak=0xbd8050,gold=0xe8b76d,ink=0x202938,ivory=0xffebc6;
  const food=['burger','pizza','noodles','coffee','boba','icecream','bakery'].includes(id);
  b.box(8,3.14,.18,0x614438,0,0,-3.4);
  b.box(7.94,.15,.38,oak,0,3.06,-3.28);
  b.box(7.9,.055,.31,gold,0,2.99,-3.26);
  for(let i=-8;i<=8;i++)b.box(.065,3.1,.09,food?oak:site.theme.accent,i*.46,0,-3.26);
  const sign=signMesh(name,site.theme.signBg,site.theme.signFg,3.9,.67);
  sign.name='lounge-sign';sign.position.set(0,2.78,-3.09);group.add(sign);
  const product=(item:ItemKind,x:number,y:number,z:number,size:number)=>{
    b.custom(itemGeometry(item),null,x,y,z,{sx:size,sy:size,sz:size});
  };
  if(id==='cinema'){
    b.box(4.65,2.01,.15,ink,0,.36,-3.13);
    const film=new CinemaFilm(4.45);
    film.scale.y=.85;film.position.set(0,1.36,-3.04);group.add(film);
    for(const s of [-1,1])for(let j=0;j<4;j++)b.cyl(.1,.12,2.87,0x98253d,s*(2.48+j*.19),0,-3.12);
  }else if(food){
    for(const side of [-1,1]){
      const x=side*3.03;
      b.box(1.38,2.47,.26,0x312c29,x,.25,-3.12);
      for(let r=0;r<3;r++){
        b.box(1.32,.066,.34,oak,x,.63+r*.67,-2.94);
        for(let j=-1;j<=1;j++)product(r===1?'bottle':items[r%items.length],x+j*.4,.7+r*.67,-2.91,.75);
      }
    }
    b.box(4.4,1,.54,0x1e5148,0,0,-2.91);
    b.box(4.48,.075,.61,gold,0,.09,-2.91);
    b.box(4.53,.05,.63,oak,0,.91,-2.91);
    b.box(4.56,.1,.67,ivory,0,.98,-2.91,{r:.045});
    for(let i=-6;i<=6;i++)b.box(.08,.88,.045,gold,.32*i,.05,-2.63);
    for(let i=-2;i<=2;i++){
      product(items[(i+3)%3],i*.83,1.09,-2.93,1.12);
      if(id==='noodles'||id==='boba'){
        b.cyl(.16,.16,.46,id==='noodles'?0xff5d32:0xffb9c9,i*.89,1.86,-2.91,{seg:10});
        b.cyl(.04,.04,.77,ink,i*.89,2.32,-2.91);
      }
    }
    if(id==='coffee'||id==='bakery')for(const side of [-1,1]){
      b.cyl(.32,.32,.68,id==='coffee'?0xb66032:ivory,side*1.7,1.34,-3,{seg:12});
      b.cyl(.18,.32,.24,gold,side*1.7,2.02,-3);
    }
  }else if(id==='arcade'||id==='electronics'||id==='airport'){
    for(let i=-1;i<=1;i++){
      const x=i*1.45;
      b.box(1.25,id==='arcade'?2.26:1.08,.58,ink,x,0,-2.96,{r:.06});
      b.box(1.23,1.02,.12,0x11213a,x,1.21,-2.68);
      for(let j=0;j<4;j++)b.box(.25+.17*((i+j+4)%4),.072,.03,[0x5be6ef,0xffbb4a,0xd36dd3][i+1],x-.27+j*.06,1.35+j*.20,-2.6);
      if(id==='arcade'){
        b.box(1.23,.14,.34,0x805cca,x,1,-2.55);
        b.sphere(.09,0xf15551,x-.28,1.24,-2.5);
      }else product(items[i+1],x,1.09,-2.64,.78);
    }
  }else if(id==='gym'||id==='petrol'||id==='carwash'){
    for(let i=-2;i<=2;i++){
      const x=i*1.04;
      b.cyl(.12,.12,.67,0x9eaeb4,x,1.2,-2.94,{rz:Math.PI/2});
      for(const s of [-1,1])b.cyl(.29,.29,.15,ink,x+s*.33,1.46,-2.96,{rz:Math.PI/2});
      b.box(.92,.8,.6,wall,x,0,-2.93);
      product(items[(i+3)%3],x,.8,-2.89,1);
    }
  }else{
    for(let i=-1;i<=1;i++){
      const x=i*1.58;
      const rows=id==='warehouse'||id==='supermarket'?3:id==='hotel'||id==='furniture'?1:2;
      for(let j=0;j<rows;j++){
        const y=.55+.62*j;
        b.box(1.47,.12,.66,ivory,x,y,-2.96);
        product(items[(i+j+1)%3],x,y+.13,-2.9,rows===1?1.72:1.05);
      }
      b.box(1.42,.55,.55,id==='factory'?ink:oak,x,0,-2.95);
      for(const s of [-1,1])b.box(.055,2.32,.06,gold,x+s*.72,0,-3.1);
    }
  }
  for(const s of [-1,1]){
    if(id==='fashion'||id==='mall'||id==='hotel'){
      b.cyl(.065,.17,1.75,gold,s*2.87,0,-3.02);
      b.cyl(.22,.35,.44,ivory,s*2.87,1.68,-3.02);
    }
  }
}
