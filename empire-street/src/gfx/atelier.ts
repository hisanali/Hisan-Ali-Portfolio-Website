import {Builder} from './builder';
import {cord} from './kit';
import {drape} from './tailoring';

type Point=[number,number,number];

// Sweep locks back to a pinned knot. Narrow highlight fibres break up the
// edge of each lock without transparent cards or per-frame geometry.
export function pinnedHair(){
  const b=new Builder();
  const lock=(path:Point[],r:number,i:number)=>{
    cord(b,path,r,[0x713926,0x924826,0x803820,0xa6512a][i%4],.26,10);
    for(let j=0;j<3;j++){
      const a=j*2.4+i;
      cord(b,path.map(([x,y,z],k)=>{
        const d=r*(1-.72*(k/(path.length-1))**2);
        return [x+d*Math.cos(a+.28*k),y+d*Math.sin(a+.28*k),z+d*.34];
      }),j===0?.0035:.002,j===0?0xde9150:0x50231b,.1,10);
    }
  };
  b.sphere(.238,0x612d21,0,.041,-.058,{sy:1.04,sz:.91,seg:20,rings:13});
  for(const s of [-1,1]){
    for(let j=0;j<10;j++){
      const t=j/9;
      lock([[s*.171,.137-.183*t,.054],[s*.219,.145-.217*t,.004],
        [s*(.162+.031*t),.206-.277*t,-.148],[s*.083,.239-.161*t,-.221],[0,.226,-.183]],.041,j);
    }
    b.sphere(.056,0x753521,s*.187,.042,.068,{sx:.65,sy:1.89,sz:1.53});
    b.sphere(.046,0xe5a078,s*.219,-.051,.058,{sy:1.33,sx:.67});
    lock([[s*.16,.165,.139],[s*.221,.106,.098],[s*.21,.011,.113],[s*.227,-.072,.099],[s*.201,-.104,.12]],.019,2);
    for(let j=0;j<3;j++)lock([[s*.13,.014,-.19],[s*.11,-.128,-.18],[s*(.14+j*.022),-.187,-.115],[s*.13,-.231+j*.023,-.092]],.014,j);
    b.sphere(.014,0xf8cb75,s*.232,-.109,.047);
  }
  for(let i=-5;i<=5;i++){
    const x=.032*i;
    lock([[x,-.105,-.137],[x,-.056,-.267+.06*(i/5)**2],[x*.76,.077,-.267],[x*.38,.19,-.232],[0,.251,-.2]],.03,i+5);
  }
  for(let i=-6;i<=6;i++){
    const t=i/6,x=t*.157;
    lock([[x,.155-.045*t*t,.116],[x-.021,.223-.061*t*t,.117],[x,.275-.048*t*t,-.038],[x*.8,.263,-.122],[0,.23,-.189]],.039,i+6);
  }
  for(let i=0;i<6;i++){
    const t=i*.013;
    lock([[.097,.207,.105],[.046,.231-t,.155+t],[-.073,.205-t,.181+t*.65],[-.174,.142-t,.132+t*.4],[-.21,.055-t,.071]],.026,i);
  }
  lock([[.09,.187,.126],[.152,.119,.174],[.187,.06,.143],[.168,.013,.162]],.016,1);
  b.sphere(.118,0x653321,.018,.25,-.185,{sx:1.14,seg:14});
  for(let i=0;i<12;i++){
    const a=i*Math.PI/6;
    const path:Point[]=[];
    for(let j=0;j<=6;j++){
      const t=j*.52,r=.124*Math.sin(t);
      path.push([.018+r*Math.cos(a+t*.43),.25+r*Math.sin(a+t*.43),-.185+.118*Math.cos(t)]);
    }
    lock(path,.034,i);
  }
  b.torus(.105,.014,0x295756,.01,.204,-.154,{rx:-.64,seg:20});
  return b.geometry();
}

