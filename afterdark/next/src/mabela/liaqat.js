// Liaqat Residence 15, July 2024. The July image shows the old shop boards.
// The building pin sits on the east end, not at the centre of the door.
import {kit,wall,cut} from './row2.js';
import {fill} from './lettering.js';
import {show,side} from './near.js';

const panels={
  residence:[0,0,2048,172],
  arabella:[0,190,700,300],
  hossam:[0,510,2048,335],
  stone:[720,190,800,300]
};
const text={
  residence(g,w,h){
    fill(g,'LIAQAT RESIDENCE 15','sA',w*.245,h*.5,w*.47,h*.56,'#fffdf0');
    fill(g,'لياقت ريزيدنس ١٥','sG',w*.749,h*.5,w*.44,h*.68,'#fffdf0');
  },
  arabella(g,w,h){
    fill(g,'Arabella','sA',w*.5,h*.32,w*.78,h*.36,'#efc56b');
    fill(g,'أرابيلا','sG',w*.5,h*.73,w*.87,h*.36,'#f1cf83');
  },
  hossam(g,w,h){
    fill(g,'الحسام الدولية للسيراميك والرخام','sG',w*.5,h*.31,w*.96,h*.43,'#ecac46');
    fill(g,'AL HOSSAM INTERNATIONAL FOR CERAMIC & MARBLE .SPC','sA',w*.5,h*.75,w*.96,h*.25,'#fffdf6');
  },
  stone(g,w,h){
    fill(g,'أحجار','sG',w*.5,h*.32,w*.85,h*.45,'#912b28');
    fill(g,'NATURAL STONE','sA',w*.5,h*.77,w*.92,h*.26,'#386033');
  }
};
const signs=kit(panels,{arabella:'#252128',hossam:'#252128',stone:'#efe9ce'},text,{},'liaqat',.5);
export const liaqatMaterials=signs.materials;
const levels=Array.from({length:8},(_,i)=>6.2+i*3.18);
const other=side(0xdad8cc,{up:levels});
export function residence(b,L,q,far){
  if(q.e.n[0]<.96)return other(b,L,q,far);
  const n=q.len, openings=[];
  for(const y of levels)for(const t of [.089,.256,.43,.552,.73,.913]){
    const x=t*n;
    openings.push({x0:x-1.02,x1:x+1.02,y0:y,y1:y+1.63,d:.15,nx:3,f:0xf8f3df});
  }
  const bays=[[.36,4.35],[4.74,9.45],[9.82,14.6],[15,19.64],[20,24.89]];
  wall(b,L,n,[...openings,...bays.map(([a,c])=>cut(a,c,0,3.38))],0xdeddd5,far);
  for(const [a,c] of bays)show(b,a,c,3.38,far,{n:3,at:1,in:'slabs'});
  for(const t of [.347,.643])b.face('wall',n*t,n*t+.08,5.33,30,-.04,0xf4f0e3);
  for(const y of levels)b.face('wall',n*.347,n*.643,y-.65,y-.56,-.04,0xf4f0e3);
  signs.sign(b,'arabella',15.45,20.48,3.38,5.32,.39,0x27242a,far);
  signs.sign(b,'hossam',5.17,15.45,3.38,5.32,.39,0x27242a,far);
  signs.sign(b,'stone',.08,5.17,3.38,5.32,.39,0xf6f3df,far);
  signs.sign(b,'residence',.12,n-.12,30,31.48,.14,0xb9b8af,far);
  if(far)return;
  b.box('stone',0,n,.01,.11,-2.1,0,0xbdb8ae);
  for(const x of [4.47,9.58,14.8,19.81])b.box('stone',x-.19,x+.19,.1,3.37,-.25,.02,0xc6a27c);
  for(const x of [2.6,6.6,16,21.4])b.box('metal',x,x+.44,5.38,5.5,-.48,-.08,0x363438);
  for(const x of [8.1,9.42,10.74,12.05]){
    b.box('metal',x,x+1.14,.03,.18,-1.65,-.64,0x383738);
    for(let i=0;i<4;i++)b.box('stone',x,x+1.12,.18,1.55+i*.13,-1.6+i*.22,-1.53+i*.22,[0xbebbb0,0xe9e8e1,0x787671,0xd2b999][i]);
  }
}
