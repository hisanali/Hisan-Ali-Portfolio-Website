// Legacy project keys remain valid. Optional lanes live in the same project,
// so undo, portable files and exports share the same track list.
const pictureIDs=['video','upper','v3','v4','v5','v6','v7','v8']
const soundIDs=Array.from('abcdefgh')
const pictureRows=(d=doc)=>pictureIDs.filter(k=>Object.hasOwn(d,k))
const soundRows=(d=doc)=>soundIDs.filter(k=>Object.hasOwn(d,k))
const editRows=(d=doc)=>[...pictureRows(d),...soundRows(d)]
const tracksOf=(d=doc)=>['sub','title',...pictureRows(d).reverse(),...soundRows(d)]
const trackName=t=>({sub:'C1',title:'G1'})[t]||(pictureIDs.includes(t)?'V'+(pictureIDs.indexOf(t)+1):'A'+(soundIDs.indexOf(t)+1))
const otherSound=(d,t,file)=>soundRows(d).some(key=>key!==t&&d[key].some(c=>c.file===file))
function changeTrack(kind,t){
 if(recording||delivering||drag)return
 const remove=kind==='remove',video=remove?isVideo(t):kind==='picture'
 const pool=(video?pictureIDs:soundIDs).slice(2)
 const row=remove?t:pool.find(k=>!Object.hasOwn(doc,k))
 if(!row)return toast('Eight tracks of this type are available.')
 if(remove&&(!pool.includes(t)||doc.locked[t]||doc[t].length))return toast('Only empty, unlocked tracks added to the sequence can be removed.')
 stop();mark()
 if(remove){
  if(doc.consoleMix)delete doc.consoleMix[row];delete doc[row];delete doc.off[row];delete doc.locked[row]
  if(lane===row){lane=video?'video':'a';idx=0}
 }else doc[row]=[]
 draw()
 if(!remove){
  const el=document.querySelector('.tracklabel[data-id="'+row+'"]')
  el.scrollIntoView({block:'nearest'})
  toast('Added '+trackName(row))
 }
}

let trimTool=''
const trimKeys={b:'Ripple',n:'Roll',y:'Slip',u:'Slide'}
function setTrimTool(tool){
 trimTool=tool
 razorActive=false
 document.querySelectorAll('[data-trim]').forEach(b=>b.classList.toggle('active',b.dataset.trim===tool))
 document.body.classList.toggle('trim-active',!!tool)
 buttons()
}
function installTrimTools(){
 const add=document.createElement('button')
 add.textContent='+';add.title='Add tracks';add.setAttribute('aria-label','Add tracks')
 add.style.fontSize='20px'
 add.onclick=()=>{
  if(recording||delivering)return
  popup('Add tracks','<div class="row"><button class="mini" id="addPicture">Add video track</button><button class="mini" id="addSound">Add audio track</button></div>')
  for(const k of ['Picture','Sound'])$('#add'+k).onclick=()=>{dialog.close();changeTrack(k.toLowerCase())}
 }
 $('#rail').append(add)
 const paths={
  Ripple:'M9 3v18 M12 12h9m-4-4 4 4-4 4 M3 8l4 4-4 4Z',
  Roll:'M10 3v18m4-18v18M8 12H2l3-3m-3 3 3 3m11-3h6l-3-3m3 3-3 3',
  Slip:'M3 4v16M21 4v16M6 12h12M9 9l-3 3 3 3m6-6 3 3-3 3',
  Slide:'M7 6h10v12H7ZM1 12h5m-3-3-2 3 2 3m15-3h5m-2-3 2 3-2 3'}
 for(const [key,name] of Object.entries(trimKeys)){
  const b=document.createElement('button')
  b.dataset.trim=name;b.title=name+' ('+key.toUpperCase()+') · '+(key==='n'||key==='b'?'Drag near either end':'Drag the clip')
  b.setAttribute('aria-label',b.title)
  b.innerHTML='<svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.75" fill="none" stroke-linejoin="round"><path d="'+paths[name]+'"/></svg>'
  b.onclick=()=>setTrimTool(name)
  $('#rail').insertBefore(b,$('#snapMode'))
 }
}
function precisionPlan(g,e){
 const {row,i,clip,tool}=g,list=doc[row],head=g.edge==='in'
 const delta=g.frames!==undefined?g.frames/seqFPS():Math.round((e.clientX-g.x)*duration()/surface.clientWidth*seqFPS())/seqFPS()
 if(!delta)return {blocked:'No frame change'}
 if(list[i]!==clip||doc.locked[row]||!editRows().includes(row))return {blocked:'Choose unlocked video or audio'}
 const result=list.slice(),changed=[]
 function update(j,c){
  const old=list[j]

  if(c.end-c.start<1/seqFPS()-1e-6)throw Error('Keep at least one frame')
  result[j]=c;changed.push({c,i:j})
 }
 function bounds(j,a,b){
  const c=list[j],offset=(c.offset||0)+a-c.start
  if(c.nest)throw Error("Expand the nest before precision trimming")
  if(c.anim?.length)throw Error('Use regular trim for retimed clips')
  const limit=Math.max(c.end,c.start+assets.get(c.file).length-(c.offset||0))
  if(offset< -1e-6||b>limit+1e-6)throw Error('Insufficient source handles')
  update(j,{...fragment(c,a,b),offset:Math.max(0,offset)})
 }
 function shift(j,d){
  const c=list[j];update(j,{...c,start:c.start+d,end:c.end+d})
 }
 function adjacent(j){
  if(!list[j]||!list[j+1]||Math.abs(list[j].end-list[j+1].start)>1e-6)throw Error('Choose adjacent clips without a gap')
 }
 try{
  if(tool==='Slip'){
   const offset=(clip.offset||0)-delta
   if(clip.nest||clip.anim?.length||offset<0||offset+clip.end-clip.start>assets.get(clip.file).length+1e-6)throw Error('Insufficient source handles')
   update(i,{...clip,offset})
  }else if(tool==='Slide'){
   adjacent(i-1);adjacent(i)
   bounds(i-1,list[i-1].start,clip.start+delta)
   shift(i,delta)
   bounds(i+1,clip.end+delta,list[i+1].end)
  }else if(tool==='Roll'){
   const j=head?i-1:i
   adjacent(j)
   const cut=list[j].end+delta
   bounds(j,list[j].start,cut);bounds(j+1,cut,list[j+1].end)
  }else{
   const d=head?-delta:delta
   if(head){
    bounds(i,clip.start+delta,clip.end)
    result[i].start=clip.start;result[i].end+=d
   }else bounds(i,clip.start,clip.end+d)
   for(let j=i+1;j<list.length;j++)shift(j,d)
  }
  return {next:precisionRows(g,result),result,moving:result[i],changed,verb:tool+' '+(delta>0?'+':'')+Math.round(delta*seqFPS())+'f'}
 }catch(err){return {blocked:err.message}}
}
