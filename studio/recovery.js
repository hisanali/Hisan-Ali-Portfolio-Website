'use strict'
// Keep timeline snapshots local. Never duplicate the entire media folder.
const recoverySession=crypto.randomUUID(),recoveryHashes=new WeakMap()
let lastRecovery='',writingRecovery=false,recoveryWarning=false
async function recoveryDigest(file){
 if(!recoveryHashes.has(file))recoveryHashes.set(file,await Portable.hashes(file))
 return recoveryHashes.get(file)
}
async function recoveryStore(change){
 const db=await new Promise((ok,bad)=>{
  const open=indexedDB.open('studio-recovery',1)
  open.onupgradeneeded=()=>open.result.createObjectStore('timelines',{keyPath:'id'})
  open.onsuccess=()=>ok(open.result);open.onerror=()=>bad(open.error)
 })
 try{
  return await new Promise((ok,bad)=>{
   const tx=db.transaction('timelines',change?'readwrite':'readonly')
   const store=tx.objectStore('timelines')
   if(change?.remove)store.delete(change.remove)
   else if(change)store.put(change)
   const request=store.getAll()
   let rows
   request.onsuccess=()=>{
    rows=request.result.sort((a,b)=>b.at-a.at)
    if(change)for(const item of rows.splice(8))store.delete(item.id)
   }
   tx.oncomplete=()=>ok(rows)
   tx.onabort=()=>bad(tx.error||Error('Recovery storage unavailable'))
  })
 }finally{db.close()}
}
async function checkpoint(){
 if(!dirty||writingRecovery||recording||delivering||drag||playing||dialog.open)return
 writingRecovery=true
 try{
  const data=JSON.stringify(doc)
  if(data===lastRecovery)return
  const media=[]
  for(const [name,a] of [...assets])if(a.local){
   const file=a.original
   media.push({name,size:file.size,kind:a.v?'video':'audio',hashes:await recoveryDigest(file)})
  }
  const at=Date.now()
  await recoveryStore({id:recoverySession+'-'+Math.floor(at/300000),at,data,media,title:$('#project').textContent})
  lastRecovery=data;recoveryWarning=false
 }catch(e){
  if(!recoveryWarning)toast('Recovery paused. Save a portable copy. '+e.message)
  recoveryWarning=true
 }finally{writingRecovery=false}
}
async function restoreCheckpoint(row,files){
 const sources=new Map(),before=JSON.stringify(doc)
 for(const m of row.media){
  const existing=assets.get(m.name)
  const file=existing?existing.original:files.get(m.name)
  if(!file||file.size!==m.size||JSON.stringify(await recoveryDigest(file))!==JSON.stringify(m.hashes))
   throw Error('Missing or different file: '+m.name+(existing?' · Try a new window.':''))
  sources.set(m.name,{file,kind:m.kind})
 }
 const packed=await Portable.pack(JSON.parse(row.data),sources)
 if(before!==JSON.stringify(doc)||recording||delivering||drag)throw Error('Timeline changed. Try recovery again.')
 await loadProject(new File([packed],row.title+'.studioport'))
}
async function recoveryMenu(){
 if(delivering||recording||drag||dialog.open)return
 stop()
 try{
  const rows=await recoveryStore()
  popup('Recover timeline','<p>Cinenvo checks for edits every 30 seconds while idle. Choose original files to relink missing media.</p><div id="snapshots"></div>')
  const list=$('#snapshots')
  if(!rows.length)list.textContent='No saved timelines on this device.'
  for(const row of rows){
   const line=document.createElement('div');line.className='row'
   const open=document.createElement('button'),remove=document.createElement('button')
   open.textContent=row.title+' · '+new Date(row.at).toLocaleString()
   remove.textContent='Delete'
   remove.onclick=async()=>{
    if(!confirm('Delete this recovery snapshot?'))return
    try{await recoveryStore({remove:row.id});line.remove()}catch(e){toast(e.message)}
   }
   open.onclick=()=>{
    const restore=async files=>{
     if(!list.isConnected||!dialog.open||delivering||recording)return
     list.inert=true
     try{
      await restoreCheckpoint(row,new Map(Array.from(files,f=>[f.name,f])))
      if(dialog.open&&list.isConnected)dialog.close()
     }catch(e){toast(e.message)}finally{list.inert=false}
    }
    const missing=row.media.filter(m=>!assets.has(m.name))
    if(!missing.length)return restore([])
    const picker=document.createElement('input')
    picker.type='file';picker.multiple=true
    picker.onchange=()=>restore(picker.files)
    picker.click()
   }
   const missing=row.media.filter(m=>!assets.has(m.name))
   line.append(open,remove);list.append(line)
   if(missing.length){
    const note=document.createElement('small')
    note.textContent='Relink '+missing.length+' files · '+missing.slice(0,3).map(m=>m.name).join(', ')+(missing.length>3?' …':'')
    line.append(note)
   }
  }
 }catch(e){toast(e.message)}
}
if(window.studioDesktop)setInterval(checkpoint,30000)
