'use strict'

const fadeStyles=['Off','Equal power','Linear']
function cutAudioPanel(root,c,prev){
 const box=document.createElement('details')
 box.className='cutAudio'
 box.innerHTML='<summary>Transition audio</summary><label>Audio track<select id="cutTrack"></select></label><label>Crossfade<select id="cutFade"></select></label><label>Sound<select id="cutSound"></select></label><label>Sound level<input type="range" min="-48" max="0" id="cutDb"><output></output></label><small></small>'
 root.querySelector('.cutAlign').after(box)
 const track=box.querySelector('#cutTrack'),fade=box.querySelector('#cutFade'),fx=box.querySelector('#cutSound'),gain=box.querySelector('input')
 for(const t of soundRows())track.add(new Option(trackName(t),t))
 for(const v of soundStyles)fx.add(new Option(v,v))
 for(const v of fadeStyles)fade.add(new Option(v,v))
 track.value=c.cutTrack||'a';fade.value=c.cutFade||'Off';fx.value=c.cutSound||'Off';gain.value=c.cutDb??-12
 const allowed=()=>prev&&c.transition&&!recording&&!delivering&&!doc.locked[lane]&&selected()===c
 function refresh(){
  for(const el of [track,fade,fx,gain])el.disabled=!allowed()
  gain.disabled||=fx.value==='Off'
  gain.nextElementSibling.textContent=gain.value+' dB'
  const plan=audioPlan()
  box.querySelector('small').textContent=!c.transition?'Choose a video transition first.':
   !track.value?'Select an available audio track.':
   fade.value==='Off'?'Sound follows the video transition.':
   plan.fades.has(c)?Math.round(plan.fades.get(c)*seqFPS())+' frames of overlap on '+trackName(track.value):
   'Join two audio clips at the video cut. Leave extra source audio on either side.'
 }
 function set(key,value,save=true){
  if(!allowed())return
  if(save)mark()
  c[key]=value
  refresh();sync(true)
 }
 track.onchange=()=>set('cutTrack',track.value)
 fade.onchange=()=>set('cutFade',fade.value)
 fx.onchange=()=>set('cutSound',fx.value)
 let editing=false
 gain.oninput=()=>{set('cutDb',+gain.value,!editing);editing=true}
 gain.onchange=gain.onblur=()=>editing=false
 box.ontoggle=refresh
 root.querySelector('[data-look=transition]').addEventListener('input',refresh)
 root.querySelector('[data-look=frames]').addEventListener('input',refresh)
 refresh()
}
function audioPlan(){
 const rows={},sounds=[],fades=new Map()
 for(const t of soundRows())rows[t]=doc[t].map(c=>({...c,originalClip:c}))
 for(const v of pictureRows().reverse()){
  if(doc.off[v])continue
  for(const c of doc[v]){
   if(!c.transition||(!c.cutSound&&!c.cutFade)||!previousShot(c,v))continue
   const t=c.cutTrack||'a',clips=rows[t]
   if(!clips)continue
   const {start,end}=cutSpan(c,frameShots(v))
   if(end<=start)continue
   if(c.cutSound&&c.cutSound!=='Off')sounds.push({c,t,start,end})
   if(!c.cutFade||c.cutFade==='Off')continue
   const a=clips.find(x=>Math.abs(x.originalClip.end-c.start)<1e-5)
   const b=clips.find(x=>Math.abs(x.originalClip.start-c.start)<1e-5)
   if(!a||!b||a.outFade||b.inFade)continue
   const media=assets.get(a.file),length=media?.audio?.duration||media?.length||0
   const left=Math.min(c.start-start,Math.max(0,b.offset||0),c.start-a.originalClip.start)
   const right=Math.min(end-c.start,Math.max(0,length-(a.offset||0)-(a.end-a.start)),b.end-c.start)
   if(left+right<.001)continue
   a.end=c.start+right;b.start=c.start-left;b.offset=(b.offset||0)-left
   a.outFade=b.inFade={start:b.start,end:a.end,curve:c.cutFade}
   if(a.file===b.file)b.alternate=!a.alternate
   fades.set(c,left+right)
  }
 }
 // Derive microphone regions after timeline fades so edits never rewrite A1.
 if(rows.a)rows.a.push(...cameraRegions())
 return {rows,sounds,fades}
}
function overlapGain(c,t){
 let value=1
 for(const f of [c.inFade,c.outFade]){
  if(!f)continue
  let x=Math.max(0,Math.min(1,(t-f.start)/(f.end-f.start)))
  if(f===c.outFade)x=1-x
  value*=f.curve==='Linear'?x:Math.sin(x*Math.PI/2)
 }
 return value
}
// Generate the same deterministic mono cue for the monitor and offline renderer.
function soundCue(context,graph,event,when,skip=0){
 const {c,t,start,end}=event
 const buf=cueBuffer(context,c,end-start)
 const source=context.createBufferSource()
 source.buffer=buf;source.connect(graph.nodes[t].input);source.start(when,skip)
 return source
}
function cueBuffer(context,c,seconds){
 const rate=context.sampleRate
 const n=Math.max(1,Math.round(seconds*rate)),buf=context.createBuffer(1,n,rate),data=buf.getChannelData(0)
 let seed=481,low=0,high=0
 for(let i=0;i<n;i++){
  const x=i/n,s=i/rate,env=Math.sin(Math.PI*x)**2
  seed=(Math.imul(seed,1664525)+1013904223)>>>0
  const noise=seed/2147483648-1
  low+=.025*(noise-low);high+=(.07+.6*env)*(noise-high)
  let y=high-low
  if(c.cutSound==='Low hit')y=Math.sin(2*Math.PI*(116*s-40*s*x))*Math.exp(-2*x)
  if(c.cutSound==='Shimmer')y=.22*(Math.sin(5530*s)+Math.sin(8295*s)+Math.sin(11070*s))
  const phase=2*Math.PI*s
  let shape=env
  switch(c.cutSound){
   case 'Whip': y=1.6*(noise-low)+.33*Math.sin(phase*(1350-820*x));shape=env**9;break
   case 'Sub drop': y=.82*Math.sin(phase*(105-41*x))+.18*Math.sin(phase*(210-82*x));shape=(1-Math.exp(-90*x))*(1-x)**2;break
   case 'Reverse swell': y=.6*high+.4*Math.sin(phase*(100+220*x));shape=x*x*Math.min(1,50*(1-x));break
   case 'Glass bell': y=.46*Math.sin(phase*880)+.28*Math.sin(phase*1321)+.14*Math.sin(phase*2230);shape=Math.min(1,x*300)*Math.exp(-6*x);break
   case 'Camera shutter': y=high+noise*.4+.23*Math.sin(phase*210);shape=Math.exp(-95*Math.abs(x-.15))+Math.exp(-85*Math.abs(x-.45));break
   case 'Digital glitch': y=.5*Math.sign(Math.sin(phase*[320,880,140,1900,640][Math.floor(20*x)%5]))+.18*noise;shape=env*(i%Math.ceil(n/9)<n/14?1:0);break
   case 'Wood tap': y=.58*Math.sin(phase*364)+.32*Math.sin(phase*897)+noise*.18;shape=Math.min(1,500*x)*Math.exp(-13*x);break
   case 'Radar ping': y=.6*Math.sin(phase*1150);shape=Math.exp(-18*Math.abs(x-.14))+.42*Math.exp(-18*Math.abs(x-.55));break
   case 'Jet pass': y=high+.28*Math.sin(phase*(215-74*x))+.12*Math.sin(phase*(645-222*x));break
  }
  data[i]=(soundStyles.indexOf(c.cutSound)<=3?shape*y:Math.tanh(shape*y))*10**((c.cutDb??-12)/20)
 }
 return buf
}
const liveCues=new Map()
function syncCues(events,force){
 const live=new Set()
 if(playing&&!muted)for(const event of events){
  const {c,t,start,end}=event
  if(time<start-.12||time>=end||!audible(t)||!audible(strip(t).route))continue
  live.add(c)
  if(force||!liveCues.has(c)){
   liveCues.get(c)?.stop()
   liveCues.set(c,soundCue(ac,liveConsole,event,ac.currentTime+Math.max(0,start-time),Math.max(0,time-start)))
  }
 }
 for(const [c,node] of liveCues)if(!live.has(c)){node.stop();liveCues.delete(c)}
}
function cameraRegions(){
 const mix=doc.cameraMix
 if(!mix?.level||!doc.cameras)return []
 const follow=mix.mode==='follow'
 if(follow&&doc.off.video)return []
 const fixed=doc.cameras[Number(mix.mode)-1]
 const shots=follow?doc.video:fixed?[{...fixed,start:0,end:contentLength()}]:[]
 const regions=[]
 for(const c of shots){
  const a=assets.get(c.file)
  if(!a?.original||!mix.files.includes(c.file)||c.nest||retimed(c))continue
  const offset=c.offset||0
  const start=c.start+Math.max(0,-offset),end=Math.min(c.end,c.start+a.length-offset)
  if(end>start)regions.push({file:c.file,start,end,offset:Math.max(0,offset),level:mix.level*10**((doc.cameras.find(v=>v.file===c.file)?.gainDb??0)/20),cameraMic:true})
 }
 if(follow&&mix.fadeMs>0){
  regions.sort((a,b)=>a.start-b.start)
  for(let i=1;i<regions.length;i++){
   const a=regions[i-1],b=regions[i]
   if(a.file===b.file||Math.abs(a.end-b.start)>1e-6)continue
   const half=Math.min(mix.fadeMs/2000,(a.end-(a.inFade?.end??a.start))/2,(b.end-b.start)/2)
   const pre=Math.min(half,b.offset),post=Math.max(0,Math.min(half,assets.get(a.file).length-a.offset-(a.end-a.start)))
   if(pre+post<.001||post<0)continue
   b.start-=pre;b.offset-=pre;a.end+=post
   a.outFade=b.inFade={start:b.start,end:a.end,curve:'Equal power'}
  }
 }
 return regions
}
function audioPlayer(c){
 const a=assets.get(c.file)
 if(c.cameraMic){
  if(!a?.src)return
  const mic=a.cameraMic??={audio:new Audio(a.src)}
  patchSound(mic)
  return mic
 }
 if(!c.alternate)return a
 if(!a.alternate){
  a.alternate={audio:new Audio(a.audio.src)}
  patchSound(a.alternate)
 }
 return a.alternate
}

