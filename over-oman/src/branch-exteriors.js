import {lots,parkingRows} from './forecourts.js?v=24';
// Street-side detail follows the selected frontage. Source and precision
// vary by branch. See retail-plans.js and the approach review.
export function branchExterior(s,p,front,solid){
  const stone=20,red=21,dark=22,brass=23,ivory=24,steel=29,glass=17,white=11;
  const {style,height:h,ring}=p,{L,band,at,sign}=front(0);
  const c=L/2,lulu=s.id.startsWith('lulu-');
  solid(['fins','fort','stone'].includes(style)?stone:ivory,0,h,ring);
  const reach=style==='fort'?7.5:5.3;
  s.groundPaint=[[17,[...at(0,0),...at(L,0),...at(L,reach),...at(0,reach)]]];
  if(lots[style]){
    const depth=lots[style][0];
    s.groundPaint.push([18,[...at(0,reach),...at(L,reach),...at(L,depth),...at(0,depth)]]);
    for(const {u,d,across} of parkingRows(p)){
      if(across){
        band(white,u,5.04,.012,.014,d+1.34,.095);
        band(white,u-2.52,.095,.012,.014,d+1.32,2.64);
        continue;
      }
      band(white,u-1.34,0.095,0.009,0.014,d+2.52,5.04);
      band(white,u,2.64,0.009,0.014,d+2.52,0.095);
    }
  }
  for(let i=0;i<ring.length/2;i++){
    const side=front(i),m=side.L/2;
    side.band(stone,m,side.L,h-0.74,0.31,0.34,0.46);
    side.band(white,m,side.L,h-0.21,0.21,0.49,0.7);
    side.band(stone,m,side.L,0,0.61,0.17);
    if(i>0)for(let u=2;u<side.L-1;u+=9){
      side.band(stone,u,0.64,0,h-0.7,0.22,0.42);
      side.band(steel,u+0.4,0.083,0,h-0.7,0.23);
    }
  }
  const portal=(u,w,d=1.25)=>{
    band(dark,u,w,0,5.1,d-0.36,d+0.1);
    for(let j=0;j<8;j++){
      const x=u+w*((j+0.5)/8-0.5);
      band(glass,x,w/8-0.086,0.14,4.61,d,d-0.05);
      band(steel,x,w/8-0.06,3.28,0.1,d+0.11);
      band(white,x,w/8-0.11,1.24,0.06,d+0.06);
    }
    for(const a of [-1,1])band(stone,u+a*(w/2+0.46),0.92,0,5.44,d+0.46,d+0.68);
    band(steel,u,w+2,4.93,0.28,d+2.4,d+2.58);
    for(let j=0;j<7;j++)band(26,u+w*(j-3)/7,0.29,4.87,0.07,d+2.2);
    for(let j=0;j<2;j++)band(stone,u,w+2.8,0.005+j*0.067,0.068,d+1.34-j*0.42,d+1.56);
  };
  function glazed(u,w,y,H,d){
    band(dark,u,w,y,H,d-0.09,d);
    const n=Math.ceil(w/1.64);
    for(let j=0;j<n;j++)band(glass,u+w*((j+0.5)/n-0.5),w/n-0.086,y+0.1,H-0.2,d,0.3);
    for(let v=2.28;v<H;v+=2.28)band(steel,u,w,y+v,0.08,d+0.08);
  }
  function arch(u,w,y,H,d){
    glazed(u,w,y,H*0.7,d);
    const pts=[...at(u-w/2,d),y+H*0.69,...at(u+w/2,d),y+H*0.69,...at(u,d),y+H];
    s.p.push([3,0,glass,0,0.42,0,0,pts,[0,1,2]]);
    for(const side of [-1,1]){
      band(ivory,u+side*w/2,0.26,y,H*0.7,d+0.17,d+0.24);
      const line=[];
      for(const x of [0,w/2]){
        const v=y+H*(1-0.6*x/w);
        line.push(...at(u+side*x,d+0.15),v,...at(u+side*x,d+0.15),v+0.28);
      }
      s.p.push([3,0,white,0,0.44,0,0,line,[0,1,2,1,2,3]]);
    }
  }
  let letterHeight=h+0.92,letterDepth=0.55,span=Math.min(29,L*0.26);
  if(style==='sand'||style==='recess'){
    const jalan=style==='sand';
    const portalWidth=jalan?23:30;
    const lift=jalan ? .64 : 1.4;
    // Layered entrance and recessed glass behind the projecting roof edge.
    band(stone,c,portalWidth+1,0,h+lift,2.14,2.42);
    band(ivory,c,portalWidth,0,h+lift-.23,2.35,.3);
    band(brass,c,portalWidth+1.65,h+lift-.42,.39,3.81,4.1);
    glazed(c,13,.3,6.7,2.52);
    portal(c,10.1,2.63);
    for(const side of [-1,1]){
      for(let i=0;i<4;i++){
        const u=c+side*(portalWidth/2+5+i*10.7);
        if(u>L-3||u<3)continue;
        band(stone,u,6.7,.5,h-1.42,.45,.67);
        band(ivory,u,6.16,.74,h-2.1,.59,.24);
        if(i===1||i===3)band(steel,u,4.96,2.1,h-4.8,.66,.16);
      }
      for(let i=0;i<=7;i++)band(steel,c+side*(7.2+i*.87),.055,0,1.15,4.1,.055);
      band(steel,c+side*10.23,6.23,1.08,.075,4.1,.075);
    }
    if(jalan){
      const north=front(3);
      north.band(stone,north.L/2,21,0,h+.5,1.46,1.82);
      north.band(glass,north.L/2,12,.18,5.9,1.6);
      north.band(brass,north.L/2,22,h,.52,2.45,2.74);
    }else{
      letterHeight=h-1.78;letterDepth=.85;
      for(let i=-6;i<=6;i++)band(steel,c+i*1.5,.12,6.86,2.5,2.58);
    }
  }else if(style==='fort'){
    for(let j=0;j<15;j++){
      const u=L*(j+0.5)/15;
      if(Math.abs(u-c)<8)continue;
      band(stone,u,1,0,h+0.7,0.66,0.89);
      band(white,u,1.45,h-0.52,0.39,0.92,1.12);
      arch(u,1.12,5.27,2.51,0.78);
      for(const y of [1.3,3.5])band(dark,u,0.39,y,0.69,0.79);
    }
    band(stone,c,17,0,h+1.36,1.14,1.25);portal(c,11.4,1.94);
    for(let j=0;j<4;j++)arch(c+(j-1.5)*3.35,2.69,5.28,3.48,1.41);
  }else if(style==='arcade'){
    for(let j=0;j<13;j++){
      const x=L*(j+0.5)/13;
      if(Math.abs(x-c)>10)arch(x,4.92,0.4,7.58,0.8);
    }
    band(white,c,18.8,0,h+0.72,2.04,2.32);
    glazed(c,15.4,0.12,h-0.82,2.25);portal(c,10.4,2.77);
    for(const side of [-1,1])band(brass,c+side*8.5,0.61,0,h,2.45,0.61);
  }else if(style==='blue'){
    for(const x of [c]){
      band(stone,x,25,0,h+1.9,1.46,2.3);
      glazed(x,19.8,0,h+0.85,1.78);
      for(const side of [-1,1])band(white,x+side*11,1.2,0,h+2.34,2.24,2.5);
    }
    portal(c,13,2.45);letterDepth=2.9;letterHeight=h-1.65;
    const longSide=front(ring.length/2-1);
    for(const u of [55,151,245]){
      longSide.band(stone,u,25,0,h+1.8,1.33,1.73);
      longSide.band(glass,u,20.7,0.42,h+0.48,1.55);
      for(let i=-5;i<=5;i++)longSide.band(steel,u+i*1.92,0.092,0.42,h+0.48,1.74);
    }
  }else if(style==='screen'){
    for(const side of [-1,1]){
      const u=c+side*20;
      band(dark,u,26,4.64,7.82,0.48,0.62);
      band(35,u,26,4.65,7.82,0.86,0.14);
      band(side<0?21:31,u,26,4.22,0.31,0.88,1.14);
      glazed(c+side*39,7.8,0.32,h-0.75,0.51);
    }
    portal(c,14);letterDepth=1.18;
  }else if(style==='lantern'){
    band(dark,c,19,0,h+3.1,2.4,2.65);
    for(const side of [-1,1]){
      band(red,c+side*9.49,0.24,0,h+3.38,2.58,2.62);
      for(let j=0;j<4;j++)glazed(c+side*(16+11*j),6.81,1.12,7.5,0.44);
    }
    band(red,c,19.4,h+3.1,0.23,2.58,2.66);portal(c,14,3.12);
    letterHeight=h-1.63;
  }else if(style==='fins'){
    for(const side of [-1,1]){
      const u=c+side*0.39*L;
      band(dark,u,6.9,0,h+1.64,1.22,1.4);
      for(let j=0;j<16;j++)band(steel,u,5.86,1.1+j*0.72,0.23,1.41,0.36);
      for(let j=0;j<3;j++)band(stone,c+side*(9+5.45*j),0.54,0,h,0.42,0.55);
    }
    band(red,c,13.2,0,h+0.6,1.12,1.47);portal(c,9,1.43);
  }else if(style==='canopy'){
    for(const side of [-1,1])for(let j=0;j<3;j++){
      const u=c+side*(13.2+8.7*j);
      glazed(u,7.5,0,3.81,0.36);glazed(u,7.5,4.26,4.1,0.36);
    }
    band(dark,c,17,0,h+1.76,2.16,2.25);
    for(let j=0;j<45;j++)band(brass,c+(j-22)*0.37,0.102,5.33,8.1,2.35);
    portal(c,14,2.7);
  }else if(style==='slant'){
    for(let j=0;j<11;j++){
      const x=L*(j+0.5)/11;
      band(steel,x,L/11-0.04,0,h-0.52,0.45,0.6);
      for(let a=0;a<13;a++)band(dark,x+(a-6)*0.18,0.64,a*0.67,0.72,0.74,0.41);
    }
    band(dark,c,20,0,h+1.34,1.11,1.26);
    for(const y of [6.2,9.9])band(steel,c,20.4,y,0.29,1.34);
    portal(c,15,1.66);
  }else if(style==='portal'){
    band(steel,c,19,0,h+2.05,1.1,1.47);
    for(let j=0;j<4;j++)band(dark,c,18.8,j+5.6,0.066,1.18);
    portal(c,12.4,1.91);
  }else{
    for(let j=0;j<13;j++)band(stone,L*(j+0.5)/13,1.54,0,h,0.69,0.83);
    for(const side of [-1,1])portal(c+side*L*0.32,9.8);
  }
  for(const side of [-1,1]){
    const u=c+side*Math.min(33,L*0.246);
    if(letterHeight>h)for(let j=-3;j<=3;j++)band(steel,u+j*span/7,0.091,h-0.29,2.12,0.02);
    const text=lulu?(side>0?'LuLu HYPERMARKET':'اللولو هايبرماركت'):(side>0?'NESTO':'نستو');
    sign(text,lulu?'#008947':'#d72232',u,letterHeight,lulu?span:span*0.62,2.56,letterDepth);
    if(!lulu)sign(side>0?'HYPERMARKET':'هايبرماركت','#007966',u,letterHeight-1.74,span*0.65,1.18,letterDepth);
  }
  for(let j=0;j<L-1;j+=1.25)if(Math.abs(j-c)>7&&style!=='stone')band(Math.floor(j/1.25)%2?33:22,j+0.62,1.22,0.005,0.13,reach,0.19);
}
