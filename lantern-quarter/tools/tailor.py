# Sewing room: simulated grids + avatar -> one skinned character GLB in a trench coat and hat
import sys; sys.path.insert(0,'.'); from lq import *; from cast import atlas,fix_mats
from scipy.ndimage import zoom,gaussian_filter,map_coordinates
from scipy.spatial import cKDTree
from math import pi,sin,cos
rs=np.random.RandomState(7)
SIDE=['Skirt%d%s'%(k,s) for k in range(8) for s in 'ab']
def norm(v): return v/(np.linalg.norm(v,axis=-1,keepdims=True)+1e-9)
def noise(h,w,s,seed=0): 
    r=np.random.RandomState(seed); g=r.randn(max(4,int(h/s))+3,max(4,int(w/s))+3); return zoom(g,(h/(g.shape[0]-3)+.0,w/(g.shape[1]-3)+.0),order=3)[:h,:w] if s>1.5 else r.randn(h,w)
def at(P,u,v,order=1):
    """sample grid P[v,u] at fractions"""
    nv,nu=P.shape[:2]; c=np.array([np.clip(np.asarray(v,float),0,1)*(nv-1),np.clip(np.asarray(u,float),0,1)*(nu-1)]); return np.stack([map_coordinates(P[...,k],c.reshape(2,-1),order=order,mode='nearest').reshape(c.shape[1:]) for k in range(P.shape[-1])],-1)
def gnorm(P): # T x up
    du=np.gradient(P,axis=1); dv=np.gradient(P,axis=0); return norm(np.cross(du,-dv))
