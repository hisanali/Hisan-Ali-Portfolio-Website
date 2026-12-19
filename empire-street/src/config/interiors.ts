import type {SaveData} from '../core/state';

export const rooms=[
  {id:'living',name:'Lounge',cost:85000},
  {id:'dining',name:'Dining',cost:125000},
  {id:'bedroom',name:'Bedroom',cost:350000},
];
export const collections=[
  {name:'Original',cloth:0x647c71,soft:0x86978a,accent:0xb97556,wood:0x9b6a43,rug:0xd7c8af},
  {name:'Riviera',cloth:0x175c64,soft:0x428a87,accent:0xe6ac5b,wood:0x754633,rug:0xe9dabc},
  {name:'Rosewood',cloth:0x843f49,soft:0xbf7471,accent:0xf3cb95,wood:0x512f2a,rug:0xe9bca7},
  {name:'Midnight',cloth:0x243450,soft:0x40567c,accent:0xd7a75e,wood:0x362f34,rug:0xafaec0},
];
// Existing room flags survive prestige and older multiplayer checkpoints.
export function installed(save:SaveData,room:string){
  return Math.max(0,collections.findIndex((_,i)=>save.flags['@fit:'+room+':'+i]));
}
export function costOf(save:SaveData,room:typeof rooms[number],i:number){
  return !i || save.flags['@own:'+room.id+':'+i]?0:room.cost;
}
export function furnish(save:SaveData,id:string,i:number,spend:(amount:number)=>boolean){
  const room=rooms.find(r=>r.id===id);
  if(!room||!save.home.built[id]||!Number.isInteger(i)||!collections[i]||installed(save,id)===i)return false;
  const cost=costOf(save,room,i);
  if(cost&&!spend(cost))return false;
  save.flags['@own:'+id+':'+i]=true;
  collections.forEach((_,n)=>delete save.flags['@fit:'+id+':'+n]);
  if(i)save.flags['@fit:'+id+':'+i]=true;
  return true;
}
