# How cloth hangs, drawn from scratch: each fold is a line on the unrolled garment (round the body x down it, or round the arm x along it) with a soft side and a steep one. Gives a height in metres for any point of a body at rest; the renderer gets its slope.
import numpy as np
from scipy.spatial import cKDTree
ss=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
def fold(Q,wrap,path,w,amp,ends=(.25,.35),lean=.45):
    """Q: points (m) on the unrolled cloth; path: a few points of the fold's crest; w: half width at its two ends; lean: how much steeper one side is"""
    p=np.asarray(path,float); s=np.linspace(0,1,64); k=np.linspace(0,1,len(p)); c=np.stack([np.interp(s,k,p[:,i]) for i in(0,1)],1)
    for _ in range(6): c[1:-1]=(c[:-2]+2*c[1:-1]+c[2:])/4
    T=np.gradient(c,axis=0); T/=np.linalg.norm(T,axis=1,keepdims=True)+1e-9; h=np.zeros(len(Q))
    for o in(-wrap,0,wrap):
        q=Q+[o,0]; d,i=cKDTree(c).query(q,distance_upper_bound=.09); m=np.isfinite(d); i=i[m]; e=q[m]-c[i]; side=T[i,0]*e[:,1]-T[i,1]*e[:,0]; al=(e*T[i]).sum(1); W=(w[0]+(w[1]-w[0])*s[i]); d2=np.hypot(side/(W*np.where(side>0,1+lean,1-lean)),al/(W*1.6)); f=ss(0,max(ends[0],1e-3),s[i])*(1-ss(1-max(ends[1],1e-3),1,s[i])*(ends[1]>0)); h[m]=np.maximum(h[m],amp*f*np.exp(-d2**2))
    return h
def ripple(P,seed,size,amp):
    r=np.random.RandomState(seed); h=0
    for _ in range(9): d=r.normal(size=3)*[1,.45,1]; d/=np.linalg.norm(d); h=h+np.sin(P@d*2*np.pi/(size*r.uniform(.7,1.6))+r.uniform(0,7))
    return amp*h/3
def trunk(P,seed,pit,neck,foot,full=1.,skirt=1.,waist=1.22):
    """pit: height of the armpit; neck: of the neckline; foot: of the hem"""
    R=.17; r=np.random.RandomState(seed); th=np.arctan2(P[:,0],P[:,2]); wr=2*np.pi*R; Q=np.stack([th*R,P[:,1]],1); h=np.zeros(len(P)); H=[]
    add=lambda pts,w,a,e=(.25,.35),l=.4:H.append(fold(Q,wr,[[t*R,y] for t,y in pts],w,a,e,l*r.choice([-1,1])))
    t=-np.pi
    while t<np.pi-.12: # the long falls, none of them like its neighbour
        y0=foot+(waist-foot)*r.uniform(.45,1.06); d=r.uniform(-.16,.16); add([(t,y0),(t+d*.4,(y0+foot)/2),(t+d,foot-.05)],(.009,r.uniform(.016,.034)),r.uniform(.0035,.0085)*skirt,(.55,0)); t+=r.uniform(.24,.62)
    for s in(-1,1):
        for tx,y,a in((.16,-.17,.0042),(.42,-.27,.0052),(.78,-.40,.0046),(1.12,-.52,.0050)): # drawn from under the arm, in front
            j=r.uniform(-.06,.06); add([(s*1.22,pit+.01+r.uniform(-.02,.02)),(s*((1.22+tx)/2+.12),pit+y*.42+j*.3),(s*(tx+j),pit+y+j*.4)],(.010,.019),a*r.uniform(.7,1.15)*full,(.12,.55))
        for tx,y,a in((.25,-.13,.0040),(.55,-.24,.0052),(.85,-.40,.0050)): # and behind
            j=r.uniform(-.06,.06); add([(s*(np.pi-1.15),pit+.015),(s*(np.pi-(1.15+tx)/2-.1),pit+y*.40),(s*(np.pi-tx+j),pit+y+j*.4)],(.010,.020),a*r.uniform(.7,1.15)*full,(.12,.55))
        add([(s*r.uniform(.62,.78),neck-.05),(s*r.uniform(.55,.8),pit-.05),(s*r.uniform(.5,.9),pit-.28)],(.012,.020),.0030*full,(.3,.6)); add([(s*(np.pi-r.uniform(.45,.7)),pit+.05),(s*(np.pi-.5),pit-.2),(s*(np.pi-r.uniform(.35,.8)),waist-.25)],(.013,.024),.0050*full,(.3,.5))
        add([(s*1.45,pit-.04),(s*(1.5+r.uniform(-.1,.1)),pit-.22),(s*1.42,waist-.12)],(.011,.018),.0055*full,(.2,.5))
    h=np.max(H,0)+ripple(P,seed+5,.10,.0009)+ripple(P,seed+6,.035,.00022); keep=(1-ss(neck-.075,neck-.02,P[:,1])*.9)*np.where(P[:,2]>0,ss(.012,.045,np.abs(P[:,0])+.06*ss(neck-.16,neck-.24,P[:,1])),1); return h*keep
