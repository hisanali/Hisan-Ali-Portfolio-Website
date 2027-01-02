import { kit, wall, cut, spots } from './row2.js';
import { show } from './near.js';
import { fill } from './lettering.js';

const maroon='#722839', green='#80df32', red='#ff3620', cream=0xeae5da;
const boxes={fish:[1170,710,870,118],catch:[1510,398,250,182],gold:[1770,398,270,182],mall:[0,0,2040,106],dept:[0,112,2040,94],food:[0,215,1610,186],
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
  kitchen(g){
    fill(g,'PK','sA',134,87,230,119,'#db997e');
    fill(g,'المحترف للمطابخ','sG',785,41,990,73,'#f7f2e3');
    fill(g,'PROFESSIONAL KITCHEN','sA',785,122,1020,64,'#f7f2e3');
  },
  gold(g){
    fill(g,'المحترف للمطابخ','sG',135,46,256,81,'#ffca57');
    fill(g,'PROFESSIONAL KITCHEN','sA',135,137,258,71,'#ffca57');
  },
  fish(g){
    fill(g,'تجارة الأسماك و غيرها من المأكولات البحرية و منتجاتها','sG',435,28,846,48,'#78282b');
    fill(g,'RETAIL OF FISH & OTHER SEA FOODS & PRODUCTS THEREOF','sA',435,75,848,40,'#202d59');
    fill(g,'EXPORT & IMPORT OFFICE','sA',328,105,215,16,'#242937');
    fill(g,'مكتب التصدير و الاستيراد','sG',564,104,206,18,'#242937');
  },
  access:duo('CAR ACCESSORIES','زينة السيارات','#fff6df')
};
const {materials,sign,print}=kit(boxes,{mall:'#ccb796',dept:'#eeeae4',name:'#1c1716',food:'#131114',entry:'#e3d2bb',fish:'#eee9dc',gold:'#171615',kitchen:'#18181b',access:'#252629'},letters,{catch(g){
  const sea=g.createLinearGradient(0,0,0,182);
  sea.addColorStop(0,'#74b5cc');sea.addColorStop(1,'#13324e');g.fillStyle=sea;g.fillRect(0,0,250,182);
  for(const [x,y,k] of [[85,60,.76],[154,120,1]]){
    g.save();g.translate(x,y);g.rotate(-.26);g.scale(k,k);
    g.fillStyle='#adc5c6';g.beginPath();g.moveTo(43,0);g.lineTo(86,-29);g.lineTo(76,0);g.lineTo(86,29);g.fill();
    g.beginPath();g.ellipse(0,0,61,23,0,0,7);g.fill();
    g.fillStyle='#315371';g.beginPath();g.ellipse(0,-7,57,15,0,Math.PI,2*Math.PI);g.fill();
    g.fillStyle='#101d2b';g.beginPath();g.arc(-42,-3,4,0,7);g.fill();g.restore();
  }
}},'safa');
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
  for(let i=0;i<3;i++){
    const x=19.2+i*3.06;
    b.box('metal',x,x+.13,0,3.2,-.23,0,0x313944,'s');
  }
  for(const x of [4,13,22,31,40]){
    b.box('metal',x-.04,x+.04,7.25,7.34,-.71,0,0x414244,'s');
    b.box('metal',x-.23,x+.23,7.18,7.31,-.84,-.55,0x414244,'s');
    b.face('glow',x-.19,x+.19,7.19,7.26,-.85,0xffefd8);
  }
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

// The gold fascia turns into the parking lane. The street face uses white PK lettering.
export function kitchenReturn(b,L,q,far){
  const holes=[cut(2,4.9,0,2.7),cut(6,9,0,2.7)];
  for(const x of [2,6,10,14,18])for(const y of [5.14,8.45])
    holes.push({x0:x-.83,x1:x+.83,y0:y,y1:y+1.6,nx:3,ny:1,f:cream});
  wall(b,L,q.len,holes,cream,far);
  for(const x of [2,6])show(b,x,x+2.9,2.7,far,{n:3,in:'furn'});
  sign(b,'gold',10,21.31,3,4.48,.3,0x161616,far);
  if(far)return;
  for(let x=9.3;x<10;x+=.14)b.box('metal',x,x+.065,0,10,-.14,0,0xede8dd,'s');
  for(const x of [1,3,5,7]){
    b.box('metal',x,x+.91,3,3.68,-.43,0,0xbebbb0,'s');
    for(let y=3.1;y<3.61;y+=.07)b.box('metal',x+.12,x+.8,y,y+.031,-.45,-.43,0x656767,'s');
  }
}
const sand=0xdecdb1;
export function fishShop(b,L,q,far){
  const holes=[];
  for(const y of [5,8.2,11.4])for(const x of [2,6,10,15])
    holes.push({x0:x-.65,x1:x+.65,y0:y,y1:y+1.7,nx:2,ny:1,f:sand});
  for(const x of [1,5,10,14]){
    holes.push(cut(x,x+3.6,0,3));
    show(b,x,x+3.6,3,far,{n:3,at:1,in:'cafe'});
    if(!far&&x>9)for(const a of [x,x+2.4])for(const h of [.24,1.38])
      print(b,'safa','catch',a+1.15,a+.05,h,h+1.08,-.08);
  }
  wall(b,L,q.len,holes,sand,far);
  sign(b,'fish',9.6,17.92,3,4.3,.24,0xece4d5,far);
  if(!far)spots(b,[10.5,13.7,17],4.4,-.65);
}
export function fishSide(b,L,q,far){
  const holes=[cut(8.5,10.5,0,2.7)];
  for(const y of [5,8.2,11.4]){
    holes.push({x0:9,x1:10,y0:y,y1:y+1.8,nx:1,ny:1,f:sand});
    for(const x of [5,13])b.box('render',x,x+1.25,y,y+2,-.065,0,0xc9b797,'s');
  }
  wall(b,L,q.len,holes,sand,far);
  show(b,8.5,10.5,2.7,far,{n:2,in:'glass'});
  for(const x of [8,11])b.box('render',x,x+.26,0,L.h,-.25,0,0xeadcc4,'s');
}

// South wall facing the side lane between the mall and Golden Stone.
export function mallSide(b,L,q,far){
  const n=q.len;
  wall(b,L,n,[cut(n-8,n-.5,0,3.82)],0xeee3cd,far);
  show(b,n-8,n-.5,3.82,far,{n:6,in:'signs',bars:0x394451});
  b.box('board',0,n,12.24,13.03,-.21,0,0xcdb693,'s');
  b.box('board',n-8.6,n,3.82,8.45,-.15,0,0xc6c4bc,'s');
  sign(b,'mall',8,32,10.14,11.38,.24,0xeae0c9,far);
  b.box('metal',17,23,0,9.5,-.26,0,0xafa998,'s');
  b.box('metal',17.45,22.55,0,7.65,-.31,-.26,0xe1dccd,'s');
  if(far)return;
  for(let y=.2;y<7.65;y+=.19)b.face('metal',17.45,22.55,y,y+.018,-.32,0xa8a89f);
  for(let x=2;x<n;x+=5){
    b.box('metal',x,x+.1,5.8,5.91,-.67,0,0x535049,'s');
    b.box('metal',x-.16,x+.26,5.7,5.87,-.77,-.48,0x454748,'s');
    spots(b,[x],5.68,-.65);
  }
}
