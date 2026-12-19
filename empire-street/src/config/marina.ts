export const promenadePalms=[48,67,85,118,145,177];
export const isBoat=(bay?:string)=>bay==='speedboat'||bay==='yacht';
export const cays=[[886,106,6],[880,157,8]] as const;
export const tables=[[868,61],[873,61],[886,106],[880,157]] as const;
export const slips={speedboat:{x:878.7,z:54,rot:Math.PI/2},yacht:{x:878.7,z:59,rot:Math.PI/2}};
export const yachtPrice=7500000;
export function sea(x:number,z:number,r=0){
  if(x<=866+r||x>=899-r||z<=21+r||z>=190-r)return false;
  if(x<=876+r && z>=51-r && z<=64+r)return false;
  return !cays.some(([a,b,size])=>Math.hypot(x-a,z-b)<=size+r);
}
// Closest walkable point, inset from the edge for the player's feet.
export function landing(x:number,z:number){
  const clamp=(n:number,a:number,b:number)=>Math.max(a,Math.min(b,n));
  const options=[[865.5,z],[x,20.5],[x,190.5],[clamp(x,866,875.6),clamp(z,51.4,63.6)]];
  for(const [a,b,r] of cays){
    const t=Math.atan2(z-b,x-a);
    options.push([a+(r-.45)*Math.cos(t),b+(r-.45)*Math.sin(t)]);
  }
  const dist=([a,b]:number[])=>Math.hypot(x-a,z-b);
  const best=options.sort((a,b)=>dist(a)-dist(b))[0];
  return {x:best[0],z:best[1],distance:dist(best)};
}
