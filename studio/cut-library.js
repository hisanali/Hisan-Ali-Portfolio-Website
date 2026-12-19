'use strict'
const cutStorage='studio.transitions.1'
function cutSettings(c){
 const data={transition:c.transition,frames:c.frames??15}
 if(!transitions.includes(data.transition)||!Number.isInteger(data.frames)||data.frames<2||data.frames>60)throw Error('Invalid cut')
 checkCinema(c)
 if(c.alignment)data.alignment=c.alignment
 if(c.cutCurve)data.cutCurve=c.cutCurve.slice()
 for(const k of ['cutPower','cutBlur','cutAngle','cutTrack','cutSound','cutFade','cutDb'])if(c[k]!=null)data[k]=c[k]
 return data
}
function readCuts(){
 const library={stars:[],saved:[]}
 try{
  const raw=JSON.parse(localStorage.getItem(cutStorage)||'{}')
  library.stars=transitions.filter(k=>raw.stars?.includes(k))
  for(const item of raw.saved||[]){
   try{
    if(typeof item.name==='string'&&item.name.trim()&&item.name.length<=32)
     library.saved.push({name:item.name,...cutSettings(item)})
   }catch{}
  }
 }catch{}
 return library
}
let cutImages
function cutSamples(){
 return cutImages??=Promise.all(['Summit','Inlet'].map(async name=>{
  const img=new Image(),canvas=document.createElement('canvas')
  img.src='media/'+name+'.jpg'
  await img.decode()
  canvas.width=256;canvas.height=144
  canvas.getContext('2d').drawImage(img,0,0,256,144)
  return canvas
 }))
}
function cutLibrary(root,c,prev){
 const panel=document.createElement('details')
 panel.className='cutLibrary'
 panel.innerHTML='<summary>Transition browser</summary><div class="cutTabs"><button>All</button><button>Favorites</button><button>Saved</button></div><form><input placeholder="Preset name" aria-label="Preset name" maxlength="32" required><button>Save cut</button></form><div class="cutTiles"></div>'
 const type=root.querySelector('[data-look="transition"]')
 type.parentElement.after(panel)
 const tabs=[...panel.querySelectorAll('.cutTabs button')],tiles=panel.querySelector('.cutTiles'),form=panel.querySelector('form'),field=form.querySelector('input')
 let tab=0,lib=readCuts()
 function persist(next){
  try{localStorage.setItem(cutStorage,JSON.stringify(next));lib=next;return true}
  catch{toast('Cannot save transition library');return false}
 }
 function apply(item){
  if(!prev||selected()!==c||doc.locked[lane]||recording||delivering)return toast('Select an unlocked clip after another clip')
  stop();mark()
  replaceCut(c,item)
  seek(cutMiddle(c,lane));draw()
  const next=root.querySelector('.cutLibrary')
  if(next){next.open=true;next.querySelectorAll('.cutTabs button')[tab].click();next.scrollIntoView({block:'nearest'})}
 }
 form.onsubmit=e=>{
  e.preventDefault()
  const name=field.value.trim()
  if(!name||!c.transition||!prev)return toast('Choose a cut and enter a name')
  if(lib.saved.some(x=>x.name.toLowerCase()===name.toLowerCase()))return toast('That name is already in use')
  if(persist({...lib,saved:[{name,...cutSettings(c)},...lib.saved]})){field.value='';show(2)}
 }
 function show(index){
  tab=index
  tabs.forEach((b,i)=>b.setAttribute('aria-pressed',i===tab))
  tiles.replaceChildren()
  const list=tab===2?lib.saved:(tab===1?lib.stars:transitions).map(transition=>({transition,frames:c.frames??15,alignment:c.alignment}))
  if(!list.length)tiles.textContent=tab===1?'Star a transition to keep it here.':'Name the current cut and choose Save cut.'
  list.forEach(item=>{
   const card=document.createElement('div')
   card.innerHTML='<button class="cutPick"><canvas width="256" height="144"></canvas><span></span></button><button class="cutPin"></button>'
   const pick=card.firstChild,pin=card.lastChild,label=item.name||item.transition,star=lib.stars.includes(item.transition)
   pick.lastChild.textContent=label
   pick.title=item.name?item.transition+' · '+item.frames+' frames':label
   pick.onclick=()=>apply(item)
   pick.onpointerdown=e=>dragCutCard(e,item)
   pin.textContent=item.name?'×':star?'★':'☆'
   pin.title=(item.name?'Remove preset ':star?'Unfavorite ':'Favorite ')+label
   pin.setAttribute('aria-label',pin.title)
   pin.onclick=()=>{
    if(item.name&&pin.textContent==='×'){pin.textContent='Delete';pin.onblur=()=>pin.textContent='×';return}
    const next=item.name?{...lib,saved:lib.saved.filter(x=>x!==item)}:{...lib,stars:star?lib.stars.filter(x=>x!==label):[...lib.stars,label]}
    if(persist(next)){
     if(!tab){pin.textContent=star?'☆':'★';pin.title=(star?'Favorite ':'Unfavorite ')+label;show(tab)}
     else show(tab)
    }
   }
   tiles.append(card)
   cutSamples().then(([a,b])=>{
    if(!card.isConnected)return
    const g=pick.firstChild.getContext('2d')
    function paint(t){
     const p=item.cutCurve?cutProgress(t,item.cutCurve):t
     renderCut(g,item,a,b,256,144,p,item.cutCurve?p:cutProgress(p))
    }
    const still=()=>paint(.36)
    still()
    let id
    function start(){
     if(id||matchMedia('(prefers-reduced-motion: reduce)').matches)return
     const begin=performance.now()
     function tick(now){
      if(!panel.open||!card.isConnected||document.hidden||playing||delivering||recording){end();return}
      const ms=item.frames*1000/seqFPS()
      paint(Math.min(1,(now-begin)%(ms+460)/ms))
      id=requestAnimationFrame(tick)
     }
     id=requestAnimationFrame(tick)
    }
    function end(){cancelAnimationFrame(id);id=0;still()}
    pick.onpointerenter=pick.onfocus=start
    pick.onpointerleave=pick.onblur=end
   }).catch(()=>pick.firstChild.hidden=true)
  })
 }
 tabs.forEach((b,i)=>b.onclick=()=>show(i))
 panel.ontoggle=()=>{if(panel.open)show(tab)}
}

