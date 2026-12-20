import assert from 'node:assert/strict';
import {Vector3 as V} from '../../evermile/vendor/three.module.js';
import {advance,groundContact,launchVelocity,shoulderContact} from '../dynamics.js';
import {groundPassVelocity} from '../passing.js';
import {steerVelocity} from '../locomotion.js';
const dt=1/120;
const p=new V(0,1,0),v=new V(),s=new V();
advance(p,v,s,dt);
assert(Math.abs(v.y+9.81*dt)<.00001);
for(let i=0;i<120;i++){
 advance(p,v,s,dt);
 if(groundContact(p,v,s,dt)){assert(v.y>2&&v.y<3);break;}
}
assert.equal(p.y,.11);
for(const distance of [4,12,24]){
 const target=new V(0,.11,distance);
 p.set(0,.11,0);
 v.copy(groundPassVelocity(p,target,distance/12));
 s.set(v.z/.11,0,0);
 for(let i=0;i<distance*10;i++){advance(p,v,s,dt);groundContact(p,v,s,dt);}
 assert(p.distanceTo(target)<.03);
 for(let i=0;i<2400;i++){advance(p,v,s,dt);groundContact(p,v,s,dt);}
 assert(v.length()<.001);
}
for(const spin of [-24,0,24]){
 p.set(0,.11,0);s.set(-6,spin,0);
 const target=new V(1,1.2,21);
 v.copy(launchVelocity(p,target,1,s));
 for(let i=0;i<120;i++)advance(p,v,s,dt);
 assert(p.distanceTo(target)<.01);
}
const player=z=>({pos:new V(0,0,z),vel:new V(0,0,6),profile:{width:1},facing:0});
const a=player(0),b=player(.5);
b.vel.z=-4;shoulderContact(a,b);
assert.equal(a.vel.z+b.vel.z,2);assert(Math.abs(a.pos.distanceTo(b.pos)-.65)<1e-8);
const runner=player(0),reverse=new V(0,0,-6);
steerVelocity(runner,reverse,dt);assert(runner.vel.z>5);
for(let i=0;i<240;i++)steerVelocity(runner,reverse,dt);
assert(runner.vel.z<-5.9);
console.log('Gravity, rebound, rolling, passing, curl, collision and reversal checks passed.');
