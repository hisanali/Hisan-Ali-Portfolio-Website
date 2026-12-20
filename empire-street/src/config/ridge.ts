export const summit = { x: -149, z: -2, height: 8 };
export function ridgeHeight(x: number) {
  const t = Math.max(0, Math.min(1, (-80-x)/56));
  const u=Math.max(0,Math.min(1,(-255-x)/166));
  return summit.height*t*t*(3-2*t)+18*u*u*(3-2*u);
}
export const ridgeSlope = (x: number) => Math.atan((ridgeHeight(x+1)-ridgeHeight(x-1))/2);

export const lodges=[{x:-559,z:-23},{x:-541,z:-23}];
export const inLodge=(x:number,z:number)=>lodges.some(c=>Math.abs(c.x-x)<3.9&&Math.abs(c.z-z)<3.5);
export const highlands = {
  'falls-express': {x:-542,z:21.6},
  'ember-ridge': {x:-550,z:-14},
  'cedar-pass': {x:-368,z:-22},
  'twin-falls': {x:-493,z:19},
  'fir-lake': {x:-606,z:19},
  'bell-vale': {x:-486,z:-23}
};
export const westEdge=-648;
// Two switchbacks, with a broad entrance and an exit onto the valley road.
export function scenicRoad(){
  const points:[number,number][]=[];
  function arc(x:number,z:number,start:number,end:number,n:number){
    for(let i=0;i<=n;i++){
      const a=start+(end-start)*i/n;
      points.push([x+12*Math.cos(a),z+12*Math.sin(a)]);
    }
  }
  const pi=Math.PI;
  points.push([-244,4]);
  arc(-256,0,0,-pi/2,16);
  arc(-410,-24,pi/2,1.5*pi,32);
  arc(-292,-48,pi/2,-pi/2,32);
  arc(-600,-48,-pi/2,-pi,16);
  points.push([-612,4]);
  return points;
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
