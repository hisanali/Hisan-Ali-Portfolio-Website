import * as THREE from 'three';
import { Builder, MAT } from './builder';
import { flatLetters, raisedTitle, type LetterStyle } from './shop-letters';

// Six design units span the available fascia. All fittings are built once and
// batched by material; the relief letters keep their night enamel shader.
export function architecturalType(id:string,name:string,width:number,sale:boolean){
  const metal=new Builder(), light=new Builder();
  const brass=0xd99e4c, ivory=0xffefce, steel=0xa9bbc5, ink=0x142331;
  const box=(x:number,y:number,w:number,h:number,c:number,z=-.1,d=.2,r=0)=>
    metal.box(w,h,d,c,x,y-h/2,z,{r});
  const strip=(x:number,y:number,w:number,h:number,c:number,z=.035)=>
    light.box(w,h,.025,c,x,y-h/2,z);
  const bulbs=(y:number,n:number,w:number,z:number,c=0xffda83)=>{
    for(let i=0;i<n;i++)light.sphere(.035,c,w*(i/(n-1)-.5),y,z,{seg:6,rings:4});
  };
  const copy=(s:string,x:number,y:number,w:number,h:number,color:number,z:number)=>{
    const geo=flatLetters(s,w,h);
    geo.center();light.custom(geo,color,x,y,z);
  };
  const rail=()=>{for(const y of [-.19,.19])box(0,y,5.1,.051,ink,-.176,.072);};
  const round=(x:number,y:number,r:number,c:number,z:number,sx=1)=>
    metal.cyl(r,r,.09,c,x,y-.045,z,{rx:Math.PI/2,seg:36,sx});
  const serif=name.toLowerCase().replace(/\b\w/g,c=>c.toUpperCase());
  const ctx=document.createElement('canvas').getContext('2d')!;
  ctx.canvas.width=640;ctx.canvas.height=176;
  function letters(text:string,style:LetterStyle,color:string,x=0,y=0,w=5.35,size=98,z=.025){
    const m=raisedTitle(ctx,text,320,115,w*640/6,size,style,color,6,1.65);
    m.geometry.center();
    m.geometry.computeBoundingBox();
    m.position.set(x,y,z-m.geometry.boundingBox!.min.z);
    return m;
  }
  let title:THREE.Mesh;
  switch(id){
    case 'burger': {
      // Chrome streamliner with a folded red arrow and a tilted wordmark.
      for(const s of [-1,1])for(let i=0;i<3;i++)
        box(s*2.55,.22-i*.21,1.22-i*.2,.098,steel,-.135,.14,.038);
      metal.fin([[-2.7,-.55],[-2.46,.48],[2.25,.59],[2.21,.8],[3,.06],[2.1,-.67],[2.13,-.45]],.21,0xb51f24,0,0,-.105);
      title=letters(name,'slanted','#fff3bc',-.18,.04,4.25,92);
      title.rotation.z=.027;
      for(let i=-3;i<=3;i++)light.sphere(.047,0xffdb69,2.79-Math.abs(i)*.16,.06+i*.155,.054,{seg:8});
      break;
    }
    case 'coffee':
      rail();
      for(let i=-13;i<=13;i++)box(i*.21,0,.167,.93+(13-Math.abs(i))*.019,i%2?0x563422:0x724730,-.058,.11,.012);
      title=letters(serif,'serif','#fff1c8',0,.035,4.72,98,.075);
      for(const s of [-1,1]){
        box(s*1.59,.72,.067,.065,brass,.143,.56);
        metal.cyl(.083,.225,.16,0x18473b,s*1.59,.55,.41);
        light.cyl(.176,.175,.025,ivory,s*1.59,.53,.41);
      }
      break;
    case 'pizza':
      rail();
      for(let i=-1;i<=1;i++)box(i*1.88,0,1.87,1.04,[0x126447,0xffedbc,0xae2725][i+1],-.14,.14);
      box(0,0,5.25,.81,0x2d2021,-.02,.15,.07);
      title=letters(name,'italic','#ffeab2',0,0,4.89,91,.07);
      break;
    case 'bakery':
      round(0,0,.801,brass,-.09,3.55);round(0,0,.747,0x692f31,.016,3.68);
      title=letters(serif,'serif','#ffebbd',0,0,4.55,96,.08);
      copy('BOULANGERIE',0,.491,1.9,.128,brass,.078);
      for(const s of [-1,1])for(let i=0;i<6;i++)
        metal.sphere(.08,brass,s*(.12+i*.158),-.499+.005*i*i,.094,{sy:.48,rz:s*.42,seg:8});
      break;
    case 'noodles':
      box(0,.47,5.95,.123,0x3d2118);
      for(let i=-3;i<=3;i++)box(i*.751,-.084,.736,1.04,i%2?0x8e221c:0x9f261c);
      for(const s of [-1,1]){
        metal.sphere(.294,0xdf3521,s*2.71,0,.27,{sy:1.53,seg:14});
        for(const y of [-.44,.43])box(s*2.71,y,.31,.085,ink,.27,.28);
        for(let i=-2;i<=2;i++)metal.torus(.292-.013*i*i,.012,0x73211b,s*2.71,i*.124,.27,{rx:Math.PI/2,seg:14,rings:4});
      }
      title=letters(serif,'italic','#fff0c5',0,0,4.47,96);
      break;
    case 'arcade':
      for(let i=-3;i<=3;i++)box(0,i*.169,5.92-Math.abs(i)*.31,.17,0x29184b);
      for(const s of [-1,1])for(let i=0;i<3;i++)strip(s*(2.47+i*.156),.429-i*.169,.156,.151,0xff55af);
      strip(0,-.52,4.8,.055,0x48eaff);strip(0,.52,4.8,.055,0xff55af);
      title=letters(name,'block','#7afff6',0,0,4.68,98);
      break;
    case 'boba':
      rail();
      for(let i=-2;i<=2;i++)round(i*.975,0,.646,i%2?0x9c4566:0xad5074,-.08-Math.abs(i)*.012);
      title=letters(serif,'serif','#fff6e8',0,.024,4.36,113);
      for(let i=-4;i<=4;i++)light.sphere(.061,i%2?ivory:0xffabbe,i*.205,-.48,.047,{seg:8});
      break;
    case 'supermarket':
      box(0,.21,5.98,.897,0x144333);
      for(let i=-8;i<=8;i++){
        const c=i%2?0x348752:ivory;
        metal.box(.351,.095,.7,c,i*.352,-.305,.248,{rx:.32});
        box(i*.352,-.468,.35,.228,c,.57,.096,.041);
      }
      title=letters(serif,'serif','#ffefaf',0,.24,5.38,85);
      break;
    case 'icecream':
      rail();
      for(let i=-4;i<=4;i++)round(i*.61,0,.484,0xffb2b5,-.061-Math.abs(i)*.009);
      title=letters(serif,'italic','#782048',0,.02,4.8,92,.037);
      break;
    case 'carwash':
      for(let i=0;i<3;i++){
        const y=.14*(i-1);
        metal.fin([[-3,y-.41],[-1.65,y-.56],[1.6,y-.45],[3,y-.08],[3,y+.48],[1.6,y+.19],[-1.65,y+.07],[-3,y+.27]],.09,[0x37bece,0xe0ffff,0x095881][i],0,0,-.238+i*.101);
      }
      title=letters(name,'slanted','#fbffff',-.18,.061,4.7,74,.036);
      break;
    case 'petrol':
      box(0,0,5.97,.98,0xf1b427,-.11,.33);
      for(let i=0;i<3;i++)metal.box(.171,.874,.074,0xb62e17,2.12+i*.29,-.437,.078,{rz:-.34});
      strip(0,-.51,5.95,.072,0xffedb3,.084);
      title=letters(name,'slanted','#241b20',-.55,0,4.38,101,.074);
      break;
    case 'fashion':
      rail();
      box(0,.01,5.55,.99,0x231e26,-.1,.072);
      for(const s of [-1,1])box(s*2.837,0,.054,1.28,brass);
      title=letters(name,'serif','#ffe1ad',0,0,4.95,85,.075);
      break;
    case 'electronics':
      for(let i=-6;i<=6;i++){
        const h=1.09+.24*Math.cos(i*1.047);
        box(i*.448,0,.431,h,ink);strip(i*.448,h/2-.061,.392,.041,0x46dfff);
      }
      title=letters(name,'block','#aaf4ff',0,0,5,85);
      break;
    case 'cinema':
      box(0,.13,5.81,1.33,0x541927,.105,.68,.075);
      box(0,-.24,5.58,.444,ivory,.451,.062);
      for(let i=0;i<3;i++)box(0,.798+.109*i,3.11-i*.82,.11,brass,.116,.342);
      bulbs(.684,24,5.46,.477);bulbs(-.536,24,5.46,.477);
      copy('NOW SHOWING    SCREEN 01',0,-.243,4.82,.187,ink,.49);
      title=letters(name,'serif','#ffdf92',0,.31,5.37,75,.468);
      break;
    case 'gym':
      rail();
      for(const s of [-1,1])for(let i=0;i<2;i++)
        metal.box(.144,.963,.18,i?0xdb5127:steel,s*(2.43+i*.263),-.48,.02,{rz:-s*.32});
      title=letters(name,'slanted','#fff4cf',0,0,4.33,109,.064);
      break;
    case 'furniture':
      for(let i=-2;i<=2;i++)box(0,i*.218,5.44+.22*Math.cos(i),.204,i%2?0x87532f:0x69412b);
      for(const s of [-1,1])box(s*2.43,0,.119,1.33,ink,.065,.103);
      title=letters(serif,'serif','#fff1cb',0,0,4.39,93,.044);
      break;
    case 'hotel':
      rail();
      for(let i=-4;i<=4;i++)box(i*.193,.594,.162,.68-Math.abs(i)*.134,brass);
      box(0,0,5.71,.82,0x113738,-.016,.138);
      for(const s of [-1,1])for(let i=0;i<3;i++)box(s*2.65,.09-i*.153,.83-i*.115,.056,brass,.083,.052);
      title=letters(name,'serif','#ffda8c',0,.016,4.37,85,.085);
      break;
    case 'factory':
      for(let i=0;i<4;i++)metal.fin([[0,0],[1.45,.51],[1.45,0]],.175,0xb4562f,-2.9+i*1.45,.26,-.109);
      box(0,-.08,5.8,.85,0x343940);
      title=letters(name,'block','#ffbd68',0,-.098,5.37,87);
      break;
    case 'warehouse':
      box(0,0,5.92,1.076,0x28445a);
      for(let i=-15;i<=15;i++)box(i*.186,0,.043,1.039,0x466177,.014,.048);
      for(const s of [-1,1])box(s*2.944,0,.111,1.149,0xf6ad25,.045,.151);
      title=letters(name,'block','#fff8dc',0,0,5.38,90,.064);
      break;
    case 'mall':
      rail();
      for(let i=-1;i<=1;i++){
        round(i*1.81,.307,.55,0x98703c,-.07-Math.abs(i)*.01,1.69);
        round(i*1.81,.307,.481,0x154538,.037-Math.abs(i)*.01,1.72);
      }
      box(0,-.036,5.66,.89,0x154538,.071,.093);
      title=letters(name,'serif','#fff3c1',0,0,5.21,94,.143);
      break;
    case 'airport':
      box(0,0,6,1.14,0x102c4a);
      strip(-2.44,0,.98,1.12,0xffbf39);
      copy('T1',-2.45,0,.77,.43,ink,.067);
      title=letters(name,'block','#ffffff',.49,.126,4.56,83);
      copy('DEPARTURES',.47,-.303,3.65,.185,ivory,.025);
      break;
    default:return;
  }
  if(sale){
    box(0,-.79,1.94,.392,0x9d2520,.604,.115);
    copy('FOR SALE',0,-.79,1.68,.212,ivory,.674);
    for(const s of [-1,1])box(s*.764,-.56,.046,.221,brass,.297,.644);
  }
  const sign=metal.mesh(MAT.solid,false);
  sign.name='shop-sign-'+id;
  sign.scale.setScalar(width/6);
  sign.add(title);
  if(!light.empty)sign.add(light.mesh(MAT.glow,false));
  return sign;
}
