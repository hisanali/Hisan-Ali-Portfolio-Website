// July 2024 roadside details before the bend. Positions are in local metres.
import {place} from '../build.js';
import * as THREE from "three";

const iron=0x494947, ivory=0xd7cfba;
const shades=[[-1000,-18,.91,2.12],[-1013,-8,.87,2.12],[-1047.5,-40.5,Math.PI/4,3.8],[-1086,-16,.77,2.1],[-1090,4,.77,2.1]];
const twinShades=[[-1283,184,.72,3.1],[-1251,154,.84,3.8]];
export function twinDrive(b){
  canopies(b,twinShades);
  for(const [x,z,a,r] of twinShades){
    b.at(place(x,0,z,a));
    b.flat('pave',-r-1,r+1,-4,11,.034,0xc2ae92);
    for(const u of [-r-1,r+1])b.box('stone',u-.09,u+.09,0,.13,-4,11,ivory);
  }
  b.at(null);
}
const garden=[[-1233,124,.77,2.6]];
export function gardenCourt(b){
  canopies(b,garden);
  b.at(place(-1236,0,139,.77));
  for(const u of [-.6,0,.6])b.box('plain',u-.08,u+.08,0,.14,-.52,.52,0x92734d);
  for(let i=0;i<9;i++)b.box('stone',-.78,.78,.14+i*.092,.225+i*.092,-.56,.56,i%2?0xc2ad88:0xd4c097);
  for(const u of [-.42,.42])b.box('metal',u-.02,u+.02,.12,.98,-.57,.57,iron);
  b.at(place(-1221,0,123,.77));
  b.flat('pave',-3,3,-9,5,.032,0xc7b6a0);
  b.at(place(-1221,0,131,.77));
  b.box('metal',-.54,.54,0,1.65,-.32,.32,0xcac8bb);
  b.box('metal',-.56,.56,0,.32,-.35,.35,0x998f82);
  b.box('metal',-.03,.03,.35,1.62,.32,.34,iron);
  b.at(null);
}
const rose=[[-1158,56,.89,2.7],[-1165,67,.89,2.9]];
const sideShade=[[-1448,338,.73,2.35]];
export function gravelCourt(b){
  canopies(b,sideShade);
  b.at(place(-1413,0,305,.71));
  b.flat('pave',-6,6,-6,5,.035,0xd6c4aa);
  b.at(null);
  for(const [x,z] of [[-1408,301],[-1406,305],[-1418,310],[-1435,333],[-1433,336],[-1370,368]]){
    for(let i=0;i<5;i++){
      const a=i*2.4;
      b.geo('plain',new THREE.IcosahedronGeometry(.49,1),i%2?0x85814a:0x706d3a,
        place(x+.47*Math.sin(a),.46+.29*Math.sin(i),z+.48*Math.cos(a)));
    }
  }
  b.at(place(-1419,0,312,.72));
  for(let i=0;i<4;i++)for(let j=0;j<=i;j++)
    b.box('stone',i*.48,i*.48+.45,j*.16,j*.16+.15,0,.52,i%2?0xb69d86:0x949088);
  b.at(null);
}
const longRoof=[[-1375,279,.686,9.4]];
export const shadeFeet=[...sideShade,...longRoof,...shades,...rose,...garden,...twinShades].flatMap(([x,z,a,r])=>[-r,r].flatMap(u=>
  [-2.7,2.7].map(v=>[x+u*Math.cos(a)+v*Math.sin(a),z-u*Math.sin(a)+v*Math.cos(a)])));

