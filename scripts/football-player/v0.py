import sys,io,body,mh,numpy as np
from glb import GLB
from PIL import Image
def normals(P,tri,src):
    n=np.cross(P[tri[:,1]]-P[tri[:,0]],P[tri[:,2]]-P[tri[:,0]]);N=np.zeros((src.max()+1,3))
    for k in range(3):np.add.at(N,src[tri[:,k]],n)
    N/=np.linalg.norm(N,axis=1)[:,None]+1e-12;return N[src]
def top4(W):
    i=np.argsort(-W,1)[:,:4];w=np.take_along_axis(W,i,1);return i,w/w.sum(1)[:,None]
def nodes(g,b,S,G):
    Q=(b['head']*S+G)
    for i,n in enumerate(b['names']):
        p=b['parent'][i];d=dict(name=n,translation=(Q[i]-(Q[p] if p>=0 else 0)).round(6).tolist())
        c=[k for k,x in enumerate(b['parent']) if x==i]
        if c:d['children']=c
        g.j['nodes'].append(d)
    M=np.tile(np.eye(4),(len(Q),1,1));M[:,:3,3]=-Q
    g.j['skins'].append(dict(joints=list(range(len(Q))),skeleton=0,inverseBindMatrices=g.acc(M.transpose(0,2,1).reshape(-1,16).astype('<f4'),'MAT4')))
    return Q
if __name__=='__main__':
    for top in('elvs_crude_t-shirt_male','toigo_basic_tucked_t-shirt'):
        b=body.make();P=b['P'];g=GLB();nodes(g,b,.1,np.array([0,.8184,0]))
        hide=set()
        def add(p,uv,tri,src,W,tex=None,color=(1,1,1,1),alpha=False):
            i,w=top4(W);m=dict(pbrMetallicRoughness=dict(baseColorFactor=list(color),metallicFactor=0,roughnessFactor=.75),doubleSided=True)
            if tex:m['pbrMetallicRoughness']['baseColorTexture']=dict(index=g.image(open(mh.V+'textures/'+tex,'rb').read(),'image/webp' if tex.endswith('webp') else 'image/jpeg'))
            if alpha:m['alphaMode']='MASK';m['alphaCutoff']=.4
            g.j['materials'].append(m);prims.append(g.prim(p*.1+[0,.8184,0],normals(p,tri,src),uv,tri,i,w,len(g.j['materials'])-1))
        prims=[]
        items=[(top,None,(.05,.4,.42,1)),('cortu_jeans_shorts',None,(.9,.9,.9,1)),('shoes05',None,(.05,.05,.05,1)),('short04','short04.webp',(1,1,1,1)),('eyebrow001','eyebrow001.webp',(1,1,1,1)),('eyelashes01','eyelashes01.webp',(1,1,1,1)),('low-poly','eye_brown.jpg',(1,1,1,1))]
        for n,tex,c in items:
            it=mh.item(n);p=mh.fit(it,P);W=mh.itemskin(it,b)
            if n not in('short04','eyebrow001','eyelashes01','low-poly'):hide|=set(it['hide'].tolist())
            s=it['src'];add(p[s],it['uv'],it['tri'],s,W[s],tex,c,n in('short04','eyebrow001','eyelashes01'))
        s=b['src'];keep=~np.isin(s[b['tri']],list(hide)).any(1)
        add(P[s],b['uv'],b['tri'][keep],s,b['W'][s],'skin_young_caucasian_male.jpg')
        g.j['meshes']=[dict(primitives=prims)];g.j['nodes'].append(dict(mesh=0,skin=0,name='body'));g.j['scenes'][0]['nodes'].append(len(g.j['nodes'])-1)
        g.save(top[:4]+'.glb')
