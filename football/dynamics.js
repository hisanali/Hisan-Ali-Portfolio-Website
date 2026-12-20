import {Vector3} from '../evermile/vendor/three.module.js';
export {sweepSphereSegment, reflectContact} from '../penalty/physics.js?v=9';

export const BALL={radius:.11,mass:.43};
const {radius:r,mass:m}=BALL, pressure=.5*1.21*Math.PI*r*r/m;
const force=new Vector3(), midpoint=new Vector3(), curl=new Vector3();
function acceleration(v,s){
  const speed=v.length();
  // Use transverse spin only. Drag rises as the ball slows.
  curl.crossVectors(s,v);
  const ratio=r*curl.length()/Math.max(.001,speed*speed);
  const drag=.21+.21/(1+Math.exp((speed-13)/2.8));
  force.copy(v).multiplyScalar(-pressure*drag*speed);
  force.addScaledVector(curl,pressure*r*.88/(1+2.5*ratio));
  force.y-=9.81;
  return force;
}
export function advance(p,v,s,dt){
  midpoint.copy(v).addScaledVector(acceleration(v,s),dt*.5);
  p.addScaledVector(midpoint,dt);
  v.addScaledVector(acceleration(midpoint,s),dt);
  s.multiplyScalar(Math.exp(-dt*.15));
}
export function groundContact(p,v,s,dt){
  if(p.y>r+.0001||v.y>0)return false;
  const impact=-v.y;
  p.y=r;
  v.y=impact<.65?0:impact*(.49+.19*Math.exp(-impact/6));
  // Thin spherical shell. Limit the impulse by available friction until grip.
  const x=v.x+s.z*r,z=v.z-s.x*r;
  const grip=Math.min(.4,.52*(impact+v.y)/Math.max(.00001,Math.hypot(x,z)));
  v.x-=grip*x; v.z-=grip*z;
  s.x+=1.5*grip*z/r; s.z-=1.5*grip*x/r;
  if(!v.y){
    const speed=Math.hypot(v.x,v.z);
    const decay=Math.max(0,1-dt*(.85+.055*speed)/Math.max(speed,.001));
    v.x*=decay;v.z*=decay;s.x*=decay;s.z*=decay;
    s.y*=Math.exp(-dt*2);
  }
  return true;
}
export function launchVelocity(start,target,time,spin){
  const v=target.clone().sub(start).divideScalar(time);
  v.y+=4.905*time;
  const n=Math.ceil(time*120);
  for(let k=0;k<10;k++){
    const p=start.clone(),u=v.clone(),s=spin.clone();
    for(let i=0;i<n;i++)advance(p,u,s,time/n);
    const error=target.clone().sub(p);
    if(error.lengthSq()<1e-6)break;
    v.addScaledVector(error,.92/time);
  }
  return v;
}

export function shoulderContact(a,b){
  if(a.sentOff||b.sentOff)return;
  const x=a.pos.x-b.pos.x,z=a.pos.z-b.pos.z,d=Math.hypot(x,z);
  if(d>=.65)return;
  const nx=d?x/d:1,nz=d?z/d:0;
  const share=b.profile.width**2/(a.profile.width**2+b.profile.width**2);
  const closing=Math.max(0,(b.vel.x-a.vel.x)*nx+(b.vel.z-a.vel.z)*nz);
  for(const [p,w] of [[a,share],[b,share-1]]){
    p.pos.x+=nx*(.65-d)*w;p.pos.z+=nz*(.65-d)*w;
    p.vel.x+=nx*closing*w;p.vel.z+=nz*closing*w;
    p.bump=(p.bump||0)+w*closing*(nx*Math.cos(p.facing)-nz*Math.sin(p.facing));
  }
}
