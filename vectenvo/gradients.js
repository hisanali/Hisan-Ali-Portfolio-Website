'use strict';
function gradientControls(){
  const button=$('gradientEdit');
  button.hidden=!(selected && picked.length===1 && /^(path|rect|circle|ellipse|polygon|text)$/.test(selected.localName));
  button.textContent=selected?.getAttribute('fill')?.startsWith('url(#vg-')?'Edit gradient…':'Gradient…';
  const direct=$('canvasEdit');
  const source=document.getElementById(selected?.getAttribute('fill')?.slice(5,-1)||'')?.dataset.gradient;
  const state=source&&JSON.parse(source);
  direct.hidden=button.hidden||!['Mesh','Freeform'].includes(state?.kind);
  direct.onclick=()=>canvasGradient(selected,state);
  button.title='Edit fill gradient (G)';
}
$('gradientEdit').onclick=openGradient;

function gradientRGB(hex){
  const v=parseInt(hex.slice(1),16);
  return [v>>16,(v>>8)&255,v&255];
}
function gradientHex(rgb){
  return '#'+rgb.map(c=>Math.round(clamp(c,0,255)).toString(16).padStart(2,'0')).join('');
}
// Inverse bilinear interpolation on a deformed lattice. Solve each patch
// in local coordinates so adjacent cells agree along their common side.
function removeGradientPoint(s,index){
  s.points.splice(index,1);
  if(s.links)s.links=s.links.filter(l=>l.a!==index&&l.b!==index).map(({a,b,bend})=>({a:a-(a>index),b:b-(b>index),bend}));
}
function linkSegments(points,{a,b,bend}){
  const p=points[a],q=points[b],count=bend.some(Boolean)?24:1;
  const segments=[];
  let x=p.x,y=p.y;
  for(let i=1;i<=count;i++){
    const t=i/count,k=4*t*(1-t);
    const u=p.x+(q.x-p.x)*t+k*bend[0],v=p.y+(q.y-p.y)*t+k*bend[1];
    const dx=u-x,dy=v-y;
    segments.push({x,y,dx,dy,inv:1/Math.max(1e-12,dx*dx+dy*dy)});
    x=u;y=v;
  }
  return {a,b,segments};
}
function gradientPixels(canvas,state){
  if(state.kind==='Mesh'&&state.bends)return renderCurvedGrid(canvas,state);
  const {points,kind,cols,rows}=state;
  const w=canvas.width,h=canvas.height,ctx=canvas.getContext('2d');
  const img=ctx.createImageData(w,h),pixels=img.data;
  const colors=points.map(p=>gradientRGB(p.color));
  if(kind==='Freeform'){
    const lines=(state.links||[]).map(l=>linkSegments(points,l));
    for(let y=0;y<h;y++) for(let x=0;x<w;x++){
      const px=(x+.5)/w,py=(y+.5)/h;
      let r=0,g=0,bValue=0,total=0;
      for(let n=0;n<points.length;n++){
        const p=points[n],dx=(x+.5)/w-p.x,dy=(y+.5)/h-p.y;
        const weight=p.spread**2/Math.max(1e-6,dx*dx+dy*dy);
        total+=weight;r+=colors[n][0]*weight;g+=colors[n][1]*weight;bValue+=colors[n][2]*weight;
      }
      for(const {a,b,segments} of lines){
        let best=Infinity,position=0,weights=0;
        for(let i=0;i<segments.length;i++){
          const e=segments[i],u=px-e.x,v=py-e.y;
          const t=Math.min(1,Math.max(0,(u*e.dx+v*e.dy)*e.inv));
          const d=(u-t*e.dx)**2+(v-t*e.dy)**2,w=1/Math.max(1e-16,d*d);
          best=Math.min(best,d);weights+=w;position+=(i+t)*w;
        }
        const t=position/(weights*segments.length),f=1-t;
        const weight=4*t*f*(points[a].spread*f+points[b].spread*t)**2/Math.max(1e-8,best);
        total+=weight;
        r+=(colors[a][0]*f+colors[b][0]*t)*weight;
        g+=(colors[a][1]*f+colors[b][1]*t)*weight;
        bValue+=(colors[a][2]*f+colors[b][2]*t)*weight;
      }
      const k=(y*w+x)*4;
      pixels[k]=r/total;pixels[k+1]=g/total;pixels[k+2]=bValue/total;pixels[k+3]=255;
    }
  }else{
    for(let j=0;j<rows-1;j++) for(let i=0;i<cols-1;i++){
      const n=j*cols+i,ids=[n,n+1,n+cols,n+cols+1];
      const [a,b,c,d]=ids.map(k=>points[k]);
      const soft=state.subdivided?0:state.softness??1;
      const wa=a.influence??1,wb=b.influence??1,wc=c.influence??1,wd=d.influence??1;
      const xs=ids.map(k=>points[k].x*w),ys=ids.map(k=>points[k].y*h);
      const x1=Math.ceil(Math.max(...xs)),y1=Math.ceil(Math.max(...ys));
      const ux=b.x-a.x,uy=b.y-a.y,vx=c.x-a.x,vy=c.y-a.y;
      const sx=d.x-b.x-c.x+a.x,sy=d.y-b.y-c.y+a.y;
      for(let y=Math.floor(Math.min(...ys));y<y1;y++) for(let x=Math.floor(Math.min(...xs));x<x1;x++){
        let u=.5,v=.5;
        for(let z=0;z<7;z++){
          const dx=a.x+ux*u+vx*v+sx*u*v-(x+.5)/w,dy=a.y+uy*u+vy*v+sy*u*v-(y+.5)/h;
          const U=ux+sx*v,V=vx+sx*u,Y=uy+sy*v,Z=vy+sy*u,det=U*Z-V*Y;
          if(Math.abs(det)<1e-12){u=-1;break}
          u-=(dx*Z-dy*V)/det;v-=(dy*U-dx*Y)/det;
          if(Math.abs(dx)+Math.abs(dy)<1e-8)break;
        }
        if(u< -1e-7||u>1.0000001||v< -1e-7||v>1.0000001)continue;
        u+=soft*u*(1-u)*(2*u-1);v+=soft*v*(1-v)*(2*v-1);
        const A=(1-u)*(1-v)*wa,B=u*(1-v)*wb,C=(1-u)*v*wc,D=u*v*wd,total=A+B+C+D;
        const k=(y*w+x)*4;
        for(let q=0;q<3;q++)pixels[k+q]=(A*colors[n][q]+B*colors[n+1][q]+C*colors[n+cols][q]+D*colors[n+cols+1][q])/total;
        pixels[k+3]=255;
      }
    }
  }
  ctx.putImageData(img,0,0);
}
function rotateGradientHue(hex,delta){
  const [r,g,b]=gradientRGB(hex),hi=Math.max(r,g,b),lo=Math.min(r,g,b),d=hi-lo;
  if(!d)return hex;
  const sector=hi===r?(g-b)/d:hi===g?2+(b-r)/d:4+(r-g)/d;
  const hue=(sector+delta/60+6)%6;
  const x=d*(1-Math.abs(hue%2-1));
  return gradientHex([[d,x,0],[x,d,0],[0,d,x],[0,x,d],[x,0,d],[d,0,x]][Math.floor(hue)].map(c=>c+lo));
}
function gradientAxis(s){
  if(s.kind==="Linear"&&s.axis)return s.axis;
  if(s.kind==='Radial')return [s.cx,s.cy,s.radius];
  const t=s.angle*Math.PI/180,x=Math.cos(t),y=-Math.sin(t),z=.5/Math.max(Math.abs(x),Math.abs(y));
  return [.5-x*z,.5-y*z,.5+x*z,.5+y*z];
}
function applyGradient(target,s){
  const before=snapshot(),id='vg-'+crypto.randomUUID();
  function add(parent,tag,values){
    const node=document.createElementNS(ns,tag);attrs(node,values);parent.append(node);return node;
  }
  const defs=svg.querySelector('defs[data-gradients]')||add(svg,'defs',{'data-gradients':'1'});
  const common={id,'data-gradient':JSON.stringify(s)};
  if(s.kind==='Linear'||s.kind==='Radial'){
    const [x,y,z,t]=gradientAxis(s);
    const paint=s.kind==='Linear'?add(defs,'linearGradient',{...common,x1:x,y1:y,x2:z,y2:t}):add(defs,'radialGradient',{...common,cx:x,cy:y,r:z});
    for(const p of [...s.points].sort((a,b)=>a.at-b.at))add(paint,'stop',{offset:p.at,'stop-color':p.color});
  }else{
    const canvas=document.createElement('canvas');
    canvas.width=canvas.height=1024;
    gradientPixels(canvas,s);
    const pattern=add(defs,'pattern',{...common,width:1,height:1,patternUnits:'objectBoundingBox',viewBox:'0 0 1 1',preserveAspectRatio:'none'});
    add(pattern,'image',{width:1,height:1,preserveAspectRatio:'none',href:canvas.toDataURL()});
  }
  const old=target.getAttribute('fill');
  target.style.removeProperty('fill');
  target.setAttribute('fill','url(#'+id+')');
  if(old?.startsWith('url(#vg-') && ![...svg.querySelectorAll('[fill],[stroke]')].some(n=>n.getAttribute('fill')===old||n.getAttribute('stroke')===old)){
    const prior=document.getElementById(old.slice(5,-1));
    if(prior?.parentNode===defs)prior.remove();
  }
  remember(before);
}

