# neutral coat (two LODs), apron, felt hat, flat cap for one sex, then re-cut every avatar's index so clothes hide what they cover
import sys; sys.path.insert(0,'.'); from tailor import *; import cast as K
av,coat,out,tag=sys.argv[1:5]; a,m,tex=load(av); names,par,W,mp=rig(a); d=mesh_arrays(m,mp,names); fix_mats(d,[x.name for x in m.data.materials])
D=dict(np.load(coat+'.body.npz')); D['sl']=np.load(coat+'.sl.npz')['sl']; bP=(np.linalg.inv(C[:3,:3])@d['P'].T).T; X=blend_body(d,len(names)); hd=X[:,names.index('Head')]>.5
g=GLB(); parts={}; tx=None
for nm,q in(('coat0',.62),('coat1',.30)):
    c=build(D,names,par,W,bP,X,1024,q,base=(.50,.49,.47),headP=bP[hd],fine=False); 
    if tx is None: tx=textures(c)
    ps=c.parts; c.parts=ps[:c.nh]; parts[nm]=weld(finish(c)); c.parts=ps[c.nh:]
    if q>.5: parts['hat']=weld(finish(c))
# apron: laid on the front of the unsimulated form
B0=D['body0']; Nn=np.stack([gaussian_filter(gnorm(B0)[...,i],3) for i in range(3)],-1); Nn=norm(Nn); hz=c.hips; c.parts=[]
def on(th,z):
    if th<-pi/2-.02: th+=2*pi
    u=((th+pi/2)+.31)/(2*pi+.62); 
    if not np.isscalar(u): u=np.asarray(u)
    vs=np.linspace(0,1,300); zz=at(B0[...,2:3],np.full(300,float(u)),vs)[:,0]; v=np.interp(-z,-zz,vs); return at(B0,np.array(float(u)),np.array(v)),norm(at(Nn,np.array(float(u)),np.array(v)))
nv,nu=22,18; P=np.zeros((nv,nu,3)); top=c.belt+.24; bot=.56
for j in range(nv):
    z=top+(bot-top)*j/(nv-1); half=.52+(1.25-.52)*np.clip((top-.04-z)/(top-.04-c.belt),0,1)**1.3; half=min(half,1.25)
    for i in range(nu):
        th=-pi/2+(i/(nu-1)*2-1)*half; p,n=on(th,z); fold=.006*sin(th*17+1)*np.clip((c.belt-z)/.3,0,1); P[j,i]=p+n*(.006+fold)*np.array([1,1,.2])+np.array([0,-1,0])*.012*np.clip((c.belt-z)/.3,0,1)
c.parts=[]; 
def bwx(P): return c.skirt(P,c.body_weights(P)) 
n=gnorm(P); c.add(P,(700,620,1300,1240),bwx(P),paint=False,thick=.003,flip=(n*(P-np.array([0,c.yc,0]))).sum(-1).mean()<0)
nu=33; R=np.zeros((3,nu,3))
for i in range(nu):
    th=-pi/2+2*pi*i/(nu-1); 
    for j,dz in enumerate((.018,0,-.018)): p,n=on(th if i<nu-1 else -pi/2,c.belt+dz); R[j,i]=p+n*(.012 if j==1 else .010)
R[:,-1]=R[:,0]; n=gnorm(R); c.add(R,rect=(1104,1954,2048,1998),X=c.body_weights(R),paint=False,flip=(n*(R-np.array([0,c.yc,0]))).sum(-1).mean()<0)
for sg in(-1,1): # neck strap over the shoulders
    s_=[]; 
    for t_ in np.linspace(0,1,9): th=-pi/2+sg*(.42+.35*t_); p,n=on(th,top-.01+(c.S[0,75,2]-.035-top)*t_); s_.append((p+n*.007,n))
    S_=np.zeros((2,9,3)); 
    for i,(p,n) in enumerate(s_): S_[0,i]=p+np.array([.014,0,0]); S_[1,i]=p-np.array([.014,0,0])
    n=gnorm(S_); c.add(S_,rect=(1104,1954,1700,1998),X=c.body_weights(S_),paint=False,flip=(n*(S_-np.array([0,c.yc,1.1]))).sum(-1).mean()<0)
parts['apron']=weld(finish(c))
# flat cap
c.parts=[]; hp=bP[hd]; zt=hp[:,2].max(); z0=zt-.092; sl=hp[np.abs(hp[:,2]-z0)<.02]; cy=(sl[:,1].min()+sl[:,1].max())/2; ry=(sl[:,1].max()-sl[:,1].min())/2+.007; rx=min(max((sl[:,0].max()-sl[:,0].min())/2+.007,.080),.092); XH=np.zeros(len(c.names)); XH[names.index('Head')]=1; nu=25; th=np.linspace(0,2*pi,nu)-pi/2; fr=np.maximum(0,-np.sin(th)); G=[]
for f,r,h in((0,1,0),(.1,1.06,.018),(.3,1.13,.040),(.55,1.08,.066),(.75,.86,.088),(.9,.5,.100),(1,.02,.104)): G.append(np.stack([rx*r*np.cos(th),cy+ry*r*np.sin(th)-.022*fr*(f>0)*(f<.9)+ry*.05*(1-r)*0,z0+h*(1-.30*fr*(f>.2))],-1))
G=np.array(G); n=gnorm(G); hw=lambda Q:np.broadcast_to(XH,Q.shape[:2]+(len(XH),)); c.add(G,(1104,2002,1700,2048),hw(G),paint=False,wrap=True,flip=(n*(G-np.array([0,cy,z0]))).sum(-1).mean()<0)
tb=np.linspace(-1.05,1.05,11)-pi/2; Q=np.stack([np.stack([rx*np.cos(tb)*e,cy+ry*np.sin(tb)*e-k_*np.cos(tb+pi/2)**.7*.055,z0+.010-k_*.024*np.cos(tb+pi/2)-k_*.004],-1) for e,k_ in((.98,0),(1.02,.5),(1.03,1.))]); n=gnorm(Q); c.add(Q,(1104,2002,1700,2048),hw(Q),paint=False,flip=n[...,2].mean()<0,thick=.005); parts['cap']=weld(finish(c))
g.skeleton(c.names,c.par,c.W); mt=g.material('wardrobe',g.image(tx[0],80,'coat'),g.image(tx[1],80,'coat-n'),rough=.9,cut=.5)
for k,v in parts.items(): g.mesh(k,v,mt); print(tag,k,len(v['tri']))
z0,cy=[ (lambda q:q)(x) for x in c.hatline] if c.hatline else (z0,cy)
print(tag,'wardrobe',g.save(f'{out}/wardrobe-{tag}.glb')); np.savez(f'../hat-{tag}.npz',z0=z0,cy=cy)
