// The survey positions are mapped. Gravel, aggregate and steelwork are reconstructed.
import * as THREE from 'three';
import {place,rng} from '../build.js';
import {CODE,F,RISE} from '../surface.js';
import {near,solid} from './ground.js';

export const loose=(kind,surface)=>surface==='unpaved'||(!surface&&kind==='track');
export const roadKey=(w,earth)=>(earth?'unsealed':'tarmac')+Math.round(w*10);
export function roadMaterial(W,w,earth){
  const key=roadKey(w,earth);
  if(W.m[key])return;
  const base=earth?'sand':'road';
  F[key]=F[base];RISE[key]=RISE[base];
  // m.y is the signed transverse distance in metres. Vary the boundary in
  // world space so two neighbouring road segments share a weathering pattern.
  CODE[key]=CODE[base]+`
    float coarse=texture2D(dt,vW.xz*.113).r;
    float fines=texture2D(dt,vW.zx*.491).b;
    float edge=${w.toFixed(2)}-abs(m.y)+(coarse-.5)*.65+(fines-.5)*.18;
    float distView=length(vViewPosition);
    float wander=(coarse-.5)*.26;
    float axle=abs(abs(m.y+wander)-${earth?'.83':(w*.5).toFixed(2)});
    float rut=1.-smoothstep(.06,.43,abs(axle-${earth?'0.':'.82'}));
    float dustEdge=1.-smoothstep(-.22,1.24,edge);
    vec3 grit=vec3(.46,.36,.255)*(.77+.44*coarse)*(.78+.46*fines);
    ${earth?`
      diffuseColor.rgb*=.88+.16*coarse-.21*rut;
      diffuseColor.rgb=mix(diffuseColor.rgb,grit,.19+.25*dustEdge);
      roughSwing=.04;
    `:`
      diffuseColor.rgb*=vec3(.55,.61,.70)*(.96+.09*coarse-.12*rut);
      diffuseColor.rgb=mix(diffuseColor.rgb,grit,.67*dustEdge+.08*fines);
    `}
    if(distView<32.&&${earth?'true':'edge<.68'}){
      vec2 q=vW.xz*13., r=RH(floor(q));
      vec2 dp=(fract(q)-.5+(r-.5)*.46)*vec2(1.05,1.44);
      float s=length(dp);
      float chip=(1.-smoothstep(.09,.19,s))*step(.56,r.y)*(1.-smoothstep(9.,32.,distView));
      diffuseColor.rgb*=1.+chip*(r.x-.52+dp.x*1.9);
    }`;
  W.m[key]=W.M({map:W.m[base].map,roughness:earth?1:.94},{wet:1,d:key,noCast:1});
}

// Clusters stay clear of junctions and walls. Each small stone shares the
// static tile mesh. The number of draw calls is independent of stone count.
export function shoulder(b,x,z,X,Z,w){
  const l=Math.hypot(X-x,Z-z),dx=(X-x)/l,dz=(Z-z)/l;
  const r=rng(Math.round(41*x+719*z));
  for(let t=r.r(1,8);t<l;t+=r.r(7,20)){
    const d=(w+r.r(.64,2.3))*(r()>.5?1:-1);
    const u=x+dx*t-dz*d,v=z+dz*t+dx*d;
    if(near(u,v).d<.58||solid(u,.3,v))continue;
    for(let j=0;j<5;j++){
      const a=t+r.r(-.46,.46),c=d+r.r(-.3,.3),s=r.r(.034,.114),y=s*r.r(.39,.86);
      const A=[a-s,.001,c],B=[a,.001,c+s*.76],C=[a+s,.001,c],D=[a,.001,c-s*.84];
      const top=[a+s*.21,y,c-.08*s],col=r.pick([0xb09b7d,0x93806a,0xd6c3a7,0x827363]);
      for(const [p,q] of [[A,B],[B,C],[C,D],[D,A]])b.quad('wall',top,p,q,q,col);
    }
  }
}

