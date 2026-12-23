import {quayHeight} from './corniche-plan.js';
import {retailPlans} from './retail-plans.js?v=24';
// Local pads in projected metres. The two connected retail footprints share a
// datum. Heights estimated from the local DEM. Blend outside the entrances;
// include a ring of adjacent mesh vertices so triangles stay level at steps.
import {bellaPlans} from './bella-plans.js?v=24';
const pads=[
  ...Object.values(retailPlans).map(p=>{
    const extent=axis=>Math.ceil(Math.max(...p.ring.filter((_,j)=>j%2===axis).map(Math.abs)))+44;
    return [Math.round(p.x),Math.round(p.z),extent(0),extent(1),p.base,60];
  }),
  ...Object.values(bellaPlans).map(p=>[Math.round(p.x),Math.round(p.z),45,45,p.base,45]),
  // Both sides of 18 November Street at Gobra. The elevation model carries the
  // roofs here; 4.3 m is the open ground east and north of the block.
  [247245,-235397,71,73,4.3,34],
  [216825,-241144,78,96,38.7,32],
  [263660,-234854,85,46,35.5,48],
  [-190158,490053,166,115,13.9,65],
  [218033,-242595,98,112,25.05,58],
  [258607,-237242,94,104,7.78,48],
  [222493,-240568,218,202,21.04,68],
  [232726,-237125,110,96,7.98,60],
  [253090,-234845,90,84,18.25,65],
  [249716,-234460,108,235,21,100]
];

export function grade(x,z,h){
  for(const [cx,cz,w,d,y,fade] of pads){
    const r=Math.max(Math.abs(x-cx)-w,Math.abs(z-cz)-d,0);
    if(r>=fade) continue;
    const t=r/fade;
    return y+(h-y)*t*t*(3-2*t);
  }
  return quayHeight(x,z,h);
}

// Use the same equations for the rendered terrain and the CPU samplers.
export const gradeShader=pads.map(([x,z,w,d,y,f])=>
  `{vec2 e=abs(world-vec2(${x}.0,${z}.0))-vec2(${w}.0,${d}.0);
    h=mix(${y.toFixed(2)}*uExag,h,smoothstep(0.0,${f}.0,max(e.x,e.y)));}`).join('\n');
