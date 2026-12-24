# shared: Rocketbox import, rig sampling, GLB writer (Blender Z-up facing -Y -> glTF Y-up facing +Z)
import bpy,glob,os,json,struct,io
import numpy as np
from mathutils import Matrix
from PIL import Image,ImageDraw
R=os.environ.get('ROCKETBOX','Microsoft-Rocketbox')+'/Assets/'
C=np.array([[1,0,0,0],[0,0,1,0],[0,-1,0,0],[0,0,0,1.]])
FACE_KEEP={'MJaw':'MJaw','MBottomLip':'MJaw','MTongue':'MJaw','LMouthBottom':'MJaw','RMouthBottom':'MJaw','LEye':'LEye','REye':'REye','LEyeBlinkTop':'LEyeBlinkTop','REyeBlinkTop':'REyeBlinkTop'}
def short(n): return n.replace('Bip01 ','').replace(' ','')
def load(name):
    d=glob.glob(R+'Avatars/*/'+name)[0]
    bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.import_scene.fbx(filepath=glob.glob(d+'/Export/*.fbx')[0])
    a=[o for o in bpy.data.objects if o.type=='ARMATURE'][0]; m=[o for o in bpy.data.objects if o.type=='MESH'][0]
    tex={os.path.basename(p)[5:-4].lower():p for p in glob.glob(d+'/Textures/*')}
    return a,m,tex
def rigid(M):
    M=np.array(M); r=M[:3,:3]; r=r/np.linalg.norm(r,axis=0); o=np.eye(4); o[:3,:3]=r; o[:3,3]=M[:3,3]; return o
def rig(a):
    """kept bones: name,parent index,world 4x4 (glTF space), and map from every source bone to a kept one"""
    names,par,W,mp=[],[],[],{}
    for b in a.data.bones:
        s=short(b.name); p=b.parent; anc=[]; q=b
        while q: anc.append(short(q.name)); q=q.parent
        if 'Head' in anc and s!='Head':
            t=FACE_KEEP.get(s,'Head')
            if t!=s: mp[b.name]=t; continue
        mp[b.name]=s; names.append(s); par.append(names.index(mp[p.name]) if p else -1); W.append(C@rigid(a.matrix_world@b.matrix_local))
    return names,par,W,mp
def quat(R3):
    q=Matrix(R3.tolist()).to_quaternion(); return [q.x,q.y,q.z,q.w]
def local(W,par): return [w if p<0 else np.linalg.inv(W[p])@w for w,p in zip(W,par)]
def mesh_arrays(o,mp,names,xf=None):
    """triangulated, split by (vertex,uv,normal)"""
    me=o.data; me.calc_loop_triangles(); L=len(me.loops); mw=np.array(o.matrix_world)
    vi=np.zeros(L,int); me.loops.foreach_get('vertex_index',vi)
    n=np.zeros(L*3); me.corner_normals.foreach_get('vector',n); n=n.reshape(-1,3)
    uv=np.zeros(L*2); me.uv_layers[0].data.foreach_get('uv',uv); uv=uv.reshape(-1,2)
    co=np.zeros(len(me.vertices)*3); me.vertices.foreach_get('co',co); co=co.reshape(-1,3)
    P=(C[:3,:3]@(mw[:3,:3]@co.T+mw[:3,3:])).T
    NM=C[:3,:3]@np.linalg.inv(mw[:3,:3]).T; n=(NM@n.T).T; n/=np.linalg.norm(n,axis=1,keepdims=True)+1e-9
    gn=[g.name for g in o.vertex_groups]; J=np.zeros((len(co),4),int); Wt=np.zeros((len(co),4))
    for v in me.vertices:
        w={}
        for g in v.groups:
            t=mp.get(gn[g.group])
            if t: k=names.index(t); w[k]=w.get(k,0)+g.weight
        s=sorted(w.items(),key=lambda x:-x[1])[:4]; tot=sum(x[1] for x in s) or 1
        for i,(k,x) in enumerate(s): J[v.index,i]=k; Wt[v.index,i]=x/tot
    T=len(me.loop_triangles); tl=np.zeros(T*3,int); me.loop_triangles.foreach_get('loops',tl); mi=np.zeros(T,int); me.loop_triangles.foreach_get('material_index',mi)
    return dict(P=P[vi],N=n,uv=uv,J=J[vi],W=Wt[vi],tri=tl.reshape(-1,3),mat=mi)
def weld(d):
    key=np.concatenate([np.round(d['P']*2e4),np.round(d['N']*60),np.round(d['uv']*8192)],1).astype(np.int64)
    used=np.unique(d['tri']); _,f,inv=np.unique(key[used],axis=0,return_index=True,return_inverse=True); idx=used[f]
    r={k:d[k][idx] for k in('P','N','uv','J','W')}; rm=np.zeros(len(key),int); rm[used]=inv.ravel(); t=rm[d['tri']]
    r['tri']=t[(t[:,0]!=t[:,1])&(t[:,1]!=t[:,2])&(t[:,0]!=t[:,2])]; return r
def join(ds):
    o={k:np.concatenate([d[k] for d in ds]) for k in('P','N','uv','J','W')}; off=0; T=[]
    for d in ds: T.append(d['tri']+off); off+=len(d['P'])
    o['tri']=np.concatenate(T); return o
