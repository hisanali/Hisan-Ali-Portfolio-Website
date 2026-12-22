'use strict';
// Choose the luminance split with maximum between-class variance.
function threshold(hist){
 let sum=0,count=0;
 hist.forEach((n,i)=>{sum+=i*n;count+=n});
 let left=0,weight=0,best=0,cut=128;
 hist.forEach((n,i)=>{
  left+=n;weight+=n*i;
  const right=count-left;
  if(!left||!right)return;
  const score=left*right*(weight/left-(sum-weight)/right)**2;
  if(score>best){best=score;cut=i+1}
 });
 return cut;
}
function palette(bins,limit){
 const samples=[...bins.values()].sort((a,b)=>b[3]-a[3]);
 const total=samples.reduce((n,c)=>n+c[3],0);
 // Preserve flat artwork when a few solid colors dominate antialiased boundaries.
 const solids=samples.filter(c=>c[3]>=total*.005);
 if(solids.length&&solids.length<=limit&&solids.reduce((n,c)=>n+c[3],0)>=total*.9){
  for(const c of samples){
   let best=Infinity;
   solids.forEach((s,i)=>{
    const d=(s[0]-c[0])**2+(s[1]-c[1])**2+(s[2]-c[2])**2;
    if(d<best){best=d;c[4]=i}
   });
  }
  return solids.map(s=>s.slice(0,3).map(Math.round));
 }
 const boxes=[samples];
 const result=[];
 while(boxes.length){
  const box=boxes.pop();
  const low=[255,255,255],high=[0,0,0],sum=[0,0,0];
  let count=0;
  for(const c of box){
   count+=c[3];
   for(let j=0;j<3;j++){
    low[j]=Math.min(low[j],c[j]);high[j]=Math.max(high[j],c[j]);sum[j]+=c[j]*c[3];
   }
  }
  if(!count)continue;
  const ranges=high.map((v,j)=>v-low[j]),axis=ranges.indexOf(Math.max(...ranges));
  if(box.length===1||boxes.length+result.length+1>=limit||ranges[axis]<10){
   for(const c of box)c[4]=result.length;
   result.push(sum.map(v=>Math.round(v/count)));
  }else{
   box.sort((a,b)=>a[axis]-b[axis]);
   let mid=0,n=0;
   while(n<count/2&&mid<box.length-1)n+=box[mid++][3];
   boxes.push(box.slice(0,mid),box.slice(mid));
   boxes.sort((a,b)=>a.length-b.length);
  }
 }
 return result;
}
function trace({data,w,h,mode,levels,auto,cut,white,whiteCutoff=245,noise,smooth}){
 const labels=new Int32Array(w*h).fill(-1),hist=new Uint32Array(256),bins=new Map();
 for(let i=0;i<labels.length;i++){
  const j=i*4,r=data[j],g=data[j+1],b=data[j+2];
  if(data[j+3]<128||white&&Math.min(r,g,b)>=whiteCutoff)continue;
  if(mode==='Color'){
   const key=(r>>3)*1024+(g>>3)*32+(b>>3);
   const c=bins.get(key)||[0,0,0,0];
   c[0]+=r;c[1]+=g;c[2]+=b;c[3]++;bins.set(key,c);labels[i]=key;
  }else{
   const l=Math.round(.2126*r+.7152*g+.0722*b);hist[l]++;labels[i]=l;
  }
 }
 for(const c of bins.values())for(let j=0;j<3;j++)c[j]/=c[3];
 const colors=mode==='Color'?palette(bins,levels):Array.from({length:levels},(_,i)=>Array(3).fill(Math.round(255*i/(levels-1))));
 if(auto)cut=threshold(hist);
 for(let i=0;i<labels.length;i++){
  const l=labels[i];if(l<0)continue;
  labels[i]=mode==='Color'?bins.get(l)[4]:mode==='Grayscale'?Math.round(l*(levels-1)/255):l<cut?0:-1;
 }
 // Merge small connected regions into their most frequent neighboring color.
 const seen=new Uint8Array(w*h),queue=new Int32Array(w*h);
 for(let i=0;i<labels.length&&noise>1;i++){
  if(seen[i]||labels[i]<0)continue;
  const votes=new Map();let end=1;queue[0]=i;seen[i]=1;
  for(let j=0;j<end;j++){
   const p=queue[j],x=p%w;
   for(const q of [x?p-1:-1,x<w-1?p+1:-1,p-w,p+w]){
    if(q<0||q>=labels.length)continue;
    if(labels[q]!==labels[i]){
     if(end<noise)votes.set(labels[q],(votes.get(labels[q])||0)+1);
    }else if(!seen[q]){seen[q]=1;queue[end++]=q}
   }
  }
  if(end<noise){
   const dominant=[...votes].sort((a,b)=>b[1]-a[1])[0]?.[0]??-1;
   for(let j=0;j<end;j++)labels[queue[j]]=dominant;
  }
 }
 // Directed pixel boundaries keep holes and disconnected contours separate.
 const edges=colors.map(()=>new Map()),stride=w+1;
 let total=0;
 function edge(map,a,b){
  if(++total>450000)throw Error('Too much detail. Lower resolution or increase noise removal.');
  if(!map.has(a))map.set(a,[]);
  map.get(a).push(b);
 }
 for(let i=0;i<labels.length;i++){
  const c=labels[i];if(c<0)continue;
  const m=edges[c],x=i%w,a=i+Math.floor(i/w);
  if(labels[i-w]!==c)edge(m,a,a+1);
  if(x===w-1||labels[i+1]!==c)edge(m,a+1,a+1+stride);
  if(labels[i+w]!==c)edge(m,a+stride+1,a+stride);
  if(!x||labels[i-1]!==c)edge(m,a+stride,a);
 }
 const paths=[];
 edges.forEach((map,k)=>{
  const commands=[];
  for(const start of map.keys()){
   while(map.get(start).length){
    let p=start;const points=[];
    do{
     const list=map.get(p);
     const next=list.pop();
     points.push([p%stride,Math.floor(p/stride),next-p]);p=next;
    }while(p!==start);
    const corners=points.filter((v,i)=>v[2]!==points[(i+points.length-1)%points.length][2]);
    const radius=smooth/200;
    if(!radius){commands.push('M'+corners.map(([x,y])=>x+','+y).join('L')+'Z');continue}
    const around=(a,b)=>{
     const t=radius/Math.max(1,Math.hypot(a[0]-b[0],a[1]-b[1]));
     return [0,1].map(j=>+(a[j]+(b[j]-a[j])*t).toFixed(2)).join(',');
    };
    corners.forEach((a,i)=>{
     commands.push((i?'L':'M')+around(a,corners[(i+corners.length-1)%corners.length])+'Q'+a[0]+','+a[1]+' '+around(a,corners[(i+1)%corners.length]));
    });commands.push('Z');
   }
  }
  if(commands.length)paths.push({fill:'#'+colors[k].map(v=>v.toString(16).padStart(2,'0')).join(''),d:commands.join('')});
 });
 return {paths,cut};
}
onmessage=e=>{try{postMessage(trace(e.data))}catch(error){postMessage({error:error.message})}};
