import {cornerCarts} from '../config/southside';
import {Builder} from './builder';
import {signMesh} from './labels';

export function cornerCart(b:Builder,lights:Builder,cart:typeof cornerCarts[number]){
  const {x,z,color,kind,name}=cart;
  const oak=0x905337,brass=0xd7a763,ink=0x293444,linen=0xffe6bc;
  b.push(x,-.16,z,Math.PI);
  b.box(5.2,.035,4.25,0xb99e82,0,0,0);
  for(let j=-2;j<=2;j++)b.box(.016,.004,4.22,0x927960,j,.035,0);
  b.box(2.48,.66,.89,color,0,.26,0,{r:.046});
  b.box(2.74,.083,1.04,oak,0,.913,0);
  for(const s of [-1,1]){
    b.cyl(.042,.048,2.23,brass,s*1.17,.28,-.26);
    b.torus(.276,.036,ink,s*.96,.344,.472,{seg:14,rings:5});
    for(let k=0;k<5;k++)b.box(.019,.53,.018,brass,s*.96,.08,.473,{rz:k*Math.PI/5});
    b.sphere(.063,oak,s*.96,.345,.493,{seg:7});
  }
  for(let j=-5;j<=5;j++){
    const tone=j%2?color:linen;
    b.box(.288,.088,1.96,tone,j*.288,2.31,0,{rx:.16});
    b.box(.288,.195,.038,tone,j*.288,2.046,.946);
    if(j%2)lights.sphere(.057,0xffda84,x+j*.26,1.905,z-.61,{seg:6,rings:4});
  }
  b.box(2.85,.43,.1,ink,0,2.42,-.26,{r:.048});
  for(let i=-2;i<=2;i++){
    const dx=i*.44;
    if(kind===0){
      b.cyl(.174,.121,.32,0x546967,dx,1,0);
      for(let k=0;k<5;k++){
        const a=k*2.51,h=1.48+.085*Math.sin(a+i);
        b.cyl(.014,.014,h-1.29,0x4c7c47,dx+.109*Math.cos(a),1.29,.11*Math.sin(a));
        b.sphere(.099,[0xff8b86,0xffd67a,linen][(i+2+k)%3],dx+.109*Math.cos(a),h,.11*Math.sin(a),{seg:6,rings:4});
      }
    }else if(kind===1){
      for(let k=0;k<3+(i+2)%3;k++)b.box(.39,.048,.45,k%2?linen:0x628988,dx,1+.049*k,.18,{ry:.085*k});
      b.box(.37,.465,.055,[0xc55c43,linen,0x5a97a6][(i+2)%3],dx,1.17,-.14,{rx:-.21});
      b.box(.28,.048,.03,ink,dx,1.51,-.087);
    }else{
      b.box(.42,.12,.64,oak,dx,1,0);
      for(let j=0;j<6;j++)b.sphere(.102,i%2?0xffa32b:0xc4cb48,dx+(j%2-.5)*.196,1.154,Math.floor(j/2)*.2-.2,{seg:7,rings:5});
    }
  }
  b.pop();
  const sign=signMesh(name,'#293444','#ffedc7',2.68,.375);
  sign.position.set(x,2.475,z+.199);sign.rotation.y=Math.PI;
  return sign;
}
