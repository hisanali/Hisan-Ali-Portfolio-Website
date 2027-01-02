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
  streetSheet.materials(W);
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

// Street View sequence. Each list reads left to right from across the road.
const strip={
  choice:['BEST CHOICE CERAMICS','الاختيار الأفضل للسيراميك','164d9c','ffdc56'],
  allied:['ALLIED HOMZ','الايد هومز','202126','ecebe7'],
  nbo:['NBO','الصراف الآلي  ATM','142958','ffffff'],
  barberWest:['BARBER SHOP','صالون حلاقة','99202a','ffffff'],
  paversWest:['SALE OF INTERLOCKS','بيع الإنترلوك','122b51','ffffff'],
  abuZaki:['ABU ZAKI TRADING','أبو زكي للتجارة','ebe9e0','202f83'],
  rakCeramics:['RAK CERAMICS','سيراميك رأس الخيمة','242631','f1f1ef'],
  saleKitchen:['20%    Big Discount    70%','تنزيلات','e5bf61','992f25'],
  sommur:['AL SOMMUR LAND','أرض السمر','171619','f3bd4c'],
  bdoor:['AL BDOOR CERAMICS','البدور للسيراميك','171619','ffd277'],
  upvc:['CERAMICS & SANITARY   UPVC','السيراميك والأدوات الصحية','a6292a','fffafa'],
  arkan:['ARKAN DOORS','أركان للأبواب','8d2924','fff4eb'],
  kitchens:['AL FALAH KITCHENS','الفلاح للمطابخ','343438','e4b94b'],
  marbleSale:['CERAMICS & MARBLE','السيراميك والرخام','302e32','ecc880'],
  sas:['SAS DOORS','أبواب ساس','af2925','ffffff'],
  tile:['TILES & MARBLE','بلاط ورخام','eeece4','32714b'],
  prime:['MARBLE & GRANITE','رخام وجرانيت','aba6a0','733932'],
  material:['BUILDING MATERIALS','مواد البناء','edeae0','794931'],
  asya:['ASYA UPVC','أبواب ونوافذ','b2322a','fff5f1'],
  sanitary:['SANITARY, DOORS & WINDOWS','الأدوات الصحية والأبواب والنوافذ','342f2a','f6c261'],
  ceramic:['SALE OF CERAMICS & BUILDING MATERIALS','بيع السيراميك ومواد البناء','2e2826','ffffff'],
  trade:['SALE OF BUILDING MATERIAL','بيع مواد البناء','1d355b','f1aa47'],
  kerb:['SALE OF TILES, INTERLOCK & KERBSTONE','بيع البلاط والانترلوك والحجر','222120','eac165'],
  stones:['MARBLE, GRANITE & STONES','الرخام والجرانيت والأحجار','222324','e3bb7b'],
  coffee:['COFFEE SHOP','مقهى','282525','f6ba5b'],
  interlock:['SALE OF INTERLOCKS','بيع الانترلوك','c35c2b','ffeed7'],
  modern:['TileMax','MA','e9e6dc','272622'],
  cheetah:['CHEETAH CAR','شيتا','383834','98d65e'],
  repair:['VEHICLE REPAIR & PAINTING','إصلاح وصباغة المركبات','19325a','f4c066']
};
const coords={},colors={},graphics={};
for(const [i,[key,[en,ar,bg,ink]]] of Object.entries(strip).entries()){
  coords[key]=[i%3*682,Math.floor(i/3)*90,678,86];
  colors[key]='#'+bg;
  graphics[key]=(g,w,h)=>{
    if(['choice','allied','nbo'].includes(key)){
      fill(g,en,'sA',w*.25,h*.5,w*.46,h*.61,'#'+ink);
      fill(g,ar,'sG',w*.75,h*.5,w*.46,h*.62,'#'+ink);
      return;
    }
    if(key==='rakCeramics'||key==='abuZaki'){
      const rak=key==='rakCeramics',color='#'+ink;
      fill(g,en,'sA',w*.266,h*.5,w*(rak?.34:.4),h*(rak?.29:.49),color);
      fill(g,ar,'sG',w*.74,h*.5,w*(rak?.33:.39),h*(rak?.38:.55),color);
      if(rak)for(const x of [.037,.5,.963]){
        g.fillStyle='#e7e6e0';g.fillRect(w*x-21,7,42,h-14);
        fill(g,'RAK','sA',w*x,h*.47,38,30,'#22252c');
        fill(g,'CERAMICS','sA',w*x,h*.68,38,10,'#22252c');
      }else{
        for(let i=0;i<4;i++){
          g.fillStyle=['#3c4850','#cc973e','#c49642','#383c49'][i];
          g.fillRect(w*.5-17+(i%2)*18,h*.5-30+Math.floor(i/2)*31,16,29);
        }
      }
      return;
    }
    if(key==='modern'){
      fill(g,ar,'sA',w*.5,h*.36,w*.55,h*.56,'#272622');
      fill(g,en,'sO',w*.5,h*.82,w*.52,h*.22,'#272622');return;
    }
    if(key==='kitchens'){
      fill(g,'AL FALAH','sA',w*.22,h*.27,w*.4,h*.44,'#b9372e');
      fill(g,'الفلاح','sG',w*.78,h*.25,w*.4,h*.43,'#e5bb45');
      fill(g,'للمطابخ','sG',w*.25,h*.74,w*.45,h*.43,'#e5bb45');
      fill(g,'KITCHENS','sA',w*.76,h*.74,w*.44,h*.43,'#be362b');
      g.strokeStyle='#ac342c';g.lineWidth=4;g.beginPath();g.ellipse(w*.5,h*.28,w*.076,h*.23,0,0,7);g.stroke();
      fill(g,'AF','sA',w*.5,h*.28,w*.12,h*.28,'#b9372e');return;
    }
    fill(g,ar,'sG',w*.5,h*.26,w*.92,h*.41,'#'+ink);
    fill(g,en,'sA',w*.5,h*.75,w*.94,h*.38,'#'+(key==='kitchens'?'d14133':ink));
  };
}
// Window promotions in the July panorama. Keep the vinyl flat against the glass.
const vinyl={};
for(const [i,pct] of [25,40,20].entries()){
  const key='offer'+pct;
  coords[key]=[i*100,906,92,114];
  vinyl[key]=(g,w,h)=>{
    g.fillStyle='#b1352c';g.fillRect(0,0,w,h);
    fill(g,'تنزيلات','sG',w/2,21,w*.85,22,'#fff6da');
    fill(g,pct+'%','sA',w/2,61,w*.93,44,'#ffdf9c');
    g.fillStyle='#fff1d8';g.fillRect(9,92,w-18,3);
  };
}
coords.medallion=[310,906,116,116];
vinyl.medallion=(g,w,h)=>{
  g.beginPath();
  for(let i=0;i<160;i++){
    const a=i*Math.PI/80,r=50+4*Math.cos(8*a);
    g.lineTo(w/2+r*Math.cos(a),h/2+r*Math.sin(a));
  }
  g.closePath();g.fillStyle='#672a37';g.fill();g.strokeStyle='#dda952';g.lineWidth=4;g.stroke();
  fill(g,'تنزيلات','sG',58,43,73,23,'#fff4db');
  fill(g,'SALE','sA',58,73,65,19,'#fff4db');
};
// Additional Halban boards occupy the free strip to the right of the decals.
const halbanBoards={
  windows622:['DOORS & WINDOWS','أبواب ونوافذ','eee8df','263879'],
  mirror622:['GLASS & MIRROR','الزجاج والمرايا','453730','efc988'],
  marble622:['MARBLE & GRANITE','رخام وجرانيت','6d3926','fff4de'],
  barber622:['BARBER SHOP','محل حلاقة','262322','ffffff'],
  kareem:['KAREEM DOORS','أبواب كريم','982e29','ffffff'],
  supplies:['SALE OF BUILDING MATERIALS','بيع مواد البناء','2c2024','f3dfbc'],
  ceramicWest:['SALE OF CERAMICS','بيع السيراميك','422821','ffc766'],
  kitchenWest:['DOORS • WINDOWS • KITCHEN & BUILDING MATERIALS','الأبواب والنوافذ والمطابخ ومواد البناء','923830','fff8e9'],
  coffeeEast:['COFFEE SHOP','مقهى','403c32','ffffff'],
  glassEast:['GLASS & STAINLESS STEEL','زجاج وستيل','363839','ffffff'],
  polishEast:['CAR CLEANING & POLISHING','تنظيف وتلميع السيارات','211f20','ffd56c'],
  blockWest:['CERAMICS & BUILDING MATERIALS','سيراميك ومواد البناء','302e2d','ffdc80']
};
Object.entries(halbanBoards).forEach(([key,[en,ar,bg,ink]],i)=>{
  coords[key]=[436+i%4*402,906+Math.floor(i/4)*39,398,36];
  colors[key]='#'+bg;
  graphics[key]=(g,w,h)=>{
    if(key==='kareem'){
      fill(g,en,'sA',w*.5,h*.36,w*.94,h*.6,'#fff');
      fill(g,ar,'sG',w*.5,h*.82,w*.36,h*.28,'#fff');return;
    }
    fill(g,ar,'sG',w*.5,h*.25,w*.93,h*.44,'#'+ink);
    fill(g,en,'sA',w*.5,h*.74,w*.95,h*.41,'#'+ink);
  };
});
export const streetSheet=kit(coords,colors,graphics,vinyl,'westShop');
for(const [id,dir,names] of [
  [3273,1,['marbleSale','kitchens','arkan']],
  [56,-1,['sas','tile','prime','material']],
  [76,-1,['asya',null,'ceramic']],
  [133,-1,['trade','kerb','stones','marbleSale',null,'coffee','interlock','modern']],
  [3900,0,['cheetah','cheetah','cheetah','cheetah','cheetah']]
]){
  deliveryWalls[id]=[(b,L,q,far)=>{
    const w=q.len,garage=id===3900,step=w/names.length,openings=[];
    if(id===3273&&q.e.n[0]>.95){
      // Red sign wraps around the corner above the coloured door display.
      wall(b,L,w,[],0xeeeae1,far);
      streetSheet.sign(b,'arkan',w-6.4,w+.35,3.36,5.32,.37,0x8d2924,far);
      b.at(q.M);
      b.face('plain',w-6.4,w,0,3.36,-.04,0x3e403d);
      for(const [i,c] of [0xa72a22,0xcb8834,0xe5bf42,0xeee8d6,0x864135].entries()){
        const x=w-5.6+i*.93;
        b.box('metal',x,x+.89,.07,2.78,-.22,-.05,c);
        b.box('metal',x+.77,x+.81,1.07,1.34,-.28,-.22,0xc5c6be);
      }
      for(let i=0;i<2;i++){
        const x=.4+i*2.75;
        b.face('plain',x,x+2.45,.1,3.28,-.04,0x484947);
        b.face('glass',x,x+2.45,.1,3.28,-.08,0xd3d6d4);
      }
      return;
    }
    for(let i=0;i<names.length;i++){
      const a=i*step;
      openings.push(cut(a+.21,a+step-.21,0,3.28));
      if(L.h>7)openings.push(cut(a+step*.27,a+step*.73,5.94,7.27));
    }
    wall(b,L,w,openings,garage?0xe4c99f:0xf0ece4,far);
    for(let i=0;i<names.length;i++){
      const key=names[names.length-1-i],a=i*step,e=a+step;
      if(!key||key==='trade'||(garage&&i!==2)){
        b.face('metal',a+.19,e-.19,0,3.31,-.04,0xb6a387);
        if(!far)for(let y=.05;y<3.3;y+=.11)b.face('dark',a+.19,e-.19,y,y+.014,-.047,0x776852);
      }else if(garage)b.face('dark',a+.2,e-.2,0,3.28,-.032,0x252627);
      else {
        const stone=['tile','stones','kerb','marbleSale','prime','ceramic','interlock'].includes(key);
        const inside=stone?'slabs':key==='coffee'?'cafe':key==='kitchens'?'furn':'glass';
        show(b,a+.22,e-.22,3.28,far,{n:4,in:inside,two:true,deep:2.15});
        if(!far){
          const mid=(a+e)/2;
          for(let k=0;k<=4;k++){
            const x=a+.22+k*(step-.44)/4;
            b.box('metal',x-.027,x+.027,0,3.3,-.082,0,0xa5a39c);
          }
          for(const x of [mid-.095,mid+.095])b.box('metal',x-.019,x+.019,.78,1.58,-.15,-.08,0xc4c0b0);
          b.box('metal',a+.19,e-.19,2.66,2.72,-.094,0,0xadaaa1);
          b.box('plain',a+.04,a+.19,1.64,1.76,-.055,0,0x185099);
          if(stone)for(let j=0;j<6;j++){
            const x=e-.55-j*.32,z=-1.4-(j%3)*.48;
            b.box('stone',x-.27,x+.27,.05,.68+.25*(j%4),z-.08,z,[0xc8b9a1,0x504945,0xe8e1d7,0x948578][j%4]);
            b.box('wood',x-.29,x+.29,.02,.1,z-.16,z+.12,0x806241);
          }
        }
      }
      if(L.h>7)b.pane(a+step*.27,a+step*.73,5.94,7.27,-.055,0,i+2);
      if(key&&(!garage||i%2===0)){
        streetSheet.sign(b,key,a+.02,e-.02,3.36,5.32,.37,parseInt(strip[key][2],16),far);
        b.at(q.M);
      }else if(garage)b.box('board',a,e,3.36,5.32,-.37,0,0x383834);
      if(id===76&&key==='ceramic'){
        streetSheet.sign(b,'sanitary',a+.09,e-.09,5.4,6.8,.33,0x393433,far);
        b.at(q.M);
        for(const x of [a+.18,e-.49])b.box('board',x,x+.31,0,3.4,-.29,0,0xa53530);
      }
      if(!key&&!garage){
        b.box('board',a+.02,e-.02,3.36,5.32,-.37,0,0xf1eee4);
        b.box('board',a+.02,e-.02,3.36,3.44,-.38,-.37,id===133?0x337348:0x9d3933);
        b.box('metal',a+.18,e-.18,.05,3.31,-.12,0,0xe4dfd4);
        for(let j=0;j<24;j++)b.box('metal',a+.18,e-.18,.12+j*.13,.14+j*.13,-.135,-.12,0x847e72);
      }
      if(key==='coffee'){
        b.flat('pave',a,e,-4.4,0,.056,0x577036);
        for(const x of [a+1.38,e-1.38]){
          b.cyl('metal',x,.04,-2.3,.08,.08,.74,9,0x242523);
          b.cyl('wood',x,.78,-2.3,.47,.47,.06,14,0xa68158);
          for(const side of [-1,1]){
            const t=x+side*.77;
            b.box('wood',t-.21,t+.21,.47,.54,-2.52,-2.08,0x986439);
            for(const z of [-2.49,-2.13])for(const dx of [-.17,.17])
              b.box('metal',t+dx-.02,t+dx+.02,.04,side*dx>0?.94:.48,z-.02,z+.02,0x282728);
            b.box('wood',t+side*.17-.03,t+side*.17+.03,.75,.93,-2.5,-2.1,0x9d7045);
          }
        }
      }
      if(!far&&['stones','marbleSale','tile','kerb','ceramic'].includes(key))
        for(let j=0;j<5;j++){
          const x=a+.36+j*.47;
          b.box('stone',x,x+.43,.01,.6+(j%3)*.21,-1.2-j*.08,-1.06-j*.08,[0x94877b,0xcdbfae,0x535155,0xe4dfdc,0xa9927b][j]);
        }
    }
    if(id===56){
      for(let i=0;i<names.length;i++){
        const m=(i+.5)*step;
        for(let j=-3;j<=3;j++)b.box('metal',m+j*.42-.023,m+j*.42+.023,5.94,7.27,-.1,-.06,0xf1ede3);
        for(let j=1;j<4;j++)b.box('metal',m-step*.23,m+step*.23,5.94+j*.33,5.98+j*.33,-.11,-.06,0xf1ede3);
      }
    }
    if(garage){
      for(const x of [1,w-1])b.box('wall',x-.25,x+.25,0,9.45,-.26,0,0xd7bb95);
      streetSheet.sign(b,'repair',.08,5.5,2.73,4.03,1.07,0x19325a,far);
    }
  },e=>(id===3273&&e.n[0]>.95)||(dir?e.n[1]*dir>.94&&e.len>14:e.n[0]<-.94&&e.len>24)];
}