function openGradient(){
  const target=selected;
  if(!target || modal.open)return;
  const id=target.getAttribute('fill')?.match(/^url\(#(vg-[\w-]+)\)$/)?.[1];
  const prior=id&&document.getElementById(id)?.dataset.gradient;
  const palette=[$('fill').value,'#fecc65','#ed4776','#442677','#4023aa','#19afab','#241247','#1677ac','#6ce3bc'];
  const point=(color,x,y,at)=>({color,x,y,at,spread:1});
  const s=prior?JSON.parse(prior):{kind:'Linear',cols:3,rows:3,cx:.5,cy:.5,radius:.5,angle:0,points:[point(palette[0],0,0,0),point(palette[4],1,1,1)]};
  const root=document.createElement('div');
  root.className='gradientStudio';
  root.innerHTML=`
    <div class="gradModes"></div>
    <div class="gradMap"><canvas width="360" height="360"></canvas><svg viewBox="0 0 360 360"></svg></div>
    <div class="gradFields">
      <div class="gradChips"></div>
      <label>Color<input aria-label="Point color" type="color"><input aria-label="Point hex" maxlength="7" spellcheck="false"></label>
      <div class="gradParams"></div>
      <div class="gradActions"></div>
    </div>
    <div class="gradFooter"></div>`;
  const el=q=>root.querySelector(q),canvas=el('canvas'),overlay=el('svg');
  const color=el('[type=color]'),hex=el('[maxlength]'),params=el('.gradParams'),actions=el('.gradActions');
  let index=0;
  function controls(){
    const p=s.points[index];
    color.value=hex.value=p.color;
    params.replaceChildren();actions.replaceChildren();
    const chips=el('.gradChips');chips.replaceChildren();
    s.points.forEach((node,i)=>{
      const chip=btn('Point '+(i+1),()=>{index=i;controls()});
      chip.textContent='';chip.style.background=node.color;
      chip.setAttribute('aria-pressed',i===index);chips.append(chip);
    });
    function number(name,value,min,max,set){
      const label=document.createElement('label'),input=document.createElement('input');
      label.textContent=name;
      Object.assign(input,{type:'number',min,max,value:Math.round(value*100)/100,step:'any'});
      input.setAttribute('aria-label',name);
      input.onchange=()=>{if(input.value!=='')set(clamp(+input.value,min,max));controls()};
      label.append(input);params.append(label);
    }
    if(s.kind==='Linear')number('Angle °',s.angle,-360,360,v=>{delete s.axis;s.angle=v});
    if(s.kind==='Radial'){
      number('Radius %',s.radius*100,1,200,v=>s.radius=v/100);
      number('Center X %',s.cx*100,0,100,v=>s.cx=v/100);
      number('Center Y %',s.cy*100,0,100,v=>s.cy=v/100);
    }
    if(s.kind==='Mesh'){
      number('Columns',s.cols,2,16,v=>resizeGrid(Math.round(v),s.rows));
      number('Rows',s.rows,2,16,v=>resizeGrid(s.cols,Math.round(v)));
    }
    if(s.kind==='Freeform')number('Spread %',p.spread*100,1,400,v=>p.spread=v/100);
    if(['Linear','Radial'].includes(s.kind)){
      number('Position %',p.at*100,0,100,v=>p.at=v/100);
      actions.append(btn('Space evenly',()=>{[...s.points].sort((a,b)=>a.at-b.at).forEach((n,i)=>n.at=i/(s.points.length-1));controls()}));
    }else{
      number('X %',p.x*100,0,100,v=>move(v/100,p.y));
      number('Y %',p.y*100,0,100,v=>move(p.x,v/100));
    }
    if(s.kind!=='Mesh'){
      const remove=btn('Remove',()=>{removeGradientPoint(s,index);index=0;controls()});
      remove.disabled=s.points.length<=2;
      actions.append(btn(s.kind==='Freeform'?'Add point':'Add stop',()=>{
        const list=[...s.points].sort((a,b)=>a.at-b.at);
        let a=list[0],b=list[1];
        for(let i=1;i<list.length;i++)if(list[i].at-list[i-1].at>b.at-a.at){a=list[i-1];b=list[i]}
        const rgb=gradientRGB(a.color),end=gradientRGB(b.color);
        s.points.push(point(gradientHex(rgb.map((v,i)=>(v+end[i])/2)),.5,.5,(a.at+b.at)/2));
        index=s.points.length-1;controls();
      }),remove);
    }
    if(['Mesh','Freeform'].includes(s.kind))actions.append(btn('Edit on canvas',()=>canvasGradient(target,s)));
    const hue=document.createElement('div');
    hue.className='gradHue';
    for(const angle of [-15,15])hue.append(btn('Hue '+(angle>0?'+':'')+angle+'°',()=>{
      for(const p of s.points)p.color=rotateGradientHue(p.color,angle);
      controls();
    }));
    actions.append(hue);
    actions.append(btn('Reverse',()=>{
      if(['Linear','Radial'].includes(s.kind))s.points.forEach(p=>p.at=1-p.at);
      else {const colors=s.points.map(p=>p.color).reverse();s.points.forEach((p,i)=>p.color=colors[i])}
      controls();
    }));
    for(const button of el('.gradModes').children)button.setAttribute('aria-pressed',button.textContent===s.kind);
    draw();
  }
  function resizeGrid(cols,rows){
    const ctx=canvas.getContext('2d');
    delete s.bends;s.cols=cols;s.rows=rows;index=0;
    s.points=Array.from({length:cols*rows},(_,i)=>{
      const x=i%cols/(cols-1),y=Math.floor(i/cols)/(rows-1);
      return point(gradientHex([...ctx.getImageData(Math.round(x*359),Math.round(y*359),1,1).data].slice(0,3)),x,y,i/(cols*rows-1));
    });
  }
  function move(x,y){
    const p=s.points[index];
    if(s.kind==='Mesh'){
      const col=index%s.cols,row=Math.floor(index/s.cols);
      const old={...p};
      // Keep each control inside its own cell of influence to avoid folds.
      p.x=col===0||col===s.cols-1?p.x:clamp(x,(col-.4)/(s.cols-1),(col+.4)/(s.cols-1));
      p.y=row===0||row===s.rows-1?p.y:clamp(y,(row-.4)/(s.rows-1),(row+.4)/(s.rows-1));
      if(s.bends&&!validLattice(s))Object.assign(p,old);
    }else if(s.kind==='Freeform'){p.x=x;p.y=y}
    else{
      const [a,b,c,d]=gradientAxis(s);
      p.at=clamp(s.kind==='Radial'?Math.hypot(x-a,y-b)/c:((x-a)*(c-a)+(y-b)*(d-b))/((c-a)**2+(d-b)**2),0,1);
    }
  }
  function draw(){
    const ctx=canvas.getContext('2d'),[a,b,c,d]=gradientAxis(s);
    overlay.replaceChildren();
    function mark(tag,values){
      const n=document.createElementNS(ns,tag);attrs(n,values);overlay.append(n);
    }
    function line(x,y,u,v){mark('line',{x1:x*360,y1:y*360,x2:u*360,y2:v*360,stroke:'#fff9','stroke-width':1.3})}
    const axial=['Linear','Radial'].includes(s.kind);
    if(axial){
      const g=s.kind==='Linear'?ctx.createLinearGradient(a*360,b*360,c*360,d*360):ctx.createRadialGradient(a*360,b*360,0,a*360,b*360,c*360);
      for(const p of s.points)g.addColorStop(p.at,p.color);
      ctx.fillStyle=g;ctx.fillRect(0,0,360,360);
      if(s.kind==='Linear')line(a,b,c,d);
      else line(a,b,a+c,b);
    }else gradientPixels(canvas,s);
    for(const {a,b,bend} of s.links||[]){
      const p=s.points[a],q=s.points[b];
      mark('path',{d:`M${360*p.x} ${360*p.y}Q${180*(p.x+q.x+4*bend[0])} ${180*(p.y+q.y+4*bend[1])} ${360*q.x} ${360*q.y}`,fill:'none',stroke:'#fff9'});
    }
    if(s.kind==='Mesh')s.points.forEach((p,i)=>{
      function segment(j){
        const q=s.points[j],curve=meshControls(s,j,i).map(v=>v*360).join(' ');
        mark('path',{d:'M'+q.x*360+' '+q.y*360+'C'+curve+' '+p.x*360+' '+p.y*360,fill:'none',stroke:'#fff9','stroke-width':1.3});
      }
      if(i%s.cols)segment(i-1);
      if(i>=s.cols)segment(i-s.cols);
    });
    s.points.forEach((p,i)=>{
      const x=axial?a+p.at*(s.kind==='Linear'?c-a:c):p.x;
      const y=axial?b+p.at*(s.kind==='Linear'?d-b:0):p.y;
      mark('circle',{cx:x*360,cy:y*360,r:i===index?9:6,fill:p.color,stroke:'white','stroke-width':i===index?3:1.5,'data-idx':i});
    });
  }
  let dragPoint=false;
  function pointer(e){
    const b=overlay.getBoundingClientRect();
    return [clamp((e.clientX-b.left)/b.width,0,1),clamp((e.clientY-b.top)/b.height,0,1)];
  }
  overlay.onpointerdown=e=>{
    const [x,y]=pointer(e);
    if(e.target.dataset.idx!=null)index=+e.target.dataset.idx;
    else if(s.kind==='Freeform'){s.points.push(point(color.value,x,y,.5));index=s.points.length-1}
    else if(s.kind==='Radial'){s.cx=x;s.cy=y;controls();return}
    else return;
    dragPoint=true;overlay.setPointerCapture(e.pointerId);controls();
  };
  overlay.onpointermove=e=>{if(dragPoint){move(...pointer(e));draw()}};
  overlay.onpointerup=overlay.onpointercancel=()=>{dragPoint=false;controls()};
  color.oninput=()=>{s.points[index].color=color.value;controls()};
  hex.onchange=()=>{if(/^#?[0-9a-f]{6}$/i.test(hex.value))s.points[index].color='#'+hex.value.slice(-6);controls()};
  for(const mode of ['Linear','Radial','Freeform','Mesh']){
    el('.gradModes').append(btn(mode,()=>{
      if(mode===s.kind)return;
      const last=s.kind;delete s.links;delete s.bends;s.kind=mode;index=0;
      if(mode==='Mesh')resizeGrid(s.cols,s.rows);
      else if(mode==='Freeform' && last!=='Mesh'){
        while(s.points.length<4)s.points.push(point(palette[s.points.length],0,0,.5));
        s.points.forEach((p,i)=>{const t=2*Math.PI*i/s.points.length;p.x=.5+.37*Math.cos(t);p.y=.5+.37*Math.sin(t)});
      }else if(last==='Mesh'||last==='Freeform')s.points.forEach((p,i)=>p.at=i/(s.points.length-1));
      controls();
    }));
  }
  el('.gradFooter').append(btn('Cancel',()=>modal.close()),btn('Apply gradient',()=>{applyGradient(target,s);modal.close()}));
  gradientLibrary(root,s,next=>{for(const k of Object.keys(s))delete s[k];Object.assign(s,next);index=0;controls()});
  dialog('Fill gradient',root);controls();
}

// The portable file uses the native Ramp encoding. Keep the original entry
// intact in the library even when its browser preview needs an approximation.
function portableRamp(s){
  const mesh=s.kind==='Mesh',axis=gradientAxis(s);
  const g={kind:mesh?'Freeform':s.kind,a:axis.slice(0,2),
    b:s.kind==='Radial'?[s.cx+s.radius,s.cy]:axis.slice(2),
    stops:s.points.map((p,i)=>({p:[p.x,p.y],ink:{rgb:parseInt(p.color.slice(1),16)},
      offset:p.at??i/(s.points.length-1),spread:s.kind==='Freeform'?p.spread:1,influence:p.influence??1}))};
  if(s.kind==='Freeform'&&s.links?.length)g.links=structuredClone(s.links);
  if(mesh){
    Object.assign(g,{mesh:true,meshColumns:s.cols,softness:s.softness??1});
    for(const [key,v] of Object.entries(s.bends||{})){
      const [i,j]=key.split('-').map(Number),side=j===i+1?0:1;
      // Degree elevation from one quadratic control to two cubic controls.
      for(const [k,d] of [[i,side],[j,side+2]]){
        const h=g.stops[k].bends??=[[0,0],[0,0],[0,0],[0,0]];
        h[d]=v.length===4?v.slice(k===i?0:2,k===i?2:4):v.map(n=>n*2/3);
      }
    }
  }
  return g;
}
function browserRamp(g){
  const requireValue=ok=>{if(!ok)throw Error('Unsupported gradient or invalid mesh.')};
  const pair=v=>Array.isArray(v)&&v.length===2&&v.every(Number.isFinite);
  const range=(v,a,b)=>Number.isFinite(v)&&a<=v&&v<=b;
  const kind=g.mesh?'Mesh':g.kind,cols=g.meshColumns??3,rows=g.mesh?g.stops.length/cols:3;
  requireValue(['Linear','Radial','Freeform'].includes(g.kind)&&pair(g.a)&&pair(g.b));
  requireValue(Array.isArray(g.stops)&&range(g.stops.length,2,g.mesh?256:kind==='Linear'?27:12));
  requireValue([cols,rows].every(n=>Number.isInteger(n)&&range(n,2,16))&&range(g.softness??1,0,1));
  const points=g.stops.map(({ink,p,offset,spread=1,influence=1,bends})=>{
    requireValue(pair(p)&&range(offset,0,1)&&Number.isInteger(ink.rgb)&&range(ink.rgb,0,0xffffff));
    requireValue(range(spread,.1,3)&&range(influence,.1,4)&&(!bends||g.mesh&&bends.length===4&&bends.every(pair)));
    return {x:p[0],y:p[1],color:'#'+ink.rgb.toString(16).padStart(6,'0'),at:offset,spread,influence};
  });
  const [cx,cy]=g.a,dx=g.b[0]-cx,dy=g.b[1]-cy;
  const state={kind,cols,rows,points,cx,cy,radius:Math.hypot(dx,dy),angle:-Math.atan2(dy,dx)*180/Math.PI};
  if(g.links){
    requireValue(kind==='Freeform'&&Array.isArray(g.links)&&g.links.length<=24);
    const seen=new Set();
    state.links=g.links.map(({a,b,bend})=>{
      const key=Math.min(a,b)+'-'+Math.max(a,b);
      requireValue(Number.isInteger(a)&&Number.isInteger(b)&&points[a]&&points[b]&&a!==b&&pair(bend)&&!seen.has(key));
      seen.add(key);return {a,b,bend};
    });
  }
  if(kind==='Linear')state.axis=[...g.a,...g.b];
  if(g.mesh){
    requireValue(g.kind==='Freeform');
    // Reject controls that would pull an outer boundary off the artboard.
    g.stops.forEach(({bends,p},i)=>bends?.forEach(([x,y],side)=>{
      if(!x&&!y)return;
      const col=i%cols,row=Math.floor(i/cols),j=i+[1,cols,-1,-cols][side];
      requireValue(side%2?col>0&&col<cols-1:row>0&&row<rows-1);
      requireValue(points[j]&&(side%2||Math.floor(j/cols)===row));
      requireValue(range((2*p[0]+points[j].x)/3+x,-1e-10,1+1e-10)&&range((2*p[1]+points[j].y)/3+y,-1e-10,1+1e-10));
    }));
    state.softness=g.softness??1;
    points.forEach(({x,y},i)=>{
      requireValue(range(x,0,1)&&range(y,0,1)&&(i%cols?x-points[i-1].x>=.001:x===0)&&
        (i>=cols?y-points[i-cols].y>=.001:y===0)&&(i%cols!==cols-1||x===1)&&(i<points.length-cols||y===1));
      for(const [side,j] of [[0,i+1],[1,i+cols]]){
        if(j>=points.length||(!side&&j%cols===0))continue;
        const a=g.stops[i].bends?.[side]||[0,0],b=g.stops[j].bends?.[side+2]||[0,0];
        const v=[...a,...b];
        if(v.some(Boolean))(state.bends??={})[i+'-'+j]=v;
      }
    });
    requireValue(validLattice(state));
  }
  return state;
}
function gradientLibrary(root,current,apply){
  const key='VectenvoGradients/1',row=document.createElement('div'),list=document.createElement('select');
  row.className='gradLibrary';list.setAttribute('aria-label','Gradient library');
  const read=()=>{
    try{return JSON.parse(localStorage.getItem(key)||'[]')}
    catch{return []}
  };
  function refresh(){
    list.replaceChildren(new Option('Gradient library…',''));
    for(const e of read())list.add(new Option(e.name,e.id));
  }
  function merge(file){
    if(file.format!==key||!Array.isArray(file.entries)||file.entries.length>128)throw Error('Invalid library');
    const next=read(),ids=new Set(next.map(e=>e.id.toLowerCase()));
    for(const e of file.entries){
      if(typeof e.name!=='string'||!e.name.trim()||new TextEncoder().encode(e.name).length>160||
        !/^[\da-f]{8}-(?:[\da-f]{4}-){3}[\da-f]{12}$/i.test(e.id))throw Error('Invalid preset name or ID');
      browserRamp(e.ramp);
      if(!ids.has(e.id.toLowerCase()))next.push(e);
      ids.add(e.id.toLowerCase());
    }
    const json=JSON.stringify(next);
    if(next.length>128||new Blob([json]).size>7999900)throw Error('Library full (128 presets or 8 MB)');
    localStorage.setItem(key,json);refresh();
  }
  list.onchange=()=>{
    const entry=read().find(e=>e.id===list.value);
    if(!entry)return;
    apply(browserRamp(entry.ramp));
  };
  const input=document.createElement('input');input.type='file';input.accept='.json';input.hidden=true;
  input.onchange=async()=>{
    const file=input.files[0];input.value='';if(!file)return;
    try{
      if(file.size>8000000)throw Error('Library exceeds 8 MB');
      merge(JSON.parse(await file.text()));
    }catch(e){alert('Import failed. '+e.message)}
  };
  row.append(list,btn('Save preset',()=>{
    const name=prompt('Preset name',current.kind+' '+(read().length+1))?.trim();
    if(!name)return;
    if(current.kind==='Freeform'&&current.points.some(p=>p.spread<.1||p.spread>3)){
      alert('Set spread between 10% and 300% for Mac exchange.');return;
    }
    const id=crypto.randomUUID();
    try{merge({format:key,entries:[{id,name,ramp:portableRamp(current)}]});list.value=id}
    catch(e){alert('Cannot save preset. '+e.message)}
  }),btn('Remove',()=>{
    if(!list.value||!confirm('Remove this preset from the library?'))return;
    localStorage.setItem(key,JSON.stringify(read().filter(e=>e.id!==list.value)));refresh();
  }),btn('Import',()=>input.click()),btn('Export',()=>{
    const entries=read();if(!entries.length)return alert('Save a preset first.');
    const link=document.createElement('a');link.download='Vectenvo Gradients.json';
    link.href=URL.createObjectURL(new Blob([JSON.stringify({format:key,entries})],{type:'application/json'}));
    link.click();setTimeout(()=>URL.revokeObjectURL(link.href),30000);
  }),input);
  try{refresh()}catch{row.hidden=true}
  root.querySelector('.gradModes').after(row);
}
