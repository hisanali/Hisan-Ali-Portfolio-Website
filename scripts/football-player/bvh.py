import numpy as np
def rot(ax,d):
    a=np.radians(d); c,s=np.cos(a),np.sin(a); R=np.zeros((len(a),3,3)); i,j,k={'X':(0,1,2),'Y':(1,2,0),'Z':(2,0,1)}[ax]
    R[:,i,i]=1;R[:,j,j]=c;R[:,k,k]=c;R[:,j,k]=-s;R[:,k,j]=s; return R
def read(f):
    t=open(f).read().split(); i=0;J=[];st=[]
    while t[i]!='MOTION':
        w=t[i]
        if w in('ROOT','JOINT'): J.append(dict(n=t[i+1],p=st[-1] if st else -1,ch=[])); cur=len(J)-1;i+=2
        elif w=='End': J.append(dict(n=J[cur]['n']+'_end',p=cur,ch=[]));cur=len(J)-1;i+=2
        elif w=='{': st.append(cur);i+=1
        elif w=='}': st.pop();cur=st[-1] if st else -1;i+=1
        elif w=='OFFSET': J[cur]['o']=np.array([float(x) for x in t[i+1:i+4]]);i+=4
        elif w=='CHANNELS': n=int(t[i+1]);J[cur]['ch']=t[i+2:i+2+n];i+=2+n
        else:i+=1
    i+=1; n=int(t[i+1]); i+=2; dt=float(t[i+2]); i+=3
    D=np.array(t[i:],float).reshape(n,-1)
    G=[];P=[];c=0
    for j in J:
        R=np.tile(np.eye(3),(n,1,1)); o=np.tile(j['o'],(n,1))
        for ch in j['ch']:
            v=D[:,c];c+=1
            if ch.endswith('position'): o[:,'XYZ'.index(ch[0])]=v+ (0 if j['p']<0 else j['o']['XYZ'.index(ch[0])])*0
            else: R=R@rot(ch[0],v)
        if j['p']<0: G.append(R);P.append(o)
        else: G.append(G[j['p']]@R);P.append(P[j['p']]+np.einsum('nij,nj->ni',G[j['p']],np.tile(j['o'],(n,1))))
    rest=[]
    for j in J: rest.append(j['o']*0 if j['p']<0 else rest[j['p']]+j['o'])
    return dict(names=[j['n'] for j in J],par=[j['p'] for j in J],R=np.array(G),P=np.array(P),rest=np.array(rest),dt=dt,n=n)
if __name__=='__main__':
    import glob,sys
    for f in sorted(glob.glob(sys.argv[1]+'/*.bvh')):
        b=read(f);N=b['names'];r=b['P'][0];leg=b['rest'][0,1]-b['rest'][N.index('LeftFoot'),1]
        if f.endswith('02_01.bvh'): print(N, b['dt'], leg); print(dict(zip(N,b['rest'].round(1).tolist())))
        k=0.92/leg; v=np.linalg.norm(np.diff(r[:,[0,2]],axis=0),axis=1)/b['dt']*k
        w=max(1,int(.1/b['dt'])); v=np.convolve(v,np.ones(w)/w,'same')
        lt=b['P'][N.index('LeftToeBase')][:,1]*k;rt=b['P'][N.index('RightToeBase')][:,1]*k
        print(f[-9:-4],b['n'],'%.2fs'%(b['n']*b['dt']),'speed',np.round(v[::max(1,len(v)//12)],1), 'toeY max',lt.max().round(2),rt.max().round(2),'travel',np.round((r[-1]-r[0])*k,1))
