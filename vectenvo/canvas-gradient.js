'use strict';
// An interior edge has one shared quadratic control, stored as an offset
// from the chord midpoint. Adjacent cells sample exactly the same boundary.
function gridEdge(s,i,j){
  const a=s.points[i],b=s.points[j],v=s.bends?.[i+'-'+j]||[0,0];
  return [(a.x+b.x)/2+v[0],(a.y+b.y)/2+v[1]];
}
function curvedLattice(s){
  const steps=8,cols=(s.cols-1)*steps+1,rows=(s.rows-1)*steps+1,points=[];
  const colors=s.points.map(p=>gradientRGB(p.color));
  for(let y=0;y<rows;y++)for(let x=0;x<cols;x++){
    const col=Math.min(s.cols-2,Math.floor(x/steps)),row=Math.min(s.rows-2,Math.floor(y/steps));
    const u=x/steps-col,v=y/steps-row,a=row*s.cols+col,b=a+1,c=a+s.cols,d=c+1;
    const mix=(p,q,t)=>p+(q-p)*t;
    const sample=(f,h,k)=>mix(mix(f(a),f(b),h),mix(f(c),f(d),h),k);
    const coord=(key,axis)=>{
      const bend=(m,n)=>s.bends[m+'-'+n]?.[axis]||0;
      return sample(i=>s.points[i][key],u,v)+2*u*(1-u)*mix(bend(a,b),bend(c,d),v)+2*v*(1-v)*mix(bend(a,c),bend(b,d),u);
    };
    const smooth=t=>t*t*(3-2*t);
    points.push({x:coord('x',0),y:coord('y',1),color:gradientHex([0,1,2].map(k=>sample(i=>colors[i][k],smooth(u),smooth(v))))});
  }
  return {kind:'Mesh',rows,cols,points,subdivided:true};
}
function validLattice(s){
  const {points:p,cols:w}=s.bends?curvedLattice(s):s;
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
  if(imported)for(let k=0;k<model.indices.length;k+=3)for(let j=0;j<3;j++){
    const key=meshEdgeKey(model.indices[k+j],model.indices[k+(j+1)%3]);
    edges.set(key,(edges.get(key)||0)+1);
  }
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
    layer.replaceChildren();
    function add(tag,a){const n=document.createElementNS(ns,tag);attrs(n,a);layer.append(n);return n}
    const coords=s.points.map(p=>point(p.x,p.y)),handles=[];
    function edge(i,j,curve){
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
    for(const [q,key] of handles)add('rect',{x:q.x-5,y:q.y-5,width:10,height:10,fill:'#3d86ff',stroke:'white','data-edge':key});
    coords.forEach((p,i)=>add('circle',{cx:p.x,cy:p.y,r:i===active?7:5,fill:s.points[i].color,stroke:'white','stroke-width':i===active?2.5:1.4,'data-point':i}));
    label.textContent=(active+1)+' / '+coords.length;
    color.value=s.points[active].color;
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
  let spread;
  if(s.kind==='Freeform'){
    spread=document.createElement('input');spread.type='range';spread.min=.01;spread.max=4;spread.step=.01;
    spread.setAttribute('aria-label','Point spread');spread.title='Point spread';
    spread.oninput=()=>{s.points[active].spread=+spread.value;preview()};
    bar.append(spread,btn('Remove point',()=>{if(s.points.length>2){s.points.splice(active,1);active=0;preview()}}));
    layer.ondblclick=e=>{
      if(e.target!==layer)return;
      const [x,y]=local(e),p=point(x,y);
      if(Math.hypot(e.clientX-p.x,e.clientY-p.y)>1)return;
      active=s.points.push({x,y,color:color.value,spread:1,at:.5})-1;preview();
    };
    label.title='Double-click the artwork to add a point';
  }else bar.append(btn('Straighten',()=>{delete s.bends;preview()}));
  color.oninput=()=>{s.points[active].color=color.value;preview()};
  bar.append(btn('Cancel',()=>finish(false)),btn('Done',()=>finish(true)));
  layer.onpointerdown=e=>{
    if(e.button!==0||e.target===layer)return;
    gesture=e.target.dataset.edge||'point';
    if(gesture==='point')active=+e.target.dataset.point;
    layer.setPointerCapture(e.pointerId);draw();
  };
  layer.onpointermove=e=>{
    if(!gesture||!layer.hasPointerCapture(e.pointerId))return;
    const [x,y]=local(e),p=s.points[active];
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
