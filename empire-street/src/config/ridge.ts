export const summit = { x: -149, z: -2, height: 8 };
export function ridgeHeight(x: number,z=0):number {
  if(z< -44)return mountainHeight(x,z);
  const t = Math.max(0, Math.min(1, (-80-x)/56));
  const u=Math.max(0,Math.min(1,(-255-x)/166));
  return summit.height*t*t*(3-2*t)+18*u*u*(3-2*u);
}
export const ridgeSlope = (x: number,z=0) => Math.atan((ridgeHeight(x+1,z)-ridgeHeight(x-1,z))/2);

export const lodges=[{x:-559,z:-23},{x:-541,z:-23}];
export const inLodge=(x:number,z:number)=>lodges.some(c=>Math.abs(c.x-x)<3.9&&Math.abs(c.z-z)<3.5);
export const highlands = {
  'falls-express': {x:-542,z:21.6},
  'ember-ridge': {x:-550,z:-14},
  'cedar-pass': {x:-313,z:-60},
  'cloud-peak': {x:-426,z:-219},
  'sunset-valley': {x:-612,z:-25},
  'twin-falls': {x:-493,z:19},
  'fir-lake': {x:-606,z:19},
  'bell-vale': {x:-486,z:-23}
};
export const westEdge=-648;
// Each row is a traverse. The connecting semicircles share a level landing.
// Vary the radii and lengths so successive corners don't feel like a slalom.
export const rows=[-60,-82,-108,-132,-154,-182,-206];
export const passes=[
  [-256,-364,-270,-381,-285,-400,-320],
  [-600,-502,-581,-493,-577,-468,-549]
];
export const peakY=84;
export const bends:{x:number,z:number,r:number,side:number,index:number,pass:number}[]=[];
function ascent(pass:number){
  const points:[number,number][]=[];
  const xs=passes[pass], dir=pass===0?-1:1;
  points.push([xs[0]-12*dir,4]);
  for(let i=0;i<=18;i++){
    const a=Math.PI*i/36;
    points.push([xs[0]-dir*12*Math.cos(a),-48-12*Math.sin(a)]);
  }
  for(let i=1;i<rows.length;i++){
    const r=(rows[i-1]-rows[i])/2,z=rows[i]+r,side=i%2?dir:-dir;
    bends.push({x:xs[i],z,r,side,index:i,pass});
    for(let j=0;j<=36;j++){
      const a=j*Math.PI/36;
      points.push([xs[i]+side*r*Math.sin(a),z+r*Math.cos(a)]);
    }
  }
  return points;
}
const route=ascent(0).concat(ascent(1).reverse());
export function scenicRoad(){return route;}
const clamp01=(v:number)=>Math.min(1,Math.max(0,v));
function smooth(v:number){const t=clamp01(v);return t*t*(3-2*t);}
function level(x:number,pass:number,i:number){
  const xs=passes[pass];
  if(i===0)return ridgeHeight(pass?x:Math.max(xs[1],x));
  const base=ridgeHeight(xs[1]);
  if(i>=6)return peakY;
  // Ease off the throttle into a flat turn, with a steady central grade.
  const u=clamp01((x-xs[i])/(xs[i+1]-xs[i]));
  const ramp=u<.1?5*u*u:u>.9?.9-5*(1-u)**2:u-.05;
  return base+(peakY-base)*(i-1+ramp/.9)/5;
}
function flank(x:number,pass:number,z:number){
  for(let i=0;i<6;i++){
    if(z<rows[i+1])continue;
    const mix=smooth((rows[i]-6-z)/(rows[i]-rows[i+1]-12));
    return level(x,pass,i)*(1-mix)+level(x,pass,i+1)*mix;
  }
  return peakY;
}
function mountainHeight(x:number,z:number){
  const grade=terrace(x,z);
  // Each hairpin joins two traverses at a common elevation. Keep that landing
  // level through the widened shoulders, including where the two banks blend.
  for(const b of bends){
    const along=(x-b.x)*b.side;
    if(along<0||along>b.r+12||Math.abs(z-b.z)>b.r+12)continue;
    const outside=Math.abs(Math.hypot(along,z-b.z)-b.r);
    if(outside>=12)continue;
    const landing=level(b.x,b.pass,b.index);
    return landing+(grade-landing)*smooth((outside-8)/4);
  }
  if(z> -66||z< -200)return grade;
  // Local drops only beyond each guardrail. The opposite side of the
  // mountain must not inherit a cut belonging to a distant corner.
  for(const b of bends){
    const d=(x-b.x)*b.side-b.r,dz=Math.abs(z-b.z);
    if(d<9||d>39||dz>b.r)continue;
    return grade-13*smooth((d-9)/12)*smooth((39-d)/15)*smooth((b.r-dz)/7);
  }
  return grade;
}
function terrace(x:number,z:number){
  if(z>=-44||x< -637||x> -211)return ridgeHeight(x);
  if(z>=-66){
    const mask=smooth((-44-z)/10)*smooth((x+405)/18);
    return ridgeHeight(x)*(1-mask)+level(x,0,0)*mask;
  }
  // Let the outer mountains taper into the valley beyond the pavement.
  const taper=smooth((x+630)/12)*smooth((-x-222)/22);
  if(x>=-402||x<=-466){
    const bank=x>=-402?0:1;
    const edge=bank===0?smooth((x+250)/20):smooth((-600-x)/18);
    const shoulder=1-edge*(1-smooth((-z-68)/46));
    const base=ridgeHeight(x);
    return base+(flank(x,bank,z)-base)*taper*shoulder;
  }

  const mix=smooth((-402-x)/64);
  return flank(x,0,z)*(1-mix)+flank(x,1,z)*mix;
}
// Twin Falls footbridge. The planks and the rider use the same elevation.
export function bridgeRise(x:number,z:number){
  if(Math.abs(z-30)>1.62 || Math.abs(x+493)>=44)return 0;
  return .54*Math.sin(Math.PI*(x+537)/88)**2;
}
export const tram={x:-542,z:24,end:-444,base:26};

// The same footprints and paths drive the district map and the 3D village.
export const valeHomes=[
  [-502,-49,6],[-494,-49,4],[-478,-49,5],[-470,-49,7],
  [-502,-29,4],[-494,-29,6],[-478,-29,4],[-470,-29,5]
] as const;
export const valePaths=[[-486,-36,5,36],[-486,-39,42,11],[-486,-39,14,16]] as const;
