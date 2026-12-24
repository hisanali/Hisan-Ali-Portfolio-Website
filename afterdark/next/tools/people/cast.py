# The street cast: Rocketbox bodies and heads (MIT) recombined, Gulf headdress swapped for an Omani kumma or mussar, one shared atlas.
# in: don/<avatar>.npz (dump.py), clips/*.npz (../clips.py), ROCKETBOX textures   out: out/people/{people.json,people.raw,people.webp,crowd.bin}
import numpy as np, json, glob, os, sys, gzip, struct
from PIL import Image
from scipy.spatial.transform import Rotation as Ro
sys.path.insert(0,'..'); from hero2pack import zz16,planar
R=os.environ['ROCKETBOX']+'/Assets/Avatars/*/'; OUT='out/people/'; os.makedirs(OUT,exist_ok=True)
MAIN=['Pelvis','Spine','Spine1','Spine2','Neck','Head','LClavicle','LUpperArm','LForearm','LHand','RClavicle','RUpperArm','RForearm','RHand','LThigh','LCalf','LFoot','LToe0','RThigh','RCalf','RFoot','RToe0']
S=512; A=Image.new('RGBA',(S*4,S*4),(0,0,0,0)); D={}; used={}
def don(n):
    if n not in D: D[n]=dict(np.load(f'don/{n}.npz'))
    return D[n]
