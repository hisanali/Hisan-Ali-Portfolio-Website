// Overture Places 2026-12-16.0. Positions select nearby frontage bays.
// Shop widths, finishes and bilingual layouts are interpretations, not photographs.
import {ac} from '../fittings.js';
import {kit,wall,cut} from './row2.js';
import {fill} from './lettering.js';
import {show} from './near.js';

const register={
  karak:['RASHAD KARAK TEA','مقهى شاي كرك رشاد',0x733521,0xf6b944,'cafe'],
  jawhara:['JAWHARA AL SHAREEJA','جوهرة الشريجة للتجارة',0x184760,0x90cdd1],
  jeep:['JEEP WORLD','عالم الجيب',0x242827,0xe2b552,'cars'],
  royalWorld:['ROYAL WORLD TRADING','رويال وورلد للتجارة',0x233d66,0xcfb476],
  wardat:['WARDAT AL ANDALUS','وردة الأندلس للتجارة',0x245649,0xede0bd],
};
const boxes={},bg={},art={};
for(const [i,[key,[en,ar,c]]] of Object.entries(register).entries()){
  boxes[key]=[0,i*197,2038,190];
  bg[key]='#'+c.toString(16);
  art[key]=(g,w,h)=>{
    fill(g,en,'sA',w*.254,h*.51,w*.45,h*.48,'#fff9e9');
    fill(g,ar,'sG',w*.75,h*.48,w*.43,h*.59,'#fff9e9');
    g.fillStyle='#e5c486';g.fillRect(w*.5,h*.21,w*.002,h*.58);
  };
}
const sheet=kit(boxes,bg,art,{},'deliverySigns',.5);
export function deliveryMaterials(W){
  sheet.materials(W);
  W.lamplit.push([W.m.deliverySigns,.52],[W.m.deliverySignsup,.68]);
}

const layouts={
  2615:[[46,8,'karak'],[18,12,'jawhara']],
  2056:[[7.4,12,'jeep']],
  2264:[[11,14,'royalWorld']],
  2087:[[8.5,13,'wardat']]
};
export const deliveryWalls={};
for(const [id,shops] of Object.entries(layouts)){
  deliveryWalls[id]=(b,L,q,far)=>{
    const w=q.len;
    if(q.e.n[1]<.95||w<20){wall(b,L,w,[],0xc7c5be,far);return;}
    const bays=shops.map(([x,size,key])=>[x-size/2,x+size/2,key]);
    wall(b,L,w,bays.map(([a,c])=>cut(a,c,0,3.38)),0xd6d3c9,far);
    for(const [a,c,key] of bays){
      const [,,colour,accent,stock]=register[key],mid=(a+c)/2;
      for(const [l,r] of [[a,mid-.08],[mid+.08,c]])show(b,l,r,3.38,far,{in:stock,n:4});
      for(const x of [a,mid,c])b.box('metal',x-.10,x+.10,0,3.42,-.18,.05,colour,'s');
      sheet.sign(b,key,a-.22,c+.22,3.54,5.05,.46,colour,far);
      b.box('metal',a-.25,c+.25,3.37,3.55,-1.18,0,colour,'s');
      b.box('board',a-.25,c+.25,3.4,3.5,-1.21,-1.18,accent,'s');
      if(far)continue;
      for(let x=a+.6;x<c;x+=2.1)b.box('neon',x-.26,x+.26,3.32,3.38,-.91,-.78,0xffe6bb,'s');
      ac(b,a+.8,5.54);
      for(const x of [a+.3,c-.3])b.box('metal',x-.04,x+.04,3.56,5.33,-.14,-.04,colour,'s');
      if(key==='karak'){
        b.box('metal',a+.18,mid-.22,.94,1.04,-.6,0,0xad804d,'s');
        for(const x of [a+.45,mid-.46])b.box('metal',x-.05,x+.05,.12,.94,-.47,-.36,0x4e3525,'s');
      }
      b.box('stone',a-.22,c+.22,0,.09,-.8,0,0xbab3a6,'s');
    }
    if(far)return;
    for(let x=.25;x<w;x+=.34)b.box('metal',x,x+.035,5.14,L.h,-.04,0,0xb1b2ac,'s');
    for(let x=1;x<w-3;x+=6){
      if(bays.some(([a,c])=>x+3>a-.4&&x<c+.4))continue;
      const finish=[0x787f81,0xada69b,0xa09c8c,0x667784][(x+L.id)%4];
      b.face('metal',x,x+3,0,3.48,-.06,finish);
      for(const u of [x,x+3])b.box('metal',u-.06,u+.06,0,3.48,-.15,0,0x686861,'s');
      b.box('metal',x+1.3,x+1.7,.76,.82,-.18,-.1,0x393939,'s');
      for(let y=.15;y<3.48;y+=.18)b.box('metal',x,x+3,y,y+.022,-.095,-.065,0x646762,'s');
      b.box('metal',x-.1,x+3.1,3.48,3.72,-.31,0,0x686861,'s');
    }
  };
}
