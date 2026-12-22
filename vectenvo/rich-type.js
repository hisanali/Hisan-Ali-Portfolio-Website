'use strict';
const richKeys={family:'font-family',size:'font-size',weight:'font-weight',style:'font-style',decoration:'text-decoration',tracking:'letter-spacing',kerning:'font-kerning',shift:'baseline-shift',color:'fill'};
// DOM textarea selections and SVG source offsets both use UTF-16.
function characterMap(s){
 const a=Array(s.text.length).fill(null);
 for(const run of s.runs||[])a.fill(run.look,run.from,run.to);
 return a;
}
function packCharacters(s,a){
 s.runs=[];
 for(let i=0;i<a.length;){
  let j=i+1;
  while(j<a.length&&a[j]===a[i])j++;
  if(a[i])s.runs.push({from:i,to:j,look:a[i]});
  i=j;
 }
}
function editRichCopy(s,next){
 const prior=s.text;
 if(s.runs?.length){
  let i=0,k=0;
  while(i<prior.length&&prior[i]===next[i])i++;
  while(k<Math.min(prior.length,next.length)-i&&prior.at(-1-k)===next.at(-1-k))k++;
  const a=characterMap(s),look=a[i<prior.length-k?i:Math.max(0,i-1)];
  packCharacters(s,[...a.slice(0,i),...Array(next.length-i-k).fill(look),...a.slice(prior.length-k)]);
 }
 s.text=next;
}
function formatRange(s,field,values){
 const a=characterMap(s),start=field.selectionStart,end=field.selectionEnd;
 if(start===end)return;
 const cache=new Map();
 for(let i=start;i<end;i++){
  if(!cache.has(a[i]))cache.set(a[i],values?{...a[i],...values}:null);
  a[i]=cache.get(a[i]);
 }
 packCharacters(s,a);
}
function richWriter(node,s){
 const a=characterMap(s),base={Latin:48,Arabic:1632,Persian:1776}[s.digits];
 const features=Object.entries(s.features||{}).filter(([k])=>['liga','dlig','calt','smcp','frac','tnum'].includes(k));
 node.style.fontFeatureSettings=features.map(([tag,on])=>'"'+tag+'" '+Number(on)).join(',');
 node.style.unicodeBidi='isolate';
 const arabic=/[\u0600-\u08ff]/;
 return (target,text,start)=>{
  if(base)text=text.replace(/[0-9٠-٩۰-۹]/g,c=>String.fromCharCode(base+(c.charCodeAt(0)&15)));
  if(!s.runs?.length&&(!s.tracking||!arabic.test(text))){target.textContent=text;return}
  target.replaceChildren();
  for(let i=0;i<text.length;){
   const look=a[start+i],protect=!!(look?.tracking??s.tracking)&&arabic.test(text[i]);
   let j=i+1;
   while(j<text.length&&look===a[start+j]&&protect===(!!(look?.tracking??s.tracking)&&arabic.test(text[j])))j++;
   const span=effectNode(target,'tspan');
   for(const [key,v] of Object.entries(look||{}))if(Object.hasOwn(richKeys,key))span.setAttribute(richKeys[key],v);
   if(protect)span.setAttribute('letter-spacing',0);
   span.textContent=text.slice(i,j);i=j;
  }
 };
}
function setupRichType(content,s,update){
 const section=document.createElement('section');section.className='richTools';
 content.after(section);
 const bar=document.createElement('div');bar.className='storyBar';
 function apply(values){
  if(content.selectionStart===content.selectionEnd){content.focus();return}
  formatRange(s,content,values);update();content.focus();
 }
 const color=document.createElement('input');color.type='color';color.value='#ed603c';color.setAttribute('aria-label','Range color');
 bar.append(btn('Bold',()=>apply({weight:700})),btn('Italic',()=>apply({style:'italic'})),btn('Underline',()=>apply({decoration:'underline'})),color,btn('Color selection',()=>apply({color:color.value})),btn('Clear formatting',()=>apply(null)));
 const note=document.createElement('small');note.textContent='Select text above to format it or apply a saved character style.';
 const details=document.createElement('details');
 details.innerHTML='<summary>Glyphs & OpenType</summary><div class="storyBar"></div><div class="glyphTray"></div><div class="typeFlags"></div>';
 section.append(bar,note,details);
 setupStoryTools(section,content,s,update);
 const [tools,tray,flags]=details.querySelectorAll('div');
 function chooser(label,items){
  const select=document.createElement('select');select.setAttribute('aria-label',label);
  for(const item of items)select.add(new Option(item,item));
  tools.append(select);return select;
 }
 const blocks={Symbols:'©®™°•…–—±×÷≤≥≠∞→←↔★☆✓♦♥€£¥₹',Arabic:'ءآأؤإئابتثجحخدذرزسشصضطظعغفقكلمنهويىةـًٌٍَُِّْ،؛؟',Greek:'ΑΒΓΔΕΖΗΘΙΚΛΜΝΞΟΠΡΣΤΥΦΧΨΩαβγδεζηθικλμνξοπρστυφχψω',Latin:'ÀÁÂÃÄÅÆÇÈÉÊËÌÍÎÏÑÒÓÔÕÖØÙÚÛÜÝßæçñø'};
 const block=chooser('Glyph block',Object.keys(blocks));
 function insert(c){
  content.setRangeText(c,content.selectionStart,content.selectionEnd,'end');
  content.oninput();content.focus();
 }
 block.onchange=()=>{
  tray.replaceChildren();
  for(const c of blocks[block.value]){
   const b=btn(c,()=>insert(c));b.title='U+'+c.codePointAt(0).toString(16).toUpperCase().padStart(4,'0');tray.append(b);
  }
 };
 block.onchange();
 const code=document.createElement('input');code.placeholder='U+0627';code.setAttribute('aria-label','Unicode code point');
 code.oninput=()=>code.setCustomValidity('');
 tools.append(code,btn('Insert',()=>{
  const hex=code.value.trim().replace(/^U\+/i,''),v=parseInt(hex,16);
  if(!/^[\da-f]{1,6}$/i.test(hex)||v<32||v>0x10ffff||v>=0xd800&&v<=0xdfff){
   code.setCustomValidity('Enter a Unicode code point such as U+0627');code.reportValidity();return;
  }
  insert(String.fromCodePoint(v));
 }));
 const digits=chooser('Digit form',['Original','Latin','Arabic','Persian']);
 digits.value=s.digits||'Original';digits.onchange=()=>{s.digits=digits.value;update()};
 s.features??={};
 for(const [key,title] of Object.entries({liga:'Ligatures',dlig:'Discretionary ligatures',calt:'Contextual alternates',smcp:'Small caps',frac:'Fractions',tnum:'Tabular figures'})){
  const label=document.createElement('label'),box=document.createElement('input');box.type='checkbox';
  box.checked=s.features[key]??['liga','calt'].includes(key);
  box.onchange=()=>{s.features[key]=box.checked;update()};
  label.append(box,title);flags.append(label);
 }
}