export function baker(){
  const b=new Builder(),linen=0xa05b32,leather=0x693925,thread=0xffd28a;
  drape(b,[[-.132,.295,.275],[-.113,.292,.263],[-.026,.254,.202],[.092,.215,.168],[.13,.215,.164]],linen,12);
  b.cyl(.224,.228,.045,leather,0,.09,0,{sz:.81,seg:24});
  b.box(.246,.19,.027,linen,0,.13,.163,{r:.012});
  b.box(.249,.017,.03,0xc78449,0,.314,.164,{r:.006});
  // The same continuous shoulder path joins the bib and crossed waist ties.
  for(const side of [-1,1]){
    const path:Point[]=[[.097,.29,.169],[.111,.365,.143],[.122,.438,.099],[.119,.467,.006],[.116,.444,-.093],[.091,.356,-.16],[.009,.253,-.176],[-.12,.093,-.157]];
    for(let j=-1;j<=1;j++)cord(b,path.map(([x,y,z])=>[side*x+j*.011,y,z]),.009,j===0?0x855039:leather,1,16);
    b.sphere(.015,0xe6b054,side*.099,.297,.181,{sz:.44});
    for(let i=0;i<9;i++)b.box(.003,.01,.003,thread,side*.112,.14+i*.019,.179);
    b.sphere(.055,leather,side*.055,.09,-.187,{sy:.57,sz:.42,rz:side*.43});
    cord(b,[[0,.09,-.202],[side*.052,.009,-.217],[side*.076,-.112,-.271]],.014,leather,.73);
    // Printed kerchief tied at the side of the neck.
    b.torus(.105,.027,side>0?0x28605d:0x204344,0,.482+side*.013,0,{rx:1.55+side*.13,seg:20});
  }
  b.sphere(.034,0x357973,-.079,.454,.098);
  for(const x of [-.114,-.063])cord(b,[[-.079,.454,.098],[x,.415,.136],[x-.024,.365,.151]],.024,0x28605d,.19);
  b.box(.179,.106,.015,0x7a4128,0,-.061,.214,{rx:-.53,r:.007});
  b.box(.185,.014,.016,0xcf8950,0,.031,.192,{rx:-.53});
  for(let j=-5;j<=5;j++)b.box(.009,.002,.003,thread,.015*j,.036,.203);
  b.box(.096,.044,.009,0xe1bc83,.035,.219,.181,{r:.004});
  for(const a of [-.7,0,.7])b.sphere(.006,0x67341b,.035+a*.021,.241,.188,{sy:2,rz:a});
  return b.geometry();
}