class Coat:
    def __init__(s,D,names,par,W,bodyP,bodyW,AT=2048,q=1.):
        s.D=D; s.S=D['body']; s.SL=D['sl']; s.names=list(names); s.par=list(par); s.W=list(W); s.k=AT/2048; s.AT=AT; s.q=q
        s.tree=cKDTree(bodyP); s.bw=bodyW # dense, blender space
        s.belt,s.yc,s.hips=float(D['belt']),float(D['yc']),float(D['hips']); s.parts=[]
        s.col=np.zeros((AT,AT,4),np.float32); s.col[...,:3]=(.62,.5,.36); s.col[...,3]=1; s.nor=np.zeros((AT,AT,3),np.float32); s.nor[...,2]=1; s.rgh=np.full((AT,AT),.86,np.float32)
        # skirt bones: eight chains of two, hung from the pelvis
        pel=s.names.index('Pelvis'); s.ha=[]; hz,mz=s.hips+.03,.5*(s.hips+.03+float(s.S[-1,:,2].mean()))
        for k in range(8):
            th=-pi/2+k*pi/4; R=[]
            for z in(hz,mz):
                j=np.argmin(np.abs(s.S[:,75,2]-z)); ring=s.S[j]; a=np.arctan2(ring[:,1]-s.yc,ring[:,0]); i=np.argmin(np.abs(np.angle(np.exp(1j*(a-th))))); R.append([ring[i,0],ring[i,1],z])
            for n,(p,q_) in enumerate(zip(R,('a','b'))):
                w=np.eye(4); yaw=pi/2+th; c,sn=cos(yaw),sin(yaw) # z axis outwards, y up (glTF space)
                o=np.array([p[0],p[2],-p[1]]); f=np.array([cos(th),0,-sin(th)]); up=np.array([0,1,0]); r=np.cross(up,f); w[:3,0]=r; w[:3,1]=up; w[:3,2]=f; w[:3,3]=o
                s.names.append('Skirt%d%s'%(k,q_)); s.par.append(pel if n==0 else len(s.names)-2); s.W.append(w)
        s.hz,s.mz=hz,mz
    def body_weights(s,P,ban=('Hand','Finger','Head','Jaw','Eye')):
        sh=P.shape[:-1]; d,i=s.tree.query(P.reshape(-1,3),k=6); w=1/(d+.012)**2; w/=w.sum(1,keepdims=True); X=(s.bw[i]*w[...,None]).sum(1); 
        for k,n in enumerate(s.names[:s.bw.shape[1]]):
            if any(b in n for b in ban): X[:,k]=0
            if any(b in n for b in('Thigh','Calf','Foot','Toe')): X[:,0]+=X[:,k]; X[:,k]=0
        X/=X.sum(1,keepdims=True)+1e-9; o=np.zeros((len(X),len(s.names))); o[:,:X.shape[1]]=X; return o.reshape(sh+(-1,))
    def skirt(s,P,X):
        z=P[...,2]; a=np.arctan2(P[...,1]-s.yc,P[...,0]); t=lambda lo,hi:(lambda q:q*q*(3-2*q))(np.clip((hi-z)/(hi-lo),0,1))
        k=t(s.hz-.10,s.hz+.045); k2=t(s.mz-.09,s.mz+.09); X=X*(1-k[...,None]); n0=len(s.names)-16
        f=((a+pi/2)/(pi/4))%8; i=np.floor(f).astype(int)%8; g=f-np.floor(f); g=g*g*(3-2*g); I=np.indices(z.shape)
        for c,w in((i,1-g),((i+1)%8,g)):
            np.add.at(X,(*I,n0+c*2),k*(1-k2)*w); np.add.at(X,(*I,n0+c*2+1),k*k2*w)
        return X
    def add(s,P,rect,X,H=None,A=None,hi=None,rough=None,alpha=None,flip=False,thick=0,wrap=False,paint=True,mirror=False):
        """P low grid[v,u,3]; rect px in 2048 space; H height map (m) and A albedo at rect resolution; hi = high-res grid for the normal bake"""
        nv,nu=P.shape[:2]; x0,y0,x1,y1=[v*s.k for v in rect]; w,h=int(x1-x0),int(y1-y0); N=gnorm(P)
        if wrap: du=np.roll(P[:,:-1],-1,1)-np.roll(P[:,:-1],1,1); du=np.concatenate([du,du[:,:1]],1); N=norm(np.cross(du,-np.gradient(P,axis=0)))
        if paint:
            v,u=np.meshgrid((np.arange(h)+.5)/h,(np.arange(w)+.5)/w,indexing='ij'); T=np.zeros((h,w,3)); T[...,2]=1; low=at(P,u,v); Lu=np.gradient(low,axis=1); Lv=np.gradient(low,axis=0); mu=np.linalg.norm(Lu,axis=-1).mean(); mv=np.linalg.norm(Lv,axis=-1).mean()
            if hi is not None:
                hs=at(hi,u,v,3); hn=gnorm(hs); ln=norm(at(N,u,v)); t=norm(Lu-ln*(Lu*ln).sum(-1,keepdims=True)); b=norm(-Lv-ln*(-Lv*ln).sum(-1,keepdims=True)); T=np.stack([(hn*t).sum(-1),(hn*b).sum(-1),np.maximum((hn*ln).sum(-1),.12)],-1)
            if H is not None: T=T.copy(); T[...,0]-=np.gradient(H,axis=1)/mu; T[...,1]+=np.gradient(H,axis=0)/mv
            Y,Xx=int(y0),int(x0); s.nor[Y:Y+h,Xx:Xx+w]=norm(T)
            if A is not None: s.col[Y:Y+h,Xx:Xx+w,:3]=A
            if alpha is not None: s.col[Y:Y+h,Xx:Xx+w,3]=alpha
            if rough is not None: s.rgh[Y:Y+h,Xx:Xx+w]=rough
        uu,vv=np.meshgrid(np.linspace(0,1,nu),np.linspace(0,1,nv)); m=.6 if paint else min(7*s.k,w/4,h/4); uv=np.stack([(x0+m+uu*(w-2*m))/s.AT,(y0+m+vv*(h-2*m))/s.AT],-1)
        idx=np.arange(nv*nu).reshape(nv,nu); a,b,c,d=idx[:-1,:-1],idx[1:,:-1],idx[1:,1:],idx[:-1,1:]; tr=np.concatenate([np.stack([a,b,c],-1).reshape(-1,3),np.stack([a,c,d],-1).reshape(-1,3)])
        if flip: tr=tr[:,::-1]; N=-N
        def put(P,N,tr,X):
            for mir in((0,1) if mirror else (0,)):
                p,n,t,x=P.reshape(-1,3).copy(),N.reshape(-1,3).copy(),tr,X.reshape(-1,X.shape[-1])
                if mir:
                    p[:,0]*=-1; n[:,0]*=-1; t=t[:,::-1]; q=[s.names.index(('R'+k[1:]) if k[0]=='L' and ('R'+k[1:]) in s.names else ('L'+k[1:]) if k[0]=='R' and ('L'+k[1:]) in s.names else k) for k in s.names]; x=x[:,q]
                s.parts.append((p,n,uv.reshape(-1,2),x,t))
        put(P,N,tr,X)
        if thick: # lining side plus rim
            Q=P-N*thick*(1 if not flip else 1); put(Q,-N,tr[:,::-1],X)
            e=np.concatenate([idx[-1,:],idx[::-1,-1][1:],idx[0,::-1][1:],idx[1:,0][:0]]); e=e[::-1] if flip else e; n=len(e); p=np.concatenate([P.reshape(-1,3)[e],Q.reshape(-1,3)[e]]); t=[]
            for i in range(n-1): t+=[[i,n+i,n+i+1],[i,n+i+1,i+1]]
            dirn=norm(np.gradient(P.reshape(-1,3)[e],axis=0)); nn=np.cross(dirn,N.reshape(-1,3)[e]); nn=np.concatenate([nn,nn]); s.parts.append((p,norm(nn),np.concatenate([uv.reshape(-1,2)[e]]*2),np.concatenate([X.reshape(-1,X.shape[-1])[e]]*2),np.array(t))); s.parts.append((p,-norm(nn),np.concatenate([uv.reshape(-1,2)[e]]*2),np.concatenate([X.reshape(-1,X.shape[-1])[e]]*2),np.array(t)[:,::-1]))
    # ---- cloth look
    def fabric(s,w,h,base,seed=1,ppm=1575):
        k=s.k; w,h=int(w*k),int(h*k); y,x=np.mgrid[0:h,0:w]; tw=np.sin((x+y*1.0)*2*pi/(4.2))*.5; slub=noise(h,w,1.0,seed)*.5+noise(h,w,3,seed+1)*.35
        H=(tw*.00004+slub*.00003)/max(k,.5); big=noise(h,w,150*k,seed+2)*.055+noise(h,w,34*k,seed+3)*.03+slub*.022+tw*.02; A=np.array(base)[None,None]*(1+big[...,None]); A[...,2]*=1-noise(h,w,190*k,seed+4)*.02; return H,A
    def line(s,H,A,dist,stitch=None,along=None,dip=.0007,w=2.2,th=(.66,.50,.32)):
        """a seam: a groove, slight pucker, and topstitching either side. dist, along in 2048-space px"""
        g=np.exp(-(dist/w)**2); H-=g*dip; A*=(1-.42*g)[...,None]
        if stitch is not None and along is not None:
            pk=np.sin(along*2*pi/23+np.sin(along*.05)*2)*np.exp(-((np.abs(dist)-stitch)/11)**2); H+=pk*.00020
            for o in((stitch,) if np.isscalar(stitch) else stitch):
                on=(np.sin(along*2*pi/7.5)>-.35); q=np.exp(-((np.abs(dist)-o)/1.15)**2); H-=np.exp(-((np.abs(dist)-o)/2.6)**2)*.00022; H+=q*on*.00030; A*=(1-.20*np.exp(-((np.abs(dist)-o)/3.2)**2))[...,None]; A+=((np.array(th)-A)*(q*on*.62)[...,None])
        return H,A
