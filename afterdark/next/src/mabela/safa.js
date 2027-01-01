import { kit, wall, cut, spots } from './row2.js';
import { show } from './near.js';
import { fill } from './lettering.js';

const maroon='#722839', green='#80df32', red='#ff3620', cream=0xeae5da;
const boxes={mall:[0,0,2040,106],dept:[0,112,2040,94],food:[0,215,1610,186],
  name:[0,410,1500,176],entry:[1620,214,420,170],pharmacy:[0,600,970,96],
  travel:[980,600,910,96],family:[0,710,480,110],events:[500,710,660,110],
  kitchen:[0,840,1320,166],access:[1330,840,710,166]};
const duo=(en,ar,c,d=c)=>(g,w,h)=>{
  fill(g,en,'sA',w*.243,h*.51,w*.459,h*.73,c);
  fill(g,ar,'sG',w*.756,h*.48,w*.455,h*.75,d);
};
const letters={
  mall(g,w,h){
    duo('AL SAFA MALL','الصفا مول',maroon)(g,w,h);
    fill(g,'Λ','sA',w/2,52,78,94,'#28668d');
  },
  dept:duo('Supermarket & Department Store','سوبر ماركت و متجر متعدد الأقسام',maroon),
  pharmacy:duo('DELTA PHARMACY','صيدلية دلتا','#274d93','#cf5d31'),
  travel:duo('AL ASAM TRAVEL','العاصم للسفر','#fffcf2'),
  entry(g){fill(g,'مدخل','sG',210,42,344,69,maroon);fill(g,'ENTRANCE','sA',210,127,360,58,maroon);},
  name:duo('UMARJAAN','عمر جان',red,green),
  food(g){
    fill(g,'بنو بيف بولاو','sG',610,46,1140,75,green);
    fill(g,'BANNU BEEF PULAO','sA',610,137,1140,69,red);
    fill(g,'SPECIAL','sA',1412,102,322,60,red);
  },
  family(g){fill(g,'للعوائل','sG',240,54,460,96,'#56752f');},
  events(g){fill(g,'نأخذ طلبات المناسبات','sG',330,54,628,80,'#56752f');},
  kitchen:duo('PROFESSIONAL KITCHEN','المحترف للمطابخ','#ffcc64'),
  access:duo('CAR ACCESSORIES','زينة السيارات','#fff6df')
};
const {materials,sign,print}=kit(boxes,{mall:'#ccb796',dept:'#eeeae4',name:'#1c1716',food:'#131114',entry:'#e3d2bb',kitchen:'#18181b',access:'#252629'},letters,{},'safa');
export function safaMaterials(W){
  materials(W);
  W.lamplit.push([W.m.safa,.76],[W.m.safaup,1.05]);
}
const label=(b,key,x,e,y,t,z)=>print(b,'safaup',key,e,x,y,t,z);
export function restaurant(b,L,q,far){
  const bays=[[.32,4.29],[4.51,8.46],[12.62,16.45],[16.69,20.72]];
  wall(b,L,q.len,bays.map(([a,e])=>cut(a,e,0,3.12)),0x91753b,far);
  for(const [a,e] of bays)show(b,a,e,3.12,far,{in:'cafe',n:4,at:1,two:true});
  sign(b,'name',1.6,20.14,4.96,6.76,.45,0x1c1616,far);
  sign(b,'food',0,21,3.06,4.85,.64,0x171313,far);
  b.box('metal',8.5,12.56,0,3.06,-.06,0,0x25221e,'s');
  if(far)return;
  label(b,'family',17,20.5,2.34,2.99,-.09);
  label(b,'events',12.74,16.37,2.34,2.99,-.09);
  for(let i=0;i<15;i++){
    const x=1.83+i*1.28;
    b.box('metal',x-.17,x+.17,6.69,6.86,-.68,-.25,0x252324,'s');
    b.face('glow',x-.14,x+.14,6.71,6.82,-.69,0xfffce0);
    spots(b,[x],3.05,-.46);
  }
}
export function mall(b,L,q,far){
  const doors=Array.from({length:7},(_,i)=>[.4+i*6.36,6.31+i*6.36]);
  wall(b,L,q.len,[...doors.map(([a,e])=>cut(a,e,0,4.1)),
    {x0:8.8,x1:44.72,y0:8.06,y1:10.98,nx:26,ny:2,f:0x383f47}],cream,far);
  for(const [a,e] of doors)show(b,a,e,4.1,far,{bars:0x394451,n:5,rail:3.28,in:'signs'});
  sign(b,'mall',0,45,11.92,13.3,.43,0xcfb897,far);
  sign(b,'dept',.1,44.9,11.04,11.91,.19,cream,far);
  sign(b,'entry',19.35,25.33,3.17,4.55,.52,0xd6c1a0,far);
  const sand=0xd3b991;
  for(const y of [4.5,7.88])b.box('board',0,45,y,y+(y<5?.59:.16),-.32,0,sand,'s');
  for(const x of [0,44.6])b.box('board',x,x+.4,0,12,-.27,0,sand,'s');
  label(b,'pharmacy',17,34,5.96,6.78,-.08);
  label(b,'travel',6,20,5.21,5.92,-.08);
  if(far)return;
  for(let x=2;x<45;x+=2)b.box('metal',x,x+.024,5.1,7.86,-.027,0,0xb6b4af,'');
  for(let y=5.8;y<7.8;y+=.79)b.box('metal',0,45,y,y+.024,-.028,0,0xb9b9b7,'');
  for(const [a,e] of [[.1,19.23],[25.55,44.92]]){
    for(let x=a;x<e;x+=3.18)b.box('metal',x,x+.11,4.11,4.28,-3.45,0,0x40474b,'s');
    for(let z=-3.41;z<0;z+=.67)b.box('metal',a,e,4.12,4.2,z,z+.13,0xadb5b7,'s');
    spots(b,[a+3,a+9,a+15],4.1,-1.41);
  }
}
export function kitchens(b,L,q,far){
  const cuts=[];
  for(const x of [2,7,12,17,22])for(const y of [5.14,8.45])cuts.push({x0:x-.65,x1:x+.65,y0:y,y1:y+1.64,nx:2,ny:1,f:cream});
  for(let x=.3;x<25;x+=5){cuts.push(cut(x,x+4.46,0,3.08));show(b,x,x+4.46,3.08,far,{n:4,in:x<15?'furn':'cars'});}
  wall(b,L,q.len,cuts,cream,far);
  sign(b,'kitchen',0,15,3,4.48,.3,0x161616,far);
  sign(b,'access',15,25,3,4.48,.3,0x242526,far);
}
