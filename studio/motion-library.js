'use strict'
const libraryKey='studio.motionLibrary.v1'
function libraryEntries(){
 const rows=JSON.parse(localStorage.getItem(libraryKey)||'[]')
 if(!Array.isArray(rows))throw Error('Cannot read motion presets.')
 return rows
}
function fitMotion(preset,end){
 const {anim,shutter,length}=preset
 if(!Number.isInteger(length)||length<1||!anim?.length)throw Error('Invalid motion preset.')
 validateMotion({anim,shutter})
 const fitted=structuredClone(anim)
 for(const k of fitted)k.n=Math.round(k.n*end/length)
 if(fitted.some((k,i)=>i&&k.n<=fitted[i-1].n))throw Error('Clip too short to fit these keys.')
 validateMotion({anim:fitted,shutter})
 return {anim:fitted,shutter}
}
function changeKeyGroup(keys,chosen,end,delta,copy=false){
 const moved=keys.filter(k=>chosen.has(k.n)).map(k=>({...structuredClone(k),n:k.n+delta}))
 if(!moved.length||moved.some(k=>k.n<0||k.n>end))throw Error('Keep the group inside the clip.')
 const result=keys.filter(k=>copy||!chosen.has(k.n)).concat(moved).sort((a,b)=>a.n-b.n)
 if(result.length>5000||result.some((k,i)=>i&&k.n-result[i-1].n<.00001))throw Error('Choose free frames for every key.')
 return {result,moved}
}
function motionGroup(panel,c,end,frame,locked,update,jump){
 const q=s=>panel.querySelector(s),chosen=new Set()
 const area=document.createElement('div')
 area.className='motionShelf'
 area.innerHTML='<div class="row"><select aria-label="Motion preset" id="motionPreset"></select><button id="applyMotion" class="mini" title="Replace the motion keys and shutter, fitting the full clip">Apply</button><button id="saveMotion" class="mini">Save…</button></div><div class="row" hidden id="presetName"><input aria-label="Preset name" maxlength="48" placeholder="Preset name"><button class="mini">Save</button><button class="mini">Cancel</button></div><div class="row" hidden id="groupKeys"><span></span><i class="grow"></i><button class="mini" title="Duplicate group at playhead">Duplicate</button><button class="mini">Delete</button><button class="mini">Clear</button></div>'
 area.querySelector('.row').insertAdjacentHTML('beforeend','<button id="manageMotion" class="mini" aria-label="Manage motion presets">⋯</button>')
 area.insertAdjacentHTML('beforeend','<div class="row" id="presetFiles" hidden><button class="mini">Import…</button><button class="mini">Export</button><button class="mini">Remove</button><input type="file" accept=".json" hidden></div>')
 q('summary').after(area)
 const menu=q('#motionPreset'),nameRow=q('#presetName'),name=nameRow.querySelector('input')
 const row=q('#groupKeys'),[duplicate,remove,clear]=row.querySelectorAll('button')
 function reload(value){
  menu.replaceChildren(new Option('Motion presets',''))
  try{for(const p of libraryEntries())menu.add(new Option(p.name,p.name))}catch(e){toast(e.message)}
  menu.value=value||''
 }
 reload()
 q('#saveMotion').onclick=()=>{
  if(!c.anim?.length||!end)return toast('Add motion keys first.')
  nameRow.hidden=false;name.value='';name.focus()
 }
 function save(){
  if(locked())return
  const title=name.value.trim()
  if(!title||!c.anim?.length)return toast('Enter a name for the current motion.')
  try{
   const list=libraryEntries()
   if(list.some(p=>p.name===title))return toast('That name is already saved.')
   list.push({name:title,length:end,anim:c.anim,shutter:c.shutter||0})
   localStorage.setItem(libraryKey,JSON.stringify(list))
   nameRow.hidden=true;reload(title);refresh()
  }catch{toast('Could not save preset to local storage.')}
 }
 const [ok,cancel]=nameRow.querySelectorAll('button')
 ok.onclick=save;cancel.onclick=()=>nameRow.hidden=true
 name.onkeydown=e=>{if(e.key==='Enter')save();if(e.key==='Escape')cancel.click()}
 const files=q('#presetFiles'),[read,write,forget]=files.querySelectorAll('button'),picker=files.querySelector('input')
 q('#manageMotion').onclick=()=>{files.hidden=!files.hidden;forget.textContent='Remove'}
 read.onclick=()=>picker.click()
 picker.onchange=async()=>{
  const file=picker.files[0];picker.value=''
  if(!file||locked())return
  try{
   if(file.size>4194304)throw Error()
   const data=JSON.parse(await file.text())
   if(data.format!=='studio-motion-1'||typeof data.name!=='string'||!data.name.trim()||data.name.length>48||data.length>108000)throw Error()
   const values=fitMotion(data,data.length),list=libraryEntries()
   if(list.some(p=>p.name===data.name))return toast('That preset name already exists.')
   list.push({...values,name:data.name,length:data.length})
   localStorage.setItem(libraryKey,JSON.stringify(list));reload(data.name);refresh()
  }catch{toast('Cannot import this motion preset.')}
 }
 write.onclick=()=>{
  const p=libraryEntries().find(row=>row.name===menu.value)
  if(p)download(new Blob([JSON.stringify({...p,format:'studio-motion-1'})],{type:'application/json'}),'Cinenvo-motion.json')
 }
 forget.onclick=()=>{
  if(!menu.value||locked())return
  if(forget.textContent==='Remove'){forget.textContent='Confirm removal';return}
  localStorage.setItem(libraryKey,JSON.stringify(libraryEntries().filter(p=>p.name!==menu.value)))
  forget.textContent='Remove';reload();refresh()
 }
 menu.onchange=()=>{forget.textContent='Remove';refresh()}
 q('#applyMotion').onclick=()=>{
  if(locked()||!menu.value)return
  try{
   const values=fitMotion(libraryEntries().find(p=>p.name===menu.value),end)
   stop();mark();Object.assign(c,values);chosen.clear();update()
  }catch(e){toast(e.message)}
 }
 function refresh(){
  for(const n of chosen)if(!c.anim?.some(k=>k.n===n))chosen.delete(n)
  row.hidden=!chosen.size
  row.querySelector('span').textContent=chosen.size+' selected'
  write.disabled=forget.disabled=q('#applyMotion').disabled=!!locked()||!menu.value
 }
 function move(delta,copy=false){
  if(locked()||!chosen.size)return
  try{
   const {result,moved}=changeKeyGroup(c.anim,chosen,end,delta,copy)
   stop();mark();c.anim=result;chosen.clear()
   for(const k of moved)chosen.add(k.n)
   jump(moved[0].n);update()
  }catch(e){toast(e.message)}
 }
 duplicate.onclick=()=>move(frame()-Math.min(...chosen),true)
 remove.onclick=()=>{
  if(locked()||!chosen.size)return
  stop();mark();c.anim=c.anim.filter(k=>!chosen.has(k.n));chosen.clear();update()
 }
 clear.onclick=()=>{chosen.clear();update()}
 return {refresh,move,size:()=>chosen.size,has:n=>chosen.has(n),clear:()=>chosen.clear(),
  toggle:n=>{if(!chosen.delete(n))chosen.add(n)}}
}