// The incoming clip owns the transition. Never move a media boundary here.
function cutLimit(c){return Math.min(60,Math.floor((c.end-c.start)*seqFPS()+1e-6))}
function writableCut(t,c){
 return !recording&&!delivering&&!drag&&isVideo(t)&&!doc.locked[t]&&c&&!c.nest&&doc[t].includes(c)&&cutLimit(c)>=2&&previousShot(c,t)
}
function commitCut(t,c,item){
 if(!writableCut(t,c))return
 stop();mark()
 replaceCut(c,item)
 lane=t;idx=doc[t].indexOf(c)
 seek(cutMiddle(c,t));draw()
}
function preciseCutFrames(root,c,prev){
 const range=root.querySelector('[data-look=frames]'),field=document.createElement('input')
 field.type='number';field.min=2;field.step=1;field.max=60
 field.className='exactCut';field.setAttribute('aria-label','Exact transition frames')
 field.value=c.frames??15;field.disabled=!prev||!!doc.locked[lane]
 range.nextSibling.replaceWith(field)
 range.addEventListener('input',()=>field.value=range.value)
 field.onkeydown=e=>{if(e.key==='Enter')field.blur();if(e.key==='Escape'){field.value=c.frames??15;field.blur()}}
 field.onchange=()=>{
  if(!field.checkValidity()||!field.value||selected()!==c||recording||delivering||doc.locked[lane]){
   field.value=c.frames??15;return
  }
  if(+field.value===(c.frames??15))return
  range.value=field.value;range.oninput();range.onchange()
 }
}
function nearestCut(row,x){
 if(!row)return
 const t=row.dataset.lane
 if(!isVideo(t)||doc.locked[t])return
 const rect=row.getBoundingClientRect(),scale=rect.width/duration()
 let best,dist=15
 for(const c of doc[t]){
  const d=Math.abs(rect.left+c.start*scale-x)
  if(d<=dist&&writableCut(t,c)){best={c,t,row};dist=d}
 }
 return best
}
function cutGesture(e,move,done){
 if(!e.isPrimary||e.button!==0||recording||delivering||drag)return
 const el=e.currentTarget,id=e.pointerId
 e.stopPropagation()
 el.setPointerCapture(id)
 const hint=document.createElement('div')
 hint.className='cutHint'
 let moved=false
 function update(ev){
  if(ev.pointerId!==id)return
  if(!moved&&Math.hypot(ev.clientX-e.clientX,ev.clientY-e.clientY)<4)return
  moved=true
  if(!hint.isConnected)document.body.append(hint)
  hint.style.left=clamp(ev.clientX+12,0,innerWidth-210)+'px'
  hint.style.top=Math.max(0,ev.clientY-34)+'px'
  hint.textContent=move(ev)
 }
 function block(event){event.stopImmediatePropagation();event.preventDefault()}
 function key(ev){if(ev.key==='Escape'){ev.stopImmediatePropagation();el.addEventListener('click',block,true);window.addEventListener('pointerup',()=>setTimeout(()=>el.removeEventListener('click',block,true),0),{once:true,capture:true});finish()}}
 function finish(ev){
  if(ev?.pointerId!=null&&ev.pointerId!==id)return
  window.removeEventListener('keydown',key,true)
  window.removeEventListener('blur',finish)
  window.removeEventListener('pointermove',update,true)
  window.removeEventListener('pointerup',finish,true)
  el.removeEventListener('lostpointercapture',finish)
  hint.remove()
  if(el.hasPointerCapture(id))el.releasePointerCapture(id)
  if(moved){
   const suppress=event=>{event.stopImmediatePropagation();event.preventDefault()}
   el.addEventListener('click',suppress,true)
   setTimeout(()=>el.removeEventListener('click',suppress,true),0)
  }
  done(moved&&ev?.type==='pointerup')
 }
 window.addEventListener('keydown',key,true)
 window.addEventListener('blur',finish)
 window.addEventListener('pointermove',update,true)
 window.addEventListener('pointerup',finish,true)
 el.addEventListener('lostpointercapture',finish)
}
function dragCutCard(e,item){
 let target
 const guide=document.createElement('i')
 guide.className='cutGuide'
 cutGesture(e,ev=>{
  guide.remove()
  target=nearestCut(document.elementFromPoint(ev.clientX,ev.clientY)?.closest('.lane'),ev.clientX)
  if(!target)return 'Drop at a video cut'
  const {c,row,t}=target,span=cutSpan({...c,...item},frameShots(t)),frames=span.before+span.after
  guide.style.left=100*span.start/duration()+'%'
  guide.style.width=100*frames/seqFPS()/duration()+'%'
  row.append(guide)
  return item.transition+' · '+frames+' f'
 },ok=>{
  guide.remove()
  if(!ok)return
  if(!target)return toast('Drop between two touching clips on an unlocked video track.')
  commitCut(target.t,target.c,item)
  const panel=$('.cutLibrary')
  if(panel){panel.open=true;panel.scrollIntoView({block:'nearest'})}
 })
}
function mountCutHandles(){
 for(const clip of document.querySelectorAll('#lanes .clip.video')){
  const t=clip.parentElement.dataset.lane,c=doc[t][+clip.dataset.index]
  if(!c.transition||c.nest||!previousShot(c,t))continue
  const band=document.createElement('div'),grip=document.createElement('button')
  band.className='cutBand'
  const count=c.frames??15,shots=frameShots(t),reverse=c.alignment==='End'
  const size=n=>{
   const span=cutSpan({...c,frames:n},shots)
   band.style.left=100*span.start/duration()+'%'
   band.style.width=100*(span.end-span.start)/duration()+'%'
  }
  if(reverse){grip.style.left='-3px';grip.style.right='auto'}
  size(count)
  grip.title=c.transition+' · '+count+' frames · Drag or use ← / →'
  grip.setAttribute('aria-label',grip.title)
  grip.onpointerdown=e=>{
   e.stopPropagation()
   if(!writableCut(t,c))return
   let frames=count
   const rate=(reverse?-1:c.alignment==='Center'?2:1)*seqFPS()*duration()/$('#lanes').getBoundingClientRect().width
   cutGesture(e,ev=>{
    frames=clamp(count+Math.round((ev.clientX-e.clientX)*rate),2,60)
    size(frames)
    return c.transition+' · '+frames+' f'
   },ok=>{
    size(count)
    if(ok&&frames!==count)commitCut(t,c,{...c,frames})
   })
  }
  grip.onkeydown=e=>{
   e.stopPropagation()
   if(!['ArrowLeft','ArrowRight'].includes(e.key)||!writableCut(t,c))return
   e.preventDefault()
   const frames=clamp(count+(e.key==='ArrowRight'?1:-1),2,60)
   if(frames===count)return
   commitCut(t,c,{...c,frames})
   $('#lanes .cutBand.activeCut button')?.focus()
  }
  if(t===lane&&doc[t][idx]===c)band.classList.add('activeCut')
  band.append(grip);clip.parentElement.append(band)
 }
}
