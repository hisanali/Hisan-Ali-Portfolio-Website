import * as THREE from "three";
import {place} from "../build.js";
// Approximate placements from opposing July 2024 street panoramas.
// The warning faces west, towards traffic approaching the gate.
export const warning=[-1514.6,635.5];
export const separators=Array.from({length:25},(_,i)=>[-1514.8-i*.032,633+i*1.36]);
export const binSites=[
  [-851,-39.6,.15,1,'black'],[-946,-40.8,-.21,1,'black'],
  [-1045,-21,.78,1,'full'],[-1280,233,-2.3,1,'black'],
  [-1488,416,-2.1,1,'full']
];
export function shadesAndSign(b){
  const black=0x29292a,yellow=0xe2b253;
  for(const [x,z] of separators){
    for(let i=0;i<6;i++) b.cyl('metal',x,i*.135,z,.029,.029,.135,7,i%2?black:yellow);
  }
  const [x,z]=warning;
  for(let i=0;i<6;i++)b.cyl('metal',x,i*.35,z,.041,.041,.35,9,i%2?black:0xfdfbef);
  const triangle=(w,d,c)=>b.quad('plain',[x+w,2.33-w*.56,z+d],[x-w,2.33-w*.56,z+d],
    [x-.005,2.33+w*1.12,z+d],[x+.005,2.33+w*1.12,z+d],c);
  triangle(.62,0,0xc02d27);triangle(.48,-.012,0xfbf8ef);
  for(let i=-12;i<=12;i++){
    const u=i*.024;
    b.face('plain',x+u-.013,x+u+.013,2.13,2.17+.15*Math.exp(-60*u*u),z-.023,black);
  }
  b.flat('pave',-1529,-1515,628,672,.028,0xa49680);
  b.box('metal',-1528.7,-1521.7,2.88,3.07,630,671,0xdad4c2);
  for(let t=630;t<671;t+=.24)b.box('metal',-1521.84,-1521.62,2.56,3.09,t,t+.16,0xd9d4c8);
  for(let t=630;t<=671;t+=4.1){
    b.box('metal',-1528.3,-1528.17,0,2.93,t,t+.1,black);
    b.box('metal',-1528.3,-1521.76,2.75,2.89,t,t+.1,black);
  }
}
// Tapered builders' skip on the gravel opposite the mosque.
export function rubbleSkip(b){
  const c=0xb4976d;
  for(const s of [-1,1]){
    const z=s*.88;
    b.box('metal',-1.79,1.79,1.09,1.18,z-.06,z+.06,c);
    b.box('metal',-1.22,1.22,.06,1.12,z-.04,z+.04,0xa88b65);
    for(let j=0;j<16;j++){
      const w=1.2+j*.037;
      b.box('metal',-w,w,.08+j*.064,.15+j*.064,z-.049,z+.049,c);
      b.box('metal',s*w-.05,s*w+.05,.08+j*.064,.15+j*.064,-.88,.88,c);
    }
    for(const a of [-.96,.96])b.box('metal',a-.06,a+.06,.22,1.11,z-.09,z+.09,0x876346);
  }
  b.box('dark',-1.23,1.23,.04,.52,-.85,.85,0x605548);
  for(let i=0;i<16;i++){
    const x=Math.sin(33*i),z=Math.cos(27*i)*.54;
    b.box('stone',x-.23,x+.23,.5,.8+.36*Math.sin(i*5)**2,z-.17,z+.17,[0xe3ded5,0x8e7867,0xaca597][i%3]);
  }
}

