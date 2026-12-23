import * as THREE from 'three';
import {Builder} from './builder';

const ivory=0xffe5bf,green=0x558f77,steel=0x697076,dark=0x24262e,brass=0xd6b388;
function destination(){
  const canvas=document.createElement('canvas');canvas.width=512;canvas.height=96;
  const c=canvas.getContext('2d')!;
  c.fillStyle='#ffeed0';c.fillRect(0,0,512,96);c.fillStyle='#b83936';c.fillRect(0,0,142,96);
  c.font='bold 47px sans-serif';c.textAlign='center';c.fillStyle='white';c.fillText('普通',71,64);
  c.fillStyle='#2f4044';c.font='bold 46px sans-serif';c.fillText('桜坂',323,51);c.font='bold 23px sans-serif';c.fillText('SAKURA HILL',323,82);
  const map=new THREE.CanvasTexture(canvas);map.colorSpace=THREE.SRGBColorSpace;
  return new THREE.MeshBasicMaterial({map});
}

export function sakuraLocal(){
  const train=new THREE.Group(),b=new Builder(),glass=new Builder(),lamps=new Builder();
  train.name='Sakura local';
  const sign=destination();
  const glow=new THREE.MeshBasicMaterial({vertexColors:true});
  const lamp=document.createElement('canvas');lamp.width=lamp.height=128;
  const ctx=lamp.getContext('2d')!,g=ctx.createRadialGradient(64,64,0,64,64,64);
  g.addColorStop(0,'#fffefa');g.addColorStop(.16,'#ffe8beaa');g.addColorStop(.48,'#ffbd6b33');g.addColorStop(1,'#ffbb6600');
  ctx.fillStyle=g;ctx.fillRect(0,0,128,128);
  const halo=new THREE.SpriteMaterial({map:new THREE.CanvasTexture(lamp),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending});
  for(const car of [-1,0,1]){
    const x=car*9.95;
    b.box(9.79,1.11,2.56,ivory,x,.51,0,{r:.2});
    b.box(9.8,.55,2.57,ivory,x,2.72,0,{r:.19});
    b.box(9.47,.24,2.31,0xb4aba1,x,3.17,0,{r:.115});
    b.box(8.9,.24,2.18,dark,x,.34,0);
    b.box(3.84,.31,1.78,steel,x,.18,0,{r:.046});
    if(car<1)b.box(.31,2.41,1.86,dark,x+4.974,.62,0);
    for(const s of [-1,1]){
      const z=s*1.23;
      b.box(9.44,.315,.026,green,x,.91,s*1.284);
      for(const y of [1.279,2.91])b.box(9.44,.051,.029,green,x,y,s*1.284);
      b.box(9.38,.082,.19,ivory,x,1.56,s*1.18);
      b.box(9.38,.089,.17,ivory,x,2.67,s*1.18);
      // Glazing spans an open cabin. The ribs and sliding door frames carry the roof.
      for(let i=-4;i<=4;i++){
        const u=x+i*1.024,door=Math.abs(i)===3;
        b.box(.114,1.24,.14,ivory,u-.512,1.53,z);
        if(door){
          for(const a of [-1,1])b.box(.043,2.14,.06,0x897e71,u+a*.484,.62,s*1.302);
          b.box(.045,2.11,.065,ivory,u,.65,s*1.31);
          b.box(.9,.042,.17,steel,u,.565,s*1.29);
          b.box(.97,.082,.046,0xc3b29e,u,2.78,s*1.3);
        }
        for(const y of [1.62,2.64])b.box(.917,.038,.052,brass,u,y,s*1.266);
        for(const a of [-1,1])b.box(.039,1.04,.05,dark,u+a*.451,1.62,z);
        glass.box(.875,1,.012,0x88b3bb,u,1.63,s*1.252);
        b.box(.9,.025,.041,0xb2a692,u,2.45,s*1.269);
        if(!door){
          b.box(.9,.28,.11,0x775851,u,1.54,s*.93,{r:.045});
          if((i+car+3*s+12)%3!==0){
            const skin=0xd7a384;
            b.sphere(.176,[0x3e515a,0x736573,0x8f684a][(i+car+6)%3],u,1.83,s*.7,{sx:1.19,sy:1.5});
            b.sphere(.138,skin,u,2.155,s*.7);
            b.dome(.151,0x392e31,u,2.192,s*.71,1.64);
          }
        }
        if(i%2===0){
          b.box(.024,.195,.024,brass,u,2.52,s*.62);
          b.torus(.064,.013,0xffddac,u,2.46,s*.62,{seg:9});
        }
      }
      b.box(.114,1.20,.14,ivory,x+4.61,1.54,z);
      lamps.box(8.76,.038,.085,0xffedbe,x,2.69,s*.74);
      b.box(9.48,.058,.049,steel,x,3.11,s*1.265);
      const axle=x+s*3.09;
      for(const a of [-1,1]){
        b.cyl(.356,.356,1.91,dark,axle+a*.607,-.517,0,{rx:Math.PI/2,seg:20});
        for(const side of [-1,1])b.cyl(.196,.196,.084,steel,axle+a*.607,.384,side*.99,{rx:Math.PI/2,seg:14});
      }
      b.box(1.88,.14,2.13,0x44464a,axle,.374,0,{r:.042});
      b.box(2.16,.244,1.68,0xaaa9a6,x+s*2.47,3.36,0,{r:.067});
      for(let k=-4;k<=4;k++)b.box(.065,.023,1.23,steel,x+s*2.47+k*.17,3.602,0);
      const nose=x+s*4.78;
      for(const a of [-1,1]){
        b.box(.31,1.34,.246,ivory,nose-s*.04,1.48,a*1.125,{r:.083});
        b.box(.13,1.24,.051,dark,nose,1.55,a*.97);
      }
      if(s===car){
        b.box(.156,1.23,2.07,dark,nose,1.54,0,{r:.072});
        for(const a of [-1,1]){
          b.box(.065,1.06,.896,0x50717b,nose+s*.085,1.63,a*.48,{r:.032});
          b.box(.025,.57,.032,dark,nose+s*.13,1.65,a*.48,{rx:a*.31});
          b.cyl(.163,.163,.131,dark,nose+s*.131,1.115,a*.82,{rz:Math.PI/2});
          lamps.sphere(.117,s>0?0xfff0bd:0xff4031,nose+s*.21,1.18,a*.82,{sx:.42});
          if(s>0){
            const light=new THREE.Sprite(halo);light.position.set(nose+.306,1.18,a*.82);light.scale.setScalar(1.64);train.add(light);
          }
          b.box(.44,.268,.043,green,nose-s*.09,.835,a*1.28,{rz:-s*.55});
        }
        b.box(.056,.22,2.33,green,nose+s*.133,.72,0);
        b.box(.32,.15,2.15,steel,nose+s*.117,.49,0,{r:.065});
        b.box(.39,.2,.38,dark,nose+s*.24,.349,0);
        b.box(.18,.32,1.55,dark,nose+s*.1,2.818,0,{r:.06});
        const board=new THREE.Mesh(new THREE.PlaneGeometry(1.42,.262),sign);
        board.position.set(nose+s*.196,2.98,0);board.rotation.y=s*Math.PI/2;train.add(board);
      }else b.box(.13,1.28,2.3,0x625e53,nose,1.52,0);
    }
    if(car!==0){
      for(const s of [-1,1])for(const a of [-1,1]){
        b.box(.058,1.76,.057,steel,x+s*.42,3.27,a*.45,{rz:s*.53});
        b.box(.054,1.74,.057,steel,x+s*.42,4.76,a*.45,{rz:-s*.53});
      }
      b.box(.14,.076,1.57,dark,x,6.28,0);
    }
  }
  train.add(b.mesh(undefined,true),glass.mesh(new THREE.MeshPhongMaterial({vertexColors:true,transparent:true,opacity:.32,depthWrite:false,shininess:85}),false),lamps.mesh(glow,false));
  return train;
}