// One reusable mesh per cut. Sweep each lock from inside the crown to a
// tapered tip so the parting and the nape hold up in profile and chase view.
export const cuts=['capWaves','capTail','coils','halo','pageBob','silverSweep','copperWave'] as const;
export type Cut=typeof cuts[number];
export function cutMesh(style:Cut){
  const b=new Builder();
  const palette=style==='silverSweep'?[0x655952,0x92857c,0xc5b7ab]:
    style==='copperWave'?[0x78301a,0xa64c23,0xd07d3d]:
    style==='coils'||style==='halo'?[0x201419,0x382124,0x573734]:
    style==='pageBob'?[0x1e151b,0x322326,0x513331]:[0x321c18,0x502a1d,0x77462c];
  const lock=(points:Point[],r:number,i:number)=>{
    cord(b,points,r,palette[i%3===0?0:1],.11,8);
    if(i%2===0)cord(b,points.map(([x,y,z],k)=>[x,y+r*.84*(1-(k/points.length)**2),z+r*.43]),r*.12,palette[2],.12,7);
  };
  const cap=style==='capWaves'||style==='capTail';
  const bob=style==='pageBob';
  const halo=style==='halo';
  b.sphere(.236,palette[0],0,cap?.008:.048,-.055,{sx:.97,sy:cap?.87:1.03,sz:.92,seg:16,rings:11});
  for(const s of [-1,1]){
    for(let j=0;j<5;j++){
      const z=.084-j*.052;
      lock([[s*.16,.12,z],[s*.214,.069,z+.016],[s*.219,.023,z],[s*.20,-.021-j*.017,z-.042],[s*.175,-.041-j*.017,z-.075]],.044,j);
    }
    if(bob||style==='capTail'||halo)b.sphere(.013,0xe4b576,s*.228,-.11,.046,{seg:7});
  }
  if(cap){
    for(let i=-4;i<=4;i++){
      const x=i*.037;
      lock([[x,.08,-.175],[x+.034,.027,-.221],[x,-.075,-.207],[x-.023,-.146,-.171],[x+.014,-.161,-.135]],.046,i+4);
    }
    if(style==='capTail'){
      for(let i=0;i<9;i++){
        const x=.061*Math.cos(i*.7),z=.052*Math.sin(i*.7);
        lock([[0,.019,-.193],[x,.024,-.29+z],[x-.02,-.105,-.328+z],[x+.014,-.25,-.33+z],[x+.047,-.316,-.375+z]],.04,i);
      }
      b.torus(.082,.018,0xc98231,0,.01,-.266,{seg:12});
    }
  }else if(style==='coils'||halo){
    for(let row=0;row<3;row++){
      const n=[8,13,11][row];
      for(let j=0;j<n;j++){
        const a=j*6.283/n+row*.31;
        if(row===2&&Math.cos(a)>.53)continue;
        const radius=[.125,.217,halo?.27:.222][row];
        const y=[.252,.177,halo?.005:.047][row]+.017*Math.sin(j*7);
        const points:Point[]=[];
        for(let k=0;k<9;k++){
          const t=k*1.02,d=radius-.041*Math.cos(t);
          points.push([d*Math.sin(a)+.045*Math.sin(t)*Math.cos(a),y+.054*Math.cos(t)-k*.008,d*Math.cos(a)-.045*Math.sin(t)*Math.sin(a)]);
        }
        const r=(halo?.088:.074)+.007*Math.sin(j*4);
        b.sphere(r,palette[j%2],radius*Math.sin(a),y-.025,radius*Math.cos(a),{seg:8,rings:6});
        cord(b,points,.024,palette[j%3?1:2],.52,14);
      }
    }
    if(halo)for(let i=0;i<12;i++){
      b.push(0,0,0,1.07+i*.37);
      lock([[0,.08,.21],[.051,-.057,.28],[0,-.132,.265],[-.064,-.186,.212],[.04,-.227,.184]],.081,i);
      b.pop();
    }
  }else if(bob){
    for(let i=0;i<23;i++){
      const a=.94+i*.2;
      b.push(0,0,0,a);
      lock([[.024,.232,.058],[0,.176,.188],[-.014,.023,.246],[.013,-.136,.247],[.036,-.237+.024*Math.cos(5*a),.168]],.053,i);
      b.pop();
    }
    for(const s of [-1,1])for(let j=0;j<5;j++){
      const h=.254-.018*j;
      lock([[.029,h,.074],[s*.113,h-.014,.145],[s*.18,h-.084,.157],[s*.215,.034,.095],[s*.196,-.145+j*.022,.115]],.032,j);
    }
  }else{
    const grey=style==='silverSweep';
    for(let i=-6;i<=6;i++){
      const x=i*.029, y=.26-.078*(i/6)**2, z=.205-.077*(i/6)**2;
      lock([[x,.091,-.168],[x-.034,y,-.087],[x+.024,y+.019,.064],[x+.043,y-.028,z],[x-.021,y-.082,z+.004]],.052,i+6);
    }
    for(let j=0;j<6;j++){
      const h=.272-j*.015;
      lock([[.145,.174,.063],[.058,h,.153],[-.052,h+.012,.192],[-.155,h-.07,.163],[-.209,.051,.076]],.029,j);
    }
    if(grey)for(const s of [-1,1])for(let j=0;j<3;j++)
      cord(b,[[s*.146,.174,.116],[s*.21,.117,.082-j*.027],[s*.225,.039,.012-j*.028],[s*.197,-.02,-.095]],.009,0xcfc3b3,.1,7);
  }
  return b.geometry();
}
