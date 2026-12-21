// Forecourt extents and stall spacing are visual estimates, not surveyed
// parking counts. Limit them to approaches documented by exterior views.
export const lots={
  sand:[46,[16.6,22.1,36.7,41.5]], recess:[60,[]],
  screen:[28,[10,22]], blue:[31,[12,25]], fort:[39,[15,30]],
  lantern:[24,[9,20]], stone:[23,[17]], portal:[20,[15]], slant:[25,[17]]
};

export function parkingRows(p){
  const lot=lots[p.style];
  if(!lot)return [];
  const [ax,az,bx,bz]=p.ring,L=Math.hypot(bx-ax,bz-az),mid=L/2;
  const spaces=[];
  // The Ibra parking aisles run perpendicular to the shop, unlike Jalan.
  if(p.style==='recess'){
    for(const u of [10.8,16.2,33.6,39,52.7,58.1,72.9,78.3]){
      for(let j=0;j<11;j++){
        if(u===58.1 && j>=8)continue; // clearance at the aisle bend
        const d=26+j*2.68,seed=Math.imul(Math.round(u*10)+j*67,2654435761)>>>0;
        spaces.push({u,d,seed,taken:seed%100<36,across:true});
      }
    }
  }
  for(const d of lot[1]){
    for(const side of [-1,1]){
      const count=Math.floor((Math.min(mid,58)-8)/2.68);
      for(let j=0;j<count;j++){
        const u=mid+side*(8+(j+0.5)*2.68),seed=(Math.imul((p.way??p.seed)+j*31+d*13+side,2654435761)>>>0);
        if(p.clear?.some(([along,depth])=>depth===d && Math.abs(along-u)<0.06)) continue;
        if(p.style==='stone' && Math.abs(Math.abs(u-mid)-L*0.32)<5)continue;
        spaces.push({u,d,seed,taken:seed%100<(p.style==='fort'?24:p.style==='sand'?25:62)});
      }
    }
  }
  return spaces;
}
