const $=s=>document.querySelector(s)
const film=$('video'),bar=$('input'),play=$('#play'),audio=$('#audio'),hint=$('.hint')
const clamp=x=>Math.min(1,Math.max(0,x))
const span=()=>Math.max(1,document.documentElement.scrollHeight-innerHeight)
const clock=s=>'00:'+String(Math.floor(s)).padStart(2,'0')
let duration=36,ready=false,playing=false,progress=clamp(scrollY/span()),lastScroll=-1
function draw(p){
 bar.value=Math.round(p*duration*1000)
 bar.style.setProperty('--p',100*p+'%')
 const time=clock(p*duration)+' / '+clock(Math.round(duration))
 $('output').textContent=time
 bar.setAttribute('aria-valuetext',time)
 film.style.setProperty("--focus", (72-22*clamp(p*12))+"%")
 const seconds=p*duration
 const market=seconds>=24
 const reveal=market?clamp((seconds-25)/2):clamp((seconds-12)/2)*clamp((20-seconds)/2)
 const place=market?'Mutrah Souq':'Muscat'
 if($('h1').textContent!==place){
  $('h1').textContent=place
  $('.caption small').textContent=market?'Chapter II':'Chapter I'
 }
 $('.caption').style.opacity=reveal
 $('.caption').style.transform='translateY('+((1-reveal)*18)+'px)'
 hint.textContent=playing||seconds>10?'':seconds<.6?'Scroll to open':'Scroll to explore'
 play.lastElementChild.textContent=playing?'Pause':p>.998?'Replay':'Play film'
 $('#play path').setAttribute('d',playing?'M4 2H7V16H4ZM11 2H14V16H11Z':'M4 2L16 9 4 16Z')
}
function sync(p){
 lastScroll=Math.round(span()*p)
 scrollTo(0,lastScroll)
}
let easing=0,goal=0
function scrub(now){
 const gap=goal-progress
 if(Math.abs(gap)<.0005){seek(goal);easing=0;return}
 seek(progress+gap*.26)
 easing=requestAnimationFrame(scrub)
}
function cancelScrub(){cancelAnimationFrame(easing);easing=0}
function stop(){
 cancelScrub()
 if(playing){playing=false;film.pause();progress=clamp(film.currentTime/duration);draw(progress)}
}
function seek(p){
 progress=clamp(p)
 if(!ready)return
 if(!film.seeking)film.currentTime=Math.min(progress*duration,duration-.01)
 draw(progress)
}
film.onseeked=()=>{
 if(!playing&&Math.abs(film.currentTime-progress*duration)>.021)seek(progress)
}
function tick(){
 if(!playing)return
 progress=clamp(film.currentTime/duration)
 sync(progress);draw(progress);requestAnimationFrame(tick)
}
play.onclick=async()=>{
 if(!ready)return
 if(playing)return stop()
 cancelScrub()
 if(progress>.998){progress=0;sync(0)}
 film.currentTime=progress*duration
 playing=true
 try{await film.play();tick()}catch{stop();hint.textContent='Press play to resume'}
}
audio.onclick=()=>{
 film.muted=!film.muted
 audio.setAttribute('aria-pressed',String(!film.muted))
 audio.lastElementChild.textContent=film.muted?'Sound off':'Sound on'
 if(!film.muted&&!playing)play.click()
}
film.onended=()=>{playing=false;progress=1;sync(1);draw(1)}
bar.oninput=()=>{const p=bar.value/bar.max;stop();sync(p);seek(p)}
addEventListener('scroll',()=>{
 if(Math.abs(scrollY-lastScroll)<.65)return
 lastScroll=-1
 if(playing)stop()
 goal=clamp(scrollY/span())
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)seek(goal)
 else if(!easing)easing=requestAnimationFrame(scrub)
},{passive:true})
let width=innerWidth
addEventListener('resize',()=>{
 if(width!==innerWidth){width=innerWidth;sync(progress)}
})
addEventListener('wheel',stop,{passive:true})
addEventListener('touchstart',e=>{if(!e.target.closest('button'))stop()},{passive:true})
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()})
addEventListener('keydown',e=>{
 if(e.target===bar||e.target.closest('button'))return
 if(e.code==='Space'){e.preventDefault();play.click()}
 if(['ArrowRight','ArrowLeft'].includes(e.key)){
  e.preventDefault();stop();seek(progress+(e.key==='ArrowRight'?1:-1)/duration);sync(progress)
 }
})
film.onloadeddata=()=>{
 duration=film.duration;bar.max=Math.round(duration*1000)
 ready=true;play.disabled=audio.disabled=false;seek(progress)
}
play.disabled=audio.disabled=true
function fail(){hint.textContent='Film unavailable · reload'}
film.onerror=fail
// Buffer the local, short-GOP encode so reverse scrubbing needs no byte-range requests.
async function buffer(){
 const response=await fetch('mutrah.mp4')
 if(!response.ok)throw Error()
 const size=Number(response.headers.get('content-length'))
 if(!size||!response.body)return response.blob()
 const reader=response.body.getReader(),chunks=[]
 let received=0
 for(;;){
  const {done,value}=await reader.read()
  if(done)break
  chunks.push(value);received+=value.byteLength
  bar.style.setProperty('--p',100*received/size+'%')
 }
 return new Blob(chunks,{type:'video/mp4'})
}
buffer()
 .then(blob=>film.src=URL.createObjectURL(blob)).catch(fail)