// Three different homes sharing one mapped footprint. Frame runs right to left.
export function villaRow(b,w){
  const box=(a,e,y,t,d,c)=>b.box('wall',a,e,y,t,-d,.01,c);
  for(const [a,e,col,accent] of [[0,19,0xf4f2eb,0xd4cfc7],[19,w,0xefe6d6,0xc2ad89]]){
    const m=(a+e)/2,top=a===0?7.7:8.59;
    box(a,e,0,top,.1,col);
    box(a,e,top-.16,top,.27,accent);
    box(m-1.8,m+1.8,top,top+.68,.14,col);
    for(const x of [a+2.54,e-2.54]){
      box(x-2.26,x+2.26,3.59,top-.22,.38,accent);
      box(x-1.94,x+1.94,3.89,top-.56,.43,col);
      for(const y of [1.12,4.79]){
        b.pane(x-1.27,x+1.27,y,y+1.73,-.46,0,3);
        for(let i=-2;i<=2;i++)box(x+i*.625-.035,x+i*.625+.035,y,y+1.74,.5,0xfef9f1);
        box(x-1.42,x+1.42,y-.11,y,.58,accent);
      }
      if(a===19){
        box(x-2.4,x+2.4,3.71,3.95,1.49,col);
        for(let u=x-2.2;u<x+2.25;u+=.18)b.box('metal',u,u+.025,3.95,4.97,-1.46,-1.42,0x2f3332);
        b.box('metal',x-2.24,x+2.3,4.94,5,-1.5,-1.4,0x2b2728);
        for(const u of [x-2.39,x+2.1])box(u,u+.28,0,top,1.46,col);
        box(x-2.4,x+2.4,top-.42,top,1.47,col);
      }
    }
    box(m-1.06,m+1.06,0,2.68,.32,0x50372b);
    if(a===0){
      box(m-2.8,m+2.8,3.5,7.45,.4,col);
      for(const y of [4.18,6.62])box(m-2.45,m+2.45,y,y+.47,.45,0xab9e89);
      b.pane(m-1.46,m+1.46,4.89,6.2,-.48,0,4);
    }
    if(a===19)for(let i=-1;i<=1;i++)b.pane(m+i*1.02-.41,m+i*1.02+.41,4.74,6.55,-.35,0,4);
    b.box('wall',a,e,0,1.65,-4.89,-4.63,col);
    b.box('stone',a,e,1.65,1.74,-4.95,-4.6,accent);
    for(const [l,r] of [[a+.64,a+4.8],[m-.63,m+.63]]){
      b.box('metal',l,r,0,1.92,-5.04,-4.91,0x322c29);
      for(let y=.12;y<1.9;y+=.26)b.box('metal',l+.09,r-.09,y,y+.17,-5.07,-5.04,a===0?accent:0xd0b784);
    }
    b.flat('pave',a,e,-13,-4.8,.034,0xd5cbbb);
  }
}

export function playCorner(b){
  // The play strip is separated from the driveway by a low kerb.
  b.box('plain',-856,-846.6,0,.055,-31.6,-25.7,0x878958);
  for(const x of [-856,-846.6])b.box('stone',x,x+.12,0,.16,-31.6,-25.7,0xbeb9ac);
  for(const z of [-31.6,-25.7])b.box('stone',-856,-846.5,0,.16,z,z+.12,0xbeb9ac);
  b.box('metal',-835.2,-834.53,0,1.21,-27.4,-27,0x999994);
  // Short striped guards around the utility points on the gravel lots.
  for(const [x,z] of [[-775,-24],[-807,-22],[-882,-62]]){
    b.box('stone',x-.86,x+.86,0,.12,z-.57,z+.57,0xb7b2a6);
    for(const s of [-1,1]){
      for(const u of [-.73,.73])for(let i=0;i<4;i++)
        b.cyl('metal',x+u,.12+i*.15,z+s*.45,.035,.035,.15,7,i%2?0xb33b31:0xeee9dd);
      for(let i=0;i<5;i++)b.box('metal',x-.75+i*.3,x-.45+i*.3,.69,.76,z+s*.45-.035,z+s*.45+.035,i%2?0xeee9dd:0xb33b31);
    }
  }
  // Red slide and swings just inside the two palms.
  const beam=(x,y,z,w,h,d,angle,c)=>b.geo('plain',new THREE.BoxGeometry(w,h,d).rotateX(angle),c,place(x,y,z));
  for(const x of [-851.6,-848.8])for(const side of [-1,1])beam(x,1,-28+side*.48,.07,2.22,.07,side*.45,0x444039);
  b.box('metal',-851.7,-848.7,1.97,2.06,-28.05,-27.96,0x3e4039);
  for(const x of [-851,-849.6]){
    for(const u of [-.2,.2])b.cyl('metal',x+u,.46,-28,.011,.011,1.55,6,0x48433b);
    b.box('plain',x-.25,x+.25,.43,.48,-28.14,-27.86,0x343433);
  }
  beam(-852.38,.7,-28,.7,.09,2.5,.55,0xdc443a);
  for(const dx of [-.33,.33]){
    beam(-852.38+dx,.79,-28,.07,.19,2.5,.55,0xef5540);
    b.cyl('metal',-852.38+dx,0,-26.97,.039,.039,1.54,8,0x596464);
  }
  for(let y=.24;y<1.3;y+=.25)b.box('metal',-852.7,-852.05,y,y+.05,-27.03,-26.92,0x505c58);
}

