// Shared by street construction, obstacle clearance and the world map.
export const southLinks=Array.from({length:9},(_,i)=>275+i*40);
export const courts=[315,435,555];
export const southMarkets=Array.from({length:8},(_,i)=>295+i*40);
export const southHomes=Array.from({length:28},(_,n)=>{
  const i=n+5;
  return {x:-41+i*20,z:67+i%3,high:i%5===2||i%8===3,seed:i};
});

// On the grass between two home gardens, set back from the through pavement.
export const cornerCarts=Array.from({length:9},(_,i)=>({
  x:69+i*60,z:61.15,kind:i%3,
  name:['PETAL POST','MORNING PRESS','CITRUS CLUB'][i%3],
  color:[0x955365,0x35626d,0xc55b32][i%3]
}));
