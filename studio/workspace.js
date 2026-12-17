// Sizes are stored as fractions per workspace. Refit on display changes without
// overwriting the preferred sizes when a smaller display imposes constraints.
;(()=>{
 const main=$('main'), menu=$('#layout')
 const presets={Editing:[.39,.23,.28,.56],Assembly:[.46,.21,.39,.51],Effects:[.34,.31,.21,.58],Vertical:[.32,.23,.22,.66]}
 const defaults=()=>presets[mode==='effects'?'Effects':'Editing']
 const key=()=>'studio.layout.v1.'+mode
 const read=()=>{
  try{
   const v=JSON.parse(localStorage.getItem(key()))
   if(Array.isArray(v)&&v.length===4&&v.every(n=>Number.isFinite(n)&&n>0&&n<1))return v
  }catch{}
  return defaults().slice()
 }
 let sizes=read(),activeMode=mode,session=null
 function save(){
  try{localStorage.setItem(key(),JSON.stringify(sizes))}
  catch{toast('Layout available for this session only')}
 }
 const names=['source','properties','project','row']
 const dividers=names.map((name,i)=>{
  const el=document.createElement('div')
  el.className='divider';el.id='split-'+name;el.tabIndex=0
  el.title=['Source width','Properties width','Project width','Monitor height'][i]+' · Drag to resize, double-click to reset'
  el.setAttribute('role','separator')
  el.setAttribute('aria-label',el.title)
  el.setAttribute('aria-orientation',i===3?'horizontal':'vertical')
  main.append(el)
  return el
 })
 function fit(){
  const w=main.clientWidth,h=main.clientHeight
  if(!w||!h)return
  const bound=(v,a,b)=>Math.round(Math.min(Math.max(a,b),Math.max(a,v)))
  const props=bound(w*sizes[1],255,w-680)
  const src=bound(w*sizes[0],330,w-props-358)
  const project=bound(w*sizes[2],210,Math.min(src-52,w-665))
  const top=bound(h*sizes[3],270,h-277)
  const actual=[src,props,project,top]
  actual.forEach((val,i)=>{
   main.style.setProperty('--'+['source-w','props-w','project-w','top-h'][i],val+'px')
   dividers[i].setAttribute('aria-valuenow',Math.round(val*100/(i===3?h:w)))
  })
  main.classList.add('sized')
  return actual
 }
 function change(i,pixels){
  const size=i===3?main.clientHeight:main.clientWidth
  sizes[i]=pixels/size
  sizes[i]=fit()[i]/size
 }
 function finish(cancel){
  if(!session)return
  const {el,start}=session
  session=null
  el.classList.remove('dragging')
  if(cancel){sizes=start;fit()}else save()
 }
 dividers.forEach((el,i)=>{
  const point=e=>i===3?e.clientY:e.clientX
  const sign=i===1?-1:1
  el.onpointerdown=e=>{
   if(e.button!==0||session)return
   el.setPointerCapture(e.pointerId)
   session={el,id:e.pointerId,start:sizes.slice(),value:fit()[i],pos:point(e)}
   el.classList.add('dragging')
   e.preventDefault()
  }
  el.onpointermove=e=>{
   if(session?.el===el&&session.id===e.pointerId)change(i,session.value+sign*(point(e)-session.pos))
  }
  el.onpointerup=e=>{if(session?.id===e.pointerId)finish(false)}
  el.onlostpointercapture=el.onpointercancel=()=>{if(session?.el===el)finish(true)}
  el.ondblclick=()=>{sizes[i]=defaults()[i];fit();save()}
  el.onkeydown=e=>{
   const arrows=i===3?['ArrowUp','ArrowDown']:['ArrowLeft','ArrowRight']
   if(!arrows.includes(e.key))return
   e.preventDefault();e.stopPropagation()
   change(i,fit()[i]+sign*(e.key===arrows[0]?-1:1)*(e.shiftKey?1:10));save()
  }
 })
 function maximize(panel){
  const old=main.querySelector('.solo')
  old?.classList.remove('solo')
  if(panel===old)panel=null
  main.classList.toggle('isolated',!!panel)
  panel?.classList.add('solo')
  window.dispatchEvent(new Event('resize'))
 }
 main.addEventListener('dblclick',e=>{
  if(e.target.closest('.bar')&&!e.target.closest('input,button,select,a'))maximize(e.target.closest('section'))
 })
 window.addEventListener('keydown',e=>{
  if(document.querySelector("dialog[open]")||drag||e.target.closest('input,textarea,select,[contenteditable]'))return
  if(e.key==='Escape'&&session){finish(true);e.stopImmediatePropagation();return}
  if(e.key==='Escape'&&main.classList.contains('isolated')){maximize(null);return}
  if(e.code!=='Backquote'||e.metaKey||e.ctrlKey||e.altKey||e.repeat||document.body.classList.contains('expanded'))return
  const panel=main.querySelector('section:hover:not(#rail)')||main.querySelector('section.focus:not(#rail)')
  if(!main.classList.contains('isolated')&&!panel?.offsetWidth)return
  e.preventDefault();maximize(main.classList.contains('isolated')?null:panel)
 },true)
 const group=document.createElement('optgroup')
 group.label='Panel layout'
 for(const name of [...Object.keys(presets),'Reset layout'])group.append(new Option(name,'preset:'+name))
 menu.append(group)
 const docks=initDocks(main,menu,()=>sizes.slice(),v=>{sizes=v.slice();fit();save()})
 menu.onchange=()=>{
  const value=menu.value
  maximize(null)
  if(docks.select(value)){menu.value=mode;menu.blur();return}
  if(value.startsWith('preset:')){
   docks.reset()
   const name=value.slice(7)
   if(mode==='multicam')switchMode('edit')
   activeMode=mode
   sizes=(presets[name]||defaults()).slice()
   fit();save();menu.value=mode
  }else switchMode(value)
  menu.blur()
 }
 new MutationObserver(()=>{
  if(activeMode===mode)return
  finish(true);activeMode=mode;sizes=read();docks.restore()
  if(main.classList.contains('isolated'))maximize(null)
  fit()
 }).observe(document.body,{attributes:true,attributeFilter:['data-workspace']})
 new ResizeObserver(fit).observe(main)
 fit()
})()
