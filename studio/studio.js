'use strict'
const $=q=>document.querySelector(q), $$=q=>Array.from(document.querySelectorAll(q)), canvas=$('#screen'),ctx=canvas.getContext('2d'),dialog=$('#modal')
const esc=t=>String(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'","&#39;")
const icon=k=>`<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${icons[k]||''}</svg>`
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),pad=(x,n=2)=>String(x).padStart(n,'0')
const tc=frameCode
const modes=['Edit','Colour','Audio','Graphics','Captions','Multicam','Effects']
$('#workspaces').innerHTML='<button data-do="import">Import</button><button data-do="edit">Edit</button><select id="layout" aria-label="Editing workspace">'+modes.map(n=>'<option value="'+n.toLowerCase()+'">'+n+'</option>').join('')+'</select><button data-do="colour">Color</button><button data-do="export">Export</button>'
$$('[data-icon]').forEach(b=>{b.innerHTML=icon(b.dataset.icon)+b.innerHTML;if(b.title)b.setAttribute('aria-label',b.title)})
let timer
function toast(msg){clearTimeout(timer);$('#toast').textContent=msg;$('#toast').style.display='block';timer=setTimeout(()=>$('#toast').style.display='',3000)}
const assets=new Map(),samples=[],demoNames=['Horizon','Overdrive','Helix','Slipstream','Summit','Inlet','Dusk','Peak']

const isVideo=t=>pictureIDs.includes(t)
const outputTrack=programTrack
const videoTarget=()=>isVideo(lane)?lane:outputTrack()
const base=(text,start,end,caption=false)=>({text,start,end,size:caption?52:126,y:caption?85:54,tracking:caption?0:14,color:'#ffffff',font:'Helvetica Neue',align:'center',style:caption?'Subtitle':'Cinema',motion:caption?'None':'Rise'})
const shot=(file,start,end,offset=0)=>({file,start,end,offset,brightness:100,saturation:100,contrast:100,scale:100})
const demoProject=()=>{
 const marks=[0,4,6,8,9,10,12,16,18,19,20,22,24,28,32]
 const angles=[0,1,2,3,1,0,2,3,2,1,0,2,3,0]
 const video=angles.map((n,i)=>{
  const c=shot(demoNames[n],marks[i]/2,marks[i+1]/2,(i%4)*.4)
  if([1,3,6,7,10,12,13].includes(i)){
   c.transition=({1:'Crash zoom',3:'Whip pan',6:'Light sweep',7:'Barrel roll',10:'Whip pan',12:'Crash zoom',13:'Light sweep'})[i]
   Object.assign(c,{frames:8,alignment:'Center',cutTrack:'b',cutSound:i%2?'Air sweep':'Low hit',cutDb:-16})
  }
  return c
 })
 const title=[['PULSE',0,2,176],['AFTER DARK',5,6,80],['FULL SPEED',10,11,84],['PULSE',14,16,176]].map(([text,a,b,size])=>({...base(text,a,b),size,tracking:12,y:49,font:'Arial',motion:a===0?'None':'Rise'}))
 return {upper:[],title,sub:[],video,a:[{file:'Pulse',offset:0,start:0,end:16,level:78,beats:{bpm:120,anchor:0}}],b:[],off:{},locked:{},portrait:false}
}
let doc={upper:[],video:[],a:[],b:[],title:[],sub:[],off:{},locked:{},portrait:false}
let time=0,mode='edit',lane='video',idx=0,playing=false,muted=false,guides=false,zoom=innerWidth<520?2:1,startClock=0,recording=null,undo=[],redo=[],dirty=false,selectedAsset='',list=false
const contentLength=()=>Math.max(0,...tracksOf().flatMap(t=>doc[t].map(c=>c.end)))
const duration=()=>Math.max(1,contentLength()), selected=()=>doc[lane][idx], at=t=>doc[t].find(c=>c.start<=time&&time<c.end), snap=()=>JSON.stringify({doc,lane,idx,time})
function mark(){undo.push(snap());if(undo.length>80)undo.shift();redo=[];dirty=true;buttons()}
function restore(from,to){if(!from.length)return;stop();to.push(snap());({doc,lane,idx,time}=JSON.parse(from.pop()));if(mode==='multicam'&&lane==='video'){refreshAngles();draw()}else choose(lane,idx,false);seek(time);dirty=true}
function buttons(){
 $('#layout').value=mode
 $('#snapMode').classList.toggle('active',snapping)
 $('#razor').classList.toggle('active',razorActive)
 $('#selectMode').classList.toggle('active',!razorActive&&!trimTool)
 document.body.classList.toggle('razor',razorActive)
 document.body.dataset.workspace=mode
 for(let k of ['undo','redo'])$(`[data-do="${k}"]`).disabled=!(k==='undo'?undo:redo).length
 $$('[data-do]').forEach(b=>b.classList.toggle('active',b.dataset.do===mode||({guides,grid:!list,list,pointer:true,mute:muted})[b.dataset.do]===true))
 $('#syncRipple').classList.toggle('active',syncRipple)
 $('#shape').innerHTML=icon(doc.portrait?'smartphone':'monitor')+aspectLabel()
 $('[data-do=play]').innerHTML=icon(playing?'pause':'play')
 $('[data-do=mute]').innerHTML=icon(muted?'volume-x':'volume-2')
}
function addVideo(n,url,img,loaded){
 const v=loaded||document.createElement('video');v.muted=true;v.playsInline=true;v.preload='auto'
 const a={v,src:url,img,length:7};assets.set(n,a)
 if(img){a.poster=new Image();a.poster.onload=()=>paint();a.poster.src=img}
 if(url.startsWith('media/')){
  // Serve the small bundled examples from seekable blobs even on static hosts without byte ranges.
  fetch(url).then(r=>{if(!r.ok)throw Error();return r.blob()})
   .then(blob=>{v.src=a.src=URL.createObjectURL(blob)})
   .catch(()=>{v.src=url})
 }else if(!loaded)v.src=url
 v.onloadedmetadata=()=>{a.length=v.duration;queueBin();if(activeShot()?.file===n)sync(true)}
 v.onseeked=v.onloadeddata=()=>paint()
 v.onerror=()=>toast('This browser could not decode '+n)
}
let ac,bus
function sound(){
 if(!ac){ac=new AudioContext();bus=ac.createMediaStreamDestination();liveConsole=makeConsole(ac,[ac.destination,bus],true)
  for(const a of assets.values())if(a.audio)patchSound(a)
 }
 ac.resume()
}
function rollCamera(frames){
 if(recording||delivering||playing)return toast('Pause to roll a camera cut.')
 if(doc.locked.video||doc.off.video||outputTrack()!=='video')return toast('Enable and unlock V1 and hide higher tracks.')
 const current=at('video')
 if(!current)return toast('Position the playhead inside a camera shot.')
 const shots=[...doc.video].sort((a,b)=>a.start-b.start)
 const i=shots.indexOf(current)
 const pairs=[[shots[i-1],current],[current,shots[i+1]]]
 const pair=pairs.filter(([a,b])=>a&&b&&Math.abs(a.end-b.start)<1e-6)
  .sort((a,b)=>Math.abs(a[1].start-time)-Math.abs(b[1].start-time))[0]
 if(!pair)return toast('No adjacent cut on V1.')
 const [left,right]=pair
 if(pair.some(c=>c.link||c.nest||retimed(c)||!samples.includes(c.file)||!assets.has(c.file)))return toast('Roll two online, unlinked camera shots at normal speed.')
 const fps=seqFPS(),cut=right.start+frames/fps
 const offset=(right.offset||0)+cut-right.start
 if(Math.min(cut-left.start,right.end-cut)<1/fps-1e-6)return toast('Keep at least one frame on each side.')
 if(offset< -1e-6||(left.offset||0)+cut-left.start>assets.get(left.file).length+1e-6)return toast('Not enough camera footage.')
 mark()
 left.end=right.start=cut
 right.offset=Math.max(0,offset)
 lane='video';idx=doc.video.indexOf(right)
 seek(cut);timeline();buttons();sync(true);paint()
}
function take(n,replace=false){
 if(recording||delivering||mode!=='multicam')return
 if(doc.locked.video||doc.off.video)return toast('Unlock and enable V1 first.')
 if(outputTrack()!=='video')return toast('Hide higher tracks to cut cameras on V1.')
 const old=at('video'),name=samples[n]
 if(!old||!name)return toast('Choose a position inside a shot.')
 if(old.nest)return toast('Expand the nest first.')
 if(old.link)return toast('Unlink before switching cameras.')
 if(old.file===name)return
 if(replace){
  if(retimed(old))return toast('Reset shot speed before replacing the angle.')
  const offset=old.start+cameraOffset(name)
  if(!assets.has(name)||offset< -1e-6||offset+old.end-old.start>assets.get(name).length+1e-6)return toast('Camera does not cover this shot.')
  mark()
  old.file=name;old.offset=Math.max(0,offset)
  lane='video';idx=doc.video.indexOf(old)
  timeline();buttons();sync(true);paint()
  return
 }
 const f=Math.max(old.start,Math.floor(time*seqFPS()+1e-6)/seqFPS())
 const i=doc.video.indexOf(old)
 const begin=f-old.start<1/seqFPS()-1e-6?old.start:f
 const offset=begin+cameraOffset(name),length=assets.get(name).length
 if(doc.cameras&&(offset< -1e-6||old.end+cameraOffset(name)>length+1e-5))return toast('Camera does not cover the remaining shot. Trim the shot or adjust sync.')
 const next=shot(name,f,old.end,doc.cameras?Math.max(0,offset):f%length)
 mark()
 if(f-old.start<1/seqFPS()-1e-6){next.start=old.start;if(!doc.cameras)next.offset=old.start%assets.get(name).length;doc.video.splice(i,1,next)}
 else doc.video.splice(i,1,{...old,end:f},next)
 idx=doc.video.indexOf(next);lane='video'
 timeline();buttons();sync();paint()
}
let syncedPlayers=new Set()
function sync(force=false){
 const plan=audioPlan()
 mixSound(force,plan)
 syncTail(force);syncPlate(force);syncScreens(force)
 const videoLane=outputTrack(),clip=activeShot(videoLane),needed=new Map(),nextPlayers=new Set()
 if(clip)needed.set(clip.file,videoLane)
 if(mode==='multicam'&&!recording)for(const n of samples)needed.set(n,videoLane)
 for(const t of soundRows())for(const c of plan.rows[t]){
  if(time>=c.start&&time<c.end)needed.set(c,t)
 }
 for(const [n,t] of needed){
 const a=isVideo(t)?assets.get(n):audioPlayer(n)
 if(!a)continue
 const el=a.v?programVideo(a):a.audio
 nextPlayers.add(el)
 const onGrid=a.v&&mode==='multicam'&&!recording&&samples.includes(n)
 const c=isVideo(t)?(onGrid&&clip?.file!==n?{file:n,start:0,offset:cameraOffset(n)}:clip):n
 if((a.v&&c?.file!==n)||doc.off[t]||(!a.v&&muted)){el.pause();continue}
 const len=el.duration||a.length||20,elapsed=time-c.start
 const raw=sourceAt(c,elapsed),ramped=retimed(c)
 if(onGrid){const unavailable=doc.cameras&&clip?.file!==n&&(raw<0||raw>=len);el.style.visibility=unavailable?'hidden':'';if(unavailable){el.pause();continue}}
 const localTime=ramped?clamp(raw,0,Math.max(0,len-1/seqFPS())):raw%len
 const target=a.v&&force?Math.min(localTime+.0001,Math.max(0,len-.0001)):localTime
 if(a.v){
  const rate=ramped?velocityAt(c,elapsed*30)/100:1
  if(Math.abs(el.playbackRate-rate)>.001)el.playbackRate=rate
  if(ramped&&raw>=len-1/seqFPS()){el.pause();if(el.readyState>=1&&Math.abs(el.currentTime-target)>.01)el.currentTime=target;continue}
 }
 if(el.readyState>=1&&(force||Math.abs(el.currentTime-target)>.13)){try{el.currentTime=target}catch{}}

 if(playing&&el.paused)el.play().catch(()=>{})
 if(!playing)el.pause()
 }
 for(const el of syncedPlayers)if(!nextPlayers.has(el))el.pause()
 syncedPlayers=nextPlayers
}
function textOverlay(c,w,h,ctx=canvas.getContext("2d"),atTime=time){
 const unit=Math.min(w,h)/1080, size=c.size*unit
 ctx.save()
 const dt=Math.min(atTime-c.start,c.end-atTime),amount=c.motion==='None'?1:clamp(dt*3,0,1)
 ctx.globalAlpha=amount;ctx.direction=/^[\s]*[\u0600-\u06ff]/.test(c.text)?'rtl':'ltr'
 const lines=c.text.split('\n')
 ctx.textBaseline='middle';ctx.textAlign=c.align
 let scale=1
 const setfont=()=>{ctx.font=`${c.style==='Cinema'?650:500} ${size*scale}px "${c.font}",Arial,sans-serif`;ctx.letterSpacing=`${/[\u0600-\u06ff\u0d00-\u0d7f]/.test(c.text)?0:c.tracking*unit*scale}px`}
 setfont()
 const max=Math.max(1,...lines.map(l=>ctx.measureText(l).width))
 scale=Math.min(1,.8*w/max,.82*h/(size*lines.length*1.32));setfont()
 const x=c.align==='left'?w*.1:c.align==='right'?w*.9:w/2
 let line=size*scale*1.32, y=clamp(c.y*h/100,line*lines.length/2,h-line*lines.length/2)+(c.motion==='Rise'?(1-amount)*size*.32:0)
 if(c.corners&&(c.overlay||c.screenVideo)){
  if(!(mode==='graphics'&&graphicPage===2&&!delivering&&!recording&&!playing&&pinDraft?.c===c&&pinDraft.quad&&(pinDraft.trace||pinDraft.time===time&&pinDraft.points.length)))renderCorners(ctx,c.screenVideo?screenPlayers.get(c):overlayImage(c.overlay),quadAt(c,atTime),w,h,c.pinFeather,c,atTime)
  ctx.restore();return
 }
 if(c.follow)transformFollow(ctx,c,atTime,w,h)
 if(c.overlay){
  const img=overlayImage(c.overlay),size=Math.min(c.overlay.width*w/100,img.naturalWidth?img.naturalWidth*h/img.naturalHeight:0)
  if(size&&img.complete){
   const height=size*img.naturalHeight/img.naturalWidth
   const left=x-(c.align==='left'?0:c.align==='right'?size:size/2)
   if(c.graphic)titleTransform(ctx,{...c,graphic:{...c.graphic,design:'Plain'}},w,h,x,y,size,height,atTime,unit)
   ctx.drawImage(img,left,y-height/2,size,height)
  }
  ctx.restore();return
 }
 if(c.graphic)titleTransform(ctx,c,w,h,x,y,Math.max(...lines.map(l=>ctx.measureText(l).width)),line*lines.length,atTime,unit)
 if(!c.graphic&&c.style==='Cinema'&&c.text==='STRATA'){
 ctx.fillStyle='#ffffff';ctx.font=`500 ${size*scale*.2}px Arial`;ctx.letterSpacing=`${5*unit*scale}px`
 ctx.fillText('S O U N D S C A P E S',x,y-size*scale*.83,w*.78);setfont()
 }
 const clock=c.kinetic&&c.kinetic.mode!=="Off"?wordClock(c.text,(atTime-c.start)/(c.end-c.start),c.kinetic.weighted,c.kinetic.speech?c.wordStarts:null):null
 let wordIndex=0
 lines.forEach((l,i)=>{
 const cy=y+(i-(lines.length-1)/2)*line, len=ctx.measureText(l).width
 if(c.style==='Subtitle'){
  const left=x-(c.align==='left'?0:c.align==='right'?len:len/2)
  const reveal=clock&&['Word rise','Progressive'].includes(c.kinetic.mode)
  const last=reveal?[...l.matchAll(/\S+/gu)][clock[0]-wordIndex]:null
  const visible=!reveal?len:clock[0]<wordIndex?0:last?ctx.measureText(l.slice(0,last.index+last[0].length)).width:len
  ctx.fillStyle='rgba(8,11,18,.77)'
  if(visible)ctx.fillRect(left+(ctx.direction==='rtl'?len-visible:0)-10,cy-line/2,visible+20,line)
 }
 ctx.fillStyle=c.color;ctx.shadowColor='#0008';ctx.shadowBlur=6*unit;if(clock){kineticLine(ctx,c,l,x,cy,line,clock,wordIndex);wordIndex+=(l.match(/\S+/gu)||[]).length}else if(c.graphic?.design==="Outline"){ctx.strokeStyle=c.color;ctx.lineWidth=Math.max(1,size*scale*.024);ctx.strokeText(l,x,cy)}else ctx.fillText(l,x,cy);ctx.shadowBlur=0
 })
 ctx.restore()
}
const maskDefaults=()=>({shape:'Ellipse',area:'Blur outside',blur:15,feather:36,width:55,height:58,keys:[]})

