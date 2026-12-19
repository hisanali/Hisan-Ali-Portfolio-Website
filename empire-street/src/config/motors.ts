export const finishes=[
  {name:'Pearl',color:0xf6eee0},{name:'Lagoon',color:0x147979},
  {name:'Garnet',color:0xba283c},{name:'Midnight',color:0x253358},
];
export const motors=[
  {name:'Riva GT',demo:'rivaDemo',bay:'rivaGT',x:747,homeX:736,cost:3200000,speed:13,paint:1},
  {name:'Velo RS',demo:'veloDemo',bay:'veloRS',x:753,homeX:756,cost:5800000,speed:15,paint:2},
] as const;
export type Motor=typeof motors[number];
export const modelFor=(bay?:string)=>motors.find(m=>bay===m.bay||bay===m.demo);
export function finishFor(m:Motor,built:Record<string,boolean>){
  const index=finishes.findIndex((_,i)=>built[m.bay+'Paint'+i]);
  return index<0?m.paint:index;
}
