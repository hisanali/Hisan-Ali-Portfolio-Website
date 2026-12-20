import {avenueSurface} from '../gfx/surfaces';
import * as THREE from 'three';
import {eastRoutes,islands} from '../config/east';

// One indexed paint pass over the ground. Triangle order masks the outer
// bands at junctions without stacking depth-writing surfaces.
export function eastRoads(wetness:{value:number}){
  const uv:number[]=[];
  const positions:number[]=[], colors:number[]=[], indices:number[]=[];
  const ink=new THREE.Color();
  function quad(x:number,z:number,u:number,v:number,a:number,b:number,c:number,d:number){
    const n=positions.length/3;
    for(let k=0;k<4;k++)uv.push(.005,.5);
    positions.push(x,-.11,z,u,-.11,v,a,-.11,b,c,-.11,d);
    for(let i=0;i<4;i++)colors.push(ink.r,ink.g,ink.b);
    indices.push(n,n+1,n+2,n,n+2,n+3);
  }
  function rect(x:number,z:number,w:number,h:number){
    const l=x-w/2,r=x+w/2,t=z-h/2,b=z+h/2;
    quad(l,t,r,t,r,b,l,b);
  }
  const lanes=eastRoutes.map(route=>{
    const path=document.createElementNS('http://www.w3.org/2000/svg','path');
    // The perimeter already carries the vertical leg to Orchard Lane.
    path.setAttribute('d',route.replace('M665 8.5 V63 H795','M665 63 H795'));
    const length=path.getTotalLength();
    const at=(d:number)=>{
      const p=path.getPointAtLength(d),a=path.getPointAtLength(Math.max(0,d-.15)),b=path.getPointAtLength(Math.min(length,d+.15));
      const scale=1/Math.hypot(b.x-a.x,b.y-a.y);
      return {d,x:p.x,z:p.y,nx:(a.y-b.y)*scale,nz:(b.x-a.x)*scale};
    };
    const points=Array.from({length:Math.ceil(length)+1},(_,i)=>at(Math.min(i,length))).filter((p,i,list)=>{
      if(!i||i===list.length-1||i%16===0)return true;
      const a=list[i-1],b=list[i+1];
      return Math.abs(a.nx-b.nx)+Math.abs(a.nz-b.nz)>.0001;
    });
    function band(r:number){
      for(let i=1;i<points.length;i++){
        const a=points[i-1],b=points[i];
        quad(a.x-r*a.nx,a.z-r*a.nz,b.x-r*b.nx,b.z-r*b.nz,b.x+r*b.nx,b.z+r*b.nz,a.x+r*a.nx,a.z+r*a.nz);
        if(r!==5.32){
          const u=a.d/16,v=b.d/16,t=.5-r/17;
          uv.length-=8;
          uv.push(u,t,v,t,v,1-t,u,1-t);
        }
      }
    }
    return {at,length,band};
  });
  const asphalt=0x59616a,junction=0x4e555d, white=0xfff4d9;
  for(const [color,r] of [[0xe1d6bf,8.5],[0xb8ad9b,6.35],[0xfff1d8,6.22],[asphalt,5.95],[white,5.32],[asphalt,5.14]]){
    ink.setHex(color);
    for(const lane of lanes)lane.band(r);

  }
  ink.setHex(0xffc959);
  for(const {length,at} of lanes)for(let d=1.6;d<length-1.4;d+=4.6){
    const {x,z,nx,nz}=at(d);
    const dx=nz*1.3,dz=-nx*1.3,u=nx*.105,v=nz*.105;
    quad(x-dx-u,z-dz-v,x+dx-u,z+dz-v,x+dx+u,z+dz+v,x-dx+u,z-dz+v);
  }
  // Continue the aggregate through junctions without repeating the wheel tracks.
  function patch(x:number,z:number,w:number,h:number){
    ink.setHex(asphalt);
    rect(x,z,w,h);
    uv.length-=8;
    uv.push(0,.42,w/16,.42,w/16,.58,0,.58);
  }
  // Only paint crossings on actual arms, including the two T junctions.
  for(const [x,z,arms] of [[640,8.5,'ews'],[640,29,'wns'],[640,53,'wns'],[665,8.5,'ewns'],[712,8.5,'ews'],[795,8.5,'ewns'],[855,8.5,'ewns'],[712,63,'ewns'],[665,63,'ens'],[760,-34,'wns'],[855,63,'wns'],[810,143,'ews'],[760,112,'w']] as const){
    patch(x,z,10.26,10.26);
    for(const arm of arms){
      const horizontal=arm==='e'||arm==='w',s=arm==='e'||arm==='s'?1:-1;
      const mark=(along:number,across:number,w:number,h:number)=>horizontal?
        rect(x+s*along,z+across,w,h):rect(x+across,z+s*along,h,w);
      if(horizontal)patch(x+s*7.55,z,5,10.22);
      else patch(x,z+s*7.55,10.22,5);
      ink.setHex(white);
      for(let j=-4;j<=4;j++)mark(7.45,j,1.94,.52);
      mark(9.23,(horizontal?1:-1)*s*2.58,.24,4.5);
      ink.setHex(0xdba55b);
      for(const side of [-1,1])mark(7.45,side*5.65,1.94,.52);
    }
  }
  // Follow the tangent on the curved northern approach at Lantern Yard.
  const bend=lanes[6];
  const {x,z,nx,nz}=bend.at(bend.length-38-10);
  ink.setHex(junction);
  quad(x-2*nz-nx,z+2*nx-nz,x+2*nz-nx,z-2*nx-nz,x+2*nz+nx,z-2*nx+nz,x-2*nz+nx,z+2*nx+nz);
  ink.setHex(white);
  for(let i=-4;i<=4;i++){
    const px=x+nx*i,pz=z+nz*i,u=.26*nx,v=.26*nz;
    quad(px-nz-u,pz+nx-v,px+nz-u,pz-nx-v,px+nz+u,pz-nx+v,px-nz+u,pz+nx+v);
  }
  for(const [junction,dir] of [[640,-1],[665,-1],[665,1],[712,-1],[795,-1],[855,-1],[855,1]]){
    const px=junction+dir*2.5,pz=8.5-dir*13;
    rect(px,pz,.28,1.8);
    quad(px-.71,pz+.77*dir,px+.71,pz+.77*dir,px,pz+1.76*dir,px,pz+1.76*dir);
  }
  for(const [x,z] of islands){
    for(const [radius,color] of [[11,0xecdfc8],[10,junction],[3.5,white],[3.2,0x54865a]]){
      ink.setHex(color);
      let a=x+radius,b=z;
      for(let i=1;i<=64;i++){
        const t=i*Math.PI/32,u=x+radius*Math.cos(t),v=z+radius*Math.sin(t);
        quad(x,z,a,b,u,v,x,z);a=u;b=v;
      }
    }
  }
  const geo=new THREE.BufferGeometry();
  geo.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
  geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
  geo.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
  geo.setIndex(indices);geo.computeVertexNormals();
  const road=new THREE.Mesh(geo,avenueSurface(wetness));
  road.renderOrder=-1;road.receiveShadow=true;road.name='Eastern streets';
  return road;
}