def build(D,names,par,W,bodyP,bodyW,AT=2048,q=1.,base=(.43,.292,.165),belt=True,hat=True,headP=None,fine=True):
    c=Coat(D,names,par,W,bodyP,bodyW,AT,q); k=c.k; S,SL=c.S,c.SL; NS=lambda n:max(4,int(round(n*q)))
    base=np.array(base); seat=np.array(names)
    # ---------------------------------------------------------------- body panel
    r=(0,0,2048,1290); w,h=2048,1290; H,A=c.fabric(w,h,base,1); hh,ww=H.shape; y,x=np.mgrid[0:hh,0:ww]/k; u=x/w; v=y/h; gz=at(S[...,2:3],np.full(hh,.5),(np.arange(hh)+.5)/hh)[:,0][:,None]
    zz=at(S[...,2:3],u,v)[...,0]
    for uc,z0,z1 in((.5,9,0),(.262,9,0),(.738,9,0)): d=np.where((zz<z0),(u-uc)*w,99); H,A=c.line(H,A,d,6.5,y)
    d=(1-v)*h-46; H,A=c.line(H,A,d,None,None,.0003,3); H,A=c.line(H,A,d*0+99,0); st=np.exp(-((d)/1.3)**2)*(np.sin(x*2*pi/7.5)>-.35); A+=((np.array((.66,.50,.32))-A)*(st*.55)[...,None]); H-=np.exp(-(d/3.)**2)*.0003
    for e in(u*w,(1-u)*w): 
        for o in(9,16): q2=np.exp(-((e-o)/1.2)**2)*(np.sin(y*2*pi/7.5)>-.35); A+=((np.array((.66,.50,.32))-A)*(q2*.55)[...,None]); H-=np.exp(-((e-o)/3)**2)*.00025
        A*=(1-.25*np.exp(-(e/3.)**2))[...,None]
    vent=np.where(zz<c.hips-.02,(u-.5)*w,99.); A*=(1-.55*np.exp(-(vent/3.)**2))[...,None]; H-=np.exp(-(vent/7.)**2)*.0016
    # folds shade themselves: compare the draped surface with its own blur
    hs=at(S,u,v,3); lo=np.stack([gaussian_filter(hs[...,i],26*k) for i in range(3)],-1); dep=((hs-lo)*gnorm(lo)).sum(-1); ao=np.clip(1+dep*46,.52,1.10); sk=np.clip((c.belt+.02-zz)/.10,0,1); ao=ao*(1-sk)+np.clip(1+dep*12,.84,1.05)*sk; ao=np.where((zz>c.belt-.05)&(zz<c.belt+.05),np.maximum(ao,.8),ao)
    hem=np.clip((zz.min()+.16-zz)/.16,0,1); dirt=np.clip(hem*1.1+noise(hh,ww,40*k,31)*.22*hem,0,1); A*=ao[...,None]; A*=(1-dirt[...,None]*np.array([.36,.40,.42])); A*=(1-.16*np.exp(-((zz-c.belt)/.05)**2))[...,None]
    # open throat: cut the fronts back to a V above the break point
    LAP=.62; brk=c.belt+.115; top=S[0,:,2].max(); span=LAP/(2*pi+LAP); vee=np.clip((zz-brk)/(top-brk),0,1); half=.012+.078*vee**.80
    mid=span/2; a=np.ones((hh,ww)); edge=lambda uu:np.where(zz>brk,(uu-(mid+half)),1); a=np.where((zz>brk)&((u<mid+half)|(1-u<mid+half)),0,1).astype(np.float32); a[v>.997]=0
    nv,nu=NS(74),NS(76); uq=np.linspace(0,1,nu); vq=np.linspace(0,1,nv); UU,VV=np.meshgrid(uq,vq); P=at(S,UU,VV); X=c.body_weights(P); 
    for i in range(X.shape[-1]): X[...,i]=gaussian_filter(X[...,i],1.6,mode='nearest')
    X=c.skirt(P,X); c.add(P,r,X,H,A,hi=S,alpha=a); KP=[P.reshape(-1,3)]; KX=[X.reshape(-1,X.shape[-1])]
    sf=lambda uu,vv,off: at(S,uu,vv)+gnormS(uu,vv)*np.asarray(off)[...,None]
    Nn=np.stack([gaussian_filter(gnorm(S)[...,i],2.5) for i in range(3)],-1); Nn=norm(Nn); gnormS=lambda uu,vv: norm(at(Nn,uu,vv)); Sm=np.stack([gaussian_filter(S[...,i],(2.5,2.5),mode='nearest') for i in range(3)],-1)
    def bw(P,sk=False):
        X=c.body_weights(P); return c.skirt(P,X) if sk else X
    vz=lambda z,uu=.5: np.interp(-z,-at(S[...,2:3],np.full(400,uu),np.linspace(0,1,400))[:,0],np.linspace(0,1,400))
    # ---------------------------------------------------------------- sleeves
    r=(0,1296,1100,2048); H,A=c.fabric(1100,752,base,9); hh,ww=H.shape; y,x=np.mgrid[0:hh,0:ww]/k; G=np.concatenate([SL,SL[:,:1]],1)[:,::-1].transpose(1,0,2) # rows=girth, cols=length
    H,A=c.line(H,A,y-560,6,x); H,A=c.line(H,A,x-1062,6,y,.0006); d=x-1046
    hs=at(G,x/1100,y/752,3); lo=np.stack([gaussian_filter(hs[...,i],24*k) for i in range(3)],-1); gn=-gnorm(lo); sg=np.sign((gn*(lo-lo.mean(0,keepdims=True))).sum(-1).mean()); dep=((hs-lo)*gn*sg).sum(-1); A*=np.clip(1+dep*60,.55,1.10)[...,None]; A*=(1-.22*np.clip((x-1000)/100,0,1))[...,None]
    nu,nv=NS(44),NS(26)+1; UU,VV=np.meshgrid(np.linspace(0,1,nu),np.linspace(0,1,nv)); P=at(G,UU,VV); P[-1]=P[0]; X=c.body_weights(P)
    for i in range(X.shape[-1]): X[...,i]=gaussian_filter(X[...,i],(1.4,1.2),mode=('wrap','nearest'))
    cen=G.mean(0); fl=(gnorm(P)*(P-at(cen[None],UU,VV*0))).sum(-1).mean()<0
    if fl: G=G[::-1]; P=P[::-1]
    c.add(P,r,X,H,A,hi=G,mirror=True); KP.append(P.reshape(-1,3)); KX.append(X.reshape(-1,X.shape[-1])); KT=cKDTree(np.concatenate(KP)); KX=np.concatenate(KX)
    def kw(P): # sewn-on parts move with the cloth under them
        d_,i_=KT.query(P.reshape(-1,3),k=6); w_=1/(d_+.004)**2; w_/=w_.sum(1,keepdims=True); return (KX[i_]*w_[...,None]).sum(1).reshape(P.shape[:-1]+(-1,))
    # lining disc inside the cuff so the sleeve never shows daylight
    # ---------------------------------------------------------------- shared small-part cloth
    def patch(rect,seed,edge=(9,),shape=None,dark=1.):
        w,h=rect[2]-rect[0],rect[3]-rect[1]; H,A=c.fabric(w,h,base*dark,seed); hh,ww=H.shape; y,x=np.mgrid[0:hh,0:ww]/k; d=np.minimum(np.minimum(x,w-x),h-y) if shape is None else shape(x,y,w,h); al=np.arange(1)
        for o in edge: q2=np.exp(-((d-o)/1.2)**2)*(np.sin((x+y)*2*pi/8)>-.35); A+=((np.array((.66,.50,.32))-A)*(q2*.6)[...,None]); H-=np.exp(-((d-o)/3)**2)*.00028; H+=np.sin((x+y)*2*pi/24)*np.exp(-((d-o)/9)**2)*.00014
        H-=np.exp(-(d/3.)**2)*.0006; A*=(1+.10*np.exp(-((d-2)/2.5)**2)-.30*np.exp(-(d/1.4)**2))[...,None]; return H,A
    # storm flap across the back
    rf=(1104,1296,1740,1650); H,A=patch(rf,21,(9,17)); nu,nv=NS(30),NS(14); uu=np.linspace(.268,.732,nu); vt=np.linspace(0,1,nv); UU,_=np.meshgrid(uu,vt); f=(uu-.5)/.232; low=c.belt+.205-.035*np.cos(f*pi/2)*1.0+.05*np.abs(f)**3; vl=np.array([vz(z,a_) for z,a_ in zip(low,uu)]); VV=.012+vt[:,None]*(vl[None]-.012); off=.006+.006*vt[:,None]**1.5+.004*np.sin(UU*70)*vt[:,None]**2
    P=at(Sm,UU,VV)+gnormS(UU,VV)*off[...,None]; c.add(P,rf,kw(P),H,A,thick=.004)
    # gun flap, right chest
    rg=(1744,1296,2048,1650); H,A=patch(rg,22,(9,17)); nu,nv=NS(14),NS(14); uu=np.linspace(.115,.262,nu); UU,_=np.meshgrid(uu,np.linspace(0,1,nv)); f=np.linspace(0,1,nu); low=c.belt+.21-.045*np.sin(f*pi*.9); vl=np.array([vz(z,a_) for z,a_ in zip(low,uu)]); vt=np.linspace(0,1,nv)[:,None]; VV=.05+vt*(vl[None]-.05); off=.006+.011*vt**1.5
    P=at(Sm,UU,VV)+gnormS(UU,VV)*(off*np.ones(nu))[...,None]; c.add(P,rg,kw(P),H,A,thick=.004)
    # lapels: rolled edge, notch, lying on the chest
    rl=(1104,1654,1400,1950); H,A=patch(rl,23,(8,),dark=.97); nv,nu=NS(20),NS(9); t=np.linspace(0,1,nv)
    for side in(0,1):
        P=np.zeros((nv,nu,3)); 
        for j,tj in enumerate(t):
            z=brk-.004+(top-.015-brk)*tj; ve=np.clip((z-brk)/(top-brk),0,1); e=mid+.012+.075*ve**.85; wd=(.004+.082*np.sin(min(1,tj*1.12)*pi/2)**1.1)*(1 if tj<.80 else 1-.62*((tj-.80)/.2))
            for i in range(nu):
                f=i/(nu-1); ul=e-.004+wd*f; us=1-ul if side else ul; vv=vz(z,np.clip(us,.03,.97))-.0*f; o=.006+.012*np.sin(f*pi)*.8+.008*(1-f)**2*0+.006*(1-f); P[j,i]=(at(Sm,np.array(us),np.array(vv-.012*f*(tj<.8)))+gnormS(np.array(us),np.array(vv))*o)
        n=gnorm(P); fl=(n*(P-np.array([0,c.yc,P[...,2].mean()]))).sum(-1).mean()<0; c.add(P,rl,bw(P),H,A,thick=.0035,flip=fl,paint=side==0)
    # collar, turned up at the back
    rc=(1404,1654,2048,1810); H,A=patch(rc,24,(8,15),dark=.98); nu,nv=NS(40),NS(9); s0=mid+.105; uu=np.linspace(s0,1-s0,nu); P=np.zeros((nv,nu,3)); nk=at(Sm,uu,np.full(nu,.012)); cn=np.array([0,nk[:,1].mean()*.6+c.yc*.4,0])
    for i in range(nu):
        f=abs(uu[i]-.5)/(.5-s0); o=norm((nk[i]-cn)*np.array([1,1,0])); hgt=.082-.012*f**2; 
        for j in range(nv): t_=1-j/(nv-1); P[j,i]=nk[i]+np.array([0,0,1])*(hgt*t_-.012-.030*f**4*t_)+o*(.004+.030*t_**1.5+.030*f**3*t_)+np.array([0,-1,0])*.035*f**4*t_
    c.add(P,rc,bw(np.broadcast_to(nk[None],P.shape)),H,A,thick=.005)
    # belt, keepers, tail, buckle
    rb=(1104,1954,2048,1998); H,A=patch(rb,25,(7,13),shape=lambda x,y,w,h:np.minimum(y,h-y),dark=.92); 
    if belt:
        nu,nv=NS(72),4; jb=int(vz(c.belt)*(S.shape[0]-1)); UU=np.linspace(0,1,nu); th=-pi/2+UU*2*pi; ring=S[jb-1:jb+2].mean(0); ra=np.arctan2(ring[:,1]-c.yc,ring[:,0]); rr=np.hypot(ring[:,0],ring[:,1]-c.yc); R=np.array([max(rr[np.abs(np.angle(np.exp(1j*(ra-q_))))<.09].max(),0) for q_ in th]); R=gaussian_filter(R,1.3*q,mode='wrap'); R[-1]=R[0]
        P=np.zeros((nv,nu,3)); 
        for j,(dz,o) in enumerate(((.026,.006),(.013,.0125),(-.013,.0125),(-.026,.006))): wv=.004*np.sin(th*3+1); P[j]=np.stack([np.cos(th)*(R+o),c.yc+np.sin(th)*(R+o),c.belt+dz+wv],-1)
        Xb=c.body_weights(P); 
        for i in range(Xb.shape[-1]): Xb[...,i]=gaussian_filter(Xb[...,i],(0,2),mode='nearest')
        c.add(P,rb,Xb,H,A,thick=.003); bq=lambda a_,dz,o:np.array([cos(a_)*(np.interp((a_+pi/2)/(2*pi),UU,R)+o),c.yc+sin(a_)*(np.interp((a_+pi/2)/(2*pi),UU,R)+o),c.belt+dz])
        rt=(1404,1814,1700,1858); H,A=patch(rt,26,(7,),dark=.9); t=np.linspace(0,1,10); P=np.zeros((3,10,3)) # loose end hanging from the knot
        for i,tt in enumerate(t):
            for j in range(3): a_=-pi/2-.10-.05*tt+(j-1)*.075; b_=bq(a_,0,.018+.012*sin(tt*3)); P[j,i]=b_+np.array([-.02*tt,-.004,-.02-.23*tt])
        P=P[::-1]; n=gnorm(P); c.add(P,rt,bw(P,True),H,A,thick=.003,flip=(n[...,1].mean()>0))
        for a_ in(-pi/2+.09,-pi/2-.09): pass
        c.solidbits=[('buckle',bq)]
        for a_ in(pi/2-1.05,pi/2+1.05,-pi/2+1.0,-pi/2-1.0): # belt loops
            P=np.array([[bq(a_+da,dz,o) for da in(-.045,.045)] for dz,o in((.040,.003),(.030,.017),(-.030,.017),(-.040,.003))]); c.add(P,(1704,1814,1760,1858),bw(P),None,None,paint=False)
        H,A=patch((1704,1814,1760,1858),27,(5,)); c.nor[int(1814*k):int(1858*k),int(1704*k):int(1760*k)]=(0,0,1); c.col[int(1814*k):int(1858*k),int(1704*k):int(1760*k),:3]=A
    # epaulettes and cuff straps
    re=(1404,1862,1700,1948); H,A=patch(re,28,(8,)); sh=D['sh']; nu,nv=NS(12),4; P=np.zeros((nv,nu,3))
    top_=lambda x_,y_: max(np.interp(x_,g0[:,0][o_],g0[:,2][o_]) for g0,o_ in [(pts,np.argsort(pts[:,0]))])
    allp=np.concatenate([S.reshape(-1,3),SL.reshape(-1,3)]); 
    for i in range(nu):
        f=i/(nu-1); xx=.105+f*(abs(sh[0])+.022-.105); wd=.021+.009*f
        for j in range(nv): yy=sh[1]+.004+(j/(nv-1)-.5)*2*wd; dd=np.hypot(allp[:,0]-xx,allp[:,1]-yy); tp=allp[(dd<.05)&(allp[:,2]>sh[2]-.03)]; dt=np.hypot(tp[:,0]-xx,tp[:,1]-yy); o_=np.argsort(dt-tp[:,2]*.15)[:4]; P[j,i]=[xx,yy,max(tp[o_,2].mean(),tp[dt<.016][:,2].max() if (dt<.016).any() else -9)]
    P[...,2]=np.maximum(gaussian_filter(P[...,2],(1.,1.6),mode='nearest'),P[...,2])+.009; P[:,-1,2]-=.004; n=gnorm(P); c.add(P,re,kw(P),H,A,thick=.003,flip=n[...,2].mean()<0,mirror=True)
    rs_=(1704,1862,2048,1906); H,A=patch(rs_,29,(6,)); ci=int(SL.shape[0]*.80); fr=D['frame']; nu=NS(22)+1; P=np.zeros((4,nu,3))
    for i in range(nu):
        a_=i/(nu-1)*SL.shape[1]; i0=int(a_)%SL.shape[1]
        for j,(dj,o) in enumerate(((-5,.002),(-3,.0075),(3,.0075),(5,.002))): p=SL[ci+dj,i0]; ctr=SL[ci+dj].mean(0); P[j,i]=p+norm(p-ctr)*o
    P[1:3]=gaussian_filter(P[1:3],(0,1.5,0),mode='wrap'); P[:,-1]=P[:,0]; n=gnorm(P); fl=(n*(P-P.mean((0,1)))).sum(-1).mean()<0; c.add(P,rs_,bw(P),H,A,flip=fl,mirror=True)
    # slanted welt pockets
    rp=(1704,1910,1960,1950); H,A=patch(rp,30,(6,),dark=.96)
    for sg in(-1,1):
        nu,nv=NS(9),4; P=np.zeros((nv,nu,3)); 
        for i in range(nu):
            f=i/(nu-1); z=c.belt-.075-.155*f; a_=-pi/2+sg*(.95+.24*f); uu=((a_+pi/2)+.31)/(2*pi+.62)
            for j in range(nv): du=(j/(nv-1)-.5)*.030*sg; P[j,i]=at(Sm,np.array(uu+du),np.array(vz(z,uu)))+gnormS(np.array(uu+du),np.array(vz(z,uu)))*(.011 if j in(1,2) else .004)
        n=gnorm(P); fl=(n*(P-np.array([0,c.yc,0]))*np.array([1,1,0])).sum(-1).mean()<0; c.add(P,rp,bw(P,True),H,A,flip=fl,paint=sg==-1)
    # flat colour chips for buttons, buckle, hat felt and ribbon
    def chip(rect,col,rough,seed=3,grain=.05):
        x0,y0,x1,y1=[int(v*k) for v in rect]; n=noise(y1-y0,x1-x0,1,seed)*grain+noise(y1-y0,x1-x0,14*k,seed+1)*grain*1.4; c.col[y0:y1,x0:x1,:3]=np.array(col)*(1+n[...,None]); c.rgh[y0:y1,x0:x1]=rough; g=np.stack([np.gradient(n,axis=1)*1.6,np.gradient(n,axis=0)*1.6,np.ones_like(n)],-1); c.nor[y0:y1,x0:x1]=norm(g); return ((x0+x1)/2/AT,(y0+y1)/2/AT)
    horn=chip((1964,1910,2004,1950),(.075,.042,.022),.35,41,.10); brass=chip((2008,1910,2048,1950),(.42,.28,.12),.38,42,.05)
    felt=(1104,2002,1700,2048); chip(felt,(.105,.078,.058),.95,43,.07); band=(1704,2002,2048,2048); chip(band,(.040,.030,.026),.55,44,.05)
    def lathe(p,n,prof,uv,X,seg=10):
        n=norm(np.array(n,float)); a_=norm(np.cross(n,[0,0,1.] if abs(n[2])<.9 else [1.,0,0])); b_=np.cross(n,a_); V=[];T=[];m=len(prof)
        for (r_,h_) in prof:
            for i in range(seg): V.append(p+a_*r_*cos(2*pi*i/seg)+b_*r_*sin(2*pi*i/seg)+n*h_)
        for j in range(m-1):
            for i in range(seg): i2=(i+1)%seg; T+=[[j*seg+i,j*seg+i2,(j+1)*seg+i2],[j*seg+i,(j+1)*seg+i2,(j+1)*seg+i]]
        V=np.array(V); T=np.array(T); fn=np.cross(V[T[:,1]]-V[T[:,0]],V[T[:,2]]-V[T[:,0]]); N=np.zeros_like(V); [np.add.at(N,T[:,q_],fn) for q_ in range(3)]
        c.parts.append((V,norm(N),np.tile(uv,(len(V),1)),np.tile(X,(len(V),1)),T))
    bp=[(.012,0),(.0125,.003),(.0095,.0048),(.0085,.0036),(.0001,.0034)]
    for z in(brk-.012,brk+.095,c.belt-.10,c.belt-.215):
        for sg in(-1,1): 
            uu=mid+(.052 if z<=brk else .085)*sg if False else (1-mid-.052 if sg<0 else 1-.012-.0) ; uu=1-(.020 if sg>0 else .105); p=at(Sm,np.array(uu),np.array(vz(z,uu))); n=gnormS(np.array(uu),np.array(vz(z,uu))); p=p+n*(.009 if z<c.belt else .006)
            if z>brk+.05: continue
            X=(bw(p[None,None],True))[0,0]; lathe(p,n,bp,horn,X,10 if q>.8 else 6)
    for sg in(1,-1): p=np.array([sg*.125,sh[1]+.004,0]); near=P.reshape(-1,3); p[2]=near[np.argmin(np.hypot(near[:,0]-abs(p[0]),near[:,1]-p[1])),2]+.001; lathe(p,[0,0,1],bp,horn,bw(p[None,None])[0,0],8)
    if belt: # buckle: a covered rectangular frame
        fr_=[(-.036,.036,.034,.026),(-.036,.036,-.026,-.034),(-.036,-.028,.034,-.034),(.028,.036,.034,-.034),(-.004,.004,.03,-.03)]
        for (x0,x1,z1,z0) in fr_:
            V=[];T=[]; 
            for (x_,z_,o) in((x0,z0,.014),(x1,z0,.014),(x1,z1,.014),(x0,z1,.014),(x0,z0,.021),(x1,z0,.021),(x1,z1,.021),(x0,z1,.021)): V.append(bq(-pi/2+x_/.15,z_,o))
            V=np.array(V); F_=[(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)]; vv=[];nn=[];tt=[]
            for f_ in F_: b0=len(vv); q_=V[list(f_)]; n_=norm(np.cross(q_[1]-q_[0],q_[2]-q_[0])); vv+=list(q_); nn+=[n_]*4; tt+=[[b0,b0+1,b0+2],[b0,b0+2,b0+3]]
            vv=np.array(vv); c.parts.append((vv,np.array(nn),np.tile(brass if fine else horn,(len(vv),1)),bw(vv[None])[0],np.array(tt)))
    c.hatline=None; c.nh=len(c.parts)
    if hat:
        hp=headP; ztop=hp[:,2].max(); z0=ztop-.098; sl=hp[np.abs(hp[:,2]-z0)<.02]; cy=(sl[:,1].min()+sl[:,1].max())/2; ry=(sl[:,1].max()-sl[:,1].min())/2+.006; rx=(sl[:,0].max()-sl[:,0].min())/2+.006; rx=max(min(rx,.090),.080); hi_=names.index('Head'); X=np.zeros(len(c.names)); X[hi_]=1
        nu=NS(44)+1; th=np.linspace(0,2*pi,nu)-pi/2; tilt=lambda P:P-np.stack([P[...,0]*0,P[...,0]*0,(P[...,1]-cy)*-.09],-1)*1
        def ell(prof_): return np.stack([np.stack([rr_(th)*rx*np.cos(th),cy+rr_(th)*ry*np.sin(th),zf(th)],-1) for rr_,zf in prof_])
        fr2=lambda t:np.maximum(0,-np.sin(t)); bk=lambda t:np.maximum(0,np.sin(t)); sd=lambda t:np.abs(np.cos(t))
        lift=lambda t,e:z0+e*(.018*sd(t)**2-.020*fr2(t)**2+.016*bk(t)**2)
        prof=[]
        for e in(1,.97,.85,.6,.3,0): prof.append((lambda t,e=e:1.0+e*(.62+.06*sd(t)),lambda t,e=e:lift(t,e**1.6)+(.0 if e<1 else -.002)))
        brim=ell(prof); Hc=.118
        crown=[]
        for f in(0,.18,.36,.55,.72,.86,.95,1.0,1.0,.98): crown.append(f)
        CR=[]
        for ix,f in enumerate((0,.2,.4,.6,.78,.91,.985,1.0,.97,.93)):
            rad=[1,1.0,.985,.965,.935,.88,.78,.60,.36,.02][ix]
            def zf(t,f=f,ix=ix): 
                h_=Hc*f*(1-.10*bk(t)); return z0+h_-(0 if ix<6 else [0,.004,.016,.028][ix-6])*(.8+.4*sd(t)**0)
            pin=lambda t,f=f:-.17*np.clip((f-.35)/.6,0,1)*(np.exp(-((np.angle(np.exp(1j*(t+pi/2-.62))))/.36)**2)+np.exp(-((np.angle(np.exp(1j*(t+pi/2+.62))))/.36)**2))
            CR.append((lambda t,rad=rad,pin=pin:rad+pin(t)*min(1,rad*1.2),zf))
        cr=ell(CR); 
        for G_,rect,vr in((brim,felt,(0,.5)),(cr,felt,(.5,1))):
            G_=tilt(G_); n=gnorm(G_); ref=np.array([0,0,1.]) if G_ is not None and vr[0]==0 else None; fl=(n[...,2].mean()<0) if vr[0]==0 else ((n*(G_-np.array([0,cy,z0]))).sum(-1).mean()<0)
            Xg=np.broadcast_to(X,G_.shape[:2]+(len(X),)); c.add(G_,rect,Xg,None,None,flip=fl,paint=False,wrap=True,thick=.0035 if vr[0]==0 else 0)
        rb_=tilt(np.stack([np.stack([rx*(1.018 if j in(1,2) else .99)*np.cos(th),cy+ry*(1.018 if j in(1,2) else .99)*np.sin(th),np.full(nu,z0+zz_)],-1) for j,zz_ in enumerate((.034,.033,.003,.002))])); n=gnorm(rb_); fl=(n*(rb_-np.array([0,cy,z0]))).sum(-1).mean()<0; c.add(rb_,band,np.broadcast_to(X,rb_.shape[:2]+(len(X),)),None,None,flip=fl,paint=False,wrap=True)
        c.hatline=(z0,cy)
    return c
