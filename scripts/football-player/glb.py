import json,struct,numpy as np
class GLB:
    def __init__(s): s.b=bytearray(); s.j=dict(asset=dict(version='2.0',generator='The Beautiful Game player build'),scene=0,scenes=[dict(nodes=[0])],nodes=[],meshes=[],accessors=[],bufferViews=[],materials=[],textures=[],images=[],samplers=[dict(magFilter=9729,minFilter=9987,wrapS=10497,wrapT=10497)],skins=[],buffers=[])
    def view(s,raw,target=None):
        while len(s.b)%4: s.b.append(0)
        v=dict(buffer=0,byteOffset=len(s.b),byteLength=len(raw)); s.b+=raw
        if target: v['target']=target
        s.j['bufferViews'].append(v); return len(s.j['bufferViews'])-1
    def acc(s,a,ty,target=None,norm=False,mm=False):
        c={'f4':5126,'u2':5123,'u4':5125,'u1':5121,'i2':5122,'i1':5120}[a.dtype.str[1:]]
        n=a.reshape(len(a),-1)
        d=dict(bufferView=s.view(a.tobytes(),target),componentType=c,count=len(a),type=ty)
        if norm:d['normalized']=True
        if mm:d['min']=n.min(0).tolist();d['max']=n.max(0).tolist()
        s.j['accessors'].append(d);return len(s.j['accessors'])-1
    def image(s,raw,mime):
        s.j['images'].append(dict(bufferView=s.view(raw),mimeType=mime));s.j['textures'].append(dict(source=len(s.j['images'])-1,sampler=0));return len(s.j['textures'])-1
    def prim(s,P,N,uv,tri,J,W,mat):
        a=dict(POSITION=s.acc(P.astype('<f4'),'VEC3',34962,mm=True),NORMAL=s.acc(N.astype('<f4'),'VEC3',34962),TEXCOORD_0=s.acc(uv.astype('<f4'),'VEC2',34962),JOINTS_0=s.acc(J.astype('u1'),'VEC4',34962))
        w=np.round(W*65535).astype(int); w[np.arange(len(w)),W.argmax(1)]+=65535-w.sum(1)
        a['WEIGHTS_0']=s.acc(w.astype('<u2'),'VEC4',34962,True)
        return dict(attributes=a,indices=s.acc(tri.ravel().astype('<u4' if len(P)>65535 else '<u2'),'SCALAR',34963),material=mat)
    def save(s,f):
        while len(s.b)%4:s.b.append(0)
        s.j['buffers']=[dict(byteLength=len(s.b))]; s.j={k:v for k,v in s.j.items() if v!=[]}
        j=json.dumps(s.j,separators=(',',':')).encode(); j+=b' '*(-len(j)%4)
        open(f,'wb').write(struct.pack('<4sII',b'glTF',2,28+len(j)+len(s.b))+struct.pack('<I4s',len(j),b'JSON')+j+struct.pack('<I4s',len(s.b),b'BIN\0')+s.b)
