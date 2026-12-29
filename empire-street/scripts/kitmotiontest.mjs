// Run with Node 22.18+ (native TypeScript stripping).
import assert from 'node:assert/strict';
import {kitStep,kitGait} from '../src/world/kit-motion.ts';

for(const run of [0,.25,.5,.75,1]){
  let peak=0;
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
      const u=(t+(side<0?.5:0))%1,contact=.535-.27*run;
      if(u>=contact)continue;
      assert.ok(bottom<.001,'floating stance '+[run,t,bottom]);
      const planted=ankleZ+pivot*(Math.cos(leg.pitch)-1)-.04*Math.sin(leg.pitch);
      assert.ok(Math.abs(planted+(u-contact*.5)*kitStep(run)*2)<.001,'support foot slides');
    }
  }
  assert.ok(peak>.045+.2*run,'insufficient clearance');
}
console.log('PASS stance height, contact travel and swing clearance through walk, transitions and run');
