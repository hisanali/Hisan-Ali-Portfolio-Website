import numpy as np, json, gzip, struct
from scipy.spatial.transform import Rotation as Ro
from scipy import ndimage as ni
d=np.load('don/08.npz'); BN=[str(x) for x in d['names']]; BP=d['par']
MAIN=['Pelvis','Spine','Spine1','Spine2','Neck','Head','LClavicle','LUpperArm','LForearm','LHand','RClavicle','RUpperArm','RForearm','RHand','LThigh','LCalf','LFoot','LToe0','RThigh','RCalf','RFoot','RToe0']
FING=[b for b in BN if 'Finger' in b]
SX=np.diag([-1.,1,1])
def swap(b): return ('R' if b[0]=='L' else 'L')+b[1:] if b[0] in 'LR' and b not in('Lx',) and (b[1:2].isupper()) else b
rest={}
def load(c):
    k=np.load(f'clips/m_{c}.npz'); n=[str(x).replace('Bip01 ','').replace(' ','') for x in k['names']]; W=k['W'].copy()
    if not rest:
        for i,b in enumerate(n): r=k['rest'][i][:3,:3]; rest[b]=r/np.linalg.norm(r,axis=0)
    R={};T={}
    for i,b in enumerate(n):
        if b in MAIN or b in FING: r=W[:,i,:3,:3]; R[b]=r/np.linalg.norm(r,axis=1,keepdims=True); T[b]=W[:,i,:3,3]
    return R,T
# left/right mirror: constant basis change between a bone and its twin, found from the bind pose
def mirror(R,T):
    R2={};T2={}
    for b in R:
        s=swap(b); K=np.linalg.inv(SX@rest[s]@SX)@rest[b] if s!=b else np.linalg.inv(SX@rest[b]@SX)@rest[b]
        R2[b]=SX@R[s]@SX@K; T2[b]=T[s]*[-1,1,1]
    return R2,T2
def yawof(R,T):
    h=T['LUpperArm']-T['RUpperArm']; p=T['LThigh']-T['RThigh']; f=np.cross(h/np.linalg.norm(h,axis=1,keepdims=True)*.4+p/np.linalg.norm(p,axis=1,keepdims=True)*.6,[0,1,0]); 
    return np.unwrap(np.arctan2(f[:,0],f[:,2]))
CL={}
def add(name,src,kind,fps=30,mir=False,yaw=None,a=0,b=None):
    R,T=load(src)
    if mir: R,T=mirror(R,T)
    R={k:v[a:b] for k,v in R.items()}; T={k:v[a:b] for k,v in T.items()}; n=len(T['Pelvis']); p=T['Pelvis']; t=np.arange(n)
    if kind=='loop': rx=np.zeros(n); rz=p[-1,2]*t/(n-1); ry=np.zeros(n)
    elif kind=='idle': rx=np.zeros(n); rz=np.zeros(n); ry=np.zeros(n)
    else:
        def sm(x,s=3.): # smooth, but exact at both ends
            e=np.r_[2*x[0]-x[20:0:-1],x,2*x[-1]-x[-2:-22:-1]] if n>22 else np.pad(x,20,mode='reflect',reflect_type='odd'); y=ni.gaussian_filter1d(e,s)[20:-20]; w=t/(n-1); return y+(x[0]-y[0])*(1-w)+(x[-1]-y[-1])*w
        rx=sm(p[:,0]); rz=sm(p[:,2]); ry=np.zeros(n)
        if yaw is not None:
            y=yawof(R,T); y=y-y[0]; end=np.radians(yaw)*(-1 if mir else 1); y=ni.gaussian_filter1d(np.pad(y,20,mode='edge'),3)[20:-20]; y=(y-y[0]); y=y*end/y[-1]; y=np.clip(y,min(0,end),max(0,end)); ry=y
        if kind=='stop': rx=rx*0; pass
    q=Ro.from_euler('y',-ry[:,None]).as_matrix(); root=np.stack([rx,rz],1)
    loc={}
    for i,bn in enumerate(BN):
        if bn not in R: continue
        if bn=='Pelvis': loc[bn]=q@R[bn]
        else: loc[bn]=np.swapaxes(R[BN[BP[i]]],1,2)@R[bn]
    rel=p-np.stack([rx,rx*0,rz],1); pel=np.einsum('nij,nj->ni',q,rel)
    ct=np.zeros((n,2)); ball={}
    for j,s in enumerate('LR'):
        b_=T[s+'Toe0']; sp=np.linalg.norm(np.gradient(b_,axis=0),axis=1)*30; hh=b_[:,1]-min(b_[:,1].min(),.012); ct[:,j]=((sp<3.2)&(hh<.055)) if 'run_fast' in src else (sp<(1.0 if 'run' in src or 'start' in src else .75))&(hh<.034)
        ct[:,j]=(lambda q:q if 'run_fast' in src else ni.binary_opening(q))(ni.binary_closing(np.pad(ct[:,j],4,mode='wrap' if kind=='loop' else 'edge'),iterations=2))[4:-4]
        bb=np.einsum('nij,nj->ni',q,b_-np.stack([rx,rx*0,rz],1)); ball[s]=bb
    quats=[]
    for bn in MAIN:
        x=Ro.from_matrix(loc[bn]).as_quat()
        for i in range(1,n):
            if (x[i]*x[i-1]).sum()<0: x[i]*=-1
        if kind in('loop','idle') and (x[-1]*x[0]).sum()<0 : pass
        quats.append(x)
    CL[name]=dict(kind=kind,fps=30,n=n,q=np.stack(quats,1),pel=pel,root=root,yaw=ry,ct=ct,ball=ball,fing={b:loc[b] for b in FING})
