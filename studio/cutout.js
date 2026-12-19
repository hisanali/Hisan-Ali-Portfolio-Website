'use strict'
const cutDefaults=()=>({mode:'Off',key:'#00ff00',fill:'#182536',threshold:18,soft:12,spill:50,under:true})
const cutModes=['Off','Color key','Keep mask','Remove mask','Person']
let cutTool='',outline=[],cutPreview=false,trackTask=null
function validateCut(c){
 validateFocus(c)
 const a=c.cutout
 if(a!==undefined&&(!a||!cutModes.includes(a.mode)||![a.key,a.fill].every(v=>/^#[0-9a-f]{6}$/i.test(v))||typeof a.under!=='boolean'||![a.threshold,a.soft,a.spill].every(x=>Number.isFinite(x)&&x>=0&&x<=100)))throw Error('Invalid background key')
 const pts=c.fx?.points
 if((c.fx?.shape==='Polygon'||pts!==undefined)&&(!Array.isArray(pts)||pts.length<3||pts.length>128||!pts.every(p=>Array.isArray(p)&&p.length===2&&p.every(x=>Number.isFinite(x)&&Math.abs(x)<=3))))throw Error('Invalid mask path')
}
const keyCanvas=document.createElement('canvas')
function chromaPixels(d,a){
 const rgb=[1,3,5].map(i=>parseInt(a.key.slice(i,i+2),16))
 const [r,g,b]=rgb,k=rgb.indexOf(Math.max(...rgb)),j=(k+1)%3,l=(k+2)%3
 const threshold=a.threshold*3.6,soft=Math.max(.01,a.soft*3.6)
 const neutralKey=Math.max(...rgb)-Math.min(...rgb)<35
 const spill=rgb[k]-Math.max(rgb[j],rgb[l])>25?a.spill/100:0
 for(let i=0;i<d.length;i+=4){
  const dr=d[i]-r,dg=d[i+1]-g,db=d[i+2]-b
  const dist=neutralKey?Math.sqrt((dr*dr+dg*dg+db*db)/3):Math.sqrt((dr-dg)**2+(db-dg)**2+(dr-db)**2)*.5
  const t=Math.min(1,Math.max(0,(dist-threshold)/soft))
  d[i+3]*=t*t*(3-2*t)
  if(spill&&t<1)d[i+k]-=Math.max(0,d[i+k]-Math.max(d[i+j],d[i+l]))*spill*(1-t)
 }
}
function applyCut(c,w,h,pic){
 const a=c.cutout,f=c.fx&&maskFrame(c.fx,fxFrame(c)),view=mode==='effects'&&!recording&&!delivering&&selected()===c
 if(!a||a.mode==='Off'||view&&cutTool||!['Color key','Person'].includes(a.mode)&&!f)return
 if(keyCanvas.width!==w||keyCanvas.height!==h){keyCanvas.width=w;keyCanvas.height=h}
 const g=keyCanvas.getContext('2d',{willReadFrequently:true})
 if(a.mode==='Person')subjectComposite(g,c,pic,w,h)
 else if(a.mode==='Color key'){
  const im=ctx.getImageData(0,0,w,h);chromaPixels(im.data,a);g.putImageData(im,0,0)
 }else{
  g.clearRect(0,0,w,h);g.drawImage(canvas,0,0)
  const m=matte.getContext('2d')
  if(matte.width!==w||matte.height!==h){matte.width=w;matte.height=h}
  if(c.otherMasks?.length)stackAlpha(m,c,w,h)
  else drawMaskAlpha(m,f,w,h,positionAt(f.keys,fxFrame(c)))
  g.save();g.globalAlpha=c.otherMasks?.length?1:f.opacity/100;g.globalCompositeOperation=a.mode==='Keep mask'?'destination-in':'destination-out';g.drawImage(matte,0,0);g.restore()
 }
 if(view&&cutPreview){
  g.save();g.globalCompositeOperation='source-in';g.fillStyle='white';g.fillRect(0,0,w,h);g.restore()
  ctx.fillStyle='black';ctx.fillRect(0,0,w,h)
 }else{
  if(a.under&&transparentLayer)ctx.clearRect(0,0,w,h)
  else{ctx.fillStyle=a.fill;ctx.fillRect(0,0,w,h)}
 }
 ctx.drawImage(keyCanvas,0,0)
}
function cutGuides(w,h){
 if(mode!=='effects'||playing||recording||delivering||cutPreview||cutTool==='sample')return
 const c=selected(),f=c?.fx&&maskFrame(c.fx,fxFrame(c))
 if(!c||c!==activeShot())return
 ctx.save();ctx.lineWidth=2;ctx.strokeStyle='#6fc5ff';ctx.fillStyle='#fff'
 pathStatus(c)
 if(cutTool==='path'){
  ctx.beginPath()
  for(const [x,y] of outline){ctx.lineTo(x*w/100,y*h/100);ctx.fillRect(x*w/100-4,y*h/100-4,8,8)}
  ctx.stroke()
 }else if(f&&(editingPath===c.fx||(!c.cutout||c.cutout.mode==='Off')&&f.area!=='Bypass'||['Keep mask','Remove mask'].includes(c.cutout?.mode))){
  const pos=positionAt(f.keys,fxFrame(c))
  fxPath(ctx,f,w,h,pos);ctx.stroke();if(editingPath===c.fx&&f.shape==="Polygon")pathGuides(f,w,h,pos);else ctx.fillRect(pos.x*w/100-4,pos.y*h/100-4,8,8)
 }
 ctx.restore()
}
function cutClick(e){
 const c=selected()
 if(!c||doc.locked[lane]||c!==activeShot()||delivering||recording)return
 const r=canvas.getBoundingClientRect(),s=Math.min(r.width/canvas.width,r.height/canvas.height)
 const x=50+100*(e.clientX-r.left-r.width/2)/(s*canvas.width),y=50+100*(e.clientY-r.top-r.height/2)/(s*canvas.height)
 if(x<0||x>=100||y<0||y>=100)return
 if(cutTool==='path'){
  if(outline.length<128)outline.push([x,y])
  $('#closePath').textContent='Finish ('+outline.length+')';paint()
 }else if(cutTool==='sample'){
  const rgb=ctx.getImageData(x*canvas.width/100,y*canvas.height/100,1,1).data
  mark();c.cutout={...cutDefaults(),...c.cutout,mode:'Color key',key:'#'+Array.from(rgb.slice(0,3),v=>v.toString(16).padStart(2,'0')).join('')}
  draw()
 }else if(!c.fx||editingPath!==c.fx)placeMask(c,{x,y})
}
function closeOutline(c){
 if(outline.length<3)return toast('Place at least three points in Program.')
 const xs=outline.map(p=>p[0]),ys=outline.map(p=>p[1])
 const width=Math.max(4,Math.max(...xs)-Math.min(...xs)),height=Math.max(4,Math.max(...ys)-Math.min(...ys))
 const x=(Math.max(...xs)+Math.min(...xs))/2,y=(Math.max(...ys)+Math.min(...ys))/2
 mark()
 c.fx={...maskDefaults(),...c.fx,shape:'Polygon',channels:{},pathKeys:[],handles:undefined,rotation:0,width,height,points:outline.map(([u,v])=>[2*(u-x)/width,2*(v-y)/height]),keys:[{n:fxFrame(c),x,y}]}
 draw()
}
// Match a textured patch by zero-mean normalized cross-correlation.
function patchMatch(a,b,w,h,x,y,origin=null){
 const radius=9,src=[]
 x=clamp(Math.round(x),radius,w-radius-1);y=clamp(Math.round(y),radius,h-radius-1)
 let sum=0
 for(let j=-radius;j<=radius;j+=2)for(let i=-radius;i<=radius;i+=2){
  const offset=j*w+i,v=a[(origin?origin[1]*w+origin[0]:y*w+x)+offset]
  src.push([offset,v]);sum+=v
 }
 const n=src.length
 let power=0
 for(const p of src){p[1]-=sum/n;power+=p[1]*p[1]}
 if(power<n*16)return null
 let best=null,score=.68,exact=null
 for(let v=Math.max(radius,y-14);v<=Math.min(h-radius-1,y+14);v++){
  for(let u=Math.max(radius,x-14);u<=Math.min(w-radius-1,x+14);u++){
   const center=v*w+u
   let dot=0,total=0,sq=0
   for(let k=0;k<n;k++){
    const val=b[center+src[k][0]]
    dot+=val*src[k][1];total+=val;sq+=val*val
   }
   const similarity=dot/Math.sqrt(power*(sq-total*total/n))
   if(similarity>.99999){
    if(exact&&Math.hypot(u-exact.u,v-exact.v)>3)return null
    exact={u,v}
   }
   const corr=similarity-Math.hypot(u-x,v-y)*.001
   if(corr>score){best={x:u,y:v};score=corr}
  }
 }
 return best
}
// Require round-trip consistency and a local majority before moving the mask.
// Fit a similarity transform around the mask centre. A majority of
// round-trip matches must agree before each step is accepted.
function fitMaskPose(points){
 function solve(set){
  const [x,y,u,v]=[0,1,2,3].map(i=>set.reduce((s,p)=>s+p[i],0)/set.length)
  let dot=0,cross=0,power=0
  for(const [a,b,c,d] of set){
   dot+=(a-x)*(c-u)+(b-y)*(d-v)
   cross+=(a-x)*(d-v)-(b-y)*(c-u)
   power+=(a-x)**2+(b-y)**2
  }
  if(power<36*set.length)return null
  const r=dot/power,s=cross/power
  return {r,s,dx:u-r*x+s*y,dy:v-s*x-r*y}
 }
 let best=[]
 for(let i=0;i<points.length;i++)for(let j=0;j<i;j++){
  const model=solve([points[i],points[j]])
  if(!model)continue
  const {r,s,dx,dy}=model
  const group=points.filter(([x,y,u,v])=>Math.hypot(r*x-s*y+dx-u,s*x+r*y+dy-v)<1.6)
  if(group.length>best.length)best=group
 }
 if(best.length<4||best.length*2<=points.length)return null
 const fit=solve(best)
 if(!fit)return null
 const scale=Math.hypot(fit.r,fit.s),angle=Math.atan2(fit.s,fit.r)*180/Math.PI
 if(!(scale>=.88&&scale<=1.12&&Math.abs(angle)<=12))return null
 return {dx:fit.dx,dy:fit.dy,scale,angle,support:best.length}
}
function withMaskPose(f,positions,poses){
 const channels={...f.channels}
 for(const k of ['width','height','rotation']){
  const existing=channels[k]||[],used=new Set(existing.map(p=>p.n))
  channels[k]=existing.concat(poses.filter(p=>!used.has(p.n)).map(p=>({n:p.n,v:p[k],ease:'Linear'}))).sort((a,b)=>a.n-b.n)
 }
 const result={...f,channels,keys:positions}
 validateMaskMotion(result)
 return result
}
function maskDisplacement(prev,next,w,h,x,y,rx,ry,pose=false){
 const votes=[]
 for(const [dx,dy] of [[0,0],[-1,0],[1,0],[0,-1],[0,1],[-.7,-.7],[.7,-.7],[-.7,.7],[.7,.7]]){
  const u=Math.round(x+dx*rx),v=Math.round(y+dy*ry)
  if(u<9||u>=w-9||v<9||v>=h-9)continue
  const p=patchMatch(prev,next,w,h,u,v)
  if(!p)continue
  const back=patchMatch(next,prev,w,h,p.x,p.y)
  if(back&&Math.hypot(back.x-u,back.y-v)<=1.5){
   if(pose){
    const [a,b]=refinePin(prev,next,w,h,u,v,p)
    votes.push([u-x,v-y,p.x+a-x,p.y+b-y])
   }else votes.push([p.x-u,p.y-v])
  }
 }
 if(pose)return fitMaskPose(votes)
 let best=[]
 for(const [a,b] of votes){
  const near=votes.filter(([u,v])=>Math.hypot(a-u,b-v)<=2)
  if(near.length>best.length)best=near
 }
 if(best.length<3||best.length*2<=votes.length)return null
 const median=i=>best.map(p=>p[i]).sort((a,b)=>a-b)[Math.floor(best.length/2)]
 return {dx:median(0),dy:median(1),support:best.length}
}
function smoothMaskTrack(keys,radius){
 if(!radius)return keys
 return keys.map((k,i)=>{
  const r=Math.min(i,keys.length-1-i,radius)
  if(!r)return k
  let x=0,y=0,total=0
  for(let j=-r;j<=r;j++){
   const weight=r+1-Math.abs(j)
   x+=keys[i+j].x*weight;y+=keys[i+j].y*weight;total+=weight
  }
  return {n:k.n,x:x/total,y:y/total}
 })
}
async function traceMask(c,dir,root){
 if(trackTask){trackTask.cancel=true;return}
 if(!c.fx||activeShot()!==c)return toast('Place a mask on the visible shot first.')
 stop()
 const task=trackTask={cancel:false},status=root.querySelector('#trackStatus'),v=document.createElement('video')
 const end=Math.ceil((c.end-c.start)*30-1e-6),n=Math.min(end-1,fxFrame(c)),start=positionAt(c.fx.keys,n),original=JSON.stringify(c)
 const stale=()=>task.cancel||!status.isConnected||selected()!==c||doc.locked[lane]||playing||recording||delivering||n!==Math.min(end-1,fxFrame(c))||JSON.stringify(c)!==original
 const {frame,wait,w,h}=trackingReader(c,v,stale)
 const btn=root.querySelector(dir===1?'#forwardMask':dir===-1?'#reverseMask':'#bothMask'),label=btn.textContent
 const method=root.querySelector('#trackMethod').value,pose=method==='pose',multi=method!=='point',radius=+root.querySelector('#trackSmooth').value,limit=+root.querySelector('#trackRange').value
 const controls=root.querySelectorAll('#trackOptions select,#trackOptions button')
 controls.forEach(el=>el.disabled=el!==btn)
 btn.textContent='Cancel';status.textContent='Reading source…'
 try{
  v.muted=true;v.playsInline=true;v.preload='auto';v.src=assets.get(c.file).src
  await wait(()=>v.readyState>=2)
  const first=await frame(n,true),existing=new Set(c.fx.keys.map(k=>k.n)),added=[]
  const base=maskFrame(c.fx,n),poses=[{n,width:base.width,height:base.height,rotation:base.rotation}]
  if(pose)for(const k of ['width','height','rotation']){
   for(const key of c.fx.channels?.[k]||[])existing.add(key.n)
  }
  let lost=false
  for(const direction of dir?[dir]:[-1,1]){
   let state=base,prev=first,x=start.x*w/100,y=start.y*h/100
   const keys=[{n,...start}]
   for(let i=n+direction;i>=0&&i<end&&keys.length<=limit;i+=direction){
    if(existing.has(i))break
    const next=await frame(i,pose)
    if(stale())return
    let delta
    if(multi){
     const f=pose?state:maskFrame(c.fx,i-direction)
     delta=maskDisplacement(prev,next,w,h,x,y,clamp(f.width*w/500,5,32),clamp(f.height*h/500,5,26),pose)
    }else{
     const pt=patchMatch(prev,next,w,h,x,y)
     if(pt)delta={dx:pt.x-clamp(Math.round(x),9,w-10),dy:pt.y-clamp(Math.round(y),9,h-10)}
    }
    if(!delta){lost=true;break}
    x+=delta.dx;y+=delta.dy
    if(x<0||y<0||x>w||y>h){lost=true;break}
    if(pose){
     state={n:i,width:state.width*delta.scale,height:state.height*delta.scale,rotation:state.rotation+delta.angle}
     if(Object.keys(state).some(k=>k!=='n'&&(state[k]<maskChannels[k][1]||state[k]>maskChannels[k][2]))){lost=true;break}
     poses.push(state)
    }
    keys.push({n:i,x:x*100/w,y:y*100/h})
    prev=next;status.textContent=(direction<0?'Backward':'Forward')+' · '+(keys.length-1)+' steps'+(multi?' · '+delta.support+' matches':'')
   }
   added.push(...smoothMaskTrack(keys,radius).slice(1))
  }
  if(stale())return
  if(!added.length)return toast('No track found. Try a textured area or check nearby keys.')
  const positions=c.fx.keys.filter(k=>k.n!==n).concat({n,...start},added).sort((a,b)=>a.n-b.n)
  const updated=pose?withMaskPose(c.fx,positions,poses):{...c.fx,keys:positions}
  validateProject({...doc,[lane]:doc[lane].map(clip=>clip===c?{...c,fx:updated}:clip)})
  mark();c.fx=updated
  seek(c.start+(dir?added.at(-1).n:n)/30);draw();toast('Tracked '+added.length+' steps'+(lost?' · Stopped at lost match':''))
 }catch(e){toast(e.message)}
 finally{trackTask=null;controls.forEach(el=>el.disabled=false);btn.textContent=label;status.textContent='';v.removeAttribute('src');v.load()}
}
function showCut(){
 const root=$('#cutPanel'),c=selected()
 cutTool='';cutPreview=false;outline=[]
 const active=mode==='effects'&&isVideo(lane)&&c&&!c.nest
 document.body.classList.toggle('keying',!!active)
 root.replaceChildren()
 if(!active)return
 const a=c.cutout||cutDefaults(),q=s=>root.querySelector(s)
 const blocked=()=>doc.locked[lane]||delivering||recording||selected()!==c||playing
 const sliders=[['threshold','Tolerance'],['soft','Softness'],['spill','Spill suppression']]
 root.innerHTML='<div class="group"><div class="row"><b>Mask path</b><i class="grow"></i><button id="startPath">Draw polygon</button><button id="undoPoint">Undo point</button><button id="closePath">Finish</button></div><p id="cutHint">Click Program to position the mask. Draw a polygon to replace its shape and keys.</p><div id="trackOptions"><b>Mask tracking</b><label style="display:flex;justify-content:space-between;margin:6px 0">Method<select id="trackMethod"><option value="region">Multi-point</option><option value="pose">Position, scale &amp; rotation</option><option value="point">Center point</option></select></label><label style="display:flex;justify-content:space-between;margin:6px 0">Per direction<select id="trackRange"><option value="1">1 step</option><option value="15">0.5 seconds</option><option value="60" selected>2 seconds</option><option value="150">5 seconds</option><option value="300">10 seconds</option></select></label><label style="display:flex;justify-content:space-between;margin:6px 0">Smoothing<select id="trackSmooth"><option value="0">Off</option><option value="2" selected>Light</option><option value="5">Strong</option></select></label><div class="row"><button class="mini" id="reverseMask">Backward</button><button class="mini" id="bothMask">Both ways</button><button class="mini" id="forwardMask">Forward</button></div><output aria-live="polite" id="trackStatus"></output><p>30 samples per second. Stops at existing position keys.</p></div></div><div class="group"><div class="row"><b>Background removal</b><i class="grow"></i><select aria-label="Background removal" id="cutMode">'+cutModes.map(m=>'<option>'+m+'</option>').join('')+'</select></div><div class="row"><button id="sampleCut">Pick color</button><input type="color" data-cut="key" aria-label="Key color"><i class="grow"></i><button id="viewCut">Show matte</button></div>'+sliders.map(([k,name])=>'<label>'+name+'<input type="range" min="0" max="100" data-cut="'+k+'"><output></output></label>').join('')+'<div class="row"><label><input type="checkbox" id="cutUnder"> Video below</label><i class="grow"></i>Fill<input type="color" data-cut="fill" aria-label="Background fill"></div></div>'
 personPanel(root,c)
 const modeMenu=q('#cutMode');modeMenu.value=a.mode
 const under=q('#cutUnder');under.checked=a.under
 const commit=(first=true)=>{
  if(first)mark()
  c.cutout=a;syncPlate(true);paint()
 }
 const pathState=()=>{
  q('#undoPoint').disabled=q('#closePath').disabled=cutTool!=='path'
 }
 const tool=t=>{
  cutTool=cutTool===t?'':t;outline=[];cutPreview=false
  q('#startPath').textContent=cutTool==='path'?'Cancel':'Draw polygon'
  q('#sampleCut').textContent=cutTool==='sample'?'Cancel':'Pick color'
  q('#cutHint').textContent=cutTool==='path'?'Click at least three points in Program, then Finish.':cutTool==='sample'?'Click the background color in Program.':'Click Program to position the mask.'
  pathState();q('#closePath').textContent='Finish';q('#viewCut').classList.remove('lit');paint()
 }
 q('#startPath').onclick=()=>{if(!blocked())tool('path')}
 q('#sampleCut').onclick=()=>{if(!blocked())tool('sample')}
 q('#undoPoint').onclick=()=>{if(cutTool==='path'){outline.pop();q('#closePath').textContent='Finish ('+outline.length+')';paint()}}
 q('#closePath').onclick=()=>{if(!blocked()&&cutTool==='path')closeOutline(c)}
 q('#viewCut').onclick=e=>{if(cutTool)tool('');cutPreview=!cutPreview;e.target.classList.toggle('lit',cutPreview);paint()}
 for(const dir of [-1,0,1])q(dir===1?'#forwardMask':dir===-1?'#reverseMask':'#bothMask').onclick=()=>{if(!blocked())return traceMask(c,dir,root)}
 modeMenu.onchange=()=>{
  if(blocked()){modeMenu.value=a.mode;return}
  if(modeMenu.value==='Person'){modeMenu.value=a.mode;return q('#personOn').onclick()}
  tool('');mark()
  if(!c.fx&&['Keep mask','Remove mask'].includes(modeMenu.value))c.fx=maskDefaults()
  c.cutout={...a,mode:modeMenu.value};draw()
 }
 under.onchange=()=>{if(blocked()){under.checked=a.under;return}mark();a.under=under.checked;commit(false)}
 for(const el of root.querySelectorAll('[data-cut]')){
  const k=el.dataset.cut
  el.value=a[k]
  if(el.type==='range')el.nextSibling.textContent=a[k]
  let first=true
  el.oninput=()=>{
   if(blocked()){el.value=a[k];return}
   if(first)mark();first=false
   a[k]=el.type==='range'?+el.value:el.value
   if(k==='key')modeMenu.value=a.mode='Color key'
   if(el.type==='range')el.nextSibling.textContent=a[k]
   commit(false)
  }
  el.onchange=()=>{first=true;if(k==='key')draw()};el.onblur=()=>first=true
 }
 if(doc.locked[lane])for(const el of root.querySelectorAll('button,input,select'))el.disabled=true
 pathState()
 q('#viewCut').disabled=!!doc.locked[lane]||a.mode==='Off'
 for(const el of root.querySelectorAll('[data-cut][type=range]'))el.disabled=!!doc.locked[lane]||a.mode!=='Color key'
 if(a.mode==='Person'){
  const soft=q('[data-cut=soft]');soft.disabled=!!doc.locked[lane]
  for(const k of ['threshold','spill'])q('[data-cut='+k+']').parentElement.hidden=true
  q('#sampleCut').hidden=q('[data-cut=key]').hidden=true
 }else if(a.mode!=='Color key')q('[data-cut=threshold]').parentElement.parentElement.classList.add('noChroma')
 stabilizePanel(root,c)
 speedPanel(root,c)
 stackPanel(root,c)
 if(doc.locked[lane])for(const el of root.querySelectorAll('.stabilize button,.stabilize input,.stabilize select'))el.disabled=true
}

function trackingReader(c,v,stale,factor=1){
 const surface=document.createElement('canvas'),g=surface.getContext('2d',{willReadFrequently:true})
 const w=surface.width=(doc.portrait?180:320)*factor,h=surface.height=(doc.portrait?320:180)*factor
 const wait=async fn=>{
  const end=performance.now()+6000
  while(!fn()){
   if(stale())throw Error('Cancelled')
   if(v.error||performance.now()>end)throw Error('Could not read frame')
   await new Promise(r=>setTimeout(r,6))
  }
 }
 async function frame(i,inside=false){
  const raw=sourceAt(c,i/30)+(inside ? .001 : 0)
  let settled=!inside
  if(inside)v.onseeked=()=>{settled=true}
  v.currentTime=retimed(c)?clamp(raw,0,Math.max(0,v.duration-1/30)):raw%v.duration
  await wait(()=>settled&&!v.seeking&&v.readyState>=2)
  g.fillStyle='#090a0c';g.fillRect(0,0,w,h)
  sourcePicture(c,v,w,h,g,c.start+i/30)
  const rgba=g.getImageData(0,0,w,h).data,out=new Uint8Array(w*h)
  for(let j=0;j<out.length;j++)out[j]=(rgba[j*4]+2*rgba[j*4+1]+rgba[j*4+2])/4
  return out
 }
 return {frame,wait,w,h}
}
