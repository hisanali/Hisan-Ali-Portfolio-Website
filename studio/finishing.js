'use strict'
const grades={
 'Mono':'grayscale(1)','Silver':'grayscale(1) contrast(1.32) brightness(1.08)','Noir':'grayscale(1) contrast(1.7) brightness(.78)',
 'Sepia':'sepia(1)','Amber':'sepia(.48) saturate(1.4)','Bleach bypass':'saturate(.32) contrast(1.55)',
 'Pastel':'contrast(.79) saturate(.8) brightness(1.23)','Vivid':'saturate(1.8) contrast(1.13)',
 'Low key':'brightness(.62) contrast(1.2)','High key':'brightness(1.38) contrast(.9)',
 'Faded film':'contrast(.68) sepia(.25) brightness(1.12)','Cyanotype':'grayscale(1) sepia(1) hue-rotate(155deg) saturate(2.4)',
 'Negative':'invert(1)','Infrared':'hue-rotate(155deg) saturate(1.8)','Soft focus':'blur(7px)','Defocus':'blur(22px)'
}
const motions=['Push in','Pull out','Pan left','Pan right','Drift up','Drift down','Handheld','Pulse']
const textures=['Vignette','Film grain','Scan lines','Pixelate','Mirror','Letterbox']
const transitions=[...cinemaCuts,'Spin in','Swing','Zoom through','Soft reveal','Cross dissolve','Dip to black','Dip to white','Flash','Iris','Zoom dissolve',...['Wipe','Push','Slide'].flatMap(k=>['left','right','up','down'].map(d=>k+' '+d))]
const layerTypes={look:Object.keys(grades),motionFX:motions,texture:textures,transition:transitions}
const scratch=document.createElement('canvas'),prior=document.createElement('canvas')
const noise=document.createElement('canvas')
noise.width=noise.height=256
const ng=noise.getContext('2d'),pixels=ng.createImageData(256,256)
let seed=3
for(let i=0;i<pixels.data.length;i+=4){
 seed=(seed*16807)%2147483647
 pixels.data.fill(seed%256,i,i+3);pixels.data[i+3]=255
}
ng.putImageData(pixels,0,0)
function copyPicture(dst,w,h){
 if(dst.width!==w||dst.height!==h){dst.width=w;dst.height=h}
 const g=dst.getContext('2d');g.clearRect(0,0,w,h);g.drawImage(canvas,0,0)
}
function sourcePicture(c,pic,w,h,ctx,time,maskSource=null){
 const source=maskSource||pic
 const sw=source.videoWidth||source.naturalWidth||source.width,sh=source.videoHeight||source.naturalHeight||source.height
 const t=clamp((time-c.start)/(c.end-c.start),0,1),m=c.motionFX
 let z=1,x=0,y=0
 if(m==='Push in')z+=.28*t
 if(m==='Pull out')z+=.28*(1-t)
 if(m?.startsWith('Pan')){z=1.25;x=(t-.5)*.24*w*(m==='Pan left'?-1:1)}
 if(m?.startsWith('Drift')){z=1.25;y=(t-.5)*.24*h*(m==='Drift up'?-1:1)}
 if(m==='Handheld'){z=1.05;x=.015*w*Math.sin(time*11);y=.009*h*Math.cos(time*17)}
 if(m==='Pulse')z+=.06*(1-Math.cos((time-c.start)*Math.PI*4))
 const r=Math.max(w/sw,h/sh)*c.scale/100*z
 if(c.focusPath){
  const center=focusAt(c,time),dx=Math.max(0,(sw*r-w)/2),dy=Math.max(0,(sh*r-h)/2)
  x+=clamp((.5-center.x)*sw*r,-dx,dx);y+=clamp((.5-center.y)*sh*r,-dy,dy)
 }
 ctx.save()
 ctx.filter=maskSource||bypassColour?'none':'brightness('+c.brightness+'%) contrast('+c.contrast+'%) saturate('+c.saturation+'%)'
 if(c.anim?.length)drawMotion(c,pic,w,h,r,x,y,sw,sh,ctx,time,!!maskSource)
 else stabilizedDraw(ctx,pic,c,time,(w-sw*r)/2+x,(h-sh*r)/2+y,sw*r,sh*r)
 ctx.restore()
}
function picture(c,pic,w,h){
 sourcePicture(c,pic,w,h,ctx,time)
 if(!bypassColour&&Object.hasOwn(grades,c.look)){
  copyPicture(scratch,w,h);ctx.save();ctx.globalAlpha=(c.mix??100)/100
  ctx.filter=grades[c.look];ctx.drawImage(scratch,0,0);ctx.restore()
 }
 applyGrade(c,w,h)
 renderMask(c,w,h);applyCut(c,w,h,pic)
 ctx.save()
 lensStack(ctx,c.lenses,w,h)
 switch(c.texture){
 case 'Vignette':{
  const g=ctx.createRadialGradient(w/2,h/2,0,w/2,h/2,Math.hypot(w,h)/2)
  g.addColorStop(.28,'transparent');g.addColorStop(1,'#000d');ctx.fillStyle=g;ctx.fillRect(0,0,w,h);break}
 case 'Film grain':ctx.globalAlpha=.19;ctx.fillStyle=ctx.createPattern(noise,'repeat');ctx.translate(-fxFrame(c)%211,0);ctx.fillRect(0,0,w+211,h);break
 case 'Scan lines':ctx.fillStyle='#0006';for(let i=0;i<h;i+=5)ctx.fillRect(0,i,w,2);break
 case 'Pixelate':scratch.width=Math.ceil(w/18);scratch.height=Math.ceil(h/18);scratch.getContext('2d').drawImage(canvas,0,0,scratch.width,scratch.height);ctx.imageSmoothingEnabled=false;ctx.drawImage(scratch,0,0,w,h);break
 case 'Mirror':copyPicture(scratch,w,h);ctx.translate(w,0);ctx.scale(-1,1);ctx.drawImage(scratch,0,0);break
 case 'Letterbox':ctx.fillStyle='black';ctx.fillRect(0,0,w,h*.12);ctx.fillRect(0,h*.88,w,h*.12);break
 }
 ctx.restore()
}
function previousShot(c,t){
 const prev=frameShots(t).find(x=>closeTime(x.end,c.start))
 return prev&&Math.abs(prev.end-c.start)<.00001?prev:null
}
const tail=document.createElement('video')
tail.muted=true;tail.playsInline=true
tail.onseeked=()=>paint()
tail.onloadedmetadata=()=>syncTail(true)
const lead=document.createElement('video')
lead.muted=true;lead.playsInline=true
lead.onloadedmetadata=()=>syncTail(true)
lead.onseeked=lead.onloadeddata=()=>paint()
function blendInfo(){
 const t=outputTrack(),current=activeShot(t)
 if(!current||doc.off[t])return
 const shots=frameShots(t)
 const next=shots.find(x=>Math.abs(x.start-current.end)<1e-5)
 for(const c of [current,next]){
  if(!c?.transition)continue
  const prev=shots.find(x=>Math.abs(x.end-c.start)<1e-5)
  if(!prev)continue
  const {start,end}=cutSpan(c,shots)
  if(time>=start&&time<end)return {prev,c,pre:c===next,p:(time-start)/(end-start)}
 }
}
function blendReady(){
 const info=blendInfo()
 if(!info)return true
 const v=info.pre?lead:tail
 return !v.seeking&&v.readyState>=2&&v.getAttribute('src')===assets.get((info.pre?info.c:info.prev).file).src
}
function syncTail(force){
 const info=blendInfo()
 const t=outputTrack(),current=activeShot(t)
 const next=current&&frameShots(t).find(x=>Math.abs(x.start-current.end)<1e-5)
 if(next?.transition&&splitCut(next)[0]&&current.end-time<2.5){
  const src=assets.get(next.file).src
  if(lead.getAttribute('src')!==src)lead.src=src
  else if(lead.readyState>=1){
   const target=clamp(sourceAt(next,time-next.start),0,Math.max(0,lead.duration-1/seqFPS()))
   if(force||Math.abs(lead.currentTime-target)>.04)lead.currentTime=target
   if(playing&&target>0&&target<lead.duration-1/seqFPS())lead.play().catch(()=>{})
   else lead.pause()
  }
 }else lead.pause()
 if(!info||info.pre){
  tail.pause()
  const t=outputTrack(),c=activeShot(t),next=c&&frameShots(t).find(x=>closeTime(x.start,c.end))
  if(c&&next?.transition&&c.end-time<1&&previousShot(next,t)){
   const src=assets.get(c.file).src
   if(tail.getAttribute('src')!==src)tail.src=src
   else if(tail.readyState>=1&&!tail.seeking){
    const target=Math.min(tail.duration-1/seqFPS(),sourceAt(c,c.end-c.start))
    if(Math.abs(tail.currentTime-target)>.02)tail.currentTime=Math.max(0,target)
   }
  }
  return
 }
 const {prev}=info,asset=assets.get(prev.file)
 if(tail.getAttribute('src')!==asset.src){tail.src=asset.src;return}
 if(!tail.readyState&&!Number.isFinite(tail.duration))return
 const out=sourceAt(prev,prev.end-prev.start)
 const target=Math.min(Math.max(0,tail.duration-1/seqFPS()),out+Math.max(0,time-prev.end))
 if(force||Math.abs(tail.currentTime-target)>.09)tail.currentTime=target
 if(playing&&target<tail.duration-1/seqFPS()){if(tail.paused)tail.play().catch(()=>{})}
 else tail.pause()
}
function composite(c,pic,w,h){
 const info=blendInfo()
 if(!info||(info.pre?lead:tail).readyState<2)return picture(c,pic,w,h)
 if((info.pre?lead:tail).getAttribute('src')!==assets.get((info.pre?info.c:info.prev).file).src)return picture(c,pic,w,h)
 c=info.c
 const {prev}=info,kind=c.transition,p=c.cutCurve?cutProgress(info.p,c.cutCurve):info.p,q=c.cutCurve?p:cutProgress(p)
 picture(prev,info.pre?pic:tail,w,h);copyPicture(prior,w,h)
 picture(c,info.pre?lead:pic,w,h);copyPicture(scratch,w,h)
 renderCut(ctx,c,prior,scratch,w,h,p,q)
}
function renderCut(ctx,c,prior,scratch,w,h,p,q){
 const kind=c.transition
 if(cinemaCuts.includes(kind))return drawCinema(ctx,c,prior,scratch,w,h,q)
 ctx.save()
 if(['Spin in','Swing','Zoom through','Soft reveal'].includes(kind)){
  ctx.drawImage(prior,0,0)
  ctx.translate(w/2,h/2);ctx.globalAlpha=q
  if(kind==='Soft reveal')ctx.filter='blur('+24*(1-q)+'px)'
  else{
   const scale=kind==='Zoom through'?2-q:kind==='Swing'?1+.5*(1-q):.2+.8*q
   ctx.scale(scale,scale)
   ctx.rotate((1-q)*(kind==='Spin in'?Math.PI*2:kind==='Swing'?-.45:0))
  }
  ctx.drawImage(scratch,-w/2,-h/2)
 }else if(kind.startsWith('Dip')||kind==='Flash'){
  ctx.drawImage(p<.5?prior:scratch,0,0)
  ctx.globalAlpha=1-Math.abs(2*p-1)**(kind==='Flash'?3:1)
  ctx.fillStyle=kind==='Dip to black'?'black':'white';ctx.fillRect(0,0,w,h)
 }else{
  const [style,dir]=kind.split(' ')
  const dx=dir==='left'?-w:dir==='right'?w:0,dy=dir==='up'?-h:dir==='down'?h:0
  ctx.drawImage(prior,style==='Push'?dx*q:0,style==='Push'?dy*q:0)
  if(style==='Slide'||style==='Push')ctx.drawImage(scratch,-dx*(1-q),-dy*(1-q))
  else{
   if(style==='Wipe'||style==='Iris'){
    ctx.beginPath()
    if(style==='Iris')ctx.arc(w/2,h/2,q*Math.hypot(w,h)/2,0,Math.PI*2)
    else ctx.rect(-dx*(1-q),-dy*(1-q),w,h)
    ctx.clip()
   }else ctx.globalAlpha=q
   const z=style==='Zoom'?1+.6*(1-q):1
   ctx.drawImage(scratch,w*(1-z)/2,h*(1-z)/2,w*z,h*z)
  }
 }
 ctx.restore()
}
function finishPanel(root,c){
 const prev=previousShot(c,lane)
 const select=(k,label)=>'<label><span>'+label+'</span><select data-look="'+k+'" aria-label="'+label+'"><option value="">None</option>'+layerTypes[k].map(v=>'<option '+(c[k]===v?'selected':'')+'>'+v+'</option>').join('')+'</select></label>'
 const range=(k,label,min,max,v)=>'<label><span>'+label+'</span><input type="range" aria-label="'+label+'" data-look="'+k+'" min="'+min+'" max="'+max+'" value="'+v+'"><output>'+v+'</output></label>'
 root.insertAdjacentHTML('afterbegin','<div class="group finish"><div class="row"><b>Clip effects</b><i class="grow"></i><button class="mini" id="cleanlook">Clear stack</button></div>'+select('look','Look')+range('mix','Mix %',0,100,c.mix??100)+select('motionFX','Motion')+select('texture','Texture')+'</div><div class="group finish"><b>Incoming transition</b>'+select('transition','Type')+range('frames','Frames',2,60,c.frames??15)+(prev?'<button class="mini" id="reviewcut">Play cut</button>':'<p>Select a shot touching the end of another shot.</p>')+'</div>')
 lensPanel(root,c)
 const refreshCinema=cinemaControls(root,c,prev)
 preciseCutFrames(root,c,prev)
 alignmentPanel(root,c,prev)
 cutAudioPanel(root,c,prev)
 cutLibrary(root,c,prev)
 root.querySelectorAll('[data-look]').forEach(el=>{
  const k=el.dataset.look,cut=k==='frames'||k==='transition'
  el.disabled=!!doc.locked[lane]||cut&&!prev
  let editing=false
  el.oninput=()=>{
   if(delivering||doc.locked[lane]||selected()!==c)return
   if(!editing){mark();editing=true}
   if(el.type==='range'){c[k]=+el.value;el.nextSibling.textContent=el.value}
   else if(el.value)c[k]=el.value
   else delete c[k]
   if(cut){refreshCinema();stop();seek(cutMiddle(c,lane))}
   timeline()
  }
  el.onchange=()=>editing=false
 })
 const clear=root.querySelector('#cleanlook')
 clear.disabled=!!doc.locked[lane]
 clear.onclick=()=>{if(delivering||doc.locked[lane])return;mark();for(const k of [...Object.keys(layerTypes),'lenses','mix','frames','alignment','cutTrack','cutSound','cutFade','cutDb','cutCurve','cutPower','cutAngle','cutBlur'])delete c[k];draw()}
 if(prev)root.querySelector('#reviewcut').onclick=()=>{stop();seek(Math.max(prev.start,cutSpan(c,frameShots(lane)).start-.65));play()}
}
function validateStack(c){
 validateLens(c);checkCinema(c)
 checkLayer(c);validateMotion(c);validateGrade(c.grade)
 for(const [k,options] of Object.entries(layerTypes))if(c[k]!==undefined&&!options.includes(c[k]))throw Error('Unknown preset')
 for(const [k,a,b] of [['mix',0,100],['frames',2,60]])if(c[k]!==undefined&&(!Number.isInteger(c[k])||c[k]<a||c[k]>b))throw Error('Invalid amount')
}
let trimKind='Ripple out',trimStep=1
function trimPanel(){
 return '<div class="group"><b>Trim in frames</b><div class="row"><select aria-label="Trim tool" id="trimtool">'+['Ripple in','Ripple out','Roll','Slip','Slide'].map(k=>'<option '+(k===trimKind?'selected':'')+'>'+k+'</option>').join('')+'</select><select aria-label="Frame step" id="trimstep">'+[1,5,10,30].map(n=>'<option '+(n===trimStep?'selected':'')+'>'+n+'</option>').join('')+'</select></div><div class="row"><button class="mini" data-do="trimback">− Earlier</button><button class="mini" data-do="trimnext">+ Later</button></div><p>Roll adjusts the outgoing cut. Slide adjusts both adjacent cuts.</p></div>'
}
function trimShot(delta){
 if(!isVideo(lane)||!selected()||doc.locked[lane])return toast('Select an unlocked video shot.')
 const tool=trimKind.split(' ')[0]
 const plan=precisionPlan({row:lane,i:idx,clip:selected(),edge:trimKind==='Ripple in'?'in':'out',tool,frames:delta*trimStep*(tool==='Slip'?-1:1)})
 if(plan.blocked)return toast(plan.blocked)
 stop();mark();doc=plan.next;choose(lane,idx)
}
