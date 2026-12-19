// Linked edits are planned before any project state is changed.
let syncRipple=false
const closeTime=(a,b)=>Math.abs(a-b)<1e-6
function splitLinked(t,point){
 const c=at(t),group=pairs(doc).get(c.link),rows={},id=crypto.randomUUID()
 for(const {t:row,c:clip} of group){
  if(doc.locked[row]||point-clip.start<1/seqFPS()-1e-6||clip.end-point<1/seqFPS()-1e-6)throw Error('Cut inside both unlocked linked clips.')
  const right={...fragment(clip,point,clip.end),link:id}
  rows[row]=doc[row].flatMap(x=>x===clip?[fragment(clip,clip.start,point),right]:[x])
 }
 return rows
}
function matched(a,b){
 return closeTime(a.start,b.start)&&closeTime(a.end,b.end)
}
function linkedPlan(row,result,partial=false){
 const changes={[row]:result}
 for(const group of pairs(doc).values()){
  const from=group.find(x=>x.t===row)
  if(!from)continue
  const a=from.c,b=result.find(x=>x.link===a.link)
  if(!b||b===a)continue
  const {t,c}=group.find(x=>x!==from)
  if(!matched(c,a)||doc.locked[t])throw Error('Match linked ranges and unlock both tracks.')
  const offset=(c.offset||0)+(b.offset||0)-(a.offset||0)
  if(offset< -1e-6||offset+b.end-b.start>Math.max(assets.get(c.file).length,(c.offset||0)+c.end-c.start)+1e-6)throw Error('Insufficient linked source handles.')
  const partner={...fragment(c,c.start+offset-(c.offset||0),c.start+offset-(c.offset||0)+b.end-b.start),start:b.start,end:b.end,offset:Math.max(0,offset)}
  changes[t]=(changes[t]||doc[t]).map(x=>x===c?partner:x)
 }
 return partial?changes:planRows(changes)
}
// Remove [a,b) or insert a gap at a. Preserve the source offset after a cut.
function rippleRows(a,b,gap=0,primary=null){
 const delta=a-b+gap,rows={},newLinks=new Map()
 const shift=c=>({...c,start:c.start+delta,end:c.end+delta})
 for(const group of pairs(doc).values()){
  const [x,y]=group
  if(Math.max(x.c.end,y.c.end)<=a||group.every(z=>doc.locked[z.t]))continue
  if(group.some(z=>doc.locked[z.t])||!matched(x.c,y.c))throw Error('Unlock both linked tracks and match their ranges before Sync ripple.')
 }
 function transform(list,media){
  return list.flatMap(c=>{
   if(c.end<=a+1e-6)return [c]
   if(c.start>=b-1e-6)return [shift(c)]
   const parts=[]
   const part=(s,e)=>media?fragment(c,s,e):{...c,start:s,end:e}
   if(c.start<a-1e-6)parts.push(part(c.start,a))
   if(c.end>b+1e-6){
    const right=shift(part(b,c.end))
    if(c.link&&parts.length){
     if(!newLinks.has(c.link))newLinks.set(c.link,crypto.randomUUID())
     right.link=newLinks.get(c.link)
    }
    parts.push(right)
   }
   return parts
  })
 }
 for(const t of tracksOf())if(!doc.locked[t])rows[t]=transform(doc[t],editRows().includes(t))
 if(primary){
  const {row,result}=primary
  rows[row]=result
  // Restore the matching linked edge instead of leaving a gap on its partner.
  for(const [t,list] of Object.entries(linkedPlan(row,result,true))){
   if(!editRows().includes(t)||t===row||list===doc[t])continue
   rows[t]=rows[t].map(c=>c.link?list.find(x=>x.link===c.link)||c:c)
  }
 }
 const next=planRows(rows)
 if(doc.adjustments)next.adjustments=transform(doc.adjustments,false)
 if(tracksOf(next).some(t=>next[t].some(c=>c.end>86400+1e-6)))throw Error('Sequence exceeds 24 hours.')
 return next
}
function syncDelete(){
 const c=selected()
 if(!c||!isVideo(lane)||doc.locked[lane])return toast('Select an unlocked picture clip.')
 try{
  const next=rippleRows(c.start,c.end)
  stop();mark();doc=next;idx=Math.min(idx,Math.max(0,doc[lane].length-1));seek(c.start);draw()
 }catch(e){toast(e.message)}
}
function precisionRows(g,result){
 if(!syncRipple||g.tool!=='Ripple')return linkedPlan(g.row,result)
 const c=g.clip,d=result[g.i].end-c.end
 const edge=g.edge==='in'?c.start:c.end
 const a=d<0&&g.edge!=='in'?edge+d:edge
 return rippleRows(a,a+Math.max(0,-d),Math.max(0,d),{row:g.row,result})
}

