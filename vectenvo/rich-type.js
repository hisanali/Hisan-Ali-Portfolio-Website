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
