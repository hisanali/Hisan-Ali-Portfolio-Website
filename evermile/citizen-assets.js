import * as T from './vendor/three.module.js';
export const citizenAssets=[
 ['man-casual_2','Casual man'],['man-casual_hoodie','Hoodie'],['man-suit','Business suit'],['man-worker','Workwear'],['man-farmer','Farmer'],['man-beach','Beachwear'],
 ['woman-casual','Casual woman'],['woman-formal','Formal outfit'],['woman-suit','Tailored suit'],['woman-worker','Worker'],['woman-punk','Streetwear'],['michelle','Headphones'],
 // Eight more townspeople: textured characters carrying the Vanguard's motion-captured idle, walk and run
 // (scripts/evermile/build-tidewire-citizens.py).
 ['tw-juno','Windbreaker'],['tw-tourist','Tourist'],['tw-sundress','Sundress'],['tw-suit','Linen suit'],['tw-tracksuit','Tracksuit'],['tw-fisher','Fisherman'],['tw-skater','Skater'],['tw-officer','Officer'],
 // Only ever you (never a pedestrian): the textured Mixamo soldier, with real idle, walk and run clips.
 ['soldier','Vanguard (textured)'],
];
// Who walks the streets: every outfit but the soldier and the uniformed officer, then the six built pedestrians.
const street=citizenAssets.map(([key])=>key).filter(key=>key!=='soldier'&&key!=='tw-officer');
export const citizenKey=i=>{const n=i%(street.length+6);return n<street.length?street[n]:'citizen'+(n-street.length);};
export function fitCitizen(model,index=0){model.updateMatrixWorld(true);const box=new T.Box3().setFromObject(model),height=box.max.y-box.min.y,scale=(1.66+(index%6)*.035)/height;model.scale.multiplyScalar(scale);model.position.y-=box.min.y*scale;}
