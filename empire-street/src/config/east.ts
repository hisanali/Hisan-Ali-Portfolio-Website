// The road paint and the atlas use identical curves in world metres.
export const eastRoutes=[
  'M620 8.5 H940',
  'M665 8.5 V-54 Q665 -91 702 -91 H789 Q855 -91 855 -25 V128 Q855 183 796 183 H715 Q665 183 665 135 Z',
  'M760 -91 V-35 C760 -13 795 -13 795 8.5 V72 Q795 112 760 112 H665',
  'M665 8.5 V63 H795',
  'M712 8.5 V112 Q712 143 743 143 H807 Q855 143 855 97',
  'M795 63 H855',
  'M760 112 Q810 112 810 143 V181',
  'M665 -34 H760',
  'M640 8.5 V72 Q640 112 665 112',
  'M620 29 H640', 'M620 53 H640',
];
export const eastPlaces={
  sakura:{x:6,z:86,name:'Sakura Crossing'},
  'lantern-yard':{x:750,z:127.4,name:'Lantern Yard'},
  marina:{x:871,z:55,name:'Azure Marina'},
  'motors':{x:747,z:50.3,name:'Aurel Motors'},
  'solstice':{x:746,z:100,name:'Solstice Residences'},
  'willow':{x:811,z:-16,name:'Willow Lake'},
  'orchard-lane':{x:689,z:86,name:'Orchard Lane'},
  'orchard':{x:686,z:143,name:'Citrus Grove'},
  'promenade':{x:830,z:91,name:'Palm Promenade'},
};
export const flats=[
  {id:'loft',name:'Jade Loft',price:2500000,y:4,cloth:0x27645e,wood:0xa4603d},
  {id:'penthouse',name:'Sky Penthouse',price:8500000,y:8,cloth:0x343e63,wood:0x664335},
] as const;
export const inFlat=(p:{x:number;y:number;z:number})=>p.x>739&&p.x<753&&p.z>87&&p.z<101&&p.y>3.5;

export const eastBlocks=[[689,30,17,17,10],[736,32,18,19,22],[770,32,16,20,13],[824,33,25,17,15],[692,-62,16,16,12],[726,-61,23,17,7],[702,-16,16,9,9],[770,164,20,11,18],[734,164,16,11,11],[770,87,11,13,7],[730,87,10,13,9],
  [682,-13,11,13,7],[721,-13,12,14,10],[740,-14,15,13,8],
  [678,78,7,8,7],[700,78,7,8,9],[678,96,7,8,9],[700,96,7,8,7]];

export const orchardStalls=['CITRUS','BLOOMS','HONEY','ORCHARD','POTTED HERBS','PRESERVES'].map((name,i)=>{
  const side=i<3?1:-1;
  return {name,x:689-side*5.64,z:78+i%3*9,side,color:[0xd96736,0xb35778,0xdf9e2f,0x418365,0x913c55,0x357b86][i]};
});

export const islands=[[795,63],[712,112],[665,-34]];

export const gardens=[[830,119],[793,162],[690,-108],[732,-108],[805,199]] as const;
