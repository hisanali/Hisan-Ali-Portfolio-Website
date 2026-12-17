function initDocks(main,menu,getSizes,setSizes){
 const ids=['source','player','inspector','bin','timeline']
 const slots=['src','player','inspector','bin','timeline']
 const labels=['Source','Program','Properties','Project','Timeline']
 const panels=ids.map(id=>$('#'+id))
 const empty=()=>({order:ids.slice(),boxes:{},groups:[]})
 let state=empty(),moving=null,monitor=null
 const key=()=>'studio.docks.v1.'+mode
 const library='studio.named.v1'
 const read=k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}}
 const store=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{toast('Could not save layout')}}
 const valid=v=>Array.isArray(v?.order)&&v.order.length===ids.length&&ids.every(id=>v.order.includes(id))&&v.boxes&&Object.entries(v.boxes).every(([id,b])=>ids.includes(id)&&Array.isArray(b)&&b.length===4&&b.every(Number.isFinite))
 const groupFor=id=>state.groups.find(g=>g.members.includes(id))
 function separate(id){
  const g=groupFor(id)
  if(!g)return
  g.members=g.members.filter(n=>n!==id)
  if(g.active===id)g.active=g.members[0]
  if(g.members.length<2)state.groups.splice(state.groups.indexOf(g),1)
 }
 function join(id,dest){
  if(id===dest)return
  separate(id)
  delete state.boxes[id]
  let g=groupFor(dest)
  if(!g){g={members:[dest]};state.groups.push(g)}
  g.members.push(id);g.active=id
 }
 function tabs(){
  const used=new Set()
  state.groups=Array.isArray(state.groups)?state.groups.filter(g=>{
   if(!Array.isArray(g?.members)||g.members.length<2||!g.members.includes(g.active)||new Set(g.members).size!==g.members.length||g.members.some(id=>!ids.includes(id)||used.has(id)||state.boxes[id]))return false
   g.members.forEach(n=>used.add(n));return true
  }):[]
  main.classList.remove('wide-source','wide-program')
  for(const g of state.groups){
   const root=g.members[0],slot=slots[state.order.indexOf(root)]
   // Let adjacent upper docks reclaim the width of the grouped panels.
   const upper=['src','player','inspector']
   const occupied=g.members.map(n=>upper.indexOf(slots[state.order.indexOf(n)])).sort((a,b)=>a-b)
   const span=occupied[0]>=0&&occupied.at(-1)-occupied[0]+1===occupied.length
   if(span){
    if(occupied.includes(0))main.classList.add('wide-source')
    if(occupied.includes(2))main.classList.add('wide-program')
   }
   for(const id of g.members){
    const p=$('#'+id)
    p.style.gridArea=span?"1 / "+[1,4,5][occupied[0]]+" / 2 / "+[4,5,6][occupied.at(-1)]:slot
    p.classList.toggle('tab-hidden',id!==g.active)
    if(id!==root&&!span){
     const home=document.createElement('div')
     home.className='vacancy';home.dataset.home=id;home.style.gridArea=slots[state.order.indexOf(id)]
     const back=document.createElement('button')
     back.textContent='Restore '+labels[ids.indexOf(id)]
     back.onclick=()=>{separate(id);apply();save()}
     home.append(back);main.append(home)
    }
    if(id!==g.active)continue
    const strip=document.createElement('div')
    strip.className='tabstrip'
    for(const name of g.members){
     const b=document.createElement('button')
     b.textContent=labels[ids.indexOf(name)]
     b.setAttribute('aria-pressed',name===id)
     b.onclick=()=>{g.active=name;apply();save()}
     strip.append(b)
    }
    const ungroup=document.createElement('button')
    ungroup.title='Remove active panel from group';ungroup.textContent='×'
    ungroup.onclick=()=>{separate(id);apply();save()}
    strip.append(ungroup);p.prepend(strip)
   }
  }
 }
 const save=()=>store(key(),state)
 const button=(label,path)=>{
  const b=document.createElement('button')
  b.type='button';b.title=label;b.setAttribute('aria-label',label);b.className='dock-action'
  b.innerHTML='<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="'+path+'"/></svg>'
  return b
 }
 const external=button('Program on second display','M8 3H2V14H13V9 M9 2H14V7 M14 2L7 9')
 $('#player .bar').append(external)
 external.onclick=()=>{
  if(monitor&&!monitor.closed){monitor.focus();return}
  monitor=window.open('about:blank','studioProgram','popup,width=960,height=540')
  if(!monitor)return toast('Program window unavailable')
  const page=monitor.document
  page.title='Studio Cross — Program'
  page.body.style.cssText='margin:0;background:black;overflow:hidden'
  const screen=page.createElement('canvas')
  screen.style.cssText='width:100vw;height:100vh;object-fit:contain'
  page.body.append(screen)
  const context=screen.getContext('2d')
  window.updateProgram=()=>{
   if(!monitor||monitor.closed){delete window.updateProgram;return}
   if(screen.width!==canvas.width||screen.height!==canvas.height){screen.width=canvas.width;screen.height=canvas.height}
   context.drawImage(canvas,0,0)
  }
  page.onkeydown=e=>{if(e.code==='Space'){e.preventDefault();action('play')}}
  window.updateProgram()
 }
 window.addEventListener('pagehide',()=>monitor?.close())
 const ghost=document.createElement('div')
 ghost.id='dock-preview';ghost.hidden=true;main.append(ghost)
 const box=(x,y,w,h)=>{
  w=Math.min(main.clientWidth,Math.max(340,w));h=Math.min(main.clientHeight,Math.max(230,h))
  return [clamp(x,0,main.clientWidth-w),clamp(y,0,main.clientHeight-h),w,h]
 }
 const place=(el,rect)=>['left','top','width','height'].forEach((k,i)=>el.style[k]=rect[i]+'px')
 function front(panel){
  panels.forEach(p=>p.classList.toggle('front',p===panel))
 }
 function dock(id){
  delete state.boxes[id];apply();save()
 }
 function apply(){
  main.querySelectorAll('.vacancy,.tabstrip').forEach(el=>el.remove())
  panels.forEach((p,i)=>{
   p.classList.remove('tab-hidden')
   const id=p.id,slot=slots[state.order.indexOf(id)],rect=state.boxes[id]
   p.style.gridArea=mode==='multicam'||slot===slots[i]?'':slot
   p.classList.toggle('floating',!!rect)
   const toggle=p.querySelector('.float-toggle')
   toggle.title=rect?'Dock panel':'Float panel'
   toggle.setAttribute('aria-label',toggle.title)
   if(rect){
    place(p,box(...rect))
    const home=document.createElement('div')
    home.className='vacancy';home.dataset.home=id;home.style.gridArea=slot
    const back=document.createElement('button');back.textContent='Dock '+labels[i];back.onclick=()=>dock(id)
    home.append(back);main.append(home)
   }else for(const k of ['width','height','top','left'])p.style[k]=''
  })
  tabs()
 }
 const restore=()=>{
  cancel()
  const data=read(key())
  state=mode!=='multicam'&&valid(data)?data:empty();apply()
 }
 function cancel(){
  moving=null;ghost.hidden=true
  main.querySelector('.dropping')?.classList.remove('dropping','joining')
 }
 function target(e){
  const hit=document.elementsFromPoint(e.clientX,e.clientY).find(el=>el.matches('main>section:not(.floating),main>.vacancy'))
  if(!hit||hit===moving.panel||!ids.includes(hit.dataset.home||hit.id))return null
  if(moving.floating&&!hit.dataset.home&&e.clientY>hit.getBoundingClientRect().top+36)return null
  return hit
 }
 function resize(){
  for(const p of panels)if(state.boxes[p.id])place(p,box(...state.boxes[p.id]))
 }
 new ResizeObserver(resize).observe(main)
 panels.forEach(p=>{
  const bar=p.querySelector('.bar'),id=p.id
  const toggle=button('Float panel','M1 4H12V14H1Z M5 2H15V11')
  toggle.classList.add('float-toggle');bar.append(toggle)
  bar.title='Drag to swap panels · Shift-drag to group tabs · Alt/Option-drag to float'
  toggle.onclick=()=>{
   separate(id)
   if(state.boxes[id])return dock(id)
   state.boxes[id]=box(p.offsetLeft+38,p.offsetTop+30,p.offsetWidth,p.offsetHeight)
   front(p);apply();save()
  }
  p.addEventListener('pointerdown',()=>{if(state.boxes[id])front(p)},true)
  p.addEventListener('pointerup',()=>{
   if(!state.boxes[id]||moving||main.classList.contains('isolated')||document.body.classList.contains('expanded'))return
   state.boxes[id]=box(p.offsetLeft,p.offsetTop,p.offsetWidth,p.offsetHeight);resize();save()
  })
  bar.onpointerdown=e=>{
   if(e.button||moving||drag||mode==='multicam'||main.classList.contains('isolated')||document.body.classList.contains('expanded')||e.target.closest('button,input,select,a'))return
   moving={panel:p,x:e.clientX,y:e.clientY,rect:[p.offsetLeft,p.offsetTop,p.offsetWidth,p.offsetHeight],floating:!!state.boxes[id],pointer:e.pointerId}
   bar.setPointerCapture(e.pointerId)
  }
  bar.onpointermove=e=>{
   if(moving?.pointer!==e.pointerId||moving.panel!==p)return
   const dx=e.clientX-moving.x,dy=e.clientY-moving.y
   if(!moving.active&&Math.hypot(dx,dy)<5)return
   moving.active=true
   const [x,y,w,h]=moving.rect
   moving.box=box(x+dx,y+dy,w,h)
   main.querySelector('.dropping')?.classList.remove('dropping','joining')
   const dest=e.altKey?null:target(e)
   moving.join=!!(e.shiftKey&&dest?.id)
   dest?.classList.add('dropping')
   if(moving.join)dest.classList.add('joining')
   moving.dest=dest?.dataset.home||dest?.id
   ghost.hidden=!!dest
   if(!dest){ghost.textContent='Float '+labels[ids.indexOf(id)];place(ghost,moving.box)}
  }
  bar.onpointerup=e=>{
   if(moving?.pointer!==e.pointerId)return
   const {active,dest,box:rect,join:grouping}=moving
   cancel()
   if(!active)return
   if(grouping){join(id,dest);apply();save();return}
   separate(id)
   if(dest){
    separate(dest)
    const a=state.order.indexOf(id),b=state.order.indexOf(dest)
    ;[state.order[a],state.order[b]]=[dest,id]
    delete state.boxes[id]
   }else{state.boxes[id]=rect;front(p)}
   apply();save()
  }
  bar.onlostpointercapture=bar.onpointercancel=()=>{if(moving?.panel===p)cancel()}
 })
 window.addEventListener('keydown',e=>{if(moving&&e.key==='Escape'){cancel();e.stopImmediatePropagation()}},true)
 const modal=document.createElement('dialog')
 modal.id='save-layout'
 modal.innerHTML='<form><strong>Save as New Workspace</strong><input aria-label="Workspace name" placeholder="Workspace name" required maxlength="48"><div><button type="button">Cancel</button><button class="primary">Save</button></div></form>'
 document.body.append(modal)
 const input=modal.querySelector('input')
 modal.querySelector('button').onclick=()=>modal.close()
 const manage=document.createElement('dialog')
 manage.id='manage-layouts'
 manage.innerHTML='<form method="dialog"><strong>Manage workspaces</strong><select aria-label="Saved workspace"></select><div><button value="cancel">Cancel</button><button value="update">Save changes</button><button value="delete">Delete</button></div></form>'
 document.body.append(manage)
 const choice=manage.querySelector('select')
 manage.onclose=()=>{
  if(!['update','delete'].includes(manage.returnValue))return
  const all=entries(),i=all.findIndex(v=>v.name===choice.value)
  if(i<0)return
  if(manage.returnValue==='delete')all.splice(i,1)
  else all[i]={...state,name:choice.value,mode,sizes:getSizes()}
  store(library,all);refresh()
 }
 const group=document.createElement('optgroup');group.label='My workspaces';menu.append(group)
 const entries=()=>{const a=read(library);return Array.isArray(a)?a.filter(v=>valid(v)&&typeof v.name==='string'&&modes.some(n=>n.toLowerCase()===v.mode)&&v.sizes?.length===4&&Array.isArray(v.sizes)&&v.sizes.every(Number.isFinite)):[]}
 function refresh(){
  group.replaceChildren(...entries().map((v,i)=>new Option(v.name,'saved:'+i)),new Option('Save as New Workspace…','new'))
  if(entries().length)group.append(new Option('Manage workspaces…','manage'))
 }
 modal.querySelector('form').onsubmit=e=>{
  e.preventDefault()
  const name=input.value.trim(),all=entries()
  if(!name||all.some(v=>v.name.toLowerCase()===name.toLowerCase())){
   input.setCustomValidity('Choose a unique workspace name');input.reportValidity();return
  }
  store(library,[...all,{...state,name,mode,sizes:getSizes()}]);refresh();modal.close()
 }
 input.oninput=()=>input.setCustomValidity('')
 refresh();restore()
 return {restore,reset(){state=empty();apply();save()},select(value){
  if(value==='manage'){
   choice.replaceChildren(...entries().map(v=>new Option(v.name,v.name)))
   manage.returnValue='';manage.showModal();return true
  }
  if(value==='new'){input.value='';input.setCustomValidity('');modal.showModal();input.focus();return true}
  if(!value.startsWith('saved:'))return false
  const item=entries()[+value.slice(6)]
  if(!item)return true
  if(mode!==item.mode)switchMode(item.mode)
  state={order:item.order,boxes:item.boxes,groups:item.groups};setSizes(item.sizes);apply();save()
  return true
 }}
}