const fxBuffer=document.createElement('canvas'),matte=document.createElement('canvas')
const fxFrame=c=>Math.max(0,Math.round((time-c.start)*30))
function positionAt(keys,n){
 const a=keys.filter(k=>k.n<=n).at(-1)||keys[0], b=keys.find(k=>k.n>=n)||a
 if(!a)return {x:50,y:50}
 const t=a===b?0:(n-a.n)/(b.n-a.n)
 return {x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t}
}
function fxPath(g,f,w,h,pos){
 const x=pos.x*w/100,y=pos.y*h/100,rx=f.width*w/200,ry=f.height*h/200
 g.save()
 if(f.rotation){g.translate(x,y);g.rotate(f.rotation*Math.PI/180);g.translate(-x,-y)}
 g.beginPath()
 if(f.shape==='Polygon')curvePath(g,f,x,y,rx,ry)
 else if(f.shape==='Ellipse')g.ellipse(x,y,rx,ry,0,0,Math.PI*2)
 else g.rect(x-rx,y-ry,rx*2,ry*2)
 g.restore()
}
function renderMask(c,w,h){
 const f=c.fx&&maskFrame(c.fx,fxFrame(c))
 if(!f||f.area==='Bypass'||c.cutout&&c.cutout.mode!=='Off'||mode==='effects'&&cutTool&&!delivering&&!recording)return
 const pos=positionAt(f.keys,fxFrame(c))
 const b=fxBuffer.getContext('2d'),m=matte.getContext('2d')
 const unit=Math.max(w,h)/1280
 const reduce='filter' in b?2:Math.max(1,f.blur)
 const bw=Math.ceil(w/reduce),bh=Math.ceil(h/reduce)
 const feather='filter' in m?2:Math.max(1,f.feather)
 const mw=Math.ceil(w/feather),mh=Math.ceil(h/feather)
 if(fxBuffer.width!==bw||fxBuffer.height!==bh){fxBuffer.width=bw;fxBuffer.height=bh}
 if(matte.width!==mw||matte.height!==mh){matte.width=mw;matte.height=mh}
 if(c.otherMasks?.length)stackAlpha(m,c,mw,mh)
 else drawMaskAlpha(m,f,mw,mh,pos)
 b.clearRect(0,0,bw,bh);b.save()
 b.filter='blur('+f.blur*unit/reduce+'px)'
 b.drawImage(canvas,0,0,bw,bh);b.filter='none'
 b.globalCompositeOperation=f.area==='Blur inside'?'destination-in':'destination-out'
 b.drawImage(matte,0,0,bw,bh);b.restore()
 ctx.save();if(!c.otherMasks?.length)ctx.globalAlpha*=f.opacity/100;ctx.drawImage(fxBuffer,0,0,w,h);ctx.restore()

}
function followMask(){
 if(!playing&&mode==="effects"&&isVideo(lane)&&selected()?.transition&&time<selected().start&&time>=cutSpan(selected(),frameShots(lane)).start)return
 if(mode!=='effects'||!isVideo(lane)||recording)return
 const i=doc[lane].indexOf(at(lane))
 if(i!==idx){idx=i;timeline();inspect()}
}
function maskInspector(root,c){
 const f=c.fx||maskDefaults(),locked=doc.locked[lane]
 const sel=(k,label,items)=>'<select aria-label="'+label+'" data-fx="'+k+'">'+items.map(s=>'<option '+(f[k]===s?'selected':'')+'>'+s+'</option>').join('')+'</select>'
 const slider=(k,name,min,max)=>'<label><span>'+name+'</span><input aria-label="'+name+'" type="range" min="'+min+'" max="'+max+'" data-fx="'+k+'" value="'+f[k]+'"><output>'+f[k]+'</output></label>'
 root.innerHTML='<div class="group"><div class="row">'+icon('film')+'<b class="cuttext">'+esc(c.file)+'</b><i class="grow"></i><span class="muted">'+(locked?'Locked':c.fx?trackName(lane):'No mask')+'</span></div></div>'+
 '<div class="group"><div class="row">'+sel('shape','Mask shape',f.points?['Ellipse','Rectangle','Polygon']:['Ellipse','Rectangle'])+sel('area','Mask effect',['Blur outside','Blur inside','Bypass'])+'</div>'+
 '<div class="maskMotion"></div>'+slider('blur','Blur',1,48)+'</div>'+
 '<div class="group"><b>Position</b>　<span class="muted">'+f.keys.length+(f.keys.length===1?' key':' keys')+'</span><div class="row"><button class="mini" id="setmask">'+(c.fx?'Set key':'Add mask')+'</button><button class="mini" id="backkey">Previous</button><button class="mini" id="nextkey">Next</button><button class="mini" id="clearfx">Clear keys</button></div><p>Click in Program to place a key at the playhead.</p></div>'
 maskMotionPanel(root,c,f)
 root.querySelectorAll('[data-fx]').forEach(el=>{
  let changed=false
  el.disabled=!!locked
  el.oninput=()=>{
    if(!changed){mark();changed=true}
    if(!c.fx)$('#setmask').textContent='Set key'
    c.fx=f;f[el.dataset.fx]=el.type==='range'?+el.value:el.value
    if(['area','blur'].includes(el.dataset.fx))for(const m of c.otherMasks||[])m[el.dataset.fx]=f[el.dataset.fx]
    if(el.type==='range')el.nextSibling.textContent=el.value
    root.querySelector('.muted').textContent=trackName(lane);paint()
  }
  el.onchange=()=>{changed=false;if(el.dataset.fx==='shape')draw()}
 })
 $('#setmask').disabled=!!locked
 $('#setmask').onclick=()=>placeMask(c,positionAt(f.keys,fxFrame(c)))
 $('#clearfx').disabled=!!locked||!f.keys.length
 $('#clearfx').onclick=()=>{mark();f.keys=[];draw();paint()}
 for(const [id,dir] of [['#backkey',-1],['#nextkey',1]]){
  $(id).disabled=!f.keys.length
  $(id).onclick=()=>{
   const list=f.keys.filter(k=>(k.n-fxFrame(c))*dir>0)
   const dest=dir===1?list[0]:list.at(-1)
   if(!dest)return toast(dir===1?'No later key.':'No earlier key.')
   stop();seek(c.start+dest.n/30)
  }
 }
}
function placeMask(c,pos){
 if(doc.locked[lane]||!c||recording)return
 stop();mark()
 const f=c.fx??=maskDefaults(),n=fxFrame(c)
 f.keys=f.keys.filter(k=>k.n!==n).concat({n,...pos}).sort((a,b)=>a.n-b.n)
 draw();paint()
}
function validateMasks(videos){
 for(const c of videos){validateCut(c);checkMaskList(c)}
 for(const c of videos)for(const f of maskList(c)){
  validateCut({...c,fx:f})
  validateMaskMotion(f)
  if(!['Ellipse','Rectangle','Polygon'].includes(f.shape)||!['Blur outside','Blur inside','Bypass'].includes(f.area)||
    !Array.isArray(f.keys)||!f.keys.every((k,i)=>Number.isInteger(k.n)&&k.n>=0&&(!i||k.n>f.keys[i-1].n)&&[k.x,k.y].every(t=>Number.isFinite(t)&&t>=0&&t<=100)))throw Error()
  for(const [k,min,max] of [['width',4,150],['height',4,150],['blur',1,48],['feather',0,90]])if(!Number.isFinite(f[k])||f[k]<min||f[k]>max)throw Error()
 }
}

