'use strict';
// Share PDF triangle corners only where both position and color agree.
// Coincident vertices with different colors describe a hard edge.
function meshModel(ir) {
  const [,,coords,colors,count,bounds]=ir;
  const points=[],indices=[],known=new Map();
  if(count>12000)return;
  for(let i=0;i<count;i++){
    const p=[coords[2*i],coords[2*i+1],colors[4*i],colors[4*i+1],colors[4*i+2]];
    const key=p.join(',');
    if(!known.has(key)){
      if(points.length>=1024)return;
      known.set(key,points.length);points.push(p);
    }
    indices.push(known.get(key));
  }
  return {points,indices,bounds:Array.from(bounds)};
}
function meshEdgeKey(a,b){return a<b?a+'-'+b:b+'-'+a}
function meshBuffer({points,indices,bounds,bends}){
  const xy=[],rgb=[],width=bounds[2]-bounds[0],height=bounds[3]-bounds[1];
  function vertex(p){xy.push(p[0],p[1]);rgb.push(p[2],p[3],p[4],0)}
  for(let i=0;i<indices.length;i+=3){
    const [a,b,c]=indices.slice(i,i+3),A=points[a],B=points[b],C=points[c];
    const ab=bends?.[meshEdgeKey(a,b)],bc=bends?.[meshEdgeKey(b,c)],ca=bends?.[meshEdgeKey(c,a)];
    if(!ab&&!bc&&!ca){vertex(A);vertex(B);vertex(C);continue}
    const steps=8;
    function sample(j,k){
      const v=j/steps,w=k/steps,u=1-v-w;
      return A.map((value,n)=>{
        const linear=value*u+B[n]*v+C[n]*w;
        if(n>1)return linear;
        return linear+2*(n?height:width)*(u*v*(ab?.[n]||0)+v*w*(bc?.[n]||0)+w*u*(ca?.[n]||0));
      });
    }
    const area=(a,b,c)=>(b[0]-a[0])*(c[1]-a[1])-(c[0]-a[0])*(b[1]-a[1]);
    const sign=Math.sign(area(A,B,C));
    for(let j=0;j<steps;j++)for(let k=0;k<steps-j;k++){
      const p=sample(j,k),q=sample(j+1,k),r=sample(j,k+1);
      if(area(p,q,r)*sign<=0)return null;
      vertex(p);vertex(q);vertex(r);
      if(j+k<steps-1){
        const s=sample(j+1,k+1);
        if(area(q,s,r)*sign<=0)return null;
        vertex(q);vertex(s);vertex(r);
      }
      if(xy.length>240000)return null;
    }
  }
  return ['Mesh',5,xy,rgb,xy.length/2,bounds];
}
function editPDFMesh(image){
  if(!image?.dataset.pdfMesh||layerBlocked(image))return;
  const initial=image.dataset.pdfMesh,model=JSON.parse(initial);
  const {points,indices,bounds:[left,top,right,bottom]}=model;
  const width=right-left,height=bottom-top;
  const matrix=image.getScreenCTM(),flipX=matrix.a<0,flipY=matrix.d<0;
  const pane=document.createElement('div');
  pane.className='meshStudio';
  pane.innerHTML='<div class="meshHeader"><span></span><label><input type="checkbox" checked> Show edges</label></div>'+
    '<div class="meshViewport"><div class="meshStage"><img draggable="false" alt="Mesh preview"><svg viewBox="0 0 1 1" preserveAspectRatio="none"><path/></svg></div></div>'+
    '<div class="meshFields"><label>Point color<input type="color"></label><label>X (%)<input type="number" min="0" max="100" step="0.1"></label><label>Y (%)<input type="number" min="0" max="100" step="0.1"></label></div>'+
    '<output aria-live="polite"></output><div class="gradFooter"></div>';
  const get=q=>pane.querySelector(q),stage=get('.meshStage'),preview=get('img');
  const [edges,color,px,py]=pane.querySelectorAll('input');
  const aspect=width*Math.hypot(matrix.a,matrix.b)/(height*Math.hypot(matrix.c,matrix.d));
  stage.style.aspectRatio=aspect;
  stage.style.width='min(100%, '+(aspect*42)+'vh)';
  preview.style.transform='scale('+(flipX?-1:1)+','+(flipY?-1:1)+')';
  const pos=p=>[flipX?(right-p[0])/width:(p[0]-left)/width,flipY?(bottom-p[1])/height:(p[1]-top)/height];
  const area=(i,pts)=>{
    const [a,b,c]=indices.slice(i,i+3).map(k=>pts[k]);
    return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
  };
  const original=JSON.parse(initial).points;
  let active=0,frame=0,dragging;
  const handles=points.map((p,i)=>{
    const dot=btn('Mesh point '+(i+1),()=>pick(i));
    dot.className='meshPoint';dot.textContent='';
    dot.onpointerdown=e=>{
      if(e.button!==0)return;
      pick(i);dragging=e.pointerId;dot.setPointerCapture(e.pointerId);
    };
    dot.onpointermove=e=>{
      if(dragging!==e.pointerId||!dot.hasPointerCapture(e.pointerId))return;
      const box=stage.getBoundingClientRect();
      move((e.clientX-box.left)/box.width,(e.clientY-box.top)/box.height);
    };
    dot.onlostpointercapture=()=>dragging=undefined;
    dot.onkeydown=e=>{
      if(!e.key.startsWith('Arrow'))return;
      e.preventDefault();pick(i);
      const [x,y]=pos(p),d=e.shiftKey?.05:.005;
      move(x+d*((e.key==='ArrowRight')-(e.key==='ArrowLeft')),y+d*((e.key==='ArrowDown')-(e.key==='ArrowUp')));
    };
    stage.append(dot);return dot;
  });
  function pick(i){
    active=i;
    const [x,y]=pos(points[i]);
    px.value=+(100*x).toFixed(1);py.value=+(100*y).toFixed(1);
    color.value='#'+points[i].slice(2).map(v=>v.toString(16).padStart(2,'0')).join('');
    get('span').textContent='Point '+(i+1)+' of '+points.length;
    handles.forEach((dot,j)=>dot.setAttribute('aria-pressed',j===i));
  }
  function redraw(){
    let d='';
    for(let i=0;i<indices.length;i+=3)for(let j=0;j<3;j++){
      const a=indices[i+j],b=indices[i+(j+1)%3],u=points[a],v=points[b],bend=model.bends?.[meshEdgeKey(a,b)];
      d+='M'+pos(u).join(',')+(bend?'Q'+pos([(u[0]+v[0])/2+bend[0]*width,(u[1]+v[1])/2+bend[1]*height]).join(',')+' ':'L')+pos(v).join(',');
    }
    get('path').setAttribute('d',d);
    handles.forEach((dot,j)=>{
      const [x,y]=pos(points[j]);
      dot.style.left=x*100+'%';dot.style.top=y*100+'%';
      dot.style.background='rgb('+points[j].slice(2).join(',')+')';
    });
    pick(active);
    if(!frame)frame=requestAnimationFrame(()=>{
      frame=0;
      const scale=Math.min(600/width,420/height)/2;
      const result=pdfMeshImage(meshBuffer(model),new DOMMatrix().scale(scale));
      if(result)preview.src=result.href;
    });
  }
  function move(x,y){
    if(!Number.isFinite(x+y))return pick(active);
    const p=points[active],[oldX,oldY]=p;
    p[0]=left+width*clamp(flipX?1-x:x,0,1);
    p[1]=top+height*clamp(flipY?1-y:y,0,1);
    if(model.bends&&!meshBuffer(model)){p[0]=oldX;p[1]=oldY;return pick(active)}
    for(let i=0;i<indices.length;i+=3){
      const before=area(i,original);
      if(before && area(i,points)/before<.0001){
        p[0]=oldX;p[1]=oldY;get('output').textContent='Keep points on their side of the opposite edge.';return pick(active);
      }
    }
    get('output').textContent='';redraw();
  }
  edges.onchange=()=>get('svg').style.visibility=edges.checked?'visible':'hidden';
  px.onchange=py.onchange=()=>move(px.valueAsNumber/100,py.valueAsNumber/100);
  color.oninput=()=>{points[active].splice(2,3,...color.value.slice(1).match(/../g).map(h=>parseInt(h,16)));redraw()};
  get('.gradFooter').append(btn('Reset',()=>{
    points.splice(0,points.length,...structuredClone(original));model.bends=JSON.parse(initial).bends;get('output').textContent='';redraw();
  }),btn('Cancel',()=>modal.close()),btn('Apply mesh',()=>{
    const serialized=JSON.stringify(model);
    if(serialized===initial)return modal.close();
    const result=pdfMeshImage(meshBuffer(model),svg.getScreenCTM().inverse().multiply(image.getScreenCTM()));
    if(!result){get('output').textContent='Mesh exceeds the rendering limit.';return}
    const before=snapshot();
    image.setAttribute('href',result.href);image.dataset.pdfMesh=serialized;
    image.dataset.pixels=result['data-pixels'];
    modal.close();select(image);remember(before);
  }));
  dialog('Edit Mesh',pane);redraw();
}
paper.addEventListener('dblclick',e=>{
  if(tool!=='select'||modal.open||!svg)return;
  const n=document.elementsFromPoint(e.clientX,e.clientY).find(el=>svg.contains(el)&&el.dataset?.pdfMesh);
  if(n&&scopeItem(n)===n&&!layerBlocked(n)){e.stopImmediatePropagation();editPDFMesh(n)}
},true);
