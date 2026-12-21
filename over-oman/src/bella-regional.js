// Local coordinates face the visitor. u increases toward the visitor's left.
// Facade references and provisional dimensions are recorded in bella-plans.
export function regionalBella(p,F,categories){
  const {id,height:H,depth,bays,reach}=p;
  const {L,at,band,sign,window,labels}=F;
  const c=L/2, pitch=L/bays, red=21, graphite=22, sand=20,steel=29,cyan=34,white=11;
  const upper=id==='barka'||id==='ibri'||id==='sur';
  const sill=id==='sohar'?0.21:id==='ibri'?0.45:0.26;
  const head=upper?3.18:3.25;
  const door=id==='ibri'?2:id==='salalah'?2:id==='sur'?5:1;
  band(sand,c,L,0,H,-2.36,depth-2.36);
  band(25,c,L,0,sill,0.05,2.45);
  for(const side of [-1,1]){
    band(graphite,c+side*(c-0.11),0.22,0,H,0.04,2.45);
    band(steel,c+side*(c-0.12),0.24,H,0.09,0.18,depth+0.22);
  }
  if(id==='ibri'||id==='barka'){
    const low=id==='ibri'?4.53:3.9, high=id==='ibri'?7.06:6.2;
    band(graphite,c,L,head,low-head,0.015,2.42);
    band(graphite,c,L,high,H-high,0.015,2.42);
    const width=id==='ibri'?0.32:1;
    for(let j=0;j<=bays;j++){
      const w=j===0||j===bays?width/2:width;
      band(graphite,Math.max(w/2,Math.min(L-w/2,j*pitch)),w,low,high-low,0.015,2.42);
    }
  }else band(graphite,c,L,head,H-head,0.015,2.42);
  for(let j=0;j<bays;j++){
    const u=(j+0.5)*pitch,entry=j===door;
    const blank=(id==='salalah'&&j===0)||(id==='jaalan'&&j===3);
    if(!blank)window(u,pitch-0.32,sill,head-sill,-0.025,2.25,!entry);
    if(j)band(id==='ibri'||id==='sur'?red:graphite,j*pitch,0.32,0,head,0.095,2.5);
    if(entry){
      for(const side of [-1,1])band(steel,u+side*0.135,0.044,1.18,0.83,0.09,0.23);
      band(steel,u,pitch-0.15,head-0.24,0.19,0.21,0.36);
    }
  }
  const steps=id==='ibri'?3:2;
  for(let j=0;j<steps;j++){
    const d=(steps-j)*0.35;
    band(sand,c,L+0.2,0.003,(j+1)*sill/steps,d,d+0.12);
    band(white,c,L+0.2,(j+1)*sill/steps,0.018,d+0.02,0.055);
  }
  if(id==='jaalan'){
    band(27,1.5*pitch,3.45,.012,.025,2.02,1.25);
    band(27,1.5*pitch,3*pitch,.273,.018,.4,.32);
  }
  if(id==='sohar'){
    band(27,c,L,0.22,0.023,0.42,0.46);
    band(27,1.5*pitch,1.9,0.01,0.025,4.6,4);
  }
  function panel(u,w,y,h,style,fluted=false){
    band(style,u,w,y,h,0.52,0.64);
    band(steel,u,w,y+h,0.08,0.66,0.85);
    band(graphite,u,w,y-0.07,0.07,0.63,0.81);
    if(fluted)for(let x=u-w/2+0.07;x<u+w/2;x+=0.135)band(style,x,0.054,y,h,0.605,0.105);
    for(let x=u-w/2+0.62;x<u+w/2;x+=1.55){
      band(steel,x,0.06,y+h+0.015,0.06,0.9,0.45);
      band(26,x,0.19,y+h-0.042,0.065,0.98,0.17);
    }
  }
  function logo(u,y,w,ar=false){
    sign(ar?'بيلا':'Bella','#ffffff',u,y,w,w*0.32,0.65);
    sign(ar?'صناعة الفخامة':'bathing luxury','#ffffff',u,y-w*0.22,w*0.75,w*0.092,0.66);
  }
  function studio(u,y,w){
    sign('WATER STUDIO','#ffffff',u,y,w,w*0.13,0.67);
    band(30,u,0.76,y+0.95,0.14,0.69);
    band(30,u-0.3,0.16,y+0.52,0.54,0.7);
    band(30,u+0.18,0.29,y+0.47,0.29,0.71);
  }
  if(id==='barka'||id==='jaalan'||id==='salalah'||id==='nizwa'){
    const left=id!=='salalah', split=id==='barka'?pitch:L*0.235;
    const x=left?L-split/2:split/2, other=left?(L-split)/2:(L+split)/2;
    const y=id==='barka'?6.39:head;
    if(id==='barka'){
      for(const u of [0.5,1.5]) window(u*pitch,pitch-1,3.9,2.3,-0.06,1.76,false);
    }
    panel(other,L-split,y,H-y,cyan);
    panel(x,split,id==='barka'?head:0.03,H-(id==='barka'?head:0.03)+0.36,graphite,true);
    logo(x,H-0.72,split*0.82);
    logo(left?other-(L-split)*0.31:other+(L-split)*0.31,H-1.05,Math.min(4.15,L*0.218),true);
    labels(other+(left?1:-1)*(L-split)*0.18,(L-split)*0.55,y+0.46,0.62,categories);
  }else if(id==='sur'){
    band(24,c,L,7.04,H-7.04,0.065,0.2);
    for(let j=0;j<13;j++){
      const u=(j+0.5)*L/13;
      for(const side of [-1,1]){
        band(17,u+side*0.37,0.5,8.02,1.65,0.145);
        band(17,u+side*0.37,0.34,9.66,0.18,0.15);
      }
      band(24,u,0.84,10.93,0.29,0.13,0.6);
    }
    for(let j=3;j<8;j++)band(17,(j+0.5)*pitch,1.14,4,2.27,0.16);
    for(const x of [1.5*pitch,L-1.5*pitch]){
      panel(x,3*pitch,head,3.77,red);
      logo(x-2.15,5.99,3.42,x<c);
      studio(x+1.9,5.34,3.83);
      labels(x,8.9,3.64,0.62,categories);
    }
  }else if(id==='ibri'){
    for(let j=0;j<4;j++) window((j+0.5)*pitch,pitch-0.32,4.53,2.53,-0.04,2.1);
    panel(c,L,head,1.27,steel);
    labels(c,L-0.8,3.63,0.61,categories);
    panel(c,L+0.46,7.07,H-7.07,red,true);
    logo(L*0.835,8.65,4.14);logo(L*0.165,8.65,4.14,true);studio(c,7.95,4.92);
  }else{
    panel(c,L*0.48,head,H-head,steel,true);
    for(const u of [0.13*L,0.87*L]){
      panel(u,L*0.26,head,H-head+0.27,red);
      logo(u,H-1.14,L*0.225,u<c);
    }
    studio(c,5.03,4.25);labels(c,L*0.46,3.66,0.62,categories);
  }
  return [17,[...at(0,0),...at(L,0),...at(L,reach),...at(0,reach)]];
}
