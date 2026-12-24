import numpy as np, glob, sys
from PIL import Image
from scipy import ndimage as ni
D={n:dict(np.load(f'don/{n}.npz')) for n in ['08','20','21','17','15','11','14']}
def tex(n,k,s=2048):
    f=glob.glob(f'src/rb/Assets/Avatars/Adults/Male_Adult_{n}/Textures/*{k}.tga')[0]; im=Image.open(f); 
    if im.size[0]!=s: im=im.resize((s,s),Image.LANCZOS)
    return np.asarray(im).astype(np.float32)/255
def posmap(d,S=1024):
    m=np.zeros((S,S,3),np.float32); c=np.zeros((S,S),bool); mi=list(d['mats']).index('head')
    for t in d['tri'][d['mat']==mi]:
        uv=d['uv'][t]%1.0000001; q=np.stack([uv[:,0]*S-.5,(1-uv[:,1])*S-.5],1); lo=np.floor(q.min(0)).astype(int)-1; hi=np.ceil(q.max(0)).astype(int)+2
        lo=np.clip(lo,0,S); hi=np.clip(hi,0,S)
        if (hi<=lo).any(): continue
        X,Y=np.meshgrid(np.arange(lo[0],hi[0]),np.arange(lo[1],hi[1])); a,b,e=q; den=(b[1]-e[1])*(a[0]-e[0])+(e[0]-b[0])*(a[1]-e[1])
        if abs(den)<1e-9: continue
        u=((b[1]-e[1])*(X-e[0])+(e[0]-b[0])*(Y-e[1]))/den; v=((e[1]-a[1])*(X-e[0])+(a[0]-e[0])*(Y-e[1]))/den; w=1-u-v
        k=(u>-.02)&(v>-.02)&(w>-.02); p=d['P'][t]; m[Y[k],X[k]]=(u[k,None]*p[0]+v[k,None]*p[1]+w[k,None]*p[2]); c[Y[k],X[k]]=1
    ix=ni.distance_transform_edt(~c,return_distances=False,return_indices=True); return m[tuple(ix)],c
if __name__=='__main__':
    pm={n:posmap(D[n]) for n in D}
    np.savez_compressed('don/pm.npz',**{n:pm[n][0] for n in pm},**{'c'+n:pm[n][1] for n in pm})
    for n in pm:
        P,c=pm[n]; print(n,c.mean(), [P[int(y*1024),int(x*1024)].round(3).tolist() for x,y in [(.5,.4),(.43,.28),(.5,.34),(.5,.2)]])
    im=[]
    for n in ['08','21','17','15','20','11','14']:
        im.append(Image.fromarray((tex(n,'head_color',512)[...,:3]*255).astype(np.uint8)))
    W=Image.new('RGB',(512*4,1024)); [W.paste(i,(512*(k%4),512*(k//4))) for k,i in enumerate(im)]; W.save('out/heads.jpg')
