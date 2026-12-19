'use strict';
function typeControls(){
 const node=picked.find(n=>n.localName==='text');
 const curve=picked.find(n=>n.localName==='path');
 const b=$('typeEdit');
 b.hidden=!node || !(picked.length===1 || picked.length===2 && curve);
 b.textContent=curve?'Type on path…':'Character & paragraph…';
 b.onclick=()=>openType(node,curve);
}

// Keep the original copy separately so soft line breaks survive size changes.
function renderType(n,s,size){
 n.dataset.layout=JSON.stringify(s);
 n.replaceChildren();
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
  run.textContent=s.text.replace(/\n/g,' ');
  n.append(run);return;
 }
 n.removeAttribute('dy');
 if(s.mode==='Point'){n.textContent=s.text.replace(/\n/g,' ');return}
 const anchor=s.align==='middle'?0.5:s.align==='end'?1:0;
 const x=s.x+s.width*(s.direction==='rtl'?1-anchor:anchor);
 let row=0;
 function line(){
  const t=document.createElementNS(ns,'tspan');
  attrs(t,{x,y:s.y-s.shift+row++*s.leading*size});
  n.append(t);return t;
 }
 const segmenter=new Intl.Segmenter(undefined,{granularity:'grapheme'});
 for(const paragraph of s.text.split('\n')){
  let t=line();
  for(const word of paragraph.match(/\S+\s*|\s+/gu)||[]){
   const prior=t.textContent;
   t.textContent=prior+word;
   if(t.getComputedTextLength()<=s.width)continue;
   if(prior){t.textContent=prior.trimEnd();t=line();t.textContent=word}
   if(t.getComputedTextLength()<=s.width)continue;
   t.textContent='';
   for(const {segment} of segmenter.segment(word.trimEnd())){
    const a=t.textContent;t.textContent=a+segment;
    if(a && t.getComputedTextLength()>s.width){t.textContent=a;t=line();t.textContent=segment}
   }
   if(/\s$/.test(word))t.textContent+=' ';
  }
 }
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
 content.oninput=()=>{s.text=content.value;update()};
 const fields=form.querySelector('.typeFields');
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
  label.append(input);fields.append(label);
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
 field('Frame width','width',null,1,100000,'Area');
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
 function update(){
  for(const l of fields.querySelectorAll('[data-mode]')){
   l.hidden=l.dataset.mode!==s.mode;l.lastChild.disabled=l.hidden;
  }
  const span=fields.querySelector('[aria-label="Span %"]');
  if(span){
   span.disabled=s.mode!=='Path'||!s.fit;
   span.setCustomValidity(s.fit && s.offset+s.span>100?'Offset plus span must be at most 100%.':'');
  }
  renderType(sample,s,current);
  const b=sample.getBBox(),pad=Math.max(4,current*.25);
  preview.setAttribute('viewBox',[b.x-pad,b.y-pad,b.width+2*pad,b.height+2*pad].join(' '));
 }
 update();
 form.querySelector('button').onclick=()=>modal.close();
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
