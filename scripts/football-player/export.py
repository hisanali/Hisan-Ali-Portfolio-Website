# Cuts loops and kicks from the retargeted capture -> motion.json (int16 base64)
import motion as M,numpy as np,json,base64
from scipy.spatial.transform import Rotation as R,Slerp
BN=M.BN
def load(c):
    m=M.retarget(f'../bvh/{c}.bvh');G={k:v[1:] for k,v in m['G'].items()};r=m['root'][1:];P=M.fk(G,r)
    lo=np.percentile(np.minimum(P['ball_l'][:,1],P['ball_r'][:,1]),4)
    return G,r,lo,m['dt']
BALL=(M.HD[M.N.index('ball_l')][1]+.8364*1.035)   # ball joint height above the ground in rest, set with the boots below
import struct
def glbroot():
    d=open('player.glb','rb').read();n=struct.unpack('<I',d[12:16])[0];return json.loads(d[20:20+n])
j=glbroot();W={}
def g(i,p):
    q=np.array(j['nodes'][i].get('translation',[0,0,0]))+p;W[j['nodes'][i]['name']]=q
    for c in j['nodes'][i].get('children',[]):g(c,q)
g(0,np.zeros(3));BALL=W['ball_l'][1];ANK=W['foot_l'][1]
print('ball joint h',BALL,'ankle h',ANK,'hip',W['pelvis'][1])
def yaw(a):return R.from_euler('y',a).as_matrix()
def loc(G):
    out={}
    for t in BN:
        p=M.N[M.PA[M.N.index(t)]]
        out[t]=R.from_matrix(G[t] if t=='pelvis' else np.einsum('nji,njk->nik',G[p],G[t]))
    return out
def events(P,lo,dt):
    ev={}
    for s in 'lr':
        b=P['ball_'+s];sp=M.gf(np.linalg.norm(np.gradient(b,axis=0),axis=1)/dt,1.5);a=P['foot_'+s];
        low=np.minimum(b[:,1]-BALL,P['foot_'+s][:,1]-ANK);ev[s]=(low<.035)&(sp<1.5)
    return ev
def sample(rot,t):
    q=rot.as_quat();
    for i in range(1,len(q)):
        if q[i]@q[i-1]<0:q[i]*=-1
    i=np.clip(np.floor(t).astype(int),0,len(q)-2);f=(t-i)[:,None];r=q[i]*(1-f)+q[i+1]*f;return r/np.linalg.norm(r,axis=1)[:,None]
def pack(rot,root):
    Q=np.stack([rot[t] for t in BN],1)
    return dict(n=len(root),q=base64.b64encode(np.round(Q*32767).astype('<i2').tobytes()).decode(),r=base64.b64encode(np.round(root*8000).astype('<i2').tobytes()).decode())
out=dict(bones=BN,clips={})
def loop(name,c,a,b,n=64,start='l'):
    G,r,lo,dt=load(c);r=r-[0,lo-BALL,0]
    d=r[b]-r[a];h=np.arctan2(d[0],d[2]);Yv=yaw(-h);G={k:Yv@v for k,v in G.items()};r=(r-r[a]*[1,0,1])@Yv.T
    L=loc(G);t=np.linspace(a,b,n+1)[:-1];rot={}
    for k in BN:
        q=sample(L[k],t);q0=sample(L[k],np.array([float(a)]))[0];q1=sample(L[k],np.array([float(b)]))[0]
        if q0@q1<0:q1=-q1
        dq=(R.from_quat(q0)*R.from_quat(q1).inv()).as_rotvec();w=(np.arange(n)/n)-.5      # spread the seam error over the cycle
        q=(R.from_rotvec(dq*w[:,None])*R.from_quat(q)).as_quat()
        for i in range(1,n):
            if q[i]@q[i-1]<0:q[i]*=-1
        rot[k]=q
    x=np.stack([np.interp(t,np.arange(len(r)),r[:,i]) for i in range(3)],1);spd=(r[b,2]-r[a,2])/((b-a)*dt)
    w=np.arange(n)/n-.5;x[:,1]-= (r[b,1]-r[a,1])*w;x[:,0]-=(r[b,0]-r[a,0])*w+ x[:,0].mean();x[:,2]-=(r[b,2]-r[a,2])*np.arange(n)/n;x[:,2]-=x[:,2].mean()
    # contacts, measured on the exported loop
    GG={}
    for k in BN:
        p=M.N[M.PA[M.N.index(k)]];m=R.from_quat(rot[k]).as_matrix();GG[k]=m if k=='pelvis' else GG[p]@m
    P=M.fk(GG,x);stride=spd*(b-a)*dt;con={}
    for s in 'lr':
        bz=P['ball_'+s];v=np.gradient(np.concatenate([bz[-3:],bz,bz[:3]]),axis=0)[3:-3]*n/((b-a)*dt);v[:,2]+=spd
        low=np.minimum(bz[:,1]-BALL,P['foot_'+s][:,1]-ANK)
        con[s]=((np.abs(v[:,2])<spd*.42+.25)&(low<.05))
    def rng(m):
        i=np.where(m&~np.roll(m,1))[0];best=None
        for s0 in i:
            k=0
            while m[(s0+k)%n] and k<n:k+=1
            if best is None or k>best[1]:best=(int(s0),k)
        return [best[0]/n,(best[0]+best[1])/n] if best else None
    c=dict(dur=(b-a)*dt,speed=spd,stride=stride,contact={s:rng(con[s]) for s in 'lr'});c.update(pack(rot,x));out['clips'][name]=c
    print(name,{k:v for k,v in c.items() if k not in 'qr'},'seam deg',np.degrees(max(np.linalg.norm((R.from_quat(sample(L[k],np.array([float(a)]))[0])*R.from_quat(sample(L[k],np.array([float(b)]))[0]).inv()).as_rotvec()) for k in BN)).round(1),'foot low',[ (np.minimum(P['ball_'+s][:,1]-BALL,P['foot_'+s][:,1]-ANK).min()).round(3) for s in 'lr'],'hipY',x[:,1].mean().round(3))