def sleeve(P,seed,S,E,W,full=1.):
    """S, E, W: shoulder, elbow, wrist"""
    r=np.random.RandomState(seed); L1=np.linalg.norm(E-S); L2=np.linalg.norm(W-E); a1=(E-S)/L1; a2=(W-E)/L2; t1=(P-S)@a1; t2=(P-E)@a2; lo=t2>(t1-L1)*-1e-9; lo=(t1>L1)&(t2>-.0) ; t=np.where(lo,L1+t2,np.minimum(t1,L1)); ax=np.where(lo[:,None],E+a2*t2[:,None],S+a1*t1[:,None]); d=P-ax; f=np.array([0,0,1.])-a1*a1[2]; f/=np.linalg.norm(f); u=np.cross(a1,f); ph=np.arctan2(d@u,d@f); R=.055; wr=2*np.pi*R; Q=np.stack([ph*R,t],1); H=[]
    add=lambda pts,w,a,e=(.3,.3),l=.45:H.append(fold(Q,wr,[[p*R,y] for p,y in pts],w,a*full,e,l*r.choice([-1,1])))
    for k in range(5): p=-np.pi+k*1.27+r.uniform(-.3,.3); add([(p,.0),(p+r.uniform(.2,.6),.10),(p+r.uniform(.5,1.1),L1-r.uniform(.02,.10))],(.010,.014),r.uniform(.0028,.0048),(.35,.4))
    for k in range(6): # where the arm bends: short creases, deep on the inside, that close on each other
        y=L1+(k-2.5)*.026+r.uniform(-.008,.008); m=r.uniform(-.35,.35); g=r.uniform(.8,1.7); add([(m-g,y+r.uniform(.010,.032)*np.sign(k-2.4)),(m,y),(m+g,y+r.uniform(.010,.032)*np.sign(k-2.4))],(.0065,.0075),r.uniform(.0030,.0050),(.4,.4),.3)
    for k in range(3): p=k*2.1+r.uniform(-.5,.5); add([(p,L1+.03),(p-r.uniform(.3,.8),L1+L2*.5),(p-r.uniform(.6,1.4),L1+L2-.03)],(.008,.011),r.uniform(.0025,.0042),(.3,.35))
    for k in range(5): # a sleeve a little too long gathers above the hand
        y=L1+L2-.040-k*r.uniform(.017,.024); m=r.uniform(-np.pi,np.pi); g=r.uniform(.7,1.5); add([(m-g,y+r.uniform(-.012,.012)),(m,y+.006),(m+g,y+r.uniform(-.012,.012))],(.0055,.0065),r.uniform(.0022,.0040),(.4,.4),.3)
    return (np.max(H,0)+ripple(P,seed+9,.05,.0006))*(1-ss(L1+L2-.03,L1+L2-.012,t))
def shawl(P,seed):
    """a head cloth: it is drawn round the face, sags in swags under the chin and falls from the shoulders"""
    R=.13; r=np.random.RandomState(seed); th=np.arctan2(P[:,0],P[:,2]); wr=2*np.pi*R; Q=np.stack([th*R,P[:,1]],1); H=[]
    add=lambda pts,w,a,e=(.3,.4),l=.4:H.append(fold(Q,wr,[[t*R,y] for t,y in pts],w,a,e,l*r.choice([-1,1])))
    for k in range(6): y=1.435-k*.040+r.uniform(-.012,.012); t=1.25-.06*k+r.uniform(-.2,.2); m=r.uniform(-.25,.25); add([(m-t,y+.10+.01*k),(m-t*.5,y+.02),(m,y-.012),(m+t*.55,y+.025),(m+t,y+.10+.01*k)],(.009,.013),r.uniform(.0045,.0075),(.3,.3))
    for s in(-1,1):
        for k in range(4): t=1.0+k*.16; add([(s*t,1.66-k*.02),(s*(t+.05),1.55),(s*(t-.10),1.44)],(.006,.010),r.uniform(.0025,.0045),(.3,.4)) # beside the face
    t=-np.pi
    while t<np.pi-.12: y=r.uniform(1.12,1.36); add([(t,y),(t+r.uniform(-.1,.1),y-.13),(t+r.uniform(-.2,.2),.8)],(.009,r.uniform(.013,.022)),r.uniform(.004,.008),(.4,0)); t+=r.uniform(.28,.6)
    for k in range(5): t=np.pi+r.uniform(-1,1); add([(t,1.60),(t+r.uniform(-.2,.2),1.42),(t+r.uniform(-.3,.3),1.2)],(.012,.020),r.uniform(.003,.006))
    face=(P[:,2]>.02)*(1-ss(.062,.080,np.abs(P[:,0])))*ss(1.475,1.50,P[:,1]); return (np.max(H,0)+ripple(P,seed,.05,.0006))*(1-face)