export function roseShades(b){canopies(b,rose);b.at(null)}
export function roseBush(b){
  b.at(null);
  const foliage=new THREE.IcosahedronGeometry(.81,1);
  const cluster=new THREE.IcosahedronGeometry(.22,0);
  for(let i=0;i<6;i++){
    const x=-1137+i*.38,z=109-i*.32,y=.65+i*.34;
    b.geo('plain',foliage.clone(),i%2?0x68733c:0x47582b,place(x,y,z));
    for(let j=0;j<5;j++){
      const a=i*3+j*1.25;
      b.geo('plain',cluster.clone(),j%2?0xaf285d:0xd75484,place(x+.64*Math.cos(a)-.2,y+.62*Math.sin(a),z-.45));
    }
  }
}
function canopies(b,shades){
  for(const [x,z,a,r] of shades){
    b.at(place(x,0,z,a));
    for(const u of [-r,r]){
      for(const v of [-2.7,2.7])b.cyl('metal',u,0,v,.045,.045,2.55,8,ivory);
      b.box('metal',u-.05,u+.05,2.45,2.56,-2.85,2.85,ivory);
    }
    for(let j=0;j<10;j++){
      const p=(k,z)=>[(k-5)*(r+.18)/5,2.54+(r>3?.86:.43)*Math.sin(k*Math.PI/10),z];
      b.quad('fabric',p(j,2.88),p(j+1,2.88),p(j+1,-2.88),p(j,-2.88),0xc8bda2);
    }
  }
}
export function bendDetails(b){
  canopies(b,shades);
  // Weathered collection container. Lettering is too small to resolve.
  b.at(place(-1010,0,-62,Math.PI));
  b.box('metal',-.8,.8,.08,1.8,-.58,.58,0x688695);
  b.box('metal',-.81,.81,.05,.18,-.6,.6,iron);
  b.box('metal',-.58,.58,.35,1.25,-.61,-.58,0x96a5a0);
  b.face('plain',-.36,.36,1.39,1.62,-.61,0x29373c);
  for(let i=0;i<16;i++){
    const x=Math.sin(i*6.9)*.49,y=.39+.1*Math.cos(i*4)+.02*i;
    b.face('plain',x,x+.06,y,y+.085,-.63,0x825737);
  }
  // Low trailer with two loading ramps, drawbar and tandem axle.
  b.at(place(-1003.5,0,-69));
  b.box('metal',-2.5,2.5,.41,.54,-1,1,iron);
  for(let i=0;i<8;i++)b.box('wood',-2.45,2.45,.54,.58,-.98+i*.25,-.75+i*.25,0x958970);
  b.box('metal',-3.75,-2.45,.39,.48,-.07,.07,iron);
  for(const s of [-1,1]){
    for(const x of [.46,1.24]){
      for(const [r,z,c] of [[.34,1,0x272724],[.17,1.12,0x85857c]])
        b.geo('metal',new THREE.CylinderGeometry(r,r,.19,14).rotateX(Math.PI/2),c,place(-1003.5+x,.34,-69+s*z));
    }
    for(const z of [.42,.94])b.box('metal',2.41,2.49,.52,2.09,s*z-.03,s*z+.03,iron);
    for(let i=0;i<6;i++)b.box('metal',2.42,2.48,.68+i*.26,.73+i*.26,s*.68-.26,s*.68+.26,iron);
  }
  b.at(null);
  b.box('plain',-989.5,-979.5,.01,.06,-33,-25,0x718454);
  for(const z of [-33,-25]){
    for(let x=-989.5;x<=-979.5;x+=.25)b.box('metal',x,x+.024,.04,.7,z,z+.025,0x32513b);
    b.box('metal',-989.5,-979.5,.66,.72,z,z+.05,0x385842);
  }
  for(const x of [-989.5,-979.5]){
    for(let z=-33;z<=-25;z+=.25)b.box('metal',x,x+.024,.04,.7,z,z+.025,0x32513b);
    b.box('metal',x,x+.05,.66,.72,-33,-25,0x385842);
  }
  for(const x of [-987,-984]){
    for(const s of [-1,1])b.geo('metal',new THREE.BoxGeometry(.05,2.4,.05).rotateX(s*.36),ivory,place(x,1.18,-29+s*.42));
  }
  b.box('metal',-987.1,-983.9,2.26,2.32,-29.04,-28.96,ivory);
  for(const x of [-986.3,-984.8]){
    for(const u of [-.2,.2])b.cyl('metal',x+u,.51,-29,.012,.012,1.77,6,iron);
    b.box('plain',x-.25,x+.25,.47,.53,-29.14,-28.86,0x333b38);
  }
  b.geo('plain',new THREE.BoxGeometry(.74,.14,3).rotateX(-.52),0xe3e2d9,place(-982.5,.85,-29));
  for(const x of [-982.82,-982.18])b.cyl('metal',x,0,-27.71,.035,.035,1.62,7,iron);
  for(let y=.24;y<1.6;y+=.27)b.box('metal',-982.82,-982.18,y,y+.04,-27.76,-27.66,iron);
}

