# Loads the CC0 MakeHuman base mesh, morph targets, rig and worn items.
import json,gzip,struct,glob,os
import numpy as np
V=os.environ['MH_ASSETS']+'/vrm-avatar-maker/web/assets/'
T=os.environ['MH_TARGETS']+'/makehuman/makehuman/data/targets/'
D={'f':'<f4','I':'<u4','h':'<i2','H':'<u2'}
def load(bin_,layout):
    raw=gzip.open(bin_).read(); out={}
    for k,l in layout.items():
        off,n,t=l[:3]; f=l[3] if len(l)>3 else None
        sz=np.dtype(D[t]).itemsize; b=np.frombuffer(raw,np.uint8,n*sz,off)
        if f=='planes': a=(b[:n].astype(np.uint16)|(b[n:].astype(np.uint16)<<8)).astype('<u2').view(D[t])
        elif f=='xyz': a=(b[:n].astype(np.uint16)|(b[n:].astype(np.uint16)<<8)).astype('<u2').view(D[t]).reshape(3,-1).T.ravel()
        else: a=np.frombuffer(raw,D[t],n,off)
        out[k]=a.copy()
    return out
J=lambda n:json.load(open(V+n+'.json'))
def base():
    b=J('base'); d=load(V+'base.bin.gz',b['layout']); r=J('rig'); s=load(V+'skin.bin.gz',r['layout'])
    return dict(P=d['positions'].reshape(-1,3).astype(float),src=d['source'].astype(int),uv=d['uv'].reshape(-1,2),tri=d['indices'].reshape(-1,3).astype(int),rig=r,joints=s['joints'].reshape(-1,4).astype(int),weights=s['weights'].reshape(-1,4).astype(float))
def target(P,name,w):
    a=[l.split() for l in open(T+name+'.target') if l.strip() and l[0]!='#']
    i=np.array([int(x[0]) for x in a],int);
    if not a: return
    v=np.array([[float(y) for y in x[1:4]] for x in a]); ok=i<len(P)
    P[i[ok]]+=w*v[ok]
def item(name):
    j=J('items/'+name); d=load(V+'items/'+name+'.bin.gz',j['layout'])
    return dict(info=j,src=d['source'].astype(int),uv=d['uv'].reshape(-1,2),tri=d['indices'].reshape(-1,3).astype(int),refs=d['refs'].reshape(-1,3).astype(int),w=d['weights'].reshape(-1,3).astype(float),off=d['offsets'].reshape(-1,3).astype(float),hide=d['delete'].astype(int))
def fit(it,P):
    sc=it['info']['scale']; s=np.ones(3)
    for k,a in enumerate('xyz'):
        if sc.get(a): s[k]=abs(P[int(sc[a][0]),k]-P[int(sc[a][1]),k])/sc[a][2]
    return (P[it['refs']]*it['w'][...,None]).sum(1)+it['off']*s
def itemskin(it,b):
    n=len(b['rig']['bones']); W=np.zeros((len(it['refs']),n))
    for r in range(3):
        for k in range(4): np.add.at(W,(np.arange(len(W)),b['joints'][it['refs'][:,r],k]),b['weights'][it['refs'][:,r],k]*it['w'][:,r])
    return np.clip(W,0,None)
def dense(b):
    W=np.zeros((len(b['P']),len(b['rig']['bones'])))
    for k in range(4): np.add.at(W,(np.arange(len(W)),b['joints'][:,k]),b['weights'][:,k])
    return W
