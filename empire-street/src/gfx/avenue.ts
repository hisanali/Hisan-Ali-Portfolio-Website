import {BufferGeometry,Float32BufferAttribute} from 'three';
import type {Builder} from './builder';
import {flatLetters} from './shop-letters';

const bone=0xffebca, bronze=0xb77444, coal=0x22343c;
const names=['CASA','PALOMA','AUREL','FIORE','LIDO','OLIVE','STUDIO','CEDAR','SORA','AMBER','MUSE','BLOOM','FIG','OAK','ATELIER','BAY','EMBER','FORMA'];

// A shallow curved slab with a closed underside, plus an inset glass balustrade.
function gallery(b:Builder,span:number,y:number,phase:number,depth:number){
  const n=10;
  const edge=(i:number)=>.22+depth*(.48+.28*Math.cos(2*Math.PI*i/n+phase)+.24*Math.sin(Math.PI*i/n));
  function sweep(bottom:number,top:number,color:number,solid:boolean){
    const p:number[]=[],idx:number[]=[];
    for(let i=0;i<=n;i++){
      const x=span*(i/n-.5),z=edge(i)-(solid?0:.055);
      p.push(x,bottom,z,x,top,z,x,bottom,.04,x,top,.04);
      const a=i*4;
      if(i<n){
        idx.push(a,a+4,a+1,a+1,a+4,a+5);
        if(solid)idx.push(a+1,a+5,a+3,a+3,a+5,a+7,a,a+2,a+4,a+2,a+6,a+4);
      }
      if(!i)idx.push(0,1,2,2,1,3);
      if(i===n)idx.push(a,a+2,a+1,a+2,a+3,a+1);
    }
    const g=new BufferGeometry();
    g.setAttribute('position',new Float32BufferAttribute(p,3));g.setIndex(idx);g.computeVertexNormals();
    b.custom(g,color,0,0,0);
  }
  sweep(y,y+.22,bone,true);
  sweep(y+.22,y+.8,0x477b80,false);
  sweep(y+.8,y+.88,coal,false);
  for(const i of [2,8]){
    const x=span*(i/n-.5);
    if(edge(i)<.67)continue;
    for(let j=-1;j<=1;j++)b.sphere(.37,j?0x336249:0x70934d,x+j*.41,y+.85,edge(i)-.28,{seg:6,rings:4,sy:j?.84:1.37});
  }
}

export function avenueFacade(b:Builder,span:number,h:number,seed:number,tower:boolean,face:number,podium:number,rows:number,step:number,accent:number){
  const front=face===0||face===2;
  // Deep timber brise-soleil over the otherwise blank side elevations.
  if(!front&&span>=10){
    const bay=span*.21;
    for(let floor=0;floor<rows;floor++){
      const level=podium+floor*step;
      const cx=tower?0:(floor%2?1:-1)*span*.19;
      b.box(bay+.34,.14,.83,bone,cx,level,.4);
      for(let i=0;i<6;i++)
        b.box(.095,step-.1,.49,bronze,cx+bay*(i/5-.5),level+.12,.35,{ry:.47});
      if(floor%2===0){
        b.box(bay,.34,.51,coal,cx,level+.15,.67);
        for(let j=-2;j<=2;j++)b.sphere(bay*.13,j%2?0x4b7850:0x779449,cx+j*bay*.18,level+.51,.66,{seg:5,rings:3,sy:.69,sz:.59});
      }
    }
  }
  if(tower){
    if(front){
      for(let j=0;j<=rows;j++)gallery(b,span-.08,podium+j*step,(seed+j*.84+face),1.15);
    }else{
      for(const s of [-1,1])for(let i=0;i<5;i++)
        b.box(.16,h-podium+.94,.52,bronze,s*(span/2-.32-i*.44),podium,.24);
    }
  }else{
    const bays=Math.max(2,Math.round(span/3.35)),pitch=span/bays;
    for(let i=0;i<bays;i++){
      const x=(i+.5)*pitch-span/2;
      const pts:[number,number][]=[[-pitch/2,3.22],[-pitch/2,0],[-pitch/2+.24,0]];
      for(let k=0;k<=10;k++){
        const a=Math.PI*(1-k/10);
        pts.push([(pitch/2-.24)*Math.cos(a),1.94+.91*Math.sin(a)]);
      }
      pts.push([pitch/2-.24,0],[pitch/2,0],[pitch/2,3.22]);

      if(!front||Math.abs(x)>pitch*.95){
        b.fin(pts,.46,bone,x,0,.32);
        b.box(pitch-.56,.31,.42,accent,x,.26,.48);
        for(let j=-2;j<=2;j++)b.sphere(.29,j%2?0x49805d:0x739b54,x+j*(pitch-.97)/5,.59,.51,{seg:5,rings:3,sy:1.33});
      }
    }
    if(front)for(let j=1;j<rows;j++){
      const y=podium+j*step;
      if((j+seed)%2===0)gallery(b,span*.89,y,.7*j,.85);
    }
  }
  if(front){
    const w=Math.min(span-.4,tower?6.9:5.1);
    b.box(w,.77,.18,accent,0,2.55,1.6);
    b.custom(flatLetters(names[(seed-1)%names.length],w-.5,.42),bone,0,2.72,1.704);
    b.box(w,.05,.21,bronze,0,2.54,1.61);
    for(const s of [-1,1]){
      b.cyl(.09,.13,2.56,bronze,s*(w/2-.14),0,1.34,{seg:8});
      b.cyl(.39,.27,.59,0xb76a42,s*(w/2-.14),0,1.33,{seg:8});
      b.sphere(.42,0x357054,s*(w/2-.14),.81,1.33,{seg:7,sy:1.3});
    }
  }
}