function setupStoryTools(section,field,s,update){
 const panel=document.createElement('div');panel.className='storyTools';
 panel.innerHTML='<div class="storyBar"><button type="button" aria-expanded="false">Find & replace</button><select aria-label="Edit text"><option value="">Edit text…</option></select><button type="button" aria-label="Paragraph navigation" aria-expanded="false">Go to ¶</button></div><div class="storyFind" hidden><div class="storyBar"><input type="text" aria-label="Find text" placeholder="Find"><input type="text" aria-label="Replace with" placeholder="Replace with"></div><div class="storyBar"><label><input type="checkbox">Match case</label><label><input type="checkbox">Whole words</label><small></small></div><div class="storyBar"></div></div><div class="storyBar" hidden><label>Paragraph <input type="number" min="1" value="1" aria-label="Paragraph number"></label></div><small aria-live="polite"></small>';
 section.append(panel);
 const [bar,find,nav,stats]=panel.children,[toggle,edit,jump]=bar.children;
 const [query,replacement,exact,whole]=find.querySelectorAll('input'),number=nav.querySelector('input');
 const segmenter=new Intl.Segmenter(undefined,{granularity:'grapheme'});
 let countedText=null;
 const all=()=>[0,s.text.length];
 const selected=()=>[field.selectionStart,field.selectionEnd];
 const scope=()=>field.selectionStart===field.selectionEnd?all():selected();
 function reveal(start,end){
  field.focus();field.setSelectionRange(start,end);
  // Scroll wrapped paragraphs into view, including when the textarea is resized.
  const mirror=document.createElement('div'),style=getComputedStyle(field);
  for(const key of ['font','lineHeight','letterSpacing','padding','whiteSpace','overflowWrap','wordBreak','tabSize'])mirror.style[key]=style[key];
  Object.assign(mirror.style,{position:'absolute',visibility:'hidden',width:field.clientWidth+'px',boxSizing:'border-box'});
  mirror.textContent=field.value.slice(0,start)+'\u200b';document.body.append(mirror);
  field.scrollTop=Math.max(0,mirror.offsetHeight-field.clientHeight/2);mirror.remove();sync();
 }
 function matches(){
  if(!query.value||query.value.length>field.maxLength)return [];
  const literal=query.value.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
  const word='[\\p{L}\\p{M}\\p{N}_]';
  const re=new RegExp(whole.checked?'(?<!'+word+')'+literal+'(?!'+word+')':literal,exact.checked?'gu':'giu');
  return Array.from(s.text.matchAll(re),m=>[m.index,m.index+m[0].length]);
 }
 function sync(){
  const hits=matches(),[a,b]=selected();
  find.querySelector('small').textContent=hits.length+(hits.length===1?' match':' matches');
  next.disabled=replaceAll.disabled=!hits.length;
  replace.disabled=!hits.some(([i,j])=>i===a&&j===b);
  if(countedText===s.text)return;
  countedText=s.text;
  const lines=s.text.split('\n').length;
  number.max=lines;
  const count=(n,unit)=>n+' '+unit+(n===1?'':'s');
  stats.textContent=[count((s.text.match(/\S+/gu)||[]).length,'word'),count(Array.from(segmenter.segment(s.text)).length,'character'),count(lines,'paragraph')].join(' · ');
 }
 // Copy unchanged ranges verbatim. Each replacement inherits the first
 // affected character's look, even when its UTF-16 length changes.
 function change(edits,[a,b]){
  if(!edits.length)return;
  countedText=null;
  const size=edits.reduce((n,[i,j,value])=>n+i-j+value.length,s.text.length);
  if(size>field.maxLength){stats.textContent='Edit exceeds the '+field.maxLength+' character limit.';return}
  const styles=characterMap(s),out=[];
  let text='',cursor=0;
  for(const [i,j,value] of edits){
   text+=s.text.slice(cursor,i)+value;
   out.push(...styles.slice(cursor,i),...Array(value.length).fill(styles[i]??null));cursor=j;
  }
  text+=s.text.slice(cursor);out.push(...styles.slice(cursor));
  const end=b+text.length-s.text.length;
  field.value=s.text=text;packCharacters(s,out);update();reveal(a,end);
 }
 const next=btn('Find next',()=>{
  const hits=matches(),hit=hits.find(([i])=>i>=field.selectionEnd)||hits[0];
  if(hit)reveal(...hit);
 });
 const replace=btn('Replace',()=>change([[...selected(),replacement.value]],selected()));
 const replaceAll=btn('Replace all',()=>change(matches().map(hit=>[...hit,replacement.value]),all()));
 find.lastElementChild.append(next,replace,replaceAll);
 find.oninput=sync;
 find.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();next.click()}};
 for(const [button,area] of [[toggle,find],[jump,nav]])button.onclick=()=>{
  area.hidden=!area.hidden;button.setAttribute('aria-expanded',!area.hidden);
  if(!area.hidden)area.querySelector('input').focus();
 };
 nav.append(btn('Go to paragraph',()=>{
  const lines=s.text.split('\n'),n=number.valueAsNumber;
  if(!Number.isInteger(n)||n<1||n>lines.length){number.reportValidity();return}
  const start=lines.slice(0,n-1).reduce((i,line)=>i+line.length+1,0);
  reveal(start,start+lines[n-1].length);
 }));
 nav.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();nav.lastElementChild.click()}};
 for(const [key,label] of Object.entries({upper:'UPPERCASE',lower:'lowercase',title:'Title Case',quotes:'Straighten quotes',spaces:'Collapse spaces',trim:'Trim lines',punctuation:'Dashes and ellipses',bullets:'Bullets',numbers:'Number lines',clear:'Remove list markers'}))edit.add(new Option(label,key));
 edit.title='Edit selected text or the entire story when nothing is selected';
 edit.onchange=()=>{
  const mode=edit.value;edit.value='';
  if(!mode)return;
  let [a,b]=scope();const edits=[];
  if(['upper','lower','title'].includes(mode)){
   let first=true;
   for(const {segment:c,index:i} of segmenter.segment(s.text.slice(a,b))){
    const value=mode==='upper'||mode==='title'&&first?c.toUpperCase():c.toLowerCase();
    if(value!==c)edits.push([i+a,i+a+c.length,value]);
    first=!/[\p{L}\p{N}'’]/u.test(c);
   }
  }else if(mode==='quotes'){
   for(const m of s.text.slice(a,b).matchAll(/[“”‘’]/g)){
    const i=a+m.index;
    edits.push([i,i+1,'“”'.includes(m[0])?String.fromCharCode(34):"'"]);
   }
  }else if(['numbers','bullets','clear'].includes(mode)){
   a=a?s.text.lastIndexOf('\n',a-1)+1:0;
   const last=s.text.indexOf('\n',Math.max(0,b-1));b=last<0?s.text.length:last+1;
   let i=a,n=0;
   for(const line of s.text.slice(a,b).split('\n')){
    if(line.trim()){
     const [,indent,marker='']=line.match(/^([ \t]*)((?:[•◦▪]|\p{Nd}+[.)])[ \t]+)?/u);
     const start=i+indent.length;
     edits.push([start,start+marker.length,mode==='numbers'?(++n)+'. ':mode==='bullets'?'• ':'']);
    }
    i+=line.length+1;
   }
  }else{
   const re={spaces:/[ \t]{2,}/g,trim:/^[ \t]+|[ \t]+$/gm,punctuation:/\.{3}|---|--/g}[mode];
   for(const m of s.text.matchAll(re)){
    const i=m.index,j=i+m[0].length;
    if(i>=a&&j<=b)edits.push([i,j,mode==='spaces'?' ':mode==='trim'?'':m[0]==='...'?'…':m[0]==='---'?'—':'–']);
   }
  }
  change(edits,[a,b]);
 };
 field.addEventListener('input',sync);field.addEventListener('select',sync);
 field.addEventListener('selectionchange',sync);field.addEventListener('click',sync);
 sync();
}
