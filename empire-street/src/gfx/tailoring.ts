import {Builder} from './builder';
import * as THREE from 'three';

// A ring is a cross-section through the garment, with an independent
// waist, depth and centre line. Pleats open gradually below the belt.
export function drape(b:Builder,rows:number[][],colour:number,pleats=0,sides=16){
  const n=pleats?pleats*2:sides,points:number[]=[],faces:number[]=[];
  rows.forEach(([y,w,d,z=0],j)=>{
    for(let i=0;i<n;i++){
      const a=i*2*Math.PI/n,r=1+(i%2&&pleats?.105*(1-j/(rows.length-1)):0);
      points.push(w*r*Math.sin(a),y,d*r*Math.cos(a)+z);
      if(j){
        const v=j*n+i,u=j*n+(i+1)%n;
        faces.push(v-n,u-n,v,v,u-n,u);
      }
    }
  });
  const g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.Float32BufferAttribute(points,3));
  g.setIndex(faces);g.computeVertexNormals();b.custom(g,colour,0,0,0);
}

/** A sleeve or a trouser leg: the same rings, with enough of them in between to bend smoothly anywhere. */
export function limb(b:Builder,rows:number[][],colour:number,gap=.017,sides=16){
  const all:number[][]=[];
  const at=(i:number)=>rows[Math.max(0,Math.min(rows.length-1,i))];
  for(let i=0;i<rows.length-1;i++){
    const n=Math.max(1,Math.round((rows[i+1][0]-rows[i][0])/gap));
    for(let j=0;j<n;j++){
      const t=j/n,row=[rows[i][0]+(rows[i+1][0]-rows[i][0])*t];
      for(let c=1;c<3;c++){
        const [p,q,r,s]=[at(i-1)[c],at(i)[c],at(i+1)[c],at(i+2)[c]],m0=(r-p)*.35,m1=(s-q)*.35,t2=t*t,t3=t2*t;
        row.push(Math.max(0,(2*t3-3*t2+1)*q+(t3-2*t2+t)*m0+(3*t2-2*t3)*r+(t3-t2)*m1));
      }
      all.push(row);
    }
  }
  all.push(rows[rows.length-1]);drape(b,all,colour,0,sides);
}

export function tailoring(part:'coat'|'wrap'|'boot'|'pleats'){
  const b=new Builder(),leather=0x603b2a,trim=0xf5d7a3;
  if(part==='coat'){
    drape(b,[[-.178,0,0],[-.18,.255,.194],[-.15,.254,.19],[.01,.213,.165],[.14,.19,.14],[.32,.224,.163],[.39,.218,.155],[.45,.172,.125],[.49,.075,.078]],0xffffff);
    for(const s of [-1,1]){
      b.box(.119,.114,.028,0xc8bfb6,s*.132,-.09,.145,{ry:s*.54,r:.012});
      b.box(.131,.034,.034,0xfff6e1,s*.132,.034,.15,{ry:s*.54,r:.009});
      b.box(.074,.189,.025,0xd0bba1,s*.072,.265,.153,{rz:-s*.44,ry:s*.3});
    }
    for(let i=0;i<4;i++)b.sphere(.018,0x5a4033,.013,.237-i*.095,.159+Math.max(0,i-1)*.014,{sz:.59,seg:8});
  }else if(part==='wrap'){
    for(let i=0;i<3;i++)b.torus(.137+i*.009,.036, i===1?0xe6bba1:0xffffff,0,.509-i*.029,0,{rx:Math.PI/2+.14,ry:.15-i*.11,seg:18,rings:7});
    for(const s of [-1,1]){
      b.push(s*.095,.44,s*.194,s<0?Math.PI:0);
      b.box(.088,.25,.033,0xffffff,0,-.23,0,{r:.014,rz:.12});
      for(const y of [-.185,-.203])b.box(.089,.009,.035,0xffd595,.024,y,0);
      for(let j=0;j<6;j++)b.cyl(.004,.005,.035+j%2*.012,0xffffff,j*.014-.006,-.26,0);
      b.pop();
    }
  }else if(part==='boot'){
    drape(b,[[-.28,.069,.075],[-.215,.066,.07],[-.161,.055,.057],[-.127,.066,.066],[-.123,.045,.045]],leather);
    b.sphere(.075,leather,0,-.235,.041,{sx:.94,sy:.69,sz:1.62,seg:12,rings:7,rx:.15});
    b.sphere(.074,0x875235,0,-.251,.104,{sy:.46,sz:.94,seg:12,rings:6});
    b.cyl(.071,.067,.023,0x392624,0,-.151,0,{seg:12});
    for(let i=0;i<4;i++)b.box(.066,.008,.012,trim,0,-.164-i*.018,.06+i*.007,{rz:i%2?.12:-.12});
    for(let i=0;i<2;i++)b.slab([[-.068,-.077],[.068,-.077],[.078,.113],[.055,.16],[0,.18],[-.055,.16],[-.078,.113]],.015,i?0xb58654:0x30242a,0,-.3+i*.014,0);
  }else{
    drape(b,[[-.305,.262,.212],[-.28,.262,.212],[-.17,.226,.186],[-.10,.192,.158],[.06,.165,.122]],0xffffff,14);
    drape(b,[[-.288,.293,.238],[-.27,.291,.237]],0xffdeac,14);
  }
  return b.geometry();
}
