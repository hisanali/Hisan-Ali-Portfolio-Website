// Forecourt extents and stall spacing are visual estimates, not surveyed
// parking counts. Limit them to approaches documented by exterior views.
export const lots={
  screen:[28,[10,22]], blue:[31,[12,25]], fort:[39,[15,30]],
  lantern:[24,[9,20]], stone:[23,[17]], portal:[20,[15]], slant:[25,[17]]
};

export function parkingRows(p){
  const lot=lots[p.style];
  if(!lot)return [];
  const [ax,az,bx,bz]=p.ring,L=Math.hypot(bx-ax,bz-az),mid=L/2;
  const spaces=[];
  for(const d of lot[1]){
    for(const side of [-1,1]){
      const count=Math.floor((Math.min(mid,58)-8)/2.68);
      for(let j=0;j<count;j++){
        const u=mid+side*(8+(j+0.5)*2.68),seed=(Math.imul(p.way+j*31+d*13+side,2654435761)>>>0);
        if(p.clear?.some(([along,depth])=>depth===d && Math.abs(along-u)<0.06)) continue;
        if(p.style==='stone' && Math.abs(Math.abs(u-mid)-L*0.32)<5)continue;
        spaces.push({u,d,seed,taken:seed%100<(p.style==='fort'?24:62)});
      }
    }
  }
  return spaces;
}