function paint(){
 followMask();refreshMaskMotion()
 refreshMotion();refreshRamp();updateEdgePanel()
 const [w,h]=renderSize(outputSize||+$('#previewSize').value,doc.portrait)
 if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
 if(renderAlpha)ctx.clearRect(0,0,w,h)
 else {ctx.fillStyle='#090a0c';ctx.fillRect(0,0,w,h)}
 const c=activeShot(),a=assets.get(c?.file)
 if(mode==='multicam'){
  const active=samples.indexOf(c?.file)
  $('#onair').textContent=outputTrack()!=='video'?trackName(outputTrack())+' on air':doc.off.video?'V1 disabled':active<0?'Program':'CAM '+(active+1)
  $$('#angles button').forEach((b,i)=>b.classList.toggle('taking',i===active&&!doc.off.video))
 }
 proxyStatus(a)
 if(a&&!doc.off[outputTrack()]){
 const video=programVideo(a)
 const pic=flowPicture(c)||(video.readyState>=2?video:a.poster)
 if(pic&&(pic.videoWidth||pic.naturalWidth||pic.width)){
 paintStack(c,pic,w,h)
 }}
 applyLayers(w,h)
 scopes()
 if(!(mode==='effects'&&(cutPreview||cutTool)&&!delivering&&!recording))for(const t of ['title','sub'])if(!doc.off[t])for(const c of doc[t])if(c.start<=time&&time<c.end)textOverlay(c,w,h)
 if(guides&&!recording){ctx.strokeStyle='#fff9';ctx.lineWidth=2;ctx.setLineDash([12,9]);ctx.strokeRect(w*.1,h*.1,w*.8,h*.8);ctx.setLineDash([])}
 cutGuides(w,h);pinGuides(w,h);updateGraphicTime();window.updateProgram?.()
 $('#programScrub').value=time/duration();$('#now').textContent=tc(time);$('#timecode').textContent=tc(time)
 const sc=$('#scroll'),pos=time/duration()*zoom*sc.clientWidth
 $('#needle').style.left=pos+'px'
 if(playing&&(pos>sc.scrollLeft+sc.clientWidth||pos<sc.scrollLeft))sc.scrollLeft=Math.max(0,pos-20)
 $$('#meter div').forEach((el,i)=>{const v=playing&&!muted?Math.max(0,...soundRows().filter(t=>soundIDs.indexOf(t)%2===i&&!doc.off[t]).map(t=>meterValue(at(t)))):0;el.style.setProperty('--level',100-v+'%')})
}
let scrubRequest=0,pendingSeek=0
function cancelScrub(){
 if(scrubRequest)cancelAnimationFrame(scrubRequest)
 scrubRequest=0
}
function flushScrub(){
 if(!scrubRequest)return
 cancelScrub()
 if(!playing&&!recording&&!delivering&&time!==pendingSeek)seek(pendingSeek)
}
function scheduleScrub(t){
 pendingSeek=Math.round(t*seqFPS())/seqFPS()
 if(!scrubRequest)scrubRequest=requestAnimationFrame(flushScrub)
}
function seek(t){cancelScrub();time=clamp(t,0,duration()-1/seqFPS());startClock=performance.now()-time*1000;sync(true);paint()}
let raf,lastPlaybackFrame=-1
function loop(){
 if(!playing)return
 time=(performance.now()-startClock)/1000
 if(reviewRange&&time>=reviewRange.end){const center=reviewRange.center;stop();seek(center);return}
 if(time>=duration()){if(recording){stop();return}stop();seek(duration());return}
 const frameIndex=Math.floor(time*seqFPS())
 if(recording||frameIndex!==lastPlaybackFrame){lastPlaybackFrame=frameIndex;sync();paint()}
 if(recording)$('progress').value=time/duration();raf=requestAnimationFrame(loop)
}
function play(){flushScrub();if(playing)return stop();sound();if(time>=duration()-1/seqFPS())time=0;playing=true;lastPlaybackFrame=-1;startClock=performance.now()-time*1000;sync(true);buttons();loop()}
function stop(){cancelScrub();reviewRange=null;playing=false;cancelAnimationFrame(raf);sync();buttons();paint();if(recording?.state==='recording')recording.stop()}
function waveform(name,n=120,thumb=false){
 let data=waves[name],y=[]
 n=Math.min(n,data.length)
 for(let i=0;i<n;i++)y.push(Math.max(...data.slice(Math.floor(i*data.length/n),Math.ceil((i+1)*data.length/n))))
 return `<div class="wave"><svg viewBox="0 0 ${n} 200" preserveAspectRatio="none"><path d="M0 100 ${y.map((v,i)=>'L'+i+' '+(100-v)).join(' ')} ${y.reverse().map((v,i)=>'L'+(n-i-1)+' '+(100+v)).join(' ')} Z"/></svg></div>`
}
let pendingBin=0
function queueBin(){
 if(!pendingBin)pendingBin=requestAnimationFrame(()=>{pendingBin=0;bin()})
}
function bin(){
 const items=[...assets].filter(([n])=>n.toLowerCase().includes($('#find').value.toLowerCase()))
 $('#assets').classList.toggle('list',list)
 $('#assets').innerHTML=items.map(([n,a])=>`<button draggable="true" class="asset ${a.v?'':'sound'} ${n===selectedAsset?'chosen':''}" data-file="${esc(n)}" title="${esc(n)} • Double click to add"><div class="thumbnail" style="${a.img?'background-image:url('+a.img+')':''}">${previewCache.has(a)?'<i class="pxBadge">Proxy</i>':''}${a.v?'':waveform(n,90)}<small>${tc(a.length||20).slice(3,8)}</small></div><div class="row">${icon(a.v?'film':'audio-lines')}<span>${esc(n)}${a.local||a.builtin?'':a.v?'.mp4':'.m4a'}</span></div></button>`).join('')
 if(!assets.size)$('#assets').innerHTML='<button class="importFirst" data-do="import">'+icon('folder-open')+'Import media</button>'
 $('#count').textContent=items.length+' items'
}
function timeline(){
 $('#zoom').max=String(Math.min(128,Math.max(5,Math.ceil(duration()/12))))
 zoom=Math.min(zoom,+$('#zoom').max)
 $('#sequenceRate').textContent=(doc.rateLabel||30)+' fps'
 const len=duration(),small=innerWidth<920,n=Math.max(2,Math.floor((small?4:10)*zoom))
 $('#duration').textContent=tc(len)
 trackHeaders()
 $('#lanes').style.width=100*zoom+'%'
 $('#lanes').innerHTML=`<div id="ruler" style="--step:${10/n}%">${Array.from({length:n},(_,i)=>`<span style="left:${i*100/n}%">${tc(len*i/n).slice(len>=3600?0:3,8)}</span>`).join('')}</div>`+tracksOf().map(t=>`<div class="lane ${doc.off[t]?'off':''}" data-lane="${t}">${doc[t].map((c,i)=>`<div role="button" tabindex="0" data-index="${i}" class="clip ${c.nest?'nested ':''}${t.length===1?'audio':isVideo(t)?'video':t} ${lane===t&&i===idx?'selected':''}" style="left:${100*c.start/len}%;width:${100*(c.end-c.start)/len}%"><span>${(isVideo(t)&&c.transition&&previousShot(c,t)?'◩ ':'')+(isVideo(t)&&(c.look||c.motionFX||c.texture)?'ƒx ':'')+(c.link?'↔\uFE0E ':'')+esc(c.nest?'▤ '+c.name:c.text||c.file||'Title')}</span>${isVideo(t)?`<div class="strip" style="background-image:url(${assets.get(c.file)?.img||''})"></div>`:t.length===1?waveform(c.file,850):''}</div>`).join('')}</div>`).join('')
 mountCutHandles()
 mountGainLines()
 showBeats(len)
 window.drawSequenceMarkers?.(len)
 for(const [i,l] of (doc.adjustments||[]).entries()){
  const line=document.createElement('i');line.className='adj-line';line.dataset.layer=i;line.title='Adjustment '+(i+1)
  line.style.cssText='left:'+100*l.start/len+'%;width:'+100*(Math.min(len,l.end)-l.start)/len+'%;bottom:'+(2+i%3*5)+'px;opacity:'+(l.disabled?.3:1)
  if(l.start<len)$('#ruler').append(line)
 }

 paint()
}
function choose(t,i,jump=true){lane=t;idx=i;const c=selected();if(c&&jump){stop();seek(c.start+Math.min(.55,(c.end-c.start)/2))}mode=t==='title'?'graphics':t==='sub'?'captions':isVideo(t)?(['colour','effects'].includes(mode)?mode:'edit'):'audio';draw()}
function switchMode(m){
 if(m==='multicam')refreshAngles()
 mode=m
 if(mode!=='media'){
 lane=({graphics:'title',captions:'sub',audio:'a'})[m]||(m==='multicam'?'video':videoTarget())
 idx=Math.max(0,doc[lane].indexOf(at(lane)))
 }
 draw()
}
function draw(){
 canvas.style.cursor=mode==="effects"?"crosshair":"pointer"
 showGraphics();showMixer()
 document.body.classList.toggle('grading',mode==='colour')
 if(mode!=='colour'){compareView='After';document.body.classList.remove('scopeOnly')}
 document.body.classList.toggle('multicam',mode==='multicam')
 sync()
 buttons();bin();timeline();inspect();document.body.classList.toggle('media',mode==='media');paint()}

