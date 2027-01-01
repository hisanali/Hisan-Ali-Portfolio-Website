// The two rows between Captain and Jazirat Albalat. Bay order is the
// order seen from the road, so each interval is measured from q.len.
import { kit, cut, wall, spots } from './row2.js';
import { show, side } from './near.js';
import { fill } from './lettering.js';

const ivory=0xf4efe3, charcoal=0x222328, gold='#ffbd46', white='#fffcef';
const boards={
  fakhamah:[charcoal,'الفخامة لمواد البناء والتجارة','ALFAKHAMAH BUILDING MATERIALS & TRADING',gold,white],
  kitchen:[charcoal,'المطابخ والأبواب والنوافذ','KITCHENS, DOORS & WINDOWS','#db4436',white],
  majan:[0x204e94,'تجارة الأبواب والدرابزين','TRAD. OF DOORS & RAILING',white,white],
  coffee:[0x16151a,'مقهى','COFFEE SHOP','#f06052',gold],
  barber:[0x18181c,'حلاق العرب','',white,white],
  grocery:[0xf2f1ed,'محلات البقالة','GROCERIES','#13814c','#af4853'],
  work:[0x201e1d,'أعمال تنفيذ التصميم الداخلي','INTERIOR DESIGN',gold,white],
  stone:[0x454443,'الحجر والرخام','DOORS & WINDOWS','#e9ded1',gold],
  service:[0xf0f1ed,'مكتب تخليص المعاملات','TRANSACTION CLEARANCE','#1c2944','#212634'],
  panels:[0x242326,'الأبواب والألواح الزجاجية','DOORS & GLASS PANELS',white,gold]
};
const boxes={},grounds={},letters={};
let i=0;
for(const [key,[base,ar,en,arInk,enInk]] of Object.entries(boards)){
  boxes[key]=[(i%2)*1024,Math.floor(i/2)*142,1016,136];i++;
  grounds[key]='#'+base.toString(16).padStart(6,'0');
  letters[key]=g=>{
    if(key==='majan'||key==='grocery'){
      fill(g,en,'sA',246,key==='majan'?86:69,456,key==='majan'?62:88,enInk);
      fill(g,ar,'sG',764,69,464,79,arInk);
      if(key==='majan')fill(g,'NAMA MAJAN LLC','sA',282,27,235,31,white);
    }else{
      fill(g,ar,'sG',508,en?37:68,950,en?56:89,arInk);
      if(en)fill(g,en,'sA',508,101,955,46,enInk);
    }
  };
}
boxes.produce=[0,718,764,300];boxes.menu=[778,718,270,300];boxes.screen=[1060,718,280,300];
const details={
  produce(g,w,h){
    g.fillStyle='#287342';g.fillRect(0,0,w,h);
    for(let j=0;j<4;j++)for(let n=0;n<15;n++){
      g.fillStyle=['#efbd42','#b5c356','#ef6e28','#cb3227','#99af3a'][(j*4+Math.floor(n/3))%5];
      g.beginPath();g.arc(18+n*52+(j%2)*17,135+j*48,27,0,Math.PI*2);g.fill();
    }
    fill(g,'GROCERY','sA',205,56,330,58,white);fill(g,'البقالة','sG',575,52,300,70,white);
  },
  menu(g,w,h){
    g.fillStyle='#251d1a';g.fillRect(0,0,w,h);
    for(let j=0;j<3;j++){
      g.save();g.translate(132,50+100*j);g.rotate(-.18);
      for(const [y,c] of [[-21,'#eab66c'],[-6,'#789443'],[8,'#9c4128'],[23,'#d89e50']]){
        g.fillStyle=c;g.beginPath();g.ellipse(0,y,106,14,0,0,Math.PI*2);g.fill();
      }
      g.restore();
    }
  },
  screen(g,w,h){
    g.fillStyle='#dfd0bc';g.fillRect(0,0,w,h);g.fillStyle='#8e806f';
    for(let j=0;j<34;j++)for(let n=0;n<30;n++)g.fillRect(n*9.4+(j%2)*4,9*j,4,4);
  }
};
const {materials,sign,print}=kit(boxes,grounds,letters,details,'apron');
export function apronMaterials(W){
  materials(W);
  W.lamplit.push([W.m.apron,.6],[W.m.apronup,.83]);
}
const shops={
  78:[['fakhamah',.61,'slabs'],['kitchen',1,'furn']],
  109:[['majan',1,'glass']],
  72:[['coffee',.17,'cafe'],['barber',.33,'signs'],['grocery',.81,'signs'],['work',1,'furn']],
  97:[['stone',.51,'slabs'],['service',.67,'signs'],['panels',1,'glass']]
};
const tone={78:0xe3d8bf,109:0xebc7a6,72:ivory,97:0xead2b7};
function tower(b,L,q,far){
  const id=L.id,n=q.len,front=id===78||id===109?q.e.n[1]>.95&&q.e.a[1]>-55:q.e.n[1]<-.95;
  const ys=Array.from({length:L.floors-1},(_,i)=>5.24+i*3.32);
  if(!front)return side(tone[id],{up:ys,door:0})(b,L,q,far);
  const windows=[],bays=[];
  let last=n;
  for(const [key,f,trade] of shops[id]){
    const a=n*(1-f),e=last;last=a;
    const k=Math.max(1,Math.round((e-a)/5.8));
    for(let j=0;j<k;j++){
      const x=a+(e-a)*j/k+.21,t=a+(e-a)*(j+1)/k-.21;
      windows.push(cut(x,t,0,3.08));bays.push({x,t,trade,key,j,k});
    }
  }
  const count=id===72?5:id===109?6:5;
  for(const [floor,y] of ys.entries())for(let j=0;j<count;j++){
    if(id===72&&j===3)continue;
    const m=n*(j+.5)/count,half=id===78&&floor===0?n/count*.44:id===72?1.02:.76;
    windows.push({x0:m-half,x1:m+half,y0:y,y1:y+(id===72?1.95:1.48),nx:2,ny:1,f:ivory,d:.17});
  }
  wall(b,L,n,windows,tone[id],far);
  for(const {x,t,trade,key,j,k} of bays){
    show(b,x,t,3.08,far,{n:4,at:1,two:true,in:trade});
    if(far)continue;
    if(key==='grocery'){
      print(b,'apron','produce',t-.06,x+.06,.1,1.48,-.085);
      b.box('metal',x,x+.16,.05,3,-.09,0,0x559c35,'s');
    }
    if(key==='coffee')print(b,'apron','menu',t-.02,t-.87,.13,2.95,-.085);
    if(key==='stone'||key==='majan'){
      b.box('board',x-.21,x,0,3.1,-.19,0,0x474748,'s');
      b.box('board',t,t+.21,0,3.1,-.19,0,0x474748,'s');
    }
    if(j===0||j===k-1)spots(b,[(x+t)/2],3.06,-.29);
  }
  last=n;
  for(const [key,f] of shops[id]){
    const x=n*(1-f);
    sign(b,key,x+.01,last-.01,3.08,key==='stone'?5:4.66,.47,boards[key][0],far,{off:.023});
    last=x;
  }
  if(far)return;
  if(id===72){
    for(const y of ys)print(b,'apron','screen',n*.76,n*.64,y-.12,y+2.17,-.04);
    for(const x of [.115,.937])print(b,'apron','screen',x*n+.38,x*n-.38,4.77,11.63,-.04);
  }
  if(id===109||id===97){
    for(let j=1;j<count;j++){
      const x=n*j/count;
      b.box('render',x-.18,x+.18,5,L.h,-.23,0,0xe0c9af,'s');
    }
  }
  if(id===78){
    for(const y of [6.96,20.36,27.03,30.45])b.box('stone',0,n,y,y+.16,-.28,0,0x80644d,'s');
    for(const [j,f] of [[0,1],[2,3],[3,5],[4,2]]){
      const x=n*(j+.5)/count,y=ys[f];
      for(const s of [-1,1])b.box('stone',x+s*1.11-.24,x+s*1.11+.24,y-.32,y+1.87,-.17,0,0xb39973,'s');
      for(const a of [y-.32,y+1.56])b.box('stone',x-1.35,x+1.35,a,a+.28,-.17,0,0xb39973,'s');
    }
  }
}
function fence(b,L,q,far){
  b.face('wall',0,q.len,0,L.h,0,L.id===1755?0xd4d0c6:0xceaa72);
  if(far)return;
  for(let x=.1;x<q.len;x+=.48)b.box('metal',x,x+.04,0,L.h,-.05,0,0x9f998d,'s');
}
export const apronWalls={72:tower,78:tower,97:tower,109:tower,1755:fence,1756:fence};