def finish(c):
    P=np.concatenate([p[0] for p in c.parts]); off=np.cumsum([0]+[len(p[0]) for p in c.parts]); X=np.concatenate([p[3] for p in c.parts]); o=np.argsort(-X,1)[:,:4]; Wt=np.take_along_axis(X,o,1); Wt/=Wt.sum(1,keepdims=True)+1e-9
    cv=lambda a:(C[:3,:3]@a.T).T
    return dict(P=cv(P),N=cv(np.concatenate([p[1] for p in c.parts])),uv=np.concatenate([p[2] for p in c.parts]),J=o,W=Wt,tri=np.concatenate([p[4]+f for p,f in zip(c.parts,off)]))
def textures(c):
    s=np.clip(c.col[...,:3],0,1); s=np.where(s<=.0031308,s*12.92,1.055*s**(1/2.4)-.055); col=Image.fromarray((np.concatenate([s,c.col[...,3:]],-1)*255+.5).clip(0,255).astype(np.uint8),'RGBA')
    n=c.nor*.5+.5; nor=Image.fromarray((n*255+.5).clip(0,255).astype(np.uint8),'RGB'); return col,nor
def blend_body(d,n): # dense weights
    X=np.zeros((len(d['P']),n)); np.add.at(X,(np.arange(len(X))[:,None],d['J']),d['W']); return X