class Hang:
    """draws one body's cloth: a picture of heights over its own texture"""
    def __init__(s,d,uv,tri,size,seed,**k):
        s.d=d; n=[str(x) for x in d['names']]; r=d['rest']; at=lambda b:np.array(r[n.index(b)][:3,3]); s.arm={}
        P,ok=s.raster(d['P'],uv,tri,size); s.ok=ok; s.P=np.where(ok[...,None],P,9.); q=P[ok]; h=np.zeros(len(q)); tot=np.zeros(len(q)); A=np.array
        if k.get('kind')=='shawl': h=shawl(q,seed); tot[:]=9
        for sd in ('LR' if not k.get('kind') else ''): m=A([b.startswith(sd) and any(x in b for x in('UpperArm','Forearm','Hand','Finger')) for b in n]); g=(d['W']*m[d['J']]).sum(1); g=ss(.25,.75,s.raster(g[:,None],uv,tri,size)[0][ok][:,0]); tot+=g; h+=g*sleeve(q,seed+(11 if sd=='L' else 23),at(sd+'UpperArm'),at(sd+'Forearm'),at(sd+'Hand'),k.pop('sleeves',1.) if sd=='R' else k.get('sleeves',1.))
        if not k.get('kind'): h=1.45*(h+np.clip(1-tot,0,1)*trunk(q,seed,pit=at('LUpperArm')[1]-.075,**k))
        s.h=np.zeros((size,size)); s.h[ok]=h; s.y=np.full((size,size),9.); s.y[ok]=q[:,1]
    @staticmethod
    def raster(V,uv,tri,S):
        O=np.zeros((S,S,V.shape[1])); best=np.full((S,S),-9.)
        for t in tri:
            p=np.stack([uv[t][:,0]*S,(1-uv[t][:,1])*S],1); lo=np.maximum(0,np.floor(p.min(0)-4)).astype(int); hi=np.minimum(S,np.ceil(p.max(0)+4)).astype(int); M=np.array([p[1]-p[0],p[2]-p[0]]).T
            if abs(np.linalg.det(M))<1e-9 or (hi<=lo).any(): continue
            x,y=np.meshgrid(np.arange(lo[0],hi[0]),np.arange(lo[1],hi[1])); q=np.linalg.inv(M)@(np.stack([x+.5,y+.5],-1).reshape(-1,2)-p[0]).T; b=np.stack([1-q.sum(0),q[0],q[1]],1); m=b.min(1); a=(M[0,0]*M[1,1]-M[0,1]*M[1,0]); m=np.maximum(m,-9); g=m*min(1,np.sqrt(abs(a))/6); X,Y=x.ravel(),y.ravel(); ok=(m>-1.2)&(g>best[Y,X]); O[Y[ok],X[ok]]=b[ok]@V[t]; best[Y[ok],X[ok]]=g[ok]
        return O,best>-9
    def slope(s): # metres of rise per texel, to the right and upwards
        o=s.ok; h=s.h; gx=np.zeros_like(h); gy=np.zeros_like(h); a=o[:,2:]&o[:,:-2]; gx[:,1:-1][a]=((h[:,2:]-h[:,:-2])/2)[a]; a=o[2:]&o[:-2]; gy[1:-1][a]=(-(h[2:]-h[:-2])/2)[a]; return np.stack([gx,gy],-1)
    def shade(s,k=.62): # light does not get to the bottom of a fold
        from scipy import ndimage as ni
        w=s.ok.astype(float); lo=ni.gaussian_filter(s.h*w,9)/(ni.gaussian_filter(w,9)+1e-3); q=(s.h-lo)/.0045; return np.where(s.ok,np.clip(1+.24*np.minimum(q,0)*k+.05*np.maximum(q,0)*k,.62,1.06),1)
