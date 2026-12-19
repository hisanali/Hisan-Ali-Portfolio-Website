'use strict';
// An interior edge has one shared quadratic control, stored as an offset
// from the chord midpoint. Adjacent cells sample exactly the same boundary.
function gridEdge(s,i,j){
  const a=s.points[i],b=s.points[j],v=s.bends?.[i+'-'+j]||[0,0];
  return [(a.x+b.x)/2+v[0],(a.y+b.y)/2+v[1]];
}
// Legacy quadratic offsets elevate to two equal cubic deviations.
function cubicOffsets(v){
  if(!v)return [0,0,0,0];
  if(v.length===4)return v;
  const x=v[0]*2/3,y=v[1]*2/3;
  return [x,y,x,y];
}
function meshControls(s,i,j){
  const a=s.points[i],b=s.points[j],v=cubicOffsets(s.bends?.[i+'-'+j]);
  return [(2*a.x+b.x)/3+v[0],(2*a.y+b.y)/3+v[1],(a.x+2*b.x)/3+v[2],(a.y+2*b.y)/3+v[3]];
}
// Match the native Coons patch tessellation. Recover the patch coordinates
// inside each triangle before shading so colors are never quantized twice.
function walkGrid(s,visit){
  const step=1/24,w=s.cols;
  for(let row=0;row<s.rows-1;row++)for(let col=0;col<w-1;col++){
    const i=row*w+col,j=i+w,[a,b,c,d]=[i,i+1,j,j+1].map(k=>s.points[k]);
    const edge=(k,l)=>cubicOffsets(s.bends[k+'-'+l]);
    const top=edge(i,i+1),bottom=edge(j,j+1),left=edge(i,j),right=edge(i+1,j+1);
    function sample(u,v){
      const f=1-u,g=1-v;
      function coord(k,h){
        return (a[k]*f+b[k]*u)*g+(c[k]*f+d[k]*u)*v+
          3*u*f*((top[h]*f+top[h+2]*u)*g+(bottom[h]*f+bottom[h+2]*u)*v)+
          3*v*g*((left[h]*g+left[h+2]*v)*f+(right[h]*g+right[h+2]*v)*u);
      }
      return {x:coord('x',0),y:coord('y',1)};
    }
    let prev=Array.from({length:25},(_,k)=>sample(k*step,0));
    for(let y=0;y<24;y++){
      const next=Array.from({length:25},(_,k)=>sample(k*step,(y+1)*step));
      for(let x=0;x<24;x++){
        if(!visit(i,prev[x],prev[x+1],next[x],x*step,y*step,step)||
           !visit(i,next[x+1],next[x],prev[x+1],(x+1)*step,(y+1)*step,-step))return false;
      }
      prev=next;
    }
  }
  return true;
}
function renderCurvedGrid(canvas,s){
  const ctx=canvas.getContext('2d'),w=canvas.width,h=canvas.height,img=ctx.createImageData(w,h);
  const rgb=s.points.map(p=>gradientRGB(p.color)),weights=s.points.map(p=>p.influence??1);
  const smooth=t=>t+(s.softness??1)*t*(1-t)*(2*t-1);
  walkGrid(s,(i,a,b,c,u,v,step)=>{
    const ex=b.x-a.x,ey=b.y-a.y,fx=c.x-a.x,fy=c.y-a.y,det=ex*fy-ey*fx;
    if(det<=0)return true;
    const x0=Math.max(0,Math.ceil(w*Math.min(a.x,b.x,c.x)-.500001)),x1=Math.min(w-1,Math.floor(w*Math.max(a.x,b.x,c.x)-.499999));
    const y0=Math.max(0,Math.ceil(h*Math.min(a.y,b.y,c.y)-.500001)),y1=Math.min(h-1,Math.floor(h*Math.max(a.y,b.y,c.y)-.499999));
    const j=i+s.cols;
    for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){
      const dx=(x+.5)/w-a.x,dy=(y+.5)/h-a.y,r=(dx*fy-dy*fx)/det,t=(ex*dy-ey*dx)/det;
      if(r< -1e-8||t< -1e-8||r+t>1.00000001)continue;
      const m=smooth(u+step*r),n=smooth(v+step*t);
      const A=(1-m)*(1-n)*weights[i],B=m*(1-n)*weights[i+1],C=(1-m)*n*weights[j],D=m*n*weights[j+1];
      const k=4*(y*w+x);
      for(let q=0;q<3;q++)img.data[k+q]=(A*rgb[i][q]+B*rgb[i+1][q]+C*rgb[j][q]+D*rgb[j+1][q])/(A+B+C+D);
      img.data[k+3]=255;
    }
    return true;
  });
  ctx.putImageData(img,0,0);
}
function validLattice(s){
  if(s.bends)return walkGrid(s,(_,a,b,c)=>(b.x-a.x)*(c.y-a.y)-(b.y-a.y)*(c.x-a.x)>1e-9);
  const {points:p,cols:w}=s;
  for(let i=0;i<p.length-w;i++){
    if(i%w===w-1)continue;
    const cell=[p[i],p[i+1],p[i+w+1],p[i+w]];
    for(let k=0;k<4;k++){
      const a=cell[k],b=cell[(k+1)%4],c=cell[(k+2)%4];
      if((b.x-a.x)*(c.y-a.y)-(b.y-a.y)*(c.x-a.x)<1e-9)return false;
    }
  }
  return true;
}

