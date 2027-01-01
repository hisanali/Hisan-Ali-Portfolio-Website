# Omani dress, drawn and cut from scratch: the kumma's thread patterns, the massar's paisley, and the embroidered edges that are laid on to a dishdasha (round neck, chest slit, cuffs, the furakha tassel) or on to a woman's dress.
import numpy as np
from PIL import Image, ImageDraw
CELL=256
def thread(rgb,seed): # cotton is never one flat colour
    r=np.random.RandomState(seed); h,w=rgb.shape[:2]; y,x=np.mgrid[0:h,0:w]; return np.clip(rgb*(1+.035*np.sin(x*1.9)*np.sin(y*1.7)+r.normal(0,.018,(h,w)))[...,None],0,255)
def finish(im,seed,size=(CELL,CELL)): return Image.fromarray(thread(np.asarray(im.convert('RGB').resize(size,Image.LANCZOS),float),seed).astype('uint8')).convert('RGBA')
KUMMA=[(('#6b4327','#b58a55'),0),(('#0f6a72','#d0a24a'),1),(('#7c1f2b','#c9a15a'),2),(('#2c3b63','#8fa6c8'),3),(('#9b8a6c','#c9bda2'),0),(('#2f5b36','#c79a3e'),2),(('#33302e','#a8763a'),1),(('#8a3f1f','#3f6f78'),3)]
def kumma(i):
    """a quarter of a cap, unrolled: the worked band (below) and a quarter of the crown (above, its middle at the top). Small eyelets fill the ground, as on the real thing"""
    (a,b),kind=KUMMA[i]; n=1024; im=Image.new('RGB',(n,n),'#dedacd'); d=ImageDraw.Draw(im); Y=lambda v:n*(1-v); hole='#c3bcaa'
    for r in range(3,41):
        for c in range(0,64):
            x,y=(c+(r%2)*.5)*16,Y(r*.0156); d.ellipse([x-2.6,y-2.6,x+2.6,y+2.6],fill=hole)
    def zig(v,h,k,col,w): d.line([(j*n/(2*k),Y(v+(h if j%2 else 0))) for j in range(2*k+1)],fill=col,width=w,joint='curve')
    def rule(v,col,w): d.line([(0,Y(v)),(n,Y(v))],fill=col,width=w)
    for v,s in((.035,1),(.625,-1)): rule(v,a,9); rule(v+s*.022,b,5); zig(v+s*.034,s*.030,16,a,7); rule(v+s*.075,b,5)
    m=6; W=n/m
    def poly(cx,cy,r,k,turn=0,inner=None,**o): d.polygon([(cx+np.cos(turn+j*np.pi/k)*(r if j%2==0 or inner is None else r*inner),cy+np.sin(turn+j*np.pi/k)*(r if j%2==0 or inner is None else r*inner)) for j in range(2*k)],**o)
    for j,mid,half in [(j,mid,half) for mid,half in((.225,0),(.435,.5)) for j in range(-1,m+1)]:
        cx=(j+.5+half)*W; cy=Y(mid); e=cx+W/2
        if kind==0: # eight-pointed stars between diamonds
            poly(cx,cy,78,8,0,.62,fill=a); poly(cx,cy,50,8,0,.62,fill='#dedacd'); poly(cx,cy,30,4,0,.5,fill=b); d.ellipse([cx-8,cy-8,cx+8,cy+8],fill=a)
            for s in(-1,1): poly(e,cy+s*70,40,2,0,.62,fill=b); poly(e,cy+s*70,18,2,0,.62,fill=a); poly(cx,cy+s*112,18,2,0,.6,fill=a)
            poly(e,cy,24,4,0,.45,fill=a)
        elif kind==1: # a creeper that runs round the head, a leaf in each turn
            for q in np.linspace(0,1,60):
                x=cx-W/2+q*W; y=cy+62*np.cos(q*2*np.pi); d.ellipse([x-6,y-6,x+6,y+6],fill=a)
            for s,ox in((1,0),(-1,W/2)):
                x0=cx-W/2+ox; y0=cy-s*18
                for t in(-.9,-.45,0,.45,.9): ex,ey=x0+58*np.sin(t),y0-s*58*np.cos(t)*1.1+s*20; d.line([(x0,y0+s*30),(ex,ey)],fill=a,width=6); d.ellipse([ex-13,ey-13,ex+13,ey+13],fill=b if t else a)
                poly(x0,y0+s*96,17,4,0,.4,fill=b)
        elif kind==2: # little arches, a palm in each
            for r,c,w in((74,a,13),(54,b,7)): d.arc([cx-r,cy-r-40,cx+r,cy+r-40],180,360,fill=c,width=w); d.line([(cx-r+w/2,cy-40),(cx-r+w/2,cy+112)],fill=c,width=w); d.line([(cx+r-w/2,cy-40),(cx+r-w/2,cy+112)],fill=c,width=w)
            d.line([(cx,cy+108),(cx,cy-22)],fill=a,width=8)
            for t in(-1.2,-.75,-.3,.3,.75,1.2): d.line([(cx,cy-14),(cx+40*np.sin(t),cy-14-34*np.cos(t)+18*abs(t))],fill=a,width=8)
            poly(cx,cy+66,22,4,0,.5,fill=b); poly(e,cy-104,24,4,0,.45,fill=b)
        else: # stepped diamonds
            for r,c in((92,a),(74,'#dedacd'),(58,b),(40,'#dedacd'),(24,a)):
                for q in range(-r,r,12): w=r-abs(q+6); w=max(4,int(w//12)*12+4); d.rectangle([cx-w*.86,cy+(q)*1.35,cx+w*.86,cy+(q+12)*1.35],fill=c)
            for s in(-1,1): poly(e,cy+s*96,30,4,0,.45,fill=a); d.ellipse([e-7,cy+s*96-7,e+7,cy+s*96+7],fill=b)
    # the crown: rays that close on the middle
    t0=.70
    for j in range(-1,9):
        cx=(j+.5)*n/8; d.polygon([(cx-46,Y(t0+.02)),(cx+46,Y(t0+.02)),(cx+10,Y(.97)),(cx-10,Y(.97))],outline=a if j%2 else b,width=9); d.line([(cx,Y(t0+.05)),(cx,Y(.95))],fill=b if j%2 else a,width=8); poly(cx,Y(t0+.075),20,4,0,.5,fill=a)
    for v,c,w in((t0-.012,a,10),(t0+.13,b,7),(t0+.20,a,8),(.985,a,16)): rule(v,c,w)
    return finish(im,i)
MASSAR=[('#e6dcc4','#8e2430','#2f6a70','#c08a34'),('#2f7f86','#f0e4c4','#9c2c36','#d9a441'),('#ece8dd','#2f4f86','#8fb0c9','#b5893a'),('#c98f2f','#7a2323','#f0e2b8','#2c5a55'),('#6d2a4e','#ecd2a8','#c0567a','#d8a23c'),('#e9e2d2','#4c6b3a','#b4552e','#c49a45'),('#a63a2a','#f1dfb6','#27555a','#dba342'),('#d9d4ca','#4a4644','#8b7d6c','#a8433a')]
def massar(i):
    """printed Kashmir wool: a field of paisley, denser towards a border of stripes and small buds along the lower edge"""
    g,a,b,c=MASSAR[i]; n=1024; im=Image.new('RGB',(n,n),g); d=ImageDraw.Draw(im); R=np.random.RandomState(40+i); Y=lambda v:n*(1-v)
    def bud(cx,cy,s,turn,flip,cols):
        t=np.linspace(0,2*np.pi,40); y=-np.cos(t); x=np.sin(t)*np.sin(t/2)**1.3*.62; x=x+.34*np.clip(-y-.1,0,2)**2*flip # a drop whose tip curls over
        for k,col in zip((1,.74,.46,.22),cols): px=x*k*s; py=(y*k+(1-k)*.42)*s; X=cx+px*np.cos(turn)-py*np.sin(turn); Z=cy+px*np.sin(turn)+py*np.cos(turn); d.polygon(list(zip(X,Z)),fill=col)
    for q in range(3): # stems run behind
        for x in range(0,n,4): y=Y(.42+.22*q)+34*np.sin(x/n*2*np.pi*3+q*1.7); d.ellipse([x-3,y-3,x+3,y+3],fill=b)
    for r in range(5):
        for k in range(-1,7):
            cx=(k+.5*(r%2)+.25)*n/6+R.uniform(-12,12); cy=Y(.36+.145*r)+R.uniform(-10,10); s=R.uniform(56,74); f=1 if (r+k)%2 else -1; bud(cx,cy,s,R.uniform(-.35,.35)+(np.pi if r%2 else 0),f,(a,g,b if (k+r)%3 else c,a))
            for t in range(6): x,y=cx+n/12+16*np.cos(t*1.047),cy+16*np.sin(t*1.047); d.ellipse([x-8,y-8,x+8,y+8],fill=c)
            d.ellipse([cx+n/12-7,cy-7,cx+n/12+7,cy+7],fill=a)
    d.rectangle([0,Y(.27),n,n],fill=a)
    for v0,v1,col in((.262,.250,c),(.240,.232,g),(.060,.050,c),(.040,.030,g),(.012,0,c)): d.rectangle([0,Y(v0),n,Y(v1)],fill=col)
    for k in range(-1,17): cx=(k+.5)*n/16; bud(cx,Y(.148),40,0,1 if k%2 else -1,(g,a,c,g)); d.ellipse([cx+n/32-6,Y(.205)-6,cx+n/32+6,Y(.205)+6],fill=c); d.ellipse([cx+n/32-6,Y(.092)-6,cx+n/32+6,Y(.092)+6],fill=b)
    # the weave dulls it: it is wool, not a print on plastic
    x=np.asarray(im,float); m=x.mean(2,keepdims=True); return finish(Image.fromarray(np.clip(m+(x-m)*.80,0,235).astype('uint8')),60+i)
TRIM=[('#d6d1c4','#c2b9a4','#a89c82'),('#d6d1c4','#b79a72','#c9b48e'),('#d6d1c4','#97a3ab','#bcc3c6'),('#d6d1c4','#9a6a5c','#c0a184'),('#d4cbb4','#b8995a','#9c8450'),('#1c1b1e','#b9b2a2','#8c8474'),('#1c1b1e','#b78a34','#7b2430'),('#7b1f2c','#d8a83c','#e6dcc0')]
def trims():
    """eight threads, one below the other. Each: a braid (seen across its width) and a plain twist of the same silk for cords and tassels"""
    n=8; im=Image.new('RGB',(512*4,512*4)); d=ImageDraw.Draw(im); H=256
    for i,(g,a,b) in enumerate(TRIM):
        y=i*H; d.rectangle([0,y,2048,y+159],fill=g); d.rectangle([0,y+160,2048,y+255],fill=a)
        for v,c,w in((10,a,11),(28,b,5),(131,b,5),(149,a,11)): d.line([(0,y+v),(2048,y+v)],fill=c,width=w)
        for k in range(-1,33): x=k*64+32; d.polygon([(x-28,y+80),(x,y+42),(x+28,y+80),(x,y+118)],fill=a); d.polygon([(x-12,y+80),(x,y+62),(x+12,y+80),(x,y+98)],fill=g); d.ellipse([x+32-7,y+46-7,x+32+7,y+46+7],fill=b); d.ellipse([x+32-7,y+114-7,x+32+7,y+114+7],fill=b)
        for k in range(0,2048,22): d.line([(k,y+162),(k+16,y+254)],fill=b,width=5)
    return finish(im,9,(512,512))
# ---- cutting: ribbons that lie on somebody's clothes and are carried by the same bones
class Cloth:
    def __init__(s,o):
        from scipy.spatial import cKDTree
        s.o=o; t=o['tri']; s.T=t[(o['skin'][t]<.5).sum(1)>1]; s.v=np.unique(s.T); s.kd=cKDTree(o['P'][s.v])
    def half(s,C,ax,u,w):
        """where the cloth meets the half plane through axis C, ax and direction u: pairs of (out, along), each a piece of one triangle"""
        P=s.o['P'][s.T]-C; k=P@w; out=[]
        for tr,q in zip(P[(k.min(1)<0)&(k.max(1)>0)],k[(k.min(1)<0)&(k.max(1)>0)]):
            e=[]
            for a,b in((0,1),(1,2),(2,0)):
                if (q[a]<0)!=(q[b]<0): e.append(tr[a]+(tr[b]-tr[a])*(q[a]/(q[a]-q[b])))
            e=np.array(e); r=e@u
            if len(e)==2 and r.min()>0: out.append((r[0],e[0]@ax,r[1],e[1]@ax))
        return np.array(out).reshape(-1,4)
    def carry(s,p,up=None):
        """the bones of the cloth under some points"""
        d,i=s.kd.query(p,k=6); J=s.o['J'][s.v[i]]; W=s.o['W'][s.v[i]]/(d+.004)[...,None]; nj=J.max()+1; F=np.zeros((len(p),nj))
        for a in range(6):
            for c in range(4): np.add.at(F,(np.arange(len(p)),J[:,a,c]),W[:,a,c])
        j=np.argsort(-F,1)[:,:4]; w=np.take_along_axis(F,j,1); return j,w/w.sum(1,keepdims=True)
    def part(s,P,uv,closed,grid):
        o=grid(P,uv,closed,'Head'); j,w=s.carry(o['P']); o['J']=np.pad(j,((0,0),(0,4-j.shape[1]))); o['W']=np.pad(w,((0,0),(0,4-w.shape[1]))); return o
def top(seg,x,ix=0): # the uppermost (or outermost) crossing at x
    a,b=seg[:,ix],seg[:,ix+2]; o=1-ix; c,d=seg[:,o],seg[:,o+2]; m=(np.minimum(a,b)<=x)&(np.maximum(a,b)>=x); 
    if not m.any(): return np.nan
    t=(x-a[m])/np.where(np.abs(b[m]-a[m])<1e-9,1e-9,b[m]-a[m]); return (c[m]+(d[m]-c[m])*np.clip(t,0,1)).max()
def fill(a): # over a gap, from either side of it
    g=np.isnan(a); a=a.copy(); a[g]=np.interp(np.where(g)[0],np.where(~g)[0],a[~g]); return a
def smooth(a,k=1): # round a ring
    for _ in range(k): a=(np.roll(a,1,0)+2*a+np.roll(a,-1,0))/4
    return a
def turned(P,out): # a ribbon must face away from the body
    return P
NECK=np.array([0,0,-.012]); NA=np.array([0,20,40,60,80,100,180]); NY=np.array([1.5145,1.5170,1.526,1.541,1.552,1.558,1.561])
def collarless(o):
    """a dishdasha has no collar. The stand-up one of the shirt this was cut from is pressed down to a round edge at the root of the neck"""
    P=o['P']; d=P-NECK; r=np.hypot(d[:,0],d[:,2]); f=np.clip((.150-r)/.055,0,1)*np.clip((P[:,1]-1.44)/.06,0,1)*(o['cloth']>.5); k=1-.08*f*f*(3-2*f); P[:,0]*=k; P[:,2]=NECK[2]+d[:,2]*k; d=P-NECK; r=np.hypot(d[:,0],d[:,2]); a=np.degrees(np.abs(np.arctan2(d[:,0],d[:,2]))); lim=np.interp(a,NA,NY); m=(r<.125)&(P[:,1]>lim-.004)&(P[:,1]>1.5)&(o['cloth']>.5); q=P[m,1]-(lim[m]-.004); P[m,1]=lim[m]-.004+.004*(1-np.exp(-q/.004)); k=1+.004/r[m]; P[m,0]*=k; P[m,2]=NECK[2]+d[m,2]*k; return o
def neckband(C,grid,wide=.0135,lift=.0030,n=72):
    th=np.linspace(0,2*np.pi,n+1); m=5; Q=np.zeros((m,n+1,2)); up=np.array([0,1.,0]); SG=[]
    for i,a in enumerate(th[:-1]):
        u=np.array([np.sin(a),0,np.cos(a)]); w=np.array([np.cos(a),0,-np.sin(a)]); s=C.half(NECK,up,u,w); s=s[(np.maximum(s[:,1],s[:,3])>1.46)&(np.minimum(s[:,0],s[:,2])<.16)]; SG.append(s); rs=np.linspace(.045,.150,106); ys=np.array([top(s,x) for x in rs]); k=np.nanargmax(np.where(np.isnan(ys),-9,ys-.15*rs)); rs,ys=rs[k:],ys[k:]; g=~np.isnan(ys); rs,ys=rs[g],ys[g]; L=np.concatenate([[0],np.cumsum(np.hypot(np.diff(rs),np.diff(ys)))]); t=np.linspace(0,wide,m); Q[:,i,0]=np.interp(t,L,rs); Q[:,i,1]=np.interp(t,L,ys)
    Q[:,-1]=Q[:,0]; Q0=Q.copy(); Q[:,:-1]=np.stack([smooth(q[:-1],3) for q in Q]); Q[:,-1]=Q[:,0]; d=np.gradient(Q,axis=0); d/=np.linalg.norm(d,axis=2,keepdims=True)+1e-9; nrm=np.stack([-d[...,1],d[...,0]],-1); nrm*=np.where(nrm[...,1:]<0,-1,1); up=np.maximum(((Q0-Q)*nrm).sum(-1),0)[:,:-1]; up=np.maximum(np.maximum(up,np.roll(up,1,1)),np.roll(up,-1,1)); up=np.stack([smooth(x,2) for x in np.maximum(up,up.mean(0)*.8)]); up=np.concatenate([up,up[:,:1]],1); lf=np.array([.0010,lift,lift*1.15,lift*1.05,.0016])[:,None]; Q=Q+nrm*(lf+up)[...,None]
    fine=np.linspace(0,m-1,17); need=np.zeros(n) # and the cloth nowhere shows above it
    for i in range(n):
        q=np.stack([np.interp(fine,np.arange(m),Q[:,i,k]) for k in(0,1)],1); y=np.array([top(SG[i],x) for x in q[:,0]]); need[i]=max(0,np.nanmax(np.where(np.isnan(y),-9,y+.0014-q[:,1])))
    need=np.minimum(need,.006); need=np.max([np.roll(need,k) for k in(-1,0,1)],0); need=np.maximum(smooth(need,2),need); print('neck lifts',need.max().round(4)); Q[...,1]+=np.r_[need,need[0]]
    P=np.stack([Q[...,0]*np.sin(th),Q[...,1],NECK[2]+Q[...,0]*np.cos(th)],-1); U=np.stack([np.broadcast_to(np.abs((th/(2*np.pi)*2)%2-1)*.98+.01,(m,n+1)),np.broadcast_to(np.linspace(.03,.97,m)[:,None],(m,n+1))],-1); return C.part(P,U,1,grid)
def chest(C,x,y): # how far out the front of the cloth is
    P=C.o['P'][C.T]; q=np.array([x,y]); A=P[:,0,:2]; B=P[:,1,:2]-A; D=P[:,2,:2]-A; det=B[:,0]*D[:,1]-B[:,1]*D[:,0]; det=np.where(np.abs(det)<1e-12,1e-12,det); e=q-A; s=(e[:,0]*D[:,1]-e[:,1]*D[:,0])/det; t=(B[:,0]*e[:,1]-B[:,1]*e[:,0])/det; m=(s>=-1e-4)&(t>=-1e-4)&(s+t<=1.0002); z=P[m,0,2]+s[m]*(P[m,1,2]-P[m,0,2])+t[m]*(P[m,2,2]-P[m,0,2]); return z.max() if len(z) else np.nan
def slit(C,grid,y0,y1,wide=.0090,n=34,lift=.0024):
    """the short opening down the chest, bound in the same braid and closed square"""
    ys=np.linspace(y0,y1,n); xs=np.linspace(-1,1,5); P=np.zeros((n,5,3)); U=np.zeros((n,5,2)); z=np.array([[chest(C,x*wide,y) for x in xs] for y in ys]); z=np.stack([fill(c) for c in z.T],1)
    z0=z.copy(); z[1:-1]=(z[:-2]+2*z[1:-1]+z[2:])/4; z=np.maximum(z,z0); z=np.maximum(z,np.maximum(np.roll(z,1,1),np.roll(z,-1,1))-.0012)
    for i,y in enumerate(ys): w=wide*min(1,(1-i/(n-1))*16+.80); P[i]=np.stack([xs*w,np.full(5,y),z[i]+lift*np.array([.25,1,1.1,1,.25])],-1); U[i]=np.stack([np.full(5,.01+.98*i/(n-1)*.62),(xs+1)/2*.94+.03],-1)
    return C.part(P[::-1],U[::-1],0,grid)
def furakha(C,grid,x,y0):
    """the tassel at the throat, which is dipped in scent: a cord, a bound knot and a skirt of silk"""
    prof=[(l*.74,r*.80) for l,r in((0,.0020),(.012,.0021),(.03,.0020),(.05,.0021),(.066,.0021),(.069,.0046),(.074,.0058),(.080,.0048),(.083,.0040),(.088,.0056),(.10,.0072),(.115,.0082),(.128,.0086),(.129,.0004))]; n=11; th=np.linspace(0,2*np.pi,n); P=np.zeros((len(prof),n,3)); U=np.zeros((len(prof),n,2)); zs=np.array([chest(C,x,y0-l) for l,_ in prof]); zs=np.maximum.accumulate(fill(zs))
    for i,(l,r) in enumerate(prof): c=np.array([x+.0012*np.sin(l*70),y0-l,zs[i]+r*.8+.0016]); P[i]=c+np.stack([r*np.sin(th),0*th,r*np.cos(th)*.8],-1); U[i]=np.stack([.02+.12*np.abs(th/np.pi-1)+.05*l,np.full(n,.05+.9*(i%2))],-1)
    o=C.part(P[::-1],U[::-1],1,grid); j,w=C.carry(np.array([[x,y0-.05,zs[4]]])); o['J'][:]=np.pad(j,((0,0),(0,4-j.shape[1]))); o['W'][:]=np.pad(w,((0,0),(0,4-w.shape[1]))); return o
def ending(s,ls,drop):
    """how far along the outer cloth goes before it stops, or falls back to what is worn under it"""
    e=np.nan; r0=np.nan
    for l in ls:
        r=top(s,l,1) if len(s) else np.nan
        if np.isnan(r) or r<r0-drop: break
        e,r0=l,r
    return e
def cuff(C,grid,a,b,wide=.024,n=48,lift=.0026,back=.0005,drop=0):
    """round the end of a sleeve. a, b: elbow and wrist"""
    ax=(b-a)/np.linalg.norm(b-a); e1=np.cross(ax,[0,0,1.]); e1/=np.linalg.norm(e1); e2=np.cross(ax,e1); L=np.linalg.norm(b-a); th=np.linspace(0,2*np.pi,n+1); S=[]
    for t in th[:-1]: u=np.cos(t)*e1+np.sin(t)*e2; s=C.half(a,ax,u,np.cross(ax,u)); S.append(s[(s[:,0]<.13)&(s[:,2]<.13)&(np.maximum(s[:,1],s[:,3])>L*.5)])
    end=(np.nanmedian([ending(s,np.arange(L*.6,L*1.06,.003),drop) for s in S]) if drop else np.median([np.maximum(s[:,1],s[:,3]).max() for s in S if len(s)]))-back; m=4; ls=np.linspace(end-wide,end,m); R=np.array([[top(s,l,1) if len(s) else np.nan for s in S] for l in ls])
    for r in R: g=np.isnan(r); r[g]=np.interp(np.where(g)[0],np.where(~g)[0],r[~g],period=n) if (~g).any() else .05
    R=np.stack([np.maximum(smooth(r,2),r) for r in R])+np.array([.0003,lift,lift,.0006])[:,None]; R=np.concatenate([R,R[:,:1]],1); P=a+ls[:,None,None]*ax+R[...,None]*(np.cos(th)[:,None]*e1+np.sin(th)[:,None]*e2); U=np.stack([np.broadcast_to(np.abs((th/(2*np.pi)*2)%2-1)*.60+.01,(m,n+1)),np.broadcast_to(np.linspace(.97,.03,m)[:,None],(m,n+1))],-1); return C.part(P,U,1,grid)
def hem(C,grid,wide,n=120,lift=.0040,m=5):
    """round the foot of a long shirt, following its edge up and down and over the slits at its sides"""
    th=np.linspace(0,2*np.pi,n+1); up=np.array([0,1.,0]); S=[]
    for t in th[:-1]: S.append(C.half(np.zeros(3),up,np.array([np.sin(t),0,np.cos(t)]),np.array([np.cos(t),0,-np.sin(t)])))
    y=fill(np.array([ending(s,np.arange(.52,.2,-.003),.02) for s in S])); open_=np.array([np.take(y,range(i-2,i+3),mode='wrap').min()<np.median(y)-.035 for i in range(n)]); y[open_]=np.nan; y=fill(y); med=np.array([np.median(np.take(y,range(i-3,i+4),mode='wrap')) for i in range(n)]); y=smooth(med,3)+.002; print('hem',y.min().round(3),y.max().round(3)); q=np.linspace(1,0,m)
    R=np.array([[top(s,y[i]+wide*k,1) if len(s) else np.nan for i,s in enumerate(S)] for k in q])
    for r in R: g=np.isnan(r); r[g]=np.interp(np.where(g)[0],np.where(~g)[0],r[~g],period=n) if (~g).any() else .2
    R=np.stack([np.maximum(np.median(np.stack([np.roll(r,k) for k in range(-2,3)]),0),r) for r in R]); R[-1]=np.maximum(R[-1],R[-2]-.004); R=np.stack([np.maximum(smooth(r,2),r) for r in R])+lift*np.array([.2]+[1]*(m-2)+[.5])[:,None]; R=np.concatenate([R,R[:,:1]],1); y=np.r_[y,y[0]]; H=y+wide*q[:,None]; P=np.stack([R*np.sin(th),H,R*np.cos(th)],-1); U=np.stack([np.broadcast_to(np.abs((th/(2*np.pi)*4)%2-1)*.98+.01,R.shape),np.broadcast_to(np.linspace(.97,.03,m)[:,None],R.shape)],-1); o=C.part(P,U,1,grid); c=np.r_[open_,open_[0]]; o['tri']=o['tri'][~c[o['tri']%(n+1)].any(1)]; return o # nothing hangs across the slits
# ---- what goes on the head
def cap(grid):
    th=np.linspace(0,2*np.pi,49); c=np.array([0,0,.019]); rows=[(-.02,-.004,.965),(0,0,1.0),(.03,.004,1.010),(.2,.022,1.014),(.42,.043,1.004),(.60,.058,.982),(.67,.0655,.945),(.70,.0700,.890),(.74,.0726,.80),(.80,.0735,.64),(.88,.0728,.40),(.95,.0718,.18),(1,.0715,.001)]; P=np.zeros((len(rows),49,3)); U=np.zeros((len(rows),49,2))
    for i,(v,y,r) in enumerate(rows): f=1-max(0,v)*.45; P[i]=np.stack([.0935*r*np.sin(th),1.7015+y+.011*np.cos(th)*f+.003*np.cos(2*th)*(1-max(0,v))+.0022*np.cos(3*th+1)*min(1,max(0,y)/.07)*r-.0042*np.exp(-((r*np.sin(th)-.12)/.20)**2)*(r<.9)+max(0,y-.02)*(.035*np.sin(2*th+.7)+.03*np.sin(5*th+2))*(r>.5),.1130*r*np.cos(th)],1)+c; U[i]=np.stack([np.abs(((th/(2*np.pi)*4)%2)-1)*.98+.01,np.full(49,.012+.976*max(0,v))],1)
    return grid(P,U,1,'Head')
def wound(grid,join):
    """a massar: a square of fine wool folded to a band and wound tight. Flat laps, each lying over the last at its own slant and crossing above the brow, the crown covered, one corner left at the nape"""
    c=np.array([0,1.703,.019]); rx,rz=.0915,.1105; th=np.linspace(0,2*np.pi,57); nb=9; out=[]
    #      height  half-width stand-off  slant  where   print from/to
    for k,(y0,h,tk,tilt,ph,v0,v1) in enumerate([(.017,.024,.0050,.004,.4,.30,.86),(.044,.022,.0065,-.013,.9,.50,.98),(.031,.019,.0098,.018,-.35,.02,.52),(.051,.016,.0105,.013,2.2,.36,.76),(.017,.0150,.0115,-.013,.55,.30,.70)]):
        s=np.linspace(-1,1,nb); P=np.zeros((nb,57,3)); U=np.zeros((nb,57,2))
        for i,a in enumerate(s):
            y=y0+a*h*(1+.16*np.sin(th*2+ph*3))+tilt*np.sin(th+ph)*1.25+.009*np.cos(th)*(1-y0*8)*(k in(0,4)); sh=1-.30*np.clip((y-.024)/.050,0,1.4)**2
            body=(1-abs(a)**5)**.5; fold=.0011*np.sin(a*7+k+.9*np.sin(th+ph))+.0009*np.sin(th*5+a*3+k*2); r=tk*(.12+.88*body)+fold*body-.004*(abs(a)>.99)
            P[i]=np.stack([(rx*sh+r)*np.sin(th),y,(rz*sh+r)*np.cos(th)],1)+c; U[i]=np.stack([np.abs(((th/(2*np.pi)*4+k*.37)%2)-1)*.98+.01,np.full(57,v0+(v1-v0)*(a+1)/2)],1)
        out.append(grid(P,U,1,'Head'))
    rr=[1,.93,.80,.62,.42,.2,.001]; hh=[.052,.064,.0725,.0765,.078,.0785,.0785]; P=np.zeros((7,57,3)); U=np.zeros((7,57,2)) # the crown, gathered a little to one side
    for i,(q,y) in enumerate(zip(rr,hh)): f=.0022*np.sin(th*3+q*5)*q+.0014*np.sin(th*7+q*9)*q; P[i]=np.stack([rx*.99*q*np.sin(th)+.006*(1-q),y+f,rz*.99*q*np.cos(th)-.004*(1-q)],1)+c; U[i]=np.stack([.5+.46*q*np.sin(th),.64+.33*q*np.cos(th)],1)
    out.append(grid(P,U,1,'Head')); a=np.linspace(0,1,8); b=np.linspace(-1,1,7); P=np.zeros((8,7,3)); U=np.zeros((8,7,2))
    for i,q in enumerate(a): w=.013+.011*q; P[i]=np.stack([w*b+.014+.006*q,0.018-.088*q-.010*q*np.abs(b),-(rz+.0135+.010*np.sin(q*2.6))-.0035*np.cos(b*5+q)],1)+c; U[i]=np.stack([.5+.30*b,np.full(7,.80-.78*q)],1)
    g=grid(P,U,0,'Head'); f=dict(g); f['tri']=g['tri'][:,::-1]; f['N']=-g['N']; return join(out+[g,f])

# ---- printed and worked cloth, by where on the body each texel lies; lighter or darker thread in the cloth's own colour
def flowers(a,b,step,rad,seed,petals=6,row=.5): # how much of a flower there is at each point of an unrolled cloth
    j=np.floor(b/step); i=np.floor(a/step+row*(j%2)); h=lambda k:np.modf(np.abs(np.sin(i*127.1+j*311.7+k*74.7+seed)*43758.5))[0]; x=a/step+row*(j%2)-i-.5+(h(1)-.5)*.22; y=b/step-j-.5+(h(2)-.5)*.22; r=np.hypot(x,y)*step/(rad*(.75+.5*h(3))); t=np.arctan2(y,x)+h(4)*6; e=.78+.22*np.cos(petals*t); return np.clip((e-r)*2.2,0,1),np.clip((.24-r)*8,0,1)
def printed(P): # a woman's dress: sprigs over the ground, close rows of work above the hem, down the front and at the ankles
    a=np.arctan2(P[...,0],P[...,2])*.17; y=P[...,1]; f,c=flowers(a,y,.046,.0105,3,5); k=1+.34*f-.40*c; s,_=flowers(a+.023,y+.023,.046,.0045,9,4); k=k+.20*s; arm=np.abs(P[...,0])>.24
    for y0,y1 in((.40,.52),): m=(y>y0)&(y<y1)&~arm; g,d=flowers(a,y-y0,.040,.019,5,8); b=1+.62*g-.5*d; e=np.minimum(np.abs(y-y0-.004),np.abs(y-y1+.004))<.0032; k=np.where(m,np.where(e,1.55,b),k)
    m=(np.abs(P[...,0])<.052)&(P[...,2]>0)&(y>1.10); g,d=flowers(P[...,0]+.013,y,.026,.013,5,8); k=np.where(m,np.where(np.abs(np.abs(P[...,0])-.048)<.003,1.55,1+.6*g-.5*d),k); return np.where((P[...,0]>8)|(y<.13)|(np.abs(P[...,0])>.47),1,np.clip(k,.5,1.6))
def lihaf(P): # her head cloth: a border along the fall of it, buds in the field, nothing on the face
    a=np.arctan2(P[...,0],P[...,2])*.14; y=P[...,1]; f,c=flowers(a,y,.042,.0095,7,5); k=1-.40*f+.28*c; s,_=flowers(a+.021,y+.021,.042,.004,2,4); k=k-.25*s; m=y<1.28; g,d=flowers(a,y,.026,.011,4,6); k=np.where(m,1-.5*g+.3*d,k); k=np.where(np.abs(y-1.284)<.004,.5,k); face=(P[...,2]>.0)&(np.abs(P[...,0])<.085)&(y>1.455); return np.where(face|(P[...,0]>8),1,np.clip(k,.45,1.15))
def silver():
    """a silver-thread belt (above), the worked silver of a sheath, and a horn grip with its studs (below)"""
    n=1024; im=Image.new('RGB',(n,n),'#8f8c86'); d=ImageDraw.Draw(im); lt,dk,md='#d8d5cc','#4a463f','#a9a59b'
    d.rectangle([0,0,n,255],fill='#b9b4a6')
    for x in range(-1,33):
        cx=x*32+16; d.polygon([(cx-15,128),(cx,64),(cx+15,128),(cx,192)],fill='#6f5a3a' if x%2 else dk); d.polygon([(cx-7,128),(cx,96),(cx+7,128),(cx,160)],fill=lt)
        for y in(30,226): d.polygon([(cx-14,y+14),(cx,y-14),(cx+14,y+14)],fill=dk)
    for y in(6,52,204,249): d.line([(0,y),(n,y)],fill=lt,width=7)
    for k in range(13): # filigree: rows of wire curls between beaded bands
        y=256+k*40
        if k%4==0: d.rectangle([0,y,n,y+39],fill=lt); [d.ellipse([x-13,y+7,x+13,y+33],fill=md,outline=dk,width=3) for x in range(16,n,32)]
        else:
            d.rectangle([0,y,n,y+39],fill='#76726a')
            for x in range(20+20*(k%2),n+20,40): d.arc([x-18,y+2,x+18,y+38],0,300,fill=lt,width=6); d.ellipse([x-5,y+15,x+5,y+25],fill=lt)
    d.rectangle([0,776,n,n],fill='#4b2f1e')
    for x in range(0,n,9): d.line([(x,776),(x+30,n)],fill='#5d3c27' if x%2 else '#3b2416',width=3)
    for y in(790,1004): d.rectangle([0,y-12,n,y+12],fill=lt)
    for x in range(64,n,128): d.ellipse([x-26,874,x+26,926],fill=lt,outline=dk,width=4); d.ellipse([x-9,891,x+9,909],fill=md)
    return finish(im,17,(512,512))
def khanjar(C,grid,join,y=1.045,h=.021):
    """the curved dagger of an elder, upright in the middle of its belt"""
    n=72; th=np.linspace(0,2*np.pi,n+1); up=np.array([0,1.,0]); q=np.linspace(-1,1,4); R=np.zeros((4,n))
    for i,t in enumerate(th[:-1]):
        s=C.half(np.zeros(3),up,np.array([np.sin(t),0,np.cos(t)]),np.array([np.cos(t),0,-np.sin(t)])); s=s[np.maximum(s[:,0],s[:,2])<.27]; R[:,i]=[top(s,y+a*h,1) if len(s) else np.nan for a in q]
    m=fill(np.nanmax(R,0)); m=np.maximum(smooth(m,4),np.minimum(m,smooth(m,4)+.003))+.0035; m=np.r_[m,m[0]]; off=np.array([-.0025,.0012,.0012,-.0025]); P=np.stack([np.stack([(m+o)*np.sin(th),np.full(n+1,y+a*h),(m+o)*np.cos(th)],1) for a,o in zip(q,off)]); u=np.abs((th/(2*np.pi)*6)%2-1)*.96+.02; U=np.stack([np.stack([u,np.full(n+1,.76+.23*(a+1)/2)],1) for a in q]); belt=C.part(P,U,1,grid); z0=m[0]+.002; parts=[belt]
    def rod(path,w,d,v0,v1,k=14):
        t=np.linspace(0,1,k); g=np.linspace(0,1,len(path)); p=np.stack([np.interp(t,g,np.array(path)[:,i]) for i in(0,1)],1)
        for _ in range(2): p[1:-1]=(p[:-2]+2*p[1:-1]+p[2:])/4
        T=np.gradient(p,axis=0); T/=np.linalg.norm(T,axis=1,keepdims=True); W=np.interp(t,np.linspace(0,1,len(w)),w); D=np.interp(t,np.linspace(0,1,len(d)),d); a=np.linspace(0,2*np.pi,13); P=np.zeros((k,13,3)); U=np.zeros((k,13,2))
        for i in range(k): s=np.array([-T[i,1],T[i,0]]); P[i]=np.stack([p[i,0]+s[0]*W[i]*np.cos(a),p[i,1]+s[1]*W[i]*np.cos(a),z0+.010+D[i]*np.sin(a)],1); U[i]=np.stack([.5+.46*np.cos(a),np.full(13,v0+(v1-v0)*t[i])],1)
        o=C.part(P,U,1,grid); j,w4=C.carry(np.array([[0,y,z0]])); o['J'][:]=np.pad(j,((0,0),(0,4-j.shape[1]))); o['W'][:]=np.pad(w4,((0,0),(0,4-w4.shape[1]))); f=P[k//2].mean(0); c=(o['N']*(o['P']-np.repeat(P.mean(1),13,0))).sum(1).mean()
        if c<0: o['N']=-o['N']; o['tri']=o['tri'][:,::-1]
        return o
    parts.append(rod([(0,y+.040),(0,y+.01),(.002,y-.03),(.014,y-.062),(.045,y-.080),(.078,y-.070),(.098,y-.042),(.103,y-.030)],[.001,.027,.026,.023,.019,.015,.011,.010,.008,.0005],[.001,.010,.010,.009,.008,.007,.006,.006,.0005],.74,.26,22))
    parts.append(rod([(0,y+.030),(-.002,y+.055),(-.004,y+.085),(-.006,y+.112),(-.006,y+.120)],[.019,.014,.0115,.013,.021,.028,.026,.001],[.009,.008,.007,.007,.008,.009,.008,.001],.01,.235,14)); return join(parts)
