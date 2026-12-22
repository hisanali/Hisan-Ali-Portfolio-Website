import * as THREE from '/evermile/vendor/three.module.js';

// Rectified facade coordinates run left to right as seen from the road.
// Each atlas is batched into one mesh, including the inset glazing.
function surface(s, edge, name, width, height, top, bottom) {
  const {L,at}=edge, vertices=[],uv=[],indices=[];
  (s.facades??=[]).push({name,vertices,uv,indices});
  return (a,b,t,r,d,src=[a,b,t,r])=>{
    const k=vertices.length/3;
    for(const [i,j] of [[0,0],[1,0],[1,1],[0,1]]){
      const [x,z]=at(L*(1-(i?b:a)/width),d);
      vertices.push(x,top-(top-bottom)*(j?r:t)/height,z);
      uv.push(src[i]/width,1-src[j+2]/height);
    }
    indices.push(k,k+2,k+1,k,k+3,k+2);
  };
}

export function attachFacades(site,light){
  for(const {name,vertices,uv,indices} of site.def.facades||[]){
    const geo=new THREE.BufferGeometry();
    geo.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));
    geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    const map=new THREE.TextureLoader().load('data/mabelah/'+name+'.webp',()=>{mesh.visible=true});
    map.colorSpace=THREE.SRGBColorSpace;
    map.anisotropy=4;
    const mat=new THREE.MeshBasicMaterial({map});
    const mesh=new THREE.Mesh(geo,mat);
    mesh.visible=false;
    mesh.userData.height=0;
    const normal=new THREE.Vector3().fromBufferAttribute(geo.attributes.normal,0);
    mesh.onBeforeRender=()=>{
      const sun=Math.max(0,normal.dot(light.uSun.value));
      const night=light.uLights.value;
      const sign=name==='west'||name==='south'||name==='sign'||name==='shops';
      mat.color.setScalar((0.78+0.46*sun)*(1-night)+(sign?0.48:0.12)*night);
    };
    site.mesh.add(mesh);
  }
}