class GLB:
    def __init__(s): s.b=bytearray(); s.j=dict(asset=dict(version='2.0',generator='lantern-quarter tools'),scene=0,scenes=[dict(nodes=[])],nodes=[],meshes=[],accessors=[],bufferViews=[],buffers=[{}],extensionsUsed=['KHR_mesh_quantization'],extensionsRequired=['KHR_mesh_quantization'])
    def view(s,raw,target=None,stride=None):
        while len(s.b)%4: s.b.append(0)
        v=dict(buffer=0,byteOffset=len(s.b),byteLength=len(raw)); s.b+=raw
        if target: v['target']=target
        if stride: v['byteStride']=stride
        s.j['bufferViews'].append(v); return len(s.j['bufferViews'])-1
    def acc(s,a,ct,ty,norm=False,target=None,mm=False,stride=None):
        a=np.ascontiguousarray(a); x=dict(bufferView=s.view(a.tobytes(),target,stride),componentType=ct,count=len(a),type=ty)
        if norm: x['normalized']=True
        if mm: f=a.reshape(len(a),-1); x['min']=[float(v) for v in f.min(0)]; x['max']=[float(v) for v in f.max(0)]
        s.j['accessors'].append(x); return len(s.j['accessors'])-1
    def skeleton(s,names,par,W):
        o=len(s.j['nodes']); 
        for n,p,m in zip(names,par,local(W,par)):
            s.j['nodes'].append(dict(name=n,translation=[round(float(v),6) for v in m[:3,3]],rotation=[round(float(v),7) for v in quat(m[:3,:3])]))
        for i,p in enumerate(par):
            if p<0: s.j['scenes'][0]['nodes'].append(o+i)
            else: s.j['nodes'][o+p].setdefault('children',[]).append(o+i)
        ibm=np.array([np.linalg.inv(w).T for w in W],np.float32).reshape(-1,16)
        s.j['skins']=[dict(joints=list(range(o,o+len(names))),inverseBindMatrices=s.acc(ibm,5126,'MAT4'))]; return o
    def image(s,im,q=82,name='',lossless_alpha=True):
        f=io.BytesIO(); im.save(f,'WEBP',quality=q,method=6,exact=True); s.j.setdefault('images',[]).append(dict(bufferView=s.view(f.getvalue()),mimeType='image/webp',name=name))
        s.j.setdefault('samplers',[dict(magFilter=9729,minFilter=9987,wrapS=10497,wrapT=10497)]); s.j.setdefault('textures',[]).append(dict(sampler=0,extensions=dict(EXT_texture_webp=dict(source=len(s.j['images'])-1))))
        for k in('extensionsUsed','extensionsRequired'):
            if 'EXT_texture_webp' not in s.j[k]: s.j[k].append('EXT_texture_webp')
        return len(s.j['textures'])-1
    def material(s,name,col=None,nor=None,orm=None,rough=.85,cut=None,double=False,factor=None,metal=0):
        p=dict(roughnessFactor=rough,metallicFactor=metal)
        if col is not None: p['baseColorTexture']=dict(index=col)
        if factor: p['baseColorFactor']=factor
        if orm is not None: p['metallicRoughnessTexture']=dict(index=orm)
        m=dict(name=name,pbrMetallicRoughness=p)
        if nor is not None: m['normalTexture']=dict(index=nor)
        if cut: m['alphaMode']='MASK'; m['alphaCutoff']=cut
        if double: m['doubleSided']=True
        s.j.setdefault('materials',[]).append(m); return len(s.j['materials'])-1
    def mesh(s,name,d,mat,skin=True):
        n=len(d['P']); N8=np.zeros((n,4),np.int8); N8[:,:3]=np.round(d['N']*127)
        at=dict(POSITION=s.acc(d['P'].astype(np.float32),5126,'VEC3',target=34962,mm=True),NORMAL=s.acc(N8,5120,'VEC3',True,34962,stride=4))
        uv=np.clip(d['uv'],0,1); at['TEXCOORD_0']=s.acc(np.round(uv*65535).astype(np.uint16),5123,'VEC2',True,34962)
        if skin:
            w=np.floor(d['W']*255+.5).astype(int); w[:,0]+=255-w.sum(1); at['JOINTS_0']=s.acc(d['J'].astype(np.uint8),5121,'VEC4',target=34962); at['WEIGHTS_0']=s.acc(w.astype(np.uint8),5121,'VEC4',True,34962)
        ix=d['tri'].ravel(); big=n>65535; i=s.acc(ix.astype(np.uint32 if big else np.uint16),5125 if big else 5123,'SCALAR',target=34963)
        s.j['meshes'].append(dict(name=name,primitives=[dict(attributes=at,indices=i,material=mat)])); nd=dict(name=name,mesh=len(s.j['meshes'])-1)
        if skin: nd['skin']=0
        s.j['nodes'].append(nd); s.j['scenes'][0]['nodes'].append(len(s.j['nodes'])-1)
    def save(s,f):
        while len(s.b)%4: s.b.append(0)
        s.j['buffers'][0]['byteLength']=len(s.b); j=json.dumps(s.j,separators=(',',':')).encode(); j+=b' '*(-len(j)%4)
        open(f,'wb').write(struct.pack('<4sII',b'glTF',2,28+len(j)+len(s.b))+struct.pack('<I4s',len(j),b'JSON')+j+struct.pack('<I4s',len(s.b),b'BIN\0')+bytes(s.b))
        return 28+len(j)+len(s.b)
