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

