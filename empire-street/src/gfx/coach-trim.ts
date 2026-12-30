import * as THREE from 'three';
import {Builder,shade} from './builder';

const chrome=0xe0d9c6, rubber=0x24232a, milk=0xffefc9;

// Bake into each vehicle's existing mesh. The tyre radius is also its axle height.
export function runningGear(b:Builder,color:number,outer:number,r:number,axles:number[],commercial=false){
  const dark=shade(color,-.39);
  for(const side of [-1,1])for(const z of axles){
    const axis={rz:Math.PI/2,seg:16};
    b.wheel(side*(outer-.11),z,r,()=>{
    b.cyl(r,r,.22,rubber,side*(outer-.11),r-.11,z,axis);
    b.cyl(r*.77,r*.77,.022,commercial?0x77716a:milk,side*outer,r-.011,z,axis);
    b.cyl(r*.61,r*.61,.02,dark,side*(outer+.012),r-.01,z,axis);
    b.sphere(r*.445,chrome,side*(outer+.025),r,z,{sx:.27,seg:10,rings:5});
    b.cyl(r*.16,r*.16,.022,color,side*(outer+.08),r-.011,z,axis);
    });
    // Keep the tandem axle arches separate on six-wheel trucks.
    const tandem=commercial&&axles.some(q=>q!==z&&Math.abs(q-z)<r*2.5);
    if(!tandem){
      b.custom(new THREE.TorusGeometry(r+.096,.068,5,12,Math.PI),color,side*(outer-.045),r,z,{ry:Math.PI/2});
      b.custom(new THREE.TorusGeometry(r+.04,.015,4,12,Math.PI),chrome,side*outer,r,z,{ry:Math.PI/2});
    }
  }
}

// A pair of convex lenses with small enamel bezels and painted catch lights.
export function headlamps(b:Builder,x:number,y:number,z:number,r:number){
  for(const side of [-1,1]){
    b.cyl(r,r,.073,chrome,side*x,y-.0365,z,{rx:Math.PI/2,seg:14});
    b.sphere(r*.82,0xffe6a7,side*x,y,z+.031,{sz:.38,seg:12,rings:6});
    b.sphere(r*.24,0xffffef,side*x-r*.26,y+r*.27,z+.075,{sz:.28,seg:7,rings:4});
  }
}

export function grille(b:Builder,z:number,y:number,w:number,h:number,vertical=false){
  b.box(w,h,.084,chrome,0,y-h/2,z,{r:.04});
  b.box(w-.064,h-.062,.041,rubber,0,y-h/2+.031,z+.04,{r:.019});
  if(vertical)for(let i=-4;i<=4;i++)b.box(.022,h-.1,.014,chrome,(w-.16)*i/8,y-h/2+.05,z+.064);
  else for(let i=-1;i<=1;i++)b.box(w-.13,.015,.012,chrome,0,y-.007+i*(h-.12)/2,z+.064);
  b.sphere(.055,0xc7863a,0,y,z+.076,{sz:.39,seg:8});
}

export function townCar(b:Builder,color:number,roofRear:number,roofFront:number,h:number,wagon:boolean,hatch:boolean){
  const top=wagon?milk:color;
  const mid=(roofRear+roofFront)/2;
  b.sphere(1,top,0,h-.024,mid,{sx:.65,sy:.103,sz:(roofFront-roofRear)*.55,seg:14,rings:6});
  b.sphere(1,color,0,.74,1.32,{sx:.767,sy:.155,sz:.54,seg:14,rings:6});
  runningGear(b,color,.927,.335,[-1.17,1.14]);
  headlamps(b,.598,.596,1.856,.148);
  grille(b,1.86,.585,.777,.299,hatch);
  for(const side of [-1,1]){
    b.box(1.65,.087,.147,chrome,0,.326,side*1.838,{r:.042});
    b.box(.042,.025,1.59,chrome,side*.89,.74,-.09);
    b.box(.024,.36,.021,shade(color,-.4),side*.891,.373,-.36);
    b.box(.054,.044,.165,chrome,side*.898,.642,-.201,{r:.02});
    b.sphere(.112,color,side*.876,.888,.675,{sy:.67,sz:.8,seg:8});
    b.sphere(.121,0xb73830,side*.62,.575,-1.842,{sz:.5,sy:wagon?1.43:1,seg:10});
    b.box(.145,.031,.023,0xffac5d,side*.62,.604,-1.899);
    if(wagon)b.box(.035,.057,1.48,0x454143,side*.456,h+.046,mid,{r:.016});
  }
  b.box(.428,.144,.041,0xf3ce87,0,.474,-1.865,{r:.017});
  b.box(.65,.025,.031,chrome,0,.667,-1.862);
}