def best(c,a,b,win=6):
    G,r,lo,dt=load(c);L=loc(G);bst=None
    for i in range(a-win,a+win+1):
        for k in range(b-win,b+win+1):
            if i<1 or k>=len(r)-1:continue
            e=sum((R.from_quat(L[t][i].as_quat()).inv()*R.from_quat(L[t][k].as_quat())).magnitude() for t in BN)
            if bst is None or e<bst[0]:bst=(e,i,k)
    return bst[1],bst[2]
def clip(name,c,a,b,contact,hd):
    G,r,lo,dt=load(c);r=r-[0,lo-BALL,0];Yv=yaw(-np.radians(hd));G={k:Yv@v for k,v in G.items()};r=(r-r[contact]*[1,0,1])@Yv.T;L=loc(G);t=np.arange(a,b,2.)
    rot={k:sample(L[k],t) for k in BN}
    for k in BN:
        for i in range(1,len(t)):
            if rot[k][i]@rot[k][i-1]<0:rot[k][i]*=-1
    x=np.stack([np.interp(t,np.arange(len(r)),r[:,i]) for i in range(3)],1)
    GG={}
    for k in BN:
        p=M.N[M.PA[M.N.index(k)]];m=R.from_quat(rot[k]).as_matrix();GG[k]=m if k=='pelvis' else GG[p]@m
    P=M.fk(GG,x);con={}
    for s in 'lr':
        bz=P['ball_'+s];sp=M.gf(np.linalg.norm(np.gradient(bz,axis=0),axis=1)*60,1);low=np.minimum(bz[:,1]-BALL,P['foot_'+s][:,1]-ANK);m=(sp<.9)&(low<.05);con[s]=[int(v) for v in m]
    ci=(contact-a)/2;k=int(ci);c=dict(fps=60,contactFrame=ci,contact=con,foot=P['ball_r'][k].round(3).tolist());c.update(pack(rot,x));out['clips'][name]=c
    print(name,len(t),'contact',ci,'foot at contact',P['ball_r'][k].round(2),'toe',P['toe_r'][k].round(2),'plant ball',P['ball_l'][k].round(2),'v',(np.diff(x[:4],axis=0)*60).round(1)[0],'\n L',''.join(map(str,con['l'])),'\n R',''.join(map(str,con['r'])))
def idle(c,a,b):
    G,r,lo,dt=load(c);r=r-[0,lo-BALL,0];h=M.heading(G)[a:b].mean();Yv=yaw(-h);G={k:Yv@v for k,v in G.items()};r=(r-r[a:b].mean(0)*[1,0,1])@Yv.T;L=loc(G)
    n=96;ph=np.arange(n)/n;t=a+(b-a-1)*(.5-.5*np.cos(ph*2*np.pi));rot={k:sample(L[k],t) for k in BN};x=np.stack([np.interp(t,np.arange(len(r)),r[:,i]) for i in range(3)],1)
    c=dict(dur=5.2,speed=0);c.update(pack(rot,x));out['clips']['idle']=c;P=M.fk(G,r);print('idle feet',P['foot_l'][a],P['foot_r'][a],'hipY',x[:,1].mean())
if __name__=='__main__':
    for n,c,a,b in(('walk','16_15',152,287),('jog','16_35',5,102),('sprint','09_01',4,86)):
        a,b=best(c,a,b);loop(n,c,a,b)
    a,b=best('16_45',14,99);loop('run','16_45',a,b)
    clip('shot','11_01',330,540,407,-8);clip('pass','10_01',524,700,601,-14)
    for c in('10_01','11_01','10_02'):
        G,r,lo,dt=load(c);v=np.linalg.norm(np.gradient(M.gf(r,3,axis=0),axis=0),axis=1)/dt;print(c,'still',[round(float(x),2) for x in v[:400:30]])
    idle('10_01',5,235)
    out['skeleton']=dict(names=[x['name'] for x in j['nodes'][:53]],parents=[int(p) for p in M.b['parent']],offsets=[[round(float(v),5) for v in x['translation']] for x in j['nodes'][:53]]);out['ball']=float(BALL);out['ankle']=float(ANK)
    json.dump(out,open('motion.json','w'),separators=(',',':'));import os;print(os.path.getsize('motion.json'))
