// islands(v, toLocal, box): every connected piece of what can be seen in the box; pieces that touch nothing standing on the ground are listed
const leaves=u=>u.s!==undefined?[[u.s,u.n]]:u.mergedUserData?u.mergedUserData.flatMap(leaves):[[-1,0]];
const sources=g=>{if(g.__src!==undefined)return g.__src;const l=leaves(g.userData||{});let n=0;const at=[],id=[];for(const[s,c]of l){at.push(n);id.push(s);n+=c}return g.__src=n===g.attributes.position.count?{at,id}:null};
const sourceOf=(q,i)=>{if(!q)return -1;let a=0,b=q.at.length-1;while(a<b){const m=(a+b+1)>>1;if(q.at[m]<=i)a=m;else b=m-1}return q.id[a]};
window.islands=(v,local,B,opt={})=>{const T=v.terrain,H=opt.h||.03,scene=v.stage.scene,skip=new Set();
// people and everything they carry
const cast=[v.chars,v.characters,v.people].filter(Boolean);for(const c of cast)for(const k of Object.keys(c)){const o=c[k];if(o&&o.isObject3D&&!o.isScene&&o!==scene)o.traverse(q=>skip.add(q));if(o instanceof Map)for(const q of o.values())if(q&&q.isObject3D)skip.add(q)}
const NX=Math.ceil((B.x1-B.x0)/H)+4,NY=Math.ceil((B.y1-B.y0)/H)+4;const par=[],info=[];const find=a=>{while(par[a]!==a){par[a]=par[par[a]];a=par[a]}return a},join=(a,b)=>{a=find(a);b=find(b);if(a!==b)par[b]=a};
const vox=new Map();const V=scene.position.constructor,A=new V(),M=scene.matrix.clone();let tris=0,meshes=0;
const seen=o=>{for(let q=o;q;q=q.parent)if(!q.visible)return false;return true};scene.updateMatrixWorld(true);
scene.traverse(o=>{if(!o.isMesh||skip.has(o)||o.isSkinnedMesh||!seen(o))return;const mat=Array.isArray(o.material)?o.material[0]:o.material,nm=(o.name||'')+'/'+(o.parent?.name||'')+'/'+(mat.name||'');if(/person|people|cast|grass|sky|water|cloud|shadow|snow|rain|bird|glow|halo|light pool/i.test(nm)||mat.blending===2||(mat.transparent&&mat.depthWrite===false)||mat.isShaderMaterial||mat.colorWrite===false)return;
const g=o.geometry,pos=g.attributes.position;if(!pos||pos.count<3)return;if(!g.boundingSphere)g.computeBoundingSphere();const idx=g.index,n=o.isInstancedMesh?o.count:1,col=g.attributes.color,rng=g.drawRange,first=rng.start||0,total=Math.min(idx?idx.count:pos.count,first+(rng.count===Infinity?1e12:rng.count));
for(let k=0;k<n;k++){let m=o.matrixWorld;if(o.isInstancedMesh){o.getMatrixAt(k,M);if(Math.abs(M.determinant())<1e-9)continue;m=M.clone().premultiply(o.matrixWorld)}
// quick reject by the bounding sphere
const c=g.boundingSphere.center.clone().applyMatrix4(m),sc=m.getMaxScaleOnAxis(),r=g.boundingSphere.radius*sc,lc=local(c);if(lc.x+r<B.x0||lc.x-r>B.x1||lc.z+r<B.z0||lc.z-r>B.z1||lc.y+r<B.y0||lc.y-r>B.y1)continue;
if(o.isInstancedMesh&&(opt.moving?.has(o)))continue;meshes++;
const P=new Float32Array(pos.count*3),W=new Float32Array(pos.count*3);for(let i=0;i<pos.count;i++){A.fromBufferAttribute(pos,i).applyMatrix4(m);W[i*3]=A.x;W[i*3+1]=A.y;W[i*3+2]=A.z;const q=local(A);P[i*3]=q.x;P[i*3+1]=q.y;P[i*3+2]=q.z}
const Q=sources(g);const weld=new Map(),id=new Int32Array(pos.count).fill(-1);const vid=i=>{if(id[i]>=0)return id[i];const key=Math.round(P[i*3]*2000)+'_'+Math.round(P[i*3+1]*2000)+'_'+Math.round(P[i*3+2]*2000);let q=weld.get(key);if(q===undefined){q=par.length;par.push(q);info.push(null);weld.set(key,q)}return id[i]=q};
for(let t=first;t+2<total;t+=3){const a=idx?idx.getX(t):t,b=idx?idx.getX(t+1):t+1,d=idx?idx.getX(t+2):t+2;const ax=P[a*3],ay=P[a*3+1],az=P[a*3+2],bx=P[b*3],by=P[b*3+1],bz=P[b*3+2],dx=P[d*3],dy=P[d*3+1],dz=P[d*3+2];
if(Math.max(ax,bx,dx)<B.x0||Math.min(ax,bx,dx)>B.x1||Math.max(az,bz,dz)<B.z0||Math.min(az,bz,dz)>B.z1||Math.max(ay,by,dy)<B.y0||Math.min(ay,by,dy)>B.y1)continue;tris++;
const i=vid(a),j=vid(b),l=vid(d);join(i,j);join(i,l);const e=Math.max(Math.hypot(ax-bx,ay-by,az-bz),Math.hypot(ax-dx,ay-dy,az-dz),Math.hypot(bx-dx,by-dy,bz-dz)),S=Math.min(1400,Math.max(1,Math.ceil(e/(H*.8))));
let I=info[i]||(info[i]={x0:1e9,x1:-1e9,y0:1e9,y1:-1e9,z0:1e9,z1:-1e9,n:0,g:1e9,c:'',src:sourceOf(Q,a),who:nm+' '+mat.type.replace('Mesh','').replace('Material',''),o});I.n++;if(!I.c&&col)I.c=[0,1,2].map(q=>Math.round(255*Math.pow(Math.max(0,col.array[a*col.itemSize+q]/(col.normalized?(col.array instanceof Uint8Array?255:65535):1)),.4545)).toString(16).padStart(2,'0')).join('');
for(const q of[a,b,d]){const x=P[q*3],y=P[q*3+1],z=P[q*3+2];if(x<I.x0)I.x0=x;if(x>I.x1)I.x1=x;if(y<I.y0)I.y0=y;if(y>I.y1)I.y1=y;if(z<I.z0)I.z0=z;if(z>I.z1)I.z1=z;if(y<(opt.low||2.5)){const gr=W[q*3+1]-T.ground(W[q*3],W[q*3+2]);if(gr<I.g)I.g=gr}}
for(let u=0;u<=S;u++)for(let w=0;w<=S-u;w++){const f=u/S,h=w/S,x=ax+(bx-ax)*f+(dx-ax)*h,y=ay+(by-ay)*f+(dy-ay)*h,z=az+(bz-az)*f+(dz-az)*h;if(x<B.x0||x>B.x1||y<B.y0||y>B.y1||z<B.z0||z>B.z1)continue;const key=Math.floor((x-B.x0)/H)+NX*(Math.floor((y-B.y0)/H)+NY*Math.floor((z-B.z0)/H)),old=vox.get(key);if(old===undefined)vox.set(key,i);else if(old!==i)join(old,i)}}}});
// touching neighbours
for(const[key,i]of vox)for(const s of[1,NX,NX*NY]){const j=vox.get(key+s);if(j!==undefined)join(i,j)}
const group=new Map();info.forEach((I,i)=>{if(!I)return;const r=find(i);let G=group.get(r);if(!G)group.set(r,G={x0:1e9,x1:-1e9,y0:1e9,y1:-1e9,z0:1e9,z1:-1e9,n:0,g:1e9,c:I.c,src:I.src,who:I.who,big:0});G.n+=I.n;if(I.n>G.big){G.big=I.n;G.c=I.c;G.src=I.src;G.who=I.who}for(const k of['x0','y0','z0'])G[k]=Math.min(G[k],I[k]);for(const k of['x1','y1','z1'])G[k]=Math.max(G[k],I[k]);G.g=Math.min(G.g,I.g)});
// how far, and which way, to the nearest other thing
const near=(root)=>{const seenV=new Map();let ring=[];for(const[key,i]of vox)if(find(i)===root){seenV.set(key,key);ring.push(key)}
const NXY=NX*NY;for(let step=1;step<=(opt.reach||40)&&ring.length;step++){const next=[];let best=null;for(const key of ring)for(const s of[-NX,NX,1,-1,NXY,-NXY]){const q=key+s;if(seenV.has(q))continue;const j=vox.get(q);const from=seenV.get(key);if(j!==undefined){if(find(j)!==root&&!best)best=[from,q];continue}seenV.set(q,from);next.push(q)}
if(best){const at=k=>[k%NX,Math.floor(k/NX)%NY,Math.floor(k/NXY)],a=at(best[0]),b=at(best[1]);return ['x','y','z'].map((n,i)=>b[i]-a[i]?n+(b[i]>a[i]?'+':'')+Math.round((b[i]-a[i])*H*100):'').filter(Boolean).join(' ')||'0'}ring=next;if(seenV.size>400000)break}return 'far'};
for(const[r,G]of group)G.r=r;
const f=q=>+q.toFixed(2),list=[...group.values()].filter(G=>G.g>.05&&G.x0>B.x0+.05&&G.x1<B.x1-.05&&G.z0>B.z0+.05&&G.z1<B.z1-.05&&Math.max(G.x1-G.x0,G.y1-G.y0,G.z1-G.z0)>(opt.least||.12)).map(G=>({w:f(G.x1-G.x0),h:f(G.y1-G.y0),d:f(G.z1-G.z0),x:f((G.x0+G.x1)/2),y:f(G.y0),z:f((G.z0+G.z1)/2),n:G.n,c:G.c,gap:f(G.g),src:G.src,who:G.who,r:G.r})).sort((a,b)=>b.w*b.h+b.w*b.d+b.d*b.h-a.w*a.h-a.w*a.d-a.d*a.h);for(const q of list.slice(0,opt.most||60))q.near=near(q.r);
return {info:`${meshes} meshes ${tris} triangles ${vox.size} voxels ${group.size} groups, ${list.length} in the air`,list}};
