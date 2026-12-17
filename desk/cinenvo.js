(()=>{
 const root=document.querySelector('.cv')
 if(!root)return
 const $=s=>root.querySelector(s),stage=$('.cv-stage'),dialog=$('dialog'),v=$('.cv-screen video'),player=$('dialog video'),select=$('select'),audio=$('.cv-audio'),path='/templates/cinenvo/'
 const labels={after:'After Hours',gravity:'Gravity',orbit:'Ignition',rim:'Game On',apex:'Apex',night:'Last Train',spin:'Spin',rush:'Rush',tidal:'Tidal'}
 const chapters={cut:1.26,grade:3.58,type:8.94,mix:9.26}
 let project=select.value,kind='edit',modalProject,visible=false,run=!matchMedia('(prefers-reduced-motion: reduce)').matches&&!navigator.connection?.saveData
 const mutedIcon=audio.innerHTML
 function load(el,key,type,offset=0){
  const edit=type==='edit',src=path+key+(edit?'-edit':'')
  el.poster=src+'.jpg'
  el.setAttribute('aria-label',labels[key]+(edit?' editing time-lapse':' film'))
  el.src=src+'.mp4'+(edit?'?v=35':'?v=34')
  el.onloadedmetadata=()=>{if(offset)el.currentTime=offset}
  el.muted=edit
  const panel=el===v?stage:dialog
  panel.querySelectorAll('[data-kind]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.kind===type)))
 }
 function sync(){if(run&&visible&&!document.hidden&&!dialog.open)v.play().catch(()=>{});else v.pause()}
 function set(type,initial=false){
  project=select.value;kind=type
  load(v,project,type,initial?1.25:0)
  audio.hidden=type==='edit'
  if(!initial)run=true
  sync()
 }
 function open(key,type,offset=0,paused=false){
  modalProject=key
  const notes=gallery.querySelector('[data-project="'+key+'"]').closest('article').querySelector('template')
  $('.cv-notes>div').replaceChildren(notes.content.cloneNode(true))
  v.pause()
  $('dialog strong').textContent=labels[key]
  load(player,key,type,offset)
  if(!dialog.open)dialog.showModal()
  if(!paused)player.play().catch(()=>{})
 }
 const gallery=$('.cv-pair')
 const keys=Array.from(gallery.querySelectorAll('[data-project]'),el=>el.dataset.project)
 dialog.querySelectorAll('[data-dir]').forEach(btn=>btn.onclick=()=>{
  const i=(keys.indexOf(modalProject)+Number(btn.dataset.dir)+keys.length)%keys.length
  open(keys[i],dialog.querySelector('[aria-pressed="true"]').dataset.kind)
 })
 select.onchange=()=>set(kind)
 stage.querySelectorAll('[data-kind]').forEach(b=>b.onclick=()=>set(b.dataset.kind))
 dialog.querySelectorAll('[data-kind]').forEach(b=>b.onclick=()=>open(modalProject,b.dataset.kind))
 root.querySelectorAll('[data-project]').forEach(b=>b.onclick=()=>open(b.dataset.project,b.dataset.view))
 root.querySelectorAll('[data-stage]').forEach(b=>b.onclick=()=>open('rush','edit',chapters[b.dataset.stage],true))
 $('.cv-expand').onclick=()=>open(project,kind,v.currentTime)
 $('.cv-close').onclick=()=>dialog.close()
 dialog.onclose=()=>{if(dialog.open)return;if(/^#(rim|after|gravity|orbit|apex|night|spin|rush|tidal)(-edit)?$/.test(location.hash))history.replaceState(null,'',location.pathname+location.search);player.pause();player.removeAttribute('src');player.load();sync()}
 v.onclick=()=>{run=v.paused;sync()}
 v.onkeydown=e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();v.click()}}
 v.onpause=v.onplay=()=>v.setAttribute('aria-pressed',String(!v.paused))
 audio.onclick=()=>{v.muted=!v.muted}
 v.onvolumechange=()=>{audio.innerHTML=v.muted?mutedIcon:mutedIcon.replace('M16 9L22 15M22 9L16 15','M16 9Q19 12 16 15M19 6Q25 12 19 18');audio.setAttribute('aria-label',v.muted?'Unmute':'Mute')}
 new IntersectionObserver(([e])=>{visible=e.isIntersecting;sync()}).observe(v)
 document.addEventListener('visibilitychange',sync)
 set('edit',true)
 function linkedPlayer(){
  const m=location.hash.match(/^#(rim|after|gravity|orbit|apex|night|spin|rush|tidal)(-edit)?$/)
  if(m)open(m[1],m[2]?'edit':'film',0,true)
 }
 window.addEventListener('hashchange',linkedPlayer)
 linkedPlayer()
})()
