import {stationParking} from './fuel-stations.js';
import {salGrand} from './salalah-grand.js';
import {bilad} from './bilad.js';
import {quplaza} from './qurum-complex.js';
import {mom} from './mall-muscat.js';
import {bahja} from './bahja.js';
import {forecourt} from './city-blocks.js';
import {showroomParking} from './shop-rows.js?v=24';
import {bellaPlans} from './bella-plans.js?v=24';
import { localParking } from './mabellah.js?v=3';
import { plans } from './muscat-plans.js?v=2';
import {parkingRows} from './forecourts.js?v=24';
import {retailPlans} from './retail-plans.js?v=24';
import { gobraCars } from './gobra-block.js?v=41';
const regionalParking=Object.values(retailPlans).map(p=>{
  const [a,b,c,d]=p.ring,L=Math.hypot(c-a,d-b),dx=(c-a)/L,dz=(d-b)/L;
  const cars=parkingRows(p).filter(q=>q.taken).map(q=>{
    const t=q.d+0.12*Math.sin(q.seed),dir=q.seed%4?1:-1;
    return [p.x+a+dx*q.u+dz*t,p.z+b+dz*q.u-dx*t,dir*(q.across?dx:dz),dir*(q.across?dz:-dx),q.seed];
  });
  return {x:p.x,z:p.z,cars};
});
regionalParking.push(...stationParking);
regionalParking.push(bahja,mom,quplaza,bilad,salGrand);
regionalParking.push({x:forecourt.x,z:forecourt.z,cars:forecourt.stalls.flatMap(([x,z],i)=>{
  const dir=i%4?1:-1;
  return (i*17)%13<6?[[forecourt.x+x,forecourt.z+z,.587*dir,-.81*dir,i*19]]:[];
})});
regionalParking.push(...Object.values(bellaPlans).map(showroomParking));
// Parallel parking along the harbour kerb, outside the travel lanes.
regionalParking.push({x:265614.52,z:-237845.44,cars:[
  [-41,-27.5,.93,.368,5],[-21,-21,.96,.28,12],[-14,-19.2,.98,.2,4],
  [8,-15.3,.995,.1,3],[15,-14.6,.995,.1,7],[29,-13.9,1,0,2],[36,-13.9,1,0,6],[47,-13.9,1,0,9]
].map(([x,z,...car])=>[265614.52+x,-237845.44+z,...car])});
regionalParking.push({...plans.gobra,cars:gobraCars});
// East lot by Gobra, two short rows and the rear parking strip.
regionalParking.push({...plans.gobra,cars:[
  [24,-7],[26.9,-7],[32.7,-7],[26.9,-1],[29.8,-1],[32.7,-1],
  [21,11],[26.8,11],[32.6,11],[35.5,11],[41.3,11],[47.1,11]
].map(([x,z],i)=>[plans.gobra.x+x,plans.gobra.z+z,.083,i%3?1:-1,11+i*31])});
regionalParking.push({...plans.mabellah,cars:localParking(plans.mabellah)});
// Cars visible in the forecourt on the west side by the castle.
// Occupancy is illustrative. Offsets are relative to the castle pin.
regionalParking.push({x:366982,z:-119020.7,cars:[
  [-23,-11,-.23,-.973,13],[-19,-14,.23,.973,42]
].map(([x,z,...car])=>[366982+x,-119020.7+z,...car])});
// Supplemental geometry from OpenStreetMap. All offsets in the files are
// decimetres from the same z12 origin used by the base building tiles.
import * as THREE from '/evermile/vendor/three.module.js';
import { tileOrigin, worldToTile } from './geo.js?v=12';

const PLAN_VERT = `
attribute vec4 wall;
attribute vec2 info;
uniform sampler2D uShadow;
uniform vec4 uSUv;
uniform float uTile, uShadowAmt;
varying vec3 vRel, vN;
varying vec4 vWall, vInfo;
varying vec2 vHalf, vSunXZ;
void main() {
  vec4 mv = modelViewMatrix * vec4(position,1.0);
  gl_Position = projectionMatrix * mv;
  vRel = transpose(mat3(viewMatrix)) * mv.xyz;
  vN = normal;
  vWall = wall;
  vHalf = vec2(20000.0);
  vSunXZ = vec2(0.0);
  float lit = texture2D(uShadow, (clamp(uSUv.xy + position.xz / uTile * uSUv.zw, 0.0, 1.0) * 256.0 + 1.5) / 259.0).r;
  vInfo = vec4(mix(1.0,lit,uShadowAmt),info.x,length(mv.xyz),info.y);
}`;

