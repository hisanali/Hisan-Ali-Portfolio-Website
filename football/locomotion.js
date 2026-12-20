import * as T from '../evermile/vendor/three.module.js';
import { solveLimb } from '../penalty/motion.js?v=9';
export { solveLimb, reachBall } from '../penalty/motion.js?v=9';
export const gaitClips=['walk','jog','dribble-jog','sprint','backpedal','strafe-left','strafe-right'];
const profiles=new Map();
// Calibrate from the actual retargeted skeleton, once per model. Align all
// running blends at the left leg's forward reach, then advance by metres moved.
export function calibrateGait(key,model,mixer,clips,bones){
 if(profiles.has(key))return profiles.get(key);
 const result={};model.updateMatrixWorld(true);
 const left=new T.Vector3(),right=new T.Vector3(),hip=new T.Vector3();
 for(const name of gaitClips){
  const action=clips[name];if(!action)continue;
  mixer.stopAllAction();action.reset().setEffectiveWeight(1).play();
  let min=Infinity,max=-Infinity,peak=0,floor=Infinity;
  for(let i=0;i<48;i++){
   mixer.setTime(i/48*action.getClip().duration);model.updateMatrixWorld(true);
   bones.LeftFoot.getWorldPosition(left);bones.RightFoot.getWorldPosition(right);floor=Math.min(floor,left.y,right.y);bones.Hips.getWorldPosition(hip);left.sub(hip);
   const extension=name.startsWith('strafe')?left.x*(name==='strafe-left'?-1:1):left.z*(name==='backpedal'?-1:1);
   min=Math.min(min,extension);if(extension>max){max=extension;peak=i/48;}
  }
  result[name]={offset:peak,floor:floor/model.scale.y,stride:T.MathUtils.clamp((max-min)*2.15/model.scale.y,name==='walk'?.9:name==='sprint'?2.6:1.5,name==='walk'?2.1:name==='sprint'?4.8:3.6)};
 }
 mixer.stopAllAction();mixer.setTime(0);profiles.set(key,result);return result;
}
export function advanceGait(player,weights,speed,dt){
 let stride=0,total=0,groundOffset=0;
 for(const name of gaitClips){const w=weights[name]||0;stride+=(player.gaitProfile[name]?.stride||2.8)*w;groundOffset+=Math.max(0,(player.gaitProfile[name]?.floor||.1)-.1)*w;total+=w;}
 const scale=player.model.scale.y||1;
 if(total>.001)player.gait=(player.gait+speed*dt/(stride/total*scale))%1;
 player.groundOffset=T.MathUtils.damp(player.groundOffset||0,groundOffset*scale,10,dt);
 for(const name of gaitClips){const a=player.clips[name],profile=player.gaitProfile[name];if(!a||!profile)continue;
  a.setEffectiveTimeScale(0);a.time=((player.gait+profile.offset)%1)*a.getClip().duration;
 }
}
export function trackPlay(player,ball,dt){
 const target=Math.atan2(ball.x-player.pos.x,ball.z-player.pos.z)-player.facing;
 const yaw=T.MathUtils.clamp(Math.atan2(Math.sin(target),Math.cos(target)),-.55,.55);
 player.lookYaw=T.MathUtils.damp(player.lookYaw||0,yaw,4,dt);
 const head=player.bones.Head,parent=head.parent.getWorldQuaternion(new T.Quaternion()).invert();
 const axis=new T.Vector3(0,1,0).applyQuaternion(parent);
 head.quaternion.premultiply(new T.Quaternion().setFromAxisAngle(axis,player.lookYaw));head.updateWorldMatrix(false,true);
}
export class FootContacts{
 constructor(player){this.rig=player;this.reset();}
 reset(){this.states={Left:{},Right:{}};}
 update(dt,enabled){
  if(dt<=0)return;
  const r=this.rig;
  for(const side of ['Left','Right']){
   const state=this.states[side],foot=r.bones[side+'Foot'],p=foot.getWorldPosition(new T.Vector3());
   const vertical=state.previous?(p.y-state.previous.y)/dt:0;
   if(!enabled){state.previous=p;state.lock=null;state.weight=0;continue;}
   state.age=(state.age||0)+dt;
   const speed=r.vel.length(),reach=speed>5?.4:.3;
   const hip=r.bones[side+'UpLeg'].getWorldPosition(new T.Vector3()),knee=r.bones[side+'Leg'].getWorldPosition(new T.Vector3());
   const legReach=hip.distanceTo(knee)+knee.distanceTo(p)-.012;
   if(state.lock&&(p.y>.23||vertical>1.1||p.distanceTo(state.lock)>reach||hip.distanceTo(state.lock)>legReach||state.age>.32)){state.lock=null;state.cooldown=.09;}
   state.cooldown=Math.max(0,(state.cooldown||0)-dt);
   // Detect the downward arrival, even when the animation and travel speeds
   // differ slightly. Lock in world space until toe-off, never to the root.
   if(!state.lock&&!state.cooldown&&p.y<.17&&vertical<.6){const contact=p.clone().setY(.09);if(hip.distanceTo(contact)<=legReach){state.lock=contact;state.age=0;state.weight=.8;}}
   state.weight=T.MathUtils.damp(state.weight||0,state.lock?1:0,28,dt);
   if(state.lock)solveLimb(r.bones[side+'UpLeg'],r.bones[side+'Leg'],foot,state.lock,state.weight*.9);
   else if(p.y<.075){const floor=p.clone();floor.y=.075;solveLimb(r.bones[side+'UpLeg'],r.bones[side+'Leg'],foot,floor,.8);}
   state.previous=p;
  }
 }
}

// Limit braking and cornering together. A hard cut requires unloading
// forward momentum before the player can push off in the new direction.
export function steerVelocity(p,want,dt){
  const speed=p.vel.length(),goal=want.length();
  const heading=speed>.18?Math.atan2(p.vel.x,p.vel.z):p.facing;
  const angle=goal>.01?Math.atan2(want.x,want.z)-heading:0;
  const diff=Math.atan2(Math.sin(angle),Math.cos(angle));
  const grip=(p.jockey?10.8:12.6)*(.86+.14*(p.stamina??1));
  const target=speed<.18?goal:goal*Math.max(0,Math.cos(diff));
  const push=(8.2-.66*Math.min(8,speed))*(p.stats?.pace??1);
  const a=T.MathUtils.clamp((target-speed)/dt,-Math.min(9.8,grip*.88),push);
  const lateral=Math.sqrt(Math.max(0,grip*grip-a*a));
  const limit=Math.min(12,lateral/Math.max(.45,speed))*dt;
  const turn=speed<.18?diff:T.MathUtils.clamp(diff,-limit,limit);
  const next=Math.max(0,speed+a*dt);
  p.vel.set(Math.sin(heading+turn)*next,0,Math.cos(heading+turn)*next);
  p.turnAngle=diff;p.turnRate=speed<.18?0:turn/dt;p.accel=a;
}
