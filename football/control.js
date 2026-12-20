import {Vector3} from '../evermile/vendor/three.module.js';
import {advance,groundContact,BALL} from './dynamics.js';

// Alternate inside touches. Leave the ball free between contacts so a sudden
// reversal can take a second step or expose it to a defender.
export function controlledTouch(p,b,dt,time){
  const speed=p.vel.length(),offset=b.p.clone().sub(p.pos).setY(0);
  const gap=offset.length(),heading=speed>.35?Math.atan2(p.vel.x,p.vel.z):p.facing;
  const turn=heading-(p.touchHeading??heading);
  if(gap>1.65||b.p.y>.68)return {lost:true};
  if(speed<.28&&gap<1.14){
    const damping=Math.exp(-32*dt);
    b.v.multiplyScalar(damping);b.spin.multiplyScalar(damping);
    advance(b.p,b.v,b.spin,dt);groundContact(b.p,b.v,b.spin,dt);
    return {lost:false,touched:false};
  }
  const settled=speed<.25&&b.v.length()<.08&&gap<.68;
  const since=time-(p.lastTouchAt??-1);
  const due=b.v.length()>speed+.95||time>=(p.nextTouch??0)||Math.cos(turn)<.75||gap<.24;
  const touched=!settled&&due&&since>.13&&gap<1.22;
  if(touched){
    const forward=new Vector3(Math.sin(heading),0,Math.cos(heading));
    const period=.38-.13*Math.min(1,speed/7);
    const side=p.touchSide==='Left'?1:-1;
    const reach=.35+.058*speed;
    const target=forward.clone().multiplyScalar(reach)
      .addScaledVector(p.vel,period)
      .addScaledVector(new Vector3(forward.z,0,-forward.x),side*.09);
    const impulse=target.sub(offset).divideScalar(period).sub(b.v);
    impulse.clampLength(0,Math.max(4,b.v.length()*.96));
    b.v.add(impulse).setY(0).clampLength(0,speed+2.8);
    b.spin.set(b.v.z/BALL.radius,0,-b.v.x/BALL.radius);
    p.touchSide=side>0?'Right':'Left';p.lastTouchAt=time;
    p.nextTouch=time+period;p.touchHeading=heading;p.touchCount=(p.touchCount||0)+1;
  }
  advance(b.p,b.v,b.spin,dt);
  groundContact(b.p,b.v,b.spin,dt);
  return {lost:false,touched};
}
