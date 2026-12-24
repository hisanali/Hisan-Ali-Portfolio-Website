# car/esc.json|raw -> car/parts.json|raw : parts by group (body, 4 doors, steer, wheel) and kind, badges removed
import json,numpy as np
from PIL import Image
J=json.load(open('car/esc.json'));raw=open('car/esc.raw','rb').read(); a=lambda q,t='<f4':np.frombuffer(raw,t,q[1],q[0])
from scipy.sparse import coo_matrix; from scipy.sparse.csgraph import connected_components
T5=np.asarray(Image.open('car/esc-t1.jpeg').convert('RGB'))/255.
K=dict(paint=0,solid=1,glass=2,head=3,tail=4,amber=5,cluster=6,centre=7,wood=8,cabin=9,hvac=10)
CREST=[((-.01,1.07,2.68),(8,12)),((-.01,1.345,-2.57),(34,53)),((.45,1.335,.62),(37,38,39,48,49,52)),((.95,.42,1.70),(81,))] # the maker's crest comes off: our own badge is drawn in car.js
M=J['mats']; G={}
def lin(c): return np.asarray(c)
drop_nodes={10,11,63,64,32,35,9,37,38,39,51}
def add(g,k,P,N,C,I): G.setdefault((g,k),[]).append((P,N,C,I))
fix=np.array([0.01,0,0]) # model sits a centimetre to the right
for n,p in enumerate(J['list']):
    if n in drop_nodes: continue
    mi=p['mat']; m=M[mi]; name=m['name']; P=a(p['pos']).reshape(-1,3)+fix; N=a(p['nor']).reshape(-1,3); U=a(p['uv']).reshape(-1,2); I=a(p['ix'],'<u4').reshape(-1,3)
    _,inv=np.unique(np.round(P,4),axis=0,return_inverse=True); inv=inv.ravel(); T=inv[I]; c,l=connected_components(coo_matrix((np.ones(len(T)*2),(np.r_[T[:,0],T[:,1]],np.r_[T[:,1],T[:,2]])),shape=(inv.max()+1,)*2),False); lt=l[T[:,0]]
    wheel=next((x for x in p['path'] if x.startswith('Wheel_')),None)
    if wheel and wheel!='Wheel_FL': continue
    for q in np.unique(lt):
        F=I[lt==q]; vi,F2=np.unique(F,return_inverse=True); F2=F2.reshape(-1,3); p3=P[vi]; lo=p3.min(0); hi=p3.max(0); ce=(lo+hi)/2; d=np.linalg.norm(hi-lo); s=1 if ce[0]>0 else -1; ax=abs(ce[0]); inner=0 if lo[0]*hi[0]<0 else min(abs(lo[0]),abs(hi[0]))
        if any(n in ns and np.linalg.norm(ce-np.array(x))<.09 and d<(.1 if n in(47,48,49,37,38,39,52,81) else .3) for x,ns in CREST): continue
        if d<(.006 if n in (8,34,12,53) else .010): continue
        g='body'
        if wheel: g='wheel'
        elif name=='interior' or n in range(37,59):
            if inner>.60 and max(abs(lo[0]),abs(hi[0]))>.757 and not (lo[2]>.76 and lo[1]>1.1 and max(abs(lo[0]),abs(hi[0]))<.82) and lo[1]>.5 and hi[1]<1.93:
                if lo[2]>-.12 and hi[2]<1.2: g='doorF'
                elif lo[2]>-1.2 and hi[2]<.02: g='doorR'
            if .2<ce[0]<.68 and hi[0]<.75 and lo[0]>.14 and .98<ce[1]<1.42 and .38<ce[2]<.72 and lo[2]>.34 and hi[2]<.76 and lo[1]>.95: g='steer'
        elif inner>.64 and lo[1]>.44:
            if lo[2]>-.09 and hi[2]<1.18: g='doorF'
            elif lo[2]>-1.19 and hi[2]<.0: g='doorR'
        if g=='doorF' and s>0 and hi[0]<.80 and d>.04: print('LF',n,round(d,2),lo.round(2),hi.round(2),len(F))
        if name=='mirror' and ax>.8: g='doorF'
        if g.startswith('door'): g+='L' if s>0 else 'R'
        col=np.array(m['color'][:3]); r,me=m['rough'],m['metal']; k='solid'
        if name=='BodyPaint': k='paint'
        elif name=='EXT_Glass': k='glass'
        elif n in (30,31): k='tail'
        elif n in (65,72): k='tail' if n==72 else None; 
        elif mi==0: k='amber'
        elif n in (15,16,24): k=None
        elif n==23: k='head'
        elif n==36 or n==17: k='solid'; col=np.array([.6,.6,.6]); r,me=.3,.8
        elif mi==21: k='cluster'
        elif mi==22: k='centre'
        elif n==41: k='hvac'
        elif mi in (18,19,24): col=np.array([.01,.01,.012]); r=.1;me=0
        elif mi==20: k='wood'
        elif mi==9: col=np.array([.62,.62,.64]); r=.16
        elif mi==12: col=np.array([.75,.77,.8]); r=.04
        elif mi==27: col=np.array([.016,.016,.017]); r=.86; me=0
        elif mi==29: r=.3
        elif mi==23:
            k='cabin'; me=0; r=.62; tan=np.array([.30,.155,.075]); dark=np.array([.028,.026,.026]); light=np.array([.42,.38,.33]); col=dark
            if ce[1]>1.62 and not g.startswith('door'): col=light
            elif g.startswith('door'): col=tan if .85<ce[1]<1.12 and d>.25 else dark
            elif g=='steer': col=dark
            elif .5<ce[1]<1.66 and -2.0<ce[2]<.42 and .16<ax<.72 and lo[1]>.42 and d>.016: col=tan
            elif hi[1]<.72: col=np.array([.045,.04,.037])
        if k is None: continue
        C=np.repeat(np.r_[col,r,me][None],len(vi),0)
        if mi==5: uv=U[vi]%1.0; tx=T5[(uv[:,1]*1023).astype(int),(uv[:,0]*1023).astype(int)]; C[:,:3]=np.where(tx.max(1,keepdims=True)>.75,.25*tx**2.2,tx**2.2); C[:,3]=.35; C[:,4]=.3
        if mi in(18,19): pass
        if k in('cluster','centre','hvac'): u=U[vi]; C[:,:2]=(u-u.min(0))/(u.max(0)-u.min(0)); C[:,2]=0
        add(g,K[k],p3,N[vi],C,F2)
out=[];ch=[];off=0
for (g,k),L in sorted(G.items()):
    o=0;Ps,Ns,Cs,Is=[],[],[],[]
    for P,N,C,I in L: Ps.append(P);Ns.append(N);Cs.append(C);Is.append(I+o);o+=len(P)
    P,N,C,I=[np.concatenate(x) for x in(Ps,Ns,Cs,Is)]
    e={'g':g,'k':k,'v':len(P),'i':I.size}
    for nm,x,t in(('P',P,'<f4'),('N',N,'<f4'),('C',C,'<f4'),('I',I,'<u4')): b=x.astype(t).tobytes(); e[nm]=off; off+=len(b); ch.append(b)
    out.append(e); print(g,k,len(P),I.size//3,P.min(0).round(2),P.max(0).round(2))
open('car/parts.json','w').write(json.dumps(out)); open('car/parts.raw','wb').write(b''.join(ch))