const cueName=name=>'Cinenvo FX - '+name+'.wav'
function libraryBuffer(name){
 const seconds=[.8,.65,1.2,.42,1.6,1.3,1.5,.38,.54,.25,.9,1.4][soundStyles.indexOf(name)-1]
 return cueBuffer(new OfflineAudioContext(1,1,48000),{cutSound:name,cutDb:0},seconds)
}
function registerCue(name){
 const file=cueName(name)
 if(assets.has(file))return assets.get(file)
 const {original,peaks,length}=cueFile(name)
 const a={original,audio:new Audio(URL.createObjectURL(original)),local:true,length,builtin:true}
 waves[file]=peaks;assets.set(file,a);patchSound(a)
 return a
}
function cueFile(name){
 const file=cueName(name)
 const buf=libraryBuffer(name),data=buf.getChannelData(0)
 const bytes=new ArrayBuffer(44+2*data.length),view=new DataView(bytes)
 const label=(i,s)=>{for(const ch of s)view.setUint8(i++,ch.charCodeAt(0))}
 label(0,'RIFF');label(8,'WAVEfmt ');label(36,'data')
 for(const [i,n] of [[4,bytes.byteLength-8],[16,16],[24,48000],[28,96000],[40,data.length*2]])view.setUint32(i,n,true)
 for(const [i,n] of [[20,1],[22,1],[32,2],[34,16]])view.setUint16(i,n,true)
 const peaks=new Array(1000).fill(0)
 data.forEach((v,i)=>{
  view.setInt16(44+i*2,Math.round(v*32767),true)
  const k=Math.floor(i*1000/data.length)
  peaks[k]=Math.max(peaks[k],Math.round(Math.abs(v)*100))
 })
 const original=new File([bytes],file,{type:'audio/wav',lastModified:0})
 return {original,peaks,length:buf.duration}
}
function soundLibrary(){
 if(recording||delivering)return
 stop()
 popup('Sound effects','<div class="row"><label>Track <select id="fxTrack"></select></label><label>Level <input id="fxLevel" type="range" min="0" max="100" value="45"></label></div><p id="fxNote" role="status">Insert at the playhead on an empty stretch of audio.</p><div id="fxList" style="max-height:48vh;overflow:auto"></div>')
 const track=$('#fxTrack'),note=$('#fxNote'),level=$('#fxLevel')
 for(const t of soundRows())if(!doc.locked[t])track.add(new Option(trackName(t),t))
 track.value=[...track.options].map(o=>o.value).find(t=>!doc[t].some(c=>c.start<time+1.6&&c.end>time))||track.value
 let preview
 const silence=()=>{preview?.stop();preview=null}
 dialog.addEventListener('close',silence,{once:true})
 for(const name of soundStyles.slice(1)){
  const row=document.createElement('div')
  row.className='row'
  row.innerHTML='<span>'+name+'</span><i class="grow"></i><button class="mini">Preview</button><button class="mini">Insert</button>'
  const [listen,insert]=row.querySelectorAll('button')
  listen.onclick=()=>{
   silence();sound()
   preview=ac.createBufferSource();preview.buffer=libraryBuffer(name)
   const gain=ac.createGain();gain.gain.value=Number(level.value)/100
   preview.connect(gain);gain.connect(ac.destination);preview.start()
   note.textContent=name+' · '+preview.buffer.duration.toFixed(2)+' s'
  }
  insert.onclick=async()=>{
   const t=track.value,file=cueName(name),start=time,end=start+libraryBuffer(name).duration
   if(!t||!doc[t]||doc.locked[t]||recording||delivering)return note.textContent='Choose an unlocked audio track.'
   const existing=assets.get(file)
   if(existing&&!existing.builtin){
    const check=cueFile(name)
    if(!existing.audio||!existing.original||!await Portable.sameMedia(existing.original,check.original))return note.textContent='A file with this name is already imported.'
    if(!row.isConnected||!dialog.open||doc.locked[t]||recording||delivering)return
    existing.builtin=true
   }
   if(otherSound(doc,t,file))return note.textContent='Use the track containing this effect.'
   if(doc[t].some(c=>c.start<end&&c.end>start))return note.textContent='This space is occupied. Choose another track or move the playhead.'
   silence();registerCue(name);mark()
   const c={file,start,end,offset:0,level:Number(level.value)}
   doc[t].push(c);doc[t].sort((a,b)=>a.start-b.start)
   lane=t;idx=doc[t].indexOf(c);selectedAsset=file
   dialog.close();draw()
  }
  $('#fxList').append(row)
 }
}