function inspect(){
 showCut();matteClip=null;picker=null
 const root=$('#inputs'),c=selected(),text=lane==='title'||lane==='sub',sub=lane==='sub'
 $('#tool').textContent=mode==='edit'?'Properties':mode==='media'?'Media':mode[0].toUpperCase()+mode.slice(1)
 const group=s=>`<div class="group">${s}</div>`
 const btn=(d,s)=>`<button class="mini" data-do="${d}">${s}</button>`
 const row=s=>`<div class="row">${s}</div>`
 const select=(k,opts,val=c?.[k])=>`<select aria-label="${k}" data-key="${k}">${opts.map(s=>`<option ${val===s?'selected':''}>${esc(s)}</option>`).join('')}</select>`
 const slide=(label,k,min,max)=>`<label><span>${label}</span><input type="range" min="${min}" max="${max}" data-key="${k}" value="${c[k]}"><output>${c[k]}</output></label>`
 const timing=()=>`<div class="split">${['start','end'].map(k=>`<label>${k==='start'?'In':'Out'} (s)<input type="number" data-key="${k}" min="0" max="86400" step="0.01" value="${+c[k].toFixed(3)}"></label>`).join('')}</div>`
 if(c?.nest){
  root.innerHTML=group('<b>'+esc(c.name)+'</b> · '+c.nest.length+' shots'+row(btn('expandNest','Expand sequence')+btn('delete','Remove')))
  return
 }
 if(mode==='effects'){root.scrollTop=0;if(c){maskInspector(root,c);finishPanel(root,c);motionPanel(root,c);clipBlendPanel(root,c)
 if(c.cutout&&c.cutout.mode!=='Off'){
  for(const el of root.querySelectorAll('[data-fx]')){
   if(['area','blur'].includes(el.dataset.fx))el.disabled=true
  }
 }
 return}root.innerHTML='<div class="group">Move the playhead onto a video clip.</div>';return}
 let html=''
 if(text){
 html+=group(row(select('pick',doc[lane].map((s,i)=>(i+1)+'   '+s.text.slice(0,23)),c?(idx+1)+'   '+c.text.slice(0,23):'')+btn(sub?'addsub':'add','+ '+(sub?'Caption':'Title')))+(c?row(`<textarea aria-label="Edit text" dir="auto" data-key="text" rows="2">${esc(c.text)}</textarea>`):''))
 if(sub)html+=group(row(btn('readsrt','Import SRT')+btn('writesrt','Save SRT'))+`<label><input type="checkbox" id="burn" ${doc.off.sub?'':'checked'}>Burn into picture</label>`)
 if(c)html+=group('<b>Typography</b>'+row(select('font',['Helvetica Neue','Georgia','Arial','Courier New','Times New Roman'])+`<input type="color" aria-label="Text colour" data-key="color" value="${c.color}">`)+row(select('style',['Cinema','Clean','Subtitle'])+['left','center','right'].map(a=>`<button data-do="align" class="${c.align===a?'active':''}" data-align="${a}" title="Align ${a}">${icon('align-'+a)}</button>`).join(''))+slide('Size','size',18,220)+slide('Tracking','tracking',0,35))+group('<b>Transform</b>'+slide('Position Y','y',5,95)+row('Motion'+select('motion',['None','Rise','Fade']))+timing())
 }else if(mode==='media')html=''
 else if(mode==='audio'){
 html+=group(row('<b>Soundtrack</b><i class="grow"></i>'+btn('sfx75','Sound effects')+btn('voice','Record voice'))+soundRows().map((k,i)=>row(`<button class="mini ${lane===k?'active':''}" data-do="audiochoose" data-track="${k}">${trackName(k)}</button>`+`<div class="cuttext">${esc(at(k)?.file||doc[k][0]?.file||'Empty')}</div><i class="grow"></i><button data-do="output" data-track="${k}" title="Mute">${icon(doc.off[k]?'volume-x':'volume-2')}</button>`)).join(''))
 if(c)html+=group(slide('Level','level',0,100)+select('file',Object.keys(waves).filter(n=>!otherSound(doc,lane,n)))+timing())+mixerPanel(c)
 }else if(c){
 html+=group(row(icon('film')+'<span class="cuttext">'+esc(c.file)+'</span>'))
 if(mode==='colour')html+=group('<b>Basic correction</b>'+slide('Brightness','brightness',25,180)+slide('Contrast','contrast',20,180)+slide('Saturation','saturation',0,200))
 else html+=group('<b>Video</b>'+slide('Scale','scale',100,220)+timing()+row(btn('cut','Split')+btn('replace','Replace shot'))+row(btn('earlier','Earlier')+btn('later','Later'))+row(btn('nest','Nest sequence…')))
 }else html+=group('Choose a video in Project.')
 if(c)html+=group(row(btn('delete','Remove')+(sub?btn('all','Apply style to all'):'')))
 if(doc.locked[lane])html='<p>Track locked</p>'+html
 if(mode==='edit'&&isVideo(lane)&&c)html+=trimPanel()
 if((mode==='edit'||mode==='audio')&&editRows().includes(lane)&&doc[lane].length)html=playheadPanel()+html
 root.innerHTML=html
 bindPlayhead(root)
 if(c&&text&&!c.overlay&&!c.screenVideo)kineticPanel(root,c)
 if(sub&&mode==="captions")speechPanel(root)
 if(c&&mode==="audio"){bindMixer(root,c);beatPanel(root,c)}
 if(mode==='colour'&&c&&isVideo(lane))gradeEditor(root,c)
 if(root.querySelector('#trimtool')){
  $('#trimtool').onchange=e=>trimKind=e.target.value
  $('#trimstep').onchange=e=>trimStep=+e.target.value
 }
 root.querySelectorAll('[data-key]').forEach(el=>{
 const k=el.dataset.key
 if(k==='pick'){el.onchange=()=>choose(lane,el.selectedIndex);return}
 el.disabled=!!doc.locked[lane]||!!(c?.link&&['start','end'].includes(k))
 let changed=false
 const update=()=>{
 if(!c)return
 let val=el.type==='number'||el.type==='range'?Number(el.value):el.value
 if(['start','end'].includes(k)){
 const a=k==='start'?val:c.start,b=k==='end'?val:c.end
 if(!Number.isFinite(val)||b-a<1/seqFPS()-1e-6||a<0||b>86400||doc[lane].some(d=>c!==d&&d.end>a&&d.start<b)){toast('Use a free time range on the track.');el.value=c[k];return}
 }
 if(!changed){mark();changed=true}
 c[k]=val
 if(k==="file"&&mode==="audio"){delete c.beats;inspect()}
 if(el.type==='range')el.nextSibling.textContent=val
 if(!playing&&!(time>=c.start&&time<c.end))seek(c.start+Math.min(.6,(c.end-c.start)/2))
 if(k==='file'&&isVideo(lane)){delete c.focusPath;delete c.stabilizer}
 if(k==='file'||k==='level')sync()
 if(['start','end','text','file'].includes(k))timeline()
 if(mode==='graphics'&&['start','end'].includes(k))showGraphics()
 paint()
 }
 if(el.type==='number'||el.tagName==='SELECT')el.onchange=()=>{update();changed=false}
 else{el.oninput=update;el.onchange=()=>{changed=false;if(k==='text'&&root.querySelector('[data-key=pick]')?.options[idx])root.querySelector('[data-key=pick]').options[idx].text=(idx+1)+'   '+c.text.slice(0,23)}}
 })
 if($('#burn'))$('#burn').onchange=()=>action('output',{track:'sub'})
}
function add(t,n){
 if(doc.locked[t])return toast('Unlock the track first.')
 stop()
 let start=t==='video'?doc.video.reduce((a,c)=>Math.max(a,c.end),0):Math.floor(time*seqFPS())/seqFPS()
 for(const x of [...doc[t]].sort((a,b)=>a.start-b.start))if(x.start<=start&&x.end>start)start=x.end
 const end=Math.min(start+(t==='video'?assets.get(n).length:3),...doc[t].filter(c=>c.start>start).map(c=>c.start))
 if(end-start<.05||end>86400)return toast('Choose another position.')
 mark();const c=t==='video'?shot(n,start,end):base(t==='sub'?'Caption':'New title',start,end,t==='sub')
 doc[t].push(c);doc[t].sort((a,b)=>a.start-b.start);choose(t,doc[t].indexOf(c))
}
function place(n,replace=false,audioTrack){
 const a=assets.get(n)
 if(!a)return
 if(a.audio){
 const t=audioTrack||routing.sound
 if(!t)return toast('Patch source sound to an audio track first.')
 if(doc.locked[t]||otherSound(doc,t,n))return toast('Choose an unlocked track and a different sound.')
 if(doc[t].some(c=>c.link))return toast('Unlink audio before replacing it.')
 mark();doc[t]=[{file:n,start:0,end:a.local?a.length:duration(),level:70}];choose(t,0);return
 }
 if(replace&&isVideo(lane)&&selected()){
 if(doc.locked[lane])return toast('Video track locked.')
 mark();Object.assign(selected(),{file:n,offset:0});seek(time);draw()
 }else if(routing.picture)placeVideo(n,routing.picture,doc[routing.picture].reduce((end,c)=>Math.max(end,c.end),0),'insert',sourceRange(n))
 else toast('Patch a video destination first.')
}
function download(blob,name){const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000)}
function srtData(){
 function stamp(t){let ms=Math.round(t*1000);return tc(ms/1000).slice(0,8)+','+pad(ms%1000,3)}
 return [...doc.sub].sort((a,b)=>a.start-b.start).map((c,i)=>`${i+1}\n${stamp(c.start)} --> ${stamp(c.end)}\n${c.text}\n`).join('\n')
}
function popup(name,body){dialog.innerHTML=`<div class="row"><h3>${name}</h3><i class="grow"></i><button data-do="close" title="Close">${icon('x')}</button></div>${body}`;if(!dialog.open)dialog.showModal()}
const jobs=[]
const nativeFormats={mp4:['mp4','H.264 · MP4'],hevc:['mp4','HEVC Main 10 · MP4'],prores:['mov','ProRes 422 HQ · MOV'],alpha:['mov','ProRes 4444 + Alpha · MOV'],dnxhr:['mov','DNxHR HQX · MOV'],mxf:['mxf','DNxHR HQX · MXF']}
const nativeVideo=k=>Object.hasOwn(nativeFormats,k)
let delivering=false, stopJob=null, setupFormat=window.studioDesktop?'mp4':'webm'
const codecs=()=>{
 if(!window.MediaRecorder||!canvas.captureStream)return []
 return ['video/mp4;codecs=avc1.42E01F,mp4a.40.2','video/mp4','video/webm;codecs=vp8,opus','video/webm']
 .filter(t=>MediaRecorder.isTypeSupported(t))
}
function showExport(){
 if([...assets.values()].some(a=>a.offline))return toast('Link offline media before exporting.')
 stop()
 const types=codecs()
 const presets=[['frame','PNG still'],['srt','SubRip captions'],['json','Cinenvo web project'],['fcpxml','Final Cut Pro XML 1.7'],['edl','CMX 86400 EDL'],['otio','OpenTimelineIO']]
 if(types.some(t=>t.includes('webm')))presets.unshift(['webm','WebM video'])
 if(window.studioDesktop)presets.unshift(...Object.entries(nativeFormats).map(([key,[,title]])=>[key,title]))
 if(!presets.some(([k])=>k===setupFormat))setupFormat='frame'
 popup('Export',`<div id="delivery">
 <div class="export-grid"><aside id="targetPanel"><strong>Source</strong><p>${esc(projectLabel())}</p><hr><strong>Destinations</strong><div class="targetFile">Media File</div><p>${frameShape().join(' × ')}<br>${doc.rateLabel||30} fps · Progressive<br>${tc(contentLength())}</p></aside>
 <div class="monitorOut"><strong>Preview</strong><div class="proof"><img id="proof" alt="Program frame"></div>
 <div class="row meta"><span>${esc(projectLabel())}</span><i class="grow"></i><span>${tc(time)}</span></div></div>
 <div class="settings"><strong>Settings</strong><label>File Name<input id="fileLabel" value="${esc(projectLabel())}" maxlength="70"></label>
 <label id="presetRow">Preset<select id="deliveryPreset"><option value="">Custom</option><option value="match">Match Source · High bitrate</option><option value="review">Review · 720p</option><option value="web">Web · 1080p</option><option value="ultra">Ultra HD · HEVC</option><option value="master">Master · ProRes 422 HQ</option><option value="graphics">Graphics · ProRes 4444</option></select></label>
 <label>Format<select id="fileFormat">${presets.map(([k,v])=>'<option value="'+k+'" '+(k===setupFormat?'selected':'')+'>'+v+'</option>').join('')}</select></label>
 <label id="exchangeRate" hidden>Timeline fps<select id="timebase">${Object.keys(exchangeRates).sort((a,b)=>a-b).map(f=>'<option '+(f===(doc.rateLabel||'30')?'selected':'')+'>'+f+'</option>').join('')}</select></label>
 <label id="dimensions">Size<select id="resolution"><option selected value="-1">Match sequence</option><option value="720">HD · 720p</option><option value="1080">Full HD · 1080p</option><option value="2160">Ultra HD · 4K</option></select></label>
 <label id="engine">Encoder<select id="acceleration"><option value="auto">Auto · hardware first</option><option value="cpu">Software · x264</option></select></label>
 <label id="rate">Quality<select id="bitrate"><option value="200">200 Mbps</option><option value="120">120 Mbps</option><option value="80">80 Mbps</option><option value="50">50 Mbps</option><option value="25">25 Mbps</option><option selected value="12">High · 12 Mbps</option><option value="6">Standard · 6 Mbps</option><option value="3">Draft · 3 Mbps</option></select></label>
 <p id="summary"></p><p id="estimate"></p><button class="mini" id="addJob">Add to queue</button></div></div>
 <div class="row qhead"><b>Render queue</b><i class="grow"></i><button class="primary" id="go">Start queue</button></div>
 <div id="jobs"></div><div class="meta">Jobs stay in this tab until you reload. WebM records in real time in supported browsers. Cinenvo desktop also supports MP4, MOV and MXF.</div>
 </div>`)
 const modeBefore=mode,guideBefore=guides
 mode='proof';guides=false
 try{paint();$('#proof').src=canvas.toDataURL('image/jpeg',.87)}finally{mode=modeBefore;guides=guideBefore;paint()}
 $('#presetRow').hidden=!window.studioDesktop
 $('#deliveryPreset').onchange=e=>{
  const presets={match:['mp4',-1,frameShape().reduce((a,b)=>a*b)>2073600?80:25],review:['mp4',720,6],web:['mp4',1080,12],ultra:['hevc',2160,50],master:['prores',-1,50],graphics:['alpha',-1,50]}
  const selected=presets[e.target.value]
  if(!selected)return
  ;[$('#fileFormat').value,$('#resolution').value,$('#bitrate').value]=selected
  info()
 }
 function info(e){
 if(e)$('#deliveryPreset').value=''
 $('#estimate').textContent=''
 setupFormat=$('#fileFormat').value
 const video=setupFormat==='webm'||nativeVideo(setupFormat)
 const adjustable=setupFormat==='frame'||nativeVideo(setupFormat)
 $('#dimensions').hidden=!adjustable
 $('#engine').hidden=setupFormat!=='mp4'
 const size=renderSize(adjustable?+$('#resolution').value:720,doc.portrait).join(' × ')
 $('#rate').hidden=!['mp4','hevc','webm'].includes(setupFormat)
 $('#exchangeRate').hidden=!['otio','fcpxml'].includes(setupFormat)
 if(['edl','fcpxml','otio'].includes(setupFormat)){
  try{
   const {summary}=handoff(doc,setupFormat,projectLabel(),$('#timebase').value)
   $('#summary').textContent=summary+' · '+(setupFormat==='edl'?'V1 only':'Picture and sound')+'. Relink by filename. Effects and titles omitted.'
   $('#addJob').disabled=false
  }catch(e){$('#summary').textContent=e.message;$('#addJob').disabled=true}
  return
 }
 $('#summary').textContent=video?size+' · '+(doc.rateLabel||30)+' fps · '+tc(nativeVideo(setupFormat)?Math.ceil(contentLength()*seqFPS()-1e-7)/seqFPS():duration())+(muted?' · Muted':' · Stereo'):setupFormat==='frame'?size+' · Current frame':setupFormat==='srt'?doc.sub.length+' caption cues':'Edit settings and media filenames'
 const [w,h]=renderSize(+$('#resolution').value,doc.portrait)
 const problem=video&&!contentLength()?'Add a clip before exporting.':
  ['dnxhr','mxf'].includes(setupFormat)&&(w<256||h<120)?'DNxHR requires at least 256 × 120.':
  setupFormat==='mxf'&&![24,25,30,50,60].includes(Math.round(seqFPS()))?'Choose MOV for this frame rate.':''
 if(problem)$('#summary').textContent=problem
 else if(nativeVideo(setupFormat))$('#summary').textContent+=['mp4','hevc'].includes(setupFormat)?' · AAC 256 kbps':' · PCM 24-bit'
 if(!problem&&video){
  const mb=contentLength()*(+$('#bitrate').value+.256)/8
  $('#estimate').textContent=$('#rate').hidden?(setupFormat==='alpha'?'Transparent background where the sequence has no picture.':'Intraframe master · 10-bit 4:2:2'):'Estimated size · '+(mb>=1000?(mb/1000).toFixed(2)+' GB':mb.toFixed(1)+' MB')
 }
 $('#addJob').disabled=!!problem||setupFormat==='srt'&&!doc.sub.length
 }
 $('#bitrate').onchange=info;$('#acceleration').onchange=info
 $('#resolution').onchange=e=>{$('#bitrate').value=+$('#resolution').value===2160?'50':'12';info(e)};$('#timebase').onchange=info;$('#fileFormat').onchange=info;info()
 $('#addJob').onclick=()=>{
 const name=$('#fileLabel').value.trim().replace(/[^\p{L}\d _.()-]/gu,'-')||projectLabel()
 const ext=setupFormat==='frame'?'png':setupFormat==='json'?'web.json':nativeFormats[setupFormat]?.[0]||setupFormat
 const rate=+$('#bitrate').value
 let filename=name+'.'+ext,i=2
 while(jobs.some(j=>j.filename===filename))filename=name+' ('+(i++)+').'+ext
 jobs.push({filename,size:+$('#resolution').value,auto:$('#acceleration').value==='auto',timebase:$('#timebase').value,kind:setupFormat,rate,state:'Waiting',project:JSON.stringify(doc),time,muted,summary:$('#summary').textContent+(ext==='mp4'||ext==='webm'?' · '+rate+' Mbps':'')})
 queueList();$('#jobs').scrollTop=$('#jobs').scrollHeight
 }
 $('#go').onclick=runQueue
 queueList()
}
function queueList(){
 if(!$('#jobs'))return
 $('#go').disabled=!jobs.some(j=>j.state==='Waiting')
 $('#jobs').innerHTML=jobs.length?'':'<div class="emptyq">Choose a format and add the current edit.</div>'
 jobs.forEach((job,i)=>{
 const row=document.createElement('div');row.className='job'
 row.innerHTML='<div><b>'+esc(job.filename)+'</b><div class="meta">'+esc(job.error||job.summary)+'</div></div><span>'+esc(job.state)+'</span>'
 const add=(title,fn)=>{const b=document.createElement('button');b.textContent=title;b.onclick=fn;row.append(b)}
 if(job.report)add('Report',()=>download(job.report,job.filename+'.report.txt'))
 if(job.blob)add('Download',()=>download(job.blob,job.filename))
 else if(!job.saved&&job.state!=='Waiting')add('Retry',()=>{job.state='Waiting';job.error='';queueList()})
 add('Remove',()=>{jobs.splice(i,1);queueList()})
 $('#jobs').append(row)
 })
}
async function runQueue(){
 if(delivering)return
 const original={doc,time,lane,idx,mode,muted,guides}
 delivering=true
 try{
 for(const j of jobs.filter(x=>x.state==='Waiting')){
 let cancelled=false
 outputSize=(j.kind==='frame'||nativeVideo(j.kind))?j.size:720
 doc=JSON.parse(j.project);mode='proof';lane='video';idx=0;muted=j.muted;guides=false
 popup('Rendering',`<p>${esc(j.filename)}</p><progress max="1" value="0"></progress><button class="mini" id="cancel">Cancel and hold queue</button>`)
 stopJob=()=>{cancelled=true;stop()};$('#cancel').onclick=stopJob
 try{
 await prepareOverlays(doc)
 if(usesPerson(doc))await preparePerson()
 if(nativeVideo(j.kind))await exportFrames(j,()=>cancelled)
 else if(['edl','fcpxml','otio'].includes(j.kind)){
  const x=handoff(doc,j.kind,j.filename.slice(0,-j.kind.length-1),j.timebase)
  j.blob=new Blob([x.output],{type:'application/octet-stream'})
  j.report=new Blob([x.report],{type:'text/plain'})
  j.summary=x.summary
 }
 else if(j.kind==='json')j.blob=new Blob([j.project],{type:'application/json'})
 else if(j.kind==='srt')j.blob=new Blob([srtData()],{type:'text/plain'})
 else{
 seek(j.kind==='frame'?j.time:0)
 const video=assets.get(activeShot()?.file)?.v
 if(video&&!doc.off[outputTrack()]){
 const until=performance.now()+7000
 while(!cancelled&&(video.seeking||video.readyState<2||!blendReady())){
 if(performance.now()>until)throw Error('Source frame unavailable')
 await new Promise(ok=>setTimeout(ok,30))
 }
 }
 if(!cancelled){
 await waitScreens(()=>cancelled)
 paint()
 if(j.kind==='frame')j.blob=await new Promise(ok=>canvas.toBlob(ok,'image/png'))
 else j.blob=await captureJob(j,()=>cancelled)
 }
 }
 if(!j.saved&&!j.blob?.size)throw Error('Empty output')
 j.state='Done'
 }catch(err){j.state='Failed';j.error=err.message;j.blob=null}
 if(cancelled||j.error==='Save cancelled'){j.state='Cancelled';j.error='';j.blob=null;break}
 }
 }finally{
 outputSize=0;delivering=false;stopJob=null;recording=null
 ;({doc,time,lane,idx,mode,muted,guides}=original)
 seek(time);draw();showExport()
 }
}
async function captureJob(job,cancelled){
 sound();await ac.resume()
 if(cancelled())return null
 const type=codecs().find(t=>t.includes(job.kind))
 if(!type)throw Error('Video encoder unavailable')
 const stream=canvas.captureStream(seqFPS()),parts=[]
 stream.addTrack(bus.stream.getAudioTracks()[0])
 try{
 recording=new MediaRecorder(stream,{mimeType:type,videoBitsPerSecond:job.rate*1000000})
 return await new Promise((ok,bad)=>{
 recording.ondataavailable=e=>{if(e.data.size)parts.push(e.data)}
 recording.onstop=()=>ok(new Blob(parts,{type}))
 recording.onerror=()=>bad(Error('Encoder failed'))
 recording.start();play()
 })
 }finally{stop();stream.getVideoTracks().forEach(t=>t.stop());recording=null}
}
function action(d,data={}){
 const c=selected(),k=data.track||lane
 if(delivering){if(d==='close')stopJob?.();return}
 if(c?.nest&&['reset','replace','pickvideo','links','pair'].includes(d))return toast('Expand the sequence first.')
 if(d==='reset'&&(!c||doc.locked[lane]))return toast('Select an unlocked clip.')
 if(d==='recover')return recoveryMenu()
 if(d==='smartReel')return smartReel()
 if(d==='take')return take(+data.angle)
 if(modes.some(m=>m.toLowerCase()===d)||d==='media')return switchMode(d)
 if(['reset','delete','earlier','later','align','all'].includes(d)&&(!c||doc.locked[lane]))return toast('Select an unlocked clip.')
 switch(d){
 case 'links':
 if(c?.link)return popup('Linked clips','<p>Moving either clip moves its partner. Deleting removes both.</p><button class="mini" data-do="unlink">Unlink pair</button>')
 if(!c||!isVideo(lane))return toast('Select a video clip to link audio.')
 return popup('Link audio','<p>Keep the current offset. The entire audio clip will follow this shot.</p>'+soundRows().map((t,i)=>{
 const a=at(t)||doc[t][0]
 return '<button class="mini" data-do="pair" data-track="'+t+'" '+(!a||a.link||doc.locked[t]?'disabled':'')+'>'+trackName(t)+' · '+esc(a?.file||'Empty')+'</button>'
 }).join(' '))
 case 'pair':dialog.close();return linkAudio(k)
 case 'unlink':dialog.close();return unlink()
 case 'syncRipple':syncRipple=!syncRipple;buttons();return
 case 'layers':return layerPanel()
 case 'nest':return nestShots()
 case 'expandNest':return expandNest()
 case 'ripple':return syncRipple?syncDelete():removeShot(true)
 case 'insert':case 'overwrite':{const name=data.source||!assets.get(selectedAsset)?.v?sourceName:selectedAsset;if(!routing.picture)return toast('Patch a video destination first.');return placeVideo(name,routing.picture,Math.round(time*seqFPS())/seqFPS(),d,sourceRange(name))}
 case 'trimback':case 'trimnext':return trimShot(d==='trimnext'?1:-1)
 case 'undo':return restore(undo,redo)
 case 'redo':return restore(redo,undo)
 case 'play':return play()
 case 'begin':case 'end':case 'prev':case 'next':stop();return seek(d==='begin'?0:d==='end'?duration():time+(d==='prev'?-1:1)/seqFPS())
 case 'full':document.body.classList.toggle('expanded');return
 case 'mute':muted=!muted;sync(true);break
 case 'guides':guides=!guides;break
 case 'shape':mark();doc.portrait=!doc.portrait;break
 case 'grid':case 'list':list=d==='list';break
 case 'add':case 'addsub':return add(d==='add'?'title':'sub')
 case 'sfx75':return soundLibrary()
 case 'voice':return voiceTake()
 case 'audiochoose':return choose(k,Math.max(0,doc[k].indexOf(at(k))),false)
 case 'align':mark();c.align=data.align;break
 case 'all':mark();doc.sub=doc.sub.map(({start,end,text,wordStarts})=>({...c,start,end,text,wordStarts}));break
 case 'delete':if(isVideo(lane)||c.link)return commitRows({[lane]:doc[lane].filter(x=>x!==c)},lane,null,c.start);mark();doc[lane].splice(idx,1);idx=0;seek(time);break
 case 'pointer':return toast('Drag a clip over another to reorder, or into a gap to move. Shift disables snapping.')
 case 'lock':case 'output':{const a=d==='lock'?'locked':'off';mark();doc[a][k]=!doc[a][k];sync(true);break}
 case 'in':case 'out':return zoomSequence(zoom+(d==='in'?.5:-.5))
 case 'cut':{
 const dest=videoTarget(),v=at(dest)
 if(v?.link){
  try{
   const p=Math.round(time*seqFPS())/seqFPS(),next=planRows(splitLinked(dest,p))
   stop();mark();doc=next;choose(dest,doc[dest].findIndex(x=>x.start===p),false)
  }catch(e){toast(e.message)}
  return
 }
 if(!v||time-v.start<1/seqFPS()-1e-6||v.end-time<1/seqFPS()-1e-6||doc.locked[dest])return toast('Move inside an unlocked video clip.')
 mark();const i=doc[dest].indexOf(v),p=Math.round(time*seqFPS())/seqFPS()
 const second=fragment(v,p,v.end)
 if(v.fx){const left=fragment(v,v.start,p);v.fx=left.fx;if(v.otherMasks)v.otherMasks=left.otherMasks}
 doc[dest].splice(i+1,0,second);v.end=p;return choose(dest,i+1,false)}
 case 'earlier':case 'later':{
 const i=idx+(d==='earlier'?-1:1),other=doc[lane][i]
 if(!other)return toast('Already at the edge.')
 if(c.link||other.link)return toast("Drag linked clips to reorder.")
 mark();let [a,b]=i<idx?[other,c]:[c,other],gap=b.start-a.end,len=b.end-b.start,first=a.end-a.start
 b.start=a.start;b.end=b.start+len;a.start=b.end+gap;a.end=a.start+first;doc[lane].sort((a,b)=>a.start-b.start);return choose(lane,i)}
 case 'reset':mark();if(mode==='colour'&&c){delete c.grade;Object.assign(c,{brightness:100,contrast:100,saturation:100});compareView='After';draw();return}if(mode==='effects'){delete c.trackMatte;delete c.blendMode;delete c.layerOpacity;delete c.fx;delete c.otherMasks;delete c.maskIndex;delete c.cutout;delete c.focusPath;delete c.stabilizer;draw();return}if(isVideo(lane))Object.assign(c,shot(c.file,c.start,c.end,c.offset));else if(lane.length===1){c.level=70;delete c.mixFX;delete c.volumeKeys}else {delete c.graphic;delete c.kinetic;Object.assign(c,base(c.text,c.start,c.end,lane==='sub'))};sync(true);break
 case 'replace':return popup('Replace shot',[...assets].filter(([n,a])=>a.v).map(([n])=>`<button class="mini" data-do="pickvideo" data-name="${esc(n)}">${esc(n)}</button>`).join(''))
 case 'pickvideo':dialog.close();return place(data.name,true)
 case 'load':case 'import':case 'readsrt':$('#'+({load:'json',import:'files',readsrt:'srt'})[d]).click();return
 case 'writesrt':return download(new Blob([srtData()],{type:'text/plain'}),projectLabel()+'.srt')
 case 'empty':
 stop();mark();doc={upper:[],video:[],a:[],b:[],title:[],sub:[],off:{},locked:{},portrait:false}
 lane='video';idx=0;seek(0);setProjectName('Untitled');return switchMode('edit')
 case 'save':return savePortable()
 case 'help':return popup('Cinenvo','<p>Shift-drag one panel header onto another to group tabs. The left V1/A1 buttons assign source destinations. Track names target cuts and navigation. Shift-click to target one track. Use Ctrl/Command+K to cut targeted tracks or add Shift for all unlocked tracks. Up/Down jumps between targeted edits. Sync ripples unlocked tracks together. Layers applies timed picture adjustments. Nest sequence combines adjacent unlinked video shots. Right-click a track header for more controls.</p><p>V selects clips. C activates Razor. Drag either edge to trim. S toggles snapping. Hold Shift to bypass it. Use I and O in Source to mark a range.</p><p>Select a Project video, then press comma to insert or period to overwrite at the playhead. The dropdown controls Project drops. Shift Delete closes the selected video gap. Link moves an entire soundtrack with a shot.</p><p>Use + on the tool rail to add tracks. Drag video to free space on another track. Higher video tracks cover lower ones. B ripples, N rolls, Y slips and U slides. Press V to return to selection. Toggle the eye to reveal V1. Project drops insert on the targeted video row.</p><p>In Multicam press 1–4 or tap a camera to change V1 up to the next cut. The four sample views loop on the sequence clock. Audio continues independently. Space plays or pauses. Use left and right for frame steps, Ctrl/Command+K to split, and ⌘Z to undo. Double-click media to append, or drag it to the timeline.</p><p>Editing stays in this tab. Web projects store edits and filenames. When opening a web project, select the original media if prompted. Portable projects include imported files. Press M to add a sequence marker.</p>')
 case 'export':return showExport()
 case 'close':return dialog.close()
 }
 draw()
}

