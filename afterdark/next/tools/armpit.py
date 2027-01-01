# lights the cloth under the arms evenly: shade and creases painted there for a hanging arm open into dark stripes when it is raised.
# S: a folder that keeps the originals, and hero.json (the player's points, picture places and triangles, written out from hero.data)
import numpy as np, os, io, json, shutil
from PIL import Image
from scipy.ndimage import gaussian_filter as G, distance_transform_edt as D
S=os.environ['S']; d=json.load(open(f'{S}/hero.json')); P=np.array(d['pos']).reshape(-1,3); U=np.array(d['uv']).reshape(-1,2); U[:,1]=1-U[:,1]; T=np.array(d['ix']).reshape(-1,3)[:d['g'][0]//3]
PIT=np.array([.205,1.30,-.03]); FULL,NONE=.09,.21   # metres from the armpit: treated fully, not at all
def near(n):  # how strongly each point of the picture is treated, 0..1
    out=np.full((n,n),-1.); X=np.abs(P[:,0:1]); Q=np.hstack([X,P[:,1:]])-PIT; Q[:,1]*=np.where(Q[:,1]<0,.75,1.25)  # further down the side than up over the shoulder
    for t in T:
        if np.linalg.norm(Q[t],axis=1).min()>NONE+.1: continue
        p=U[t]*n; a,b,c=p; x0,y0=np.floor(p.min(0)).astype(int).clip(0,n-1); x1,y1=np.ceil(p.max(0)).astype(int).clip(0,n-1); y,x=np.mgrid[y0:y1+1,x0:x1+1]; k=(b[1]-c[1])*(a[0]-c[0])+(c[0]-b[0])*(a[1]-c[1])
        if abs(k)<1e-9: continue
        u=((b[1]-c[1])*(x-c[0])+(c[0]-b[0])*(y-c[1]))/k; v=((c[1]-a[1])*(x-c[0])+(a[0]-c[0])*(y-c[1]))/k; w=1-u-v; m=(u>-.02)&(v>-.02)&(w>-.02); r=np.linalg.norm(u[...,None]*Q[t[0]]+v[...,None]*Q[t[1]]+w[...,None]*Q[t[2]],axis=-1); e=((NONE-r)/(NONE-FULL)).clip(0,1); s=out[y0:y1+1,x0:x1+1]; s[m]=np.maximum(s[m],e[m])
    hole=out<0; far,at=D(hole,return_indices=True); out=np.where(hole,np.where(far<12*n/2048,out[tuple(at)],0),out)  # a little past every edge, so no old shade creeps in from outside
    return (out*out*(3-2*out))[...,None]
def save(im,f,b,hi):
    want=os.path.getsize(b)
    for q in range(hi,40,-2):
        o=io.BytesIO(); im.save(o,'webp',quality=q,method=6)
        if o.tell()<=want*1.02: break
    open(f,'wb').write(o.getvalue()); print(f,q,want,o.tell())
for n in (2048,1024):
    e=near(n); k=n/2048; rnd=np.random.default_rng(3)
    f=f'assets/body-{n}.webp'; b=f'{S}/body-{n}.pit.webp'
    if not os.path.exists(b): shutil.copy(f,b)
    a=np.asarray(Image.open(b).convert('RGB')).astype(float); m=((a.min(-1)>90)&(np.ptp(a,axis=-1)<62)).astype(float); w=G(m,12*k)+1e-4; lo=np.stack([G(a[...,c]*m,12*k)/w for c in range(3)],-1).clip(30)
    shirt=(e[...,0]>0)&(m>0)&(a.mean(-1)>200); tone=np.median(a[shirt],0); print(n,'tone',tone,'share',(e>.5).mean())
    grain=G(rnd.normal(size=(n,n)),(6*k,1.2))+G(rnd.normal(size=(n,n)),(1.2,6*k)); grain*=1.6/grain.std(); soft=G(rnd.normal(size=(n,n)),26*k); soft*=2.2/soft.std()
    fine=(a/lo-1).clip(-.05,.05)*.6; q=tone*(1+fine)+(grain+soft)[...,None]; out=a*(1-e)+q*e
    save(Image.fromarray(out.clip(0,255).astype('uint8')),f,b,95)
    f=f'assets/body-n-{n}.webp'; b=f'{S}/body-n-{n}.pit.webp'
    if not os.path.exists(b): shutil.copy(f,b)
    a=np.asarray(Image.open(b).convert('RGB')).astype(float); e=near(len(a)) if len(a)!=n else e; xy=(a[...,:2]/127.5-1)*(1-.45*e); q=np.dstack([xy,np.sqrt((1-(xy**2).sum(-1)).clip(0,1))]); out=np.where(e>0,(q+1)*127.5,a)
    save(Image.fromarray(out.clip(0,255).astype('uint8')),f,b,97)
