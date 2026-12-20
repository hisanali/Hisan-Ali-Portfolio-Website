import {Builder} from './builder';

// Work in sign heights, with the enamel surface at z=0. Merge the complete
// ornament into one mesh so the tiny parts don't each cost a draw call.
export function tradeSculpture(id:string){
  const b=new Builder();
  const cream=0xffedc6, gold=0xffb43c, red=0xef4539, ink=0x20283c, mint=0x58d7bc;
  const ball=(x:number,y:number,r:number,c:number,z=.28,sy=1)=>
    b.sphere(r,c,x,y,z,{sy,seg:10,rings:6});
  const bar=(x:number,y:number,w:number,h:number,c:number,angle=0,z=.27,d=.19)=>
    b.box(w,h,d,c,x,y-h/2,z,{rz:angle,r:.026});
  const disk=(x:number,y:number,r:number,c:number,z=.27)=>
    b.cyl(r,r,.084,c,x,y-.042,z,{rx:Math.PI/2,seg:20});
  const ring=(x:number,y:number,r:number,c:number,z=.32)=>
    b.torus(r,.034,c,x,y,z,{seg:20,rings:5});
  switch(id){
    case 'burger':
      for(const [y,r,c] of [[-.23,.36,0xe28831],[-.13,.39,0x713829],[-.045,.4,gold],[.02,.38,red],[.09,.39,0x6ecc47]])
        b.cyl(r,r-.02,.09,c,0,y-.045,.37,{seg:14,sz:.82});
      ball(0,.15,.39,0xffad45,.37,.59);
      for(let i=-2;i<=2;i++)ball(i*.105,.31-.017*i*i,.024,cream,.575,.65);
      break;
    case 'coffee':
      ring(.26,0,.14,gold);
      b.cyl(.29,.19,.43,cream,0,-.25,.32);
      b.cyl(.26,.26,.017,0x492415,0,.18,.32);
      b.cyl(.36,.31,.055,gold,0,-.29,.32);
      for(const i of [-1,1])bar(.094*i,.32,.04,.17,cream,-.28);
      break;
    case 'bakery':
      for(let i=-2;i<=2;i++){
        const a=Math.abs(i);
        b.sphere(.22,a===1?0xd88122:gold,.126*i,.09-a*a*.046,.31,{sx:.74,rz:i*.38,seg:10,rings:7});
      }
      break;
    case 'pizza':
      b.cyl(.41,.41,.15,gold,0,-.075,.28,{rx:Math.PI/2,seg:3});
      bar(0,-.21,.74,.11,0xda7120,0,.35);
      for(const i of [-1,1])disk(i*.14,-.07,.068,red,.373);
      disk(0,.126,.06,red,.373);
      break;
    case 'icecream':
      b.cyl(.197,.018,.44,0xd88834,0,-.43,.26);
      for(const i of [-1,1])ball(.124*i,.09,.17,i<0?mint:cream);
      ball(0,.27,.17,0xff7ca1);ball(.04,.444,.065,red);
      break;
    case 'supermarket':
    case 'mall':
      ring(0,.18,.177,gold);
      bar(0,-.066,.61,.52,id==='mall'?0xa74567:mint,0,.3,.27);
      if(id==='mall')for(const i of [-1,0,1])bar(i*.12,-.08,.057,.23-Math.abs(i)*.08,gold,0,.45);
      else {ball(0,-.092,.15,red,.45);bar(.063,.08,.16,.065,0x83bf38,.5,.45);}
      break;
    case 'carwash':
      for(const [x,y,r] of [[-.2,.19,.1],[.03,.29,.085],[.25,.17,.055]])ring(x,y,r,0x94f7ff);
      bar(0,0,.45,.19,0x71c7fa);bar(0,-.115,.7,.18,mint);
      for(const i of [-1,1]){disk(i*.222,-.212,.088,ink);disk(i*.25,-.09,.05,cream,.39);}
      break;
    case 'petrol':
      bar(-.065,0,.44,.65,red);bar(-.065,.14,.33,.19,cream,0,.36);
      bar(.246,-.05,.065,.43,ink);bar(.2,-.245,.16,.068,ink);
      bar(.245,.18,.084,.19,gold,.36);
      break;
    case 'fashion':
      ring(0,.25,.079,gold);
      for(const i of [-1,1])bar(i*.178,.044,.44,.058,cream,-i*.56);
      bar(0,-.08,.77,.053,cream);
      bar(-.094,-.19,.27,.32,0xf57889,0,.36);
      break;
    case 'electronics':
      bar(0,.05,.74,.49,ink);bar(0,.05,.65,.39,0x52ccee,0,.37);
      bar(0,-.23,.09,.2,cream);bar(0,-.32,.39,.055,cream);
      bar(0,.124,.1,.225,gold,-.66,.49);bar(.02,-.024,.1,.23,gold,-.66,.49);
      break;
    case 'cinema':
      disk(0,0,.38,gold);ring(0,0,.33,cream);
      for(let i=0;i<5;i++)disk(.19*Math.sin(i*1.257),.19*Math.cos(i*1.257),.079,ink,.323);
      disk(0,0,.042,red,.329);
      break;
    case 'gym':
      bar(0,0,.85,.074,cream);
      for(const i of [-1,1]){bar(i*.245,0,.119,.52,red);bar(i*.354,0,.079,.35,ink);}
      break;
    case 'furniture':
      bar(0,.074,.63,.37,0x43ad9a,0,.24,.22);
      bar(0,-.125,.63,.15,cream,0,.39,.32);
      for(const i of [-1,1]){bar(i*.313,-.058,.128,.25,mint,0,.4,.32);bar(i*.24,-.23,.08,.12,gold);}
      break;
    case 'hotel':
      ring(-.18,.17,.157,gold);bar(.089,-.096,.56,.08,gold,-.78);
      bar(.274,-.184,.084,.157,gold,-.78);
      break;
    case 'factory':
      disk(0,0,.296,0x7290a5);ring(0,0,.15,cream);
      for(let i=0;i<8;i++)bar(.315*Math.sin(i*.785),.315*Math.cos(i*.785),.112,.13,gold,-i*.785);
      break;
    case 'warehouse':
      bar(0,0,.594,.581,0xd69754,0,.37,.47);
      bar(0,.091,.123,.407,cream,0,.615,.035);
      bar(.145,-.159,.176,.097,ink,0,.615,.035);
      break;
    case 'airport':
      bar(0,0,.112,.86,cream);bar(0,-.3,.343,.088,0x64cced);
      for(const i of [-1,1])bar(.182*i,.035,.46,.136,cream,-i*.43);
      break;
    case 'noodles':
      for(const i of [0,1])bar(.1+i*.089,.199,.033,.533,gold,-.54);
      b.cyl(.364,.185,.274,red,0,-.27,.34);
      b.cyl(.375,.375,.056,cream,0,-.02,.34);
      break;
    case 'arcade':
      bar(0,-.204,.64,.217,0x835ed8);bar(-.08,.014,.094,.37,cream);
      ball(-.08,.233,.157,red);ball(.173,-.081,.065,gold);
      break;
    case 'boba':
      bar(.108,.279,.065,.304,0xf15d98,-.34);
      b.cyl(.236,.17,.53,0xffbb80,0,-.34,.29);b.cyl(.27,.27,.068,cream,0,.164,.29);
      for(let i=-1;i<=1;i++)ball(.103*i,-.228,.043,ink,.465);
      break;
    default:return;
  }
  // Short stem seats the sculpture into its letter case.
  b.cyl(.095,.095,.28,ink,0,-.14,.135,{rx:Math.PI/2,seg:8});
  const mesh=b.mesh(undefined,false);
  mesh.name='trade-'+id;
  return mesh;
}
