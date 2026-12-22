'use strict';
// Recovery records are local, keyed by document instance rather than template name.
let recoveryDB;
function openRecovery(){
 return recoveryDB ||= new Promise((resolve,reject)=>{
  const r=indexedDB.open('vectenvo-recovery',1);
  r.onupgradeneeded=()=>r.result.createObjectStore('drafts',{keyPath:'id'});
  r.onerror=()=>reject(r.error);
  r.onsuccess=()=>resolve(r.result);
 });
}
async function recoveryTransaction(mode,action){
 const db=await openRecovery();
 return new Promise((resolve,reject)=>{
  const t=db.transaction('drafts',mode);
  t.onabort=()=>reject(t.error);
  const req=action(t.objectStore('drafts'));
  t.oncomplete=()=>resolve(req.result);
 });
}
function recoveryError(){ $('hint').textContent='Local backup failed. Export a copy before closing.' }
const pendingDrafts=new Map();
function flushDrafts(){
 for(const [doc,record] of pendingDrafts){
  pendingDrafts.delete(doc);
  recoveryTransaction('readwrite',s=>s.put(record)).catch(recoveryError);
 }
}
function queueDraft(source){
 const doc=docs[current];if(!doc)return;
 doc.recoveryId ||= crypto.randomUUID();
 doc.source=source;
 const record={id:doc.recoveryId,source,name:doc.name,time:Date.now(),boardIndex};
 if(doc.previousDraft&&doc.previousDraft.source!==source)record.previous=doc.previousDraft;
 doc.previousDraft={source,boardIndex,time:record.time};
 if(!pendingDrafts.size)setTimeout(flushDrafts,800);
 pendingDrafts.set(doc,record);
}
function discardDraft(doc){
 pendingDrafts.delete(doc);
 if(doc.recoveryId)recoveryTransaction('readwrite',s=>s.delete(doc.recoveryId)).catch(recoveryError);
}
addEventListener('pagehide',flushDrafts);
document.addEventListener('visibilitychange',()=>{if(document.hidden)flushDrafts()});
async function recoveryDialog(){
 flushDrafts();
 const root=document.createElement('div');root.className='traceStudio';
 const info=document.createElement('p');info.textContent='Local copies stay in this browser. Restore opens a new tab. Closing a document discards its automatic backup.';
 root.append(info,btn('Back up now',()=>{queueDraft(snapshot());flushDrafts();recoveryDialog()}));
 try{
  const entries=await recoveryTransaction('readonly',s=>s.getAll());
  for(const entry of entries.sort((a,b)=>b.time-a.time)){
   const row=document.createElement('div');row.className='linkActions';
   for(const r of [entry,entry.previous].filter(Boolean)){
    row.append(btn((r===entry?entry.name:'Previous')+' · '+new Date(r.time).toLocaleString(),async()=>{
     if(project.disabled||drag||strokeGesture)return;
     try{
      const data=JSON.parse(r.source);
      if(!data.sheetData?.boards?.length||new DOMParser().parseFromString(data.source,'image/svg+xml').documentElement.localName!=='svg')throw Error();
      await openDoc();
      boardIndex=r.boardIndex;mount(r.source);saved='';docs[current].name=entry.name+' — Recovered';
      fitBoards(true);storeDoc();syncWorkspace();
     }catch{$('hint').textContent='Could not recover this version. Try the previous copy.'}
    }));
   }
   row.append(btn('Remove backup',async()=>{
    if(!confirm('Remove both backup versions for '+entry.name+'?'))return;
    try{await recoveryTransaction('readwrite',s=>s.delete(entry.id));row.remove()}catch{recoveryError()}
   }));root.append(row);
  }
 }catch{info.textContent='Local storage unavailable. Export a copy before closing.'}
 dialog('Recovery',root);
}
function dimensionDialog(){
 const form=document.createElement('form');form.className='traceStudio';
 form.innerHTML='<label>Measure <select name="axis"><option>Both</option><option>Width</option><option>Height</option><option>Diagonal</option><option>Radius</option><option>Diameter</option></select></label><label>Unit <select name="unit"><option>px</option><option>mm</option><option>cm</option><option>pt</option><option>in</option></select></label><label>Scale 1 to <input type="number" name="ratio" value="1" min="0.001" max="100000" step="any" required></label><label>Decimals <input type="number" name="digits" value="1" min="0" max="4" required></label><label>Offset (px) <input type="number" name="offset" value="-32" min="-10000" max="10000" step="any" required></label><output></output><button>Add dimensions</button>';
 const b=board(),r=picked.length?worldBox():{x:b.x,y:b.y,width:b.w,height:b.h},out=form.querySelector('output');
 const value=k=>form.elements.namedItem(k).value;
 const label=l=>(l*Number(value('ratio'))*({px:1,mm:25.4/96,cm:2.54/96,pt:72/96,in:1/96})[value('unit')]).toFixed(clamp(+value('digits'),0,4))+' '+value('unit');
 const update=()=>out.textContent=(picked.length?'Selection':'Artboard')+' · '+(value('axis')==='Diagonal'?label(Math.hypot(r.width,r.height)):label(r.width)+' × '+label(r.height));
 form.oninput=update;update();
 form.onsubmit=e=>{
  e.preventDefault();
  const offset=+value('offset'),axis=value('axis'),before=snapshot(),added=[];
  const radial=axis==='Radius'||axis==='Diameter';
  if(radial&&Math.abs(r.width-r.height)>=.01){out.textContent='Use square bounds for circular artwork.';return}
  if(!radial&&Math.abs(offset)<6){out.textContent='Use an offset of at least 6 px in either direction.';return}
  function draw(length,x,y,angle,d,prefix=''){
   if(!length)return;
   const g=document.createElementNS(ns,'g'),sign=Math.sign(d)||1,a=Math.min(7,length/3);
   attrs(g,{'data-dimension':prefix+label(length)});
   const line=document.createElementNS(ns,'path'),text=document.createElementNS(ns,'text');
   let path='M0 '+d+'H'+length;
   for(const k of [0,length]){
    path+='M'+k+' '+sign*2+'V'+(d+sign*5);
    for(const t of [-3,3])path+='M'+k+' '+d+'l'+(k?-a:a)+' '+t;
   }
   attrs(line,{d:path,fill:'none',stroke:'#1765bd','stroke-width':1});
   attrs(text,{x:length/2,y:d+sign*14+4,'text-anchor':'middle',fill:'#1765bd','font-size':14});
   text.textContent=prefix+label(length);g.append(line,text);appendToLayer(g);
   g.setAttribute('transform',(g.getAttribute('transform')||'')+' translate('+x+' '+y+') rotate('+angle+')');
   added.push(g);
  }
  if(axis==='Both'||axis==='Width')draw(r.width,r.x,r.y+(offset>0?r.height:0),0,offset);
  if(axis==='Both'||axis==='Height')draw(r.height,r.x+(offset>0?r.width:0),r.y+r.height,-90,offset);
  if(radial){
   const length=axis==='Diameter'?r.width:r.width/2;
   draw(length,r.x+r.width-length,r.y+r.height/2,0,0,axis==='Diameter'?'Ø ':'R ');
  }
  if(axis==='Diagonal')draw(Math.hypot(r.width,r.height),r.x,r.y,Math.atan2(r.height,r.width)*180/Math.PI,offset);
  if(!added.length){out.textContent='Choose a nonzero dimension.';return}
  modal.close();setPicked(added);remember(before);
 };
 dialog('Dimensions',form);
}

