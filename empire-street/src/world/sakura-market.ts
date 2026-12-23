import type {Builder} from '../gfx/builder';

export function market(b:Builder,lit:Builder,block:(x:number,z:number,w:number,d:number)=>void){
  const slate=0x38414a,cedar=0x683e2d,paper=0xffdeb0;
  b.box(100,.08,61,0x8a995f,0,-.236,11);
  // Separate paving, carriageway and paint heights at the junctions.
  b.box(94,.04,14,0xb6a794,0,-.15,21);
  b.box(87,.022,7,0x55545a,0,-.11,21);
  for(const x of [-40,0,40]){
    b.box(10,.024,18,0xc7baa9,x,-.154,33.5);
    b.box(7,.024,18,0x55545a,x,-.105,33.5);
    for(const s of [-1,1])b.box(.075,.006,17,paper,x+s*3.12,-.077,33.5);
    for(const z of [26,40])for(let i=-4;i<=4;i++)b.box(.39,.007,1.45,paper,x+i*.68,-.075,z);
  }
  b.box(7,.026,1.5,0x55545a,0,-.12,16.75);
  for(const s of [-1,1]){
    for(const dz of [-3.14,3.14])b.box(32,.006,.09,paper,20*s,-.087,21+dz);
    for(let j=0;j<7;j++)b.box(2,.006,.09,paper,s*(5+j*5),-.087,21);
    b.box(23,.035,8,0xb9aa92,s*24,-.155,9);
    for(let j=0;j<3;j++)house(s*(17+j*7),34,0,j+(s>0?3:0));
    for(let j=0;j<2;j++)house(s*(19+j*8),10,0,6+j+(s>0?2:0));
    house(s*9.5,32,-s*Math.PI/2,s>0?4:1);
    for(const x of [10,22,34]){
      b.cyl(.057,.087,3.5,cedar,s*x,-.12,16,{seg:8});
      b.box(.58,.12,.58,slate,s*x,3.32,16);
      lit.box(.36,.57,.36,paper,s*x,2.75,16);
      block(s*x,16,.25,.25);
    }
  }
  function house(x:number,z:number,yaw:number,k:number){
    const tint=[0x315562,0x9a4332,0x53654b,0x423447,0x9d642c][k%5];
    const h=k%3===1?3.4:5.6+(k%2)*.55;
    block(x,z,6.6,6);
    b.push(x,-.13,z,yaw);
    b.box(6.6,h,6,k%2?0xe5ceaf:0xb69e85,0,0,0);
    for(const s of [-1,1]){
      b.box(7.18,.19,3.73,slate,0,h+.52,s*1.68,{rx:s*.32});
      b.box(7.22,.17,.18,cedar,0,h-.1,s*3.44);
      b.box(6.56,2.45,.09,cedar,0,.05,s*3.02);
      for(const u of [-2.1,0,2.1]){
        b.box(1.84,1.81,.12,0x514241,u,.36,s*3.09);
        for(let n=-2;n<=2;n++)b.box(.058,1.87,.08,0x291d1b,u+n*.34,.33,s*3.18);
        if(h>4){
          b.box(1.79,1.38,.17,0x39434a,u,3.42,s*3);
          for(let n=-1;n<=1;n++)b.box(.05,1.41,.08,cedar,u+n*.45,3.41,s*3.1);
          b.box(1.94,.12,.48,cedar,u,3.33,s*3.17);
        }
      }
      b.box(6.87,.13,1.21,slate,0,2.76,s*3.49,{rx:s*.24});
      for(let n=-2;n<=2;n++)b.box(.59,.64,.048,tint,n*.63,1.99,s*3.79);
      for(const u of [-2.59,2.59]){
        lit.sphere(.25,k%2?0xff8651:paper,u,2.13,s*3.64,{sy:1.52,seg:8});
        b.box(.24,.1,.24,slate,u,1.73,s*3.64);
      }
    }
    for(const side of [-1,1]){
      for(const dz of [-2.8,0,2.8])b.box(.14,h,.14,cedar,side*3.31,0,dz);
      for(const dz of [-1.4,1.4]){
        b.box(.13,1.45,1.98,slate,side*3.32,.79,dz);
        for(let n=-3;n<=3;n++)b.box(.09,1.51,.06,cedar,side*3.41,.76,dz+n*.28);
        b.box(.72,.14,2.34,cedar,side*3.51,2.37,dz);
      }
    }
    b.box(7.26,.22,.29,slate,0,h+1.07,0);
    b.pop();
  }
}
