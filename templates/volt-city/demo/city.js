import * as T from '../../lib/three.module.min.js'
const $=q=>document.querySelector(q),canvas=$('#city')
const gl=new T.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'})
const scene=new T.Scene(),cam=new T.PerspectiveCamera(62,1,.06,360),mirror=cam.clone(),rt=new T.WebGLRenderTarget(512,512)
const {exp,sin,cos,abs,min,max,PI,floor,hypot}=Math,tau=PI*2,V=(...v)=>new T.Vector3(...v)
let seed=7321
const R=()=> (seed=seed*16807%2147483647)/2147483647,r=(a,b)=>a+R()*(b-a),pick=a=>a[floor(R()*a.length)],mod=(x,n)=>((x%n)+n)%n
const pink='#ff217b',blue='#09cbff',mint='#4cfff0',amber='#ffac41',red='#ff4839',white='#fff6dc',lilac='#9270ff',black='#060817',iron='#202744',colors=[blue,pink,amber,red,mint,lilac]
scene.background=new T.Color('#302155');scene.fog=new T.FogExp2('#322554',.0125)
const light=new T.HemisphereLight(0x92acff,0x9345b1,1.65),key=new T.DirectionalLight(0x62edff,1.85)
key.position.set(-7,12,-4);scene.add(light,key)
function texture(w,h,fn){
 let c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h)
 let t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t
}
const glow=texture(128,128,c=>{let g=c.createRadialGradient(64,64,0,64,64,64);[1,.42,.12,.045,0].forEach((a,i)=>g.addColorStop([0,.07,.29,.59,1][i],'rgba(255,255,255,'+a+')'));c.fillStyle=g;c.fillRect(0,0,128,128)})
const cube=new T.BoxGeometry(),plane=new T.PlaneGeometry(),tube=new T.CylinderGeometry(.5,.5,1,12),ball=new T.SphereGeometry(.5,10,7),canopy=new T.ConeGeometry(.5,1,10)
let fixed=new Map(),live=new Map(),tmp=new T.Object3D(),bucket=fixed
const flat=new T.MeshBasicMaterial(),solid=new T.MeshLambertMaterial({flatShading:true}),shine=new T.MeshBasicMaterial({map:glow,transparent:true,blending:T.AdditiveBlending,depthWrite:false})
const palette=new Map()
function part(geo,mat,c,x,y,z,w,h,d,rx=0,ry=0,rz=0){
 const id=geo.id+'-'+mat.id
 if(!bucket.has(id))bucket.set(id,{geo,mat,count:0})
 let a=bucket.get(id)
 tmp.position.set(x,y,z);tmp.scale.set(w,h,d);tmp.rotation.set(rx,ry,rz,'YXZ');tmp.updateMatrix()
 if(!palette.has(c))palette.set(c,new T.Color(c))
 if(!a.obj){a.items??=[];a.items.push([tmp.matrix.clone(),palette.get(c)])}
 else{a.obj.setMatrixAt(a.count,tmp.matrix);a.obj.setColorAt(a.count,palette.get(c))}
 a.count++
}
function flush(){
 for(let a of bucket.values()){
 if(!a.obj){
 a.obj=new T.InstancedMesh(a.geo,a.mat,bucket===live?a.count+300:a.count)
 a.obj.frustumCulled=false;scene.add(a.obj)
 a.items.forEach(([m,c],i)=>{a.obj.setMatrixAt(i,m);a.obj.setColorAt(i,c)});delete a.items
 }
 a.obj.count=a.count;a.obj.instanceMatrix.needsUpdate=a.obj.instanceColor.needsUpdate=true;a.count=0
 }
}
const box=(...p)=>part(cube,solid,...p),lit=(...p)=>part(cube,flat,...p),orb=(...p)=>part(ball,solid,...p),pole=(c,x,y,z,w,h)=>part(tube,solid,c,x,y,z,w,h,w)
function halo(c,x,y,z,size,h=size,rot=0){part(plane,shine,c,x,y,z,size,h,1,0,rot)}
function line(c,a,b,width,bright=false){
 let v=b.clone().sub(a),mid=a.clone().lerp(b,.5),len=v.length(),e=new T.Euler().setFromQuaternion(new T.Quaternion().setFromUnitVectors(V(0,1,0),v.normalize()),'YXZ')
 part(cube,bright?flat:solid,c,...mid,width,len,width,e.x,e.y,e.z)
}
function label(c,word,x,y,w,h,color,font='Arial'){
 c.save();c.translate(x,y);c.fillStyle=color;c.font='900 100px '+font;c.textAlign='center';c.textBaseline='middle';c.scale(w/c.measureText(word).width,h/76);c.fillText(word,0,0);c.restore()
}
function panel(tex,x,y,z,w,h,rot=0){
 let mat=new T.MeshBasicMaterial({map:tex})
 let obj=new T.Mesh(plane,mat);obj.position.set(x,y,z);obj.rotation.y=rot;obj.scale.set(w,h,1);scene.add(obj);return mat
}
const windows=Array.from({length:9},(_,i)=>texture(512,1024,(c,w,h)=>{
 c.fillStyle=pick(['#11162b','#080d1d','#1c1c32']);c.fillRect(0,0,w,h)
 let tone=pick(['#597fac','#6389ac','#36abda','#9b82b3','#ff9960'])
 for(let y=0;y<h;y+=32){
 let on=R()>.22
 c.fillStyle='#080d1f';c.fillRect(0,y,w,25)
 for(let x=0;x<w;x+=16){
 c.fillStyle=R()<.87?tone:pick(colors)
 c.globalAlpha=on&&R()>.63?r(.24,1):r(.02,.13);c.fillRect(x+1,y+3,14,19)
 c.fillStyle=white;c.fillRect(x+1,y+3,14,2);c.globalAlpha=1
 }
 }
 for(let x=0;x<512;x+=128){c.fillStyle='#0a0f22';c.fillRect(x,0,6,h)}
})).map(map=>new T.MeshBasicMaterial({map}))
function tower(x,z,w,h,d){
 const mat=pick(windows)
 part(cube,mat,'#ffffff',x,h/2,z,w,h,d)
 box(iron,x,h+.4,z,w*.83,.95,d*.86)
 let c=pick(colors)
 for(let i=0;i<3;i++){
 let xx=x+r(-.35,.35)*w,yy=r(1,8);pole(iron,xx,h+yy/2,z,.14,yy);lit(red,xx,h+yy,z,.23,.22,.23)
 }
 if(R()<.57)for(let j=0;j<3;j++)lit(c,x,h-1-j*.48,z,w+.1,.1,d+.1)
 for(let j=0;j<2;j++){
 let xx=x+(j-.5)*(w+.08)
 if(R()<.48)lit(c,xx,h*.7,z+d*.5,.11,h*.55,.1)
 box(iron,xx,h*.5,z,.23,h,d+.07)
 }
}
for(let x=-6;x<=6;x++)for(let z=-6;z<=6;z++){
 if(!x||!z)continue
 let near=abs(x)===1||abs(z)===1
 const xx=Math.sign(x)*(abs(x)*18-1),zz=Math.sign(z)*(abs(z)*18-1)
 tower(xx,zz,near?14:r(12,17),r(23,near?74:105),14)
}
for(let i=0;i<80;i++){let a=R()*tau;tower(134*cos(a),134*sin(a),r(10,22),r(55,170),r(10,24))}
const boards=[]
const plate=new T.MeshBasicMaterial({map:texture(180,58,c=>{
 c.fillStyle='#ffb429';c.fillRect(0,0,180,58);label(c,'VS 2049',90,33,160,36,black)
})})
const taxiSign=new T.MeshBasicMaterial({map:texture(200,60,c=>{
 c.fillStyle='#ffe55e';c.fillRect(0,0,200,60);label(c,'TAXI',100,32,160,44,black)
})})
function poster(text,bg,fg,vertical=false,kind=0){
 let w=vertical?192:768,h=vertical?896:448
 let fn=(c,t)=>{
 c.fillStyle=bg;c.fillRect(0,0,w,h)
 if(vertical){
 c.strokeStyle=fg;c.lineWidth=6;c.strokeRect(10,10,w-20,h-20)
 ;[...text].forEach((letter,i)=>label(c,letter,w/2,65+(i+.5)*(h-130)/text.length,w*.69,min(140,530/text.length),fg))
 }else if(kind===1){
 c.save();c.translate(390,185)
 for(let i=0;i<48;i++){c.rotate(tau/48);c.fillStyle=i%2?fg:bg;c.fillRect(0,-8,510,16)}
 c.beginPath();c.moveTo(-340,0);c.quadraticCurveTo(0,-268,340,0);c.quadraticCurveTo(0,218,-340,0);c.fillStyle=white;c.fill();c.clip()
 for(let [size,col] of [[130,black],[113,fg],[81,black],[58,bg],[48,black]]){c.fillStyle=col;c.beginPath();c.arc(55*sin(t),0,size,0,tau);c.fill()}
 c.fillStyle=white;c.fillRect(55*sin(t)-48,-58,28,31);c.restore()
 c.fillStyle=black;c.fillRect(0,322,w,126);label(c,text,w/2,391,690,82,fg)
 }else if(kind===2){
 for(let i=0;i<19;i++){c.strokeStyle=fg;c.lineWidth=5;c.beginPath();c.ellipse(384,211,60+i*20,204-i*7,t*.36+i*.12,0,tau);c.stroke()}
 label(c,text,384,221,670,119,white)
 }else{
 label(c,text,w*.5,h*.45,w*.88,h*.54,fg)
 label(c,'V E S P E R    /    N I G H T    S E R V I C E',384,386,650,26,fg)
 }
 c.fillStyle='#05072a40';for(let j=0;j<h;j+=5)c.fillRect(0,j,w,2)
 }
 let tex=texture(w,h,c=>fn(c,0));if(kind)boards.push([tex,fn])
 return new T.MeshBasicMaterial({map:tex})
}
const banners=[['RAMEN',red,white],['夜市場',black,pink],['HOTEL',blue,black],['KARAOKE',pink,white],['電気',black,mint],['CLUB',black,red],['寿司',amber,black],['ARCADE',lilac,white]].map(a=>poster(...a,true))
const ads=[poster('IRIS   09',black,pink,false,1),poster('WAVE',black,blue,false,2),poster('NOVA',pink,black),poster('24 H',amber,black),poster('電 気',black,mint),poster('RUSH',red,white)]
function sign(mat,x,y,z,w,h,rot,c){
 const dx=sin(rot),dz=cos(rot)
 box(black,x,y,z,w+.35,h+.35,.46,0,rot)
 part(plane,mat,'#ffffff',x+dx*.245,y,z+dz*.245,w,h,1,0,rot)
 halo(c,x+dx*.36,y,z+dz*.36,w*1.9,h*1.6,rot)
}
const secondary=[poster('02:47',black,mint),poster('MOTEL',blue,black),poster('OPEN',black,amber),poster('音 楽',black,lilac),poster('VOLT',black,amber),poster('COBALT',black,blue),poster('KAI',red,white),poster('7F',black,pink)]
for(let side of [-1,1])for(let k=-3;k<=3;k++){
 if(!k)continue
 let z=Math.sign(k)*(abs(k)*18-1),rot=-side*PI/2
 for(let j=0;j<3;j++){
 let c=pick(colors),x=side*(8.4-j*.54)
 sign(pick(banners),x,8.6+j*3.2,z-5+j*5,1.53,7.9,0,c)
 box(black,side*9,8.6+j*3.2,z-5+j*5,3,.21,.24)
 }
 sign(secondary[(k+3+(side>0?1:0))%8],side*9.65,22,z,13,8,rot,pick(colors))
 for(let j=0;j<4;j++){
 box(iron,side*10.46,2.2,z+j*3.5-5.25,.74,4.4,3.39)
 lit(pick(colors),side*9.9,3.95,z+j*3.5-5.25,.12,.15,3.42)
 }
 for(let y=5;y<20;y+=4.7){box(iron,side*9.44,y,z,1.38,.25,14);lit(side>0?pink:blue,side*8.72,y-.1,z,.04,.065,14)}
}
for(let side of [-1,1])for(let i=1;i<5;i++){
 let x=side*(18*i-1)
 sign(i===1?ads[side===1?0:1]:secondary[i+3],x,15,-9.58,13.8,8.35,0,side===1?pink:blue)
 sign(secondary[(i+side+2)%8],x,6.2,-9.58,13.6,4.65,0,pick(colors))
 sign(pick(ads),x,13,9.58,13.6,8.4,PI,pick(colors))
}
const asphalt=texture(512,512,c=>{
 for(let i=0;i<90000;i++){let a=floor(R()*255);c.fillStyle='rgb('+a+','+a+','+a+')';c.fillRect(R()*512,R()*512,3,2)}
})
asphalt.wrapS=asphalt.wrapT=T.RepeatWrapping;asphalt.colorSpace=T.NoColorSpace
let u={ref:{value:rt.texture},grain:{value:asphalt},res:{value:new T.Vector2()},clock:{value:0},wet:{value:1}}
const floorMesh=new T.Mesh(new T.PlaneGeometry(360,360),new T.ShaderMaterial({uniforms:u,vertexShader:`
varying vec3 p;
void main(){p=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
fragmentShader:`
varying vec3 p;uniform sampler2D ref,grain;uniform vec2 res;uniform float clock,wet;
void main(){
 vec2 uv=gl_FragCoord.xy/res;uv.y=1.-uv.y;
 float a=texture2D(grain,p.xz*.19).r,b=texture2D(grain,p.xz*.051).r;
 float puddle=smoothstep(.22,.76,texture2D(grain,p.xz*.003).r);
 float wave=(a-.5)*.055+(b-.5)*.023+.002*sin(p.x*11.+p.z*46.+clock*3.);
 uv+=vec2(wave*.32,wave)*(.55+puddle);
 vec3 col=texture2D(ref,uv).rgb*.6+texture2D(ref,uv+vec2(.003,.016)).rgb*.2+texture2D(ref,uv-vec2(.003,.016)).rgb*.2;
 vec2 d=abs(p.xz);
 float lane=min(d.x,d.y),along=max(d.x,d.y);
 float mark=0.;
 if(along>9.&&lane<6.65){
 if(abs(lane-.13)<.049)mark=.8;
 if(abs(lane-3.32)<.06&&mod(along,5.)<2.6)mark=.7;
 if(abs(lane-6.54)<.05||along<9.28)mark=.97;
 }
 if(along>6.2&&along<8.65&&lane<6.&&mod(lane+.36,.8)<.43)mark=.94;
 vec3 asphalt=vec3(.007,.009,.022)*(a+.6)+mark*vec3(.27,.29,.34)*(.4+a);
 if(lane>6.7){asphalt=vec3(.025,.028,.061)*(.55+a);if(min(fract(p.x),fract(p.z))<.027)asphalt*=.3;}
 col=asphalt+col*(.15+wet*.73)*(.58+.64*puddle);
 col=mix(col,vec3(.032,.019,.088),smoothstep(38.,120.,distance(p,cameraPosition)));
 gl_FragColor=vec4(col,1.);
 #include <colorspace_fragment>
}`}))
floorMesh.rotation.x=-PI/2;scene.add(floorMesh)
const shopSigns=[poster('夜食',red,white),poster('NOODLES',black,amber),poster('珈琲',black,white),poster('VINYL',blue,black),poster('餃子',black,red)]
function stall(x,z,i){
 let side=Math.sign(x),rot=-side*PI/2
 box(black,x+side*.59,1.55,z,.43,3.1,4.7)
 lit(i%2?'#ff8d52':'#f53f76',x+side*.22,1.87,z,.04,1.65,4.24)
 for(let k=-1;k<=1;k++){
  box(wood,x,1.23+k*.46,z,.32,.065,4.5)
  for(let j=0;j<15;j++){
   let zz=z-2+j*.285
   pole([red,'#19403e',amber,'#2854ae'][j%4],x-side*.08,1.405+k*.46,zz,.135,.28)
   pole(white,x-side*.08,1.56+k*.46,zz,.07,.08)
  }
 }
 for(let k=-2;k<3;k++)box(wood,x-side*.91,1.72,z+k, .06,2.3,.055)
 box(wood,x-side*1.29,.48,z,.83,.96,4.41)
 box(black,x-side*1.29,1,z,.97,.085,4.63)
 for(let k=0;k<9;k++){
 let y=R()
 part(tube,solid,y>.5?white:red,x-side*1.27,1.13,z-1.91+k*.46,.235,.15,.235)
 }
 for(let k=-1;k<=1;k++){
 pole(black,x-side*1.97,.35,z+1.37*k,.07,.7)
 part(tube,solid,red,x-side*1.97,.74,z+1.37*k,.45,.13,.45)
 }
 box(red,x-side*1.12,2.94,z,1.83,.13,4.8,0,0,.23*side)
 sign(shopSigns[i%5],x-side*.86,3.68,z,4.34,1,rot,amber)
 for(let k of [-1,1]){
 let zz=z+1.79*k,xx=x-side*1.86
 part(ball,flat,i%2?amber:red,xx,2.27,zz,.44,.67,.44)
 halo(red,xx,2.27,zz+.16,1.55)
 for(let y of [1.93,2.6])pole(black,xx,y,zz,.22,.15)
 }
}
const wood='#863044'
for(let side of [-1,1])for(let k=-9;k<=9;k++)if(abs(k)>=2)stall(side*9.69,k*4.84+Math.sign(k)*2.65,abs(k)+(side===1?1:0))
for(let i=-5;i<=5;i++){
 let z=i*9-4
 if(abs(z)<9)continue
 for(let s of [-1,1]){
 pole(iron,s*6.96,3,z,.129,6)
 box(iron,s*6.21,6,z,1.64,.12,.16)
 lit(white,s*5.56,5.92,z,.76,.075,.25);halo(blue,s*5.56,5.9,z,2.65)
 }
 for(let k=0;k<3;k++){
 const at=q=>V(-10+20*q,11+2*i%3+k*.4-2.2*sin(q*PI),z+3*q+.13*k)
 for(let j=0;j<15;j++)line(black,at(j/15),at((j+1)/15),.032)
 }
}
for(let z of [-16,34]){
 box(iron,0,8,z,180,.69,3.1)
 for(let s of [-1,1])lit(blue,0,7.94,z+s*1.58,180,.08,.08)
 for(let x=-80;x<=80;x+=16)if(abs(x)>6)box(iron,x,4,z,1.1,8,1.5)
 for(let s of [-1,1]){pole(iron,s*7.28,4,z,.61,8);line(iron,V(7*s,5.6,z),V(5*s,8,z),.42)}
}
const signals=[]
for(let x of [-6.94,6.94])for(let z of [-7,7]){
 pole(black,x,2.55,z,.16,5.1)
 for(let axis of [0,1]){
 let sx=x-(axis?0:Math.sign(x)*2.1),sz=z-(axis?Math.sign(z)*2.1:0)
 line(iron,V(x,5,z),V(sx,5,sz),.115)
 box(black,sx,4.66,sz,axis?.39:1.83,.67,axis?1.83:.39)
 signals.push([sx,sz,axis])
 }
}
for(let side of [-1,1])for(let i=0;i<19;i++){
 const x=side*r(11,39),z=side*r(10,28)
 sign(pick(banners),x,r(21,42),z,2,10,side<0?0:PI,pick(colors))
}
flush();bucket=live
// Local coordinates for vehicles. A car's nose points along its local positive Z.
function car(x,z,yaw,c,taxi,t){
 let s=sin(yaw),k=cos(yaw)
 function body(mat,col,a,y,b,w,h,d){part(cube,mat,col,x+a*k+b*s,y,z-a*s+b*k,w,h,d,0,yaw)}
 body(solid,c,0,.58,0,1.88,.61,4.26);body(solid,black,0,.31,0,1.91,.18,4.35)
 body(solid,'#111d39',0,1.045,-.22,1.59,.58,1.98)
 for(let dir of [-1,1]){
  part(cube,solid,'#1b3957',x+(-.22+dir*1.15)*s,1.09,z+(-.22+dir*1.15)*k,1.6,.77,.075,-dir*.65,yaw)
  body(solid,black,0,.54,dir*2.14,1.8,.31,.041)
  body(flat,dir>0?mint:red,0,.28,dir*2.2,1.59,.032,.036)
  body(solid,black,dir*.948,.42,0,.028,.128,2.13)
  body(solid,c,dir*.932,.66,0,.03,.038,3.81)
  body(solid,black,dir*.94,.75,.21,.034,.054,.24)
  body(solid,black,dir*.94,.75,-.69,.034,.054,.24)
  body(solid,c,dir*.88,.87,.96,.06,.05,2.04)
  part(plane,plate,'#ffffff',x+2.18*dir*s,.476,z+2.18*dir*k,.455,.145,1,0,yaw+(dir===1?0:PI))
 }
 body(solid,c,0,1.36,-.22,1.63,.11,1.98)
 for(let a of [-.79,.79]){
 for(let b of [-1.17,0,.74])body(solid,c,a,1.07,b,.061,.62,.078)
 body(solid,black,a,1.01,1,.37,.14,.2)
 }
 for(let dir of [-1,1]){
 let color=dir>0?'#e1ffff':red
 body(flat,color,0,.67,dir*2.15,1.79,.058,.028)
 for(let a of [-.69,.69]){
 body(flat,color,a,.65,dir*2.15,.42,.16,.036)
 let xx=x+a*k+2.24*dir*s,zz=z-a*s+2.24*dir*k
 halo(color,xx,.66,zz,1.6,1.2,Math.atan2(cam.position.x-xx,cam.position.z-zz))
 }
 for(let a of [-.93,.93]){
 let xx=x+a*k+1.32*dir*s,zz=z-a*s+1.32*dir*k
 part(tube,solid,'#060611',xx,.35,zz,.73,.2,.73,0,yaw,PI/2)
 part(tube,solid,'#77839b',xx,.35,zz,.39,.216,.39,0,yaw,PI/2)
 }
 }
 if(taxi){
 body(flat,amber,0,1.52,-.17,.81,.22,.36)
 for(let dir of [-1,1])part(plane,taxiSign,'#ffffff',x+(-.17+dir*.187)*s,1.52,z+(-.17+dir*.187)*k,.79,.214,1,0,yaw+(dir===1?0:PI))
 }
}
const people=Array.from({length:112},(_,i)=>({side:i%2?1:-1,speed:r(.69,1.55),dir:R()>.5?1:-1,x:r(7.12,8),z:r(0,46),coat:pick(['#272035','#242e58',red,amber,'#4a3657','#174456','#413966','#907e78']),skin:pick(['#b5775d','#eaaf86','#7c473b']),hat:i%3===0?pick([red,blue,black,pink,amber]):null}))
function person(p,x,z,yaw,stride,umbrella=true){
 let k=cos(yaw),s=sin(yaw),h=abs(stride)*.036
 function limb(a,y,b){return V(x+a*k+b*s,y,z-a*s+b*k)}
 for(let d of [-1,1]){
 let u=d*stride,hip=limb(.115*d,.87+h,0),knee=limb(.117*d,.47+max(0,-u)*.1,.19*u+.085),foot=limb(.12*d,.088+.14*max(0,-u)*(1-abs(u)),.34*u)
 line('#191831',hip,knee,.18);line('#191831',knee,foot,.15)
 box('#0c1022',foot.x,foot.y,foot.z,.17,.14,.3,0,yaw)
 let shoulder=limb(.205*d,1.32+h,0),elbow=limb(.25*d,1.04+h,-u*.11),hand=limb(.237*d,.86+h,-.25*u+.07)
 if(d>0&&p.hat&&umbrella)hand=limb(.24,1.27,.17)
 line(p.coat,shoulder,elbow,.142);line(p.coat,elbow,hand,.126);orb(p.skin,...hand,.12,.16,.11)
 }
 box(p.coat,x,1.11+h,z,.42,.574,.3,0,yaw);orb(p.skin,x,1.57+h,z,.286,.38,.3)
 orb(black,x-.04*s,1.68+h,z-.04*k,.32,.24,.33)
 orb(p.coat,x,1.405+h,z,.49,.174,.34)
 box(black,x,yaw===PI?1.28+h:1.18+h,z,.444,.05,.318,0,yaw)
 if(p.dir===1){
 box('#14112a',x-.203*s,1.165+h,z-.203*k,.31,.438,.187,0,yaw)
 lit(p.coat===red?amber:blue,x-.304*s,1.218+h,z-.304*k,.2,.025,.011,0,yaw)
 }
 if(p.speed>1.1){
 box('#201738',x+.132*s,1.6+h,z+.132*k,.26,.065,.062,0,yaw)
 lit(p.dir===1?pink:mint,x+.168*s,1.6+h,z+.168*k,.21,.018,.014,0,yaw)
 }
 if(umbrella&&p.hat&&u.wet.value>.5){
 let pos=limb(.24,1.65,.17)
 pole(iron,...pos,.025,.88);part(canopy,solid,p.hat,pos.x,2.025+h,pos.z,1.43,.42,1.43)
 }
}
const rainGeo=new T.BufferGeometry(),drops=new Float32Array(3600*6)
rainGeo.setAttribute('position',new T.BufferAttribute(drops,3))
const rain=new T.LineSegments(rainGeo,new T.LineBasicMaterial({color:0x99cfff,transparent:true,opacity:.24,depthWrite:false}));rain.frustumCulled=false;scene.add(rain)
const cabColors=[amber,'#008b99','#842337','#808687','#192a54','#702970',white,'#264154']
function train(t,z,dir){
 let base=dir*(mod(t*11,151)-75)
 for(let i=-2;i<=2;i++){
 let x=base+i*10.37
 box('#8c9cb9',x,9.76,z,10.19,2.64,2.54)
 box(black,x,10.98,z,10.27,.32,2.62)
 for(let s of [-1,1]){
 let zz=z+1.29*s
 box(black,x,9.92,zz,10.2,1.35,.072)
 lit(pink,x,9.14,zz,10.2,.17,.08)
 for(let j=-4;j<=4;j++){
 lit(j%3?mint:white,x+j*1.09,9.92,zz+.05*s,.91,.92,.04)
 if(cos(i*21+j*37)>.07){
 let px=x+j*1.09+.17*sin(j*8+i),h=9.85+.13*sin(j*7+i)
 orb(iron,px,h,zz+.1*s,.29,.366,.13);orb(iron,px,h-.32,zz+.12*s,.56,.47,.11)
 }
 if(j===-3||j===2)box(black,x+j*1.09,9.98,zz+.15*s,.06,1.32,.07)
 }
 }
 }
}
const steam=shine.clone();steam.opacity=.19
function traffic(t){
 let phase=t%32
 for(let j=0;j<44;j++){
 let u=mod(t*.43+j*.31,1),z=-12.65-floor(j/11)*4.84+.15*sin(j)+u*.14
 part(plane,steam,'#c6dbff',8.18-.3*u+.11*sin(3*u+j),1.23+u*1.23,z,.22+.39*u,.65+u*.65,1,0,-1.1)
 }
 for(let [x,z,axis] of signals){
 const local=mod(phase-axis*12,32),c=local<8?mint:local<10?amber:red
 for(let i=-1;i<=1;i++){
 const on=i===(local<8?1:local<10?0:-1)
 lit(on?c:'#2b1a33',x+(axis?0:i*.52),4.65,z+(axis?i*.52:0),axis?.46:.34,.34,axis?.34:.46)
 }
 halo(c,x,4.65,z+.29,1.88)
 }
 for(let axis=0;axis<2;axis++)for(let s of [-1,1])for(let j=0;j<9;j++){
 let k=floor(j/2),a=s*(j%2?4.89:1.63),q=mod(t-axis*12,32)
 const start=-11.8-k*6.2-(j%2)*1.7
 let dt=q-k*.36
 let travel=dt<0?0:dt<3?2*dt*dt:18+(dt-3)*12
 let b=start+travel
 if(q>12){let f=min(1,(q-12)/10);b=start-85*(1-f)**2}
 if(abs(b)>79)continue
 b*=s
 car(axis?b:-a,axis?a:b,axis?s*PI/2:s===1?0:PI,j===0?'#ffab17':cabColors[(j+axis+(s>0?0:3))%8],j===0,t)
 }
 train(t,-16,1);train(t+4,34,-1)
 for(let side of [-1,1])for(let i=-6;i<=6;i++){
  if(abs(i)<2)continue
  let z=i*4.84+Math.sign(i)*2.65+.63*sin(t+i)
  let x=side*9.09,cy=1.68+.06*cos(t*2+i)
  box(i%2?white:'#563a56',x,1.22,z,.39,.68,.5)
  orb('#cc8969',x,cy,z,.34,.43,.33)
  box(black,x,cy+.16,z,.45,.13,.36)
  for(let k of [-1,1]){
   line(white,V(x,1.43,z+k*.205),V(x-side*.34,1.15,z+k*.21),.145)
   line('#bd744e',V(x-side*.34,1.15,z+k*.21),V(x-side*.65,1.29+.12*sin(t*4+i+k),z+k*.14),.115)
  }
 }
 for(let i=0;i<4;i++){
  let side=i%2?1:-1,x=side*6.33,z=side*(11+mod(t*4.2+i*18,47))
  for(let k of [-1,1]){
   part(tube,solid,black,x,.34,z+k*.57,.67,.09,.67,0,0,PI/2)
   part(tube,solid,iron,x,.34,z+k*.57,.48,.1,.48,0,0,PI/2)
   line(amber,V(x,.34,z+k*.57),V(x,.82,z),.055)
   line(black,V(x,.93,z),V(x+k*.13,.49+.14*sin(t*7+k*PI/2),z+.09),.12)
  }
  box(blue,x,1.14,z,.44,.53,.33,-side*.3)
  orb('#ffb779',x,1.54,z+side*.145,.31,.38,.3)
  orb(black,x,1.64,z+side*.145,.38,.26,.38)
  box(amber,x,1.16,z-side*.31,.51,.5,.42)
  lit(red,x,1,z-side*.54,.33,.09,.05)
  line(black,V(x,.36,z+side*.57),V(x,1.15,z+side*.48),.06)
  for(let k of [-1,1])line(blue,V(x+k*.2,1.33,z+.05*side),V(x+k*.19,1.12,z+side*.48),.1)
 }
 for(let i=0;i<people.length;i++){
 let p=people[i],x=(p.x-.17)*p.side,z=mod(p.z+t*p.speed*p.dir,46)+9.45
 if(i%4<2)z=-z
 let yaw=p.dir*Math.sign(z)>0?0:PI,stride=sin(t*p.speed*5.8+i)
 if(i<24){
 let f=min(1,max(0,(phase-23.35-floor(i/6)*.39)/7.25))
 let side=(i%2?1:-1)*(floor(t/32)%2?1:-1)
 x=side*(7.52-15.04*f);z=(i%4<2?1:-1)*(6.52+(i%6)*.32)
 yaw=-side*PI/2
 x+=side*(floor(i/6)*.39-.31)*(1-2*f);z+=side*.11
 if(f===0||f===1)stride=0
 }else if(i<40){
 z=(i%4<2?1:-1)*(12.65+floor((i-24)/4)*4.84);x=p.side*7.35;yaw=p.side*PI/2;stride=0
 }
 if(hypot(x-cam.position.x,z-cam.position.z)<39&&hypot(x-cam.position.x,z-cam.position.z)>1.1)person(p,x,z,yaw,stride,i>=40||i<24)
 }
 for(let i=0;i<6;i++){
 let x=mod(4*t+21*i,86)-43,y=15+3*i+sin(t+i),z=5*i-21
 box(iron,x,y,z,1.63,.5,.95)
 for(let s of [-1,1]){
 lit(red,x+s*.77,y,z+.5,.14,.13,.12)
 halo(red,x+s*.77,y,z+.55,1.4)
 part(tube,solid,black,x+s*.97,y+.23,z,.86,.043,.86)
 }
 }
}
const stops=['East junction','Night market','Taxi ride','Skytrain','Rooftops']
let mode=0,free=false,auto=false,shift=0,since=0,yaw=0,tilt=0,finger=null,clock=0,last=performance.now(),lastBoard=-1
let home=true,walking=V(-5,1.68,12),keys={},stick=[0,0],eye=V(-4,2.05,16),focus=V(3,6,-8)
const views=[...document.querySelectorAll('nav button')]
function ui(){
 document.body.classList.toggle('inside',!home);document.body.classList.toggle('walking',free)
 $('h1').textContent=home?'Vesper':free?'On foot':stops[mode]
 $('#district').textContent=free?'Street level':auto?'City tour':home?stops[0]:'Vesper'
 $('#walk').textContent=free?'Leave walk':'Walk the streets';$('#tour').textContent=auto?'Stop tour':'Take a tour'
 $('#help').hidden=!free;$('#pad').hidden=!free||!matchMedia('(pointer:coarse),(max-width:800px)').matches
 views.forEach((b,i)=>b.classList.toggle('active',!free&&mode===i))
}
function view(i){
 if(i!==mode||free)canvas.animate([{opacity:.28},{opacity:1}],{duration:640,easing:'ease-out'})
 mode=i;home=false;free=false;since=clock;tilt=yaw=0;ui()}
views.forEach((b,i)=>b.onclick=()=>{auto=false;view(i)})
$('#home').onclick=e=>{e.preventDefault();auto=false;view(0);home=true;ui()}
$('#walk').onclick=()=>{
 if(free)return view(0)
 free=true;home=auto=false;walking.set(-6.8,1.66,12);yaw=.36;tilt=.035;ui()
}
$('#tour').onclick=()=>{auto=!auto;if(auto)view(0);else ui()}
$('#rain').onclick=e=>{rain.visible=!rain.visible;e.currentTarget.setAttribute('aria-pressed',rain.visible)}
if(!document.fullscreenEnabled)$('#full').hidden=true
$('#full').onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.()
addEventListener('keydown',e=>{
 if(e.key==='Escape'){auto=false;view(0)}
 if(['w','a','s','d','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.key)&&!free)$('#walk').click()
 keys[e.key.toLowerCase()]=true
})
onkeyup=e=>keys[e.key.toLowerCase()]=false
onblur=()=>{keys={};stick=[0,0]}
canvas.onpointerdown=e=>{finger=[e.clientX,e.clientY,yaw,tilt];canvas.setPointerCapture(e.pointerId)}
canvas.onpointermove=e=>{if(!finger)return;yaw=finger[2]+(finger[0]-e.clientX)*.005;tilt=max(-1,min(1.27,finger[3]+(e.clientY-finger[1])*.004))}
canvas.onlostpointercapture=()=>finger=null
let pad=$('#pad')
pad.onpointerdown=e=>{pad.setPointerCapture(e.pointerId);pad.onpointermove(e)}
pad.onpointermove=e=>{
 if(!pad.hasPointerCapture(e.pointerId))return
 let rect=pad.getBoundingClientRect(),x=e.clientX-rect.x-52,y=e.clientY-rect.y-52,k=max(32,hypot(x,y))
 stick=[x/k,-y/k];$('#pad b').style.transform='translate('+32*stick[0]+'px,'+(-32*stick[1])+'px)'
}
pad.onlostpointercapture=()=>{stick=[0,0];$('#pad b').style.transform=''}
let ctx,master
$('#sound').onclick=async()=>{
 if(!ctx){
 ctx=new AudioContext();master=ctx.createGain();master.gain.value=.13;master.connect(ctx.destination)
 const buffer=ctx.createBuffer(1,ctx.sampleRate*3,ctx.sampleRate),a=buffer.getChannelData(0)
 for(let i=1;i<a.length;i++)a[i]=.89*a[i-1]+.21*(R()-.5)
 let noise=ctx.createBufferSource();noise.buffer=buffer;noise.loop=true;noise.connect(master);noise.start()
 let step=0
 setInterval(()=>{
 if(ctx.state!=='running'||document.hidden)return
 step++
 for(let f of [55,110,164.81,220,261.63]){
 let o=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime;o.type='sine';o.frequency.value=f*[1,.84,.75,.94][floor(step/4)%4];g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(f===55?.37:.077,t+.21);g.gain.exponentialRampToValueAtTime(.0001,t+2)
 o.connect(g).connect(master);o.start();o.stop(t+2)
 }
 },830)
 }else if(ctx.state==='running')await ctx.suspend();else await ctx.resume()
 $('#sound').setAttribute('aria-pressed',ctx.state==='running')
}
function resize(){
 let w=innerWidth,h=innerHeight
 cam.aspect=w/h;cam.fov=w<700?76:62;cam.updateProjectionMatrix()
 gl.setPixelRatio(min(1.5,devicePixelRatio,Math.sqrt(2400000/w/h)));gl.setSize(w,h,false);gl.getDrawingBufferSize(u.res.value)
 rt.setSize(floor(w*.58),floor(h*.58));ui()
}
onresize=resize;resize()
function camera(t,dt){
 if(auto&&t-since>11)view((mode+1)%5)
 let p,l,b=t-since
 if(mode===0){p=V(-3.76+sin(t*.19)*1.12,2.16+.5*sin(.17*t),15.5+2.3*cos(.23*t));l=V(innerWidth<700?6.18:4.8,5.4,-7)}
 if(mode===1){let z=-12.2-12*(1-cos(.19*b));p=V(5.51,1.97,z);l=V(8.84,2.15,z-3.35)}
 if(mode===2){
 let q=t%32,d=q<3?2*q*q:q<12?18+(q-3)*12:-85*(1-min(1,(q-12)/10))**2
 // Follow the closest moving cab through the junction, then watch the queue arrive.
 let z=max(-43,min(36,11.8-d))
 if(q>9&&q<16.65)z=-43+79*(.5-.5*cos(PI*(q-9)/7.65))
 p=V(2.12,2.48+sin(.7*t)*.18+3.5*max(0,sin(PI*min(1,max(0,(q-9)/7.65)))),z+5.42);l=V(1.45,1.22,z-4.2)
 }
 if(mode===3){p=V(5*sin(.25*t),12.2,-6);l=V(17*sin(t*.26),9.3,-16)}
 if(mode===4){p=V(6*sin(b*.16),52+8*sin(.17*b),6*cos(b*.16));l=V(-8,14,-36)}
 if(free){
 let f=stick[1]+Number(!!(keys.w||keys.arrowup))-Number(!!(keys.s||keys.arrowdown)),rgt=stick[0]+Number(!!(keys.d||keys.arrowright))-Number(!!(keys.a||keys.arrowleft))
 let speed=dt*(keys.shift?7:3.5)/max(1,hypot(f,rgt))
 let x=walking.x+(f*sin(yaw)+rgt*cos(yaw))*speed,z=walking.z+(rgt*sin(yaw)-f*cos(yaw))*speed
 if(abs(x)<40&&abs(z)<47&&(abs(x)<7.48||abs(z)<8.87))walking.set(x,1.64+.042*sin(t*9)*(abs(f)+abs(rgt)),z)
 p=walking;l=p.clone().add(V(0,0,-1))
 }
 let k=1-exp(-dt*(free?14:3.2))
 eye.lerp(p,k);focus.lerp(l,k)
 cam.position.copy(eye);cam.lookAt(focus);cam.rotation.reorder('YXZ');cam.rotation.y-=yaw;cam.rotation.x+=tilt
}
document.addEventListener('visibilitychange',()=>{if(master)master.gain.value=document.hidden?0:.13})
function render(now){
 requestAnimationFrame(render)
 let dt=min(.09,(now-last)*.001);last=now;if(document.hidden)return
 let t=clock+=dt;camera(t,dt)
 $('time').textContent='00:'+String((14+floor(t/12))%60).padStart(2,'0')
 if(t-lastBoard>.09){lastBoard=t;for(let [tex,fn] of boards){fn(tex.image.getContext('2d'),t);tex.needsUpdate=true}}
 u.clock.value=t;u.wet.value+=((rain.visible?1:0)-u.wet.value)*dt
 traffic(t);flush()
 if(rain.visible){
 for(let j=0;j<drops.length;j+=6){
 let x=eye.x+mod(j*137.195,32)-16,y=eye.y+mod(j*52.791-t*15,23)-10,z=eye.z+mod(j*71.3821,32)-16
 drops[j]=x;drops[j+1]=y;drops[j+2]=z;drops[j+3]=x-.028;drops[j+4]=y+.32;drops[j+5]=z
 }
 rainGeo.attributes.position.needsUpdate=true
 }
 mirror.copy(cam);mirror.position.y*=-1;mirror.rotation.x*=-1;mirror.rotation.z*=-1
 floorMesh.visible=false;let wet=rain.visible;rain.visible=false
 gl.setRenderTarget(rt);gl.render(scene,mirror)
 floorMesh.visible=true;rain.visible=wet;gl.setRenderTarget(null);gl.render(scene,cam)
 $('#wait').hidden=true
}
requestAnimationFrame(render)
