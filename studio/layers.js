'use strict'
const blendGroups={
 Basic:['Normal','Darken','Lighten'],
 Darkening:['Multiply','Color Burn'],
 Lightening:['Screen','Color Dodge','Linear Dodge'],
 Contrast:['Overlay','Soft Light','Hard Light'],
 Comparison:['Difference','Exclusion'],
 Component:['Hue','Saturation','Color','Luminosity']
}
const blendOps=new Map(Object.values(blendGroups).flat().map(name=>[name,name==='Normal'?'source-over':name==='Linear Dodge'?'lighter':name.toLowerCase().replaceAll(' ','-')]))
function checkLayer(c){
 const m=c.trackMatte
 if(m!==undefined&&(!m||!pictureIDs.slice(1).includes(m.track)||!['Alpha','Luma'].includes(m.channel)||typeof m.invert!=='boolean'))throw Error('Invalid track matte')
 if(c.blendMode!==undefined&&!blendOps.has(c.blendMode)||c.layerOpacity!==undefined&&(!Number.isInteger(c.layerOpacity)||c.layerOpacity<0||c.layerOpacity>100))throw Error('Invalid layer blend')
}
const layerPool=new Map(),layerBase=document.createElement('canvas')
let lowerLayers=[],transparentLayer=false
// Only upward references participate, so moving a clip cannot create a cycle.
function matteSource(c,t){
 const src=c?.trackMatte?.track
 return src&&pictureIDs.indexOf(src)>pictureIDs.indexOf(t)?src:null
}
function matteRoutes(){
 const sources=new Set(),targets=new Map()
 for(const t of pictureIDs){
  if(!doc[t]||doc.off[t]||sources.has(t))continue
  const src=matteSource(activeShot(t),t)
  if(src){sources.add(src);targets.set(t,src)}
 }
 return {sources,targets}
}
function programTrack(){
 const {sources}=matteRoutes()
 return pictureRows().reverse().find(t=>!sources.has(t)&&!doc.off[t]&&at(t))||'video'
}
function needsBelow(c){
 return c&&((c.layerOpacity??100)<100||c.blendMode&&c.blendMode!=='Normal'||c.scale<100||c.anim?.some(k=>k.alpha<100||k.zoom<100||k.x||k.y||k.angle)||c.cutout?.under&&c.cutout.mode!=='Off')
}
function layerVideo(t){
 if(!layerPool.has(t)){
  const v=document.createElement('video')
  v.muted=true;v.playsInline=true
  v.onloadedmetadata=()=>{if(!delivering&&layerPool.get(t)===v)syncPlate(true)}
  v.onseeked=v.onloadeddata=()=>{if(!delivering&&!playing&&layerPool.get(t)===v)paint()}
  layerPool.set(t,v)
 }
 return layerPool.get(t)
}
let matteInputs=new Map()
function syncPlate(force){
 const top=outputTrack(),layers=[],routes=matteRoutes(),inputs=new Map()
 const visible=[]
 let above=activeShot(top)
 if(above&&!doc.off[top])visible.push(top)
 for(let i=pictureIDs.indexOf(top)-1;i>=0&&(needsBelow(above)||routes.targets.has(visible.at(-1)));i--){
  const t=pictureIDs[i]
  if(!doc[t]||doc.off[t]||routes.sources.has(t))continue
  const c=activeShot(t)
  if(!c)continue
  above=c;visible.push(t)
 }
 const requested=new Set(visible.slice(1))
 for(const t of visible){
  const src=routes.targets.get(t)
  if(src&&doc[src]&&activeShot(src))requested.add(src)
 }
 for(const t of requested){
  const c=activeShot(t)
  const v=layerVideo(t),url=assets.get(c.file)?.src
  if(!url){if(delivering)throw Error('Missing layer media');continue}
  if(routes.sources.has(t))inputs.set(t,{t,c,v})
  else layers.unshift({t,c,v})
  if(v.getAttribute('src')!==url){v.pause();v.src=url;continue}
  if(!v.readyState)continue
  const raw=sourceAt(c,time-c.start)
  const local=retimed(c)?clamp(raw,0,Math.max(0,v.duration-1/30)):raw%v.duration
  const target=force?Math.min(local+.0001,Math.max(0,v.duration-.0001)):local
  if(Math.abs(v.currentTime-target)>(force?.00001:.09))v.currentTime=target
  v.playbackRate=motionAt(c,(time-c.start)*30).speed/100
  if(playing&&!delivering)v.play().catch(()=>{});else v.pause()
 }
 lowerLayers=layers;matteInputs=inputs
 for(const [t,v] of layerPool)if(!requested.has(t)){
  layerPool.delete(t);v.pause();v.removeAttribute('src');v.load()
 }
}
async function waitLayers(cancelled){
 const until=performance.now()+15000
 const wait=async ready=>{
  while(![...lowerLayers,...matteInputs.values()].every(({v})=>ready(v))){
   if(cancelled())throw Error('Cancelled')
   if(performance.now()>until||[...lowerLayers,...matteInputs.values()].some(({v})=>v.error))throw Error('Background unavailable at '+tc(time))
   await new Promise(ok=>setTimeout(ok,5))
  }
 }
 syncPlate(true)
 if(!lowerLayers.length&&!matteInputs.size)return
 await wait(v=>v.readyState>=1)
 syncPlate(true)
 await wait(v=>!v.seeking&&v.readyState>=2)
}
const matteSurface=document.createElement('canvas')
function lumaAlpha(d){
 for(let i=0;i<d.length;i+=4)d[i+3]*=(.2126*d[i]+.7152*d[i+1]+.0722*d[i+2])/255
}
function prepareMatte(src,channel,w,h){
 if(matteSurface.width!==w||matteSurface.height!==h){matteSurface.width=w;matteSurface.height=h}
 const g=matteSurface.getContext('2d',{willReadFrequently:true})
 g.clearRect(0,0,w,h)
 const input=matteInputs.get(src)
 if(!input||input.v.readyState<2)return
 const {c,v}=input
 ctx.clearRect(0,0,w,h);transparentLayer=true
 try{picture(c,v,w,h)}finally{transparentLayer=false}
 g.save();g.globalAlpha=(c.layerOpacity??100)*motionAt(c,(time-c.start)*30).alpha/10000
 g.drawImage(canvas,0,0);g.restore()
 if(channel==='Luma'){
  const pixels=g.getImageData(0,0,w,h)
  lumaAlpha(pixels.data);g.putImageData(pixels,0,0)
 }
}
function paintStack(c,pic,w,h){
 const special=mode==='effects'&&(cutPreview||cutTool)&&!delivering&&!recording
 if(special||!c.trackMatte&&!lowerLayers.length&&(c.layerOpacity??100)===100)return gradedPicture(c,pic,w,h)
 if(layerBase.width!==w||layerBase.height!==h){layerBase.width=w;layerBase.height=h}
 const base=layerBase.getContext('2d')
 base.fillStyle='#000';base.fillRect(0,0,w,h)
 let hasBase=false
 function add(clip,image,top,t){
  const src=matteSource(clip,t)
  if(src)prepareMatte(src,clip.trackMatte.channel,w,h)
  transparentLayer=hasBase
  ctx.clearRect(0,0,w,h)
  if(!hasBase){ctx.fillStyle='#090a0c';ctx.fillRect(0,0,w,h)}
  try{
   if(top)gradedPicture(clip,image,w,h)
   else picture(clip,image,w,h)
  }finally{transparentLayer=false}
  if(src){
   ctx.save();ctx.globalCompositeOperation=clip.trackMatte.invert?'destination-out':'destination-in'
   ctx.drawImage(matteSurface,0,0);ctx.restore()
  }
  base.save()
  base.globalCompositeOperation=hasBase?blendOps.get(clip.blendMode)||'source-over':'source-over'
  const alpha=hasBase?motionAt(clip,(time-clip.start)*30).alpha:100
  base.globalAlpha=(clip.layerOpacity??100)*alpha/10000
  base.drawImage(canvas,0,0);base.restore()
  hasBase=true
 }
 for(const {c:clip,v,t} of lowerLayers)if(v.readyState>=2)add(clip,v,false,t)
 add(c,pic,true,outputTrack())
 ctx.drawImage(layerBase,0,0)
}
function clipBlendPanel(root,c){
 if(!isVideo(lane))return
 const box=document.createElement('div')
 box.className='group'
 box.innerHTML='<div class="row"><b>Compositing</b><i class="grow"></i><button class="mini" id="resetLayer">Reset</button></div><div class="row"><span style="white-space:nowrap">Blend mode</span><select style="min-width:0;flex:1" id="layerMode" aria-label="Blend mode">'+Object.entries(blendGroups).map(([k,a])=>'<optgroup label="'+k+'">'+a.map(s=>'<option>'+s+'</option>').join('')+'</optgroup>').join('')+'</select></div><label><span>Opacity</span><input id="layerAmount" aria-label="Layer opacity" type="range" min="0" max="100"><output></output></label>'
 const higher=pictureRows().filter(t=>pictureIDs.indexOf(t)>pictureIDs.indexOf(lane))
 const options=higher.map(t=>'<option value="'+t+'">'+trackName(t)+'</option>').join('')
 box.insertAdjacentHTML('beforeend','<div class="row"><span style="white-space:nowrap">Track Matte</span><select id="matteTrack" aria-label="Matte track" style="min-width:0;flex:1"><option value="">None</option>'+options+'</select></div><div id="matteOptions"><div class="row"><select id="matteChannel" aria-label="Matte channel" style="min-width:0;flex:1"><option>Alpha</option><option>Luma</option></select><button class="mini" id="invertMatte" aria-pressed="false">Invert</button></div><small class="muted" id="matteStatus"></small></div>')
 root.prepend(box)
 const source=$('#matteTrack'),channel=$('#matteChannel'),invert=$('#invertMatte')
 function assignMatte(track,type,reverse){
  if(locked())return refresh()
  stop();mark()
  if(track)c.trackMatte={track,channel:type,invert:reverse}
  else delete c.trackMatte
  sync(true);refresh();paint()
 }
 source.onchange=()=>assignMatte(source.value,c.trackMatte?.channel||'Alpha',c.trackMatte?.invert||false)
 channel.onchange=()=>assignMatte(source.value,channel.value,c.trackMatte.invert)
 invert.onclick=()=>assignMatte(source.value,channel.value,!c.trackMatte.invert)
 const menu=$('#layerMode'),slider=$('#layerAmount')
 const locked=()=>doc.locked[lane]||selected()!==c||recording||delivering
 function refresh(){
  const m=c.trackMatte
  if(m&&!higher.includes(m.track)&&![...source.options].some(o=>o.value===m.track))source.add(new Option(trackName(m.track)+' unavailable',m.track))
  source.value=m?.track||'';channel.value=m?.channel||'Alpha'
  $('#matteOptions').hidden=!m
  invert.setAttribute('aria-pressed',String(!!m?.invert));invert.textContent=m?.invert?'✓ Inverted':'Invert'
  $('#matteStatus').textContent=m?(higher.includes(m.track)?trackName(m.track)+' supplies the matte only.':'Choose a track above this clip.'):''
  menu.value=c.blendMode??'Normal';slider.value=c.layerOpacity??100
  slider.nextSibling.textContent=slider.value+'%'
  for(const el of box.querySelectorAll('input,select,button'))el.disabled=!!locked()
  source.disabled=!!locked()||!higher.length&&!m
 }
 let moving=false
 function apply(reset){
  if(locked())return refresh()
  if(!moving){stop();mark()}
  if(reset||menu.value==='Normal')delete c.blendMode
  else c.blendMode=menu.value
  if(reset||+slider.value===100)delete c.layerOpacity
  else c.layerOpacity=+slider.value
  if(reset)delete c.trackMatte
  refresh();sync(true);paint()
 }
 menu.onchange=()=>apply(false)
 slider.oninput=()=>{apply(false);moving=!locked()}
 slider.onchange=slider.onblur=()=>moving=false
 $('#resetLayer').onclick=()=>apply(true)
 refresh()
}