// White cage-body lorry between the ochre villa and the double porch.
export function villaTruck(b){
  const white=0xecebe3,steel=0xbabbb5,black=0x29292b;
  b.at(null);
  for(let i=0;i<8;i++){
    const a=i*2.4;
    b.geo('plain',new THREE.IcosahedronGeometry(.67,1),i%2?0x828343:0x717336,
      place(-1328+.64*Math.sin(a),.52+.28*Math.sin(i),225+.65*Math.cos(a)));
  }
  b.at(place(-1309,0,211,Math.PI*.75));
  b.box('metal',-.82,.82,.48,.89,-4.7,4.5,black);
  b.box('metal',-1.13,1.13,.94,1.14,-4.78,2.38,steel);
  b.box('metal',-1.08,1.08,.72,2.83,2.53,4.6,white);
  b.box('plain',-1.02,1.02,1.71,2.66,2.51,4.62,0x364249);
  b.box('metal',-1.12,1.12,.52,.79,4.53,4.74,steel);
  b.box('metal',-.62,.62,.86,1.38,4.6,4.65,black);
  for(const s of [-1,1]){
    const x=s*1.08;
    b.box('metal',x-.06,x+.06,1.1,1.61,-4.78,2.34,white);
    b.box('plain',x-.018,x+.018,1.75,2.6,2.98,4.47,0x39454a);
    b.box('metal',x-.08,x+.08,1.95,2.38,4.39,4.55,black);
    b.box('plain',s*.85-.16,s*.85+.16,.91,1.15,4.6,4.67,0xfff5d2);
    for(let i=0;i<=20;i++){
      const z=-4.73+i*.35;
      b.box('metal',x-.036,x+.036,1.6,3.19,z-.03,z+.03,steel);
    }
    for(const y of [1.7,2.45,2.94,3.16])b.box('metal',x-.04,x+.04,y,y+.047,-4.76,2.32,white);
    for(const z of [-3.14,3.52]){
      for(const [r,d,col] of [[.48,1,black],[.26,1.028,steel],[.13,1.05,iron]])
        b.geo('plain',new THREE.CylinderGeometry(r,r,.29,20).rotateZ(Math.PI/2),col,place(s*d,.48,z));
    }
  }
  for(const z of [-4.73,2.27]){
    b.box('metal',-1.1,1.1,1.1,1.62,z-.035,z+.035,white);
    for(const y of [1.7,2.45,2.94,3.16])b.box('metal',-1.1,1.1,y,y+.05,z-.03,z+.03,steel);
  }
  b.at(null);
}

// Corrugated carport outside the cream compound, facing the open gravel.
export function longCanopy(b){
  const [x,z,a,r]=longRoof[0];
  b.at(place(x,0,z,a));
  for(const u of [-r,r])for(const v of [-2.7,2.7])b.cyl('metal',u,0,v,.065,.065,2.87,8,iron);
  for(const v of [-2.7,2.7])b.box('metal',-r,r,2.69,2.86,v-.06,v+.06,iron);
  b.box('metal',-r-.24,r+.24,2.86,2.96,-3,3,0xd5d1c3);
  for(let u=-r;u<r;u+=.24)b.box('metal',u,u+.065,2.95,3.025,-3,3,0xb4b2a7);
  b.box('metal',-r-.24,r+.24,2.64,3.04,2.99,3.05,0xe1ded3);
  for(let u=-r;u<r;u+=.24)b.box('metal',u,u+.04,2.64,3.04,3.05,3.08,0xada995);
  b.flat('pave',-r,r,-3,3,.035,0xbcb2a1);
  b.at(place(-1364,0,276,a));
  b.box('metal',-.5,.5,0,1.48,-.29,.29,0xc7c8bf);
  b.box('metal',-.54,.54,0,.24,-.31,.31,0xa39b8b);
  b.box('metal',-.014,.014,.29,1.42,.29,.31,iron);
  b.at(null);
}