document.addEventListener('click',e=>{
 const btn=e.target.closest('[data-do]')
 if(btn)return action(btn.dataset.do,btn.dataset)
 const b=e.target.closest('[data-file]')
 if(b){
 selectedAsset=b.dataset.file
 if(assets.get(selectedAsset).v)loadSource(selectedAsset)
 if(e.detail>1)return place(selectedAsset)
 $$('.asset').forEach(el=>el.classList.toggle('chosen',el===b))
 const k=assets.get(selectedAsset).v?'video':soundRows().find(t=>doc[t].some(x=>x.file===selectedAsset))
 const i=k?doc[k].findIndex(c=>c.file===selectedAsset):-1
 if(i>=0&&k!=='video'){stop();seek(doc[k][i].start+.5)}
 else if(innerWidth<=920&&i<0)place(selectedAsset)
 $('#count').textContent=selectedAsset
 }
})
let draggedAsset=null
function finishAssetDrag(){
 fxDrag=null
 draggedAsset=null
 $('#lanes .insert-guide')?.remove()
}
$('#assets').ondragstart=e=>{
 const asset=e.target.closest('[data-file]')
 if(!asset||recording){e.preventDefault();return}
 draggedAsset=asset.dataset.file
 e.dataTransfer.setData('text/plain',draggedAsset)
 e.dataTransfer.effectAllowed='copy'
}
document.addEventListener('dragend',finishAssetDrag)
const binTrack=e=>{const k=e.target.closest('[data-lane]')?.dataset.lane;return isVideo(k)?k:'video'}
function insertPosition(e){
 const rect=$('#lanes').getBoundingClientRect()
 const point=clamp((e.clientX-rect.left)/rect.width*duration(),0,duration())
 const hit=doc[binTrack(e)].find(c=>point>=c.start&&point<c.end)
 if($('#editkind').value==='overwrite')return Math.round(point*seqFPS())/seqFPS()
 return hit?(point<(hit.start+hit.end)/2?hit.start:hit.end):Math.round(point*seqFPS())/seqFPS()
}
function fxPosition(e){
 const rect=$('#lanes').getBoundingClientRect()
 return Math.round(clamp((e.clientX-rect.left)/rect.width,0,1)*duration()*seqFPS())/seqFPS()
}
$('#lanes').ondragover=e=>{
 if(fxDrag){
  e.preventDefault()
  const target=e.target.closest('[data-lane]')
  const t=target?.dataset.lane
  const marker=$('#lanes .insert-guide')||document.createElement('div')
  if(!soundRows().includes(t)||doc.locked[t]){marker.remove();e.dataTransfer.dropEffect='none';return}
  e.dataTransfer.dropEffect='copy'
  marker.className='insert-guide';marker.style.width='3px'
  marker.style.left=100*fxPosition(e)/duration()+'%'
  target.append(marker);return
 }
 if(!draggedAsset)return
 e.preventDefault()
 e.dataTransfer.dropEffect='copy'
 if(!assets.get(draggedAsset)?.v||doc.locked[binTrack(e)])return $('#lanes .insert-guide')?.remove()
 const marker=$('#lanes .insert-guide')||document.createElement('div')
 marker.className='insert-guide'
 const overwrite=$('#editkind').value==='overwrite'
 marker.classList.toggle('overwrite',overwrite)
 marker.style.width=overwrite?Math.min(100,100*assets.get(draggedAsset).length/duration())+'%':'3px'
 marker.style.left=100*insertPosition(e)/duration()+'%'
 $('#lanes [data-lane='+binTrack(e)+']').append(marker)
}
$('#lanes').ondragleave=e=>{if(!e.currentTarget.contains(e.relatedTarget))$('#lanes .insert-guide')?.remove()}
$('#lanes').ondrop=e=>{
 e.preventDefault()
 if(fxDrag){
  const place=fxDrag,t=e.target.closest('[data-lane]')?.dataset.lane,start=fxPosition(e)
  finishAssetDrag()
  return place(t,start)
 }
 const n=draggedAsset,asset=assets.get(n),position=insertPosition(e)
 finishAssetDrag()
 if(!asset||recording)return
 if(!asset.v){
 const t=e.target.closest('[data-lane]')?.dataset.lane
 return soundRows().includes(t)?place(n,false,t):toast('Drop audio on an audio track.')
 }
 if(doc.locked[binTrack(e)])return toast('Unlock the destination before inserting clips.')
 placeVideo(n,binTrack(e),position,$('#editkind').value)
}
canvas.onclick=e=>{
 if(pinClick(e))return
 if(mode==='colour'&&picker){
  const sample=picker;picker=null
  const r=canvas.getBoundingClientRect(),scale=Math.min(r.width/canvas.width,r.height/canvas.height)
  const x=Math.floor((e.clientX-r.left-r.width/2)/scale+canvas.width/2),y=Math.floor((e.clientY-r.top-r.height/2)/scale+canvas.height/2)
  if(sample.c!==at(outputTrack())||x<0||y<0||x>=canvas.width||y>=canvas.height){inspect();paint();return}
  const [red,green,blue]=ctx.getImageData(x,y,1,1).data,hi=Math.max(red,green,blue),delta=hi-Math.min(red,green,blue)
  if(delta<3){toast('Pick a point with more color.');inspect();paint();return}
  sample.accept(hueAngle(red,green,blue,hi,delta));return
 }
 if(mode!=='effects'||playing)return action('play')
 cutClick(e)
}
dialog.oncancel=e=>{if(delivering){e.preventDefault();stopJob?.()}}
$('#find').oninput=bin
$('#zoom').oninput=e=>{zoom=+e.target.value;timeline()}
function scrub(e,defer=false){const r=$('#lanes').getBoundingClientRect();if(r.width)(defer?scheduleScrub:seek)(Math.round((e.clientX-r.left)/r.width*duration()*seqFPS())/seqFPS())}
const surface=$('#lanes')
let drag=null
function destination(g,e){
 if(!isVideo(g.row))return g.track
 return [...surface.querySelectorAll('.lane')].find(el=>{
   const r=el.getBoundingClientRect()
   return isVideo(el.dataset.lane)&&e.clientY>=r.top&&e.clientY<r.bottom
 })
}
function dropPlan(g,e){
 if(g.tool)return precisionPlan(g,e)
 if(g.edge)return trimPlan(g,e)
 const plan=rawPlan(g,e)
 if(!plan)return
 const dest=plan.dest||g.row,rows={[dest]:plan.result}
 if(dest!==g.row)rows[g.row]=doc[g.row].filter(x=>x!==g.clip)
 try{return {...plan,next:planRows(rows)}}catch(error){return {blocked:error.message}}
}
function rawPlan(g,e){
 const rect=surface.getBoundingClientRect(), scale=rect.width/duration()
 const point=(e.clientX-rect.left)/scale
 const row=g.row, list=doc[row], clip=list[g.i], len=clip.end-clip.start
 if(clip!==g.clip||doc.locked[row]||recording)return
 const target=destination(g,e)
 if(!target||doc.locked[target.dataset.lane])return
 const bounds=target.getBoundingClientRect()
 if(e.clientY<bounds.top-14||e.clientY>bounds.bottom+14||e.clientX<rect.left-12||e.clientX>rect.right+12)return
 let start=Math.max(0,Math.round((point-g.grab)*seqFPS())/seqFPS())
 const dest=target.dataset.lane
 if(snapping&&!e.shiftKey)start=snapFrame(start,scale,clip,len)
 if(dest!==row){
   if(Math.abs(e.clientX-g.x)<5)start=clip.start

   
   if(!Number.isFinite(start))start=Math.max(0,Math.round((point-g.grab)*seqFPS())/seqFPS())
   if(start+len>86400||doc[dest].some(c=>start<c.end-1e-6&&start+len>c.start+1e-6))return
   const moving={...clip,start,end:start+len}
   return {dest,moving,result:[...doc[dest],moving].sort((a,b)=>a.start-b.start),changed:[{c:moving,i:g.i}],verb:'Move to '+trackName(dest)}
 }
 const others=list.filter(c=>c!==clip)
 const overlap=others.some(c=>start<c.end-1e-6&&start+len>c.start+1e-6)
 const hit=list.findIndex(c=>point>=c.start&&point<c.end)
 const result=list.map(c=>({...c})),moving=result[g.i]
 if(overlap){
   if(hit<0||hit===g.i)return
   const right=hit>g.i
   start=right?list[hit].end-len:list[hit].start
   for(let j=Math.min(hit,g.i);j<=Math.max(hit,g.i);j++){
     if(j===g.i)continue
     const shift=right?-len:len
     result[j].start+=shift;result[j].end+=shift
   }
 }
 if(start+len>86400||Math.abs(start-clip.start)<1e-6)return
 moving.start=start;moving.end=start+len
 const changed=result.map((c,i)=>({c,i})).filter(({c,i})=>list[i].start!==c.start)
 result.sort((a,b)=>a.start-b.start)
 if(result.some((c,i)=>c.start<0||(i>0&&c.start<result[i-1].end-1e-6)))return
 return {result,moving,changed,verb:overlap?'Reorder':'Move'}
}
function clearDrag(){
 const g=drag
 if(!g)return
 drag=null
 cancelAnimationFrame(g.frame)
 g.overlay.remove()
 surface.querySelectorAll('.partner-preview').forEach(el=>el.remove())
 g.element.classList.remove('moving')
 if(surface.hasPointerCapture(g.id))surface.releasePointerCapture(g.id)
}
function previewDrag(g,e){
 const plan=dropPlan(g,e), scale=surface.clientWidth/duration()
 g.overlay.replaceChildren()
 surface.querySelectorAll('.partner-preview').forEach(el=>el.remove())
 if(plan?.next)for(const t of editRows()){
   if(isVideo(t)===isVideo(g.row)||plan.next[t]===doc[t])continue
   for(const c of plan.next[t]){
     if(!c.link||doc[t].includes(c))continue
     const ghost=document.createElement('div')
     ghost.className='drop-cell partner-preview'
     ghost.style.left=c.start*scale+'px'
     ghost.style.width=(c.end-c.start)*scale+'px'
     ghost.textContent='↔\uFE0E '+c.file
     surface.querySelector('[data-lane="'+t+'"]').append(ghost)
   }
 }
 ;(g.edge?g.track:destination(g,e)||g.track).append(g.overlay)
 for(const {c,i} of plan?.changed||[]){
   const box=document.createElement('div')
   box.className='drop-cell'+(i===g.i?' primary':'')
   box.style.left=c.start*scale+'px'
   box.style.width=(c.end-c.start)*scale+'px'
   box.textContent=c.file||c.text
   g.overlay.append(box)
 }
 const hint=document.createElement('span')
 hint.className='drop-tip'
 hint.style.left=clamp(e.clientX-surface.getBoundingClientRect().left-64,0,Math.max(0,surface.clientWidth-155))+'px'
 hint.textContent=plan?.blocked||(!plan?'Choose a gap or clip':plan.verb+'  '+tc(g.edge==='out'?plan.moving.end:plan.moving.start))
 g.overlay.append(hint)
}
surface.onpointerdown=e=>{
 if(drag||!e.isPrimary||e.button!==0||recording)return
 const cut=e.target.closest('.clip')
 stop()
 if(e.target.closest('.adj-line'))return layerPanel(+e.target.dataset.layer)
 if(!cut){surface.setPointerCapture(e.pointerId);scrub(e);return}
 const track=cut.closest('.lane'),row=track.dataset.lane,i=+cut.dataset.index
 if(doc.locked[row]){choose(row,i);toast('Unlock this track to move clips.');return}
 if(razorActive&&isVideo(row)){
  lane=row;idx=i;scrub(e);if(at(row)===doc[row][i])action('cut');return
 }
 e.preventDefault()
 surface.setPointerCapture(e.pointerId)
 const overlay=document.createElement('div')
 overlay.className='drop-overlay'
 track.append(overlay)
 const clip=doc[row][i]
 drag={tool:trimTool,edge:trimTool?(e.clientX<cut.getBoundingClientRect().left+cut.offsetWidth/2?"in":"out"):edgeAt(cut,e),id:e.pointerId,row,i,clip,track,overlay,element:cut,x:e.clientX,y:e.clientY,
   grab:(e.clientX-surface.getBoundingClientRect().left)/surface.clientWidth*duration()-clip.start}
}
surface.onpointermove=e=>{
 if(!surface.hasPointerCapture(e.pointerId))return
 if(!drag)return scrub(e,true)
 const g=drag
 if(!g.active&&Math.hypot(e.clientX-g.x,e.clientY-g.y)<4)return
 g.active=true;g.element.classList.add('moving')
 cancelAnimationFrame(g.frame)
 const scroll=$('#scroll')
 function tick(){
   if(drag!==g)return
   const r=scroll.getBoundingClientRect(),before=scroll.scrollLeft
   if(e.clientX<r.left+24)scroll.scrollLeft-=12
   if(e.clientX>r.right-24)scroll.scrollLeft+=12
   previewDrag(g,e)
   if(scroll.scrollLeft!==before)g.frame=requestAnimationFrame(tick)
 }
 tick()
}
surface.onpointerup=e=>{
 if(!drag&&surface.hasPointerCapture(e.pointerId)){scrub(e,true);flushScrub();return}
 if(!drag||e.pointerId!==drag.id)return
 const g=drag
 const plan=g.active&&dropPlan(g,e)
 clearDrag()
 if(!g.active)return choose(g.row,g.i)
 if(plan?.blocked)return toast(plan.blocked)
 if(!plan)return toast('Drop on a clip to reorder or in a gap to move.')
 mark()
 const dest=plan.dest||g.row
 doc=plan.next
 choose(dest,plan.result.indexOf(plan.moving))
}
surface.onpointercancel=surface.onlostpointercapture=e=>{if(drag?.id===e.pointerId)clearDrag();else cancelScrub()}
window.addEventListener('blur',clearDrag)
document.onkeydown=e=>{
 if(typeof opening==="undefined"||opening||!$('#welcome').hidden)return
 if((e.ctrlKey||e.metaKey)&&!e.altKey&&!dialog.open&&['s','o'].includes(e.key.toLowerCase())){
  e.preventDefault();if(!e.repeat)action(e.key.toLowerCase()==='s'?'save':'load');return
 }
 if(drag){if(e.key==='Escape'){clearDrag();e.preventDefault()}return}
 if(e.isComposing||e.target.isContentEditable||document.querySelector("dialog[open]")||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return
 if(e.ctrlKey&&!e.altKey&&!e.shiftKey&&e.key.toLowerCase()==='y'){
  e.preventDefault();if(!e.repeat)action('redo');return
 }
 if((e.metaKey||e.ctrlKey)&&!e.shiftKey&&!e.altKey&&e.key.toLowerCase()==="d"){e.preventDefault();if(!e.repeat)applyDefaultCut();return}
 if(mode==='multicam'&&!e.ctrlKey&&!e.metaKey&&!e.altKey){
  if(e.shiftKey&&/^Digit[1-4]$/.test(e.code)){
   e.preventDefault();if(!e.repeat)take(Number(e.code.slice(-1))-1,true)
   return
  }
  if(['BracketLeft','BracketRight'].includes(e.code)){
   e.preventDefault();return rollCamera((e.code==='BracketLeft'?-1:1)*(e.shiftKey?5:1))
  }
 }
 if(deskShortcut(e)||edgeShortcut(e))return
 if(!e.metaKey&&!e.ctrlKey&&!e.altKey&&Object.hasOwn(trimKeys,e.key.toLowerCase())){e.preventDefault();return setTrimTool(trimKeys[e.key.toLowerCase()])}
 if(!e.metaKey&&!e.ctrlKey&&!e.altKey&&'vcsio'.includes(e.key.toLowerCase())&&e.key.length===1){
  e.preventDefault();return $('#'+({v:'selectMode',c:'razor',s:'snapMode',i:'markIn',o:'markOut'})[e.key.toLowerCase()]).click()
 }
 if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();return addEdit(e.shiftKey)}
 if(!e.metaKey&&!e.ctrlKey&&!e.altKey&&['ArrowUp','ArrowDown'].includes(e.key)){e.preventDefault();return jumpEdit(e.key==='ArrowUp'?-1:1)}
 if(mode==='multicam'&&!e.repeat&&/^[1-4]$/.test(e.key)&&!e.metaKey&&!e.ctrlKey&&!e.altKey){e.preventDefault();return take(+e.key-1)}
 if(e.target.closest('.clip')&&e.key==='Enter'){choose(e.target.closest('.lane').dataset.lane,+e.target.dataset.index);return}
 if(!e.metaKey&&!e.ctrlKey&&!e.altKey&&[',','.','Backspace','Delete'].includes(e.key)){e.preventDefault();return action(e.key===','?'insert':e.key==='.'?'overwrite':e.shiftKey?'ripple':'delete')}
 const code=(e.metaKey||e.ctrlKey)?(e.key.toLowerCase()==='z'?(e.shiftKey?'redo':'undo'):null):({' ':'play',ArrowLeft:'prev',ArrowRight:'next',Delete:'delete',Escape:document.body.classList.contains('expanded')?'full':null})[e.key]
 if(code){e.preventDefault();action(code)}
}
$('#files').onchange=async e=>{
 for(const f of e.target.files){
 if(/^Voice-[0-9]+[.]webm$/i.test(f.name)||f.type.startsWith('audio/')||/\.(wav|mp3|m4a|aac|flac|ogg|aiff)$/i.test(f.name)){
  try{await importSound(f);projects.remember(f);dirty=true}catch(err){toast(err.message)}
  continue
 }
 try{
 if(assets.has(f.name))throw Error('This filename is already in Project.')
 await readVideo(f);projects.remember(f)
 selectedAsset=f.name;loadSource(f.name);refreshAngles();place(f.name)
 }catch(e){toast(e.message)}
 }
 e.target.value=''
}
$('#srt').onchange=async e=>{
 if(!e.target.files[0])return
 let text=await e.target.files[0].text();e.target.value=''
 try{
 const stamp=s=>{const [h,m,t,ms]=s.split(/[:,.]/).map(Number);if(m>=60||t>=60)throw Error();return h*3600+m*60+t+ms/1000}
 const sub=text.trim().replace(/\r/g,'').split(/\n\s*\n/).map(block=>{
 const m=block.match(/^(?:\d+\n)?(\d+:\d\d:\d\d[,.]\d{3})\s+-->\s+(\d+:\d\d:\d\d[,.]\d{3})\n([\s\S]+)$/)
 if(!m||stamp(m[1])>=stamp(m[2])||stamp(m[2])>86400)throw Error()
 return base(m[3],stamp(m[1]),stamp(m[2]),true)})
 if(doc.locked.sub)return toast('Unlock captions first.')
 mark();doc.sub=sub;choose('sub',0)
 }catch{toast('Check the SRT cue text and timing (maximum 24 hours).')}
}
$('#json').onchange=async e=>{
 const file=e.target.files[0];e.target.value=''
 if(file)await loadProject(file)
}
function validateProject(d){
 if(d.cameras!==undefined&&(!Array.isArray(d.cameras)||!d.cameras.length||d.cameras.length>4||d.cameras.some(v=>!v||typeof v.file!=='string'||!Number.isFinite(v.offset)||Math.abs(v.offset)>86400)||new Set(d.cameras.map(v=>v.file)).size!==d.cameras.length))throw Error('Invalid camera setup')
 if(d.cameras?.some(v=>v.gainDb!==undefined&&(!Number.isInteger(v.gainDb)||v.gainDb< -48||v.gainDb>12)))throw Error('Invalid microphone gain')
 const m=d.cameraMix
 if(m&&(!d.cameras||!Array.isArray(m.files)||!m.files.every(n=>d.cameras.some(v=>v.file===n))||!Number.isFinite(m.level)||m.level<0||m.level>100||![0,40,80,160,320].includes(m.fadeMs??0)||!['follow','1','2','3','4'].includes(m.mode)))throw Error('Invalid camera mix')
 checkFormat(d)
 if(d.markers!==undefined&&(!Array.isArray(d.markers)||!d.markers.every(m=>m&&typeof m.name==='string'&&Number.isFinite(m.start)&&Number.isFinite(m.end)&&m.start>=0&&m.end>=m.start&&m.end<=86400)))throw Error('Invalid sequence markers.')
 if(d.upper===undefined)d.upper=[]
 if(!d.off||!d.locked||!['video','upper','a','b'].every(t=>Array.isArray(d[t]))||!tracksOf(d).every(t=>Array.isArray(d[t])&&d[t].every(c=>Number.isFinite(c.start)&&Number.isFinite(c.end)&&c.end>c.start&&c.start>=0&&c.end<=86400&&
 (isVideo(t)?assets.get(c.file)?.v&&['scale','brightness','contrast','saturation','offset'].every(k=>Number.isFinite(c[k])):t.length===1?assets.get(c.file)?.audio&&Number.isFinite(c.level):typeof c.text==='string'&&/^#[0-9a-f]{6}$/i.test(c.color)&&['y','size','tracking'].every(k=>Number.isFinite(c[k]))))))throw Error('Check project timing and reimport any missing media.')
 validateGraphics(d);validateSequence(d);checkMix(d);pairs(d);for(const t of pictureRows(d)){d[t].forEach(validateStack);validateMasks(d[t])}
}
waves.Pulse=[66, 63, 38, 46, 42, 34, 31, 24, 17, 15, 10, 6, 3, 4, 4, 37, 47, 37, 30, 24, 19, 18, 15, 12, 10, 8, 7, 6, 5, 5, 4, 77, 70, 54, 58, 50, 43, 33, 27, 23, 16, 11, 6, 3, 3, 3, 22, 46, 39, 32, 29, 23, 18, 15, 13, 11, 9, 8, 7, 6, 5, 4, 68, 64, 48, 47, 47, 39, 32, 26, 21, 16, 11, 6, 3, 2, 4, 4, 47, 43, 36, 27, 22, 18, 15, 13, 10, 10, 8, 7, 6, 5, 4, 76, 77, 71, 58, 57, 48, 38, 31, 23, 18, 13, 8, 6, 3, 3, 4, 43, 44, 36, 31, 25, 20, 16, 15, 12, 10, 8, 7, 6, 5, 4, 3, 73, 69, 57, 31, 37, 32, 24, 7, 16, 16, 13, 11, 8, 3, 3, 45, 44, 37, 31, 22, 20, 17, 15, 12, 10, 9, 7, 6, 5, 4, 3, 77, 71, 64, 38, 47, 43, 27, 12, 12, 14, 13, 12, 8, 5, 3, 16, 49, 38, 31, 27, 21, 17, 16, 13, 10, 9, 7, 6, 5, 4, 3, 72, 68, 56, 47, 36, 34, 28, 11, 9, 15, 14, 10, 10, 4, 4, 3, 45, 44, 30, 27, 23, 19, 16, 13, 12, 9, 8, 7, 6, 6, 5, 76, 78, 64, 58, 40, 47, 34, 21, 14, 17, 16, 17, 13, 11, 9, 8, 46, 42, 40, 33, 27, 25, 22, 21, 20, 18, 16, 19, 17, 15, 17, 18, 69, 63, 54, 41, 20, 11, 11, 12, 22, 17, 17, 13, 11, 9, 8, 40, 42, 38, 33, 25, 20, 17, 15, 23, 24, 18, 15, 12, 10, 8, 6, 76, 71, 61, 61, 43, 20, 13, 13, 20, 22, 18, 14, 11, 9, 8, 29, 47, 39, 35, 27, 24, 20, 16, 21, 24, 21, 16, 14, 11, 8, 7, 68, 62, 51, 53, 39, 15, 11, 10, 23, 21, 17, 14, 11, 10, 8, 7, 42, 42, 32, 25, 23, 19, 15, 12, 24, 21, 17, 14, 10, 9, 7, 74, 74, 75, 60, 56, 26, 13, 14, 18, 21, 18, 14, 14, 11, 8, 7, 49, 43, 33, 31, 25, 21, 17, 15, 24, 21, 18, 14, 12, 10, 8, 6, 71, 62, 49, 49, 28, 18, 25, 33, 33, 16, 19, 16, 13, 10, 6, 50, 44, 39, 30, 28, 21, 21, 15, 28, 25, 19, 16, 13, 9, 8, 7, 78, 70, 64, 51, 51, 18, 29, 28, 34, 18, 18, 18, 14, 11, 6, 15, 48, 41, 33, 26, 23, 20, 16, 27, 30, 19, 17, 13, 10, 9, 7, 72, 65, 54, 45, 43, 26, 19, 25, 34, 26, 18, 18, 14, 10, 7, 7, 48, 43, 37, 28, 23, 20, 16, 17, 32, 24, 17, 14, 11, 10, 9, 74, 79, 64, 48, 53, 39, 24, 30, 34, 25, 18, 20, 21, 15, 11, 11, 50, 42, 38, 34, 28, 30, 26, 25, 35, 33, 25, 22, 21, 19, 19, 21, 66, 64, 38, 48, 43, 34, 30, 26, 30, 23, 17, 12, 7, 7, 7, 38, 47, 38, 29, 24, 19, 19, 15, 26, 23, 19, 16, 12, 10, 9, 7, 78, 71, 52, 57, 48, 46, 32, 27, 31, 28, 21, 13, 10, 7, 6, 18, 45, 38, 33, 27, 23, 18, 15, 23, 24, 19, 15, 12, 11, 9, 7, 68, 65, 49, 46, 48, 40, 33, 27, 30, 27, 21, 14, 9, 7, 7, 6, 48, 45, 34, 29, 23, 18, 15, 13, 26, 23, 16, 14, 11, 9, 8, 73, 78, 73, 56, 59, 47, 37, 31, 26, 31, 24, 15, 11, 9, 7, 6, 46, 43, 37, 30, 25, 21, 17, 14, 24, 23, 18, 14, 12, 10, 8, 6, 73, 70, 58, 30, 38, 33, 25, 8, 27, 25, 20, 18, 13, 8, 6, 41, 43, 36, 30, 23, 19, 17, 15, 25, 23, 20, 14, 12, 11, 9, 7, 77, 68, 61, 41, 47, 42, 26, 12, 23, 26, 20, 20, 12, 9, 6, 18, 47, 40, 31, 28, 22, 18, 16, 21, 23, 18, 14, 11, 10, 8, 6, 72, 67, 55, 46, 36, 35, 28, 12, 24, 25, 24, 18, 15, 9, 8, 5, 41, 42, 31, 26, 23, 18, 15, 14, 25, 20, 17, 13, 12, 10, 9, 75, 77, 65, 56, 40, 48, 32, 20, 21, 27, 24, 24, 19, 15, 11, 10, 47, 47, 39, 33, 28, 26, 22, 19, 28, 26, 23, 20, 23, 16, 17, 19, 71, 61, 53, 37, 34, 35, 31, 17, 12, 13, 12, 8, 4, 7, 6, 40, 42, 36, 30, 25, 21, 17, 14, 12, 10, 9, 7, 6, 5, 4, 3, 76, 68, 65, 50, 45, 41, 33, 20, 13, 15, 14, 10, 4, 7, 6, 25, 42, 38, 29, 25, 21, 18, 14, 12, 10, 9, 7, 6, 5, 4, 3, 65, 69, 61, 46, 39, 36, 31, 25, 12, 13, 14, 10, 5, 6, 6, 5, 43, 41, 33, 30, 24, 19, 16, 14, 11, 9, 7, 6, 5, 4, 4, 76, 73, 70, 55, 45, 40, 36, 29, 13, 15, 15, 13, 8, 6, 7, 5, 41, 41, 35, 28, 23, 20, 16, 14, 12, 10, 8, 7, 6, 5, 4, 3, 69, 63, 54, 42, 21, 10, 11, 12, 12, 7, 10, 8, 7, 6, 4, 41, 44, 41, 33, 26, 21, 18, 15, 12, 10, 8, 8, 6, 5, 4, 3, 75, 74, 60, 58, 43, 19, 12, 13, 10, 10, 9, 7, 6, 5, 5, 23, 45, 41, 36, 27, 23, 19, 15, 13, 10, 10, 8, 7, 5, 4, 4, 68, 61, 50, 49, 36, 12, 9, 8, 10, 9, 8, 6, 4, 5, 4, 3, 18, 14, 11, 8, 6, 5, 4, 3, 2, 2, 1, 1, 1, 0, 0, 9, 11, 6, 4, 3, 2, 2, 1, 1, 1, 0, 0, 0, 0, 0, 0, 5, 5, 3, 2, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
const demoSounds=Object.keys(waves)
function loadExamples(names){
 for(const name of [...Object.keys(recordedBank),...soundStyles.slice(1)])if(names.has(cueName(name)))registerCue(name)
for(const n of demoNames)if(names.has(n)&&!assets.has(n))addVideo(n,'media/'+n+'.mp4','media/'+n+'.jpg')
for(const n of demoSounds)if(names.has(n)&&!assets.has(n)){const audio=new Audio(),url='media/'+n+(n==='Pulse'?'.mp3':'.m4a')
 audio.preload='auto';assets.set(n,{audio,length:n==='Pulse'?16:20})
 audio.onloadedmetadata=()=>sync(true)
 fetch(url).then(r=>{if(!r.ok)throw Error();return r.blob()}).then(blob=>{audio.src=URL.createObjectURL(blob)}).catch(()=>{audio.src=url})}
}
function refreshAngles(){
 samples.splice(0,samples.length,...(doc.cameras?.map(v=>v.file).filter(n=>assets.get(n)?.v)??[...assets].filter(([,a])=>a.v).map(([n])=>n).slice(0,4)))
 $('#angles').replaceChildren()
 samples.forEach((n,i)=>{
 const b=document.createElement('button')
 b.dataset.do='take';b.dataset.angle=i;b.title='Cut to camera '+(i+1)
 const v=assets.get(n).v;v.poster=assets.get(n).img
 const label=document.createElement('span');label.textContent=(i+1)+'   '+n
 b.append(v,label);$('#angles').append(b)
 })
}
function startDemo(){
 loadExamples(new Set([...demoNames.slice(0,4),'Pulse']))
 doc=demoProject()
 refreshAngles();selectedAsset=samples[0];loadSource(selectedAsset)
 setProjectName('Pulse');seek(0);draw()
}
$('#previewSize').onchange=()=>paint()
window.onresize=()=>{timeline();paint()}
draw();seek(time)


initProxies();initDesk();installTrimTools()
canvas.addEventListener('pointerdown',dragNode)

// Compare 10 ms energy envelopes. A positive lag skips lead-in on camera B.
function cameraLag(a,b){
 const scores=[],min=Math.max(100,Math.ceil(Math.min(a.length,b.length)*.55))
 let best=null
 for(let lag=Math.max(-3000,min-a.length);lag<=Math.min(3000,b.length-min);lag++){
  const start=Math.max(0,-lag),end=Math.min(a.length,b.length-lag),n=end-start
  let x=0,y=0,xx=0,yy=0,xy=0
  for(let i=start;i<end;i++){
   const u=a[i],v=b[i+lag]
   x+=u;y+=v;xx+=u*u;yy+=v*v;xy+=u*v
  }
  const scale=Math.sqrt((xx-x*x/n)*(yy-y*y/n))
  if(!(scale>1e-6))continue
  const score=(xy-x*y/n)/scale
  scores.push({lag,score})
  if(!best||score>best.score)best={lag,score}
 }
 if(!best||best.score<.6||scores.some(s=>Math.abs(s.lag-best.lag)>8&&s.score>best.score-.06))return null
 return best.lag/100
}
async function cameraEnergy(name){
 const a=assets.get(name)
 if(!a?.original||a.length>600||a.original.size>512*1024*1024)throw Error('Use a local clip under 10 minutes and 512 MB.')
 const audio=await new OfflineAudioContext(1,1,16000).decodeAudioData(await a.original.arrayBuffer())
 const data=audio.getChannelData(0)
 return Float64Array.from({length:Math.min(6000,Math.floor(data.length/160))},(_,i)=>{
  let sum=0
  for(let j=i*160;j<(i+1)*160;j++)sum+=data[j]**2
  return Math.sqrt(sum/160)
 })
}
function cameraOffset(name){return doc.cameras?.find(v=>v.file===name)?.offset||0}
function cameraSetup(){
 if(recording||delivering)return
 stop()
 const project=doc,fps=seqFPS(),names=[...assets].filter(([,a])=>a.v).map(([name])=>name)
 popup('Multicam setup','<p>1–4 cut · Shift+1–4 replace the entire current shot · [ and ] roll the nearest cut while paused (Shift for five frames).</p><p>Camera 1 is the audio reference. Positive offsets skip source frames. Changes affect future cuts only.</p><div id="camRows"></div><label>Camera audio <select id="camAudio"><option value="off">Timeline only</option><option value="follow">Follow V1 cuts</option><option value="1">Camera 1</option><option value="2">Camera 2</option><option value="3">Camera 3</option><option value="4">Camera 4</option></select></label> <label>Level <input id="camLevel" type="number" min="0" max="100" style="width:60px"> %</label><label>Crossfade <select id="micFade"><option value="0">Off</option><option value="40">40 ms</option><option value="80">80 ms</option><option value="160">160 ms</option><option value="320">320 ms</option></select></label><p>Mixed into A1 alongside existing audio. Follow uses normal-speed shots from the cameras above. A fixed camera uses its sync offset across the sequence.</p><p id="camStatus" role="status">Compare the first minute of shared camera audio. </p><div class="row"><button id="alignCams">Sync by audio</button><i class="grow"></i><button id="saveCams">Apply</button></div>')
 const rows=Array.from({length:4},(_,i)=>{
  const row=document.createElement('label')
  row.style.cssText='display:grid;grid-template-columns:30px minmax(0,1fr) 64px 42px 62px 22px;gap:8px;align-items:center;margin:10px 0'
  row.innerHTML='C'+(i+1)+'<select aria-label="Camera '+(i+1)+'"></select><input aria-label="Camera '+(i+1)+' offset" type="number" step="1" style="width:100%">frames<input aria-label="Camera '+(i+1)+' gain" type="number" min="-48" max="12" step="1" style="width:100%">dB'
  const select=row.querySelector('select'),input=row.querySelector('input')
  select.add(new Option('Unused',''))
  for(const name of names)select.add(new Option(name,name))
  select.value=samples[i]||'';input.value=Math.round(cameraOffset(select.value)*fps)
  const gain=row.querySelectorAll('input')[1]
  const setGain=()=>gain.value=doc.cameras?.find(v=>v.file===select.value)?.gainDb??0
  setGain()
  select.onchange=()=>{input.value=Math.round(cameraOffset(select.value)*fps);setGain()}
  $('#camRows').append(row)
  return {select,input,gain}
 })
 const audioChoice=$('#camAudio'),level=$('#camLevel')
 audioChoice.value=doc.cameraMix?.mode||'off'
 level.value=doc.cameraMix?.level??100
 const fade=$('#micFade')
 fade.value=doc.cameraMix?.fadeMs??0
 audioChoice.onchange=()=>{level.disabled=audioChoice.value==='off';fade.disabled=audioChoice.value!=='follow'}
 audioChoice.onchange()
 const status=$('#camStatus'),save=$('#saveCams'),align=$('#alignCams')
 function read(){
  const list=rows.filter(r=>r.select.value)
  if(!list.length||list.some((r,i)=>r!==rows[i])||new Set(list.map(r=>r.select.value)).size!==list.length)throw Error('Choose distinct cameras starting at C1, without gaps.')
  if(list.some(r=>!r.gain.checkValidity()||!Number.isInteger(r.gain.valueAsNumber)))throw Error('Set camera gain between −48 and +12 dB.')
  if(list.some(r=>!Number.isInteger(r.input.valueAsNumber)||Math.abs(r.input.valueAsNumber)>fps*86400))throw Error('Enter whole frame offsets within 24 hours.')
  return list
 }
 align.onclick=async()=>{
  try{
   const list=read()
   if(list.length<2)throw Error('Select at least two cameras.')
   save.disabled=align.disabled=true
   rows.forEach(r=>r.gain.disabled=r.input.disabled=r.select.disabled=true)
   status.textContent='Reading reference audio…'
   const ref=await cameraEnergy(list[0].select.value),notes=[]
   for(const [i,r] of list.entries()){
    if(!i)continue
    if(!status.isConnected||!dialog.open)return
    try{
     const lag=cameraLag(ref,await cameraEnergy(r.select.value))
     if(lag===null)throw Error()
     r.input.value=list[0].input.valueAsNumber+Math.round(lag*fps)
     notes.push('C'+(i+1)+' aligned')
    }catch{notes.push('C'+(i+1)+' unchanged — check manually')}
   }
   status.textContent=notes.join(' · ')
  }catch(e){status.textContent='Sync unavailable. '+e.message}
  finally{save.disabled=align.disabled=false;rows.forEach(r=>r.gain.disabled=r.input.disabled=r.select.disabled=false)}
 }
 save.onclick=async()=>{
  if(project!==doc||recording||delivering)return
  try{
   const list=read().map(r=>({file:r.select.value,offset:r.input.valueAsNumber/fps,gainDb:r.gain.valueAsNumber}))
   const mode=audioChoice.value
   let mix
   if(mode!=='off'){
    if(!level.checkValidity()||!Number.isFinite(level.valueAsNumber))throw Error('Enter a level from 0 to 100%.')
    const sources=mode==='follow'?list:[list[Number(mode)-1]]
    if(!sources[0])throw Error('Choose an assigned camera.')
    mix={mode,fadeMs:Number(fade.value),level:level.valueAsNumber,files:[]}
    save.disabled=align.disabled=audioChoice.disabled=fade.disabled=level.disabled=true
    rows.forEach(r=>r.gain.disabled=r.input.disabled=r.select.disabled=true)
    for(const source of sources){
     status.textContent='Checking audio in '+source.file+'…'
     try{await cameraEnergy(source.file);mix.files.push(source.file)}catch{}
     if(doc!==project||!dialog.open||!status.isConnected)return
    }
    if(!mix.files.length)throw Error('No decodable camera audio. Use local clips under 10 minutes and 512 MB.')
    if(mix.files.length<sources.length)toast('Some angles have no usable camera audio and will be silent.')
   }
   mark();doc.cameras=list
   if(mix)doc.cameraMix=mix
   else delete doc.cameraMix
   dialog.close();refreshAngles();sync(true);paint()
  }catch(e){status.textContent=e.message}
  finally{
   save.disabled=align.disabled=audioChoice.disabled=false
   audioChoice.onchange()
   rows.forEach(r=>r.gain.disabled=r.input.disabled=r.select.disabled=false)
  }
 }
}
const setupCameraButton=document.createElement('button')
setupCameraButton.className='mini';setupCameraButton.textContent='Camera setup';setupCameraButton.onclick=cameraSetup
$('#switcher .bar').append(setupCameraButton)

// Camera edits are planned in sequence time and committed in one history step.
function cameraEditPlan(row,edit,fps,media){
 const frame=1/fps,eps=1e-6
 function check(c){
  if(!c||c.link||c.nest||retimed(c)||c.stabilizer||c.focusPath||!media(c.file))throw Error('Use online, unlinked camera shots at normal speed without source tracking.')
 }
 function fit(c){
  const src=media(c.file)
  if(c.end-c.start<frame-eps)throw Error('Leave at least one frame per shot.')
  if(!src||!(c.offset>=-eps&&c.offset+c.end-c.start<=src.length+eps))throw Error('Not enough synchronized camera footage.')
  c.offset=Math.max(0,c.offset)
  return c
 }
 if(edit.slide!==undefined){
  const {index,slide}=edit
  if(!Number.isInteger(slide)||!slide)throw Error('Choose a nonzero frame shift.')
  const [a,b,c]=[row[index-1],row[index],row[index+1]]
  if(!a||!c||Math.abs(a.end-b.start)>eps||Math.abs(b.end-c.start)>eps)throw Error('Slide a shot between two adjacent camera shots.')
  // Reconstruct aligned cuts from integer frames so 1.6 + .1 cannot
  // retain the outgoing angle for one extra frame at t = 51 / 30.
  const shift=t=>Math.abs(t*fps-Math.round(t*fps))<eps?(Math.round(t*fps)+slide)/fps:t+slide/fps
  const next=row.slice()
  for(const [j,clip] of [a,b,c].entries()){
   check(clip)
   const start=j?shift(clip.start):clip.start,end=j<2?shift(clip.end):clip.end
   // Keep the original sync relationship and incoming transition on each angle.
   const part=fragment(structuredClone(clip),start,end)
   next[index-1+j]=fit({...structuredClone(clip),...part})
  }
  return next
 }
 const {start,end,file}=edit,target=media(file)
 if(!target||!Number.isFinite(start)||!Number.isFinite(end)||start<0||end-start<frame-eps)throw Error('Choose a valid camera range.')
 let cursor=start,changed=false
 const next=row.flatMap(c=>{
  if(c.end<=start+eps||c.start>=end-eps)return [c]
  check(c)
  const lo=Math.max(c.start,start),hi=Math.min(c.end,end)
  if(Math.abs(lo-cursor)>eps)throw Error('The range crosses a gap on V1.')
  cursor=hi
  if(c.file===file&&Math.abs((c.offset||0)-c.start-target.offset)<eps)return [c]
  changed=true
  const parts=[]
  if(lo>c.start+eps)parts.push(fit(fragment(structuredClone(c),c.start,lo)))
  const replacement=fragment(structuredClone(c),lo,hi)
  parts.push(fit({...replacement,file,offset:lo+target.offset}))
  if(hi<c.end-eps)parts.push(fit(fragment(structuredClone(c),hi,c.end)))
  return parts
 })
 if(Math.abs(cursor-end)>eps)throw Error('The range must be covered by V1.')
 if(!changed)throw Error('That angle is already in sync across this range.')
 return next
}
function cameraEditDialog(){
 if(mode!=='multicam'||recording||delivering)return
 stop()
 const c=at('video'),fps=seqFPS(),project=doc
 if(!c)return toast('Place the playhead inside a V1 shot.')
 const index=doc.video.indexOf(c),frame=t=>Math.round(t*fps)
 popup('Edit camera cuts',`<p>Replace a V1 range with a synchronized angle. Existing cuts and grades stay in place.</p>
 <label>Camera <select id="rangeCamera"></select></label>
 <p><label>Range <select id="cameraMarks"></select></label></p>
 <div class="row"><label>In frame <input id="cameraIn" type="number" min="0" style="width:80px"></label>
 <label>Out frame <input id="cameraOut" type="number" min="1" style="width:80px"></label></div>
 <p id="cameraTimes"></p><button class="mini" id="cameraReplace">Replace range</button><hr>
 <p>Slide the current shot and both cuts together. Camera sync and shot duration stay fixed.</p>
 <div class="row"><label>Frames <input type="number" id="cameraDelta" value="1" style="width:75px"></label><button class="mini" id="cameraSlide">Slide shot</button></div>
 <p id="cameraNotice" role="status"></p>`)
 const angle=$('#rangeCamera'),ranges=$('#cameraMarks'),a=$('#cameraIn'),b=$('#cameraOut'),notice=$('#cameraNotice')
 samples.forEach((name,i)=>angle.add(new Option((i+1)+' · '+name,name)))
 angle.value=samples.find(name=>name!==c.file)||c.file
 const options=[{name:'Current shot',start:c.start,end:c.end},{name:'Playhead to shot end',start:time,end:c.end},...(doc.markers||[]).filter(m=>m.end>m.start)]
 options.forEach((m,i)=>ranges.add(new Option(m.name,String(i))))
 const update=()=>{$('#cameraTimes').textContent=[a,b].every(el=>el.value&&el.checkValidity())?tc(+a.value/fps)+' – '+tc(+b.value/fps)+' · Out excluded':''}
 ranges.onchange=()=>{const m=options[ranges.selectedIndex];a.value=frame(m.start);b.value=frame(m.end);update()}
 a.oninput=b.oninput=update;ranges.onchange()
 const media=name=>{
  const asset=assets.get(name)
  return samples.includes(name)&&asset?.v&&!asset.offline?{length:asset.length,offset:cameraOffset(name)}:null
 }
 function commit(edit){
  try{
   if(doc!==project||doc.video[index]!==c||doc.locked.video||doc.off.video||outputTrack()!=='video'||playing||recording||delivering)throw Error('Check V1 visibility and lock, then reopen camera edits.')
   const video=cameraEditPlan(doc.video,edit,fps,media)
   const next=planRows({video})
   validateProject(next)
   const point=edit.start??video[index].start
   mark();doc=next;lane='video';idx=video.findIndex(s=>s.start<=point+1e-6&&s.end>point+1e-6)
   dialog.close();seek(point);draw()
  }catch(e){notice.textContent=e.message}
 }
 $('#cameraReplace').onclick=()=>{
  if(![a,b].every(el=>Number.isInteger(el.valueAsNumber)))return notice.textContent='Enter whole frame numbers.'
  commit({start:+a.value/fps,end:+b.value/fps,file:angle.value})
 }
 $('#cameraSlide').onclick=()=>commit({index,slide:$('#cameraDelta').valueAsNumber})
}
const cameraEditButton=document.createElement('button')
cameraEditButton.className='mini';cameraEditButton.textContent='Edit cuts…';cameraEditButton.onclick=cameraEditDialog
$('#switcher .foot').lastElementChild.replaceWith(cameraEditButton)
