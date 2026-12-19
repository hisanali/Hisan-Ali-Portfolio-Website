'use strict';
function typeControls(){
 const node=picked.find(n=>n.localName==='text');
 const curve=picked.find(n=>n.localName==='path');
 const b=$('typeEdit');
 b.hidden=!node || !(picked.length===1 || picked.length===2 && curve);
 b.textContent=curve?'Type on path…':'Character & paragraph…';
 if(node?.dataset.overset&&!curve)b.textContent='Overset · Edit frames…';
 b.onclick=()=>openType(node,curve);
}

// Keep the original copy separately so soft line breaks survive size changes.
function releasePDFAdvance(n){
 if(!n.dataset.pdfAdvance)return;
 n.removeAttribute('textLength');n.removeAttribute('lengthAdjust');delete n.dataset.pdfAdvance;
}
function renderType(n,s,size){
 releasePDFAdvance(n);
 delete n.dataset.overset;
 n.dataset.layout=JSON.stringify(s);
 n.replaceChildren();
 const write=richWriter(n,s);
 attrs(n,{'font-family':s.family,'font-size':size,'font-weight':s.weight,'font-style':s.style,
 'letter-spacing':s.tracking,'font-kerning':s.kerning,'text-anchor':s.align,direction:s.direction,
 'text-decoration':s.decoration,'white-space':'pre',x:s.x,y:s.y-s.shift});
 if(s.mode==='Path'){
  n.removeAttribute('x');n.removeAttribute('y');
  const run=document.createElementNS(ns,'textPath');
  run.setAttributeNS('http://www.w3.org/1999/xlink','xlink:href','#'+s.path);
  const anchor=s.align==='middle'?0.5:Number((s.align==='end')!==(s.direction==='rtl'));
  attrs(run,{startOffset:(s.offset+(s.fit?anchor*s.span:0))+'%'});
  if(s.fit)attrs(run,{textLength:s.length*s.span/100,lengthAdjust:'spacingAndGlyphs'});
  n.setAttribute('dy',-s.shift);
  write(run,s.text.replace(/\n/g,' '),0);
  n.append(run);return;
 }
 n.removeAttribute('dy');
 if(s.mode==='Point'){write(n,s.text.replace(/\n/g,' '),0);return}
 const anchor=s.align==='middle'?0.5:s.align==='end'?1:0;
 const frames=s.frames||[{x:0,y:0,width:s.width,height:0}];
 const lineHeight=s.leading*size;
 const segmenter=new Intl.Segmenter(undefined,{granularity:'grapheme'});
 const tokens=s.text.match(/\n|[^\S\n]+|\S+[^\S\n]*/gu)||[];
 const offsets=[0];for(const token of tokens)offsets.push(offsets.at(-1)+token.length);
 let cursor=0,tail='',pending=true;
 for(const [index,f] of frames.entries()){
  const width=f.width;
  const x=s.x+f.x+width*(s.direction==='rtl'?1-anchor:anchor);
  const capacity=f.height?Math.max(0,1+Math.floor((f.height-size)/lineHeight)):Infinity;
  let row=0;
  while(row<capacity && (cursor<tokens.length||tail||pending)){
   const t=document.createElementNS(ns,'tspan');
   attrs(t,{x,y:s.y+f.y-s.shift+row*lineHeight,'data-frame':index});
   row++;n.append(t);pending=false;
   const start=offsets[cursor]-tail.length;
   let raw='';
   const put=value=>{raw=value;write(t,value,start)};
   while(cursor<tokens.length||tail){
    const word=tail||tokens[cursor++];tail='';
    if(word==='\n'){pending=true;break}
    const prior=raw;
    put(prior+word);
    if(t.getComputedTextLength()<=width)continue;
    put((prior+word).trimEnd());
    if(t.getComputedTextLength()<=width)continue;
    if(prior){put(prior.trimEnd());tail=word;break}
    put('');
    for(const {segment,index:start} of segmenter.segment(word)){
     const before=raw;put(raw+segment);
     if(t.getComputedTextLength()>width){
      if(before){put(before);tail=word.slice(start)}
      else tail=word.slice(start+segment.length);
      break;
     }
    }
    break;
   }
  }
 }
 if(tail||cursor<tokens.length||pending)n.dataset.overset='true';
}