def tex(n,part): return Image.open(glob.glob(R+n+f'/Textures/*_{part}_color.tga')[0]).convert('RGBA')
def slot(n,part,k,box=None,fx=None):
    if k in used: return
    used[k]=1; im=tex(n,part); w,h=(box[2],box[3]) if box else (S,S); im=im.resize((w,h),Image.LANCZOS); im=fx(im) if fx else im; A.paste(im,(k%4*S+(box[0] if box else 0),k//4*S+(box[1] if box else 0)))
def place(uv,k,box=None):
    x,y,w,h=box or (0,0,S,S); e=.6; u=np.clip(uv[:,0],0,1)*(w-2*e)+e+x+k%4*S; v=(1-np.clip(uv[:,1],0,1))*(h-2*e)+e+y+k//4*S; return np.stack([u/(S*4),1-v/(S*4)],1)
def take(n,mats,sel=None):
    d=don(n); ix=[i for i,m in enumerate(d['mats']) if str(m).split('_')[-1] in mats]; t=d['tri'][np.isin(d['mat'],ix)]
    if sel is not None: t=t[sel(d,t)]
    v,inv=np.unique(t,return_inverse=True); return dict(P=d['P'][v].copy(),N=d['N'][v].copy(),uv=d['uv'][v].copy(),J=d['J'][v].copy(),W=d['W'][v].copy(),tri=inv.reshape(-1,3),names=[str(x) for x in d['names']],rest=d['rest'],par=d['par'],cloth=np.zeros(len(v)))
def curl(o):
    """relax the hands, then hang every finger on its hand and the jaw on the head"""
    n=o['names']; H=json.load(open('hands.json')); L={b:np.linalg.inv(o['rest'][o['par'][i]])@o['rest'][i] if o['par'][i]>=0 else o['rest'][i] for i,b in enumerate(n)}; W={}
    for i,b in enumerate(n):
        m=L[b].copy()
        if b in H: m[:3,:3]=Ro.from_quat(H[b]).as_matrix()
        W[b]=m if o['par'][i]<0 else W[n[o['par'][i]]]@m
    K=np.array([W[b]@np.linalg.inv(o['rest'][i]) if 'Finger' in b else np.eye(4) for i,b in enumerate(n)]); M=np.einsum('vk,vkij->vij',o['W'],K[o['J']])
    o['P']=np.einsum('vij,vj->vi',M[:,:3,:3],o['P'])+M[:,:3,3]; o['N']=np.einsum('vij,vj->vi',M[:,:3,:3],o['N']); o['N']/=np.linalg.norm(o['N'],axis=1,keepdims=True)+1e-9
    to=[MAIN.index(b if b in MAIN else b[0]+'Hand' if 'Finger' in b else 'Head') for b in n]; J=np.zeros((len(o['P']),22)); 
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
    o={k:np.concatenate([p[k] for p in ps]) for k in('P','N','uv','J','W','cloth')}; n=0; T=[]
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
def mussar(k,box):
    """a printed shawl wound round the head: three laps that climb and cross, a flat crown and a tucked tail"""
    c=np.array([0,1.744,.020]); rx,rz=.092,.112; out=[]; th=np.linspace(0,2*np.pi,49); nb=9
    for lap,(y0,h,tk,tilt,ph) in enumerate([(-.005,.050,.020,.20,0),(.018,.046,.024,-.24,.9),(.044,.040,.018,.14,2.1)]):
        s=np.linspace(-np.pi/2,np.pi/2,nb); P=np.zeros((nb,49,3)); U=np.zeros((nb,49,2))
        for i,a in enumerate(s):
            fold=.0035*np.sin(a*5+th*2+ph)+.0025*np.sin(th*7+ph+a*2); r=.002+tk*np.cos(a)+fold*np.cos(a); sh=1-.42*max(0,(y0+h/2*np.sin(a))/.10)**1.6
            y=y0+h/2*np.sin(a)*1.15+tilt*.11*np.sin(th+ph)*(.7 if lap else .5)+.006*np.cos(2*th)
            P[i]=np.stack([(rx*sh+r)*np.sin(th),y,(rz*sh+r)*np.cos(th)],1)+c; U[i]=np.stack([(th/(2*np.pi)*3)%1.0001,np.full(49,.02+.96*i/(nb-1))],1)
        U[:,:,0]=np.abs(((th/(2*np.pi)*4)%2)-1); out.append(grid(P,U,1,'Head'))
    rr=np.linspace(0,1,6); P=np.zeros((6,49,3)); U=np.zeros((6,49,2)) # crown
    for i,q in enumerate(rr): P[i]=np.stack([rx*1.06*q*np.sin(th),.056+.026*(1-q*q)+.003*np.sin(th*5+q*6),rz*1.06*q*np.cos(th)],1)+c; U[i]=np.stack([.5+.45*q*np.sin(th),.5+.45*q*np.cos(th)],1)
    g=grid(P[::-1],U[::-1],1,'Head'); out.append(g)
    a=np.linspace(0,1,7); b=np.linspace(-1,1,7); P=np.zeros((7,7,3)); U=np.zeros((7,7,2)) # tail
    for i,q in enumerate(a): P[i]=np.stack([.035*b*(1+.35*q)+.03,.03-.15*q+0*b,-.120-.018*np.sin(q*3)-.006*np.cos(b*5)],1)+c; U[i]=np.stack([.5+.45*b,np.full(7,.97-.9*q)],1)
    g=grid(P,U,0,'Head'); f=dict(g); f['tri']=g['tri'][:,::-1]; f['N']=-g['N']; out+= [g,f]
    o=join(out); o['uv']=place(o['uv'],k,box); return o
def shawl(): # printed pashmina: a paisley field between two striped borders
    s=256; y,x=np.mgrid[0:s,0:s]/s; c=np.zeros((s,s,3))+[236,228,212]; m=lambda f,col: c.__setitem__(f,col); b=np.minimum(y,1-y)
    gx,gy=(x*8)%1-.5,(y*8+(np.floor(x*8)%2)*.5)%1-.5; an=np.arctan2(gy,gx); r=np.hypot(gx,gy*1.1); m(r<.30+.09*np.cos(an-1.1),[150,44,52]); m(r<.20+.07*np.cos(an-1.1),[238,214,160]); m(r<.09,[34,84,96]); m((np.abs((x*8)%1-.02)<.03)&((y*40)%1<.5),[90,120,96])
    m(b<.17,[128,30,40]); f=(np.abs(((x*16)%1)-.5)*.06+.085>b)&(b>.05); m(f,[226,186,110]); m((b<.17)&(b>.155),[30,60,74]); m(b<.03,[226,186,110]); return Image.fromarray(np.clip(c+np.random.RandomState(3).normal(0,5,(s,s,1)),0,255).astype('uint8')).convert('RGBA')
def kumma(k):
    """the round embroidered Omani cap: a stiff band that leans in a little, a soft rounded edge and a nearly flat crown with a pinch in it"""
    th=np.linspace(0,2*np.pi,41); c=np.array([0,0,.019]); rows=[(0,0,1.0),(0,.012,1.005),(.2,.03,1.0),(.45,.055,.985),(.68,.076,.955),(.74,.086,.90),(.80,.090,.78),(.88,.090,.52),(.95,.087,.26),(1,.086,.001)]; P=np.zeros((len(rows),41,3)); U=np.zeros((len(rows),41,2))
    for i,(v,y,r) in enumerate(rows): rim=1.700+.012*np.cos(th)*(1-v)+.004*np.cos(2*th)*(1-v); P[i]=np.stack([.098*r*np.sin(th),rim+y+.003*np.cos(3*th+1)*min(1,y/.07)*r,.119*r*np.cos(th)],1)+c; U[i]=np.stack([np.abs(((th/(2*np.pi)*4)%2)-1),np.full(41,.01+.98*v)],1)
    o=grid(P,U,1,'Head'); o['uv']=place(o['uv'],k); return o
def stitch(): # white cotton worked with small coloured eyelets, band below and crown above
    s=512; y,x=np.mgrid[0:s,0:s]/s; y=1-y; c=np.zeros((s,s,3))+[240,236,226]; ink=np.array([122,84,60]); pale=np.array([176,142,98]); f=np.zeros((s,s)); g=np.zeros((s,s)); w=lambda p,h,a: np.abs(y-p-a*np.abs(((x*12)%1)-.5))<h
    band=(y>.05)&(y<.70); gx=(x*12)%1-.5; 
    for p in (.09,.62): f+=w(p,.012,.07); g+=w(p+.03,.006,.07)
    for q in (.27,.40,.53): gy=(y-q)/.13; d=np.abs(gx)+np.abs(gy); f+=(np.abs(d-.42)<.07)&(np.abs(gy)<.5); g+=np.hypot(gx,gy)<.14; f+=np.hypot((x*12)%1-1+((x*12)%1<.5),gy)<.10
    f=np.where(band,f,0); g=np.where(band,g,0); t=(y>.74); f+=t*(np.abs(((x*12)%1)-.5+(y-.74)*1.2)<.07); f+=(np.abs(y-.72)<.008)|(np.abs(y-.03)<.008)
    f=np.clip(f,0,1)[...,None]; g=np.clip(g,0,1)[...,None]; c=c*(1-g)+pale*g; c=c*(1-f)+ink*f; c*=(.93+.07*np.sin(x*s*1.6)*np.sin(y*s*1.6))[...,None]; return Image.fromarray(np.clip(c,0,255).astype('uint8')).convert('RGBA')
def eyes(im): # softer whites, brown eyes
    a=np.asarray(im).astype(float).copy(); h=a.shape[0]; r,g,b=a[...,0],a[...,1],a[...,2]; l=(r+g+b)/3; m=(np.maximum(np.maximum(r,g),b)-np.minimum(np.minimum(r,g),b)); w=(l>150)&(m<40); a[...,:3]=np.where(w[...,None],a[...,:3]*[.74,.70,.66],a[...,:3]); bl=b>r+12; q=l[...,None]*np.array([.95,.62,.42]); a[...,:3]=np.where(bl[...,None],q,a[...,:3]); return Image.fromarray(np.clip(a,0,255).astype('uint8'))
used[13]=used[14]=used[15]=1
A.paste(tex('Female_Adult_06','opacity').resize((512,128),Image.LANCZOS),(512,1536)); A.paste(tex('Female_Adult_09','opacity').resize((384,384),Image.LANCZOS),(512,1664)); A.paste(shawl(),(1024,1536)); A.paste(stitch(),(1536,1536))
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
def yoke(n='Male_Adult_21',k=0):
    """the source robe is open across the shoulders, where its headscarf hung: sew in the back of the collar and the yoke"""
    from scipy.spatial import cKDTree
    b=take(n,['body']); l=loops(b)[0]; i0=np.argmin(((l-[.071,1.553,-.032])**2).sum(1)); i1=np.argmin(((l-[-.076,1.546,-.008])**2).sum(1)); L=len(l); s=np.arange(i0,i0-L,-1)%L; c=l[s[:list(s).index(i1)+1]]
    t=np.r_[0,np.cumsum(np.linalg.norm(np.diff(c,axis=0),axis=1))]; t/=t[-1]; t=.5-.5*np.cos(np.pi*t)*.35-(.5-t)*.65; th=np.pi/2+.30+(np.pi-.42)*t; ring=lambda r,y,dz: np.stack([r*np.sin(th),np.full(len(th),y)-.006*np.sin(np.pi*t),-.006+dz+(r+.002)*np.cos(th)],1)
    top=ring(.072,1.583,0); base=ring(.077,1.538,0); base[[0,-1]]=c[[0,-1]]; rows=[top,(top+base)/2+[0,0,-.001],base]
    for q in (.18,.4,.65,.85): m=base*(1-q)+c*q; m[:,2]-=.020*np.sin(np.pi*q)*np.sin(np.pi*t); m[:,1]+=.012*np.sin(np.pi*q)*np.sin(np.pi*t); rows.append(m)
    nn=b['N'][cKDTree(b['P']).query(c)[1]]
    for i,q in enumerate((.18,.4,.65,.85)): rows[3+i]=rows[3+i]+nn*(.016*np.sin(np.pi*q)*np.minimum(1,np.minimum(t,1-t)*8))[:,None]
    P=np.array(rows+[c]); im=np.asarray(even(tex(n,'body')).convert('RGB').resize((S,S),Image.LANCZOS),float); at=lambda uv:(np.clip(((1-uv[:,1])*S).astype(int),6,S-7),np.clip((uv[:,0]*S).astype(int),6,S-7)); kd=cKDTree(b['P']); _,nb=kd.query(c,k=3); y,x=at(b['uv'][nb.ravel()]); want=np.median(im[y,x],0); y,x=at(b['uv']); cost=[np.abs(im[a-6:a+7,e-6:e+7].mean((0,1))-want).sum()+im[a-6:a+7,e-6:e+7].std((0,1)).sum()*3 for a,e in zip(y,x)]; uv=b['uv'][int(np.argmin(cost))]
    U=np.zeros(P.shape[:2]+(2,))+uv; U+=np.stack(np.meshgrid(np.linspace(-.008,.008,P.shape[1]),np.linspace(.008,-.008,P.shape[0])),2); o=grid(P,U,0,'Spine2'); back=(o['N'].reshape(P.shape)[4]*[0,0,-1]).sum(1).mean()
    if back<0: o['tri']=o['tri'][:,::-1]; o['N']=-o['N']
    d,i=kd.query(P.reshape(-1,3),k=5); w=1/(d+.004)**2; w/=w.sum(1,keepdims=True); full=np.zeros((len(d),len(b['names']))); 
    for a in range(5):
        for e in range(4): np.add.at(full,(np.arange(len(d)),b['J'][i[:,a],e]),b['W'][i[:,a],e]*w[:,a])
    j=np.argsort(-full,1)[:,:4]; ww=np.take_along_axis(full,j,1); o['J']=j; o['W']=ww/ww.sum(1,keepdims=True); m=len(c); e=len(o['P'])-m; v=kd.query(c)[1]; o['J'][e:]=b['J'][v]; o['W'][e:]=b['W'][v]; near=b['N'][kd.query(c)[1]]; o['N'][e:]=near; N=o['N'].reshape(P.shape); N[-2]=N[-2]*.5+near*.5; o['N']=N.reshape(-1,3)/np.linalg.norm(N.reshape(-1,3),axis=1,keepdims=True)
    inn={x:o[x].copy() for x in('P','N','uv','J','W','cloth')}; g=3*m; inn={x:v[:g] for x,v in inn.items()}; inn['N']*=-1; inn['P']=inn['P']+inn['N']*.003; f=o['tri'][(o['tri']<g).all(1)][:,::-1]; o=join([o,dict(inn,tri=f)]); o['names']=b['names']; o['rest']=b['rest']; o['par']=b['par']; o['uv']=place(o['uv'],k); return curl(o)
def flat(o,y=1.772): # hair pressed down by the cap
    v=o['P'][:,1]; o['P'][:,1]=np.where(v>y,y+(v-y)*.15,v); return o
def head(n,k,sel=None,f=None,fx=None):
    slot(n,'head',k,fx=fx); o=take(n,['head'],sel)
    if f: dye(o,n,'head',f)
    o['uv']=place(o['uv'],k); return curl(o)
none=lambda l,s,o:l<0; dark=lambda l,s,o:(l<95)&(s<30)&(o['P'][:,1]>.09)
noskull=lambda top:(lambda d,t:~((d['P'][t].mean(1)[:,1]>top)))
scale=lambda im:im
CAST=[('omani',[body('Male_Adult_21',0,fx=even),yoke(),flat(head('Male_Adult_15',2,lambda d,t:~isCap(d,t))),kumma(15)],1),
 ('elder',[body('Male_Adult_21',0,fx=even),yoke(),head('Male_Adult_12',3),mussar(14,(0,0,256,256))],1),
 ('youth',[body('Male_Adult_21',0,fx=even),yoke(),flat(head('Business_Male_05',4,fx=eyes)),kumma(15)],1),
 ('abaya',[body('Female_Adult_10',5,dark),head('Female_Adult_10',6)],0),
 ('hijab',[body('Female_Adult_06',7,none),head('Female_Adult_06',8,f=lambda l,s,o:(l>150)&(s<26))],0),
 ('visitor',[body('Male_Adult_14',9,none),head('Male_Adult_14',10)],1),
 ('visitorF',[body('Female_Adult_09',11,none),head('Female_Adult_09',12)],0)]
def op(n,box,sel=None): o=take(n,['opacity'],sel); o['uv']=place(o['uv'],13,box); return curl(o)
CAST[4][1].append(op('Female_Adult_06',f06,lambda d,t:d['P'][t].mean(1)[:,1]<1.45)); CAST[6][1].append(op('Female_Adult_09',f09))
r=don('Male_Adult_21'); n=[str(x) for x in r['names']]; par=[]; pos=[]; W=[r['rest'][n.index(b)] for b in MAIN]
for b in MAIN:
    p=int(r['par'][n.index(b)]); p=MAIN.index(n[p]) if p>=0 else -1; par.append(p); m=W[len(par)-1] if p<0 else np.linalg.inv(W[p])@W[len(par)-1]; pos.append([round(float(x),5) for x in m[:3,3]])
rest=[[round(float(x),6) for x in np.r_[Ro.from_matrix(m[:3,:3]).as_quat(),m[:3,3]]] for m in W]
H=dict(bones=MAIN,par=par,pos=pos,rest=rest,cast=[]); raw=b''
for name,ps,male in CAST:
    o=join(ps); e=dict(name=name,male=male,v=len(o['P']),i=o['tri'].size,at={}); 
    for k,t in(('P','<f4'),('N','<f4'),('uv','<f4'),('J','<f4'),('W','<f4'),('cloth','<f4'),('tri','<u4')): e['at'][k]=len(raw); raw+=o[k].astype(t).tobytes()
    H['cast'].append(e); print(name,e['v'],e['i']//3,'cloth %.2f'%o['cloth'].mean())
json.dump(H,open(OUT+'people.json','w')); open(OUT+'people.raw','wb').write(raw)
# fill the gaps between texture islands so small mip levels do not turn black at the seams
a=np.asarray(A).copy(); from scipy import ndimage as ni; k=(a[...,:3].max(2)<4); k[1536:,512:1024]=0; ix=ni.distance_transform_edt(k,return_distances=False,return_indices=True); a[...,:3]=a[ix[0],ix[1],:3]; m=np.zeros(k.shape,bool); m[1536:,512:1024]=1; a[...,3]=np.where(m,a[...,3],255)
h=np.arange(2048); al=a[1536:,512:1024]; blk=al[...,3]<8; ix=ni.distance_transform_edt(blk,return_distances=False,return_indices=True); al[...,:3]=al[ix[0],ix[1],:3]
A=Image.fromarray(a); A.save(OUT+'people.png'); A.save(OUT+'people.webp',quality=78,method=6,alpha_quality=70); A.resize((1024,1024),Image.LANCZOS).save(OUT+'people-1024.webp',quality=76,method=6,alpha_quality=70)
# ---- how they move
BN=[str(x) for x in don('Male_Adult_21')['names']]; CL={}
def clip(name,src,step,loop=0,a=0,b=None):
    k=np.load(f'clips/{src}.npz'); nm=[str(x).replace('Bip01 ','').replace(' ','') for x in k['names']]; W=k['W'][a:b]; T=W[:,0,:3,3].copy(); n=len(W); z=T[-1,2]-T[0,2] if loop else 0; T[:,2]-=T[0,2]+z*np.arange(n)/(n-1) if loop else 0
    Rm={x:W[:,i,:3,:3]/np.linalg.norm(W[:,i,:3,:3],axis=1,keepdims=True) for i,x in enumerate(nm)}; q=[]
    for i,x in enumerate(MAIN):
        l=Rm[x] if par[i]<0 else np.swapaxes(Rm[MAIN[par[i]]],1,2)@Rm[x]; s=Ro.from_matrix(l).as_quat()
        for j in range(1,n):
            if (s[j]*s[j-1]).sum()<0: s[j]*=-1
        q.append(s)
    ix=np.round(np.linspace(0,n-1,max(2,round((n-1)/step)+1))).astype(int); CL[name]=dict(n=len(ix),dur=round((n-1)/30,3),stride=round(float(z),4),d=np.concatenate([np.round(np.stack(q,1)[ix].reshape(len(ix),-1)*32767),np.round(T[ix]*1e4)],1))
clip('mWalk','m_walk_neutral_01',2,1); clip('mStroll','m_walk_slow_01',2,1); clip('fWalk','f_walk_neutral_02',2,1); clip('fStroll','f_walk_slow_01',2,1)
for a,b in dict(mTalk='m_gestic_talk_neutral_01',mTalk2='m_gestic_talk_relaxed_01',mListen='m_gestic_listen_neutral_01',fTalk='f_gestic_talk_neutral_02',fListen='f_gestic_listen_neutral_01',mText='m_cell_phone_textmessage',fText='f_cell_phone_textmessage',mCall='m_cell_phone_talk_01',mSit='m_sit_chair_idle_neutral_01',fSit='f_sit_chair_idle_neutral_01',mTable='m_sit_table_idle_neutral_01',fTable='f_sit_table_idle_neutral_01',mStand='m_idle_breathe_02',fStand='f_idle_breathe_01',mServe='m_work_table').items(): clip(a,b,5)
hj=json.dumps(dict(clips={k:{x:c[x] for x in('n','dur','stride')} for k,c in CL.items()}),separators=(',',':')).encode(); hj+=b' '*(-len(hj)%4); z=gzip.compress(struct.pack('<I',len(hj))+hj+b''.join(zz16(planar(c['d'])) for c in CL.values()),9,mtime=0); open(OUT+'crowd.bin','wb').write(z); print('crowd.bin',len(z),{f:os.path.getsize(OUT+f) for f in os.listdir(OUT)},{k:c['stride']/c['dur'] for k,c in CL.items() if c['stride']})