def strip(d,D,names,hatline,keepV=True,vx=.105,split=False):
    """drop avatar triangles the coat and hat hide"""
    P=(np.linalg.inv(C[:3,:3])@d['P'].T).T; nm=np.array(names); X=blend_body(d,len(names)); arm=X[:,[i for i,n in enumerate(names) if 'UpperArm' in n or 'Forearm' in n or 'Clavicle' in n]].sum(1); fore=X[:,[i for i,n in enumerate(names) if 'Forearm' in n]].sum(1); hand=X[:,[i for i,n in enumerate(names) if 'Hand' in n or 'Finger' in n]].sum(1); head=X[:,[i for i,n in enumerate(names) if n in('Head','MJaw','LEye','REye','LEyeBlinkTop','REyeBlinkTop')]].sum(1); neck=X[:,names.index('Neck')]
    ax=D['arm']; w=ax[3]; q=np.abs(P); q[:,1]=P[:,1]; dist=np.linalg.norm(q-w,axis=1); near=(dist<.075)
    top=D['body'][0,:,2].max(); vee=(P[:,1]<D['yc']-.02)&(np.abs(P[:,0])<vx)&(P[:,2]>float(D['belt'])+.10)
    legs=P[:,2]<.80; keep=legs|(hand>.02)|((arm>.5)&near)|(head>.3)|((neck>.5)&(P[:,2]>top-.03))|vee
    z=hatline[0]+(P[:,1]-hatline[1])*.09 if hatline else 0
    if split: hh=(head>.5)&(P[:,2]>z+.018); return keep[d['tri']].all(1),hh[d['tri']].any(1)
    if hatline: keep&=~((head>.5)&(P[:,2]>z+.022))
    return keep[d['tri']].all(1)
