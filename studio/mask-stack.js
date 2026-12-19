'use strict'
function maskList(c){
 const a=(c.otherMasks||[]).slice()
 if(c.fx)a.splice(c.maskIndex||0,0,c.fx)
 return a
}
function setMaskList(c,a,i){
 c.fx=a[i];c.maskIndex=i;c.otherMasks=a.filter((_,j)=>j!==i)
}
function checkMaskList(c){
 if(c.otherMasks!==undefined&&(!Array.isArray(c.otherMasks)||!c.fx||c.otherMasks.length>7)||
 c.maskIndex!==undefined&&(!Number.isInteger(c.maskIndex)||c.maskIndex<0||c.maskIndex>(c.otherMasks?.length||0)))throw Error('Invalid mask list')
 for(const f of maskList(c)){
  if(!f||!['Add','Subtract','Intersect'].includes(f.combine??'Add')||f.area!==c.fx.area||f.blur!==c.fx.blur)throw Error('Invalid mask operation')
  const valid=(a,size,max)=>Array.isArray(a)&&a.length===f.points?.length&&a.every(row=>Array.isArray(row)&&row.length===size&&row.every(x=>Number.isFinite(x)&&Math.abs(x)<=max))
  if(f.handles!==undefined&&!valid(f.handles,4,4))throw Error('Invalid tangents')
  if(f.pathEase!==undefined&&!['Linear','Smooth','Hold'].includes(f.pathEase))throw Error('Invalid path easing')
  const keys=f.pathKeys
  if(keys!==undefined&&(!Array.isArray(keys)||keys.length>5000||keys.some((k,i)=>!k||!Number.isInteger(k.n)||Math.abs(k.n)>108001||(i&&keys[i-1].n>=k.n)||!valid(k.points,2,3)||!valid(k.handles,4,4))))throw Error('Invalid path keys')
 }
}
function pathFrame(f,n){
 const keys=f.pathKeys
 if(!keys?.length)return {}
 const i=keys.findIndex(k=>k.n>=n),b=keys[i]||keys.at(-1),a=i>0?keys[i-1]:b
 const u=a===b?0:(n-a.n)/(b.n-a.n)
 const t=f.pathEase==='Smooth'?u*u*(3-2*u):f.pathEase==='Hold'&&u<1?0:u
 const mix=k=>a[k].map((row,j)=>row.map((x,l)=>x+(b[k][j][l]-x)*t))
 return {points:mix('points'),handles:mix('handles')}
}
function curvePath(g,f,x,y,rx,ry){
 const p=f.points
 g.moveTo(x+p[0][0]*rx,y+p[0][1]*ry)
 for(let i=0;i<p.length;i++){
  const j=(i+1)%p.length,[u,v]=p[j],a=f.handles?.[i],b=f.handles?.[j]
  if(a&&(a[2]||a[3]||b[0]||b[1]))g.bezierCurveTo(x+(p[i][0]+a[2])*rx,y+(p[i][1]+a[3])*ry,x+(u+b[0])*rx,y+(v+b[1])*ry,x+u*rx,y+v*ry)
  else g.lineTo(x+u*rx,y+v*ry)
 }
 g.closePath()
}
let maskLayer
function stackAlpha(m,c,w,h){
 const n=fxFrame(c)
 maskLayer??=document.createElement('canvas')
 if(maskLayer.width!==w||maskLayer.height!==h){maskLayer.width=w;maskLayer.height=h}
 m.clearRect(0,0,w,h);m.save()
 maskList(c).forEach((item,i)=>{
  const f=maskFrame(item,n)
  drawMaskAlpha(maskLayer.getContext('2d'),f,w,h,positionAt(f.keys,n))
  m.globalCompositeOperation=i&&f.combine==='Subtract'?'destination-out':i&&f.combine==='Intersect'?'destination-in':'source-over'
  m.globalAlpha=f.opacity/100;m.drawImage(maskLayer,0,0)
 })
 m.restore()
}
let editingPath=null,vertex=0
function pathCopy(c){
 const f=maskFrame(c.fx,fxFrame(c))
 return structuredClone({points:f.points,handles:f.handles||f.points.map(()=>[0,0,0,0])})
}
function putPath(c,p,key=false){
 const f=c.fx,n=fxFrame(c)
 if(key||f.pathKeys?.length)f.pathKeys=(f.pathKeys||[]).filter(k=>k.n!==n).concat({...p,n}).sort((a,b)=>a.n-b.n)
 else Object.assign(f,p)
}
function canEditMask(c){return selected()===c&&!doc.locked[lane]&&!delivering&&!recording&&!playing&&mode==='effects'}
function stackPanel(root,c){
 const a=maskList(c),i=c.maskIndex||0,f=c.fx,poly=f?.shape==='Polygon'
 if(editingPath!==f||!poly)editingPath=null
 if(poly)vertex=Math.min(vertex,f.points.length-1)
 const box=document.createElement('div')
 box.className='group maskStack'
 box.innerHTML='<div class="row"><b>Masks</b><i class="grow"></i><button id="newMask">+ Mask</button>'+(f?'<button id="copyMask">Duplicate</button><button id="dropMask">Remove</button>':'')+'</div>'+
 (f?'<div class="row"><select aria-label="Active mask" id="activeMask">'+a.map((m,j)=>'<option value="'+j+'">'+(j+1)+' · '+m.shape+'</option>').join('')+'</select>'+(i?'<select aria-label="Combine mask" id="combineMask"><option>Add</option><option>Subtract</option><option>Intersect</option></select>':'<span class="muted">Base</span>')+'</div>':'')+
 (poly?'<div class="row"><button id="editNodes">'+(editingPath===f?'Done':'Edit points')+'</button><button id="pathKey" title="Toggle path key"></button><button id="prevPath" title="Previous path key" aria-label="Previous keyframe" data-direction="back"></button><button id="nextPath" title="Next path key" aria-label="Next keyframe" data-direction="forward"></button></div>'+(editingPath===f?'<div class="row"><select aria-label="Vertex" id="nodeNumber">'+f.points.map((_,j)=>'<option value="'+j+'">Point '+(j+1)+'</option>').join('')+'</select><button id="smoothNode">Smooth</button><button id="cornerNode">Corner</button></div>':''):'')
 if(poly)box.insertAdjacentHTML('beforeend','<label class="row">Path interpolation<i class="grow"></i><select id="pathEase"><option>Linear</option><option>Smooth</option><option>Hold</option></select></label>')
 root.prepend(box)
 function bind(id,fn,value){
  const el=box.querySelector('#'+id)
  if(!el)return
  if(value!==undefined)el.value=value
  el.disabled=!!doc.locked[lane]||a.length>=8&&['newMask','copyMask'].includes(id)
  el[el.tagName==='SELECT'?'onchange':'onclick']=()=>{if(canEditMask(c)){fn(el.value);draw();paint()}}
 }
 bind('activeMask',v=>setMaskList(c,a,+v),i)
 bind('pathEase',v=>{mark();f.pathEase=v},f?.pathEase||'Linear')
 bind('combineMask',v=>{mark();f.combine=v},f?.combine||'Add')
 for(const id of ['newMask','copyMask'])bind(id,()=>{
  mark();a.push(id==='copyMask'?structuredClone(f):{...maskDefaults(),...(f?{area:f.area,blur:f.blur,width:28,height:32}:{} )});setMaskList(c,a,a.length-1)
 })
 bind('dropMask',()=>{mark();a.splice(i,1);if(a.length)setMaskList(c,a,Math.max(i-1,0));else{delete c.fx;delete c.otherMasks;delete c.maskIndex;if(['Keep mask','Remove mask'].includes(c.cutout?.mode))c.cutout.mode='Off'}})
 if(!poly)return
 bind('editNodes',()=>{cutTool=null;cutPreview=false;editingPath=editingPath===f?null:f})
 bind('nodeNumber',v=>vertex=+v,vertex)
 for(const id of ['smoothNode','cornerNode'])bind(id,()=>{
  mark()
  const p=pathCopy(c),pts=p.points,b=pts[(vertex+1)%pts.length],a=pts[(vertex+pts.length-1)%pts.length]
  const [x,y]=b.map((v,j)=>id==='smoothNode'?(v-a[j])/6:0)
  p.handles[vertex]=[-x,-y,x,y];putPath(c,p)
 })
 bind('pathKey',()=>{
  mark()
  const n=fxFrame(c),p=pathCopy(c)
  if(f.pathKeys?.some(k=>k.n===n)){f.pathKeys=f.pathKeys.filter(k=>k.n!==n);if(!f.pathKeys.length)Object.assign(f,p)}
  else putPath(c,p,true)
 })
 for(const dir of [-1,1])bind(dir<0?'prevPath':'nextPath',()=>{
  const k=f.pathKeys?.[dir<0?'findLast':'find'](k=>(k.n-fxFrame(c))*dir>0&&k.n>=0&&k.n<Math.round((c.end-c.start)*30))
  if(k)seek(c.start+k.n/30)
 })
 pathStatus(c)
}
function pathStatus(c){
 const el=$('#pathKey')
 if(!el)return
 const keys=c.fx?.pathKeys||[],label=(keys.some(k=>k.n===fxFrame(c))?'◆':'◇')+' Path · '+keys.length
 if(el.textContent!==label)el.textContent=label
}
function nodeSpace(f,w,h,pos){
 const t=f.rotation*Math.PI/180,a=Math.cos(t),b=Math.sin(t),rx=f.width*w/200,ry=f.height*h/200,x=pos.x*w/100,y=pos.y*h/100
 const screen=(u,v)=>[x+a*u*rx-b*v*ry,y+b*u*rx+a*v*ry]
 const nodes=f.points.map(([u,v],i)=>({xy:screen(u,v),i}))
 const handles=f.handles?.[vertex],p=f.points[vertex]
 if(handles&&p)for(const j of [0,2])if(handles[j]||handles[j+1])nodes.push({xy:screen(p[0]+handles[j],p[1]+handles[j+1]),i:vertex,j})
 return {nodes,local:(u,v)=>[((u-x)*a+(v-y)*b)/rx,((v-y)*a-(u-x)*b)/ry]}
}
function pathGuides(f,w,h,pos){
 const {nodes}=nodeSpace(f,w,h,pos),r=canvas.getBoundingClientRect(),s=1/Math.min(r.width/w,r.height/h)
 ctx.lineWidth=s*1.5
 for(const {xy:[x,y],i,j} of nodes){
  if(j!==undefined){ctx.beginPath();ctx.moveTo(...nodes[i].xy);ctx.lineTo(x,y);ctx.stroke()}
  ctx.fillStyle=j!==undefined?'#ffcc54':i===vertex?'#239aff':'white'
  ctx.beginPath();ctx.arc(x,y,4*s,0,Math.PI*2);ctx.fill();ctx.stroke()
 }
}
function dragNode(e){
 const c=selected()
 if(!c||!c.fx||editingPath!==c.fx||cutTool||cutPreview||!canEditMask(c)||activeShot()!==c||e.button!==0||!e.isPrimary)return
 const r=canvas.getBoundingClientRect(),w=canvas.width,h=canvas.height,s=Math.min(r.width/w,r.height/h)
 const xy=e=>[(e.clientX-r.left-r.width/2)/s+w/2,(e.clientY-r.top-r.height/2)/s+h/2]
 const f=maskFrame(c.fx,fxFrame(c)),space=nodeSpace(f,w,h,positionAt(f.keys,fxFrame(c))),[x,y]=xy(e)
 const hit=space.nodes.find(({xy:[u,v]})=>Math.hypot(u-x,v-y)*s<10)
 if(!hit)return
 e.preventDefault();canvas.setPointerCapture(e.pointerId)
 vertex=hit.i;$('#nodeNumber').value=vertex;paint()
 const p=pathCopy(c),n=fxFrame(c),j=hit.j
 let changed=false
 function move(ev){
  if(ev.pointerId!==e.pointerId||!canEditMask(c)||editingPath!==c.fx||fxFrame(c)!==n)return
  if(!changed){mark();changed=true}
  const pt=space.local(...xy(ev))
  if(j===undefined)p.points[vertex]=pt.map(v=>Math.max(-3,Math.min(3,v)))
  else pt.forEach((v,k)=>p.handles[vertex][j+k]=Math.max(-4,Math.min(4,v-p.points[vertex][k])))
  putPath(c,p);paint()
 }
 canvas.addEventListener('pointermove',move)
 canvas.addEventListener('lostpointercapture',()=>{canvas.removeEventListener('pointermove',move);if(changed)draw()},{once:true})
}
