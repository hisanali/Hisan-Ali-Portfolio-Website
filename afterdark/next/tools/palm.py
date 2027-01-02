# evens the skin at the base of the thumb, where two separate parts of the hand's picture meet. S: a folder that keeps the originals
import numpy as np, os, io, shutil
from PIL import Image
from scipy.ndimage import gaussian_filter as G
S=os.environ['S']
def spots(n):  # how near a point is to the seam, 0..1, on either hand (it lies in two places)
    k=n/2048; Y,X=np.mgrid[0:n,0:n]/k; X=np.stack([X,2047-X]); e=0
    for x,y,rx,ry in ((138,1818,62,58),(428,1796,56,40)):
        d=1.25-np.hypot((X-x)/rx,(Y-y)/ry); e=np.maximum(e,(d/.8).clip(0,1).max(0))
    return (e*e*(3-2*e))[...,None]
for n in (2048,1024):
    f=f'assets/body-{n}.webp'; b=f'{S}/body-{n}.orig.webp'
    if not os.path.exists(b): shutil.copy(f,b)
    a=np.asarray(Image.open(b).convert('RGB')).astype(float); n=len(a); k=n/2048
    out=a.copy()
    for side in (0,1):
        v=a[:, ::-1] if side==0 else a          # thumb side the same way round
        y0,y1=int(1700*k),int(1925*k); x0,x1=int(1840*k),int(2048*k)
        r=v[y0:y1,x0:x1]; m=(r.min(-1)>70).astype(float); s=16*k
        w=G(m,s)+1e-4; lo=np.stack([G(r[...,c]*m,s)/w for c in range(3)],-1).clip(8)
        H,W=m.shape; Y,X=np.mgrid[0:H,0:W]; e=np.minimum.reduce([Y/(40*k),(H-Y)/(40*k),X/(40*k),np.ones_like(X,float)]).clip(0,1); e=e*e*(3-2*e)*.85*m
        tone=np.median(lo[m>0],0)
        g=(tone/lo); q=r*(1+(g-1)*e[...,None])
        (out[:, ::-1] if side==0 else out)[y0:y1,x0:x1]=q
    e=spots(n); m=(out.min(-1)>70).astype(float); w=G(m,9*k)+1e-4; lo=np.stack([G(out[...,c]*m,9*k)/w for c in range(3)],-1).clip(8); tone=np.median(lo[(e[...,0]>.6)&(m>0)],0); out=out*(1+(tone/lo-1)*e*m[...,None])
    im=Image.fromarray(out.clip(0,255).astype('uint8')); target=os.path.getsize(b)
    for q in range(95,40,-2):
        o=io.BytesIO(); im.save(o,'webp',quality=q,method=6)
        if o.tell()<=target*1.03: break
    open(f,'wb').write(o.getvalue()); print(n,q,target,o.tell())
# the crease map leans the same way across a seam in the palm: keep the lines, drop the lean
for n in (2048,1024):
    f=f'assets/body-n-{n}.webp'; b=f'{S}/body-n-{n}.orig.webp'
    if not os.path.exists(b): shutil.copy(f,b)
    a=np.asarray(Image.open(b).convert('RGB')).astype(float); out=a.copy(); n=len(a); k=n/2048
    for side in (0,1):
        v=a[:, ::-1] if side==0 else a; o=out[:, ::-1] if side==0 else out
        y0,y1=int(1690*k),int(1925*k); x0,x1=int(1830*k),n; r=v[y0:y1,x0:x1]; H,W=r.shape[:2]; Y,X=np.mgrid[0:H,0:W]
        e=np.minimum.reduce([Y/(40*k),(H-Y)/(40*k),X/(50*k),np.ones((H,W))]).clip(0,1); e=(e*e*(3-2*e))[...,None]
        q=r.copy(); lo=np.stack([G(r[...,c],7*k,mode='nearest') for c in (0,1)],-1); q[...,:2]=r[...,:2]*(1-e)+e*(127.5+(r[...,:2]-lo)*.7); xy=(q[...,:2]/127.5-1); q[...,2]=(np.sqrt((1-(xy**2).sum(-1)).clip(0,1))+1)*127.5; o[y0:y1,x0:x1]=q
    e=spots(n); out=out*(1-e)+np.array([127.5,127.5,255])*e
    im=Image.fromarray(out.clip(0,255).astype('uint8')); target=os.path.getsize(b)
    for q in range(97,40,-2):
        o=io.BytesIO(); im.save(o,'webp',quality=q,method=6)
        if o.tell()<=target*1.03: break
    open(f,'wb').write(o.getvalue()); print('n',n,q,target,o.tell())