export function roofGarden(b:Builder,w:number,d:number,y:number,seed:number){
  if(w>=12&&d>=14){
    const cx=w*.19;
    for(const s of [-1,1]){
      const z=s*(d/2-2.2);
      for(const a of [-1,1])b.box(.14,2.74,.14,bronze,cx+2.5*a,y,z);
      b.box(5.47,.2,.21,coal,cx,y+2.7,z);
      for(let k=-6;k<=6;k++)b.box(.23,.13,3.02,bronze,cx+.43*k,y+2.9,z,{rz:.18});
    }
  }
  for(const s of [-1,1]){
    const z=s*(d/2-.78);
    b.box(w-.9,.42,.78,0x976144,0,y,z);
    for(let i=0;i<Math.floor(w);i++){
      const x=(i+.5)*(w-1)/Math.floor(w)-(w-1)/2;
      b.sphere(.58,i%3?0x38694c:0x78944c,x,y+.52,z,{seg:6,rings:4,sy:.7+.45*Math.sin(i*5+seed)});
      if((i+seed)%5===0){
        b.cyl(.07,.12,1.61,0x74513d,x,y+.34,z,{seg:6});
        b.sphere(.91,0x457257,x,y+2,z,{seg:7,rings:5,sy:1.26});
      }
    }
  }
}

// North Highway has narrow attached shop lots. Keep ornaments inside the
// frontage and above the retail signs so the pedestrian route stays open.
export function highStreet(b:Builder,w:number,h:number,seed:number,step:number,rows:number,brick:boolean){
  const tile=[0x38545d,0x7f3b2c,0x485066,0x266052][seed%4];
  const cap=w*.46;
  b.box(w,.25,.56,bone,0,h-.28,.22);
  b.box(w,.08,.68,bronze,0,h-.06,.24);
  for(const s of [-1,1]){
    b.box(.2,h-3,.34,bone,s*cap,2.97,.14);
    b.box(.39,.33,.48,bone,s*cap,h-.45,.23);
  }
  if(brick){
    b.fin([[-cap,0],[cap,0],[0,1.58]],.36,bone,0,h,.19);
    b.fin([[-cap*.8,0],[cap*.8,0],[0,1.27]],.06,tile,0,h+.08,.41);
    b.cyl(.32,.32,.09,bone,0,h+.54,.44,{rx:Math.PI/2,seg:12});
  }else if(seed%2===0){
    const radius=Math.min(w*.32,2.2);
    b.fin([[-radius,0],[radius,0],[radius,.57],[radius*.65,.57],[radius*.65,1.13],[-radius*.65,1.13],[-radius*.65,.57],[-radius,.57]],.28,bone,0,h,.12);
    b.box(radius*1.22,.1,.38,tile,0,h+1.13,.12);
    b.box(radius*1.04,.48,.09,tile,0,h+.35,.29);
    b.custom(flatLetters(String(1890+seed%47),radius*.88,.3),bone,0,h+.44,.35);
  }
  for(let j=0;j<rows;j++){
    const y=2.98+j*step;
    if(j%2===seed%2){
      const width=w*.78;
      b.box(width,.15,.94,bone,0,y,.45);
      b.box(width,.085,.085,coal,0,y+.86,.88);
      for(let k=0;k<=10;k++)b.box(.035,.75,.05,coal,width*(k/10-.5),y+.13,.88);
      for(const s of [-1,1]){
        b.box(width*.28,.26,.33,tile,s*width*.31,y+.42,.94);
        for(let i=-1;i<=1;i++)b.sphere(width*.061, i?0x437550:0x789545,s*width*.31+i*width*.086,y+.72,.94,{seg:5,rings:3,sy:.65,sz:.62});
      }
    }else{
      for(const s of [-1,1]){
        const cx=w*.245*s;
        const stripe=w*.32/7;
        for(let k=-3;k<=3;k++){
          const paint=k%2?tile:bone;
          b.box(stripe,.082,.77,paint,cx+k*stripe,y+step*.74,.44,{rx:.32});
          b.box(stripe,.17,.072,paint,cx+k*stripe,y+step*.74-.234,.793);
        }
        b.box(w*.33,.037,.084,bronze,cx,y+step*.74-.097,.806);
      }
    }
  }
}
