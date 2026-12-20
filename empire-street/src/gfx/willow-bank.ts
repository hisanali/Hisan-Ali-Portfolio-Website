import type {Builder} from './builder';
import {drift,spruce} from './understory';
import {floweringTree} from './trees';

function willow(b:Builder,s:number,seed:number){
  b.push(0,0,0,seed,s);
  b.cyl(.14,.31,2.95,0x644731,0,0,0,{seg:8});
  for(let k=0;k<7;k++){
    const a=k*2.4,r=1.23+.36*Math.sin(k*17),y=3.35+.42*Math.cos(k*13);
    b.push(0,0,0,a);
    b.cyl(.068,.15,1.93,0x74523a,.59,y-1.73,0,{rz:-.73,seg:6});
    b.sphere(1.19,k%2?0x577d3a:0x789749,r,y,0,{sy:.68,seg:7,rings:4});
    for(let i=-2;i<=2;i++){
      const drop=1.35+1.22*Math.sin(i*4+k+seed)**2;
      b.cyl(.28,.053,drop,[0x6d943d,0x89a64b,0x4f793f][(i+2+k)%3],r+.76-.09*i*i,y-drop+.17,i*.38,
        {seg:5,rz:.11+.09*Math.cos(k+i)});
    }
    b.pop();
  }
  b.pop();
}

export function willowBank(b:Builder,block:(x:number,z:number,w:number,d:number)=>void){
  // Use the narrow strip between the lake and the inner jogging lane.
  for(let i=0;i<39;i++){
    const a=1.37+i*.093;
    const dx=Math.sin(a),dz=Math.cos(a);
    const x=811+dx*(28.4+.49*Math.sin(i*4)),z=-46+dz*(25.7+.52*Math.cos(i*7));
    const scale=.87+.31*Math.sin(i*3.7)**2;
    if(i%9===3){
      willow(b.push(x,-.12,z),scale,i);b.pop();block(x,z,.62,.62);
    }else if(i%5===0){
      floweringTree(b.push(x,-.12,z),scale,i);b.pop();block(x,z,.42,.42);
    }else if(i%3===1){
      spruce(b,x,-.12,z,scale*1.35);block(x,z,.48,.48);
    }
    if(i%2===0)drift(b,x,-.12,z,1.13,'bank');
    const u=811+dx*26,v=-46+dz*23;
    for(let j=-1;j<=1;j++){
      const size=.31+.56*Math.sin(i*12+j)**2;
      b.sphere(size,[0x807b6b,0x918d7c,0x6a7370][j+1],u+dz*j*.74,-.19,v-dx*j*.74,
        {seg:6,rings:4,sy:.72,ry:i});
    }
    if(i%3===0)for(let j=-3;j<=3;j++){
      const h=.46+.48*Math.cos(i+j)**2,px=u-dx*.58+dz*j*.17,pz=v-dz*.58-dx*j*.17;
      b.cyl(.014,.049,h,0x788744,px,-.14,pz,{seg:4});
      if(j%2)b.cyl(.036,.042,.16,0x865836,px,h-.16,pz,{seg:5});
    }
  }
}