if __name__=='__main__':
    av,coat,out=sys.argv[1:4]; a,m,tex=load(av); names,par,W,mp=rig(a); d=mesh_arrays(m,mp,names); fix_mats(d,[x.name for x in m.data.materials])
    D=dict(np.load(coat+'.body.npz')); D['sl']=np.load(coat+'.sl.npz')['sl']; inv=np.linalg.inv(C[:3,:3]); bP=(inv@d['P'].T).T; X=blend_body(d,len(names))
    hd=X[:,names.index('Head')]>.5; c=build(D,names,par,W,bP,X,2048,1.,headP=bP[hd]); e=finish(c); k=strip(d,D,names,c.hatline); d['tri']=d['tri'][k]; d['mat']=d['mat'][k]
    def dk(im): 
        q=np.array(im).astype(float); q[:1024,:1024,:3]=q[:1024,:1024,:3]*np.array([.62,.55,.52]); return Image.fromarray(q.clip(0,255).astype(np.uint8))
    ac,an=atlas(tex,d,names,1024,1024,512,512); aa=np.array(ac).astype(float); vm=np.zeros(1) # jeans become dark wool, shirt stays
    b=aa[:1024,:1024]; blue=(b[...,2]>b[...,0]*1.02); l=b[...,:3].mean(-1,keepdims=True); b[...,:3]=np.where(blue[...,None],l*np.array([.62,.56,.50]),b[...,:3])
    ft=[i for i,n_ in enumerate(names) if n_[1:] in('Foot','Toe0')]; im_=Image.new('L',(1024,1024)); dr_=ImageDraw.Draw(im_)
    for t_ in d['tri'][d['mat']==0]:
        if X[t_][:,ft].sum(1).mean()>.5: dr_.polygon([(float(q_[0]*ac.size[0]),float(q_[1]*ac.size[1])) for q_ in d['uv'][t_]],fill=255,outline=255)
    fw=np.array(im_)>0; l=b[...,:3].mean(-1,keepdims=True); b[...,:3]=np.where(fw[...,None],l*np.array([.62,.42,.27]),b[...,:3]); aa[:1024,:1024]=b; ac=Image.fromarray(aa.clip(0,255).astype(np.uint8))
    # legs thin out under the skirt so a knee never breaks the cloth
    bl=(inv@d['P'].T).T; B_=lambda n_:inv@W[names.index(n_)][:3,3]
    for sd in 'LR':
        h_,k_,a_=B_(sd+'Thigh'),B_(sd+'Calf'),B_(sd+'Foot'); on_=(np.sign(bl[:,0])==np.sign(h_[0]))&(X[:,[names.index(sd+'Thigh'),names.index(sd+'Calf')]].sum(1)>.4); t_=np.clip((h_[2]-bl[:,2])/(h_[2]-k_[2]),0,1)[:,None]; ax_=h_+(k_-h_)*t_; f_=(.36*np.clip((bl[:,2]-.40)/.10,0,1)*on_)[:,None]; f_[:,0]*=(bl[:,2]<.86); bl=bl+(ax_-bl)*f_*np.array([1,1,0])
    d['P']=(C[:3,:3]@bl.T).T
    d=weld(d); e=weld(e); col,nor=textures(c); col.convert('RGB').resize((1024,1024)).save(out+'.col.jpg'); nor.resize((1024,1024)).save(out+'.nor.jpg')
    g=GLB(); g.skeleton(c.names,c.par,c.W); g.mesh('body',d,g.material('body',g.image(ac,86,'body'),g.image(an,84,'body-n'),rough=.8,cut=.5)); g.mesh('coat',e,g.material('coat',g.image(col,84,'coat'),g.image(nor,86,'coat-n'),rough=.86,cut=.5,double=False))
    print('body',len(d['tri']),'coat',len(e['tri']),len(e['P']),'bytes',g.save(out+'.glb'))