// One level of contiguous picture clips. The parent's offset is in child time.
function unfold(c){
 if(!c.nest)return [c]
 const origin=c.start-(c.offset||0)
 return c.nest.flatMap(x=>{
  const a=Math.max(c.start,x.start+origin),b=Math.min(c.end,x.end+origin)
  if(b-a<1e-7)return []
  const part=closeTime(a,x.start+origin)&&closeTime(b,x.end+origin)?x:fragment(x,a-origin,b-origin)
  return [{...part,start:a,end:b}]
 })
}
// Read-only shot view. Only allocate a flattened list for nested timelines.
function frameShots(t){
 const row=doc[t]
 return row.some(c=>c.nest)?row.flatMap(unfold):row
}
function activeShot(t=outputTrack()){
 const parent=at(t)
 return parent?.nest?unfold(parent).find(c=>c.start<=time&&time<c.end):parent
}
function nestShots(){
 const list=doc[lane],c=selected()
 if(!isVideo(lane)||!c||doc.locked[lane])return toast('Choose an unlocked video track.')
 const children=[]
 for(const x of list.slice(idx)){
  if(x.link||x.nest||children.length&&!closeTime(children.at(-1).end,x.start))break
  children.push(x)
 }
 if(children.length<2)return toast('Choose two or more adjacent, unlinked shots.')
 popup('Nest sequence','<label>Name <input id="nestName" value="Sequence 01" maxlength="48"></label><label>Shots <input id="nestCount" type="number" min="2" max="'+children.length+'" value="2"></label><button id="makeNest" class="primary">Nest</button>')
 $('#makeNest').onclick=()=>{
  const n=+$('#nestCount').value,name=$('#nestName').value.trim()
  if(!name||!Number.isInteger(n)||n<2||n>children.length)return toast('Check name and shot count.')
  const end=children[n-1].end
  const parent={...shot(c.file,c.start,end),name,nest:children.slice(0,n).map(x=>({...x,start:x.start-c.start,end:x.end-c.start}))}
  const out=list.slice();out.splice(idx,n,parent)
  dialog.close();commitRows({[lane]:out},lane,parent)
 }
}
function expandNest(){
 if(!selected()?.nest||doc.locked[lane])return
 const out=doc[lane].slice(),items=unfold(selected())
 out.splice(idx,1,...items)
 commitRows({[lane]:out},lane,items[0])
}
function validateSequence(d){
 for(const t of pictureRows(d))for(const c of d[t]){
  if(c.nest===undefined)continue
  if(!Array.isArray(c.nest)||!c.nest.length||typeof c.name!=='string'||c.offset<0)throw Error('Invalid nest')
  let end=0
  for(const x of c.nest){
   if(x.nest||x.link||!assets.get(x.file)?.v||!closeTime(x.start,end)||!Number.isFinite(x.end)||x.end<=x.start||!Number.isFinite(x.offset))throw Error('Invalid nested clip')
   validateStack(x);validateMasks([x]);end=x.end
  }
  if(c.offset+c.end-c.start>end+1e-6)throw Error('Nest exceeds source length')
 }
 if(d.adjustments!==undefined&&(!Array.isArray(d.adjustments)||!d.adjustments.every(validLayer)))throw Error('Invalid adjustment layer')
}
const layerFields={brightness:[0,200],contrast:[0,200],saturation:[0,200],opacity:[0,100]}
function validLayer(l){
 return Number.isFinite(l.start)&&Number.isFinite(l.end)&&l.start>=0&&l.start<l.end&&l.end<=86400&&Object.entries(layerFields).every(([k,[a,b]])=>Number.isFinite(l[k])&&l[k]>=a&&l[k]<=b)
}
let layerPreview=null
const layerCopy=document.createElement('canvas')
function applyLayers(w,h){
 for(const l of layerPreview||doc.adjustments||[]){
  if(l.disabled||time<l.start||time>=l.end)continue
  if(layerCopy.width!==w||layerCopy.height!==h){layerCopy.width=w;layerCopy.height=h}
  layerCopy.getContext('2d').drawImage(canvas,0,0)
  ctx.save();ctx.globalAlpha=l.opacity/100
  ctx.filter='brightness('+l.brightness+'%) contrast('+l.contrast+'%) saturate('+l.saturation+'%)'
  ctx.drawImage(layerCopy,0,0);ctx.restore()
 }
}
function layerPanel(index=-1){
 if(delivering||recording)return
 stop()
 layerPreview=null
 const layers=doc.adjustments||[]
 const l=layers[index]||{start:0,end:duration(),brightness:100,contrast:100,saturation:100,opacity:100}
 const fields=Object.entries(layerFields).map(([k,[lo,hi]])=>'<label>'+k+'<input type="range" id="adj-'+k+'" min="'+lo+'" max="'+hi+'" value="'+l[k]+'"><output>'+l[k]+'%</output></label>').join('')
 popup('Adjustment layers','<div id="adjust"><select id="layerIndex"><option value="-1">New adjustment</option>'+layers.map((x,i)=>'<option value="'+i+'">Layer '+(i+1)+' · '+tc(x.start)+' – '+tc(x.end)+(x.disabled?' · Off':'')+'</option>').join('')+'</select><div class="row">'+['start','end'].map(k=>'<label>'+k+' (s)<input type="number" min="0" max="86400" step="0.033333" id="adj-'+k+'" value="'+l[k]+'"></label>').join('')+'</div>'+fields+'<label><input type="checkbox" id="adj-off" '+(l.disabled?'checked':'')+'> Bypass</label><div class="row"><button class="primary" id="applyLayer">'+(index<0?'Add layer':'Apply changes')+'</button>'+(index<0?'':'<button class="mini" id="removeLayer">Delete</button>')+'</div></div>')
 $('#layerIndex').value=index
 $('#layerIndex').onchange=e=>layerPanel(+e.target.value)
 const values=()=>Object.fromEntries(['start','end',...Object.keys(layerFields)].map(k=>[k,+$('#adj-'+k).value]))
 function commit(remove){
  const next=layers.slice(),entry={...values(),disabled:$('#adj-off').checked}
  if(!remove&&!validLayer(entry))return toast('Choose a valid time range.')
  if(remove)next.splice(index,1)
  else next[index<0?next.length:index]=entry
  layerPreview=null;mark();doc.adjustments=next;dialog.close();draw()
 }
 const form=$('#adjust')
 form.oninput=e=>{
  if(e.target.type==='range')e.target.nextElementSibling.textContent=e.target.value+'%'
  const entry={...values(),disabled:$('#adj-off').checked}
  if(!validLayer(entry))return
  layerPreview=layers.slice();layerPreview[index<0?layers.length:index]=entry
  paint()
 }
 if(!dialog.dataset.adjustListener){
  dialog.dataset.adjustListener='yes'
  dialog.addEventListener('close',()=>{if(layerPreview&&!dialog.open){layerPreview=null;paint()}})
 }
 $('#applyLayer').onclick=()=>commit(false)
 if(index>=0)$('#removeLayer').onclick=()=>commit(true)
}
