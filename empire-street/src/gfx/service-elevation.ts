import {Builder,shade} from './builder';

// Rear wall is at local z=0, looking out towards negative z. Keep the
// projections shallow at walking height so the service alley stays open.
export function serviceElevation(b:Builder,lit:Builder,width:number,h:number,seed:number,accent:number,ground:boolean){
  const industrial=seed%4===0,classic=seed%4===1;
  const frame=industrial?0x354456:classic?0x614233:0x273d47;
  const stone=classic?0xf0d9ad:0xbec5bd;
  const rows=Math.max(1,Math.round(h/2.87)),step=h/rows;
  const bays=Math.max(3,Math.round(width/(industrial?3.5:2.79))),pitch=width/bays;
  for(let i=0;i<rows;i++){
    const y=i*step;
    b.box(width,.16,.18,frame,width/2,y+.02,-.08);
    b.box(width,.105,.25,stone,width/2,y+step-.14,-.115);
    for(let j=0;j<bays;j++){
      const x=pitch*(j+.5);
      const door=ground&&!i&&j===Math.floor(.74*bays);
      const wide=industrial&&ground&&!i&&j===0;
      const w=door?1.23:pitch*(wide?.82:classic?.57:.73);
      const sill=door||wide?.035:step*.26;
      const tall=step*.8-sill;
      b.box(.138,step-.23,.178,stone,x-pitch/2,y+.14,-.07);
      b.box(w+.145,tall+.12,.12,frame,x,y+sill-.04,-.09);
      if(door||wide){
        b.box(w,tall,.05,shade(frame,.28),x,y+sill,-.17);
        if(wide){
          for(let k=1;k<10;k++)b.box(w,.031,.051,frame,x,y+k*tall/10,-.19);
        }else{
          b.box(.79,.54,.036,0x203542,x,y+tall-.71,-.207);
          b.box(.24,.058,.083,0xdab578,x-.39,y+.94,-.224);
        }
        b.box(w+.58,.127,.78,accent,x,y+tall+.16,-.37);
        lit.box(w*.76,.038,.102,0xffdea0,x,y+tall+.113,-.567);
      }else{
        const warm=(i*17+j*7+seed)%5<2;
        b.box(w,tall,.033,warm?0x59717a:0x253f51,x,y+sill,-.162);
        if(warm)lit.box(w-.06,tall-.04,.014,seed%2?0xffce84:0xffe3af,x,y+sill+.02,-.186);
        b.box(.059,tall,.056,frame,x,y+sill,-.2);
        b.box(w,.055,.058,frame,x,y+sill+tall*.73,-.2);
        b.box(w+.26,.088,.32,stone,x,y+sill-.084,-.15);
        if(!industrial&&(j+seed+i)%3===0){
          b.box(w,.216,.26,0x995439,x,y+sill-.015,-.296);
          for(let k=-2;k<=2;k++)b.sphere(.15,k%2?0x55874a:0x345b3d,x+k*w*.177,y+sill+.212,-.3,{seg:6,rings:4});
        }else if(!ground&&!i&&j%3===1){
          b.box(w+.24,.087,.71,frame,x,y+sill-.12,-.38);
          for(let k=-3;k<=3;k++)b.box(.037,.646,.04,frame,x+k*w/6,y+sill-.062,-.69);
          b.box(w+.17,.066,.054,accent,x,y+sill+.562,-.69);
        }
      }
    }
  }
  b.cyl(.063,.063,h,frame,width-.15,0,-.19,{seg:7});
  for(let y=.4;y<h;y+=1.75)b.cyl(.08,.08,.057,stone,width-.15,y,-.19,{seg:7});
}
