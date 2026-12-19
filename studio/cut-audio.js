'use strict'
const soundStyles=['Off','Air sweep','Low hit','Shimmer']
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
 const {c,t,start,end}=event,seconds=end-start,rate=context.sampleRate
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
  data[i]=env*y*10**((c.cutDb??-12)/20)
 }
 const source=context.createBufferSource()
 source.buffer=buf;source.connect(graph.nodes[t].input);source.start(when,skip)
 return source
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
  if(end>start)regions.push({file:c.file,start,end,offset:Math.max(0,offset),level:mix.level,cameraMic:true})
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