function bar(b,a,c,r,col){
  const vec=new THREE.Vector3(...c).sub(new THREE.Vector3(...a));
  const length=vec.length();
  if(length<.001)return;
  const g=new THREE.CylinderGeometry(r,r,length,5,1,true);
  g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),vec.normalize()));
  g.translate(...a.map((v,i)=>(v+c[i])/2));
  b.geo('metal',g,col);
}
const steel=0x797b77;
const tiers=[16,20,24];
export function tower(b,[x,z]){
  b.at(place(x,0,z));
  const levels=[[0,3],[4,2.44],[8,1.76],[12,1.1],[16,.85],[20,.69],[24,.52],[27,.12]];
  for(let j=1;j<levels.length;j++){
    const [a,r]=levels[j-1],[c,R]=levels[j];
    for(const k of [-1,1])for(const s of [-1,1]){
      const A=[k*r,a,s*r],B=[k*R,c,s*R];
      if(j===1)b.box('wall',A[0]-.42,A[0]+.42,0,.65,A[2]-.42,A[2]+.42,0xbcb4a6);
      bar(b,A,B,.106,steel);
      const other=k===s?[-k*R,c,s*R]:[k*R,c,-s*R];
      bar(b,B,other,.065,steel);
      bar(b,A,other,.049,steel);
      bar(b,[other[0]*r/R,a,other[2]*r/R],B,.049,steel);
    }
  }
  for(const y of tiers)for(const s of [-1,1]){
    bar(b,[0,y,0],[s*5.2,y,0],.11,steel);
    bar(b,[0,y+2.2,0],[s*5.2,y,0],.08,steel);
    b.cyl('metal',s*5,y-1,0,.135,.135,1,8,0x494f4b);
  }
}
export function wire(b,[a,c,start,end]){
  b.at(null);
  const sag=Math.min(7,Math.hypot(a[0]-c[0],a[1]-c[1])*.022);
  for(const y of tiers)for(const s of [-1,1]){
    const at=t=>[a[0]+(c[0]-a[0])*t+s*5,y-1-sag*4*t*(1-t),a[1]+(c[1]-a[1])*t];
    for(let j=0;j<3;j++)bar(b,at(start+(end-start)*j/3),at(start+(end-start)*(j+1)/3),.032,0x484843);
  }
}

export function roadsideItem(b,[kind,x,z]){
  const lane=near(x,z).s;
  const yaw=lane?Math.atan2(lane.b[0]-lane.a[0],lane.b[1]-lane.a[1]):0;
  b.at(place(x,0,z,yaw));
  if(kind==='block'){
    b.box('wall',-.64,.64,0,.54,-.29,.29,0xb3aaa0);
    b.box('wall',-.57,.57,.54,.64,-.22,.22,0xc8bfb6);
    for(const t of [-.42,.42])b.box('metal',t-.1,t+.1,.29,.42,-.302,.302,0x993632);
    return;
  }
  b.cyl('metal',0,0,0,.057,.046,2.23,10,steel);
  if(kind==='limit60')for(let i=0;i<4;i++)b.cyl('metal',0,i*.46,0,.063,.063,.23,10,0x161616);
  for(const [radius,depth,col] of [[.37,.05,0xa92921],[.306,.061,0xf3f1e9]]){
    const disc=new THREE.CylinderGeometry(radius,radius,depth,36).rotateX(Math.PI/2);
    b.geo('wall',disc,col,place(0,2.24,0));
  }
  const segments=[[-1,1,1,1],[1,1,1,0],[1,0,1,-1],[-1,-1,1,-1],[-1,0,-1,-1],[-1,1,-1,0],[-1,0,1,0]];
  for(const side of [-1,1])for(const digit of [-1,1]){
    for(const i of digit<0?(kind==='limit60'?[0,5,6,4,3,2]:[0,1,6,4,3]):[0,1,2,3,4,5]){
      const [a,c,d,e]=segments[i],X=t=>side*(digit*.094+t*.058),Y=t=>2.24+t*.128;
      b.box('metal',Math.min(X(a),X(d))-.016,Math.max(X(a),X(d))+.016,Math.min(Y(c),Y(e))-.016,Math.max(Y(c),Y(e))+.016,side*.039-.006,side*.039+.006,0x1b1b1b);
    }
  }
}

// Low roadside distribution runs are separate from the high-voltage network.
export function distributionPole(b,[[x,z],next]){
  b.at(place(x,0,z));
  b.cyl('wall',0,0,0,.16,.103,8.25,10,0x877663);
  for(let i=0;i<5;i++){
    const h=8.06-i*.32;
    b.box('metal',-.23,.23,h-.035,h+.035,-.09,.09,0x444341);
    b.cyl('metal',.18,h,.02,.066,.064,.12,7,0x322e28);
    if(!next)continue;
    const point=t=>[.18+t*(next[0]-x),h+.1-3*t*(1-t),.02+t*(next[1]-z)];
    for(let k=0;k<8;k++)bar(b,point(k/8),point((k+1)/8),.016,0x312f2b);
  }
}
