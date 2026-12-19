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
  // For ordered, non-overlapping shots only two predecessors can
  // affect cutSpan. Keep full lookup for nests and unordered imports.
  const video=doc[v]
  let ordered,shots
  for(let i=0;i<video.length;i++){
   const c=video[i]
   if(!c.transition||(!c.cutSound&&!c.cutFade))continue
   if(!shots){
    shots=frameShots(v)
    ordered=video.every((x,j)=>!x.nest&&x.end-x.start>1e-5&&(!j||video[j-1].end<=x.start+1e-6))
   }
   if(ordered?(!i||Math.abs(video[i-1].end-c.start)>=1e-6):!previousShot(c,v))continue
   const t=c.cutTrack||'a',clips=rows[t]
   if(!clips)continue
   const {start,end}=cutSpan(c,ordered?video.slice(Math.max(0,i-2),i+1):shots)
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

const cueName=name=>'Cinenvo FX - '+name+(recordedBank[name]?'.mp3':'.wav')
function libraryBuffer(name){
 const seconds=[.8,.65,1.2,.42,1.6,1.3,1.5,.38,.54,.25,.9,1.4][soundStyles.indexOf(name)-1]
 return cueBuffer(new OfflineAudioContext(1,1,48000),{cutSound:name,cutDb:0},seconds)
}
function registerCue(name){
 const file=cueName(name)
 if(assets.has(file))return assets.get(file)
 if(recordedBank[name]){
  const {url,length,peaks}=recordedBank[name]
  const a={audio:new Audio(url),length,builtin:true}
  waves[file]=peaks;assets.set(file,a);patchSound(a)
  return a
 }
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
const fxCredits={"DailySounds": "Sound effects by DailySounds (dailysounds.org) \u00b7 https://opengameart.org/content/real-foley-sfx-20-recorded-sounds \u00b7 CC BY 4.0 https://creativecommons.org/licenses/by/4.0/ \u00b7 Excerpted, level adjusted and converted to mono MP3.", "dklon": "Sound effects by dklon \u00b7 https://opengameart.org/content/super-foley-pack \u00b7 CC BY 3.0 https://creativecommons.org/licenses/by/3.0/ \u00b7 Excerpted, level adjusted and converted to mono MP3.", "Gregor Quendel": "Sound effects by Gregor Quendel \u00b7 https://opengameart.org/content/free-cinematic-sound-effects \u00b7 CC BY 4.0 https://creativecommons.org/licenses/by/4.0/ \u00b7 Excerpted, level adjusted and converted to mono MP3."}
const recordedBank={
"Book Pages Flip":{"author": "DailySounds", "group": "Foley", "url": "media/foley/real00.mp3", "length": 1.7093125, "peaks": [0, 3, 1, 1, 0, 0, 1, 9, 8, 7, 28, 30, 7, 6, 6, 5, 7, 12, 7, 19, 21, 25, 20, 7, 6, 7, 19, 6, 7, 17, 10, 9, 15, 8, 16, 12, 14, 34, 17, 17, 18, 14, 27, 30, 15, 14, 24, 22, 26, 27, 32, 30, 54, 23, 42, 27, 22, 22, 22, 11, 10, 12, 34, 69, 15, 21, 18, 11, 29, 30, 25, 23, 12, 13, 11, 11, 20, 14, 13, 11, 15, 6, 6, 15, 10, 10, 5, 16, 15, 7, 8, 11, 21, 25, 18, 8, 11, 16, 14, 40, 11, 15, 11, 19, 22, 9, 5, 36, 15, 16, 17, 78, 36, 16, 12, 20, 32, 21, 12, 9, 17, 29, 23, 21, 13, 17, 12, 6, 6, 4, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0], "source": "DailySounds_Book_Pages_Flip.wav"},
"Bullet Shell Drop on Concrete":{"author": "DailySounds", "group": "Foley", "url": "media/foley/real01.mp3", "length": 1.2669166666666667, "peaks": [0, 0, 59, 17, 16, 11, 6, 6, 4, 3, 6, 20, 23, 26, 24, 20, 15, 10, 8, 7, 6, 6, 5, 6, 5, 4, 2, 2, 2, 3, 5, 7, 8, 9, 9, 9, 46, 21, 66, 27, 17, 19, 20, 19, 16, 14, 9, 7, 11, 13, 12, 10, 8, 11, 12, 21, 6, 7, 6, 7, 78, 59, 19, 29, 31, 27, 22, 17, 14, 13, 37, 13, 9, 18, 23, 25, 29, 73, 46, 30, 29, 22, 18, 18, 46, 28, 16, 24, 23, 12, 41, 32, 22, 21, 36, 27, 33, 23, 18, 15, 12, 7, 7, 6, 3, 2, 2, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 1, 0, 1, 1, 2, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0], "source": "DailySounds_Bullet_Shell_Drop_on_Concrete.wav"},
"Dice Roll":{"author": "DailySounds", "group": "Foley", "url": "media/foley/real02.mp3", "length": 3.4844166666666667, "peaks": [5, 2, 10, 11, 12, 2, 29, 50, 13, 19, 47, 74, 32, 73, 57, 13, 2, 17, 7, 4, 3, 2, 14, 2, 12, 6, 1, 1, 11, 1, 1, 1, 16, 64, 36, 1, 76, 75, 62, 70, 78, 72, 75, 78, 34, 76, 46, 74, 51, 72, 62, 76, 74, 68, 16, 35, 77, 70, 73, 42, 36, 16, 72, 30, 8, 75, 55, 13, 70, 10, 60, 74, 47, 17, 42, 73, 28, 37, 16, 14, 76, 36, 32, 23, 4, 3, 2, 2, 1, 1, 1, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1], "source": "DailySounds_Dice_Roll.wav"},
"Door Lock":{"author": "DailySounds", "group": "Foley", "url": "media/foley/real03.mp3", "length": 3.1608125, "peaks": [2, 3, 2, 3, 2, 2, 2, 2, 2, 2, 2, 1, 2, 2, 2, 2, 1, 2, 2, 2, 2, 2, 6, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 1, 4, 2, 2, 2, 2, 2, 2, 6, 17, 4, 2, 2, 2, 2, 5, 57, 55, 32, 27, 78, 45, 14, 6, 4, 4, 3, 2, 2, 2, 2, 3, 3, 2, 2, 2, 2, 2, 2, 2, 2, 2, 1, 1, 2, 2, 2, 2, 3, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 3, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 1, 6, 2, 2, 1, 2, 2, 2, 2, 3, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 1, 0, 0, 0], "source": "DailySounds_Door_Lock.wav"},
"Engine Will Not Start":{"author": "DailySounds", "group": "Foley", "url": "media/foley/real04.mp3", "length": 4.0773125, "peaks": [1, 1, 1, 1, 0, 1, 1, 37, 78, 52, 47, 44, 47, 50, 52, 53, 55, 55, 48, 48, 47, 48, 47, 48, 47, 49, 45, 49, 45, 47, 46, 51, 48, 46, 45, 47, 46, 48, 47, 47, 48, 48, 48, 50, 44, 49, 47, 48, 45, 49, 47, 49, 47, 47, 47, 49, 47, 50, 47, 44, 46, 47, 47, 44, 44, 46, 47, 48, 47, 48, 47, 45, 47, 46, 46, 46, 43, 43, 45, 44, 46, 45, 42, 45, 44, 45, 42, 44, 42, 45, 45, 46, 42, 46, 43, 43, 47, 45, 47, 44, 43, 47, 45, 43, 47, 45, 45, 44, 44, 46, 46, 47, 49, 47, 47, 45, 45, 43, 47, 48, 50, 49, 47, 47, 45, 47, 50, 49, 47, 43, 46, 45, 45, 45, 45, 47, 41, 20, 9, 2], "source": "DailySounds_Engine_Will_Not_Start.wav"},
"Knuckles Cracking":{"author": "DailySounds", "group": "Foley", "url": "media/foley/real05.mp3", "length": 0.4423125, "peaks": [0, 0, 0, 0, 0, 0, 21, 2, 2, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 2, 73, 4, 78, 5, 4, 4, 5, 76, 21, 3, 5, 5, 2, 4, 5, 4, 3, 4, 5, 3, 4, 3, 4, 4, 2, 3, 2, 2, 3, 3, 3, 3, 2, 3, 2, 2, 1, 2, 2, 2, 2, 2, 1, 1, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], "source": "DailySounds_Knuckles_Cracking.wav"},
"Lighter Flick":{"author": "DailySounds", "group": "Foley", "url": "media/foley/real06.mp3", "length": 3.37875, "peaks": [2, 33, 77, 15, 4, 1, 0, 5, 0, 0, 0, 0, 0, 0, 4, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 7, 78, 22, 3, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 3, 49, 73, 19, 2, 1, 0, 0, 0, 0, 0, 0, 0, 0, 9, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 4, 42, 47, 4, 1, 0, 0, 0, 0, 0, 0, 0, 0, 4, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 6, 52, 32, 3, 1, 0, 3, 0, 0, 0, 0, 0], "source": "DailySounds_Lighter_Flick.wav"},
"Mouth Pop":{"author": "DailySounds", "group": "Foley", "url": "media/foley/real07.mp3", "length": 0.39958333333333335, "peaks": [0, 1, 1, 1, 4, 6, 10, 14, 37, 78, 51, 26, 16, 13, 8, 15, 8, 10, 10, 5, 4, 4, 3, 5, 3, 3, 2, 2, 2, 2, 3, 1, 2, 1, 0, 0, 1, 1, 1, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 0, 0, 0, 0, 0, 0, 4, 2, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], "source": "DailySounds_Mouth_Pop.wav"},
"Plasma Lighter Arc":{"author": "DailySounds", "group": "Foley", "url": "media/foley/real08.mp3", "length": 3.0496041666666667, "peaks": [21, 38, 2, 78, 37, 38, 39, 41, 41, 40, 48, 51, 51, 51, 41, 41, 44, 41, 39, 38, 42, 40, 39, 44, 39, 38, 43, 45, 45, 44, 43, 42, 42, 40, 41, 39, 42, 45, 48, 53, 55, 45, 46, 51, 48, 47, 46, 50, 48, 50, 50, 45, 46, 45, 43, 50, 44, 47, 43, 43, 45, 43, 42, 43, 38, 43, 45, 48, 39, 44, 43, 44, 42, 41, 39, 36, 37, 35, 33, 31, 32, 33, 37, 35, 33, 32, 38, 39, 38, 45, 49, 45, 38, 40, 43, 45, 45, 41, 41, 42, 45, 47, 44, 49, 46, 51, 47, 46, 48, 50, 45, 48, 45, 46, 48, 46, 43, 46, 45, 45, 46, 48, 51, 47, 50, 46, 46, 45, 44, 47, 50, 49, 4, 3, 2, 1, 1, 1, 1, 0], "source": "DailySounds_Plasma_Lighter_Arc.wav"},
"Plastic Bottle Landing":{"author": "DailySounds", "group": "Foley", "url": "media/foley/real09.mp3", "length": 1.2191041666666667, "peaks": [1, 1, 1, 2, 2, 2, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1, 0, 1, 1, 1, 1, 2, 1, 1, 0, 1, 1, 1, 1, 1, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 3, 0, 1, 0, 0, 9, 78, 36, 15, 10, 8, 9, 12, 13, 12, 8, 6, 6, 4, 4, 5, 5, 4, 5, 3, 3, 4, 3, 2, 3, 4, 5, 4, 3, 2, 2, 2, 1, 1, 1, 1, 1, 1, 1, 3, 3, 4, 3, 1, 1, 1, 1, 1, 1, 2, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 2, 1, 1, 1, 1, 2, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 0, 0, 0, 0], "source": "DailySounds_Plastic_Bottle_Landing.wav"},
"Ratchet Wrench":{"author": "DailySounds", "group": "Foley", "url": "media/foley/real10.mp3", "length": 0.907625, "peaks": [5, 8, 16, 33, 73, 78, 51, 39, 31, 23, 19, 7, 23, 13, 30, 20, 13, 16, 17, 27, 15, 14, 22, 10, 12, 9, 11, 10, 7, 9, 6, 4, 7, 4, 6, 6, 6, 7, 6, 4, 10, 11, 10, 11, 9, 10, 10, 6, 10, 7, 6, 7, 10, 9, 9, 8, 7, 6, 8, 20, 19, 13, 16, 18, 5, 7, 11, 6, 13, 14, 20, 8, 12, 7, 5, 6, 7, 8, 11, 6, 10, 10, 11, 7, 10, 44, 8, 6, 9, 7, 10, 6, 7, 8, 10, 7, 8, 7, 7, 6, 6, 8, 7, 5, 7, 5, 7, 8, 6, 5, 5, 4, 8, 24, 35, 40, 39, 29, 12, 11, 11, 7, 6, 5, 6, 4, 3, 3, 3, 3, 1, 2, 1, 1, 1, 0, 0, 0, 0, 0], "source": "DailySounds_Ratchet_Wrench.wav"},
"Rifle Cocking":{"author": "DailySounds", "group": "Foley", "url": "media/foley/real11.mp3", "length": 0.6900625, "peaks": [0, 0, 0, 0, 2, 1, 0, 3, 3, 1, 1, 1, 1, 0, 0, 0, 0, 3, 2, 1, 1, 1, 1, 1, 2, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 2, 2, 2, 3, 15, 8, 6, 4, 27, 16, 4, 3, 4, 2, 2, 2, 2, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 6, 3, 2, 1, 1, 1, 1, 1, 1, 1, 1, 2, 8, 22, 16, 21, 9, 45, 39, 68, 70, 78, 23, 29, 20, 20, 18, 11, 10, 7, 6, 4, 4, 3, 3, 3, 2, 2, 2, 2, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], "source": "DailySounds_Rifle_Cocking.wav"},
"Scissors Cutting":{"author": "DailySounds", "group": "Foley", "url": "media/foley/real12.mp3", "length": 2.4417708333333334, "peaks": [0, 1, 2, 65, 16, 3, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 4, 12, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 36, 31, 10, 2, 1, 0, 0, 0, 0, 0, 0, 0, 3, 9, 1, 20, 2, 1, 0, 0, 0, 0, 0, 0, 20, 2, 62, 18, 3, 1, 1, 0, 0, 0, 0, 0, 4, 11, 13, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 58, 5, 11, 1, 1, 0, 0, 0, 0, 0, 2, 4, 10, 1, 0, 0, 0, 0, 0, 2, 1, 78, 22, 4, 1, 1, 0, 0, 0, 0, 0, 0, 0, 1, 1, 2, 0, 0, 2, 14, 1, 0, 0, 0, 0, 0, 0], "source": "DailySounds_Scissors_Cutting.wav"},
"Shotgun Pump":{"author": "DailySounds", "group": "Foley", "url": "media/foley/real13.mp3", "length": 0.6755833333333333, "peaks": [0, 0, 1, 0, 0, 3, 11, 5, 5, 3, 2, 2, 2, 3, 9, 8, 7, 4, 8, 78, 64, 39, 39, 29, 23, 18, 15, 16, 13, 10, 11, 7, 7, 5, 5, 3, 3, 2, 2, 2, 2, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1, 5, 2, 16, 16, 4, 3, 3, 2, 2, 4, 4, 4, 3, 7, 7, 50, 45, 69, 46, 29, 24, 19, 14, 15, 10, 9, 9, 6, 5, 5, 6, 4, 3, 2, 2, 2, 2, 2, 2, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], "source": "DailySounds_Shotgun_Pump.wav"},
"Shotgun Shells Falling":{"author": "DailySounds", "group": "Foley", "url": "media/foley/real14.mp3", "length": 1.1671041666666666, "peaks": [0, 0, 76, 73, 28, 25, 22, 32, 22, 14, 14, 15, 13, 9, 8, 6, 9, 8, 6, 5, 3, 3, 3, 3, 2, 3, 3, 2, 3, 2, 1, 1, 1, 1, 3, 64, 33, 12, 9, 76, 15, 17, 12, 9, 5, 7, 69, 23, 20, 11, 10, 6, 5, 5, 3, 4, 4, 2, 2, 2, 2, 76, 23, 21, 15, 12, 9, 6, 4, 4, 78, 74, 19, 13, 10, 6, 4, 4, 5, 4, 75, 20, 8, 7, 7, 5, 4, 5, 76, 32, 19, 16, 12, 27, 19, 8, 7, 24, 14, 22, 8, 7, 4, 4, 3, 3, 10, 4, 2, 2, 2, 1, 7, 4, 2, 1, 3, 3, 2, 1, 3, 3, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], "source": "DailySounds_Shotgun_Shells_Falling.wav"},
"Slurp":{"author": "DailySounds", "group": "Foley", "url": "media/foley/real15.mp3", "length": 1.2981041666666666, "peaks": [0, 0, 30, 15, 18, 20, 23, 59, 35, 57, 41, 70, 32, 39, 37, 38, 43, 43, 40, 37, 40, 47, 39, 44, 42, 42, 49, 66, 37, 30, 36, 64, 60, 42, 60, 55, 73, 59, 53, 59, 75, 75, 48, 53, 55, 64, 37, 74, 52, 62, 63, 55, 73, 63, 61, 58, 52, 60, 63, 64, 38, 53, 65, 40, 63, 40, 76, 48, 36, 59, 52, 55, 78, 59, 72, 61, 72, 49, 67, 74, 42, 70, 55, 60, 62, 61, 50, 48, 47, 60, 57, 65, 62, 55, 58, 64, 67, 69, 73, 55, 46, 64, 52, 64, 76, 54, 70, 59, 59, 69, 57, 65, 52, 69, 58, 44, 68, 37, 36, 42, 29, 8, 2, 2, 2, 1, 2, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0], "source": "DailySounds_Slurp.wav"},
"Sneaker Squeaks on Court":{"author": "DailySounds", "group": "Foley", "url": "media/foley/real16.mp3", "length": 4.508333333333334, "peaks": [1, 2, 4, 4, 3, 3, 4, 7, 7, 4, 4, 4, 5, 4, 5, 4, 4, 5, 74, 68, 8, 4, 2, 2, 3, 11, 2, 1, 2, 2, 1, 1, 1, 1, 1, 1, 3, 74, 46, 5, 3, 3, 2, 2, 2, 40, 78, 65, 7, 3, 2, 2, 2, 2, 2, 1, 1, 1, 1, 6, 3, 2, 2, 2, 2, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 7, 4, 3, 2, 1, 1, 1, 2, 2, 70, 60, 16, 10, 5, 5, 57, 72, 52, 7, 3, 2, 1, 13, 29, 11, 8, 9, 7, 2, 1, 1, 18, 53, 14, 5, 6, 3, 10, 1, 1, 3, 1, 1, 1, 1, 1, 11, 3, 3, 38, 74, 74, 74, 70, 67, 64, 47, 4, 2, 2, 2, 2, 1, 7], "source": "DailySounds_Sneaker_Squeaks_on_Court.wav"},
"Stick Snap":{"author": "DailySounds", "group": "Foley", "url": "media/foley/real17.mp3", "length": 2.1410833333333334, "peaks": [1, 2, 2, 4, 6, 46, 7, 2, 2, 2, 2, 1, 1, 1, 1, 2, 2, 1, 1, 5, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 1, 1, 1, 4, 2, 58, 10, 22, 2, 2, 1, 2, 1, 1, 1, 8, 54, 17, 1, 8, 23, 68, 4, 2, 3, 5, 1, 0, 1, 0, 1, 1, 1, 0, 0, 0, 0, 1, 0, 0, 0, 2, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 11, 63, 2, 2, 2, 2, 6, 65, 78, 8, 4, 0, 0, 0, 0, 0, 0, 0], "source": "DailySounds_Stick_Snap.wav"},
"Tape Pull":{"author": "DailySounds", "group": "Foley", "url": "media/foley/real18.mp3", "length": 1.0504583333333333, "peaks": [0, 0, 2, 0, 0, 0, 8, 1, 0, 0, 0, 0, 8, 4, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 5, 61, 5, 4, 4, 4, 4, 3, 3, 3, 2, 2, 2, 1, 5, 1, 1, 1, 1, 1, 0, 0, 0, 1, 78, 11, 2, 51, 71, 6, 75, 5, 15, 7, 4, 4, 4, 3, 3, 3, 2, 2, 2, 2, 1, 1, 1, 2, 1, 1, 1, 0, 0, 1, 0, 1, 16, 3, 2, 1, 1, 1, 3, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], "source": "DailySounds_Tape_Pull.wav"},
"Taser Zap":{"author": "DailySounds", "group": "Foley", "url": "media/foley/real19.mp3", "length": 3.2897291666666666, "peaks": [4, 51, 61, 71, 74, 62, 46, 65, 66, 61, 56, 68, 78, 66, 67, 61, 75, 72, 60, 65, 69, 46, 66, 56, 60, 52, 56, 64, 61, 53, 52, 54, 56, 51, 49, 59, 46, 11, 7, 5, 2, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 28, 36, 45, 41, 31, 32, 40, 38, 31, 35, 29, 34, 35, 31, 36, 29, 30, 45, 34, 33, 34, 35, 30, 33, 34, 34, 36, 37, 31, 31, 33, 31, 35, 38, 28, 31, 31, 34, 30, 37, 29, 32, 32, 30, 32, 31, 35, 32, 34, 32, 32, 34, 35, 32, 29, 36, 46, 33, 41, 30, 37, 28, 37, 42, 33, 39, 43, 41, 34, 27, 36, 36, 36, 30, 41, 36, 36, 36, 31, 35, 29, 38, 34, 42, 44, 38, 29, 31, 25], "source": "DailySounds_Taser_Zap.wav"},
"Body Hit On Ground":{"author": "dklon", "group": "Movement", "url": "media/foley/super20.mp3", "length": 0.3368333333333333, "peaks": [0, 0, 1, 0, 0, 0, 1, 1, 5, 15, 23, 58, 78, 11, 36, 35, 31, 19, 30, 22, 7, 9, 4, 13, 8, 15, 9, 4, 8, 6, 8, 10, 12, 12, 5, 8, 15, 8, 7, 9, 8, 8, 6, 9, 8, 5, 6, 3, 4, 4, 3, 3, 2, 3, 4, 2, 4, 3, 3, 2, 2, 1, 2, 2, 2, 2, 1, 2, 2, 2, 2, 1, 1, 1, 2, 1, 1, 1, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 1, 1, 1, 0, 1, 1, 1, 0, 0, 0, 1, 1, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], "source": "body_hit_on_ground.wav"},
"Chair Push":{"author": "dklon", "group": "Movement", "url": "media/foley/super21.mp3", "length": 1.2, "peaks": [14, 19, 17, 23, 19, 20, 35, 35, 34, 35, 28, 35, 32, 30, 22, 28, 65, 46, 41, 56, 68, 76, 61, 78, 48, 57, 67, 61, 51, 33, 76, 42, 42, 41, 44, 62, 46, 39, 22, 33, 30, 28, 24, 16, 18, 23, 19, 23, 20, 30, 21, 16, 18, 15, 11, 15, 8, 7, 8, 7, 7, 8, 6, 9, 6, 5, 7, 6, 5, 6, 6, 5, 6, 5, 5, 6, 6, 6, 8, 9, 6, 7, 8, 6, 4, 9, 5, 8, 10, 8, 5, 6, 3, 8, 7, 10, 7, 5, 6, 5, 8, 9, 5, 5, 4, 9, 9, 4, 8, 13, 5, 13, 10, 6, 9, 7, 7, 5, 5, 5, 7, 4, 6, 7, 6, 6, 8, 5, 5, 5, 7, 4, 6, 6, 9, 7, 5, 5, 3, 1], "source": "chair_push.wav"},
"Chest Hit":{"author": "dklon", "group": "Movement", "url": "media/foley/super22.mp3", "length": 0.2589166666666667, "peaks": [0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 1, 2, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 58, 78, 14, 20, 18, 11, 5, 5, 9, 10, 6, 3, 2, 2, 2, 3, 4, 4, 3, 2, 2, 2, 2, 1, 1, 3, 3, 2, 2, 1, 1, 2, 1, 1, 1, 1, 2, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 0, 1, 1, 1, 1, 1, 0, 1, 0, 1, 1, 1, 1, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 0, 0, 0, 0, 0, 1, 1, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], "source": "chest_hit.wav"},
"Fist Hitting Bottle":{"author": "dklon", "group": "Movement", "url": "media/foley/super23.mp3", "length": 1.0217916666666667, "peaks": [0, 0, 78, 71, 22, 14, 9, 6, 8, 3, 3, 3, 3, 2, 2, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 3, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], "source": "fist_hitting_bottle.wav"},
"Glass Hit":{"author": "dklon", "group": "Movement", "url": "media/foley/super24.mp3", "length": 0.4484375, "peaks": [1, 0, 0, 0, 0, 0, 10, 9, 3, 2, 2, 2, 2, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 0, 1, 1, 1, 0, 1, 1, 1, 1, 3, 59, 60, 78, 59, 55, 56, 48, 39, 19, 16, 19, 12, 10, 11, 9, 8, 6, 7, 6, 6, 4, 4, 3, 4, 3, 4, 4, 3, 3, 3, 27, 32, 12, 9, 7, 4, 4, 4, 2, 3, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 1, 1, 2, 2, 1, 4, 5, 4, 2, 2, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 1, 0, 0, 0, 1, 1, 1, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0], "source": "glass_hit.wav"},
"Heart To Ground":{"author": "dklon", "group": "Movement", "url": "media/foley/super25.mp3", "length": 0.4437083333333333, "peaks": [0, 1, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 1, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 1, 1, 1, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 31, 71, 78, 74, 48, 17, 36, 17, 14, 22, 10, 14, 8, 7, 10, 9, 10, 8, 7, 8, 6, 6, 6, 6, 4, 4, 4, 3, 5, 3, 5, 2, 3, 4, 2, 3, 3, 2, 4, 3, 2, 2, 2, 2, 2, 2, 2, 2, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], "source": "heart_to_ground.wav"},
"Leather Hits":{"author": "dklon", "group": "Movement", "url": "media/foley/super26.mp3", "length": 0.328375, "peaks": [0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 2, 2, 75, 78, 77, 60, 76, 50, 38, 14, 22, 14, 13, 9, 11, 5, 4, 9, 6, 6, 6, 7, 8, 5, 6, 5, 5, 6, 5, 6, 4, 3, 3, 3, 3, 5, 4, 2, 4, 5, 4, 3, 4, 4, 1, 3, 3, 2, 2, 2, 2, 2, 2, 2, 1, 2, 2, 2, 2, 2, 2, 1, 1, 2, 1, 1, 1, 1, 1, 1, 1, 1, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 0, 0, 0, 0, 1, 0, 0, 1, 0, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], "source": "leather_hits.wav"},
"Leather Rustling":{"author": "dklon", "group": "Movement", "url": "media/foley/super27.mp3", "length": 1.2, "peaks": [2, 6, 6, 6, 3, 2, 5, 5, 3, 4, 2, 2, 4, 2, 5, 5, 4, 4, 11, 14, 5, 6, 17, 78, 29, 25, 14, 7, 7, 6, 4, 3, 5, 5, 4, 4, 4, 3, 8, 11, 9, 7, 11, 12, 11, 8, 7, 6, 5, 4, 3, 1, 2, 2, 2, 5, 4, 2, 4, 3, 4, 2, 3, 3, 3, 2, 2, 3, 2, 2, 2, 3, 5, 2, 2, 2, 2, 3, 2, 3, 4, 4, 4, 4, 5, 5, 4, 5, 3, 3, 4, 3, 1, 2, 2, 2, 2, 3, 3, 4, 3, 5, 3, 3, 5, 3, 2, 2, 2, 2, 2, 2, 2, 3, 3, 3, 2, 2, 3, 2, 2, 3, 2, 3, 2, 2, 3, 3, 2, 2, 1, 1, 1, 2, 2, 2, 3, 9, 3, 2], "source": "leather_rustling.wav"},
"Shuffling Movement":{"author": "dklon", "group": "Movement", "url": "media/foley/super28.mp3", "length": 1.2, "peaks": [2, 2, 1, 1, 1, 2, 2, 2, 1, 1, 2, 2, 2, 2, 2, 4, 4, 5, 7, 11, 18, 14, 19, 78, 22, 18, 13, 17, 13, 9, 7, 6, 4, 4, 3, 2, 7, 3, 4, 2, 3, 3, 2, 2, 1, 2, 2, 2, 1, 2, 2, 1, 2, 1, 2, 2, 2, 2, 2, 2, 1, 1, 1, 1, 1, 1, 5, 2, 2, 1, 1, 1, 2, 1, 3, 2, 1, 1, 2, 1, 1, 1, 1, 2, 2, 1, 1, 2, 2, 2, 1, 1, 2, 3, 2, 2, 1, 1, 3, 7, 5, 7, 14, 9, 14, 13, 14, 14, 14, 13, 20, 22, 35, 21, 24, 18, 23, 18, 22, 17, 18, 26, 16, 20, 18, 20, 24, 15, 14, 12, 8, 7, 5, 3, 3, 6, 4, 3, 2, 1], "source": "shuffling_movement.wav"},
"Spittakes":{"author": "dklon", "group": "Movement", "url": "media/foley/super29.mp3", "length": 0.997125, "peaks": [0, 1, 2, 6, 5, 40, 46, 55, 78, 55, 48, 17, 6, 4, 3, 13, 15, 15, 13, 2, 2, 36, 25, 40, 25, 8, 4, 3, 2, 2, 1, 1, 35, 13, 21, 22, 33, 31, 8, 7, 5, 16, 16, 21, 37, 40, 14, 35, 17, 34, 13, 8, 11, 13, 8, 11, 12, 14, 12, 18, 18, 12, 10, 8, 6, 10, 8, 12, 8, 8, 3, 5, 5, 4, 7, 9, 4, 3, 3, 3, 2, 2, 2, 2, 2, 18, 8, 6, 3, 7, 3, 2, 4, 2, 1, 1, 1, 3, 2, 1, 1, 1, 1, 4, 1, 2, 1, 1, 1, 2, 1, 6, 2, 2, 1, 0, 0, 1, 1, 1, 1, 1, 2, 1, 0, 0, 1, 0, 0, 0, 1, 0, 1, 0, 0, 1, 1, 0, 0, 0], "source": "spittakes.wav"},
"Squishy Sounds":{"author": "dklon", "group": "Movement", "url": "media/foley/super30.mp3", "length": 1.102625, "peaks": [1, 1, 1, 2, 2, 2, 2, 1, 3, 3, 5, 15, 76, 78, 54, 57, 51, 22, 17, 7, 8, 15, 15, 4, 2, 2, 1, 1, 1, 1, 4, 3, 1, 1, 3, 1, 1, 1, 0, 0, 0, 0, 1, 1, 0, 0, 0, 1, 1, 1, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 1, 3, 2, 1, 1, 1, 1, 2, 0, 1, 0, 1, 1, 0, 0], "source": "squishy_sounds.wav"},
"Wrist Slaps":{"author": "dklon", "group": "Movement", "url": "media/foley/super31.mp3", "length": 0.6699166666666667, "peaks": [1, 1, 1, 1, 2, 2, 3, 5, 7, 9, 10, 10, 10, 78, 68, 48, 18, 28, 39, 31, 39, 51, 50, 20, 27, 26, 26, 28, 35, 38, 41, 14, 17, 15, 13, 14, 11, 10, 5, 4, 2, 4, 4, 2, 2, 1, 2, 3, 3, 3, 3, 3, 2, 1, 2, 2, 2, 2, 2, 2, 2, 2, 1, 1, 0, 0, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], "source": "wrist_slaps.wav"},
"Ice Sequences 02":{"author": "Gregor Quendel", "group": "Cinematic", "url": "media/foley/free32.mp3", "length": 3.6254583333333334, "peaks": [1, 5, 15, 21, 29, 4, 3, 4, 6, 12, 7, 37, 5, 2, 2, 16, 10, 25, 13, 26, 5, 9, 15, 20, 78, 62, 44, 35, 21, 45, 65, 22, 16, 59, 35, 56, 56, 34, 50, 39, 32, 45, 35, 26, 19, 16, 55, 28, 14, 70, 6, 46, 7, 19, 39, 29, 12, 24, 15, 38, 18, 4, 4, 36, 26, 8, 13, 10, 57, 37, 29, 8, 73, 17, 78, 48, 30, 40, 25, 23, 11, 10, 2, 2, 2, 3, 3, 3, 3, 3, 2, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 6, 5, 5, 3, 5, 25, 6, 7, 47, 12, 6, 32, 3, 3, 4, 3, 3, 3, 3, 3, 4, 5, 4, 4], "source": "Gregor Quendel - Designed Ice - Sequences 02.mp3"},
"Ice Sequences 01":{"author": "Gregor Quendel", "group": "Cinematic", "url": "media/foley/free33.mp3", "length": 3.621395833333333, "peaks": [2, 1, 2, 3, 2, 2, 2, 1, 2, 2, 2, 3, 4, 5, 53, 51, 33, 26, 30, 32, 33, 21, 22, 54, 35, 15, 61, 62, 35, 33, 19, 21, 7, 11, 7, 59, 57, 26, 14, 20, 9, 20, 8, 8, 27, 27, 40, 30, 23, 27, 19, 10, 1, 1, 3, 74, 21, 76, 78, 16, 36, 26, 67, 65, 42, 44, 63, 52, 40, 43, 36, 40, 48, 56, 36, 44, 47, 29, 18, 18, 12, 6, 6, 4, 23, 35, 22, 23, 17, 10, 33, 13, 20, 4, 4, 9, 25, 25, 11, 11, 32, 17, 18, 16, 7, 18, 12, 13, 17, 20, 7, 7, 9, 11, 11, 31, 8, 1, 1, 1, 0, 1, 1, 1, 1, 2, 1, 0, 0, 1, 1, 0, 1, 1, 2, 1, 1, 0, 1, 1], "source": "Gregor Quendel - Designed Ice - Sequences 01.mp3"},
"Circuits Sfx 24":{"author": "Gregor Quendel", "group": "Cinematic", "url": "media/foley/free34.mp3", "length": 3.3642708333333333, "peaks": [8, 4, 9, 12, 4, 5, 47, 5, 3, 2, 5, 3, 3, 7, 77, 15, 4, 14, 4, 3, 2, 4, 3, 74, 6, 3, 2, 3, 4, 6, 8, 5, 4, 4, 4, 8, 5, 5, 6, 7, 10, 8, 14, 9, 15, 7, 13, 4, 69, 14, 4, 8, 11, 4, 6, 4, 7, 8, 4, 3, 5, 3, 4, 8, 8, 9, 3, 10, 7, 5, 6, 6, 4, 4, 7, 6, 6, 10, 12, 7, 6, 7, 38, 78, 8, 8, 13, 3, 5, 6, 72, 5, 4, 3, 3, 2, 4, 2, 3, 5, 9, 8, 12, 8, 8, 5, 3, 8, 5, 8, 11, 15, 12, 11, 8, 8, 8, 5, 75, 19, 5, 9, 10, 3, 2, 4, 4, 2, 12, 19, 1, 3, 3, 26, 5, 1, 1, 1, 1, 0], "source": "Gregor Quendel - Designed Circuits - Sfx 24.mp3"},
"Circuits Hum 06":{"author": "Gregor Quendel", "group": "Cinematic", "url": "media/foley/free35.mp3", "length": 5.0, "peaks": [58, 58, 76, 56, 66, 77, 78, 65, 76, 75, 67, 42, 73, 72, 75, 66, 62, 65, 70, 61, 77, 77, 78, 77, 69, 72, 62, 68, 71, 73, 54, 72, 63, 65, 53, 67, 76, 56, 69, 75, 49, 73, 63, 64, 74, 73, 77, 78, 51, 67, 52, 40, 64, 68, 73, 78, 75, 77, 78, 75, 76, 49, 54, 66, 67, 75, 75, 57, 49, 76, 64, 64, 57, 68, 77, 69, 64, 66, 45, 35, 73, 45, 75, 64, 69, 64, 41, 68, 60, 43, 53, 51, 52, 60, 49, 42, 44, 49, 38, 43, 29, 42, 29, 29, 32, 28, 27, 40, 42, 29, 39, 35, 29, 22, 17, 27, 20, 20, 26, 26, 22, 23, 25, 21, 28, 24, 27, 17, 12, 16, 8, 11, 14, 14, 13, 15, 9, 11, 7, 6], "source": "Gregor Quendel - Designed Circuits - Hum 06.mp3"},
"Circuits Interference 18":{"author": "Gregor Quendel", "group": "Cinematic", "url": "media/foley/free36.mp3", "length": 5.0, "peaks": [28, 23, 25, 28, 23, 22, 24, 31, 31, 29, 25, 26, 32, 21, 21, 25, 28, 34, 24, 23, 23, 28, 31, 26, 22, 19, 45, 30, 30, 28, 36, 35, 35, 33, 36, 38, 42, 40, 44, 39, 39, 43, 42, 43, 43, 42, 43, 42, 40, 40, 47, 51, 16, 13, 17, 78, 73, 40, 28, 27, 29, 27, 26, 30, 33, 35, 35, 35, 30, 32, 38, 35, 32, 35, 36, 36, 31, 35, 33, 30, 30, 24, 18, 17, 14, 15, 48, 36, 28, 39, 28, 41, 27, 25, 21, 22, 21, 20, 23, 23, 38, 32, 31, 25, 29, 39, 35, 30, 36, 39, 36, 33, 42, 37, 38, 38, 38, 43, 40, 38, 40, 40, 33, 35, 39, 36, 40, 41, 39, 31, 32, 27, 32, 31, 29, 38, 39, 39, 40, 39], "source": "Gregor Quendel - Designed Circuits - Interference 18.mp3"},
"Atmospheres Sub 003 III":{"author": "Gregor Quendel", "group": "Cinematic", "url": "media/foley/free37.mp3", "length": 5.0, "peaks": [33, 37, 42, 36, 29, 25, 22, 20, 33, 42, 43, 42, 22, 32, 22, 36, 25, 48, 49, 39, 30, 26, 22, 15, 7, 10, 17, 13, 11, 15, 12, 13, 11, 11, 7, 9, 9, 9, 16, 16, 14, 13, 10, 8, 9, 12, 11, 9, 15, 20, 11, 13, 26, 32, 67, 78, 76, 71, 62, 67, 53, 55, 54, 53, 46, 59, 71, 68, 64, 62, 71, 73, 76, 75, 66, 64, 65, 59, 50, 64, 45, 44, 44, 43, 56, 50, 63, 50, 63, 59, 40, 53, 49, 66, 32, 26, 26, 23, 20, 14, 25, 30, 37, 32, 28, 20, 21, 40, 37, 53, 39, 72, 55, 36, 42, 33, 23, 37, 16, 24, 21, 16, 15, 15, 24, 8, 20, 15, 18, 22, 13, 30, 30, 25, 27, 19, 32, 32, 21, 11], "source": "Gregor Quendel - Designed Atmospheres - Sub - 003 - III.mp3"},
"Atmospheres Wind 001 II":{"author": "Gregor Quendel", "group": "Cinematic", "url": "media/foley/free38.mp3", "length": 3.9833125, "peaks": [1, 3, 4, 7, 9, 9, 13, 15, 18, 21, 25, 25, 22, 28, 31, 28, 37, 38, 34, 31, 38, 46, 45, 47, 57, 42, 48, 54, 51, 50, 64, 60, 53, 63, 78, 68, 55, 69, 54, 64, 69, 73, 58, 48, 61, 50, 57, 54, 46, 50, 69, 65, 53, 48, 43, 57, 66, 50, 63, 50, 29, 33, 54, 45, 54, 49, 30, 28, 61, 42, 60, 45, 43, 44, 26, 56, 51, 56, 37, 62, 40, 47, 61, 32, 47, 56, 53, 51, 67, 59, 35, 32, 30, 56, 58, 45, 39, 41, 50, 37, 42, 41, 53, 36, 46, 33, 43, 29, 35, 44, 56, 20, 29, 37, 31, 41, 18, 32, 42, 30, 36, 39, 35, 37, 27, 42, 26, 41, 32, 30, 31, 32, 29, 31, 40, 47, 39, 22, 29, 31], "source": "Gregor Quendel - Designed Atmospheres - Wind - 001 - II.mp3"},
"Rocks Sequences 24":{"author": "Gregor Quendel", "group": "Cinematic", "url": "media/foley/free39.mp3", "length": 5.0, "peaks": [1, 2, 2, 4, 10, 10, 13, 22, 23, 26, 14, 15, 19, 33, 22, 24, 26, 31, 15, 32, 24, 9, 12, 21, 11, 9, 9, 7, 6, 9, 19, 26, 13, 14, 11, 26, 53, 48, 35, 21, 23, 22, 30, 36, 32, 43, 53, 47, 48, 52, 34, 51, 33, 47, 39, 78, 74, 51, 55, 72, 61, 58, 55, 60, 47, 41, 48, 39, 30, 39, 37, 43, 39, 45, 39, 57, 38, 40, 44, 31, 31, 16, 18, 42, 32, 23, 12, 8, 10, 16, 20, 19, 26, 45, 50, 33, 37, 49, 45, 56, 49, 57, 46, 56, 40, 54, 38, 26, 33, 30, 31, 21, 31, 31, 23, 23, 18, 24, 16, 14, 60, 54, 49, 50, 52, 53, 57, 47, 32, 27, 35, 28, 33, 34, 14, 22, 32, 30, 19, 7], "source": "Gregor Quendel - Designed Rocks - Sequences 24.mp3"},
"Rocks Sequences 02":{"author": "Gregor Quendel", "group": "Cinematic", "url": "media/foley/free40.mp3", "length": 5.0, "peaks": [30, 58, 35, 21, 40, 73, 39, 54, 13, 15, 28, 25, 37, 17, 38, 42, 24, 18, 10, 12, 14, 11, 11, 13, 15, 7, 33, 9, 49, 52, 12, 8, 10, 13, 8, 38, 30, 9, 8, 13, 24, 32, 43, 22, 20, 6, 21, 14, 39, 33, 24, 15, 50, 73, 51, 78, 68, 64, 50, 63, 60, 57, 57, 57, 58, 16, 63, 21, 36, 18, 61, 38, 22, 47, 14, 15, 32, 40, 17, 12, 21, 6, 19, 13, 17, 15, 15, 13, 14, 18, 18, 37, 35, 36, 47, 30, 20, 19, 43, 38, 18, 45, 42, 17, 10, 39, 52, 48, 34, 32, 42, 55, 48, 35, 51, 54, 43, 23, 31, 35, 14, 37, 57, 35, 37, 49, 36, 27, 24, 56, 24, 20, 29, 21, 13, 17, 29, 61, 54, 43], "source": "Gregor Quendel - Designed Rocks - Sequences 02.mp3"},
"Rocks 09":{"author": "Gregor Quendel", "group": "Cinematic", "url": "media/foley/free41.mp3", "length": 4.074125, "peaks": [5, 9, 13, 27, 23, 26, 46, 32, 33, 32, 29, 42, 28, 43, 78, 32, 41, 32, 22, 24, 37, 36, 37, 26, 30, 20, 28, 30, 24, 29, 48, 32, 17, 21, 34, 25, 24, 23, 28, 30, 52, 35, 29, 23, 32, 28, 16, 23, 28, 20, 19, 23, 23, 30, 20, 19, 16, 25, 29, 16, 21, 37, 34, 26, 23, 25, 22, 20, 15, 22, 21, 24, 22, 24, 17, 22, 39, 20, 17, 17, 24, 19, 17, 21, 18, 21, 15, 14, 20, 14, 16, 20, 18, 21, 27, 19, 24, 15, 20, 15, 18, 16, 12, 11, 10, 12, 21, 11, 12, 15, 10, 12, 12, 9, 16, 8, 8, 7, 7, 9, 7, 6, 5, 5, 7, 7, 4, 10, 4, 5, 3, 2, 2, 2, 3, 2, 1, 1, 1, 0], "source": "Gregor Quendel - Designed Rocks - Elements 09.mp3"},
"Mecha Sequences Mechanisms 01":{"author": "Gregor Quendel", "group": "Cinematic", "url": "media/foley/free42.mp3", "length": 4.719729166666666, "peaks": [21, 31, 62, 7, 16, 22, 34, 14, 16, 22, 31, 8, 17, 20, 29, 6, 25, 33, 8, 23, 14, 37, 11, 9, 7, 6, 6, 6, 6, 5, 5, 3, 9, 17, 11, 32, 30, 6, 14, 7, 6, 14, 5, 16, 6, 7, 14, 8, 7, 53, 25, 78, 23, 22, 16, 9, 22, 19, 17, 15, 7, 6, 7, 6, 6, 6, 23, 19, 21, 13, 15, 7, 12, 15, 5, 12, 13, 5, 10, 8, 6, 8, 5, 5, 5, 2, 2, 3, 2, 2, 2, 2, 1, 2, 2, 2, 2, 19, 10, 17, 4, 5, 6, 6, 6, 4, 5, 7, 4, 5, 5, 6, 4, 5, 4, 4, 4, 6, 6, 5, 6, 5, 5, 5, 7, 7, 6, 6, 6, 6, 7, 6, 7, 6, 5, 5, 6, 5, 5, 5], "source": "Gregor Quendel - Designed Mecha - Sequences - Mechanisms 01.mp3"},
"Mecha Impact 01":{"author": "Gregor Quendel", "group": "Cinematic", "url": "media/foley/free43.mp3", "length": 2.0792916666666668, "peaks": [59, 77, 78, 41, 30, 49, 47, 39, 42, 49, 31, 46, 41, 31, 38, 33, 31, 33, 24, 31, 27, 21, 24, 42, 43, 37, 35, 24, 42, 26, 26, 39, 18, 22, 25, 16, 23, 14, 16, 25, 18, 19, 16, 11, 25, 13, 24, 16, 15, 15, 20, 23, 15, 11, 19, 13, 11, 13, 13, 13, 12, 12, 13, 10, 9, 7, 8, 14, 9, 12, 8, 13, 10, 16, 13, 18, 25, 22, 19, 23, 22, 18, 14, 20, 19, 19, 12, 9, 10, 11, 9, 7, 7, 9, 11, 9, 5, 6, 4, 4, 4, 6, 5, 4, 3, 2, 2, 3, 4, 2, 1, 2, 2, 1, 2, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 3, 1, 0, 0, 1, 1, 1, 1, 0, 1, 0, 0, 0], "source": "Gregor Quendel - Designed Mecha - Elements - Impact 01.mp3"},
"Mecha Mechanism 01":{"author": "Gregor Quendel", "group": "Cinematic", "url": "media/foley/free44.mp3", "length": 1.9276458333333333, "peaks": [1, 26, 17, 15, 7, 1, 0, 1, 2, 1, 22, 37, 34, 42, 2, 1, 1, 5, 15, 21, 17, 5, 1, 1, 5, 10, 62, 46, 41, 27, 4, 10, 16, 36, 33, 34, 28, 20, 43, 49, 58, 41, 50, 26, 6, 3, 15, 42, 37, 39, 39, 56, 49, 46, 40, 36, 19, 78, 40, 4, 11, 21, 34, 38, 45, 48, 45, 27, 9, 8, 7, 6, 6, 4, 6, 6, 18, 20, 43, 45, 46, 45, 34, 27, 22, 14, 10, 7, 4, 4, 4, 4, 4, 4, 6, 6, 21, 26, 42, 48, 58, 46, 50, 52, 48, 42, 42, 34, 39, 33, 33, 35, 37, 53, 40, 43, 25, 12, 8, 10, 6, 7, 6, 12, 5, 4, 4, 4, 2, 3, 2, 1, 1, 0, 0, 1, 1, 1, 1, 0], "source": "Gregor Quendel - Designed Mecha - Elements - Mechanism 01.mp3"},
"Fire Impacts Complex 04":{"author": "Gregor Quendel", "group": "Cinematic", "url": "media/foley/free45.mp3", "length": 2.85125, "peaks": [19, 49, 75, 77, 78, 77, 77, 78, 77, 59, 60, 58, 56, 56, 60, 78, 76, 76, 66, 67, 66, 77, 71, 69, 62, 77, 63, 46, 46, 60, 39, 39, 28, 38, 31, 23, 33, 44, 40, 56, 39, 31, 15, 34, 21, 21, 19, 16, 24, 26, 29, 29, 38, 24, 23, 13, 31, 32, 19, 36, 35, 35, 25, 42, 42, 44, 32, 23, 23, 27, 26, 37, 20, 35, 23, 22, 20, 21, 20, 23, 16, 22, 27, 41, 50, 49, 53, 76, 70, 29, 17, 29, 16, 26, 19, 29, 26, 14, 12, 20, 12, 14, 19, 13, 15, 15, 19, 14, 12, 19, 8, 12, 9, 8, 4, 7, 7, 7, 6, 5, 4, 3, 4, 4, 1, 2, 3, 2, 3, 2, 2, 2, 3, 2, 1, 1, 1, 1, 1, 1], "source": "Gregor Quendel - Designed Fire - Impacts - Complex 04.mp3"},
"Fire Textures Glitch Ripples":{"author": "Gregor Quendel", "group": "Cinematic", "url": "media/foley/free46.mp3", "length": 3.313083333333333, "peaks": [2, 11, 23, 24, 27, 43, 48, 37, 30, 53, 54, 67, 26, 78, 74, 56, 42, 72, 32, 56, 38, 41, 58, 46, 64, 28, 53, 44, 58, 65, 72, 48, 43, 58, 39, 37, 58, 34, 24, 31, 65, 17, 27, 75, 31, 67, 70, 67, 31, 28, 36, 50, 26, 58, 38, 64, 42, 43, 39, 54, 35, 41, 58, 45, 36, 28, 42, 56, 47, 54, 49, 42, 50, 31, 64, 45, 35, 65, 34, 44, 55, 34, 34, 44, 32, 31, 40, 72, 46, 27, 26, 33, 55, 65, 53, 30, 43, 45, 58, 40, 32, 35, 63, 37, 46, 36, 30, 69, 27, 40, 43, 39, 24, 32, 43, 48, 68, 56, 41, 40, 56, 36, 52, 73, 49, 40, 53, 57, 62, 39, 50, 49, 42, 41, 37, 38, 61, 37, 49, 32], "source": "Gregor Quendel - Designed Fire - Textures - Glitch Ripples.mp3"},
"Fire Swooshes Burst Evolving 19":{"author": "Gregor Quendel", "group": "Cinematic", "url": "media/foley/free47.mp3", "length": 3.4791666666666665, "peaks": [1, 2, 2, 2, 3, 4, 6, 11, 14, 17, 14, 21, 24, 28, 49, 35, 53, 64, 77, 78, 57, 41, 14, 14, 21, 27, 30, 18, 22, 31, 34, 24, 24, 49, 43, 39, 23, 25, 32, 21, 21, 20, 19, 20, 21, 21, 24, 22, 23, 26, 36, 33, 41, 48, 61, 75, 41, 78, 77, 76, 77, 75, 77, 77, 76, 67, 77, 59, 77, 70, 78, 56, 78, 65, 70, 72, 44, 56, 76, 60, 77, 78, 66, 78, 74, 46, 69, 67, 76, 69, 75, 77, 70, 60, 70, 66, 69, 77, 77, 77, 74, 77, 38, 61, 30, 47, 36, 35, 13, 43, 33, 23, 32, 41, 36, 48, 29, 24, 16, 30, 28, 26, 35, 23, 35, 34, 37, 30, 48, 43, 36, 41, 28, 24, 29, 46, 51, 41, 30, 29], "source": "Gregor Quendel - Designed Fire - Swooshes - Burst Evolving 19.mp3"},
"Fire Winds Swoosh 04":{"author": "Gregor Quendel", "group": "Cinematic", "url": "media/foley/free48.mp3", "length": 5.0, "peaks": [58, 52, 61, 46, 50, 59, 53, 48, 53, 58, 50, 66, 68, 71, 59, 46, 46, 51, 64, 48, 70, 61, 36, 58, 50, 48, 65, 46, 52, 37, 37, 44, 52, 49, 67, 54, 49, 41, 63, 53, 56, 67, 59, 58, 45, 76, 40, 72, 72, 68, 67, 72, 48, 73, 59, 78, 72, 46, 75, 76, 51, 42, 43, 41, 34, 51, 57, 48, 40, 41, 66, 42, 48, 40, 36, 24, 30, 27, 29, 31, 30, 34, 30, 23, 28, 28, 30, 53, 35, 35, 30, 29, 23, 29, 44, 31, 34, 25, 29, 27, 21, 32, 25, 38, 40, 38, 32, 23, 26, 34, 26, 26, 33, 33, 29, 32, 20, 24, 42, 38, 55, 61, 62, 17, 45, 52, 39, 48, 36, 39, 25, 28, 31, 65, 64, 54, 43, 41, 31, 17], "source": "Gregor Quendel - Designed Fire - Winds - Swoosh 04.mp3"},
"Fire Short Swoosh Burst Sizzling 01":{"author": "Gregor Quendel", "group": "Cinematic", "url": "media/foley/free49.mp3", "length": 2.0881875, "peaks": [1, 3, 1, 4, 3, 12, 10, 19, 17, 14, 6, 14, 7, 25, 9, 11, 16, 19, 36, 24, 9, 9, 8, 20, 16, 15, 18, 16, 22, 25, 26, 39, 21, 23, 23, 16, 30, 23, 28, 31, 36, 44, 44, 56, 42, 35, 47, 36, 36, 42, 41, 57, 71, 37, 45, 41, 57, 42, 40, 52, 56, 67, 74, 57, 63, 78, 52, 64, 51, 54, 59, 50, 32, 27, 28, 22, 21, 19, 19, 14, 14, 8, 8, 7, 6, 9, 6, 7, 4, 3, 4, 3, 4, 2, 2, 3, 2, 2, 2, 2, 2, 3, 3, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 2, 3, 1, 1, 1, 2, 1, 1, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0], "source": "Gregor Quendel - Designed Fire - Short - Swoosh Burst Sizzling 01.mp3"},
"Plastic Ripping 03":{"author": "Gregor Quendel", "group": "Cinematic", "url": "media/foley/free50.mp3", "length": 2.88125, "peaks": [8, 42, 20, 43, 44, 73, 43, 33, 27, 54, 68, 39, 39, 41, 78, 70, 32, 25, 45, 28, 18, 8, 14, 15, 21, 25, 29, 34, 33, 38, 29, 39, 22, 31, 39, 25, 35, 37, 32, 33, 50, 28, 33, 44, 35, 30, 25, 21, 33, 35, 21, 24, 32, 32, 24, 27, 45, 22, 24, 21, 18, 18, 18, 29, 41, 18, 25, 29, 13, 23, 15, 27, 12, 15, 14, 17, 9, 15, 18, 19, 10, 13, 18, 30, 12, 14, 11, 13, 24, 9, 9, 15, 12, 8, 10, 11, 7, 6, 10, 9, 11, 9, 6, 5, 12, 13, 6, 7, 8, 18, 11, 4, 5, 8, 17, 10, 4, 6, 6, 12, 11, 4, 3, 2, 4, 7, 4, 2, 2, 3, 2, 1, 3, 3, 1, 0, 0, 0, 1, 1], "source": "Gregor Quendel - Designed Plastic - Elements - Ripping 03.mp3"},
"Plastic Creaking 04":{"author": "Gregor Quendel", "group": "Cinematic", "url": "media/foley/free51.mp3", "length": 2.922833333333333, "peaks": [2, 5, 8, 28, 9, 22, 30, 28, 22, 22, 41, 40, 56, 26, 23, 78, 45, 31, 51, 68, 58, 34, 60, 33, 13, 31, 12, 26, 27, 28, 12, 9, 6, 11, 19, 14, 22, 16, 15, 35, 19, 15, 19, 17, 20, 14, 7, 19, 13, 26, 10, 7, 18, 12, 11, 18, 14, 5, 5, 8, 9, 10, 13, 14, 40, 15, 6, 6, 7, 9, 8, 6, 9, 6, 9, 2, 11, 8, 8, 15, 8, 7, 21, 6, 8, 6, 5, 5, 5, 5, 2, 5, 2, 4, 5, 7, 4, 5, 5, 6, 2, 4, 2, 1, 3, 3, 3, 2, 8, 10, 5, 1, 1, 4, 9, 4, 1, 2, 1, 2, 1, 2, 1, 3, 2, 2, 2, 1, 1, 2, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0], "source": "Gregor Quendel - Designed Plastic - Elements - Creaking 04.mp3"},
"Plastic Liquid 17":{"author": "Gregor Quendel", "group": "Cinematic", "url": "media/foley/free52.mp3", "length": 1.3209791666666666, "peaks": [2, 6, 2, 35, 17, 12, 5, 6, 31, 33, 30, 17, 5, 32, 34, 31, 13, 31, 29, 28, 22, 16, 41, 47, 46, 64, 42, 78, 50, 58, 45, 14, 50, 46, 48, 36, 29, 32, 64, 36, 14, 69, 14, 37, 61, 14, 29, 54, 17, 20, 37, 58, 28, 26, 51, 25, 45, 35, 24, 28, 34, 53, 56, 22, 35, 61, 38, 19, 65, 56, 63, 23, 26, 44, 55, 50, 37, 37, 56, 65, 44, 25, 16, 64, 30, 25, 25, 24, 50, 16, 17, 11, 24, 24, 63, 16, 7, 19, 17, 22, 14, 8, 20, 6, 3, 2, 13, 3, 4, 5, 2, 3, 4, 10, 3, 6, 4, 2, 4, 3, 1, 6, 2, 2, 1, 1, 2, 2, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0], "source": "Gregor Quendel - Designed Plastic - Elements - Liquid 17.mp3"},
"Plastic Sfx 03":{"author": "Gregor Quendel", "group": "Cinematic", "url": "media/foley/free53.mp3", "length": 1.3182291666666666, "peaks": [1, 1, 3, 4, 7, 6, 20, 21, 9, 6, 24, 43, 9, 65, 35, 20, 44, 40, 6, 8, 17, 19, 52, 18, 6, 17, 18, 52, 26, 34, 70, 78, 62, 23, 13, 13, 15, 20, 7, 16, 7, 4, 11, 6, 8, 10, 10, 13, 29, 7, 42, 64, 36, 18, 18, 37, 26, 18, 20, 30, 14, 4, 9, 10, 5, 4, 9, 9, 3, 8, 8, 9, 4, 5, 5, 6, 8, 3, 3, 7, 11, 12, 9, 3, 13, 9, 21, 2, 12, 5, 9, 19, 6, 9, 12, 2, 8, 17, 7, 4, 10, 2, 4, 5, 12, 2, 4, 3, 10, 2, 3, 2, 1, 4, 3, 9, 1, 0, 2, 2, 2, 2, 5, 0, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0], "source": "Gregor Quendel - Designed Plastic - Elements - Sfx 03.mp3"},
"Sci-Fi AlienChime":{"author": "Gregor Quendel", "group": "Cinematic", "url": "media/foley/free54.mp3", "length": 5.0, "peaks": [45, 17, 18, 15, 12, 11, 11, 12, 9, 6, 5, 5, 4, 5, 9, 10, 7, 5, 5, 5, 4, 4, 3, 4, 4, 4, 3, 4, 5, 5, 4, 4, 3, 4, 5, 33, 8, 6, 6, 9, 11, 11, 11, 14, 15, 16, 12, 12, 18, 19, 25, 46, 31, 31, 31, 78, 67, 41, 34, 40, 30, 22, 23, 23, 19, 15, 16, 15, 13, 12, 13, 63, 50, 10, 12, 14, 12, 11, 12, 14, 23, 24, 25, 25, 28, 29, 27, 25, 23, 22, 23, 25, 23, 24, 23, 26, 27, 23, 23, 25, 23, 44, 55, 65, 58, 63, 71, 66, 51, 49, 45, 42, 44, 44, 41, 44, 37, 43, 35, 43, 38, 43, 59, 52, 39, 46, 43, 37, 34, 34, 40, 28, 30, 30, 25, 24, 26, 35, 25, 22], "source": "Gregor Quendel - Designed Sci-Fi - AlienChime.mp3"},
"Sci-Fi Circuits Error RobotSpeech":{"author": "Gregor Quendel", "group": "Cinematic", "url": "media/foley/free55.mp3", "length": 3.4960833333333334, "peaks": [25, 14, 17, 9, 6, 6, 5, 6, 7, 6, 6, 6, 7, 6, 10, 12, 1, 2, 5, 3, 4, 4, 2, 2, 1, 2, 1, 23, 6, 7, 11, 8, 6, 5, 16, 9, 8, 7, 6, 6, 32, 24, 14, 10, 12, 11, 19, 14, 62, 20, 12, 9, 8, 9, 9, 9, 42, 37, 14, 13, 12, 8, 4, 72, 13, 7, 5, 5, 6, 12, 14, 13, 16, 22, 22, 15, 11, 13, 9, 16, 78, 15, 19, 12, 10, 4, 25, 7, 4, 2, 2, 2, 2, 45, 7, 2, 1, 16, 10, 28, 13, 8, 10, 6, 4, 4, 4, 3, 3, 2, 30, 17, 9, 9, 9, 9, 8, 7, 9, 77, 22, 14, 13, 11, 11, 6, 76, 40, 45, 12, 14, 11, 10, 39, 15, 4, 5, 6, 17, 23], "source": "Gregor Quendel - Designed Sci-Fi - Circuits_Error_RobotSpeech.mp3"},
"Sci-Fi Counter 02":{"author": "Gregor Quendel", "group": "Cinematic", "url": "media/foley/free56.mp3", "length": 5.0, "peaks": [25, 21, 18, 16, 43, 29, 27, 38, 42, 20, 30, 14, 37, 35, 42, 48, 40, 30, 25, 29, 21, 33, 19, 39, 43, 21, 13, 49, 32, 20, 41, 25, 31, 44, 34, 22, 36, 27, 29, 32, 35, 16, 31, 35, 47, 22, 31, 24, 33, 41, 48, 36, 24, 22, 17, 78, 47, 27, 39, 24, 29, 23, 37, 43, 26, 26, 48, 35, 19, 46, 18, 36, 32, 28, 33, 29, 30, 25, 25, 32, 47, 28, 21, 21, 42, 37, 37, 32, 20, 45, 27, 18, 12, 22, 41, 28, 40, 40, 28, 21, 38, 34, 29, 19, 43, 26, 23, 44, 43, 24, 41, 28, 25, 33, 28, 18, 33, 35, 29, 36, 36, 31, 23, 22, 19, 20, 33, 32, 47, 20, 19, 22, 68, 33, 37, 18, 39, 26, 25, 27], "source": "Gregor Quendel - Designed Sci-Fi - Counter_02.mp3"},
"Sci-Fi SolarWind 01":{"author": "Gregor Quendel", "group": "Cinematic", "url": "media/foley/free57.mp3", "length": 5.0, "peaks": [39, 45, 44, 50, 54, 59, 53, 59, 49, 62, 59, 52, 43, 50, 50, 60, 52, 46, 48, 43, 54, 55, 51, 45, 46, 52, 57, 49, 64, 67, 66, 62, 65, 77, 57, 56, 62, 67, 57, 61, 60, 65, 66, 64, 62, 57, 57, 55, 52, 58, 65, 57, 55, 58, 68, 78, 64, 54, 61, 58, 49, 60, 54, 52, 47, 54, 49, 45, 55, 42, 54, 47, 51, 54, 59, 49, 48, 49, 40, 43, 55, 40, 40, 40, 35, 35, 37, 39, 35, 38, 34, 39, 36, 39, 34, 37, 29, 28, 36, 35, 27, 28, 27, 28, 25, 25, 21, 21, 21, 21, 19, 18, 17, 18, 22, 17, 17, 17, 14, 16, 16, 18, 17, 15, 14, 13, 13, 13, 11, 10, 12, 12, 11, 11, 10, 10, 11, 10, 9, 10], "source": "Gregor Quendel - Designed Sci-Fi - SolarWind_01.mp3"},
"Sci-Fi Subcycle":{"author": "Gregor Quendel", "group": "Cinematic", "url": "media/foley/free58.mp3", "length": 4.408520833333333, "peaks": [6, 10, 13, 13, 26, 27, 20, 37, 44, 40, 44, 49, 42, 55, 52, 51, 46, 59, 62, 64, 56, 45, 53, 57, 55, 63, 52, 57, 66, 53, 53, 67, 46, 68, 71, 48, 63, 59, 57, 62, 64, 46, 71, 61, 78, 76, 66, 60, 72, 71, 58, 62, 58, 48, 67, 57, 52, 75, 55, 60, 60, 53, 58, 64, 60, 55, 53, 56, 53, 57, 57, 50, 63, 54, 44, 62, 53, 50, 59, 54, 42, 52, 33, 39, 47, 39, 42, 41, 48, 43, 50, 46, 43, 53, 41, 37, 37, 40, 41, 25, 32, 31, 29, 37, 42, 36, 28, 30, 38, 31, 41, 27, 27, 27, 22, 17, 14, 20, 30, 28, 18, 26, 25, 33, 22, 22, 25, 30, 37, 48, 37, 42, 36, 32, 37, 49, 44, 45, 38, 42], "source": "Gregor Quendel - Designed Sci-Fi - Subcycle.mp3"},
"Sci-Fi Bowl Cybin 02":{"author": "Gregor Quendel", "group": "Cinematic", "url": "media/foley/free59.mp3", "length": 2.487833333333333, "peaks": [46, 41, 38, 30, 34, 32, 29, 24, 22, 23, 26, 28, 31, 31, 28, 25, 24, 27, 28, 29, 31, 29, 28, 25, 24, 24, 23, 27, 26, 26, 26, 31, 28, 28, 27, 25, 24, 24, 23, 22, 23, 25, 27, 27, 28, 31, 30, 27, 26, 29, 29, 35, 32, 30, 29, 33, 27, 33, 29, 36, 37, 36, 32, 31, 34, 36, 30, 39, 38, 29, 29, 33, 38, 49, 44, 42, 38, 38, 48, 39, 49, 57, 60, 47, 48, 57, 57, 51, 53, 65, 68, 59, 46, 58, 67, 61, 58, 51, 50, 67, 62, 68, 46, 75, 73, 63, 52, 66, 59, 77, 72, 68, 78, 74, 78, 58, 78, 69, 68, 45, 51, 42, 32, 43, 47, 32, 43, 42, 29, 34, 25, 28, 17, 15, 13, 10, 3, 0, 0, 0], "source": "Gregor Quendel - Designed Sci-Fi - Bowl_Cybin_02.mp3"},
"Sci-Fi MusicOfTheSpheres PrettyScape":{"author": "Gregor Quendel", "group": "Cinematic", "url": "media/foley/free60.mp3", "length": 5.0, "peaks": [46, 57, 50, 54, 42, 38, 43, 43, 41, 43, 58, 47, 45, 50, 52, 61, 50, 51, 50, 48, 42, 46, 37, 36, 35, 38, 33, 32, 35, 34, 38, 42, 41, 41, 30, 33, 34, 40, 29, 32, 26, 24, 28, 28, 27, 25, 38, 29, 31, 44, 48, 64, 46, 39, 74, 78, 70, 60, 47, 51, 54, 61, 47, 40, 49, 48, 30, 30, 28, 25, 34, 40, 39, 31, 30, 33, 37, 33, 31, 36, 41, 39, 41, 32, 34, 27, 25, 29, 36, 35, 35, 37, 34, 33, 41, 44, 51, 48, 42, 35, 25, 28, 26, 33, 30, 27, 29, 25, 27, 27, 25, 31, 27, 27, 34, 34, 45, 51, 43, 43, 51, 46, 34, 32, 30, 33, 27, 32, 30, 26, 31, 24, 31, 30, 26, 25, 27, 26, 27, 26], "source": "Gregor Quendel - Designed Sci-Fi - MusicOfTheSpheres_PrettyScape.mp3"},
"Sci-Fi Science 07":{"author": "Gregor Quendel", "group": "Cinematic", "url": "media/foley/free61.mp3", "length": 0.6738333333333333, "peaks": [0, 0, 0, 1, 3, 2, 10, 15, 48, 44, 23, 8, 11, 7, 14, 32, 44, 26, 13, 39, 59, 34, 17, 41, 44, 21, 19, 42, 41, 13, 12, 10, 11, 9, 11, 11, 26, 40, 33, 21, 17, 19, 17, 14, 24, 30, 20, 15, 10, 7, 10, 13, 20, 15, 13, 16, 21, 37, 37, 52, 78, 37, 30, 26, 24, 25, 16, 22, 21, 27, 20, 20, 29, 24, 21, 16, 32, 25, 17, 23, 25, 20, 22, 28, 16, 23, 32, 26, 21, 19, 25, 31, 20, 19, 21, 22, 31, 25, 26, 18, 12, 8, 7, 11, 11, 3, 4, 6, 4, 4, 1, 2, 2, 1, 1, 1, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0], "source": "Gregor Quendel - Designed Sci-Fi - Science_07.mp3"},
"Sci-Fi Noids Korvax 01":{"author": "Gregor Quendel", "group": "Cinematic", "url": "media/foley/free62.mp3", "length": 1.532625, "peaks": [30, 6, 20, 23, 23, 22, 19, 61, 72, 56, 50, 22, 42, 61, 59, 78, 63, 68, 56, 35, 52, 43, 75, 75, 65, 78, 71, 41, 71, 48, 38, 41, 59, 65, 63, 45, 29, 29, 29, 22, 34, 25, 24, 25, 40, 33, 33, 24, 42, 40, 35, 36, 26, 33, 34, 37, 46, 24, 45, 39, 36, 36, 33, 20, 22, 18, 19, 21, 14, 20, 21, 30, 39, 32, 42, 37, 35, 29, 23, 19, 20, 23, 18, 16, 12, 20, 20, 12, 12, 6, 5, 8, 7, 4, 5, 7, 6, 8, 8, 7, 7, 6, 4, 4, 3, 2, 3, 4, 2, 3, 2, 2, 1, 2, 2, 1, 1, 1, 1, 1, 2, 2, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0], "source": "Gregor Quendel - Designed Sci-Fi - Noids_Korvax_01.mp3"},
"Sci-Fi Aquapur 10":{"author": "Gregor Quendel", "group": "Cinematic", "url": "media/foley/free63.mp3", "length": 3.3788958333333334, "peaks": [35, 24, 15, 15, 14, 11, 11, 14, 11, 11, 19, 22, 47, 29, 36, 45, 66, 64, 56, 45, 69, 55, 52, 73, 31, 5, 14, 15, 78, 59, 44, 49, 32, 16, 7, 3, 20, 4, 1, 1, 0, 13, 63, 42, 34, 23, 29, 42, 12, 1, 6, 3, 6, 10, 56, 66, 44, 55, 63, 43, 14, 9, 6, 24, 47, 24, 23, 39, 28, 3, 2, 2, 18, 36, 51, 51, 34, 39, 16, 46, 49, 56, 69, 36, 39, 52, 46, 13, 28, 25, 56, 41, 48, 27, 19, 8, 24, 38, 37, 26, 11, 7, 2, 1, 13, 10, 15, 10, 14, 19, 15, 15, 17, 19, 11, 3, 1, 17, 5, 5, 1, 3, 3, 2, 5, 0, 6, 0, 2, 1, 4, 5, 3, 2, 2, 1, 0, 0, 0, 0], "source": "Gregor Quendel - Designed Sci-Fi - Aquapur_10.mp3"},
"Sci-Fi Summon 01":{"author": "Gregor Quendel", "group": "Cinematic", "url": "media/foley/free64.mp3", "length": 3.8649791666666666, "peaks": [14, 10, 9, 11, 9, 15, 13, 13, 15, 12, 10, 9, 14, 11, 13, 13, 17, 15, 16, 15, 18, 15, 15, 17, 15, 16, 15, 16, 16, 19, 20, 24, 22, 18, 14, 15, 16, 20, 18, 26, 26, 15, 22, 18, 17, 17, 20, 27, 19, 19, 17, 23, 22, 16, 25, 22, 20, 23, 20, 16, 27, 27, 28, 23, 33, 29, 23, 35, 34, 33, 30, 26, 25, 22, 26, 29, 31, 29, 41, 28, 29, 32, 37, 46, 43, 34, 45, 39, 44, 44, 36, 41, 39, 55, 60, 44, 38, 38, 54, 39, 53, 36, 41, 38, 57, 41, 37, 31, 40, 31, 41, 43, 47, 58, 51, 54, 54, 36, 52, 63, 50, 51, 50, 76, 62, 61, 65, 67, 52, 78, 60, 62, 66, 46, 50, 48, 43, 66, 48, 14], "source": "Gregor Quendel - Designed Sci-Fi - Summon_01.mp3"},
"Sci-Fi Tuner Chaoswhip 02":{"author": "Gregor Quendel", "group": "Cinematic", "url": "media/foley/free65.mp3", "length": 1.6329791666666666, "peaks": [30, 29, 25, 31, 28, 26, 22, 22, 42, 40, 39, 58, 41, 56, 59, 25, 36, 43, 32, 27, 27, 31, 21, 20, 12, 12, 13, 12, 13, 11, 10, 10, 8, 10, 6, 6, 7, 6, 14, 12, 32, 34, 39, 54, 51, 61, 78, 50, 49, 37, 36, 26, 22, 17, 17, 16, 13, 12, 10, 8, 7, 7, 8, 6, 5, 5, 5, 4, 6, 6, 8, 6, 10, 8, 9, 21, 21, 29, 45, 43, 49, 29, 33, 27, 29, 28, 24, 17, 14, 16, 16, 18, 15, 11, 9, 9, 11, 11, 7, 6, 5, 5, 4, 4, 5, 4, 4, 4, 6, 9, 12, 12, 14, 14, 12, 13, 12, 10, 7, 6, 6, 7, 6, 5, 5, 6, 3, 3, 3, 3, 3, 1, 1, 1, 0, 0, 0, 0, 0, 0], "source": "Gregor Quendel - Designed Sci-Fi - Tuner_Chaoswhip_02.mp3"},
"Sci-Fi Gourd Scramble":{"author": "Gregor Quendel", "group": "Cinematic", "url": "media/foley/free66.mp3", "length": 3.8169791666666666, "peaks": [48, 75, 54, 57, 74, 50, 61, 55, 60, 60, 49, 56, 50, 78, 40, 38, 39, 74, 45, 47, 35, 77, 52, 49, 53, 57, 59, 54, 61, 52, 50, 48, 47, 52, 46, 43, 48, 46, 49, 44, 42, 45, 50, 46, 41, 47, 50, 47, 47, 46, 44, 45, 48, 42, 46, 62, 40, 44, 49, 43, 41, 45, 45, 40, 42, 43, 45, 45, 46, 43, 42, 39, 44, 44, 41, 45, 42, 40, 41, 39, 44, 45, 48, 48, 46, 45, 48, 40, 43, 43, 49, 41, 56, 41, 40, 42, 44, 41, 43, 46, 40, 48, 44, 47, 48, 47, 48, 44, 42, 47, 44, 43, 45, 45, 40, 47, 44, 35, 50, 45, 42, 42, 47, 40, 35, 41, 44, 42, 42, 37, 43, 45, 42, 46, 31, 30, 32, 24, 16, 2], "source": "Gregor Quendel - Designed Sci-Fi - Gourd_Scramble.mp3"}
}
let fxDrag=null
function soundLibrary(){
 if(recording||delivering)return
 stop()
 const project=doc
 popup('Sound effects',`<style>
 dialog:has(#fxBrowser){width:min(580px,96vw);max-height:90vh;overflow:auto}
 #fxBrowser .row{display:flex;align-items:center;gap:8px;height:auto;margin:4px 0;overflow:visible}
 #fxBrowser .row>*{width:auto;flex:none;min-width:0}
 #fxBrowser .row label{display:flex;gap:8px;align-items:center}
 #fxBrowser .row .grow{flex:1}
 #fxBrowser #fxSearch{height:30px;padding-inline:9px}
 #fxBrowser #fxCategory{width:128px}
 #fxBrowser #fxList button{padding:4px 8px;height:28px}
 #fxBrowser #fxList span{line-height:1.3;overflow-wrap:anywhere}
 #fxBrowser #fxList small{line-height:1.5}
 #fxBrowser #fxList button[aria-pressed=true]{color:#ffcb66}
 #fxBrowser #fxList .row:hover{background:#35383f}
 #fxBrowser #fxList{scrollbar-gutter:stable}
 #fxBrowser summary{cursor:pointer}
 </style><div id="fxBrowser">
 <div class="row"><input id="fxSearch" type="search" aria-label="Search sounds" placeholder="Search sounds" style="flex:1;min-width:0"><select id="fxCategory" aria-label="Category"></select></div>
 <div class="row"><label>Track <select id="fxTrack"></select></label><i class="grow"></i><label>Level <input id="fxLevel" type="range" min="0" max="100" value="45"></label></div>
 <details id="fxAuto"><summary>Match sounds to V1 transitions</summary>
 <div class="row"><select id="fxLayers" aria-label="Sound layers"><option value="2">Accent + texture</option><option value="1">Accent only</option></select>
 <label><input type="checkbox" id="fxSnap" checked> Follow beats</label>
 <button class="mini" id="fxApply" disabled>Apply</button></div>
 <small>Uses open audio tracks. Detect music beats first to snap within 120 ms. Video stays in place.</small>
 <p id="fxPlan" role="status"></p></details>
 <p id="fxNote" role="status">Insert at playhead or drag a sound to an empty audio gap.</p>
 <div id="fxList" style="max-height:42vh;overflow:auto"></div>
 <details style="margin-top:10px"><summary>Recording credits · include when publishing</summary><div id="fxCredit" style="user-select:text;overflow-wrap:anywhere;line-height:1.5"></div></details></div>`)
 const track=$('#fxTrack'),note=$('#fxNote'),level=$('#fxLevel'),search=$('#fxSearch'),category=$('#fxCategory'),list=$('#fxList')
 for(const credit of Object.values(fxCredits)){
  const p=document.createElement('p');p.textContent=credit;$('#fxCredit').append(p)
 }
 const names=[...Object.keys(recordedBank),...soundStyles.slice(1)]
 for(const label of ['All','Favorites',...new Set(names.map(n=>recordedBank[n]?.group||'Synth'))])category.add(new Option(label,label))
 for(const t of soundRows())if(!doc.locked[t])track.add(new Option(trackName(t),t))
 track.value=[...track.options].map(o=>o.value).find(t=>!doc[t].some(c=>c.start<time+1.6&&c.end>time))||track.value
 let preview,gain,ticket=0,favorites=new Set()
 try{favorites=new Set(JSON.parse(localStorage.getItem('cinenvo.favorites')||'[]'))}catch{}
 const silence=()=>{ticket++;preview?.stop();preview=null}
 level.oninput=()=>{if(gain)gain.gain.value=Number(level.value)/100}
 dialog.addEventListener('close',silence,{once:true})
 async function placeEffect(name,t,start){
  if(project!==doc||!t||!soundRows().includes(t)||doc.locked[t]||recording||delivering)return toast('Choose an unlocked audio track.')
  const message=text=>{if(note.isConnected&&dialog.open)note.textContent=text;else toast(text)}
  const file=cueName(name),end=start+(recordedBank[name]?.length??libraryBuffer(name).duration)
  const existing=assets.get(file)
  if(existing&&!existing.builtin){
   if(!existing.audio||!existing.original||!await Portable.sameMedia(existing.original,recordedBank[name]?new File([await (await fetch(recordedBank[name].url)).arrayBuffer()],file):cueFile(name).original))return message('A different file has this name.')
   if(project!==doc||doc.locked[t]||recording||delivering)return
   existing.builtin=true
  }
  if(otherSound(doc,t,file))return message('Use the track containing this effect.')
  if(doc[t].some(c=>c.start<end&&c.end>start))return message('This space is occupied. Choose another track or move the playhead.')
  silence();registerCue(name);mark()
  const c={file,start,end,offset:0,level:Number(level.value)}
  doc[t].push(c);doc[t].sort((a,b)=>a.start-b.start)
  lane=t;idx=doc[t].indexOf(c);selectedAsset=file
  if(note.isConnected)dialog.close()
  draw()
 }
 function render(){
  list.replaceChildren()
  for(const name of names){
   const meta=recordedBank[name],group=meta?.group||'Synth'
   if(category.value==='Favorites'?!favorites.has(name):!['All',group].includes(category.value))continue
   if(![name,group,meta?.author].join(' ').toLowerCase().includes(search.value.trim().toLowerCase()))continue
   const row=document.createElement('div')
   row.className='row';row.draggable=true
   row.style.cssText='border-bottom:1px solid #444;padding:6px 0;cursor:grab'
   row.innerHTML='<button class="mini" aria-label="Favorite"></button><span style="flex:1;min-width:0"></span><button class="mini">Preview</button><button class="mini">Insert</button>'
   const [star,listen,insert]=row.querySelectorAll('button')
   const label=row.querySelector('span')
   label.textContent=name
   const sub=document.createElement('small');sub.style.cssText='display:block;color:#aaa'
   sub.textContent=meta?meta.author+' · '+meta.length.toFixed(2)+' s':'Synth'
   label.append(sub)
   function update(){star.textContent=favorites.has(name)?'★':'☆';star.setAttribute('aria-pressed',String(favorites.has(name)))}
   update()
   star.onclick=()=>{
    if(favorites.has(name))favorites.delete(name);else favorites.add(name)
    try{localStorage.setItem('cinenvo.favorites',JSON.stringify([...favorites]))}catch{}
    if(category.value==='Favorites')render();else update()
   }
   listen.onclick=async()=>{
    silence();sound()
    const current=ticket
    try{
     const buffer=meta?await ac.decodeAudioData(await (await fetch(meta.url)).arrayBuffer()):libraryBuffer(name)
     if(ticket!==current||!dialog.open||!row.isConnected)return
     preview=ac.createBufferSource();preview.buffer=buffer
     gain=ac.createGain();level.oninput()
     preview.connect(gain);gain.connect(ac.destination);preview.start()
     note.textContent=name+' · '+buffer.duration.toFixed(2)+' s'
    }catch{note.textContent='This sound could not be decoded.'}
   }
   insert.onclick=()=>placeEffect(name,track.value,time)
   row.ondragstart=e=>{
    fxDrag=(t,start)=>placeEffect(name,t,start)
    e.dataTransfer.setData('text/plain',cueName(name));e.dataTransfer.effectAllowed='copy'
    setTimeout(()=>{if(fxDrag&&note.isConnected)dialog.close()},0)
   }
   list.append(row)
  }
  if(!list.children.length)list.textContent='No matching sounds.'
 }
 search.oninput=category.onchange=render
 bindTransitionMatch(level,silence)
 render();search.focus()
}


// Each pair contains an accent and a quieter supporting texture.
function transitionPalette(name){
 if(/glitch|digital|pixel|rgb|signal|scan|block/i.test(name))return [['Circuits Interference 18','Fire Textures Glitch Ripples'],['Circuits Sfx 24','Sci-Fi Counter 02']]
 if(/zoom|impact|shake|crash|punch|slam/i.test(name))return [['Mecha Impact 01','Fire Short Swoosh Burst Sizzling 01'],['Fire Impacts Complex 04','Chest Hit']]
 if(/light|flash|prism|spark|lens/i.test(name))return [['Glass Hit','Sci-Fi AlienChime'],['Ice Sequences 02','Atmospheres Wind 001 II']]
 if(/dissolve|fade|blur|dream|liquid/i.test(name))return [['Atmospheres Wind 001 II','Plastic Liquid 17'],['Sci-Fi SolarWind 01','Ice Sequences 01']]
 return [['Fire Winds Swoosh 04','Leather Rustling'],['Sci-Fi Tuner Chaoswhip 02','Mecha Mechanism 01'],['Fire Swooshes Burst Evolving 19','Leather Hits']]
}
function transitionPlan(layers,snapBeats,level){
 const additions=[],rows=Object.fromEntries(soundIDs.map(t=>[t,[...(doc[t]||[])]]))
 const stats={additions,matched:0,snapped:0,skipped:0,partial:0}
 const music=snapBeats?soundRows().filter(t=>audible(t)&&audible(strip(t).route)).flatMap(t=>doc[t].filter(c=>c.beats)):[]
 const counts=new Map(),limit=contentLength(),fps=seqFPS()
 if(doc.off.video||!level)return stats
 for(const c of [...doc.video].sort((a,b)=>a.start-b.start)){
  if(!c.transition||c.transition==='None'||!previousShot(c,'video'))continue
  const center=cutSpan(c,doc.video).mid
  if((c.cutSound&&c.cutSound!=='Off')||soundRows().some(t=>doc[t].some(x=>x.fxCut===c.start))){
   stats.skipped++;continue
  }
  let hit=center,distance=.120001
  for(const m of music){
   if(center<m.start||center>=m.end)continue
   const step=60/m.beats.bpm,origin=m.start+m.beats.anchor-(m.offset||0)
   const beat=origin+Math.round((center-origin)/step)*step
   if(beat>=m.start&&beat<m.end&&Math.abs(beat-center)<distance){
    distance=Math.abs(beat-center);hit=beat
   }
  }
  const snapped=distance<=.12
  hit=Math.round(hit*fps)/fps
  const options=transitionPalette(c.transition),index=counts.get(c.transition)||0
  counts.set(c.transition,index+1)
  let placed=0
  for(let layer=0;layer<layers;layer++){
   for(let j=0;j<options.length;j++){
    const name=options[(index+j)%options.length][layer],meta=recordedBank[name],file=cueName(name)
    if(!meta||assets.has(file)&&!assets.get(file).builtin)continue
    const peak=(meta.peaks.indexOf(Math.max(...meta.peaks))+.5)*meta.length/meta.peaks.length
    const pre=Math.min(hit,peak,layer ? .48:.32),post=Math.min(limit-hit,meta.length-peak,layer ? .85:.6)
    const start=hit-pre,end=hit+post
    if(end-start<1/fps)continue
    const bound=soundIDs.find(t=>rows[t].some(x=>x.file===file))
    const track=soundIDs.find(t=>(!bound||bound===t)&&!doc.locked[t]&&audible(t)&&audible(strip(t).route)&&
     !rows[t].some(x=>x.start<end&&x.end>start))
    if(!track)continue
    const clip={file,start,end,offset:peak-pre,level:Math.max(1,Math.round(level*(layer ? .38:.75))),
     fxCut:c.start,mixFX:{fadeIn:Math.min(.018,pre/2),fadeOut:Math.min(.14,post/2)}}
    rows[track].push(clip);additions.push({track,clip,name});placed++;break
   }
   if(!placed)break
  }
  if(placed){stats.matched++;if(snapped)stats.snapped++;if(placed<layers)stats.partial++}
  else stats.skipped++
 }
 return stats
}
function bindTransitionMatch(level,silence){
 const button=$('#fxApply'),layers=$('#fxLayers'),beat=$('#fxSnap'),status=$('#fxPlan')
 const plan=()=>transitionPlan(Number(layers.value),beat.checked,Number(level.value))
 function preview(){
  const p=plan(),newTracks=new Set(p.additions.filter(x=>!doc[x.track]).map(x=>x.track))
  button.disabled=!p.additions.length
  const count=(n,label)=>n+' '+label+(n===1?'':'s')
  status.textContent=p.matched?[count(p.matched,'V1 transition'),count(p.additions.length,'clip'),p.snapped+' on beat',count(newTracks.size,'new track'),p.skipped+' skipped',p.partial+' partial'].join(' · '):
   'No matches. Check V1 transitions, existing sounds, level and available audio tracks.'
 }
 layers.onchange=beat.onchange=preview
 level.addEventListener('change',preview)
 $('#fxAuto').ontoggle=preview
 button.onclick=()=>{
  if(recording||delivering)return
  const p=plan()
  if(!p.additions.length)return preview()
  silence()
  for(const x of p.additions)registerCue(x.name)
  mark()
  for(const {track,clip} of p.additions)(doc[track]??=[]).push(clip)
  for(const t of new Set(p.additions.map(x=>x.track)))doc[t].sort((a,b)=>a.start-b.start)
  lane=p.additions[0].track;idx=doc[lane].indexOf(p.additions[0].clip)
  dialog.close();draw();toast('Added '+p.additions.length+' sound clips. Undo once to remove this pass.')
 }
}
