import * as THREE from 'three';

// Closed routes above the carriageways and open water. Heights are absolute
// so birds remain above lamps and never follow the player or camera.
const routes=[
  // centre x/z, orbit radii, altitude, angular speed, number, wingspan
  [17,8,53,2.2,9,.152,5,1.08],
  [117,8,44,2.5,10,.173,4,1.04],
  [205,8,38,2,9,.18,3,1.05],
  [272,-46,21,10,6.1,.28,7,1.52],
  [342,8,55,2.1,11,.147,5,1.13],
  [811,-46,18,12,6.8,.31,6,1.46],
  [737,8,85,2.6,10,.104,5,1.09],
  [-160,-20,21,8,17,.28,4,1.68],
  [-426,-246,27,9,93,.18,6,2.15],
  [-324,-139,44,7,75,.13,5,1.76],
  [-354,8,70,2,33,.117,5,1.59],
  [-550,8,65,3,38,.12,4,1.58],
] as const;

export function skyLife(scene:THREE.Scene){
  // One small streaming mesh for all visible birds. Each wing bends at the
  // wrist and holds its extension during the glide.
  const capacity=routes.reduce((sum,r)=>sum+r[6],0)*12*9;
  const data=new Float32Array(capacity),rgb=new Float32Array(capacity);
  const geo=new THREE.BufferGeometry();
  const position=new THREE.BufferAttribute(data,3).setUsage(THREE.DynamicDrawUsage);
  const colors=new THREE.BufferAttribute(rgb,3).setUsage(THREE.DynamicDrawUsage);
  geo.setAttribute('position',position);geo.setAttribute('color',colors);
  const mesh=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.DoubleSide}));
  mesh.name='Coastal and city birds';
  mesh.frustumCulled=false;mesh.visible=false;scene.add(mesh);
  let cursor=0,x=0,y=0,z=0,fx=0,fz=0,size=1;
  function point(across:number,up:number,forward:number,tint:number){
    data[cursor]=x+size*(across*fz+forward*fx);rgb[cursor++]=tint*.89;
    data[cursor]=y+size*up;rgb[cursor++]=tint*.96;
    data[cursor]=z+size*(forward*fz-across*fx);rgb[cursor++]=tint;
  }
  return (time:number,px:number,pz:number,night:number,rain:boolean)=>{
    cursor=0;
    mesh.visible=false;
    if(night>=.8||rain)return;
    for(const [cx,cz,rx,rz,h,rate,count,span] of routes){
      if(Math.abs(px-cx)>rx+88||Math.abs(pz-cz)>rz+88)continue;
      const sea=cz<0&&cx>0,body=sea?.94:.078,wing=sea?.72:.046,tip=.028;
      for(let i=0;i<count;i++){
        const a=time*rate+cx*.07-i*2.33/rx;
        const sx=Math.sin(a),sz=Math.cos(a);
        const offset=i%2?1:-1;
        x=cx+rx*sz;z=cz+rz*sx+offset*(i*.26);
        if((px-x)**2+(pz-z)**2>88**2)continue;
        const norm=1/Math.hypot(rx*sx,rz*sz);
        fx=-rx*sx*norm;fz=rz*sz*norm;
        const beat=time*(span>1.3?8:13)+i*2.2;
        const flap=THREE.MathUtils.smoothstep(Math.sin(time*1.45+i*.49),-.45,.35);
        const lift=Math.sin(beat)*flap;
        y=h+Math.sin(2*a+i*.7)*.68+.21*i-.038*lift;
        size=span*(1-.06*(i%3));
        const bank=.14*sz*sz;
        for(const s of [-1,1]){
          const wrist=.075+.115*lift+s*bank*.46;
          const end=.072+.21*lift-.054*Math.cos(beat)*flap+s*bank;
          const reach=s*(.49-.055*lift*lift);
          point(0,.015,.19,body);point(.056*s,0,-.065,body);point(0,-.046,-.09,body);
          point(0,.015,.19,body);point(.056*s,0,-.065,body);point(0,.025,-.15,body);
          point(0,.02,-.06,body);point(.074*s,.035,-.2,tip);point(0,.04,-.17,body);
          point(0,0,.09,body);point(.23*s,wrist,.077,wing);point(0,0,-.075,body);
          point(.23*s,wrist,.077,wing);point(.23*s,wrist,-.068,wing);point(0,0,-.075,body);
          point(.23*s,wrist,.077,wing);point(reach,end,-.13,tip);point(.23*s,wrist,-.068,wing);
        }
      }
    }
    if(!cursor)return;
    geo.setDrawRange(0,cursor/3);
    position.needsUpdate=colors.needsUpdate=true;
    mesh.visible=true;
  };
}
