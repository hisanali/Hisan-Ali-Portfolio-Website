# The street cast: Rocketbox bodies and heads (MIT) recombined, Gulf headdress swapped for an Omani kumma or mussar, one shared atlas.
# in: don/<avatar>.npz (dump.py), clips/*.npz (../clips.py), ROCKETBOX textures   out: out/people/{people.json,people.raw,people.webp,crowd.bin}
import numpy as np, json, glob, os, sys, gzip, struct
from PIL import Image
from scipy.spatial.transform import Rotation as Ro
sys.path.insert(0,'..'); from hero2pack import zz16,planar
R=os.environ['ROCKETBOX']+'/Assets/Avatars/*/'; OUT='out/people/'; os.makedirs(OUT,exist_ok=True)
MAIN=['Pelvis','Spine','Spine1','Spine2','Neck','Head','LClavicle','LUpperArm','LForearm','LHand','RClavicle','RUpperArm','RForearm','RHand','LThigh','LCalf','LFoot','LToe0','RThigh','RCalf','RFoot','RToe0']
FING=[f'{s}Finger{i}{j}' for s in 'LR' for i in range(5) for j in ('','1','2')]; ALL=MAIN+FING; BIND={} # every body keeps its own skeleton: a woman's arm hangs and folds 8 cm from a man's
import omani as Om, folds as Fo
S=512; RW=8; FOLDS=[0,21,7,5,14,15,28,29,6,8]; RISE={}; SPAN=.0022 # squares of the atlas that have worked or folded cloth in them, and the steepest rise per texel that is kept
S=512; RW=8; A=Image.new('RGBA',(S*4,S*RW),(0,0,0,0)); D={}; used={}
def don(n):
    if n not in D: D[n]=dict(np.load(f'don/{n}.npz'))
    return D[n]
