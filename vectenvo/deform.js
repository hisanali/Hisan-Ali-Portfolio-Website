'use strict';
function deformControls(){
 $('deformEdit').hidden=!picked.length||!picked.every(n=>n.parentNode===selected.parentNode&&!layerBlocked(n)&&
  !n.closest('[data-master],[data-live]')&&!n.dataset.compound&&!n.dataset.brush&&
  /^(rect|ellipse|circle|polygon|polyline|path|line)$/.test(n.localName));
}
function deformGrid(){
 return Array.from({length:9},(_,i)=>xy(i%3/2,Math.floor(i/3)/2));
}
// Map the unit square onto a convex quadrilateral with a projective transform.
function perspectiveMap(grid){
 const [a,b,c,d]=[grid[0],grid[2],grid[8],grid[6]];
 const cross=(p,q)=>p.x*q.y-p.y*q.x;
 const corners=[a,b,c,d];
 for(let i=0;i<4;i++){
  const p=corners[i],q=corners[(i+1)%4],r=corners[(i+2)%4];
  if(cross(minus(q,p),minus(r,q))<.005)return null;
 }
 const u=minus(b,c),v=minus(d,c),z=plus(minus(a,b),minus(c,d));
 const g=cross(z,v)/cross(u,v),h=cross(u,z)/cross(u,v);
 return (x,y)=>times(plus(a,plus(times(minus(times(b,1+g),a),x),times(minus(times(d,1+h),a),y))),1/(1+g*x+h*y));
}
function warpMap(s,b){
 const project=perspectiveMap(s.grid);
 const w=Math.max(b.width,.01),h=Math.max(b.height,.01);
 return p=>{
  const u=(p.x-b.x)/w,v=(p.y-b.y)/h;
  if(s.mode!=='Warp'){
   let q;
   if(s.mode==='Perspective')q=project(u,v);
   else{
    const mesh=s.mode==='Mesh',stride=mesh?1:2,x=u*(mesh?2:1),y=v*(mesh?2:1);
    const col=+(mesh&&x>=1),row=+(mesh&&y>=1),i=3*row+col;
    const line=j=>lerp(s.grid[j],s.grid[j+stride],x-col);
    q=lerp(line(i),line(i+3*stride),y-row);
   }
   return xy(b.x+q.x*w,b.y+q.y*h);
  }
  const t=s.vertical?v:u,r=s.vertical?u:v,L=s.vertical?h:w,H=s.vertical?w:h;
  const bend=s.bend/100,k=4*t*(1-t);
  let x=t*L,y=r*H;
  if(s.style==='Arc')y-=bend*L*k/2;
  if(s.style==='Wave')y-=bend*L*Math.sin(2*Math.PI*t)/4;
  if(s.style==='Bulge'||s.style==='Pinch')y+=(s.style==='Bulge'?1:-1)*bend*k*(r-.5)*H;
  if(s.style==='Pin'){
   const distance=Math.hypot(u-s.pinX,v-s.pinY)/s.pinRadius;
   y+=bend*H*Math.max(0,1-distance*distance)**2;
  }
  if(s.style==='Twist'){
   const dx=x-L/2,dy=y-H/2,a=bend*Math.PI*Math.max(0,1-2*Math.hypot(dx,dy)/Math.hypot(L,H));
   x=L/2+dx*Math.cos(a)-dy*Math.sin(a);y=H/2+dx*Math.sin(a)+dy*Math.cos(a);
  }
  return xy(b.x+(s.vertical?y:x),b.y+(s.vertical?x:y));
 };
}
function subdivideDeform(part){
 const old=part.nodes,segments=old.length-(part.closed?0:1),nodes=[];
 const count=Math.min(32,Math.ceil(120/Math.max(1,segments)));
 for(let i=0;i<segments;i++){
  let a=old[i];const b=old[(i+1)%old.length];
  nodes.push(a);
  for(let left=count;left>1;left--){a=splitAt(a,b,1/left);nodes.push(a)}
 }
 if(!part.closed)nodes.push(old.at(-1));
 return {closed:part.closed,nodes};
}
$('deformEdit').onclick=openDeform;
function openDeform(){
 if(modal.open||$('deformEdit').hidden)return;
 const nodes=ordered(),s={mode:'Envelope',grid:deformGrid(),bend:42,style:'Arc',vertical:false};
 const data=nodes.map(n=>{
  const parts=parseShape(n),m=n.parentNode.getScreenCTM().inverse().multiply(n.getScreenCTM());
  for(const part of parts)for(const a of part.nodes)for(const key of ['p','in','out'])a[key]=mapPoint(m,a[key]);
  return parts.map(subdivideDeform);
 });
 const root=document.createElement('div');root.className='deformStudio';
 root.innerHTML='<div class="gradModes"></div><svg aria-label="Distortion preview"><g/><g/></svg><div class="warpOptions"><select aria-label="Warp style"></select><label>Bend % <input type="number" min="-100" max="100" value="42"></label><label><input type="checkbox"> Vertical</label></div><div class="gradFooter"></div>';
 dialog('Envelope & warp',root);
 const [modes,preview,options,footer]=root.children,[art,guides]=preview.children;
 const paths=nodes.map((n,i)=>{
  const p=effectNode(art,'path',{d:pathString(data[i])});
  for(const attr of ['fill','stroke','stroke-width','opacity','style','class','fill-rule','stroke-linejoin','stroke-linecap','stroke-dasharray','stroke-opacity','fill-opacity'])
   if(n.hasAttribute(attr))p.setAttribute(attr,n.getAttribute(attr));
  return p;
 });
 const box=art.getBBox(),w=Math.max(1,box.width),h=Math.max(1,box.height);
 const padding=Math.max(w,h)*.34;
 function view(b,pad){preview.setAttribute('viewBox',[b.x-pad,b.y-pad,b.width+2*pad,b.height+2*pad].join(' '))}
 function draw(){
  pins.hidden=s.mode!=='Warp'||s.style!=='Pin';
  const map=warpMap(s,box);
  data.forEach((parts,i)=>paths[i].setAttribute('d',pathString(parts.map(part=>({
   closed:part.closed,nodes:part.nodes.map(a=>({p:map(a.p),in:map(a.in),out:map(a.out)}))
  })))));
  if(s.mode==='Warp'){view(art.getBBox(),Math.max(w,h)*.12);return}
  const points=s.grid.map(p=>xy(box.x+p.x*w,box.y+p.y*h));
  const lines=s.mode==='Mesh'?[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8]]:[[0,2,8,6,0]];
  guides.firstChild.setAttribute('d',lines.map(line=>'M'+line.map(i=>coord(points[i])).join('L')).join(''));
  for(const c of guides.querySelectorAll('circle')){
   const p=points[+c.dataset.index];attrs(c,{cx:p.x,cy:p.y});
  }
 }
 function mode(name){
  s.mode=name;options.hidden=name!=='Warp';guides.replaceChildren();
  for(const button of modes.children)button.setAttribute('aria-pressed',button.textContent===name);
  if(name==='Perspective'&&!perspectiveMap(s.grid))s.grid=deformGrid();
  if(name!=='Warp'){
   view(box,padding);
   effectNode(guides,'path',{stroke:'#196ddd',fill:'none','stroke-dasharray':'4 3','vector-effect':'non-scaling-stroke'});
   const radius=7/preview.getScreenCTM().a;
   for(const i of name==='Mesh'?[0,1,2,3,4,5,6,7,8]:[0,2,8,6]){
    const c=effectNode(guides,'circle',{'data-index':i,r:radius,fill:'#156de9',stroke:'white','stroke-width':radius/4});
    c.onpointerdown=e=>c.setPointerCapture(e.pointerId);
    c.onpointermove=e=>{
     if(!c.hasPointerCapture(e.pointerId))return;
     const q=new DOMPoint(e.clientX,e.clientY).matrixTransform(preview.getScreenCTM().inverse());
     const prior=s.grid[i];s.grid[i]=xy(clamp((q.x-box.x)/w,-.25,1.25),clamp((q.y-box.y)/h,-.25,1.25));
     if(name==='Perspective'&&!perspectiveMap(s.grid))s.grid[i]=prior;
     draw();
    };
   }
  }
  draw();
 }
 for(const name of ['Envelope','Mesh','Perspective','Warp'])modes.append(btn(name,()=>mode(name)));
 const style=options.querySelector('select'),[amount,vertical]=options.querySelectorAll('input');
 for(const name of ['Arc','Wave','Bulge','Pinch','Twist','Pin'])style.add(new Option(name,name));
 const pins=document.createElement('div');
 root.insertBefore(pins,footer);
 function resetPin(){
  pins.replaceChildren();
  for(const [key,title,value] of [['pinX','Pin X',50],['pinY','Pin Y',50],['pinRadius','Radius',65]]){
   const label=document.createElement('label'),input=document.createElement('input');
   input.type='range';input.min=key==='pinRadius'?5:0;input.max=key==='pinRadius'?150:100;
   input.value=value;s[key]=value/100;
   input.oninput=()=>{s[key]=+input.value/100;draw()};
   label.append(title,input);pins.append(label);
  }
 }
 resetPin();
 style.onchange=()=>{s.style=style.value;draw()};
 amount.oninput=()=>{s.bend=clamp(+amount.value,-100,100);draw()};
 vertical.onchange=()=>{s.vertical=vertical.checked;draw()};
 footer.append(btn('Reset',()=>{resetPin();s.grid=deformGrid();amount.value=s.bend=42;style.value=s.style='Arc';vertical.checked=s.vertical=false;mode(s.mode)}),
 btn('Cancel',()=>modal.close()),btn('Apply curves',()=>{
  if(s.mode==='Warp'&&!amount.reportValidity())return;
  const before=snapshot();
  setTool('select');
  nodes.forEach((n,i)=>{
   const p=paths[i];
   for(const attr of n.attributes)if(!['x','y','x1','y1','x2','y2','cx','cy','r','rx','ry','width','height','points','transform','d','data-selected'].includes(attr.name))p.setAttribute(attr.name,attr.value);
   n.replaceWith(p);
  });
  modal.close();setPicked(paths);remember(before);
 }));
 mode(s.mode);
}
