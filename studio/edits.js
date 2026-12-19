// Compute the entire edit before pushing history. Both tracks commit together.

function pairs(project){
 const map=new Map()
 for(const t of editRows(project))for(const c of project[t]){
  if(c.link===undefined)continue
  if(typeof c.link!=='string'||!c.link)throw Error('Invalid clip link')
  if(!map.has(c.link))map.set(c.link,[])
  map.get(c.link).push({t,c})
 }
 for(const group of map.values())if(group.length!==2||isVideo(group[0].t)===isVideo(group[1].t))throw Error('Incomplete audio link')
 return map
}
function planRows(rows){
 const next={...doc,...rows}
 for(const [id,group] of pairs(doc)){
  const source=group.find(x=>Object.hasOwn(rows,x.t))
  if(!source)continue
  const other=group.find(x=>x!==source)
  if(Object.hasOwn(rows,other.t))continue
  const moved=Object.values(rows).flat().find(c=>c.link===id)
  const delta=moved?moved.start-source.c.start:0
  if(moved&&Math.abs(delta)<1e-7)continue
  if(doc.locked[other.t])throw Error('Unlock the linked track first.')
  next[other.t]=next[other.t].flatMap(c=>c!==other.c?[c]:moved?[{...c,start:c.start+delta,end:c.end+delta}]:[])
 }
 for(const t of editRows())if(next[t]!==doc[t]){
  if(doc.locked[t])throw Error('Unlock the track first.')
  next[t]=[...next[t]].sort((a,b)=>a.start-b.start)
  if(next[t].some((c,i)=>c.start<0||c.end>86400||c.end<=c.start||i&&c.start<next[t][i-1].end-1e-6))
   throw Error('No room for this edit. Check linked clips and timeline limits.')
 }
 pairs(next)
 return next
}
function commitRows(rows,t,focus,point){
 try{
  const next=planRows(rows)
  stop();mark();doc=next
  if(!focus)seek(point)
  choose(t,Math.max(0,doc[t].indexOf(focus)),!!focus)
 }catch(err){toast(err.message)}
}
function linkAudio(t){
 const c=selected(),sound=at(t)||doc[t][0]
 if(!c||!isVideo(lane)||!sound||c.link||sound.link)return toast('Choose an unlinked video and audio clip.')
 if(doc.locked[lane]||doc.locked[t])return toast('Unlock both tracks first.')
 mark();c.link=sound.link=crypto.randomUUID();draw()
}
function unlink(){
 const group=pairs(doc).get(selected()?.link)
 if(!group||group.some(x=>doc.locked[x.t]))return toast('Choose an unlocked linked pair.')
 mark();for(const {c} of group)delete c.link
 draw()
}
function removeShot(ripple){
 const c=selected()
 if(!c||!isVideo(lane))return toast('Select a video clip first.')
 const len=c.end-c.start
 const rest=doc[lane].filter(x=>x!==c).map(x=>ripple&&x.start>=c.end?{...x,start:x.start-len,end:x.end-len}:x)
 commitRows({[lane]:rest},lane,null,c.start)
}
function fragment(c,start,end){
 const out={...c,start,end,offset:sourceAt(c,start-c.start)}
 if(c.stabilizer)out.stabilizer={...c.stabilizer}
 if(c.focusPath)out.focusPath=c.focusPath.map(k=>({...k,n:k.n-Math.round((start-c.start)*30)}))
 if(c.cutout)out.cutout={...c.cutout}
 if(c.otherMasks)out.otherMasks=c.otherMasks.map(fx=>fragment({...c,fx,otherMasks:undefined},start,end).fx)
 if(c.fx)out.fx=structuredClone(c.fx)
 if(c.speedKeys)out.speedKeys=c.speedKeys.map(k=>({...k,n:k.n-(start-c.start)*30}))
 if(c.anim)out.anim=c.anim.map(k=>({...k,n:k.n-(start-c.start)*30}))
 if(start>c.start){for(const k of ["transition","frames","alignment","cutTrack","cutSound","cutFade","cutDb","cutCurve","cutPower","cutAngle","cutBlur"])delete out[k]}
 if(c.fx?.keys?.length){
  const keys=c.fx.keys,a=Math.round((start-c.start)*30),b=Math.max(a,Math.round((end-c.start)*30)-1)
  const times=[...new Set([a,...keys.map(k=>k.n).filter(n=>n>a&&n<b),b])]
  out.fx={...out.fx,keys:times.map(n=>({n:n-a,...positionAt(keys,n)}))}
 }
 if(out.fx?.channels||out.fx?.pathKeys)shiftMaskMotion(out.fx,Math.round((start-c.start)*30))
 return out
}
function placeVideo(name,t,start,kind,range){
 const asset=assets.get(name)
 if(!asset?.v||!Number.isFinite(asset.length)||asset.length<=0)return toast('Select a loaded Project video.')
 const len=range?range.end-range.start:asset.length,end=start+len,added=shot(name,start,end,range?.start||0)
 const result=[added]
 for(const c of doc[t]){
  if(c.end<=start){result.push(c);continue}
  if(kind==='insert'&&c.start>=start){result.push({...c,start:c.start+len,end:c.end+len});continue}
  if(kind==='overwrite'&&c.start>=end){result.push(c);continue}
  if(c.link)return toast('Unlink the shot before cutting through it.')
  if(c.start<start)result.push(fragment(c,c.start,start))
  if(kind==='insert')result.push({...fragment(c,start,c.end),start:end,end:c.end+len})
  else if(c.end>end)result.push(fragment(c,end,c.end))
 }
 commitRows({[t]:result},t,added)
}
