import type {Scene} from 'three';
import type {Builder} from './builder';
import {signMesh} from './labels';

// The old twelve-by-eleven corner lot marks the start of the mountain drive.
export function ridgeInn(b:Builder,scene:Scene){
  const pine=0x21514d, oak=0x814832, cream=0xffedc7, slate=0x344356;
  b.push(-49,0,-6.5);
  b.box(11.62,6.6,10.62,0xe7b983,0,0,0);
  b.box(11.84,.53,10.84,0x88776a,0,0,0);
  b.fin([[-5.8,0],[0,2.18],[5.8,0]],10.61,cream,0,6.57,0);
  for(const side of [-1,1]){
    b.box(6.66,.24,11.52,slate,side*3.02,7.42,0,{rz:-side*.36});
    for(const z of [-5.77,5.77])b.box(6.71,.21,.16,oak,side*3.02,7.32,z,{rz:-side*.36});
    b.box(.96,2,.87,0x995644,side*3,7,1.95*side);
    b.box(1.08,.18,1,cream,side*3,8.95,1.95*side);
  }
  for(let wall=0;wall<4;wall++){
    const half=wall%2?5.31:5.81;
    b.push(0,0,0,wall*Math.PI/2);
    const z=wall%2?5.81:5.31;
    for(const y of [2.64,4.62,6.48])b.box(half*2,.15,.14,oak,0,y,z);
    for(let i=-2;i<=2;i++){
      const x=i*half*.386;
      b.box(.17,6.54,.17,oak,x,0,z);
      for(const y of [.59,3.03,4.98]){
        if(i===0&&wall===0&&y<1)continue;
        const w=y<1?1.76:1.15,h=y<1?1.72:1.23;
        b.box(w+.18,h+.17,.15,cream,x,y-.08,z+.06);
        b.box(w,h,.09,(wall+i+Math.round(y))%3?0x345567:0xffd18b,x,y,z+.16);
        b.box(.059,h,.07,oak,x,y,z+.22);
        b.box(w,.06,.07,oak,x,y+h*.64,z+.22);
        b.box(w+.25,.09,.32,pine,x,y-.1,z+.15);
        if(y>1)for(const side of [-1,1])b.box(.26,h+.08,.1,pine,x+side*.79,y-.04,z+.11);
        if(y===3.03 && i%2!==0){
          b.box(1.42,.22,.36,oak,x,y-.11,z+.24);
          for(let j=-3;j<=3;j++){
            b.sphere(.16,0x45754b,x+j*.18,y+.12,z+.31,{seg:6,rings:4});
            b.sphere(.069,j%2?0xffbc52:0xdf6941,x+j*.18,y+.23,z+.4,{seg:5,rings:3});
          }
        }
      }
    }
    b.box(half*2,.12,.82,pine,0,2.47,z+.27,{rx:.24});
    b.box(half*2,.11,.075,0xe4b558,0,2.37,z+.67);
    b.pop();
  }
  b.box(1.48,2.4,.18,oak,0,0,5.43);
  for(const side of [-1,1])b.box(.54,1.66,.07,0x284450,side*.33,.44,5.56);
  b.torus(.53,.085,oak,0,7.41,5.34,{seg:20,rings:5});
  b.cyl(.51,.51,.08,pine,0,7.37,5.35,{rx:Math.PI/2,seg:20});
  b.pop();
  const sign=signMesh('PINE RIDGE INN','#203e3b','#ffdf98',4.35,.56);
  sign.position.set(-49,2.64,-.47);
  scene.add(sign);
}