function canvasGradient(target,state){
  if(!target||layerBlocked(target))return;
  const imported=!!target.dataset.pdfMesh,box=target.getBBox();
  if(!box.width||!box.height)return;
  const model=imported?JSON.parse(target.dataset.pdfMesh):null;
  const [l,t,r,b]=model?.bounds||[0,0,1,1];
  const s=imported?{kind:'PDF mesh',points:model.points.map(([x,y,...rgb])=>({x:(x-l)/(r-l),y:(y-t)/(b-t),color:gradientHex(rgb)}))}:structuredClone(state);
  if(imported&&model.bends)s.bends=model.bends;
  const edges=new Map();
  function rebuildEdges(){
    edges.clear();
    for(let k=0;k<model.indices.length;k+=3)for(let j=0;j<3;j++){
    const key=meshEdgeKey(model.indices[k+j],model.indices[k+(j+1)%3]);
    edges.set(key,(edges.get(key)||0)+1);
    }
  }
  if(imported)rebuildEdges();
  const original=JSON.stringify(s),before=snapshot(),overlay=document.createElement('div');
  overlay.className='canvasGradient';
  overlay.innerHTML='<svg class="gradientHandles"></svg><div class="gradientBar"><strong></strong><input type="color" aria-label="Canvas point color"><span></span></div>';
  const layer=overlay.firstChild,bar=overlay.lastChild,color=bar.querySelector('input'),label=bar.querySelector('span');
  bar.querySelector('strong').textContent=s.kind;
  let active=0,gesture=null,frame=0,done=false;
  const oldStyle=target.getAttribute('style'),href=target.getAttribute('href');
  const temp=document.createElementNS(ns,'pattern'),tile=document.createElementNS(ns,'image');
  if(!imported){
    attrs(temp,{id:'preview-'+crypto.randomUUID(),width:1,height:1,patternUnits:'objectBoundingBox',viewBox:'0 0 1 1',preserveAspectRatio:'none'});
    attrs(tile,{width:1,height:1,preserveAspectRatio:'none'});temp.append(tile);
    // Keep transient paint out of document snapshots and exports.
    const host=document.createElementNS(ns,'svg');
    attrs(host,{width:0,height:0});overlay.append(host);host.append(temp);
  }
  const point=(x,y)=>new DOMPoint(box.x+x*box.width,box.y+y*box.height).matrixTransform(target.getScreenCTM());
  function local(e){
    const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(target.getScreenCTM().inverse());
    return [clamp((p.x-box.x)/box.width,0,1),clamp((p.y-box.y)/box.height,0,1)];
  }
  function draw(){
    if(!chosen.has(active)||[...chosen].some(i=>!s.points[i]))chosen=new Set([active]);
    transform.disabled=chosen.size<2;
    layer.replaceChildren();
    function add(tag,a){const n=document.createElementNS(ns,tag);attrs(n,a);layer.append(n);return n}
    const coords=s.points.map(p=>point(p.x,p.y)),handles=[];
    function edge(i,j,curve){
      const key=i+'-'+j;
      if(!imported&&s.bends?.[key]?.length===4){
        const [x,y,u,v]=meshControls(s,i,j),a=coords[i],b=coords[j],c=point(x,y),d=point(u,v);
        add('path',{d:`M${a.x} ${a.y}C${c.x} ${c.y} ${d.x} ${d.y} ${b.x} ${b.y}`,stroke:'white',fill:'none'});
        if(active===i||active===j){
          add('path',{d:`M${a.x} ${a.y}L${c.x} ${c.y}M${b.x} ${b.y}L${d.x} ${d.y}`,stroke:'#135bce'});
          handles.push([c,key+':0'],[d,key+':1']);
        }
        return;
      }
      const a=coords[i],b=coords[j],q=curve?point(...gridEdge(s,i,j)):null;
      const d='M'+a.x+' '+a.y+(q?'Q'+q.x+' '+q.y+' ':'L')+b.x+' '+b.y;
      add('path',{d,fill:'none',stroke:'#ffffffbd','stroke-width':1.2});
      if(q&&(active===i||active===j)){
        add('path',{d:'M'+a.x+' '+a.y+'L'+q.x+' '+q.y+'L'+b.x+' '+b.y,fill:'none',stroke:'#135bce','stroke-dasharray':'3 3'});
        handles.push([q,i+'-'+j]);
      }
    }
    if(imported){
      for(const [key,count] of edges){
        const [a,b]=key.split('-').map(Number);edge(a,b,count===2);
      }
    }else if(s.kind==='Mesh'){
      const w=s.cols;
      coords.forEach((_,i)=>{
        if(i%w)edge(i-1,i,i>=w&&i<w*(s.rows-1));
        if(i>=w)edge(i-w,i,i%w>0&&i%w<w-1);
      });
    }
    if(s.kind==='Freeform'){
      for(const [i,{a,b,bend}] of (s.links||[]).entries()){
        const p=coords[a],q=coords[b],x=(s.points[a].x+s.points[b].x)/2,y=(s.points[a].y+s.points[b].y)/2;
        const c=point(x+2*bend[0],y+2*bend[1]);
        add('path',{d:`M${p.x} ${p.y}Q${c.x} ${c.y} ${q.x} ${q.y}`,fill:'none',stroke:'white','stroke-width':1.5});
        handles.push([point(x+bend[0],y+bend[1]),'link:'+i]);
      }
    }
    for(const [q,key] of handles)add('rect',{x:q.x-5,y:q.y-5,width:10,height:10,fill:'#3d86ff',stroke:'white','data-edge':key});
    coords.forEach((p,i)=>add('circle',{cx:p.x,cy:p.y,r:i===active?7:5,fill:s.points[i].color,stroke:chosen.has(i)&&chosen.size>1?'#52eaff':'white','stroke-width':chosen.has(i)?2.5:1.4,'data-chosen':chosen.has(i),'data-point':i}));
    label.textContent=chosen.size>1?chosen.size+' selected':(active+1)+' / '+coords.length;
    label.title='Shift-click to toggle points. Option-click to sample.';
    color.value=s.points[active].color;
    updateMesh?.();
    if(spread)spread.value=s.points[active].spread;
  }
  function meshData(){
    model.bends=s.bends;
    model.points=s.points.map(p=>[l+p.x*(r-l),t+p.y*(b-t),...gradientRGB(p.color)]);
    return meshBuffer(model);
  }
  function raster(){
    const data=meshData();
    return data&&pdfMeshImage(data,svg.getScreenCTM().inverse().multiply(target.getScreenCTM()));
  }
  function preview(){
    draw();
    if(frame)return;
    frame=requestAnimationFrame(()=>{
      frame=0;
      if(imported){
        const result=raster();if(result)target.setAttribute('href',result.href);
      }else{
        const c=document.createElement('canvas');c.width=c.height=384;
        gradientPixels(c,s);tile.setAttribute('href',c.toDataURL());
        target.style.fill='url(#'+temp.id+')';
      }
    });
  }
  function finish(commit){
    if(done)return;
    done=true;cancelAnimationFrame(frame);window.removeEventListener('resize',draw);
    if(imported)target.setAttribute('href',href);
    else if(oldStyle===null)target.removeAttribute('style');else target.setAttribute('style',oldStyle);
    modal.close();overlay.remove();
    const prior=target.getAttribute('fill')?.match(/^url\(#(vg-[\w-]+)\)$/)?.[1];
    const unchanged=imported||document.getElementById(prior)?.dataset.gradient===original;
    if(!commit||(unchanged&&original===JSON.stringify(s)))return;
    if(!imported)return applyGradient(target,s);
    const result=raster();
    if(!result){$('hint').textContent='Mesh exceeds the rendering limit.';return}
    target.setAttribute('href',result.href);target.dataset.pdfMesh=JSON.stringify(model);
    target.dataset.pixels=result['data-pixels'];remember(before);
  }
  let chosen=new Set([0]),sampling=false,start=null,dragPoints=null;
  const sampleButton=btn('Sample',()=>{
    sampling=!sampling;sampleButton.setAttribute('aria-pressed',sampling);
    layer.style.cursor=sampling?'crosshair':'';
  });
  sampleButton.title='Pick a color from this gradient (Option-click)';
  const choose=document.createElement('select');
  choose.setAttribute('aria-label','Select mesh points');
  choose.add(new Option('Select…',''));
  for(const name of ['Point','All',...(s.kind==='Mesh'?['Row','Column','Interior']:[])])choose.add(new Option(name,name));
  choose.onchange=()=>{
    const mode=choose.value;if(!mode)return;
    const w=s.cols;
    const ids=s.points.map((_,i)=>i).filter(i=>mode==='All'||mode==='Point'&&i===active||
      mode==='Row'&&Math.floor(i/w)===Math.floor(active/w)||mode==='Column'&&i%w===active%w||
      mode==='Interior'&&i>=w&&i<s.points.length-w&&i%w>0&&i%w<w-1);
    if(ids.length){chosen=new Set(ids);if(!chosen.has(active))active=ids[0]}
    choose.value='';draw();
  };
  const transform=document.createElement('select');
  transform.setAttribute('aria-label','Transform selected points');
  for(const [name,value] of [['Transform…',''],['Rotate −10°','-10'],['Rotate +10°','10'],['Scale 90%','90'],['Scale 110%','110']])transform.add(new Option(name,value));
  const warning=document.createElement('output');warning.className='pointWarning';warning.setAttribute('aria-live','polite');
  bar.append(sampleButton,choose,transform,warning);
  function updatePositions(base,dx,dy,scale=1,angle=0){
    let cx=0,cy=0;
    for(const i of chosen){cx+=base[i].x/chosen.size;cy+=base[i].y/chosen.size}
    const old=s.points,next=base.map(p=>({...p}));
    const cos=Math.cos(angle),sin=Math.sin(angle),aspect=box.width/box.height;
    for(const i of chosen){
      const p=next[i],x=p.x-cx,y=p.y-cy;
      if(s.kind!=='Mesh'||(i%s.cols&&i%s.cols!==s.cols-1))p.x=cx+dx+scale*(x*cos-y*sin/aspect);
      if(s.kind!=='Mesh'||(i>=s.cols&&i<next.length-s.cols))p.y=cy+dy+scale*(y*cos+x*sin*aspect);
    }
    let valid=next.every(p=>p.x>=0&&p.x<=1&&p.y>=0&&p.y<=1);
    s.points=next;
    if(valid&&s.kind==='Mesh')valid=validLattice(s);
    if(valid&&imported){
      const ids=model.indices;
      for(let k=0;valid&&k<ids.length;k+=3){
        const area=pts=>{
          const [a,b,c]=ids.slice(k,k+3).map(i=>pts[i]);
          return (b.x-a.x)*(c.y-a.y)-(b.y-a.y)*(c.x-a.x);
        };
        valid=area(base)*area(next)>0;
      }
      if(valid&&s.bends)valid=!!meshData();
    }
    warning.textContent=valid?'':'Move would cross an edge';
    if(!valid){s.points=old;if(imported)meshData();return}
    preview();
  }
  transform.onchange=()=>{
    const value=+transform.value;transform.value='';
    if(value)updatePositions(s.points,0,0,value>20?value/100:1,value>20?0:value*Math.PI/180);
  };
  function paintSelection(hex){
    for(const i of chosen)s.points[i].color=hex;
    preview();
  }
  async function sampleAt(e){
    const [x,y]=local(e),cursor=point(x,y);
    if(Math.hypot(cursor.x-e.clientX,cursor.y-e.clientY)>1)return;
    const index=e.target.dataset.point;
    if(sampling)sampleButton.click();
    if(index!==undefined)return paintSelection(s.points[index].color);
    const c=document.createElement('canvas');c.width=c.height=512;
    const ctx=c.getContext('2d');
    if(imported){
      const img=new Image();img.src=target.getAttribute('href');await img.decode();
      if(done)return;
      ctx.drawImage(img,0,0,512,512);
    }else gradientPixels(c,s);
    const pixel=ctx.getImageData(Math.min(511,Math.floor(x*512)),Math.min(511,Math.floor(y*512)),1,1).data;
    if(pixel[3])paintSelection(gradientHex([...pixel].slice(0,3)));
  }
  let spread,updateMesh;
  if(imported){
    let inserting=false;
    const tools=document.createElement('div'),note=document.createElement('output');
    tools.className='meshAdjust';bar.after(tools);
    function setInsert(on){
      inserting=on;insert.setAttribute('aria-pressed',on);
      layer.style.cursor=on?'crosshair':'';
      note.textContent=on?'Click inside a triangle':'';
    }
    const insert=btn('Insert point',()=>setInsert(!inserting));
    const remove=btn('Remove point',()=>{
      const parent=model.insertions?.[active];
      if(!parent)return;
      const ids=model.indices,kept=[];
      const shift=i=>i>active?i-1:i;
      let restored=false;
      for(let k=0;k<ids.length;k+=3){
        const face=ids.slice(k,k+3);
        if(!face.includes(active))kept.push(...face);
        else if(!restored){kept.push(...parent);restored=true}
      }
      const offsets={};
      for(const [key,v] of Object.entries(s.bends||{})){
        const pair=key.split('-').map(Number);
        if(!pair.includes(active))offsets[pair.map(shift).join('-')]=v;
      }
      const saved=s.points.splice(active,1)[0],old=model.indices,oldBends=s.bends;
      model.indices=kept.map(shift);s.bends=offsets;
      if(!meshData()){
        s.points.splice(active,0,saved);model.indices=old;s.bends=oldBends;meshData();
        note.textContent='Straighten the curves before removing this point.';return;
      }
      const records={};
      for(const [key,v] of Object.entries(model.insertions))if(+key!==active)records[shift(+key)]=v.map(shift);
      model.insertions=records;active=shift(parent[0]);chosen=new Set([active]);setInsert(false);rebuildEdges();preview();
    });
    tools.append(insert,remove,note);
    updateMesh=()=>{
      insert.disabled=s.points.length>=1024||model.indices.length+6>12000;
      remove.disabled=!model.insertions?.[active]||model.indices.filter(i=>i===active).length!==3;
      remove.title='Remove an inserted point after removing its subdivisions';
    };
    layer.onclick=e=>{
      if(!inserting||e.target!==layer)return;
      const [x,y]=local(e),ids=model.indices;
      const cursor=point(x,y);
      if(Math.hypot(cursor.x-e.clientX,cursor.y-e.clientY)>1)return;
      for(let k=0;k<ids.length;k+=3){
        const face=ids.slice(k,k+3),[i,j,h]=face,[a,b,c]=face.map(v=>s.points[v]);
        const det=(b.y-c.y)*(a.x-c.x)+(c.x-b.x)*(a.y-c.y);
        if(!det)continue;
        const u=((b.y-c.y)*(x-c.x)+(c.x-b.x)*(y-c.y))/det;
        const v=((c.y-a.y)*(x-c.x)+(a.x-c.x)*(y-c.y))/det,w=1-u-v;
        if(Math.min(u,v,w)<.001)continue;
        const colors=[a,b,c].map(p=>gradientRGB(p.color)),id=s.points.length;
        const color=gradientHex(colors[0].map((val,q)=>val*u+colors[1][q]*v+colors[2][q]*w));
        s.points.push({x,y,color});ids.splice(k,3,i,j,id,j,h,id,h,i,id);
        if(!meshData()){
          ids.splice(k,9,...face);s.points.pop();meshData();break;
        }
        (model.insertions??={})[id]=face;
        active=id;setInsert(false);rebuildEdges();preview();return;
      }
      note.textContent='Choose a position farther from the edges.';
    };
  }

  if(s.kind==='Mesh'){
    const arrange=document.createElement('select');
    arrange.setAttribute('aria-label','Arrange mesh points');
    arrange.add(new Option('Arrange…',''));
    ['Align columns','Align rows','Space across','Space down','Mirror horizontally','Mirror vertically','Blend across','Blend down','Average color'].forEach((name,i)=>arrange.add(new Option(name,i)));
    arrange.onchange=()=>{
      if(!arrange.value)return;
      const next=arrangeMesh(s,chosen,+arrange.value);
      arrange.value='';
      warning.textContent=next?'':'Edit would cross an edge';
      if(next){Object.assign(s,next);preview()}
    };
    let armed=false,trail=null;
    function arm(value){
      armed=value;lasso.setAttribute('aria-pressed',value);
      layer.style.cursor=value?'crosshair':'';
      trail?.remove();trail=null;
    }
    const lasso=btn('Lasso',()=>{
      if(sampling)sampleButton.click();
      arm(!armed);
    });
    sampleButton.addEventListener('click',()=>{if(armed)arm(false)},true);
    bar.append(lasso,arrange);
    layer.addEventListener('pointerdown',e=>{
      if(!armed||e.button!==0)return;
      e.stopImmediatePropagation();layer.setPointerCapture(e.pointerId);
      trail=document.createElementNS(ns,'polygon');
      attrs(trail,{fill:'#408aff33',stroke:'#2685ff','stroke-width':2,points:e.clientX+','+e.clientY});
      layer.append(trail);
    },true);
    layer.addEventListener('pointermove',e=>{
      if(!trail)return;
      e.stopImmediatePropagation();
      const q=layer.createSVGPoint();q.x=e.clientX;q.y=e.clientY;trail.points.appendItem(q);
    },true);
    layer.addEventListener('pointerup',e=>{
      if(!trail)return;
      const ids=s.points.flatMap(({x,y},i)=>trail.isPointInFill(point(x,y))?[i]:[]);
      if(ids.length){chosen=new Set(e.shiftKey?[...chosen,...ids]:ids);active=ids[0]}
      arm(false);draw();
    });
    layer.addEventListener('lostpointercapture',()=>{if(trail)arm(false)});
    updateMesh=meshTools(bar,s,()=>active,(next,i)=>{
      Object.assign(s,next);active=i;chosen=new Set([active]);preview();
    },preview,()=>chosen);
  }
  if(s.kind==='Freeform'){
    spread=document.createElement('input');spread.type='range';spread.min=.01;spread.max=4;spread.step=.01;
    spread.setAttribute('aria-label','Point spread');spread.title='Point spread';
    spread.oninput=()=>{for(const i of chosen)s.points[i].spread=+spread.value;preview()};
    const connect=btn('Link / unlink',()=>{
      if(chosen.size!==2){warning.textContent='Shift-click two points to link or unlink.';return}
      const [a,b]=chosen,links=s.links??=[];
      const i=links.findIndex(l=>chosen.has(l.a)&&chosen.has(l.b));
      if(i>=0)links.splice(i,1);
      else if(links.length<24)links.push({a,b,bend:[0,0]});
      else{warning.textContent='Maximum 24 links';return}
      warning.textContent='';preview();
    });
    connect.title='Shift-click two points, then link or unlink. Drag the blue square to bend a link.';
    bar.append(spread,connect,btn('Remove point',()=>{if(s.points.length>2){removeGradientPoint(s,active);active=0;chosen=new Set([0]);preview()}}));
    layer.ondblclick=e=>{
      if(e.target!==layer)return;
      const [x,y]=local(e),p=point(x,y);
      if(Math.hypot(e.clientX-p.x,e.clientY-p.y)>1)return;
      active=s.points.push({x,y,color:color.value,spread:1,at:.5})-1;preview();
    };
    label.title='Double-click the artwork to add a point';
  }else bar.append(btn('Straighten',()=>{delete s.bends;preview()}));
  color.oninput=()=>paintSelection(color.value);
  bar.append(btn('Cancel',()=>finish(false)),btn('Done',()=>finish(true)));
  layer.onpointerdown=e=>{
    if(e.button!==0)return;
    warning.textContent='';
    if(sampling||e.altKey){sampleAt(e);return}
    if(e.target===layer)return;
    gesture=e.target.dataset.edge||'point';
    if(gesture==='point'){
      const i=+e.target.dataset.point;
      if(e.shiftKey){
        if(chosen.has(i)&&chosen.size>1){chosen.delete(i);active=chosen.values().next().value}
        else{chosen.add(i);active=i}
        gesture=null;draw();return;
      }
      if(!chosen.has(i))chosen=new Set([i]);
      active=i;start=local(e);dragPoints=s.points;
    }
    layer.setPointerCapture(e.pointerId);draw();
  };
  layer.onpointermove=e=>{
    if(!gesture||!layer.hasPointerCapture(e.pointerId))return;
    const [x,y]=local(e),p=s.points[active];
    if(gesture==='point'&&chosen.size>1)return updatePositions(dragPoints,x-start[0],y-start[1]);
    if(gesture.startsWith('link:')){
      const l=s.links[+gesture.split(':')[1]],a=s.points[l.a],b=s.points[l.b];
      l.bend=[x-(a.x+b.x)/2,y-(a.y+b.y)/2];preview();return;
    }
    if(gesture.includes(':')){
      const [key,end]=gesture.split(':'),[a,b]=key.split('-').map(i=>s.points[i]),t=(1+Number(end))/3;
      const old=s.bends[key],v=old.slice();
      v.splice(2*end,2,x-a.x-(b.x-a.x)*t,y-a.y-(b.y-a.y)*t);
      s.bends[key]=v;if(!validLattice(s)){s.bends[key]=old;return}
      preview();return;
    }
    if(gesture!=='point'){
      const [a,b]=gesture.split('-').map(i=>s.points[i]);
      const prev=s.bends;
      s.bends={...prev,[gesture]:[x-(a.x+b.x)/2,y-(a.y+b.y)/2]};
      if(imported?!meshData():!validLattice(s)){s.bends=prev;return}
    }else{
      const old={...p};
      if(s.kind!=='Mesh'||(active%s.cols&&active%s.cols!==s.cols-1))p.x=x;
      if(s.kind!=='Mesh'||(active>=s.cols&&active<s.points.length-s.cols))p.y=y;
      if(s.kind==='Mesh'&&!validLattice(s)){Object.assign(p,old);return}
      if(imported){
        if(s.bends&&!meshData()){Object.assign(p,old);return}
        const ids=model.indices;
        for(let k=0;k<ids.length;k+=3){
          const [i,j,h]=ids.slice(k,k+3);
          if(i!==active&&j!==active&&h!==active)continue;
          const [a,b,c]=[i,j,h].map(v=>s.points[v]);
          const [u,v,w]=[i,j,h].map(v=>model.points[v]);
          if(((b.x-a.x)*(c.y-a.y)-(b.y-a.y)*(c.x-a.x))*((v[0]-u[0])*(w[1]-u[1])-(v[1]-u[1])*(w[0]-u[0]))<=0){Object.assign(p,old);return}
        }
      }
    }
    preview();
  };
  layer.onlostpointercapture=()=>gesture=null;
  dialog('Canvas gradient',overlay);
  modal.addEventListener('close',()=>finish(false),{once:true});
  window.addEventListener('resize',draw);
  draw();preview();
}
// Index along the changing axis first, so the same operation works for rows
// and columns. A bisected quadratic has half the midpoint displacement and
// one quarter of its original control offset on each new segment.
function resizeMeshLine(s,active,row,add){
  const count=row?s.rows:s.cols,span=row?s.cols:s.rows;
  const line=row?Math.floor(active/s.cols):active%s.cols;
  if(add?count>=16:line===0||line===count-1)return null;
  const cut=add?Math.min(count-1,line+1):line;
  const n=count+(add?1:-1),cols=row?span:n,rows=row?n:span;
  const old=(i,j)=>row?i*span+j:j*count+i;
  const next=(i,j)=>row?i*span+j:j*n+i;
  const original=i=>i<cut?i:i+(add?-1:1);
  const points=[],bends={};
  const bend=(a,b)=>s.bends?.[a+'-'+b]||[0,0];
  function set(a,b,v){if(v.some(Boolean))bends[a+'-'+b]=v}
  for(let i=0;i<n;i++)for(let j=0;j<span;j++){
    const k=original(i),idx=next(i,j),a=old(k,j),p=s.points[a];
    let value={...p};
    if(add&&i===cut){
      const b=old(k+1,j),q=s.points[b],delta=bend(a,b);
      const u=p.influence??1,v=q.influence??1;
      const mid=h=>delta.length===4 ? .375*(delta[h]+delta[h+2]):delta[h]/2;
      const rgb=gradientRGB(q.color);
      value={...p,x:(p.x+q.x)/2+mid(0),y:(p.y+q.y)/2+mid(1),
        influence:(u+v)/2,color:gradientHex(gradientRGB(p.color).map((c,h)=>(u*c+v*rgb[h])/(u+v)))};
    }
    value.at=idx/(rows*cols-1);points[idx]=value;
    if(j<span-1){
      const side=m=>bend(old(m,j),old(m,j+1));
      let v=side(k),other=add&&i===cut?side(k+1):v;
      if(v.length!==other.length){v=cubicOffsets(v);other=cubicOffsets(other)}
      set(idx,next(i,j+1),v.map((d,h)=>(d+other[h])/2));
    }
    if(i===n-1)continue;
    const edge=m=>bend(old(m,j),old(m+1,j));
    let offset=edge(k);
    if(add&&(i===cut-1||i===cut)){
      const v=edge(cut-1);
      offset=v.length===2?v.map(d=>d/4):v.map((d,h)=>{
        const a=v[h%2],b=v[h%2+2];
        return i===cut-1?(h<2?(3*a-b)/8:a/4):(h<2?b/4:(3*b-a)/8);
      });
    }
    if(!add&&i===cut-1){
      let second=edge(cut);
      if(offset.length!==second.length){offset=cubicOffsets(offset);second=cubicOffsets(second)}
      offset=offset.length===4?[offset[2]*4,offset[3]*4,second[0]*4,second[1]*4]:offset.map((d,h)=>2*(d+second[h]));
    }
    set(idx,next(i+1,j),offset);
  }
  const result={...s,rows,cols,points,bends:Object.keys(bends).length?bends:undefined};
  if(!validLattice(result))return null;
  return [result,next(cut,row?active%s.cols:Math.floor(active/s.cols))];
}

function meshTools(bar,s,index,apply,preview,selection){
  const controls=document.createElement('div');
  controls.className='meshAdjust';
  const command=(name,fn)=>{
    const b=btn(name,fn);controls.append(b);return b;
  };
  const status=document.createElement('output');
  function change(axes,add){
    let result=[s,index()];
    for(const row of axes){
      result=resizeMeshLine(result[0],result[1],row,add);
      if(!result){status.textContent='Cannot change this grid without folding it.';return}
    }
    apply(...result);
  }
  function dimension(name,row){
    const group=document.createElement('div'),label=document.createElement('span');
    const minus=btn('Remove '+name,()=>change([row],false)),plus=btn('Insert '+name,()=>change([row],true));
    minus.textContent='−';plus.textContent='+';
    group.append(label,minus,plus);controls.append(group);
    return (count,at)=>{
      label.textContent=(row?'Rows ':'Cols ')+count;
      plus.disabled=count>=16;minus.disabled=at===0||at===count-1;
    };
  }
  const rows=dimension('row',true),cols=dimension('column',false);
  const split=command('Subdivide',()=>change([true,false],true));
  split.title='Insert a row and column beside this point';
  const remove=command('Remove crossing',()=>change([true,false],false));
  remove.title='Remove the selected interior row and column';
  function slider(name,min,max,step,set){
    const label=document.createElement('label'),input=document.createElement('input'),text=document.createElement('span');
    Object.assign(input,{type:'range',min,max,step});input.setAttribute('aria-label',name);
    input.oninput=()=>{set(+input.value/100);preview()};
    label.append(name,input,text);controls.append(label);
    return v=>{input.value=Math.round(v*100);text.textContent=input.value+'%'};
  }
  const softness=slider('Softness',0,100,1,v=>s.softness=v);
  const influence=slider('Influence',10,400,5,v=>{for(const i of selection())s.points[i].influence=v});
  controls.append(status);bar.after(controls);
  return ()=>{
    const i=index(),x=i%s.cols,y=Math.floor(i/s.cols);
    rows(s.rows,y);cols(s.cols,x);
    remove.disabled=!x||!y||x===s.cols-1||y===s.rows-1;
    split.disabled=s.cols>=16||s.rows>=16;
    softness(s.softness??1);influence(s.points[i].influence??1);status.textContent='';
  };
}

function arrangeMesh(s,chosen,op){
  const out=structuredClone(s),w=s.cols,p=s.points,ids=[...chosen].sort((a,b)=>a-b);
  const horizontal=op%2===0,axis=horizontal?'x':'y';
  function mix(samples){
    return gradientHex([0,1,2].map(channel=>{
      const sum=samples.reduce((total,[i,weight])=>{
        const v=gradientRGB(p[i].color)[channel]/255;
        return total+weight*(v<=.04045?v/12.92:((v+.055)/1.055)**2.4);
      },0);
      return 255*(sum<=.0031308?12.92*sum:1.055*sum**(1/2.4)-.055);
    }));
  }
  if(op===8){
    const color=mix(ids.map(i=>[i,1/ids.length]));
    for(const i of ids)out.points[i].color=color;
  }else if(op===4||op===5){
    const flip=i=>horizontal?i+w-1-2*(i%w):p.length-w-Math.floor(i/w)*w+i%w;
    for(const i of ids){
      out.points[flip(i)]={...p[i],[axis]:1-p[i][axis]};
      for(const j of [i-1,i+1,i-w,i+w]){
        if(!chosen.has(j)||Math.abs(i-j)===1&&Math.floor(i/w)!==Math.floor(j/w)||!s.bends)continue;
        const key=(a,b)=>Math.min(a,b)+'-'+Math.max(a,b);
        const v=s.bends[key(i,j)],dest=key(flip(i),flip(j));
        if(v){
          const reverse=v.length===4&&(i-j)*(flip(i)-flip(j))<0;
          out.bends[dest]=v.map((_,k)=>v[reverse?(k+2)%4:k]*(k%2===op%2?-1:1));
        }
        else delete out.bends[dest];
      }
    }
  }else{
    const lines=new Map();
    for(const i of ids){
      const key=horizontal===(op<2)?i%w:Math.floor(i/w);
      if(!lines.has(key))lines.set(key,[]);
      lines.get(key).push(i);
    }
    for(const line of lines.values()){
      const a=line[0],b=line.at(-1),lo=p[a][axis],hi=p[b][axis];
      const mean=line.reduce((v,i)=>v+p[i][axis],0)/line.length;
      line.forEach((i,k)=>{
        if(op<2)out.points[i][axis]=mean;
        else if(i!==a&&i!==b){
          if(op<4)out.points[i][axis]=lo+(hi-lo)*k/(line.length-1);
          else{
            const t=(p[i][axis]-lo)/(hi-lo);
            out.points[i].color=mix([[a,1-t],[b,t]]);
          }
        }
      });
    }
  }
  if(out.points.some(({x,y},i,a)=>i%w&&x-a[i-1].x<.001||i>=w&&y-a[i-w].y<.001))return null;
  return validLattice(out)?out:null;
}