function openType(node,curve){
 if(!node || modal.open)return;
 const css=getComputedStyle(node);
 const size=parseFloat(css.fontSize);
 const s=node.dataset.layout?JSON.parse(node.dataset.layout):{
  x:parseFloat(node.getAttribute('x'))||0,y:parseFloat(node.getAttribute('y'))||0,
  mode:'Point',family:css.fontFamily,weight:css.fontWeight,style:css.fontStyle,
  direction:css.direction,tracking:parseFloat(css.letterSpacing)||0,kerning:css.fontKerning||'auto',
  text:node.textContent,align:css.textAnchor,shift:0,decoration:css.textDecorationLine,
  width:Math.round(board().w*.65),leading:1.2,offset:0,span:100,fit:false
 };
 s.frames??=[{x:0,y:0,width:s.width,height:0}];
 let frameIndex=0;
 let guide;
 if(curve){
  guide=document.createElementNS(ns,'path');
  const matrix=node.getScreenCTM().inverse().multiply(curve.getScreenCTM());
  attrs(guide,{id:'type-'+crypto.randomUUID(),d:SvgPath(curve.getAttribute('d')).matrix([matrix.a,matrix.b,matrix.c,matrix.d,matrix.e,matrix.f]).toString()});
  Object.assign(s,{mode:'Path',path:guide.id,align:'start',offset:0,fit:false});
 }
 const form=document.createElement('form');
 form.className='typeStudio';
 form.innerHTML='<svg aria-label="Type preview"></svg><textarea aria-label="Text content" required rows="3" maxlength="8000"></textarea><div class="typeFields"></div><div class="gradFooter"><button type="button">Cancel</button><button>Apply text</button></div>';
 const preview=form.querySelector('svg'),sample=node.cloneNode(false);
 sample.removeAttribute('transform');sample.removeAttribute('data-selected');sample.removeAttribute('id');
 sample.style.fill='#f4f4f4';sample.style.stroke='none';
 preview.append(sample);
 dialog('Typography',form);
 if(guide){
  const defs=document.createElementNS(ns,'defs');defs.append(guide);preview.prepend(defs);
  s.length=guide.getTotalLength();
 }
 let current=size;
 const content=form.querySelector('textarea');
 content.value=s.text;
 content.oninput=()=>{editRichCopy(s,content.value);update()};
 const fields=form.querySelector('.typeFields');
 const controls={};
 function field(title,key,options,min,max,mode){
  const label=document.createElement('label');label.textContent=title;
  const input=document.createElement(options?'select':'input');
  input.setAttribute('aria-label',title);
  if(options)for(const v of new Set([...options,s[key]]))input.add(new Option(v,v));
  else if(min!=null)Object.assign(input,{type:'number',min,max,step:'any',required:true});
  else input.required=true;
  input.value=key==='size'?size:s[key];
  input.oninput=()=>{
   input.setCustomValidity("");if(!input.validity.valid)return;
   if(key==='size')current=+input.value;
   else s[key]=min!=null?+input.value:input.value;
   update();
  };
  if(mode)label.dataset.mode=mode;
  controls[key]=input;label.append(input);fields.append(label);
 }
 field('Layout','mode',s.path?['Point','Area','Path']:['Point','Area']);
 field('Font family','family');
 field('Font size','size',null,1,2000);
 field('Weight','weight',['100','200','300','400','500','600','700','800','900']);
 field('Style','style',['normal','italic','oblique']);
 field('Decoration','decoration',['none','underline','line-through']);
 field('Tracking','tracking',null,-500,500);
 field('Baseline shift','shift',null,-2000,2000);
 field('Kerning','kerning',['auto','normal','none']);
 field('Direction','direction',['ltr','rtl']);
 field('Alignment','align',['start','middle','end']);

 field('Line height ×','leading',null,.1,10,'Area');
 if(s.path){
  field('Offset %','offset',null,0,100,'Path');
  field('Span %','span',null,1,100,'Path');
  const label=document.createElement('label');label.dataset.mode='Path';label.textContent='Fit to span';
  const check=document.createElement('input');check.type='checkbox';check.checked=s.fit;
  check.onchange=()=>{s.fit=check.checked;update()};label.append(check);fields.append(label);
 }else{
  const help=document.createElement('small');help.textContent='For type on a path, select text and Shift-click a path.';fields.append(help);
 }
 const flow=document.createElement('section');
 flow.className='storyFrames';
 form.insertBefore(flow,fields);
 const status=document.createElement('output');
 const framePicker=document.createElement('select');framePicker.setAttribute('aria-label','Active frame');
 framePicker.onchange=()=>{frameIndex=+framePicker.value;loadFrame();update()};
 const geometry=document.createElement('div');geometry.className='typeFields';
 const frameInputs={};
 for(const [key,title,min] of [['width','Frame width',1],['height','Height (0 = auto)',0],['x','X offset',-100000],['y','Y offset',-100000]]){
  const label=document.createElement('label'),input=document.createElement('input');
  label.textContent=title;input.setAttribute('aria-label',title);
  Object.assign(input,{type:'number',min,max:100000,step:'any',required:true});
  input.oninput=()=>{
   if(!input.validity.valid)return;
   s.frames[frameIndex][key]=+input.value;update();
  };
  frameInputs[key]=input;label.append(input);geometry.append(label);
 }
 const add=btn('Link frame',()=>{
  const f=s.frames[frameIndex];
  if(!f.height)f.height=Math.ceil(current*4*s.leading);
  const right=Math.max(...s.frames.map(a=>a.x+a.width));
  s.frames.splice(frameIndex+1,0,{...f,x:right+20});
  frameIndex++;loadFrame();update();
 });
 const remove=btn('Remove frame',()=>{
  s.frames.splice(frameIndex,1);frameIndex=Math.max(0,frameIndex-1);loadFrame();update();
 });
 const earlier=btn('Move earlier',()=>{
  const f=s.frames.splice(frameIndex,1)[0];s.frames.splice(--frameIndex,0,f);loadFrame();update();
 });
 const bar=document.createElement('div');bar.className='storyBar';bar.append(framePicker,add,earlier,remove);
 flow.append(bar,geometry,status);
 function loadFrame(){
  framePicker.replaceChildren(...s.frames.map((_,i)=>new Option('Frame '+(i+1),i)));
  framePicker.value=frameIndex;
  for(const [key,input] of Object.entries(frameInputs))input.value=s.frames[frameIndex][key];
  add.disabled=s.frames.length>=64;remove.disabled=s.frames.length===1;earlier.disabled=!frameIndex;
 }
 loadFrame();
 const library=document.createElement('div');library.className='storyBar';
 const category=document.createElement('select');category.setAttribute('aria-label','Style category');
 category.add(new Option('Character','Character'));category.add(new Option('Paragraph','Paragraph'));
 const picker=document.createElement('select');picker.setAttribute('aria-label','Saved text styles');
 const storage='vectenvo.type.styles.v1';
 let styles=[];
 try{styles=JSON.parse(localStorage.getItem(storage)||'[]')}catch{}
 function refreshStyles(){
  picker.replaceChildren(new Option('Saved styles',''));
  styles.forEach((style,i)=>{if(style.category===category.value)picker.add(new Option(style.name,i))});
 }
 function persist(list){
  try{localStorage.setItem(storage,JSON.stringify(list));styles=list;refreshStyles()}
  catch{alert('Unable to save styles in this browser.')}
 }
 category.onchange=refreshStyles;
 picker.onchange=()=>{
  if(picker.value==='')return;
  if(category.value==='Character'&&content.selectionEnd>content.selectionStart){
   formatRange(s,content,styles[+picker.value].values);update();return;
  }
  for(const [k,v] of Object.entries(styles[+picker.value].values)){
   const input=controls[k];if(!input)continue;
   if(input.tagName==='SELECT'&&![...input.options].some(o=>o.value===String(v)))input.add(new Option(v,v));
   input.value=v;
   if(k==='size')current=v;else s[k]=v;
  }
  update();
 };
 library.append(category,picker,btn('Save style',()=>{
  const name=prompt('Style name')?.trim();if(!name)return;
  const keys=category.value==='Character'?['family','size','weight','style','decoration','tracking','shift','kerning']:['direction','align','leading'];
  const values=Object.fromEntries(keys.map(k=>[k,k==='size'?current:s[k]]));
  const keep=styles.filter(st=>st.name!==name||st.category!==category.value);
  if(keep.length!==styles.length&&!confirm('Replace saved style?'))return;
  persist([...keep,{name,category:category.value,values}]);
 }),btn('Delete style',()=>{
  if(picker.value!==''&&confirm('Delete saved style?'))persist(styles.filter((_,i)=>i!==+picker.value));
 }));
 refreshStyles();form.insertBefore(library,content);
 const borders=effectNode(preview,'g',{'pointer-events':'none'});
 function update(){
  flow.hidden=s.mode!=='Area';
  for(const el of Object.values(frameInputs))el.disabled=flow.hidden;
  s.width=s.frames[0].width;
  borders.replaceChildren();
  for(const l of fields.querySelectorAll('[data-mode]')){
   l.hidden=l.dataset.mode!==s.mode;l.lastChild.disabled=l.hidden;
  }
  const span=fields.querySelector('[aria-label="Span %"]');
  if(span){
   span.disabled=s.mode!=='Path'||!s.fit;
   span.setCustomValidity(s.fit && s.offset+s.span>100?'Offset plus span must be at most 100%.':'');
  }
  renderType(sample,s,current);
  let b=sample.getBBox();
  const pad=Math.max(4,current*.25);
  if(!flow.hidden){
   const over=!!sample.dataset.overset;
   status.textContent=(over?'Overset · Add a frame or increase height':'Text fits')+' · '+s.frames.length+(s.frames.length===1?' frame':' frames');
   status.classList.toggle('overset',over);
   for(const [i,f] of s.frames.entries()){
    const rows=sample.querySelectorAll('[data-frame="'+i+'"]').length;
    effectNode(borders,'rect',{x:s.x+f.x,y:s.y+f.y-current*.8-s.shift,width:f.width,
     height:f.height||current+Math.max(0,rows-1)*current*s.leading,fill:'none',
     stroke:over&&i===s.frames.length-1?'#ff8464':i===frameIndex?'#62baff':'#747b85','vector-effect':'non-scaling-stroke'});
   }
   b=borders.getBBox();
  }
  preview.setAttribute('viewBox',[b.x-pad,b.y-pad,b.width+2*pad,b.height+2*pad].join(' '));
 }
 update();
 setupRichType(content,s,update);
 form.querySelector('.gradFooter button').onclick=()=>modal.close();
 form.onsubmit=e=>{
  e.preventDefault();
  const before=snapshot();
  if(guide){
   const defs=document.createElementNS(ns,'defs');defs.append(guide);svg.prepend(defs);
  }
  renderType(node,s,current);modal.close();select(node);remember(before);
 };
 content.focus();
}
