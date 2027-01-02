// Street View references supplied for the western road. Lot matches are approximate.
export const villas = new Map([[2263,0xead2a7],[2229,0xfffaf0],[2311,0xf5d59f],[3090,0xead2a7],[2266,0xeee6d7]]);
export function villa(b,id,w,h){
  const white=id===2229, twin=id===3090||id===2263, modern=id===2266;
  const paint=villas.get(id),trim=white?0xece6dc:modern?0xb6b2ac:0xd39961;
  const box=(a,c,y,t,d,col,m='wall')=>b.box(m,a,c,y,t,-d,.006,col,'s');
  const mid=w/2;
  b.face('wall',0,w,0,h,0,paint);
  box(-.08,w+.08,h-.12,h+.04,.17,trim);
  box(mid-w*.145,mid+w*.145,h,h+.86,.04,paint);
  box(mid-w*.15,mid+w*.15,h+.83,h+.95,.15,trim);
  if(!white&&!modern){
    box(0,w,h-1.15,h-1.04,.09,trim);
    for(let y=2.9;y<h-1.2;y+=twin?.48:1.85)box(0,w,y,y+.027,.024,0xc4a47d);
    if(twin)for(let x=.1;x<w;x+=.36)box(x,x+.13,h-.27,h-.11,.12,trim);
  }
  box(mid-.81,mid+.81,0,2.25,.085,0x432e24,'wood');
  if(!white&&!modern){
    for(let i=-16;i<=16;i++){
      const x=i*.049;
      box(mid+x-.025,mid+x+.025,2.24,2.25+Math.sqrt(.66-x*x),.084,0x432e24,'wood');
    }
    box(mid-1.16,mid+1.16,3.26,3.39,.16,trim);
  }
  if(white){
    // Bow window with individual bronze mullions and a curved plaster skirt.
    const point=i=>[mid+(i-6)*w*.024,-.14-1.12*Math.sin(Math.PI*i/12)];
    for(let i=0;i<12;i++){
      const [a,z]=point(i),[c,u]=point(i+1);
      for(const [y,t,col] of [[2.95,4.2,paint],[4.2,6.62,i%3?0x647070:0x7a8580],[6.62,7.38,paint]])
        b.quad('plain',[c,y,u],[a,y,z],[a,t,z],[c,t,u],col);
      b.box('metal',a-.026,a+.026,4.18,6.65,z-.04,z+.04,0x393737);
    }
  }
  for(const f of twin?[.12,.32,.68,.88]:[.243,.757]){
    const x=f*w,r=Math.min(w*(twin?.072:.088),1.32);
    if(white){
      box(x-2.2,x+2.2,0,h+.3,.48,paint);
      for(let j=0;j<31;j++)for(let k=0;k<5;k++){
        const a=x-1.42+k*.568;
        box(a,a+.56,.6+j*.21,.8+j*.21,.52,[0xbfb7aa,0xd6cfc2,0xcac6bf,0xe4dfd6][(j*7+k*k+j*k)%4],'stone');
      }
    }
    if(modern){
      box(x-2.12,x+2.12,3.48,7.46,.21,0xb9ad99);
      for(const a of [x-2.12,x+1.7])box(a,a+.42,3.48,7.46,.95,trim);
      for(const y of [3.48,7.04])box(x-2.12,x+2.12,y,y+.42,.95,trim);
      for(let a=x-1.68;a<x+1.7;a+=.16)b.box('metal',a,a+.028,3.88,4.93,-.92,-.89,0x353637);
      b.box('metal',x-1.7,x+1.7,4.9,4.96,-.94,-.87,0x353637);
    }
    for(const y of [1.08,4.42]){
      const t=y+(white?1.86:1.32),d=white?.57:modern?.29:.12;
      box(x-r-.12,x+r+.12,y-.12,t+.12,d,trim);
      box(x-r,x+r,y,t,d+.02,white?0x656663:0x455560,'plain');
      for(let j=0;j<=4;j++){const a=x-r+r*j/2;box(a-.032,a+.032,y,t,d+.05,0xe0ddd1,'metal')}
      for(let a=y;a<=t+.001;a+=(t-y)/(white||twin?5:1))box(x-r,x+r,a-.024,a+.024,d+.054,0xe8e2d7,'metal');
    }
  }
}
export function frontage(b,id,w,h,cuts){
  const pale=id===2311,ink=0x262627;
  for(const [a,e] of cuts){
    if(pale){
      // Cream horizontal slats and a centre stile.
      b.box('metal',a,e,.04,h,-.17,-.12,0xbaa681);
      for(let y=.12;y<h;y+=.25)b.box('metal',a,e,y,y+.16,-.21,-.17,0xf6e6bf);
      for(const x of [a+.06,(a+e)/2,e-.06])b.box('metal',x-.055,x+.055,0,h+.03,-.24,-.17,0xf3e3c0);
      continue;
    }
    b.box('metal',a,e,.03,h+.09,-.17,-.12,ink);
    for(let x=a+.14;x<e-.08;x+=.24)
      b.box('metal',x,x+.032,.13,h,-.198,-.17,0xc9a050);
    for(let y=.14;y<h;y+=.31){
      b.box('metal',a,e,y,y+.045,-.21,-.17,0xc89d52);
      for(let x=a+.15;x<e-.11;x+=.24)
        b.quad('plain',[x+.09,y,-.22],[x,y-.11,-.22],[x-.09,y,-.22],[x,y+.11,-.22],0xe8c57b);
    }
  }
  if(id===2229){
    b.flat('pave',0,w,-7,0,.035,0xe1c5a9);
    b.flat('metal',w*.41,w*.41+.85,-4.12,-3.42,.048,0x8e8170);
    b.flat('stone',w*.41+.05,w*.41+.8,-4.07,-3.47,.052,0xb5a58d);
    for(let i=0;i<12;i++)b.flat('pave',i*w/12,i*w/12+.28,-7,0,.039,0xc59581);
    b.box('metal',w-1.6,w-.91,.35,1.32,-.39,-.12,0xd2caba);
  }
}