// Tall cream perimeter opposite Bella. The small rectangular silhouettes in
// the aerial are parking spaces and trailers, not individual warehouse bays.
export function truckCourt(b){
  b.box('wall',-1483.5,-1483.18,0,3.32,888,948,0xd6bd96);
  for(let z=888;z<948;z+=4.6){
    b.box('wall',-1483.69,-1483,0,3.48,z,z+.28,0xe2cdae);
    b.box('stone',-1483.73,-1482.96,3.47,3.55,z-.04,z+.32,0xf4e6d2);
  }
  for(const [z,c] of [[911,0x982821],[932,0xa13026]]){
    b.at(place(-1499,0,z,-Math.PI/2));
    b.box('metal',-1.24,1.24,1.09,1.35,-5.9,5.9,c);
    b.box('metal',-1.24,1.24,1.35,3.5,-5.91,-5.79,c);
    for(const x of [-1.17,1.17]){
      for(let u=-5.8;u<6;u+=1.94)b.box('metal',x-.055,x+.055,1.34,3.31,u,u+.11,0x4d4843);
      for(const u of [-4.2,-3.07,-1.94]){
        b.geo('dark',new THREE.CylinderGeometry(.54,.54,.43,16).rotateZ(Math.PI/2),0x232220,place(x*.88,.54,u));
        b.geo('metal',new THREE.CylinderGeometry(.31,.31,.46,12).rotateZ(Math.PI/2),0x92857a,place(x*.88,.54,u));
      }
      b.box('metal',x*.68-.07,x*.68+.07,0,1.12,3.2,3.34,0x393632);
      for(let u=-5.7;u<5.7;u+=.7)b.box('plain',x*1.068-.008,x*1.068+.008,1.14,1.2,u,u+.34,0xf6c950);
    }
    b.at(null);
  }
}

// Blue freight container set end-on to the road between the two villa drives.
export const containerPalms=[[-1116.67,31],[-1110.85,25],[-1104.73,19]];
export function container(b){
  for(const [x,z] of containerPalms){
    b.at(place(x,0,z,.78));
    b.box('stone',-.94,.94,0,.19,-.94,.94,0xc4bcb0);
    b.box('sand',-.83,.83,.18,.21,-.83,.83,0x938068);
  }
  b.at(place(-1123,0,39,-2.37));
  b.box('metal',-1.22,1.22,.04,2.61,-6,6,0x32496c);
  for(let t=-5.93;t<6;t+=.27)for(const x of [-1.22,1.22])
    b.box('metal',x-.044,x+.044,.13,2.54,t,t+.11,t>2?0x414f64:0x293d60);
  for(const u of [-6,6]){
    const face=Math.sign(u)*.073+u;
    for(const x of [-.66,.66])for(let i=0;i<3;i++)
      b.box('metal',x-.19,x+.19,1.96-i*.085,2.002-i*.085,face-.009,face+.009,0xeae4cc);
    b.box('metal',.51,.82,.66,.89,face-.01,face+.01,0xe6b12b);
    for(const x of [-1.18,-.92,-.23,0,.23,.92,1.18])
      b.box('metal',x-.037,x+.037,.05,2.61,u-.06,u+.06,0x89857b);
    for(const y of [.08,2.55])b.box('metal',-1.24,1.24,y,y+.07,u-.07,u+.07,0x7e513a);
  }
  b.at(null);
}

// Opposing hump notices either side of the gravel entrance, July 2024.
// Do not infer a raised road profile from the signs alone.
export const arkanWarnings=[[-206.5,-36.6],[-195.5,-22.2]];
export function arkanLot(b){
  for(const [i,[x,z]] of arkanWarnings.entries()){
    b.at(place(x,0,z,i?Math.PI/2:-Math.PI/2));
    b.cyl('metal',0,0,0,.045,.045,2.43,10,0xa8a7a2);
    for(const [r,d,c] of [[.53,-.055,0xb5362e],[.413,-.064,0xf7f6ed]]){
      b.quad('plain',[r,2.3-r*.56,d],[-r,2.3-r*.56,d],[-.006,2.3+r*1.12,d],[.006,2.3+r*1.12,d],c);
    }
    for(let j=-10;j<=10;j++)b.face('plain',j*.026-.014,j*.026+.014,2.15,2.2+.15*Math.exp(-j*j*.045),-.075,0x232325);
    b.at(null);
  }
  for(let i=0;i<104;i++){
    const x=-201+Math.sin(i*3.7)*7,z=-58+Math.cos(i*1.3)*10,r=.04+(i%7)*.024;
    b.box('stone',x-r,x+r,0,r*.68,z-r,z+r,[0xcbbea4,0x948472,0xe2dad0][i%3]);
  }
}
