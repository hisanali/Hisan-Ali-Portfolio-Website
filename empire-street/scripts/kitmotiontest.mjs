// Run with Node 22.18+ (native TypeScript stripping).
import assert from 'node:assert/strict';
import {kitContact,kitStep,kitGait} from '../src/world/kit-motion.ts';

for(const run of [0,.25,.5,.75,1]){
  let peak=0;const land={},knees={};let snap=0,over=0,behind=0,airborne=0,worst=0;
  for(let i=0;i<600;i++){
    const t=i/600,g=kitGait(t*Math.PI*2,1,run);
    for(const side of [-1,1]){
      const leg=g.foot(side),a=leg.thigh,b=a+leg.knee;
      const ankleY=g.height-leg.extension*(Math.cos(a)+Math.cos(b))*Math.cos(leg.tilt);
      const ankleZ=leg.hip-leg.extension*(Math.sin(a)+Math.sin(b));
      assert.ok(Math.abs(ankleY-leg.y)<1e-6);
      assert.ok(Math.abs(ankleZ-leg.z)<1e-6);
      const pivot=leg.pitch>0?.16:-.057;
      const bottom=ankleY-.04*Math.cos(leg.pitch)-pivot*Math.sin(leg.pitch);
      assert.ok(bottom>=-1e-6,'boot below ground');
      peak=Math.max(peak,bottom);
      const u=(t+(side<0?.5:0))%1,contact=kitContact(run);
      // Knees never bend backwards, never lock out and never snap from one picture to the next.
      const before=knees[side];if(before!==undefined)snap=Math.max(snap,Math.abs(leg.knee-before));knees[side]=leg.knee;
      assert.ok(leg.knee>=0,'knee bends backwards');
      if(u>contact&&leg.z<g.height*-.2)behind=Math.max(behind,leg.knee);
      if(u>contact&&Math.abs(leg.z)<.05)over=Math.max(over,leg.knee);
      if(u>=contact)continue;
      worst=Math.max(worst,bottom);assert.ok(bottom<.006,'floating stance '+[run,t,bottom]);
      const planted=ankleZ+pivot*(Math.cos(leg.pitch)-1)-.04*Math.sin(leg.pitch);
      const spot=planted+u*kitStep(run)*2;land[side]??=spot;assert.ok(Math.abs(spot-land[side])<.012,'support foot slides');
    }
    if(!g.foot(1).down&&!g.foot(-1).down)airborne++;
  }
  console.log(JSON.stringify({run,snap:+snap.toFixed(3),behind:+behind.toFixed(2),passing:+over.toFixed(2),air:airborne/600,peak:+peak.toFixed(3),float:+worst.toFixed(4)}));
  assert.ok(snap<.075,'knee snaps '+snap);
  assert.ok(over>.7+.6*run,'leg swings through too straight '+over);
  assert.ok(run>0||airborne===0,'a walk leaves the ground');
  assert.ok(run<1||airborne/600<.45,'a run is all leaping');
  assert.ok(peak>.04+.07*run,'insufficient clearance');
}
console.log('PASS stance height, contact travel and swing clearance through walk, transitions and run');