def tex(n,part): return Image.open(glob.glob(R+n+f'/Textures/*_{part}_color.tga')[0]).convert('RGBA')
def slot(n,part,k,box=None,fx=None):
    if k in used: return
    used[k]=1; im=tex(n,part); w,h=(box[2],box[3]) if box else (S,S); im=im.resize((w,h),Image.LANCZOS); im=fx(im) if fx else im; A.paste(im,(k%4*S+(box[0] if box else 0),k//4*S+(box[1] if box else 0)))
def place(uv,k,box=None):
    x,y,w,h=box or (0,0,S,S); e=.6; u=np.clip(uv[:,0],0,1)*(w-2*e)+e+x+k%4*S; v=(1-np.clip(uv[:,1],0,1))*(h-2*e)+e+y+k//4*S; return np.stack([u/(S*4),1-v/(S*RW)],1)
def take(n,mats,sel=None):
    d=don(n); ix=[i for i,m in enumerate(d['mats']) if str(m).split('_')[-1] in mats]; t=d['tri'][np.isin(d['mat'],ix)]
    if sel is not None: t=t[sel(d,t)]
    v,inv=np.unique(t,return_inverse=True); return dict(P=d['P'][v].copy(),N=d['N'][v].copy(),uv=d['uv'][v].copy(),J=d['J'][v].copy(),W=d['W'][v].copy(),tri=inv.reshape(-1,3),names=[str(x) for x in d['names']],rest=d['rest'],par=d['par'],cloth=np.zeros(len(v)))
def curl(o):
    """relax the hands and hang the jaw on the head; the fingers keep their own bones, with this relaxed hand as their rest"""
    n=o['names']; H=json.load(open('hands.json')); L={b:np.linalg.inv(o['rest'][o['par'][i]])@o['rest'][i] if o['par'][i]>=0 else o['rest'][i] for i,b in enumerate(n)}; W={}
    for i,b in enumerate(n):
        m=L[b].copy()
        if b in H: m[:3,:3]=Ro.from_quat(H[b]).as_matrix()
        W[b]=m if o['par'][i]<0 else W[n[o['par'][i]]]@m
    K=np.array([W[b]@np.linalg.inv(o['rest'][i]) if 'Finger' in b else np.eye(4) for i,b in enumerate(n)]); M=np.einsum('vk,vkij->vij',o['W'],K[o['J']])
    o['P']=np.einsum('vij,vj->vi',M[:,:3,:3],o['P'])+M[:,:3,3]; o['N']=np.einsum('vij,vj->vi',M[:,:3,:3],o['N']); o['N']/=np.linalg.norm(o['N'],axis=1,keepdims=True)+1e-9
    B={b:W[b] if 'Finger' in b else o['rest'][n.index(b)] for b in ALL}; BIND['f' if B['LHand'][0,3]<.55 else 'm']=B
    to=[ALL.index(b if b in ALL else 'Head') for b in n]; J=np.zeros((len(o['P']),len(ALL))); 
    for c in range(4): np.add.at(J,(np.arange(len(J)),np.array(to)[o['J'][:,c]]),o['W'][:,c])
    s=np.argsort(-J,1,kind='stable')[:,:4]; w=np.take_along_axis(J,s,1); o['J']=s; o['W']=w/w.sum(1,keepdims=True); return o
def whiten(im,k): # which texels are plain cloth that may be dyed
    a=np.asarray(im.convert('RGB').resize((256,256)),float); return a
def dye(o,n,part,f):
    a=whiten(tex(n,part),0); u=np.clip((o['uv'][:,0]*255).astype(int),0,255); v=np.clip(((1-o['uv'][:,1])*255).astype(int),0,255); c=a[v,u]; o['cloth']=np.where(f(c.max(1),c.max(1)-c.min(1),o),1.,0.); return o
white=lambda l,s,o:(l>120)&(s<34)
def isCap(d,t):
    u=d['uv'][t].mean(1); y=d['P'][t].mean(1)[:,1]; return ((u[:,1]<.36)&(u[:,0]>.12)&(u[:,0]<.87)&(y>1.65))|((u[:,1]<.29)&(u[:,0]>.70))
def join(ps):
    o={k:np.concatenate([p[k] for p in ps]) for k in('P','N','uv','J','W','cloth')+(('skin',) if all('skin' in p for p in ps) else ())}; n=0; T=[]
    for p in ps: T.append(p['tri']+n); n+=len(p['P'])
    o['tri']=np.concatenate(T); return o
def grid(P,uv,closed,w):
    """rows x cols of points into a surface with smooth normals, all of it riding on one bone"""
    r,c=P.shape[:2]; a=np.arange(r*c).reshape(r,c); q=lambda i,j:a[i,j]; T=[]
    for i in range(r-1):
        for j in range(c-1): T+= [[a[i,j],a[i,j+1],a[i+1,j+1]],[a[i,j],a[i+1,j+1],a[i+1,j]]]
    T=np.array(T); p=P.reshape(-1,3); N=np.zeros_like(p); f=np.cross(p[T[:,1]]-p[T[:,0]],p[T[:,2]]-p[T[:,0]])
    for k in range(3): np.add.at(N,T[:,k],f)
    N=N.reshape(r,c,3)
    if closed: s=N[:,0]+N[:,-1]; N[:,0]=N[:,-1]=s
    N=N.reshape(-1,3); N/=np.linalg.norm(N,axis=1,keepdims=True)+1e-9; J=np.zeros((len(p),4),int); J[:,0]=MAIN.index(w); W=np.zeros((len(p),4)); W[:,0]=1
    return dict(P=p,N=N,uv=uv.reshape(-1,2),J=J,W=W,tri=T,cloth=np.ones(len(p)))
def cells(o,x0,y0,w,h): # a pattern cell of the atlas, in texels; its mates lie a whole number of cells away
    e=.75; o['uv']=np.stack([(x0+e+o['uv'][:,0]*(w-2*e))/(S*4),1-(y0+h-e-o['uv'][:,1]*(h-2*e))/(S*RW)],1); return o
def eyes(im): # softer whites, brown eyes
    a=np.asarray(im).astype(float).copy(); h=a.shape[0]; r,g,b=a[...,0],a[...,1],a[...,2]; l=(r+g+b)/3; m=(np.maximum(np.maximum(r,g),b)-np.minimum(np.minimum(r,g),b)); w=(l>150)&(m<40); a[...,:3]=np.where(w[...,None],a[...,:3]*[.74,.70,.66],a[...,:3]); bl=b>r+12; q=l[...,None]*np.array([.95,.62,.42]); a[...,:3]=np.where(bl[...,None],q,a[...,:3]); return Image.fromarray(np.clip(a,0,255).astype('uint8'))
used[13]=used[14]=used[15]=used[28]=used[29]=used[30]=1
for i in range(8): A.paste(Om.kumma(i),(1024+i%4*256,1536+i//4*256)); A.paste(Om.massar(i),(i%4*256,7*S+i//4*256))
A.paste(Om.trims(),(1024,7*S)); A.paste(Om.silver(),(1536,7*S)); used[31]=1
grids=lambda w: [[w*(i%4)/(S*4),-w*(i//4)/(S*RW)] for i in range(8)]
TRIMS=[[0,-64*i/(S*RW)] for i in range(8)]
fr=np.asarray(tex('Female_Adult_06','opacity').resize((512,128),Image.LANCZOS)).astype(float).copy(); fr[...,:3]=np.clip(fr[...,:3]*np.array([1,1,1])*(243/fr[...,:3][fr[...,3]>120].mean()),0,252); A.paste(Image.fromarray(fr.astype('uint8')),(512,1536)); A.paste(tex('Female_Adult_09','opacity').resize((384,384),Image.LANCZOS),(512,1664)); 
f06=(0,0,512,128); f09=(0,128,384,384)
def body(n,k,f=white,part='body',fx=None): slot(n,part,k,fx=fx); o=dye(take(n,[part]),n,part,f); o['uv']=place(o['uv'],k); return curl(o)
def even(im,g=.8): # take the painted shadow of the missing headscarf off the white cloth
    from scipy import ndimage as ni
    a=np.asarray(im).astype(float).copy(); r=a.shape[0]/512; c=a[...,:3]; l=c.mean(2); m=((c.max(2)-c.min(2)<40)&(l>70)).astype(float); lo=ni.gaussian_filter(l*m,16*r)/(ni.gaussian_filter(m,16*r)+1e-3); t=np.percentile(l[m>0],72); k=np.clip(t/np.maximum(lo,40),.8,2)**g; a[...,:3]=np.where(m[...,None]>0,np.clip(c*k[...,None],0,236),c); return Image.fromarray(a.astype('uint8'))
def loops(o):
    """open edges of a mesh, as rings of points"""
    k={}; w=np.array([k.setdefault(tuple(p),len(k)) for p in np.round(o['P'],4)]); T=w[o['tri']]; T=T[(T[:,0]!=T[:,1])&(T[:,1]!=T[:,2])&(T[:,0]!=T[:,2])]; E={(t[a],t[b]) for t in T for a,b in((0,1),(1,2),(2,0))}; B={a:b for a,b in E if (b,a) not in E}; pos={v:p for p,v in k.items()}; seen=set(); out=[]
    for a in list(B):
        l=[]
        while a in B and a not in seen: seen.add(a); l.append(a); a=B[a]
        if l: out.append(np.array([pos[i] for i in l]))
    return out
def cut(o,y,up,free):
    """the part of a body above (or below) a level, sliced clean through the triangles; free: triangles that are not cut at all (the arms)"""
    P=o['P']; s=1 if up else -1; keep=[]; new=[]; base=len(P); memo={}
    def mid(a,b):
        k=(min(a,b),max(a,b))
        if k not in memo: memo[k]=base+len(new); new.append((k[0],k[1],(y-P[k[0],1])/(P[k[1],1]-P[k[0],1])))
        return memo[k]
    for t,fr in zip(o['tri'],free):
        if fr: keep+= [t] if up else []; continue
        i=[s*(P[v,1]-y)>0 for v in t]; n=sum(i)
        if n==3: keep.append(t)
        elif n==1: k=i.index(True); a,b,c=t[k],t[(k+1)%3],t[(k+2)%3]; keep.append([a,mid(a,b),mid(a,c)])
        elif n==2: k=i.index(False); a,b,c=t[k],t[(k+1)%3],t[(k+2)%3]; p,q=mid(a,b),mid(a,c); keep+=[[p,b,c],[p,c,q]]
    A=np.array([n[0] for n in new]); B=np.array([n[1] for n in new]); q=np.array([n[2] for n in new])[:,None]; r=dict(o); nj=len(o['names']); F=np.zeros((len(A),nj))
    for c in range(4): np.add.at(F,(np.arange(len(A)),o['J'][A,c]),o['W'][A,c]*(1-q[:,0])); np.add.at(F,(np.arange(len(A)),o['J'][B,c]),o['W'][B,c]*q[:,0])
    j=np.argsort(-F,1)[:,:4]; w=np.take_along_axis(F,j,1); r['J']=np.concatenate([o['J'],j]); r['W']=np.concatenate([o['W'],w/w.sum(1,keepdims=True)])
    for k in('P','N','uv','cloth','skin'): r[k]=np.concatenate([o[k],o[k][A]*(1-(q if o[k].ndim>1 else q[:,0]))+o[k][B]*(q if o[k].ndim>1 else q[:,0])])
    t=np.array(keep); v,inv=np.unique(t,return_inverse=True)
    for k in('P','N','uv','J','W','cloth','skin'): r[k]=r[k][v]
    r['tri']=inv.reshape(-1,3); r['ring']=np.where(np.abs(r['P'][:,1]-y)<1e-5)[0]; return r
def robeP(y=1.10):
    """a dishdasha: collar, shoulders, back and sleeves of the long shirt, and from the waist down the skirt and shoes of the robe, fitted to it"""
    from scipy.spatial import cKDTree
    A=marked('Male_Adult_15',21,cream); B=marked('Male_Adult_21',0,cream); arm=np.array([any(x in b for x in('Arm','Forearm','Hand','Finger')) for b in A['names']])
    limb=lambda o:((o['W']*arm[o['J']]).sum(1)>.5)[o['tri']].any(1)
    top=cut(A,y-.012,1,limb(A)); low=cut(B,y,0,limb(B)); C=cut(A,y,1,limb(A)); ang=lambda p:np.arctan2(p[:,0],p[:,2])
    def radius(P):
        a=ang(P); r=np.hypot(P[:,0],P[:,2]); g=np.linspace(-np.pi,np.pi,49); return lambda t:np.interp(t,g,np.array([r[np.argsort(np.abs(np.angle(np.exp(1j*(a-x)))))[:3]].max() for x in g]))
    ra,rb=radius(C['P'][C['ring']]),radius(low['P'][low['ring']]); P=low['P']; t=ang(P); d=np.clip((y-P[:,1])/.30,0,1); f=1-d*d*(3-2*d); k=1+f*(ra(t)/rb(t)-1); P[:,0]*=k; P[:,2]*=k; low['P']=P-low['N']*(f**8*.0015)[:,None]
    kd=cKDTree(C['P'][C['ring']]); _,i=kd.query(low['P']); src=C['ring'][i]; g=f**3; n=low['N']*(1-g[:,None])+C['N'][src]*g[:,None]; low['N']=n/np.linalg.norm(n,axis=1,keepdims=True)
    nj=len(A['names']); F=np.zeros((len(P),nj)); r=np.arange(len(P))
    for c in range(4): np.add.at(F,(r,low['J'][:,c]),low['W'][:,c]*(1-g)); np.add.at(F,(r,C['J'][src,c]),C['W'][src,c]*g)
    j=np.argsort(-F,1)[:,:4]; w=np.take_along_axis(F,j,1); low['J']=j; low['W']=w/w.sum(1,keepdims=True); o=join([top,low]); o['names']=A['names']; o['rest']=A['rest']; o['par']=A['par']; return curl(o),A['info']
def tidy(o):
    """cloth and skin belong to whole triangles, not to points: no dye running on to a wrist, and no stray undyed scrap in the middle of a shirt"""
    from scipy.sparse.csgraph import connected_components as cc; from scipy.sparse import coo_matrix
    k={}; w=np.array([k.setdefault(tuple(p),len(k)) for p in np.round(o['P'],4)]); T=w[o['tri']]; m=np.stack([(o[x][o['tri']]>.5).sum(1)>1 for x in('cloth','skin')],1); E={}
    for i,t in enumerate(T):
        for a,b in((0,1),(1,2),(2,0)): E.setdefault((min(t[a],t[b]),max(t[a],t[b])),[]).append(i)
    pr=np.array([(x[0],x[1]) for x in E.values() if len(x)==2])
    for c in(0,1):
        e=pr[m[pr[:,0],c]==m[pr[:,1],c]]; lab=cc(coo_matrix((np.ones(len(e)),(e[:,0],e[:,1])),shape=(len(T),)*2),directed=False)[1]; size=np.bincount(lab)
        for i in np.where(size<14)[0]:
            I=lab==i; nb=pr[I[pr[:,0]]!=I[pr[:,1]]]
            if len(nb)>=3: m[I,c]=~m[I,c]
    key=o['tri']*4+(m[:,0]*2+m[:,1])[:,None]; u,inv=np.unique(key,return_inverse=True); v=u//4
    for x in o:
        if isinstance(o[x],np.ndarray) and x not in('tri','rest','par') and len(o[x])==len(w): o[x]=o[x][v]
    o['tri']=inv.reshape(-1,3); o['cloth']=(u//2%2).astype(float); o['skin']=(u%2).astype(float); return o
def skull(o,n='Male_Adult_15',k=2): # the scalp that was cut away with this man's own cap: another man's, a hair smaller, so it only shows through where there was a hole
    h=take(n,['head'],lambda d,t:~isCap(d,t)&(d['P'][t][:,:,1].mean(1)>1.60)&(d['P'][t][:,:,2].mean(1)<np.where(d['P'][t][:,:,1].mean(1)>1.69,.066,.012))&(np.abs(d['P'][t][:,:,0]).max(1)<.092)); slot(n,'head',k); c=np.array([0,1.70,.02]); h['P']=c+(h['P']-c)*[.975,.99,.98]; h['skin']=np.ones(len(h['P'])); h['uv']=place(h['uv'],k); return join([o,curl(h)])
def flat(o,y=1.772): # hair pressed down by the cap
    v=o['P'][:,1]; o['P'][:,1]=np.where(v>y,y+(v-y)*.15,v); return o
def head(n,k,sel=None,f=None,fx=None):
    slot(n,'head',k,fx=fx); o=take(n,['head'],sel)
    if f: dye(o,n,'head',f)
    o['uv']=place(o['uv'],k); return curl(o)
none=lambda l,s,o:l<0; dark=lambda l,s,o:(l<95)&(s<30)&(o['P'][:,1]>.09)
noskull=lambda top:(lambda d,t:~((d['P'][t].mean(1)[:,1]>top)))
scale=lambda im:im
isle=lambda o:__import__('scipy.sparse.csgraph',fromlist=['x']).connected_components(__import__('scipy.sparse',fromlist=['x']).coo_matrix((np.ones(o['tri'].size),(o['tri'].ravel(),o['tri'][:,[1,2,0]].ravel())),shape=(len(o['P']),)*2),directed=False)[1]
def skinOf(o,n,part):
    """how much of each point is bare skin: by where it hangs and by its colour"""
    a=whiten(tex(n,part),0); u=np.clip((o['uv'][:,0]*255).astype(int),1,254); v=np.clip(((1-o['uv'][:,1])*255).astype(int),1,254); c=np.mean([a[v+i,u+j] for i in(-1,0,1) for j in(-1,0,1)],0); return c
lin=lambda c:np.where(np.asarray(c)/255<=.04045,np.asarray(c)/255/12.92,((np.asarray(c)/255+.055)/1.055)**2.4)
def raw(n,part,k,sel=None,box=None):
    """a piece of one avatar, welded, with texture space still its own (own) and placed in the atlas (uv)"""
    from fbx_weld import weld
    o=weld(take(n,[part],sel)); return o
def wrap(o,names,rest,par): o['names']=names; o['rest']=rest; o['par']=par; return o
def marked(n,k,cloth,fx=None):
    slot(n,'body',k,fx=fx); o=take(n,['body']); c=skinOf(o,n,'body'); nm=o['names']; hj=np.array([('Hand' in b or 'Finger' in b or ('Forearm' in b and n!='Female_Adult_05') or b in('Neck','Head') or (n=='Female_Adult_10' and ('Foot' in b or 'Toe' in b))) for b in nm]); h=(o['W']*hj[o['J']]).sum(1); sk=(c[:,0]-c[:,2]>38)&(c[:,0]>120)&(h>.5) if n!='Female_Adult_06' else (c[:,0]-c[:,2]>38)&(c[:,2]>85)&(h>.5)
    o['skin']=np.where(sk,1.,0.); o['cloth']=np.where(cloth(c,o)&~sk,1.,0.); t=lin(np.median(c[sk],0)) if sk.sum()>20 else [.45,.26,.18]; L=lin(c)@[.2126,.7152,.0722]; m=o['cloth']>0; lum=float(np.mean(L[m])) if m.any() else 1
    o['uv']=place(o['uv'],k); o['info']=dict(tone=[round(float(x),4) for x in t],lum=round(lum,4)); return o
def sandals(o,i):
    """leather sandals in place of the town shoes this body came with"""
    g=np.array(['Foot' in b or 'Toe' in b for b in ALL]); w=(o['W']*g[o['J']]).sum(1); t=o['tri']; sh=(w[t]>.5).all(1); print('shoes',sh.sum(),'hem',o['P'][np.unique(t[~sh])][:,1].min()); v,inv=np.unique(t[~sh],return_inverse=True); q={k:o[k][v] for k in('P','N','uv','J','W','cloth','skin')}; q['tri']=inv.reshape(-1,3)
    f=marked('Female_Adult_10',5,noc); f.pop('info'); f=curl(f); w=(f['W']*g[f['J']]).sum(1); t=f['tri']; y=f['P'][t][:,:,1]; k=(w[t]>.9).all(1)|((f['skin'][t]>.5).all(1)&(y.max(1)<.3)); v,inv=np.unique(t[k],return_inverse=True); f={x:f[x][v] for x in('P','N','uv','J','W','cloth','skin')}; f['tri']=inv.reshape(-1,3); print('sandals',k.sum(),f['P'][:,1].max(),'skin',f['skin'].mean())
    for s,m in(('L',f['P'][:,0]>0),('R',f['P'][:,0]<=0)): a,b=BIND['f'][s+'Foot'][:3,3],BIND['m'][s+'Foot'][:3,3]; p=f['P'][m]; f['P'][m]=np.stack([b[0]+(p[:,0]-a[0])*1.07,p[:,1]*1.02,b[2]+(p[:,2]-a[2])*1.08],1)
    return join([q,f]),i
def bodyP(n,k,cloth,fx=None): o=marked(n,k,cloth,fx); i=o.pop('info'); return tidy(curl(o)),i
def height(n,ax=1): # how high on the body each texel of its picture lies (or how far across, or forward)
    d=take(n,['body']); H=np.full((S,S),9.)
    for t in d['tri']:
        p=np.stack([d['uv'][t][:,0]*S,(1-d['uv'][t][:,1])*S],1); lo=np.maximum(0,np.floor(p.min(0)-2)).astype(int); hi=np.minimum(S,np.ceil(p.max(0)+2)).astype(int); M=np.array([p[1]-p[0],p[2]-p[0]]).T
        if abs(np.linalg.det(M))<1e-9 or (hi<=lo).any(): continue
        x,y=np.meshgrid(np.arange(lo[0],hi[0]),np.arange(lo[1],hi[1])); q=np.linalg.inv(M)@(np.stack([x+.5,y+.5],-1).reshape(-1,2)-p[0]).T; ok=(q.min(0)>-.25)&(q.sum(0)<1.25); Y=d['P'][t][:,ax]; H[y.ravel()[ok],x.ravel()[ok]]=Y[0]+q[0,ok]*(Y[1]-Y[0])+q[1,ok]*(Y[2]-Y[0])
    return H
def hang(n,k,seed,**o): # the folds of one garment, kept for its square of the atlas
    pr=o.pop('pr',None); d=take(n,[o.pop('part','body')]); h=Fo.Hang(d,d['uv'],d['tri'],S,seed,**o); RISE[k]=h.slope(); q=h.shade(); return q*pr(h.P) if pr else q
def linen(n,k,seed): # one even cotton, not quite white, in which only the folds and the thread show
    def f(im):
        a=np.asarray(im).astype(float).copy(); c=a[...,:3]; m=(c.min(2)>95)&(c.max(2)-c.min(2)<46); q=hang(n,k,seed,neck=1.52,foot=.09); r=np.random.RandomState(seed); q=q*(1+r.normal(0,.010,(S,S))); a[...,:3]=np.where(m[...,None],np.clip(q[...,None]*[218,214,206],0,240),c); return Image.fromarray(a.astype('uint8'))
    return f
def draped(n,k,seed,g=1.,then=None,**o):
    def f(im):
        im=then(im) if then else im; a=np.asarray(im).astype(float).copy(); q=hang(n,k,seed,**o)**g; a[...,:3]=np.clip(a[...,:3]*q[...,None],0,255); return Image.fromarray(a.astype('uint8'))
    return f
def loose(o): # sleeves cut straight and wide, open at the wrist; the skirt falls in a few slow waves
    ss=Fo.ss; P=o['P']; c=o['cloth']>.5; n=P.copy()
    for s in 'LR':
        A,E,W=[BIND['m'][s+b][:3,3] for b in('UpperArm','Forearm','Hand')]; D=np.zeros(len(P)); ids=[ALL.index(s+b) for b in('UpperArm','Forearm','Hand')]
        for k in range(4): D+=o['W'][:,k]*np.isin(o['J'][:,k],ids)
        a1=(E-A)/np.linalg.norm(E-A); L=np.linalg.norm(W-E); a2=(W-E)/L; t2=(P-E)@a2; lo=t2>0; q=np.where(lo[:,None],E+a2*t2[:,None],A+a1*((P-A)@a1)[:,None]); u=np.clip(np.where(lo,1+t2/L,((P-A)@a1)/np.linalg.norm(E-A)),0,2); k=(.05*ss(.3,1,u)+.20*ss(.9,1.75,u))*ss(.6,.95,D)*c; n+=(P-q)*k[:,None]; n[:,1]-=.012*k/.25*(D>.6)*c # it hangs, so the slack is below the arm
    y=P[:,1]; th=np.arctan2(P[:,0],P[:,2]); f=ss(1.05,.25,y) if False else 1-ss(.25,1.05,y); w=(.0065*np.sin(5*th+.6)+.0055*np.sin(8*th+2.1)+.004*np.sin(13*th+.4))*f*c*(y<1.06); r=np.hypot(P[:,0],P[:,2])+1e-6; n[:,0]+=P[:,0]/r*w; n[:,2]+=P[:,2]/r*w; o['P']=n
def grey(im): # the jacket's own pink out of its cloth, so no thread of it shows beside a dyed one
    a=np.asarray(im).astype(float).copy(); y,x=np.mgrid[0:S,0:S]/S; m=(a[...,0]>a[...,2]+8)&(y>.215)&(a[...,0]>70)&~((y>.51)&((x<.29)|(x>.71))); a[...,:3]=np.where(m[...,None],(a[...,:3]@[.2126,.7152,.0722])[...,None],a[...,:3]); return Image.fromarray(a.astype('uint8'))
def headP(n,k,sel=None,scarf=None,ops=None):
    slot(n,'head',k); o=take(n,['head'],sel); c=skinOf(o,n,'head'); o['cloth']=np.where(scarf(c,o),1.,0.) if scarf else np.zeros(len(c)); o['skin']=1-o['cloth']
    mk=marks(n); cc=c[(np.abs(o['P'][:,0])>.012)&(np.abs(o['P'][:,0])<.055)&(o['P'][:,2]>.03)&(o['P'][:,1]>mk['y'][2]-.05)&(o['P'][:,1]<mk['y'][2]-.016)&(c[:,0]>c[:,2]+16)&(c[:,0]>60)]; t=lin(np.median(cc,0)); L=lin(c)@[.2126,.7152,.0722]; m=o['cloth']>0
    q=o['uv'].copy(); o['uv']=place(o['uv'],k); o=curl(o); ps=[o]
    if ops: e=op(n,*ops); e['skin']=np.zeros(len(e['P'])); e['cloth']=np.ones(len(e['P']))*(n=='Female_Adult_06'); ps.append(e)
    return join(ps),dict(tone=[round(float(x),4) for x in t],lum=round(float(L[m].mean()),4) if m.any() else 1)
def plain(o,lum=1.): o=dict(o); o['skin']=np.zeros(len(o['P'])); o['cloth']=np.zeros(len(o['P'])); return o,dict(tone=[.4,.25,.17],lum=lum)
OPS={'Female_Adult_06':(13,(0,0,512,128)),'Female_Adult_09':(13,(0,128,384,384)),'Female_Adult_05':(27,(0,0,384,384))}
def op(n,sel=None): k,box=OPS[n]; o=take(n,['opacity'],sel); o['uv']=place(o['uv'],k,box); return curl(o)
used[27]=1; A.paste(tex('Female_Adult_05','opacity').resize((384,384),Image.LANCZOS),(3*S,6*S))
used[26]=1
def isle_uv(o):
    from scipy.sparse.csgraph import connected_components as cc; from scipy.sparse import coo_matrix
    kk={}; r=np.array([kk.setdefault(x,len(kk)) for x in map(tuple,np.concatenate([np.round(o['P']*1e4),np.round(o['uv']*4e3)],1).astype(int))]); t=r[o['tri']]; e=np.concatenate([t[:,[0,1]],t[:,[1,2]]]); return cc(coo_matrix((np.ones(len(e)),(e[:,0],e[:,1])),shape=(len(kk),)*2),directed=False)[1][r]
def marks(n):
    """eyes, mouth and chin of a head, in metres"""
    o=take(n,['head']); w=isle_uv(o); E=[]
    for i in np.unique(w):
        m=w==i; uv=o['uv'][m].mean(0); 
        q=o['P'][m]; c0=(q.min(0)+q.max(0))/2
        if .1<uv[0]<.4 and uv[1]<.36 and m.sum()>20 and .02<abs(c0[0])<.045 and 1.58<c0[1]<1.72 and np.ptp(q,axis=0).max()<.045: E.append(c0) # the eyeballs share the eye picture
    E=np.array(E); eye=E[np.abs(E[:,0])>.015]; f=w[np.argmin(((o['P']-[0,eye[:,1].mean()-.03,.10])**2).sum(1))]; P=o['P'][w==f]; mid=P[(np.abs(P[:,0])<.012)&(P[:,2]>.02)]; chin=mid[mid[:,1]<eye[:,1].mean()-.08]; chin=chin if len(chin) else mid[np.argsort(mid[:,1])[:3]]; ch=chin[np.argmax(chin[:,2]-.6*np.abs(chin[:,1]-(eye[:,1].mean()-.115)))]; nose=mid[np.argmax(mid[:,2])]; r=dict(ex=float(np.abs(eye[:,0]).mean()),y=[float(ch[1]),float(nose[1]),float(eye[:,1].mean())],z=float(nose[2])); print(n,r); return r
allc=lambda c,o:np.ones(len(c),bool); noc=lambda c,o:np.zeros(len(c),bool); top=lambda y,x=.9:(lambda c,o:(o['P'][:,1]>y))
arms=lambda o:(o['W']*np.array([('Arm' in b or 'Forearm' in b or 'Clavicle' in b or 'Spine' in b) for b in o['names']])[o['J']]).sum(1)>.5
def cap17(d,t): u=d['uv'][t].mean(1); v=1-u[:,1]; return ~(((v<.28)&(u[:,0]<.31)&(u[:,0]>.0))|((v<.28)&(u[:,0]>.665))|((v>.66)&(u[:,0]>.26))|((v>.72)&(u[:,0]>.19)))
cream=lambda c,o:(c.min(1)>95)
shirt=lambda c,o:((c.max(1)>105)|((c.max(1)>60)&(o['P'][:,1]>1.42)))&(c[:,2]>=c[:,0]-8)
polo=lambda c,o:(o['P'][:,1]>.93)&(c.max(1)-c.min(1)<45)&~((o['uv'][:,1]>.57)&(np.abs(o['uv'][:,0]-.5)>.2)) # the last part: the trousers' corner of the picture
slot('Female_Adult_10','body',5,fx=draped('Female_Adult_10',5,41,1.6,neck=1.45,foot=.09,skirt=1.25,waist=1.15)); slot('Male_Adult_21','body',0,fx=linen('Male_Adult_21',0,3)); slot('Male_Adult_15','body',21,fx=linen('Male_Adult_15',21,3)); slot('Female_Adult_10','head',6,fx=draped('Female_Adult_10',6,71,1.5,part='head',kind='shawl')); slot('Female_Adult_06','head',8,fx=draped('Female_Adult_06',8,83,1.1,part='head',kind='shawl',pr=Om.lihaf)); R0=sandals(*robeP()); loose(R0[0]); Om.collarless(R0[0]); R0[1]['lum']=.67
BODY=[('robe',1)+(tidy(R0[0]),R0[1]),('kameez',1)+(lambda o,i:(o,dict(i,lum=.67)))(*bodyP('Male_Adult_15',21,cream)),('shirt',1)+bodyP('Male_Adult_08',22,shirt),('polo',1)+bodyP('Male_Adult_14',9,polo),
 ('abaya',0)+bodyP('Female_Adult_10',5,noc),('dress',0)+bodyP('Female_Adult_06',7,lambda c,o:(o['P'][:,1]>.085)|((c.max(1)>62)&(c.max(1)<118)&(o['P'][:,1]>.03)),draped('Female_Adult_06',7,57,1.2,neck=1.45,foot=.34,skirt=1.2,waist=1.15,pr=Om.printed)),('cardigan',0)+bodyP('Female_Adult_09',11,noc),('jacket',0)+bodyP('Female_Adult_05',24,lambda c,o:(c[:,0]>85)&(c[:,0]>c[:,2]-6)&(o['P'][:,1]>.8),grey)]
HEAD=[('bearded',1)+headP('Male_Adult_15',2,lambda d,t:~isCap(d,t)),('dark',1)+headP('Male_Adult_12',3),('young',1)+headP('Business_Male_05',4),('bald',1)+headP('Male_Adult_14',10),
 ('grey',1)+headP('Male_Adult_05',16),('goatee',1)+headP('Male_Adult_17',17,cap17),('stubble',1)+headP('Male_Adult_04',18),('tan',1)+headP('Male_Adult_07',19),('slim',1)+headP('Male_Adult_10',20),('old',1)+headP('Male_Adult_03',23),
 ('hood',0)+headP('Female_Adult_10',6),('scarf',0)+headP('Female_Adult_06',8,None,lambda c,o:(c.max(1)>150)&(c.max(1)-c.min(1)<26),(lambda d,t:d['P'][t].mean(1)[:,1]<1.45,)),('bun',0)+headP('Female_Adult_09',12,None,None,(None,)),('bob',0)+headP('Female_Adult_05',25,None,None,(None,))]
HEAD=[(a,b,skull(o) if a=='goatee' else o,i) for a,b,o,i in HEAD]
CAPS=[('kumma',1)+plain(cells(Om.cap(grid),1024,1536,256,256)),('mussar',1)+plain(cells(Om.wound(grid,join),0,7*S,256,256))]
def sew(o,parts):
    """braid is its own colour, whatever the cloth is dyed; which braid is each person's own (see kinds)"""
    for p in parts: v=p['uv'][:,1].copy(); p.setdefault('silk',0); cells(p,1024,7*S+(40 if p['silk'] else 0),512,24 if p['silk'] else 40); del p['silk']; p['cloth']=np.zeros(len(p['P'])); p['skin']=np.zeros(len(p['P']))
    n=len(o['P']); q=join([o]+parts); q['trim']=np.r_[np.zeros(n),np.ones(len(q['P'])-n)]; return q
def arms(g): return [(BIND[g][s+'Forearm'][:3,3],BIND[g][s+'Hand'][:3,3]) for s in 'LR']
def roomy(o,slim=.35,share=.05):
    """a long shirt over trousers: the shirt hangs from the thighs, each side with its own leg, and the legs are slimmer where it hides them, so a knee never comes through it"""
    from scipy.sparse.csgraph import connected_components as cc; from scipy.sparse import coo_matrix
    ss=lambda a,b,x: (lambda t: t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1)); o=dict(o); P=o['P'].copy(); y=P[:,1].copy(); w=np.unique(np.c_[np.round(P,4),np.round(o['uv'],4)],axis=0,return_inverse=True)[1].ravel(); t=w[o['tri']]; n=w.max()+1
    lab=cc(coo_matrix((np.ones(len(t)*2),(np.r_[t[:,0],t[:,1]],np.r_[t[:,1],t[:,2]])),(n,n)),directed=False)[1][w]; D=np.zeros((len(P),len(ALL))); np.add.at(D,(np.arange(len(P))[:,None],o['J']),o['W'])
    gone=np.zeros(len(P),bool)
    for i in range(lab.max()+1):
        m=lab==i; a,b=y[m].min(),y[m].max()
        if a<.1 and b>.8: # a trouser leg
            s='L' if P[m,0].mean()>0 else 'R'; A,B,F=[BIND['f'][s+k][:3,3] for k in('Thigh','Calf','Foot')]; u=np.clip((A[1]-y)/(A[1]-B[1]),0,1)[:,None]; v=np.clip((B[1]-y)/(B[1]-F[1]),0,1)[:,None]; ax=A+(B-A)*u+(F-B)*v
            k=slim*ss(.40,.50,y)*(1-ss(.80,.89,y)); q=ax+(P-ax)*(1-k)[:,None]; q[:,1]=y; P[m]=q[m]
        elif .2<a<.42 and b>.8: # the shirt and its lining
            side=ss(-share,share,P[:,0]); T=np.zeros_like(D); c=(1-ss(.30,.56,y))*(.95-.35*ss(-.08,.04,P[:,2])) # a bent knee lifts the hem behind and lets it drop in front
            for s,h in(('L',side),('R',1-side)): T[:,ALL.index(s+'Thigh')]=h*(1-c); T[:,ALL.index(s+'Calf')]=h*c
            if (o['N'][m][:,[0,2]]*P[m][:,[0,2]]).sum()<0: gone|=m # its lining is not needed: the cloth is drawn from both sides
            k=((1-ss(.80,.93,y))*m)[:,None]; D=D*(1-k)+T*k
    J=np.argsort(-D,1,kind='stable')[:,:4]; W=np.take_along_axis(D,J,1); o.update(P=P,J=J,W=W/W.sum(1,keepdims=True)); T=o['tri'][~gone[o['tri']].any(1)]; v,inv=np.unique(T,return_inverse=True)
    for x in o:
        if isinstance(o[x],np.ndarray) and x not in('tri','rest','par') and len(o[x])==len(P): o[x]=o[x][v]
    o['tri']=inv.reshape(-1,3); return o
def longer(o,k=1.17): # her dress comes down past the middle of the shin
    from scipy.sparse.csgraph import connected_components as cc; from scipy.sparse import coo_matrix
    P=o['P']; w=np.unique(np.c_[np.round(P,4),np.round(o['uv'],4)],axis=0,return_inverse=True)[1].ravel(); t=w[o['tri']]; n=w.max()+1; lab=cc(coo_matrix((np.ones(len(t)*2),(np.r_[t[:,0],t[:,1]],np.r_[t[:,1],t[:,2]])),(n,n)),directed=False)[1][w]
    for i in range(lab.max()+1):
        m=lab==i; a,b=P[m,1].min(),P[m,1].max()
        if .3<a<.42 and b>.8: y=P[m,1]; P[m,1]=np.where(y<.95,.95-(.95-y)*k,y)
    return o
def dressed(b):
    name,male,o,inf=b
    if name=='dress': y=o['P'][:,1]; m=(o['cloth']>.5)&(np.hypot(o['P'][:,0]*.9,o['P'][:,2])<9); o=longer(o)
    o=roomy(o) if name=='dress' else o; C=Om.Cloth(o)
    if name=='robe': t=Om.furakha(C,grid,-.026,1.5035); t['silk']=1; o=sew(o,[Om.neckband(C,grid),Om.slit(C,grid,1.5045,1.372),t]+[Om.cuff(C,grid,*a) for a in arms('m')])
    elif name=='abaya': o=sew(o,[Om.cuff(C,grid,*a,wide=.040) for a in arms('f')])
    elif name=='dress': o=sew(o,[Om.cuff(C,grid,*a,wide=.045) for a in arms('f')]+[Om.hem(C,grid,.050)]+[Om.cuff(C,grid,BIND['f'][s+'Calf'][:3,3],BIND['f'][s+'Foot'][:3,3],wide=.035,drop=.006) for s in 'LR'])
    return name,male,o,dict(inf,kinds=TRIMS) if 'trim' in o else inf
KH=Om.khanjar(Om.Cloth(BODY[0][2]),grid,join); CAPS.append(('khanjar',1)+plain(cells(KH,1536,7*S,512,512)))
BODY=[dressed(b) for b in BODY]; [i.update(kinds=grids(256)) for *_,i in CAPS[:2]]
# ---- other faces for the two covered heads: the painted face of another avatar laid over the same features
def faces(n,k,srcs,at):
    import types
    from scipy.spatial import cKDTree
    d=take(n,['head']); w=isle_uv(d); f=np.argmin(((d['P']-[0,1.58,.10])**2).sum(1)); I=w==w[f]; t=d['tri'][I[d['tri'][:,0]]]; u0=np.floor(d['uv'][I].min(0)*S)-2; u1=np.ceil(d['uv'][I].max(0)*S)+2; W_,H_=(u1-u0).astype(int); u0=u0.astype(int); u1=u1.astype(int)
    pos=np.full((H_,W_,3),np.nan) # where on the head each texel lies
    for tr in t:
        p=d['uv'][tr]*S-u0; lo=np.floor(p.min(0)-1).astype(int); hi=np.ceil(p.max(0)+1).astype(int); x,y=np.meshgrid(np.arange(max(0,lo[0]),min(W_,hi[0])),np.arange(max(0,lo[1]),min(H_,hi[1]))); q=np.stack([x+.5,y+.5],-1).reshape(-1,2); M=np.array([p[1]-p[0],p[2]-p[0]]).T; dt=np.linalg.det(M)
        if abs(dt)<1e-9: continue
        b=(np.linalg.inv(M)@(q-p[0]).T).T; ok=(b.min(1)>-.12)&(b.sum(1)<1.12); P3=d['P'][tr]; v=P3[0]+b[ok,:1]*(P3[1]-P3[0])+b[ok,1:]*(P3[2]-P3[0]); pos[y.reshape(-1)[ok],x.reshape(-1)[ok]]=v
    base=np.asarray(tex(n,'head').convert('RGB').resize((S,S),Image.LANCZOS),float); ent=marks(n); out=[]
    for j,s in enumerate(srcs):
        g=take(s,['head']); gm=marks(s); wi=isle_uv(g); fi=np.argmin(((g['P']-[0,1.58,.10])**2).sum(1)); T=g['tri'][wi[g['tri'][:,0]]==wi[fi]]; B=np.array([(a,b,1-a-b) for a in np.linspace(0,1,9) for b in np.linspace(0,1-a,max(1,round((1-a)*8)+1))]); pp=np.einsum('kc,tcd->tkd',B,g['P'][T]).reshape(-1,3); uu=np.einsum('kc,tcd->tkd',B,g['uv'][T]).reshape(-1,2); kd=cKDTree(pp)
        v=pos[~np.isnan(pos[...,0])]; m=np.empty_like(v); m[:,0]=v[:,0]*gm['ex']/ent['ex']; ys=np.array(ent['y']); yt=np.array(gm['y']); m[:,1]=np.interp(v[:,1],ys,yt); lo=v[:,1]<ys[0]; hi=v[:,1]>ys[-1]; m[lo,1]=v[lo,1]+yt[0]-ys[0]; m[hi,1]=v[hi,1]+yt[-1]-ys[-1]; m[:,2]=v[:,2]+gm['z']-ent['z']
        dd,ix=kd.query(m,k=3); w3=1/(dd+1e-4); uvs=(uu[ix]*w3[...,None]).sum(1)/w3.sum(1)[:,None]; near=np.abs(uu[ix]-uu[ix[:,:1]]).max((1,2))<.03; uvs=np.where(near[:,None],uvs,uu[ix[:,0]]); src=np.asarray(tex(s,'head').convert('RGB').resize((1024,1024),Image.LANCZOS),float); from scipy import ndimage as ni
        col=np.stack([ni.map_coordinates(src[...,c],[(1-uvs[:,1])*1024-.5,uvs[:,0]*1024-.5],order=1,mode='nearest') for c in range(3)],1); im=np.zeros((H_,W_,3)); mk=~np.isnan(pos[...,0]); im[mk]=col; ik=ni.distance_transform_edt(~mk,return_distances=False,return_indices=True); im=im[ik[0],ik[1]]
        ox,oy=at[j]; A.paste(Image.fromarray(np.clip(im[::-1],0,255).astype('uint8')).convert('RGBA'),(26%4*S+ox,26//4*S+oy)); X0=k%4*S+u0[0]; Y0=k//4*S+(S-u1[1]); cx=col[(np.abs(v[:,0])>.02)&(np.abs(v[:,0])<.05)&(np.abs(v[:,1]-ent['y'][1])<.03)]
        out.append(dict(du=round((26%4*S+ox-X0)/(S*4),6),dv=round(-(26//4*S+oy-Y0)/(S*RW),6),tone=[round(float(x),4) for x in lin(np.median(cx,0))])); print('face',n,s,W_,H_,ox,oy)
    return I,out
VAR={'hood':('Female_Adult_10',6,['Business_Female_01','Female_Adult_11'],[(0,0),(0,256)]),'scarf':('Female_Adult_06',8,['Female_Adult_05','Business_Female_01'],[(216,0),(216,256)])}
def worked(i): # thread stands up from the ground it is sewn on; a wound cloth lies in pleats
    from scipy import ndimage as ni
    x0,y0=i%4*S,i//4*S; g=np.asarray(A.crop((x0,y0,x0+S,y0+S)).convert('L'),float)
    if i in(14,15): h=ni.gaussian_filter(np.clip((205-g)/90,0,1),.8)*.00055
    else:
        v=(S-1-np.arange(S))%256/256; u=np.arange(S)%256/256; U,V=np.meshgrid(u,v); r=np.random.RandomState(i); h=0
        for f,a in((9,1.),(14,.6),(5,.8)): h=h+a*(1-np.abs(np.sin(np.pi*(V*f+.35*np.sin(U*3.1+f)+.12*np.sin(U*9+f*2)+r.uniform()))))**1.6
        h=h*.0010; q=np.clip(.80+.24*(h/.0010)/1.3,.78,1.06); b=np.asarray(A.crop((x0,y0,x0+S,y0+S)).convert('RGB'),float); A.paste(Image.fromarray(np.clip(b*q[...,None],0,240).astype('uint8')).convert('RGBA'),(x0,y0))
    gx=np.zeros((S,S)); gy=gx.copy(); gx[:,1:-1]=(h[:,2:]-h[:,:-2])/2; gy[1:-1]=-(h[2:]-h[:-2])/2
    for c in(0,255,256,511): gx[:,c]=0; gy[c]=0
    return np.stack([gx,gy],-1)
for i in(14,15,28,29): RISE[i]=worked(i)
N=np.zeros((S*3,S*4,3),'uint8')+128
for q,i in enumerate(FOLDS): g=RISE[i]; print('rise',i,np.abs(g).max().round(5),np.percentile(np.abs(g),99).round(5)); N[q//4*S:q//4*S+S,q%4*S:q%4*S+S,:2]=np.clip(np.round(128+g/SPAN*127),1,255)
N=Image.fromarray(N); N.save(OUT+'folds.png')
def rows(im): x=np.asarray(im); return Image.fromarray(np.concatenate([x[...,0],x[...,1]],0)) # the two directions one above the other as plain grey: colour would be stored at half the sharpness
rows(N).save(OUT+'folds.webp',quality=82,method=6); rows(N.resize((1024,768),Image.LANCZOS)).save(OUT+'folds-1024.webp',quality=80,method=6)
CAST=[]
for g,L in(('body',BODY),('head',HEAD),('cap',CAPS)):
    for name,male,o,inf in L:
        o['face']=o['trim'].copy() if 'trim' in o else np.ones(len(o['P'])) if g=='cap' and name!='khanjar' else np.zeros(len(o['P'])); e=dict(kind=g,**inf)
        if name in VAR:
            v=VAR[name]; I,out=faces(*v); m=take(v[0],['head']); assert len(I)<=len(o['P']); o['face'][:len(I)]=I; e['alt']=out
        CAST.append((name,[o],male,e))
r=don('Male_Adult_21'); n=[str(x) for x in r['names']]; par=[]
for b in ALL: p=int(r['par'][n.index(b)]); par.append(ALL.index(n[p]) if p>=0 else -1)
def skel(B): W=[B[b] for b in ALL]; return dict(pos=[[round(float(x),5) for x in (m if p<0 else np.linalg.inv(W[p])@m)[:3,3]] for m,p in zip(W,par)],rest=[[round(float(x),6) for x in np.r_[Ro.from_matrix(m[:3,:3]).as_quat(),m[:3,3]]] for m in W])
H=dict(bones=ALL,par=par,skel={k:skel(B) for k,B in BIND.items()},cast=[]); raw=b''
for name,ps,male,inf in CAST:
    o=ps[0]; o['skin']=o['skin']+2*o['face']; e=dict(name=name,male=male,**inf,v=len(o['P']),i=o['tri'].size,at={}); 
    for k,t in(('P','<f4'),('N','<f4'),('uv','<f4'),('J','<f4'),('W','<f4'),('cloth','<f4'),('skin','<f4'),('tri','<u4')): e['at'][k]=len(raw); raw+=o[k].astype(t).tobytes()
    H['cast'].append(e); print(name,e['v'],e['i']//3,'cloth %.2f'%o['cloth'].mean())
json.dump(H,open(OUT+'people.json','w')); open(OUT+'people.raw','wb').write(raw)
# fill the gaps between texture islands so small mip levels do not turn black at the seams
a=np.asarray(A).copy(); from scipy import ndimage as ni; k=(a[...,:3].max(2)<4); al0=np.zeros(k.shape,bool); al0[1536:2048,512:1024]=1; al0[3072:,1536:1920]=1; k&=~al0; ix=ni.distance_transform_edt(k,return_distances=False,return_indices=True); a[...,:3]=a[ix[0],ix[1],:3]; m=al0; a[...,3]=np.where(m,a[...,3],255)
for al in (a[1536:2048,512:1024],a[3072:3456,1536:1920]):
  blk=al[...,3]<8; ix=ni.distance_transform_edt(blk,return_distances=False,return_indices=True); al[...,:3]=al[ix[0],ix[1],:3]
A=Image.fromarray(a); A.save(OUT+'people.png'); A.save(OUT+'people.webp',quality=78,method=6,alpha_quality=70); A.resize((1024,2048),Image.LANCZOS).save(OUT+'people-1024.webp',quality=76,method=6,alpha_quality=70)
# ---- how they move
def zz8(x): x=((x+128)%256-128); return (((x<<1)^(x>>63))&255).astype('u1').tobytes()
BN=[str(x) for x in don('Male_Adult_21')['names']]; CL={}
def clip(name,src,step,loop=0,a=0,b=None):
    k=np.load(f'clips/{src}.npz'); nm=[str(x).replace('Bip01 ','').replace(' ','') for x in k['names']]; W=k['W'][a:b]; T=W[:,0,:3,3].copy(); n=len(W); z=T[-1,2]-T[0,2] if loop else 0; T[:,2]-=T[0,2]+z*np.arange(n)/(n-1) if loop else 0
    Rm={x:W[:,i,:3,:3]/np.linalg.norm(W[:,i,:3,:3],axis=1,keepdims=True) for i,x in enumerate(nm)}; q=[]
    for i,x in enumerate(MAIN):
        l=Rm[x] if par[i]<0 else np.swapaxes(Rm[MAIN[par[i]]],1,2)@Rm[x]; s=Ro.from_matrix(l).as_quat()
        for j in range(1,n):
            if (s[j]*s[j-1]).sum()<0: s[j]*=-1
        q.append(s)
    ix=np.round(np.linspace(0,n-1,max(2,round((n-1)/step)+1))).astype(int); fx=ix[::3] if ix[::3][-1]==ix[-1] else np.r_[ix[::3],ix[-1]]; fg=[] # the fingers move slower than the arms: a third of the frames, and the two outer joints only hinge
    for sd in 'LR':
        for i in range(5):
            p=sd+'Hand'
            for j in ('','1','2'): b=f'{sd}Finger{i}{j}'; e=np.unwrap(Ro.from_matrix(np.swapaxes(Rm[p],1,2)@Rm[b]).as_euler('ZYX'),axis=0); p=b; fg+=[e[fx,0],e[fx,1],e[fx,2]] if not j else [e[fx,0]]
    CL[name]=dict(fn=len(fx),fg=np.clip(np.round(np.degrees(np.stack(fg,1))/1.5),-127,127).astype(int),n=len(ix),dur=round((n-1)/30,3),stride=round(float(z),4),d=np.concatenate([np.round(np.stack(q,1)[ix].reshape(len(ix),-1)*32767),np.round(T[ix]*1e4)],1))
clip('mWalk','m_walk_neutral_01',2,1); clip('mStroll','m_walk_slow_01',2,1); clip('fWalk','f_walk_neutral_02',2,1); clip('fStroll','f_walk_slow_01',2,1)
for a,b in dict(mTalk='m_gestic_talk_neutral_01',mTalk2='m_gestic_talk_relaxed_01',mListen='m_gestic_listen_neutral_01',fTalk='f_gestic_talk_neutral_02',fListen='f_gestic_listen_neutral_01',mText='m_cell_phone_textmessage',fText='f_cell_phone_textmessage',mCall='m_cell_phone_talk_01',mSit='m_sit_chair_idle_neutral_01',fSit='f_sit_chair_idle_neutral_01',mTable='m_sit_table_idle_neutral_01',fTable='f_sit_table_idle_neutral_01',mStand='m_idle_breathe_02',fStand='f_idle_breathe_01',mServe='m_work_table').items(): clip(a,b,5)
hj=json.dumps(dict(clips={k:{x:c[x] for x in('n','dur','stride','fn')} for k,c in CL.items()}),separators=(',',':')).encode(); hj+=b' '*(-len(hj)%4); z=gzip.compress(struct.pack('<I',len(hj))+hj+b''.join(zz16(planar(c['d']))+zz8(planar(c['fg'])) for c in CL.values()),9,mtime=0); open(OUT+'crowd.bin','wb').write(z); print('crowd.bin',len(z),{f:os.path.getsize(OUT+f) for f in os.listdir(OUT)},{k:c['stride']/c['dur'] for k,c in CL.items() if c['stride']})
