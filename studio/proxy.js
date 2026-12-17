'use strict'
const previewCache=new Map(),proxyPlayers=new Map()
let proxyEnabled=false,proxyBatch=null,proxyMessage=''
function releasePlayer(a){
 const v=proxyPlayers.get(a)
 if(!v)return
 proxyPlayers.delete(a);v.onseeked=v.onloadeddata=v.onloadedmetadata=v.onerror=null
 v.pause();v.removeAttribute('src');v.load()
}
function dropPreview(a){
 releasePlayer(a)
 const entry=previewCache.get(a)
 if(entry)URL.revokeObjectURL(entry.url)
 previewCache.delete(a)
}
function usePreview(a){
 return proxyEnabled&&!delivering&&!recording&&mode!=='multicam'&&mode!=='proof'&&previewCache.has(a)
}
function programVideo(a){
 if(!usePreview(a))return a.v
 if(proxyPlayers.has(a))return proxyPlayers.get(a)
 while(proxyPlayers.size>=2)releasePlayer(proxyPlayers.keys().next().value)
 const v=document.createElement('video')
 proxyPlayers.set(a,v)
 v.muted=true;v.playsInline=true
 v.onloadedmetadata=()=>{if(usePreview(a)&&assets.get(activeShot()?.file)===a)sync(true)}
 v.onloadeddata=v.onseeked=()=>{if(!delivering&&!playing)paint()}
 v.onerror=()=>{dropPreview(a);sync(true);paint();toast('Proxy unavailable. Using original.')}
 v.src=previewCache.get(a).url
 return v
}
function proxyStatus(a){
 const b=document.getElementById('proxyToggle')
 if(!b)return
 const live=!!(a&&usePreview(a))
 if(b.getAttribute('aria-pressed')!==String(proxyEnabled))b.setAttribute('aria-pressed',String(proxyEnabled))
 b.classList.toggle('live',live)
 const text=live?'Proxy':proxyEnabled?'Original':'Proxies'
 if(b.textContent!==text)b.textContent=text
}
function previewBytes(){let n=0;for(const item of previewCache.values())n+=item.size;return n}
async function makePreview(a,task){
 const api=window.studioDesktop
 const file=a.original||await (await fetch(a.src)).blob()
 if(task.cancel)return
 if(file.size>8*1024**3)throw Error('Source over 8 GB')
 await api.proxyStart()
 try{
  for(let pos=0;pos<file.size;pos+=4194304){
   if(task.cancel)return
   await api.proxyAppend(new Uint8Array(await file.slice(pos,pos+4194304).arrayBuffer()))
  }
  if(task.cancel)return
  const bytes=await api.proxyFinish()
  if(task.cancel)return
  if(previewBytes()+bytes.length>512*1024**2)throw Error('Session cache full')
  const url=URL.createObjectURL(new Blob([bytes],{type:'video/mp4'}))
  const probe=document.createElement('video')
  try{
   await new Promise((resolve,reject)=>{
    probe.onloadeddata=resolve;probe.onerror=()=>reject(Error('Decoder failed'));probe.src=url
   })
   if(task.cancel||Math.abs(probe.duration-a.length)>.15)throw Error('Timing mismatch')
   previewCache.set(a,{url,size:bytes.length,width:probe.videoWidth,height:probe.videoHeight})
  }catch(e){URL.revokeObjectURL(url);throw e}
  finally{probe.removeAttribute('src');probe.load()}
 }finally{await api.proxyCancel()}
}
async function buildProxies(entries){
 if(proxyBatch||delivering||recording)return
 const task=proxyBatch={cancel:false}
 let ok=0,failed=0,reason=''
 try{
  for(const [name,a] of entries){
   if(task.cancel)break
   if(!a?.v||previewCache.has(a))continue
   proxyMessage=(ok+failed+1)+' / '+entries.length+' · '+name
   updateProxies()
   try{await makePreview(a,task);if(!task.cancel)ok++}
   catch(e){if(!task.cancel){failed++;reason=e.message.includes('cache full')?'Cache full':name}}
   if(reason==='Cache full')break
  }
 }finally{
  proxyBatch=null
  proxyMessage=(task.cancel?'Cancelled · ':'')+ok+' created'+(failed?' · '+failed+' failed · '+reason:'')
  if(ok)proxyEnabled=true
  updateProxies();bin()
  if(!delivering&&!recording){sync(true);paint()}
 }
}
function updateProxies(){
 const box=document.getElementById('proxyBox')
 if(!box)return
 const a=assets.get(selectedAsset),item=previewCache.get(a)
 box.querySelector('strong').textContent=a?.v?selectedAsset:'Select a video in Project'
 box.querySelector('small').textContent=(item?item.width+' × '+item.height+' · ':'')+previewCache.size+' ready · '+(previewBytes()/1048576).toFixed(1)+' / 512 MB'
 box.querySelector('output').textContent=proxyMessage
 const busy=!!proxyBatch||!!delivering||!!recording
 $('#proxyOne').disabled=busy||!a?.v||!!item
 $('#proxyAll').disabled=busy
 $('#proxyClear').disabled=busy||!previewCache.size
 $('#proxyStop').hidden=!proxyBatch
 $('#proxyUse').checked=proxyEnabled
}
function initProxies(){
 if(!window.studioDesktop?.proxyStart)return
 const bar=document.createElement('div');bar.id='proxyTools'
 bar.innerHTML='<button id="proxyToggle" title="Toggle video proxies">Proxies</button><button id="proxyMenu" title="Manage proxies" aria-label="Manage proxies">⌄</button>'
 $('#previewSize').before(bar)
 const box=document.createElement('section');box.id='proxyBox';box.hidden=true
 box.innerHTML='<b>Video proxies</b><label><input id="proxyUse" type="checkbox"> Use proxies for playback</label><strong></strong><div class="row"><button id="proxyOne">Create selected</button><button id="proxyAll">Create all</button></div><small></small><output role="status"></output><div class="row"><button id="proxyStop">Cancel</button><button id="proxyClear">Clear cache</button></div><p>640 px long edge · This session only<br>Exports always use original media.</p>'
 document.body.append(box)
 function toggle(on){proxyEnabled=on;updateProxies();if(!delivering&&!recording){sync(true);paint()}}
 function open(){
  updateProxies();box.hidden=false
  const r=bar.getBoundingClientRect()
  box.style.left=Math.max(4,Math.min(innerWidth-282,r.right-266))+'px'
  box.style.top=Math.max(4,Math.min(innerHeight-310,r.bottom+5))+'px'
 }
 $('#proxyMenu').onclick=()=>{if(box.hidden)open();else box.hidden=true}
 $('#proxyToggle').onclick=()=>previewCache.size?toggle(!proxyEnabled):open()
 $('#proxyUse').onchange=e=>toggle(e.target.checked)
 $('#proxyOne').onclick=()=>buildProxies([[selectedAsset,assets.get(selectedAsset)]])
 $('#proxyAll').onclick=()=>buildProxies([...assets].filter(([,a])=>a.v&&!previewCache.has(a)))
 $('#proxyStop').onclick=()=>{if(proxyBatch){proxyBatch.cancel=true;window.studioDesktop.proxyCancel()}}
 $('#proxyClear').onclick=()=>{for(const a of previewCache.keys())dropPreview(a);proxyMessage='';toggle(false);bin()}
 document.addEventListener('pointerdown',e=>{if(!box.contains(e.target)&&!bar.contains(e.target))box.hidden=true},true)
 document.addEventListener('keydown',e=>{if(e.key==='Escape')box.hidden=true})
}