let nudgeStep=1;
try{const n=Number(localStorage.getItem('ve.nudge'));if(n>=0.001&&n<=1000)nudgeStep=n}catch{}
function nudgeSettings(){
 const form=document.createElement('form');form.className='traceStudio';
 form.innerHTML='<label>Arrow key increment (px) <input type="number" step="any" min=".001" max="1000" required></label><small>Shift moves ten increments.</small><button>Apply</button>';
 const input=form.querySelector('input');input.value=nudgeStep;
 form.onsubmit=e=>{e.preventDefault();nudgeStep=input.valueAsNumber;try{localStorage.setItem('ve.nudge',String(nudgeStep))}catch{}modal.close()};
 dialog('Keyboard Increment',form);
}
function viewShortcuts(){
 const search=document.createElement('input'),list=document.createElement('textarea');
 search.type='search';search.placeholder='Find shortcut';
 list.readOnly=true;list.rows=15;list.cols=40;list.setAttribute('aria-label','Keyboard shortcuts');
 search.oninput=()=>list.value=shortcutRows().filter(r=>r.toLowerCase().includes(search.value.toLowerCase())).join('\n');
 search.oninput();
 const copy=btn('Copy List',async()=>{
  try{await navigator.clipboard.writeText(list.value);copy.textContent='Copied'}
  catch{list.select();copy.textContent='Press ⌘C or Ctrl+C'}
 });
 dialog('Keyboard Shortcuts',search,document.createElement('br'),list,document.createElement('br'),copy,btn('Export…',shortcutList));
 search.focus();
}
function shortcutRows(){
 const rows=Object.values(toolInfo).filter(r=>r[1]).map(r=>r.join('\t'));
 for(const [name,menu] of Object.entries(commands))for(const r of menu())if(r?.[3])rows.push(name+' / '+r[0]+'\t'+r[3]);
 return rows;
}
function shortcutList(){
 saveExchange(shortcutRows().join('\n'),'txt');
}