// Replace only matched instances. A single dynamic mesh per nearby tile
// carries the concave roof, returns and parapet, using the regular wall shader.
export function updatePlans(built, t, plans, x, z) {
  if (!plans || !t.ground) return;
  if (t.planGround === t.ground && Math.hypot(x-t.planX,z-t.planZ) < 180) return;
  t.planX=x; t.planZ=z; t.planGround=t.ground;
  if (!t.detail) {
    const mat = new THREE.ShaderMaterial({ vertexShader: PLAN_VERT,
      fragmentShader: t.boxes.material.fragmentShader, uniforms: t.boxes.material.uniforms, side: THREE.DoubleSide });
    t.detail = new THREE.Mesh(new THREE.BufferGeometry(),mat);
    built._put(t.detail,t.ox,t.oz,built.group);
    t.detailShade = new THREE.Mesh(t.detail.geometry,built.planShade);
    t.detailShade.renderOrder = 5;
    t.detailShade.frustumCulled = false;
    built._put(t.detailShade,t.ox,t.oz,built.streets);
    t.meshes.push(t.detail,t.detailShade);
  }
  t.planPads = new Map();
  const pos=[], nor=[], wall=[], info=[], idx=[];
  for (const [key,ring] of plans) {
    const j=Number(key), k=j*4;
    if (!t.dim[k]) continue; // e.g. modelled landmark
    t.low[j]=Math.abs(t.low[j]);
    if ((t.pos[k]-x)**2+(t.pos[k+2]-z)**2 > 1050**2) continue;
    const points=[];
    for (let i=0;i<ring.length;i+=2) points.push(new THREE.Vector2(ring[i]/10,ring[i+1]/10));
    if (!THREE.ShapeUtils.isClockWise(points)) points.reverse();
    const tris=THREE.ShapeUtils.triangulateShape(points,[]);
    if (!tris.length) continue;
    const base=t.pos[k+1], h=t.dim[k+2], seed=t.dim[k+3]%256/256, kind=Math.floor(t.dim[k+3]/256);
    const depth=Math.max(t.low[j],2+0.3*(t.dim[k]+t.dim[k+1]));
    t.low[j]=-depth;
    // A triangle incircle stays inside even a deeply concave mapped roof.
    // Reserve a clear margin for the parapet around a small service room.
    let pad=null, clearance=2.35;
    if ((kind===0 || kind===2) && h>3) for (const tri of tris) {
      const [a,b,c]=tri.map(i=>points[i]);
      const A=b.distanceTo(c), B=c.distanceTo(a), C=a.distanceTo(b), perimeter=A+B+C;
      const r=Math.abs((b.x-a.x)*(c.y-a.y)-(b.y-a.y)*(c.x-a.x))/perimeter;
      if (r<=clearance) continue;
      clearance=r;
      pad={x:(A*a.x+B*b.x+C*c.x)/perimeter,z:(A*a.y+B*b.y+C*c.y)/perimeter};
    }
    if(pad) t.planPads.set(k,pad);
    const start=pos.length/3;
    for (const p of points) {
      pos.push(p.x,base+h,p.y); nor.push(0,1,0);
      wall.push(p.x-(pad?.x??0),p.y-(pad?.z??0),h,seed); info.push(kind,pad?-1:0);
    }
    for (const tri of tris) for (const i of tri) idx.push(start+i);
    const parapet=kind<3 ? 0.56 : 0;
    for (let i=0;i<points.length;i++) {
      const a=points[i], b=points[(i+1)%points.length], len=a.distanceTo(b);
      if (len<0.05) continue;
      const nx=(a.y-b.y)/len, nz=(b.x-a.x)/len;
      const quad=(lower,upper,offset,top,trim)=>{
        const v=pos.length/3;
        for (const p of [a,b,b,a]) {
          const high=pos.length/3-v>=2, y=high?upper:lower, d=high?top:offset;
          pos.push(p.x+nx*d,base+y,p.y+nz*d);
          if (offset===top) nor.push(nx,0,nz); else nor.push(0,1,0);
          wall.push((p===a?-0.5:0.5)*len,y,h,seed);
          info.push(trim?5:kind,len/2);
        }
        idx.push(v,v+1,v+2,v,v+2,v+3);
      };
      quad(-depth,h,0,0,false);
      if (parapet) {
        quad(h,h+parapet,0,0,true);
        quad(h+parapet,h+parapet,0,-0.20,true);
        quad(h-0.34,h-0.15,0.13,0.13,true);
        quad(h-0.15,h-0.15,0.13,0,true);
      }
    }
  }
  const g=new THREE.BufferGeometry();
  for (const [name,values,size] of [['position',pos,3],['normal',nor,3],['wall',wall,4],['info',info,2]])
    g.setAttribute(name,new THREE.Float32BufferAttribute(values,size));
  g.setIndex(idx);
  t.detail.geometry.dispose(); t.detail.geometry=t.detailShade.geometry=g;
  // Refresh the old rectangular ground paint as soon as the plans arrive.
  for (const level of built.levels) if (level.i<5 && built._touches(level,t)) level.dirty=true;
  t.iLow.needsUpdate=true;
  t.roofGround=null; t.trimGround=null;
}

