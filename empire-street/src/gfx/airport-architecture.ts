import {Builder} from './builder';
import {signMesh} from './labels';
import type {Scene} from 'three';

const petrol=0x23535d, ink=0x233948, brass=0xe2ab54, bone=0xffedcb, vermilion=0xb94f36;

// Stepped wings around a compass star, cast in relief on the terminal and hangar.
export function wingBadge(b:Builder,x:number,y:number,z:number,s:number){
  b.push(x,y,z,0,s);
  for(const side of [-1,1])for(let i=0;i<3;i++){
    const width=1.85-i*.34;
    b.box(width,.14,.09,brass,side*(.46+width/2),.19-i*.21,0,{rz:side*.09,r:.033});
  }
  b.torus(.54,.076,brass,0,0,.05,{seg:24,rings:6});
  b.fin([[0,.48],[.12,.1],[.43,0],[.12,-.1],[0,-.48],[-.12,-.1],[-.43,0],[-.12,.1]],.085,bone,0,0,.07);
  b.pop();
}

export function airfieldBuildings(scene:Scene,b:Builder,glow:Builder,x:number,z:number,tower=true){
  if(tower){
  b.push(x,0,z);
  // Fluted signal tower and a walk-around gallery below the glazed cab.
  b.cyl(2.3,2.7,1.3,petrol,0,-.16,0);
  b.cyl(1.38,1.89,14.72,bone,0,1.14,0);
  for(let k=0;k<14;k++){
    const a=(k+.5)*Math.PI/7;
    b.push(0,0,0,a);
    b.box(.18,13.4,.13,0xd5b996,0,1.37,1.61,{rx:-.035});
    for(let j=0;j<4;j++)b.box(.37,.91,.13,petrol,0,2.5+j*2.72,1.83-j*.0935,{rx:-.035});
    b.cyl(.034,.04,.78,ink,0,15.47,3.04,{seg:5});
    b.box(.11,2.21,.12,ink,0,16.58,2.58,{rx:.14});
    b.pop();
  }
  for(const y of [1.18,13.9,14.52])b.cyl(y<2?2.34:1.61,y<2?2.34:1.61,.27,vermilion,0,y,0);
  b.cyl(3.18,1.55,.67,petrol,0,14.81,0);
  b.cyl(3.19,3.19,.12,brass,0,15.48,0);
  b.torus(3.04,.05,ink,0,16.24,0,{rx:Math.PI/2,seg:28,rings:5});
  b.cyl(2.45,1.56,1,bone,0,15.6,0);
  b.cyl(2.81,2.49,2.2,0x467986,0,16.6,0);
  b.cyl(3.12,3.12,.25,brass,0,18.8,0);
  b.cyl(1.15,3.16,.72,petrol,0,19.05,0);
  b.cyl(.07,.14,1.91,ink,0,19.77,0);
  b.pop();
  glow.cyl(2.55,2.52,.145,0xffdc98,x,16.65,z);
  }
  const hx=x+26,hz=z-1;
  b.push(hx,0,hz);
  // Bowstring roof with exposed metal seams and split sliding doors.
  b.box(22,7.5,14,0xe4d1ab,0,-.16,0);
  const arch:[number,number][]=[];
  for(let k=0;k<=20;k++){
    const a=k*Math.PI/20;
    arch.push([11.3*Math.cos(a),3.15*Math.sin(a)]);
  }
  b.fin(arch,14.5,petrol,0,7.34,0);
  const trim=arch.concat([...arch].reverse().map(([u,v]):[number,number]=>[u*.977,v*.92]));
  for(let k=0;k<=8;k++)b.fin(trim,.13,k===8?brass:0x66868a,0,7.39,-7.25+k*1.82);
  b.box(18,7,.16,ink,0,-.16,7.05);
  for(const side of [-1,1]){
    for(let i=0;i<4;i++){
      const u=side*(1.28+i*2.15);
      b.box(2.09,6.85,.13,0x64828a,u,-.16,7.19);
      b.box(1.87,1.2,.07,ink,u,4.37,7.28);
      for(let j=-1;j<=1;j++)b.box(.52,.98,.05,0xffdda1,u+j*.6,4.48,7.34);
      b.box(2.08,.32,.06,brass,u,.81,7.29);
    }
    b.box(.5,7.6,.5,vermilion,side*9.36,-.16,7);
  }
  wingBadge(b,0,8.76,7.39,1.7);
  b.pop();
  const sign=signMesh('HANGAR   02','#203745','#fff1cf',6.4,.92);
  sign.position.set(hx,6.95,hz+7.46);
  scene.add(sign);
}