add('walkSlow','walk_slow_01','loop'); add('walk','walk_neutral','loop'); add('walkFast','walk_fast_02','loop'); add('jog','run_slow_02','loop'); add('run','run_neutral','loop'); add('sprint','run_fast_02','loop')
add('walkStart','walk_start','start'); add('runStart','run_start','start')
for m in (0,1):
    x='M' if m else ''
    add('walkStop'+x,'walk_stop','stop',mir=m); add('runStop'+x,'run_stop','stop',mir=m)
for dg in(60,120,180): add(f'turnL{dg}',f'turn_left_{dg}_to_walk','turn',yaw=dg); add(f'turnR{dg}',f'turn_right_{dg}_to_walk','turn',yaw=-dg)
add('idle','idle_breathe_02','idle'); add('look','idle_look_around_01','idle')
# phase: 0 at left ball-down, .5 at right ball-down
for k,c in CL.items():
    if c['kind']!='loop': continue
    n=c['n']-1; on=[]
    for j in(0,1): 
        z=c['ct'][:n,j]; on.append([i for i in range(n) if z[i] and not z[i-1]][0])
    c['L'],c['R']=on; c['stride']=float(c['root'][-1,1])
    print(k,'n',n,'stride %.2f'%c['stride'],'speed %.2f'%(c['stride']/n*30),'L on',on[0]/n,'R-L',((on[1]-on[0])%n)/n,'duty',c['ct'][:n].mean(0).round(2))
# every transition frame knows which gait phase it looks like
def feat(c,i): 
    g=lambda s:np.r_[c['ball'][s][i]]; h=lambda s:(c['ball'][s][min(i+1,c['n']-1)]-c['ball'][s][max(i-1,0)])*15*.12
    return np.r_[g('L'),g('R'),h('L'),h('R')]
def phaseof(c,f): n=c['n']-1; r=((c['R']-c['L'])%n); x=(f-c['L'])%n; return .5*x/r if x<r else .5+.5*(x-r)/(n-r)
for k,c in CL.items():
    if c['kind'] in('loop','idle'): c['ph']=None; continue
    lo=CL['jog' if k.startswith('run') else 'walk']; F=np.array([feat(lo,i) for i in range(lo['n']-1)]); ph=[]; er=[]
    for i in range(c['n']): e=np.linalg.norm(F-feat(c,i),axis=1); ph.append(phaseof(lo,int(e.argmin()))); er.append(e.min())
    c['ph']=ph; c['err']=er
    print(k,c['n'],'end yaw %.0f'%np.degrees(c['yaw'][-1]),'root end',c['root'][-1].round(2),'ph',np.round(ph[::4],2),'err',np.round(er[::4],2))
if __name__=='__main__':
    from hero2pack import zz16,planar
    H=dict(bones=MAIN,fingers=FING,clips={}); blob=b''
    def put(x): 
        global blob; o=len(blob)//2; blob+=np.asarray(x).astype(np.int64).tobytes(); return o
    parts=[]
    for k,c in CL.items():
        st=3 if c['kind']=='idle' else 1; ix=np.arange(0,c['n'],st); n=len(ix)
        m=np.concatenate([np.round(c['q'][ix].reshape(n,-1)*32767),np.round(c['pel'][ix]*1e4),np.round(c['root'][ix]*5e3),np.round(c['yaw'][ix,None]*1e4)],1)
        e=dict(kind=c['kind'],n=n,fps=30/st)
        if c['kind']=='loop': e.update(stride=round(c['stride'],4),L=c['L'],R=c['R'])
        if c['ph'] is not None: e['ph']=[round(p,3) for p in c['ph']]
        if c['kind']!='idle': e['ct']=''.join(str(int(a+2*b)) for a,b in c['ct'])
        H['clips'][k]=e; parts.append(zz16(planar(m)))
    hp=[]
    for k,f in(('idle',0),('walk',10),('run',10)): hp.append([[round(float(v),4) for v in Ro.from_matrix(CL[k]['fing'][b][f]).as_quat()] for b in FING])
    H['hands']=hp
    hj=json.dumps(H,separators=(',',':')).encode(); hj+=b' '*(-len(hj)%4); raw=struct.pack('<I',len(hj))+hj+b''.join(parts); z=gzip.compress(raw,9,mtime=0); open('out/hero/motion.bin','wb').write(z); print('raw',len(raw),'gz',len(z))