const VERT = `
attribute vec3 paint;
varying vec3 vColour;
varying vec4 foliage;
uniform vec3 uSun, uSunColor, uSkyColor, uMoon;
uniform float uLights;
void main() {
  vec4 mv = modelViewMatrix * instanceMatrix * vec4(position,1.0);
  vec3 n = normalize(mat3(instanceMatrix) * normal);
  vec3 light = uSunColor*max(dot(n,uSun),0.0) + uSkyColor*(0.72+0.28*n.y) + uMoon*0.5;
  vec3 colour = paint.x < 0.0 ? instanceColor : paint;
  vColour = colour*light;
  foliage=vec4(position,paint.g>paint.r*1.35 && paint.g>paint.b*1.3 ? 1.0 : 0.0);
  if (paint.r > 1.0) vColour += paint*uLights*1.7;
  gl_Position = projectionMatrix*mv;
}`;
const FRAG = `
varying vec3 vColour;
varying vec4 foliage;
void main() {
  vec3 c=vColour;
  if(foliage.w>0.5) {
    vec3 q=floor(foliage.xyz*6.0);
    float leaf=fract(sin(dot(q,vec3(37.1,81.9,19.2)))*4531.9);
    c*=mix(0.57,1.31,leaf);
  }
  gl_FragColor = vec4(c,1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

// Combine each prototype up front; the individual wheels and fronds do not
// incur separate draw calls. Local +x is the direction of travel.
function prototype(type) {
  const pos=[], nor=[], paint=[];
  function add(shape,colour,x,y,z,rz=0) {
    const g=shape.index?shape.toNonIndexed():shape;
    g.rotateZ(rz); g.translate(x,y,z);
    pos.push(...g.attributes.position.array); nor.push(...g.attributes.normal.array);
    for (let i=0;i<g.attributes.position.count;i++) paint.push(...colour);
  }
  const box=(x,y,z,l,h,w,c)=>add(new THREE.BoxGeometry(l,h,w),c,x,y,z);
  if(type==='parkSedan'||type==='parkSUV'){
    const suv=type==='parkSUV',r=suv?.36:.32,h=suv?1.73:1.45;
    const body=[-1,0,0],rubber=[.013,.014,.017],silver=[.42,.43,.45],glass=[.024,.039,.058];
    // Elliptical cross sections taper the bumpers, shoulders and windscreen.
    function hull(rows,color){
      const pts=[],idx=[],N=24;
      for(const [y,x,l,w] of rows){
        const k=pts.length/3;
        for(let j=0;j<N;j++){
          const t=j*2*Math.PI/N,curve=v=>Math.sign(v)*Math.pow(Math.abs(v),.36);
          pts.push(x+l*curve(Math.cos(t)),y,w*curve(Math.sin(t)));
          if(k){const a=k+j,b=k+(j+1)%N;idx.push(a-N,a,b,b,b-N,a-N);}
        }
      }
      const g=new THREE.BufferGeometry();
      g.setAttribute('position',new THREE.Float32BufferAttribute(pts,3));g.setIndex(idx);g.computeVertexNormals();add(g,color,0,0,0);
    }
    hull([[.21,0,2.06,.78],[.34,0,2.28,.91],[.68,0,2.32,.94],[.87,-.04,2.23,.9],[1,-.37,1.84,.87],[1.02,-.37,.01,.01]],body);
    hull([[.98,-.36,1.8,.88],[h-.1,-.44,suv?1.45:1.1,.75],[h-.04,-.44,suv?1.35:1,.72]],glass);
    hull([[h-.06,-.44,suv?1.36:1.04,.73],[h,-.44,suv?1.23:.88,.64],[h+.025,-.44,.01,.01]],body);
    for(const side of [-1,1]){
      box(-.37,1.005,side*.877,3.1,.025,.024,silver);
      box(.94,1.09,side*.945,.19,.115,.215,body);
      box(-.36,(h+.94)/2,side*.807,.09,h-1,.045,rubber);
      for(const x of [-1.17,.03])box(x,.865,side*.917,.18,.035,.04,silver);
      for(const x of [-1.47,1.45]){
        for(const [radius,z,c] of [[r,.88,rubber],[r*.68,1,silver],[r*.56,1.01,rubber],[r*.2,1.028,silver]])
          add(new THREE.CylinderGeometry(radius,radius,z===.88?.245:.018,20).rotateX(Math.PI/2),c,x,r,side*z);
        for(let j=0;j<5;j++)add(new THREE.BoxGeometry(.021,r*1.24,.014),silver,x,r,side*1.026,j*Math.PI/5);
      }
      box(-2.275,.735,side*.592,.08,.133,.48,[.67,.008,.014]);
      box(-2.31,.755,side*.55,.025,.034,.31,[1.01,.22,.13]);
      box(2.247,.72,side*.6,.085,.124,.46,[1.07,.99,.89]);
    }
    box(2.299,.55,0,.065,.25,.92,rubber);
    for(const sign of [-1,1])box(sign*2.332,.57,0,.034,.145,.465,[.96,.52,.029]);
    box(-2.285,.336,0,.067,.1,1.48,rubber);
  } else if (type==='car' || type==='suv') {
    const tall=type==='suv', body=[-1,0,0], glass=[0.025,0.046,0.064], tyre=[0.016,0.014,0.012];
    const h=tall?1.74:1.42, r=tall?0.37:0.32;
    box(0,0.64,0,4.55,0.66,1.86,body);
    box(1.49,0.94,0,1.36,0.15,1.8,body);
    box(-0.32,0.99,0,tall?3.55:2.88,0.16,1.8,body);
    const cabin=new THREE.BoxGeometry(tall?3.56:2.92,h-1,1.78);
    const p=cabin.attributes.position;
    for(let i=0;i<p.count;i++) if(p.getY(i)>0) p.setXYZ(i,p.getX(i)*(tall?0.76:0.65)-0.12,p.getY(i),p.getZ(i)*0.88);
    cabin.computeVertexNormals();
    add(cabin,glass,-0.33,(h+1)/2,0);
    box(-0.45,h,0,tall?2.78:1.95,0.09,1.61,body);
    for(const side of [-1,1]) {
      box(2.27,0.79,0.61*side,0.04,0.17,0.49,[1.2,1.09,0.8]);
      box(-2.27,0.77,0.64*side,0.04,0.21,0.44,[1.1,0.012,0.005]);
      for(const axle of [-1.44,1.44])
        add(new THREE.CylinderGeometry(r,r,0.22,10).rotateX(Math.PI/2),tyre,axle,r,side*0.87);
    }
    box(2.29,0.60,0,0.05,0.23,0.92,tyre);
    box(-2.29,0.56,0,0.04,0.13,0.44,[0.92,0.55,0.07]);
  } else if(type==='shade') {
    const shade=new THREE.PlaneGeometry(1,1).rotateX(-Math.PI/2);
    add(shade,[0,0,0],0,0,0);
  } else if(type==='palm') {
    add(new THREE.CylinderGeometry(0.16,0.26,6.2,7),[0.23,0.14,0.08],0,3.1,0);
    for(let i=0;i<22;i++) {
      const a=i*2.4, reach=1.6+1.5*(i%5)/4, rise=2.6-i*0.17;
      const verts=[];
      const point=(t,w)=>[Math.cos(a)*reach*t-Math.sin(a)*w,6.1+rise*t+3.9*t*(1-t)-Math.abs(w)*0.58,Math.sin(a)*reach*t+Math.cos(a)*w];
      for(let j=0;j<6;j++) {
        const t=j/6,u=(j+1)/6;
        for(const side of [-1,1]){
          const w=side*0.38*Math.sin(Math.PI*u);
          verts.push(...point(t,0),...point(u,0),...point(u,w),...point(t,0),...point(u,w),...point(t,side*0.34*Math.sin(Math.PI*t)));
        }
      }
      const f=new THREE.BufferGeometry(); f.setAttribute('position',new THREE.Float32BufferAttribute(verts,3)); f.computeVertexNormals();
      add(f,[0.07+i*0.002,0.18-i*0.004,0.032],0,0,0);
    }
  } else if(type==='tree') {
    add(new THREE.CylinderGeometry(0.13,0.25,3.6,6),[0.17,0.11,0.06],0,1.8,0);
    for(let i=0;i<8;i++) {
      const crown=new THREE.IcosahedronGeometry(1.29,1);
      const v=crown.attributes.position;
      for(let j=0;j<v.count;j++){
        const x=v.getX(j),y=v.getY(j),z=v.getZ(j);
        const scale=1+0.23*Math.sin(7*x+4*z+i)*Math.cos(5*y+i);
        v.setXYZ(j,x*scale,y*scale*0.86,z*scale);
      }
      const radius=i<6?1.36:0.51;
      add(crown,[0.037+i*0.004,0.065+i*0.007,0.028],Math.cos(i*2.4)*radius,3.55+i*0.34,Math.sin(i*2.4)*radius);
    }
  } else {
    box(0,-0.12,0,1,0.24,1.84,[0.51,0.43,0.34]);
    for (const side of [-1,1]) box(0,-0.06,0.87*side,1,0.18,0.12,[0.71,0.68,0.6]);
  }
  const g=new THREE.BufferGeometry();
  for(const [key,data] of [['position',pos],['normal',nor],['paint',paint]]) g.setAttribute(key,new THREE.Float32BufferAttribute(data,3));
  return g;
}

const paints=[0xfdfcf8,0xe9e6de,0xffffff,0xd6d7d6,0x90989d,0x26333f,0x383834,0x8c3731,0xcfc3b4].map(v=>new THREE.Color(v));
const forecourtPaint=[0xeeeae7,0xb4b9c0,0xecebef,0xdcdcd8,0x525660,0x39414a,0x48484b].map(v=>new THREE.Color(v));
const white=new THREE.Color();
const pathLength=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
function decode(data,x,z) {
  const {x:ox,z:oz}=tileOrigin(12,x,z,{});
  const path=arr=>{
    const result=[];
    for(let i=0;i<arr.length;i+=2) result.push([ox+arr[i]/10,oz+arr[i+1]/10]);
    return result;
  };
  const walks=[];
  for(const line of data.walks) {
    const pts=path(line);
    for(let i=1;i<pts.length;i++) {
      const [u,v]=pts[i-1], dx=pts[i][0]-u, dz=pts[i][1]-v;
      const n=Math.ceil(Math.hypot(dx,dz)/7);
      for(let j=0;j<n;j++) walks.push([u+dx*(j+0.5)/n,v+dz*(j+0.5)/n,dx/n,dz/n]);
    }
  }
  const roads=[];
  for(const [cls,one,seed,arr] of data.roads) {
    const pts=path(arr), distance=[0];
    let xmin=Infinity,xmax=-Infinity,zmin=Infinity,zmax=-Infinity;
    for(let i=0;i<pts.length;i++) {
      const [u,v]=pts[i];
      xmin=Math.min(u,xmin); xmax=Math.max(u,xmax); zmin=Math.min(v,zmin); zmax=Math.max(v,zmax);
      if(i) distance.push(distance[i-1]+pathLength(pts[i],pts[i-1]));
    }
    roads.push({cls,one,seed,pts,distance,length:distance[distance.length-1],xmin,xmax,zmin,zmax});
  }
  return {plans:Object.entries(data.plans),roads,walks,trees:data.trees.map(([u,v,k])=>[ox+u/10,oz+v/10,k])};
}

export class Muscat {
  constructor(built) {
    this.built=built;
    this.files=new Set();
    this.loaded=new Map();
    this.base='data/v1/muscat1/';
    this.obj=new THREE.Object3D();
    this.pool={};
    this.material=new THREE.ShaderMaterial({vertexShader:VERT,fragmentShader:FRAG,
      uniforms:built.lightUniforms,side:THREE.DoubleSide});
    // Cast the mapped foliage into the terrain's existing sun-shadow layer.
    this.canopy=built.shadeMaterial.clone();
    this.canopy.uniforms={uReach:built.uReach};
    this.canopy.vertexShader=`
      uniform vec2 uReach;
      void main(){
        vec4 p=instanceMatrix*vec4(position,1.0);
        vec2 ground=p.xz+uReach*(p.y-instanceMatrix[3].y);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(ground.x,0.0,ground.y,1.0);
      }`;
    this.shade=new THREE.ShaderMaterial({transparent:true, depthWrite:false,
      vertexShader:`varying vec2 st;
        void main(){ st=position.xz*2.0; gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.0); }`,
      fragmentShader:`varying vec2 st;
        void main(){gl_FragColor=vec4(0.04,0.035,0.03,0.61*(1.0-smoothstep(0.52,1.0,length(st))));}`});
    fetch(this.base+'index.json').then(r=>r.json()).then(index=>{this.files=new Set(index.tiles);})
      .catch(()=>console.warn('Muscat detail unavailable. Using the base map.'));
  }
  stream(cx,cz) {
    const [u,v]=worldToTile(cx,cz,12);
    for(const [key,t] of this.loaded) if(Math.abs(t.x+0.5-u)>1.7||Math.abs(t.z+0.5-v)>1.7) this.loaded.delete(key);
    for(let x=Math.floor(u-0.38);x<=Math.floor(u+0.38);x++) for(let z=Math.floor(v-0.38);z<=Math.floor(v+0.38);z++){
      const key=x+'_'+z;
      if(!this.files.has(key)||this.loaded.has(key)) continue;
      const entry={x,z}; this.loaded.set(key,entry);
      fetch(this.base+key+'.json').then(r=>r.json()).then(data=>{entry.data=decode(data,x,z);this.dirty=true;})
        .catch(()=>{entry.failed=true;console.warn('Missing Muscat detail',key);});
    }
  }
  put(type,x,y,z,dx,dz,rise,sx,sy,sz,colour=white) {
    let mesh=this.pool[type];
    if(!mesh) {
      const max=type.startsWith('park')?24:type==='walk'?3000:type==='tree'?900:type==='palm'?400:1200;
      mesh=this.pool[type]=new THREE.InstancedMesh(prototype(type),type==='shade'?this.shade:this.material,max);
      mesh.frustumCulled=false; mesh.count=0;
      this.built.group.add(mesh);
      if(type==='palm'||type==='tree'){
        const cast=new THREE.InstancedMesh(mesh.geometry,this.canopy,max);
        cast.instanceMatrix=mesh.instanceMatrix;
        cast.frustumCulled=false;
        cast.renderOrder=5;
        cast.count=0;
        this.built.streets.add(cast);
        mesh.userData.cast=cast;
      }
    }
    if(mesh.count>=mesh.instanceMatrix.count) return;
    const o=this.obj;
    o.position.set(x,y,z); o.scale.set(sx,sy,sz);
    o.rotation.set(0,-Math.atan2(dz,dx),Math.atan2(rise,Math.hypot(dx,dz)),'YXZ');
    o.updateMatrix();
    mesh.setColorAt(mesh.count,colour);
    mesh.setMatrixAt(mesh.count++,o.matrix);
  }
  update(camera,time,agl) {
    const {x,z}=camera.position;
    if(this.built.frame%12===1) this.stream(x,z);
    const terrain=this.built.terrain;
    const refresh=this.dirty||this.built.frame%12===0;
    for(const [name,mesh] of Object.entries(this.pool)){
      mesh.visible=agl<650;
      if(mesh.userData.cast) mesh.userData.cast.visible=mesh.visible;
      if(refresh||name.startsWith('park')||name==='car'||name==='suv'||name==='shade') mesh.count=0;
    }
    if(agl>=650) {this.dirty=true;return;}
    this.dirty=false;
    for(const plaza of [bahja,mom,quplaza,salGrand])if(refresh && Math.hypot(x-plaza.x,z-plaza.z)<520){
      for(const [u,v,type,size,lift=0] of plaza.trees)
        this.put(type,u,terrain.surfaceAt(u,v)+lift-.15,v,1,0,0,size,size,size);
    }
    if(refresh && Math.hypot(x-343791,z+60629)<620){
      // Route 35 median and junction crowns, estimated from aerial views.
      for(const [dx,dz,size] of [[36,-62,1.22],[45,-49,1.06],[52,-40,1.3],[61,-29,1.35],[70,-17,1.2],[80,-5,1.25],[89,8,1.17],[42,35,1.06],[51,48,.92],[59,55,1.15],[72,65,1.09]]){
        const u=343790.95+dx,v=-60629.42+dz;
        this.put('tree',u,terrain.surfaceAt(u,v)-.2,v,1,0,0,size,size,size);
      }
    }
    if(refresh && Math.hypot(x-216825,z+241144)<650){
      // Crowns at the southeast kerb and beside the mosque, from the aerial view.
      for(const [u,v,size] of [[36,27,1.14],[34,30,0.79],[-34,61,0.69],[-33,69,0.72]]){
        this.put('tree',216824.95+u,terrain.surfaceAt(216824.95+u,-241144.34+v)-0.22,-241144.34+v,1,0,0,size,size,size);
      }
    }
    for(const {data} of this.loaded.values()) {
      if(!data) continue;
      if(refresh) {
        for(const [u,v,dx,dz] of data.walks) {
          if((u-x)**2+(v-z)**2>700**2) continue;
          const a=terrain.surfaceAt(u-dx/2,v-dz/2), b=terrain.surfaceAt(u+dx/2,v+dz/2);
          this.put('walk',u,(a+b)*0.5+0.15,v,dx,dz,b-a,Math.hypot(dx,dz,b-a)+0.08,1,1);
        }
        for(const [u,v,palm] of data.trees) {
          if((u-x)**2+(v-z)**2>780**2) continue;
          const a=u*13+v*1.67, s=0.94+0.22*Math.sin(a);
          this.put(palm?'palm':'tree',u,terrain.surfaceAt(u,v)-0.22,v,Math.cos(a),Math.sin(a),0,s,s,s);
        }
      }
      for(const r of data.roads) {
        if(x<r.xmin-720||x>r.xmax+720||z<r.zmin-720||z>r.zmax+720) continue;
        this.traffic(r,x,z,time);
      }
    }
    // Occupancy is illustrative. Leave moving traffic first in the instance pool.
    for(const lot of regionalParking){
      if((x-lot.x)**2+(z-lot.z)**2>530**2)continue;
      for(const [u,v,dx,dz,id,lift=0] of lot.cars){
        const a=terrain.surfaceAt(u-dx*1.5,v-dz*1.5), b=terrain.surfaceAt(u+dx*1.5,v+dz*1.5);
        this.put('shade',u,(a+b)/2+lift+0.044,v,3*dx,3*dz,b-a,5.6,1,2.8);
        const close=lot.way===plans.mabellah.way && id<7 && Math.hypot(u-plans.mabellah.x,v-plans.mabellah.z)<23 && Math.hypot(x-u,z-v)<155;
        const type=close?(id%3?'parkSedan':'parkSUV'):(id%3?'car':'suv');
        this.put(type,u,(a+b)/2+lift+0.06,v,3*dx,3*dz,b-a,1,1,1,close?forecourtPaint[id]:paints[id%paints.length]);
      }
    }
    // Short Ruwi access road lacks aisle flags. Stay inside the two surveyed
    // straight edges of its parking polygon and clear of the centre lane.
    if(Math.hypot(x-263632,z+234883)<440){
      for(const row of [0,1])for(let j=0;j<20;j++){
        const id=j*17+row*23;
        if(id%11<3)continue;
        const u=263632.1-42+(j+0.5)*2.7,v=-234846.73+(row?-29.6:-42.4);
        const h=terrain.surfaceAt(u,v);
        this.put('shade',u,h+0.045,v,0,1,0,5.6,1,2.8);
        this.put(id%3?'car':'suv',u,h+0.06,v,0,row?1:-1,0,1,1,1,paints[id%paints.length]);
      }
    }
    for(const mesh of this.built.streets.children){
      const spots=mesh.geometry?.userData.parked;
      if(!spots?.length) continue;
      for(const [u,v,dx,dz,id] of spots){
        if((x-u)**2+(z-v)**2>520**2) continue;
        const a=terrain.surfaceAt(u-dx*1.5,v-dz*1.5),b=terrain.surfaceAt(u+dx*1.5,v+dz*1.5);
        if(Math.abs(a-b)>0.65) continue;
        this.put('shade',u,(a+b)/2+0.045,v,3*dx,3*dz,b-a,5.6,1,2.8);
        this.put(id%5<2?'suv':'car',u,(a+b)/2+0.06,v,3*dx,3*dz,b-a,1,1,1,paints[id%paints.length]);
      }
    }
    for(const [name,mesh] of Object.entries(this.pool)) {
      if(!refresh&&!name.startsWith('park')&&name!=='car'&&name!=='suv'&&name!=='shade') continue;
      if(mesh.userData.cast){
        if(mesh.userData.cast.count!==mesh.count){
          for(const level of this.built.levels) if(level.i<4) level.dirty=true;
        }
        mesh.userData.cast.count=mesh.count;
      }
      mesh.instanceMatrix.needsUpdate=true;
      if(mesh.instanceColor) mesh.instanceColor.needsUpdate=true;
    }
  }
  // Indicative traffic only. Follow the original way order on one-way streets.
  // Sample by arc length, with one clock per lane so cars cannot overtake in it.
  traffic(r,x,z,time) {
    const {cls,one,seed,pts,distance,length}=r;
    const lanes=one?(cls===0?3:cls<=2?2:1):2;
    const spacing=[61,72,86,120,160,320,400,480][cls];
    const n=Math.floor(length/spacing+(seed%97)/97);
    if(!n||length<12) return;
    const terrain=this.built.terrain;
    for(let lane=0;lane<lanes;lane++) {
      const sign=one||lane===0?1:-1;
      const offset=one?(lane-(lanes-1)/2)*3.45:sign*(cls<5?1.72:1.32);
      const speed=[26,22,18,14,12,8,8,6][cls]*(1-lane*0.07);
      for(let i=0;i<n;i++) {
        const phase=(time*speed/length+(seed%113)/113+(i+lane*0.43)/n)%1;
        const s=(sign>0?phase:1-phase)*length;
        let lo=0,hi=distance.length-1;
        while(hi-lo>1){const mid=(lo+hi)>>1;if(distance[mid]<s)lo=mid;else hi=mid;}
        const d=distance[hi]-distance[lo];
        if(d<0.01) continue;
        const dx=(pts[hi][0]-pts[lo][0])/d,dz=(pts[hi][1]-pts[lo][1])/d;
        const u=pts[lo][0]+dx*(s-distance[lo])-dz*offset,v=pts[lo][1]+dz*(s-distance[lo])+dx*offset;
        if((x-u)**2+(z-v)**2>700**2) continue;
        const a=terrain.surfaceAt(u-dx*1.5,v-dz*1.5),b=terrain.surfaceAt(u+dx*1.5,v+dz*1.5);
        if(Math.abs(a-b)>0.9) continue;
        const id=seed+i*13+lane*29;
        this.put('shade',u,(a+b)/2+0.045,v,3*dx,3*dz,b-a,6.2,1,2.95);
        const detailed=Math.abs(u-plans.mabellah.x)<55 && Math.abs(v-plans.mabellah.z)<55 && Math.hypot(u-x,v-z)<90;
        this.put(detailed?(id%5<2?'parkSUV':'parkSedan'):(id%5<2?'suv':'car'),u,(a+b)/2+0.07,v,sign*3*dx,sign*3*dz,sign*(b-a),1,1,1,paints[id%paints.length]);
      }
    }
  }
}