export function corner(s,front,facade){
  s.a[0]=[-10.4,4.8,0];
  const base=front(1);
  base.band(22,base.L/2-1.2,base.L-2.4,0,12.98,-2.4,18);
  // IMG_7660. Two separate surveys in a 440 x 322 reference grid.
  const H=13.45, scale=H*.84/322, y=p=>H-p*scale;
  for(const i of [1,2]){
    const west=i===2,e=front(i),{band,L}=e;
    const paint=surface(s,e,west?'west':'south',440,322,H,y(322));
    const u=(a,b)=>L*(1-(a+b)/880),w=(a,b)=>L*(b-a)/440;
    const pieces=west?[[0,194,22],[194,440,21]]:[[0,216,21],[216,440,22]];
    const holes=west?[[57,81,65,95],[164,188,65,95],[11,93,166,240],[143,194,166,240],[223,284,166,241],[334,417,166,241]]:
      [[27,87,166,241],[119,194,166,241],[216,229,15,54],[216,229,102,138],[216,229,205,245],[261,293,77,108],[306,331,77,108],[264,274,181,204],[361,414,169,244]];
    for(const [a,b,style] of pieces){
      const d=style===21?0:-.13;
      const gaps=holes.filter(([l,r])=>l>=a&&r<=b);
      const cuts=[...new Set([a,b,...gaps.flatMap(g=>g.slice(0,2))])].sort((x,y)=>x-y);
      for(let j=1;j<cuts.length;j++){
        const l=cuts[j-1],r=cuts[j];
        let start=0;
        function panel(t,end){
          if(end<=t)return;
          band(style,u(l,r),w(l,r),y(end),scale*(end-t),d,(west?r===440:l===0)?.56:2.52+d);
          paint(l,r,t,end,d+.022,[l,r,Math.max(2,t),end]);
        }
        for(const [, ,t,end] of gaps.filter(g=>g[0]<=l&&g[1]>=r).sort((p,q)=>p[2]-q[2])){
          panel(start,t);
          const depth=style===21?.38:.22;
          band(28,u(l,r),w(l,r),y(end),scale*(end-t),d-depth,2.3);
          paint(l,r,t,end,d-depth+.022,[l+2,r-2,t+2,end-1]);
          start=end;
        }
        panel(start,296);
      }
    }
    // Project the two rows of plaques forward from the aluminium.
    const plates=west?[[203,246],[255,293],[302,338],[349,378],[388,425]]:
      [[13,56],[63,102],[109,143],[150,174],[181,207]];
    for(const [l,r] of plates)for(const t of [106,121]){
      band(22,u(l,r),w(l,r)-.06,y(t+12),scale*11,.062,.08);
      paint(l,r,t,t+14,.078);
    }
    // The shop door is offset towards the grey wing. Keep its passage clear.
    const bays=west?[[10,91],[141,194],[222,283],[331,428]]:[[12,94],[111,190],[216,230],[255,331],[353,415]];
    let start=0;
    for(const [a,b] of [...bays,[440,440]]){
      const style=west?(a<=141?22:a===222?21:11):(a<=190?11:22);
      if(a>start)band(style,u(start,a),w(start,a),0,y(296),-.08,(west?a===440:start===0)?.84:2.42);
      if(a===440)break;
      const door=west&&a===222;
      facade(i).window(u(a,b),w(a,b),.09,y(296)-.09,-.26,1.76,!door);
      if(door){
        paint(a,b,296,(H-.12)/scale,-.29,[222,283,297,321]);
        for(const n of [226,232,240,261,278])band(23,u(n,n),.045,.1,2.92,-.19,.08);
      }else{
        const lower=west&&a===331?1.58:1.18;
        paint(a,b,296,(H-lower)/scale,-.21,[a,b,297,321]);
        band(29,u(a,b),w(a,b),lower,.045,-.18,.12);
      }
      start=b;
    }
    band(27,west?5.8:L-5.1,west?11.6:10.2,.015,.078,.62,1);
    band(22,L/2,L,H-.03,.09,.01,.35);
    for(const x of [4.85,5.36,16.8]){
      band(29,x,.065,H,.32,.14,.12);
      band(22,x,.44,H+.24,.27,.28,.14);
      band(26,x,.38,H+.27,.2,.29,.025);
    }
    for(let n=1;n<=4;n++)band(26,west?n*2.45:L-n*2.1,.17,y(296)-.04,.05,.01,.22);
  }
  // Continuous roof slab ties both returns to the inset core.
  base.band(22,base.L/2,base.L,H-.22,.19,-.04,20.36);
  for(const offset of [1,3,5]){
    base.band(29,offset+1,1.34,H-.05,.71,-14,1.11);
    s.p.push([1,0,22,...base.at(offset+1,-14.55),H+.66,.41,.07,0,16]);
  }
  base.band(22,10,3.12,12.9,3.22,-.21,4);
  base.band(24,10,3,16.12,.16,-.26,3.9);
  for(let n=0;n<8;n++)base.band(11,8.7+n*.36,.19,16.28,.23,-.3,.2);
  // Red and white protection rails on the corner apron.
  const edge=front(2);
  for(const x of [-3.6,-2.32])for(const d of [5.5,6.68]){
    for(const [style,h,len] of [[21,0,.21],[11,.21,.63],[21,.84,.22]])
      s.p.push([1,0,style,...edge.at(x,d),h,.038,len,0,10]);
    edge.band(11,-2.96,1.24,.94,.07,d,.07);
    edge.band(21,x,.07,.94,.07,6.68,1.18);
  }
}

export function adjacent(s,front,h){
  if(s.id==='mb77'){
    for(const i of [1,2]){
      const edge=front(i),{band,sign,L}=edge;
      band(24,L/2,L,h-10.4,10.4,.52,.65);
      surface(s,edge,i===2?'hotel':'hotel2',1,1,h-.18,h-10.38)(0,1,0,1,.55,[.01,.99,.061,.935]);
      band(11,L/2,L,h-.2,.18,.62,.84);
      if(i===2){
        for(let n=0;n<6;n++)band(29,L-1-n*2.3,.07,h,2.68,-.41,.1);
        for(const y of [.35,1.57])band(29,L-6.75,11.65,h+y,.065,-.38,.1);
        sign('AL BAYRAHAA   البيرحاء','#11643c',L-6.75,h+2.12,11.8,1.12,-.27);
        sign('HOTEL APARTMENTS   شقق فندقية','#c42a30',L-6.75,h+.91,11.8,.97,-.27);
      }else{
        band(24,L*.54,3.7,h,3.5,-.45,4.4);
        band(11,L*.54,3.92,h+3.45,.17,-.34,4.62);
        sign('HOTEL','#184f42',L*.54,h+4.24,3.32,1.26,-.42);
      }
    }
  }
  if(s.id==='mb74'){
    const e=front(2);
    surface(s,e,'shops',1,1,4.14,3.01)(.03,.98,0,1,.71);
  }
  if(s.id==='mb76'){
    const e=front(1);
    e.band(23,e.L-1.65,3.23,2.9,4.09,.81,1);
    surface(s,e,'sign',1,1,6.99,2.9)(0,3.26/e.L,0,1,.84,[0,1,0,1]);
    e.band(23,e.L-6,5.4,3,1.06,.72,.52);
    e.sign('PRINTING SERVICES','#222033',e.L-6,3.51,5.05,.59,.76);
  }
}
