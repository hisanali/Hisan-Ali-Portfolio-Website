# Packs the footballer for matches: one shared vertex buffer, three levels of detail, several faces and hair styles.
# Colours are not baked: maps hold shading and zone masks, and the game paints any kit, number, skin and hair on top.
# Usage: python squad.py <out dir>   (then: node lod.mjs <out dir>)
import sys,json,io
out=sys.argv[1];sys.argv=['build.py']
import runpy,numpy as np
g=runpy.run_path('build.py');K=g['KEEP'];SC=g['SC'];P=g['P'];b=g['b'];sm=g['sm'];fbm=g['fbm'];mh=g['mh'];names=b['names'];I=names.index;H=b['head'];TL=b['tail']
from PIL import Image
from scipy.ndimage import gaussian_filter
A=4096;col=np.full((A,A,3),128.,np.float32);aux=np.zeros((A,A,3),np.float32);aux[...,0]=128
CELL=dict(skin=(0,0,2048),shirt=(2048,0,2048),shorts_socks=(0,2048,2048),boots=(2048,2048,1024),eyes=(3072,2048,512),teeth=(3584,2048,512),studs=(3072,2560,64))
def rs(a,n):
    a=np.asarray(a,np.float32)
    if a.ndim==2:return np.asarray(Image.fromarray(a).resize((n,n),Image.LANCZOS))
    return np.stack([rs(a[...,k],n) for k in range(a.shape[2])],2)
def put(n,c,x=None):
    X,Y,s=CELL[n];col[Y:Y+s,X:X+s]=rs(c,s)
    if x is not None:aux[Y:Y+s,X:X+s]=rs(x,s)
st=lambda *a:np.stack(a,2)
# soften the hard fold the arms left across the chest
def relax(k,src_tri,src,V0,n=14):
    import scipy.sparse as sp
    e=np.concatenate([src_tri[:,[0,1]],src_tri[:,[1,2]],src_tri[:,[2,0]]]);m_=len(V0);M=sp.coo_matrix((np.ones(len(e)*2),(np.r_[e[:,0],e[:,1]],np.r_[e[:,1],e[:,0]])),(m_,m_)).tocsr();M.data[:]=1;d=np.asarray(M.sum(1)).ravel();M=sp.diags(1/np.maximum(d,1))@M
    V=V0.copy();y=V0[:,1];t=(sm(2.9,3.5,y)*sm(5.0,4.4,y)*sm(2.0,1.6,np.abs(V0[:,0])))[:,None]
    for i in range(n):
        V=V+t*.55*(M@V-V);V=V-t*.40*(M@V-V) if i%2 else V
    k['V']=V[src];k['N']=g['normals'](V[src],k['tri'],src)
relax(K['shirt'],g['kit']['shirtT'],g['ss'],g['kit']['shirtP'])
m=K['shirtmap'];m['trim']=np.maximum(m['cuff']*(m['p'][...,1]>1.6),m['neck']);shade=(1-.32*np.clip(m['seam'],0,1))*(1+.10*(m['fold']-.5))*(1+.012*m['weave']);put('shirt',st(shade*200,m['trim']*255,m['panel']*255.),st(m['hgt'],0*shade,0*shade))
m=K['lowermap'];shade=(1-.25*m['seam'])*(1+m['sock']*.05*m['rib'])*(1+.06*(fbm(m['p'],2,3,5)-.5));put('shorts_socks',st(shade*200,m['trim']*255,m['panel']*255.),st(m['hgt'],0*shade,0*shade))
m=K['bootmap'];# boots: grey upper, G marks the coloured swoop, B the sole
base=m['col'].mean(2);put('boots',st(np.where(m['so'],150,np.clip(base,0,255)),m['sw']*255,m['so']*255.),st(m['hgt'],0*base,0*base))
p=g['p'];sk=K['skin0']*(1+np.clip(g['red'],0,1)[...,None]*np.array([.05,-.05,-.06]))*(1+.035*(fbm(p,3,3,2)-.5)*2+.012*g['pore'])[...,None]
put('skin',sk,st(np.clip(g['hgt']-g['stub']*g['st1']*7,0,255),np.clip(g['scalp']*(.84+.16*g['st1']),0,1)*255,np.clip(g['stub']*(.62+.38*sm(.2,1.6,g['st1'])),0,1)*255))
eye=np.asarray(Image.open(mh.V+'textures/eye_brown.jpg').convert('RGB')).astype(float);iris=(eye[...,0]-eye[...,2])>45;put('eyes',eye*.9,st(eye[...,0]*0+128,gaussian_filter(iris*255.,1.5),eye[...,0]*0))
put('teeth',np.asarray(Image.open(mh.V+'textures/teeth_front.jpg').convert('RGB')).astype(float));put('studs',np.full((8,8,3),192.))
for n in(4096,2048):
    for a,k,q in((col,'c',88),(aux,'x',84)):Image.fromarray(np.clip(a,0,255).astype(np.uint8)).resize((n//(2 if k=='x' else 1),)*2,Image.LANCZOS).save(f'{out}/squad_{k}{n}.jpg','JPEG',quality=q,subsampling=0 if k=='c' else 2)
# ----- faces: own mixes of CC0 targets, applied above the neck only
FACES=[[],
 [('head/head-oval',.5),('head/head-scale-horiz-decr',.35),('nose/nose-scale-vert-incr',.4),('nose/nose-hump-incr',.35),('chin/chin-height-incr',.3),('eyebrows/eyebrows-angle-up',.4),('*eyes/*-eye-trans-in',.2),('*ears/*-ear-scale-incr',.35),('mouth/mouth-scale-horiz-decr',.3)],
 [('macrodetails/african-male-young',.9),('macrodetails/caucasian-male-young',-.55),('head/head-round',.25),('nose/nose-scale-horiz-incr',.45),('nose/nose-hump-decr',.5),('mouth/mouth-lowerlip-volume-incr',.45),('mouth/mouth-upperlip-height-incr',.35),('chin/chin-cleft-decr',.4),('forehead/forehead-nubian-incr',.3)],
 [('macrodetails/asian-male-young',.95),('macrodetails/caucasian-male-young',-.5),('head/head-square',.25),('*cheek/*-cheek-bones-incr',.3),('nose/nose-hump-decr',.5),('*eyes/*-eye-height2-decr',.2),('chin/chin-width-decr',.2)],
 [('head/head-square',.55),('head/head-fat-incr',.35),('chin/chin-width-incr',.45),('chin/chin-prominent-incr',.3),('nose/nose-width1-incr',.4),('nose/nose-scale-horiz-incr',.3),('eyebrows/eyebrows-trans-down',.35),('*ears/*-ear-wing-incr',.35),('mouth/mouth-scale-horiz-incr',.35)],
 [('head/head-invertedtriangular',.45),('head/head-age-incr',.45),('forehead/forehead-scale-vert-incr',.35),('nose/nose-point-down',.4),('*cheek/*-cheek-volume-decr',.45),('chin/chin-prominent-incr',.35),('eyebrows/eyebrows-trans-up',.3),('mouth/mouth-lowerlip-volume-decr',.3)]]
def face(F):
    Q=np.array(P)
    for n,w in F:
        for q in([n[1:].replace('*','l'),n[1:].replace('*','r')] if n[0]=='*' else [n]):
            try:mh.target(Q,q,w)
            except FileNotFoundError:print('missing',q)
    d=Q-P;hd=P[b['src']];hd=(P[:,1]>6.9)&(P[:,1]<9);d-=d[hd].mean(0);k=1+(d[hd]*(P[hd]-P[hd].mean(0))).sum()/((P[hd]-P[hd].mean(0))**2).sum();d=(d-(k-1)*(P-P[hd].mean(0))*.7)*sm(6.45,7.05,P[:,1])[:,None];return P+d   # keeps head size and place, changes only its shape
FP=[face(F) for F in FACES]
# ----- merged body
PART=dict(skin=0,shirt=1,shorts_socks=2,boots=4,studs=5,eyes=6,teeth=7);sock_v=.605
def zones(V,W):   # how far along the forearm to the fingers (0 upper arm .. 1 fingers) and sleeve mask
    z=np.zeros(len(V))
    for s,sg in(('l',1),('r',-1)):
        lo,hd=H[I('lowerarm_'+s)],H[I('hand_'+s)];ax=hd-lo;L=np.linalg.norm(ax);t=((V-lo)@(ax/L))/L;u=H[I('upperarm_'+s)];ua=lo-u;La=np.linalg.norm(ua);tu=((V-u)@(ua/La))/La
        on=V[:,0]*sg>1.6;z=np.where(on&(V[:,1]>-1.6),np.where(t<0,np.clip(tu,0,1)*.35,.35+np.clip(t,0,1.8)/1.8*.65),z)
    return z
pos=[];nor=[];uv=[];wt=[];inf=[];tri=[];face_=[];o=0;rng={}
itm=dict(eyes='low-poly',teeth='teeth_front')
for n,k in K.items():
    if n not in PART:continue
    X,Y,s=CELL[n];u=np.clip(k['uv'],0,1)*(s-3)/A+np.array([X+1.5,Y+1.5])/A;V=k['V'];part=np.full(len(V),PART[n])
    if n=='shorts_socks':part=np.where(k['uv'][:,1]>sock_v,3,2)
    z=zones(V,k['W']) if n in('skin','shirt') else np.zeros(len(V));pos.append(V*SC);nor.append(k['N']);uv.append(u);wt.append(k['W']);inf.append(np.stack([part,np.round(z*255),0*part,0*part],1));tri.append((n,k['tri']+o))
    D=[]
    for Q in FP:
        if n=='skin':D.append((Q-P)[b['src']])
        elif n in itm:it=mh.item(itm[n]);D.append((mh.fit(it,Q)-mh.fit(it,P))[it['src']])
        else:D.append(np.zeros_like(V))
    face_.append(np.stack(D)*SC);o+=len(V)
class Pack:
    def __init__(s):s.b=bytearray();s.h={}
    def put(s,n,a):
        while len(s.b)%4:s.b.append(0)
        s.h[n]=[len(s.b),a.dtype.str[1:],list(a.shape)];s.b+=a.tobytes()
def w8(W):
    i,w=g['top4'](W);q=np.round(w*255).astype(int);q[np.arange(len(q)),w.argmax(1)]+=255-q.sum(1);return i.astype('u1'),q.astype('u1')
pk=Pack()
def geo(pre,V,N,U,W,T,F,inf=None):
    j,w=w8(W);pk.put(pre+'pos',V.astype('<f4'));pk.put(pre+'nor',np.concatenate([np.round(N*127),0*N[:,:1]],1).astype('i1'));pk.put(pre+'uv',np.round(np.clip(U,0,1)*65535).astype('<u2'));pk.put(pre+'ji',j);pk.put(pre+'jw',w);pk.put(pre+'tri',T.astype('<u4'))
    if inf is not None:pk.put(pre+'inf',inf.astype('u1'))
    hv=np.where(np.abs(F).max((0,2))>1e-6)[0];pk.put(pre+'fi',hv.astype('<u4'));pk.put(pre+'fd',np.round(F[1:,hv]*1e5).astype('<i2'))
geo('b_',np.concatenate(pos),np.concatenate(nor),np.concatenate(uv),np.concatenate(wt),np.concatenate([t for _,t in tri]),np.concatenate(face_,1),np.concatenate(inf))
c=0;parts={}
for n,t in tri:parts[n]=[c,len(t)*3];c+=len(t)*3
# ----- hair styles, brows and lashes on one alpha sheet
hs=Image.new('RGBA',(2048,3072));styles=dict(short01=(0,0,1024),short02=(1024,0,1024),short04=(0,1024,1024),afro01=(1024,1024,1024),cortu_short_messy_hair=(0,2048,1024));trim=dict(eyelashes01=(1024,2048,512),eyebrow001=(1536,2048,512))
def sheet(n,cell):
    im=Image.open('hairtex.png' if n=='short01' else mh.V+f'textures/{n}.webp').convert('RGBA').resize((cell[2],)*2,Image.LANCZOS);a=np.asarray(im).astype(float).copy();l=a[...,:3].mean(2);on=a[...,3]>128;l=128+(l-l[on].mean())/max(l[on].std(),1)*34;a[...,:3]=np.clip(l,20,240)[...,None]
    if n=='eyelashes01':a[...,:3]=40
    hs.paste(Image.fromarray(a.astype(np.uint8)),cell[:2])
def hairgeo(pre,ns):
    V=[];N=[];U=[];W=[];T=[];F=[];o=0
    for n,cell in ns:
        sheet(n,cell);it=mh.item(n);v=mh.fit(it,P);s=it['src'];u=it['uv'].copy();u[:,1]=1-u[:,1];u=np.clip(u,0,1)*(cell[2]-2)+np.array(cell[:2])+1;U.append(u/np.array([2048,3072]))
        V.append(v[s]*SC);nn=g['normals'](v[s],it['tri'],s);c0=np.array([0,8.0,.2]);r=v[s]-c0;r/=np.linalg.norm(r,axis=1,keepdims=True)
        if pre!='t_':nn=nn*np.sign((nn*r).sum(1,keepdims=True)+1e-9);nn=nn*.45+r*.55;nn/=np.linalg.norm(nn,axis=1,keepdims=True)   # rounder shading, no card edges
        N.append(nn);W.append(mh.itemskin(it,b)[s]);T.append(it['tri']+o);F.append(np.stack([(mh.fit(it,Q)-v)[s] for Q in FP])*SC);o+=len(s)
    geo(pre,*[np.concatenate(x) for x in(V,N,U,W,T)],np.concatenate(F,1))
for i,(n,cell) in enumerate(styles.items()):hairgeo(f'h{i}_',[(n,cell)])
hairgeo('t_',list(trim.items()))
hs.save(f'{out}/squad_hair.webp',quality=82,method=6,alpha_quality=85)
Hm=H*SC;json.dump(dict(names=names,parent=b['parent'],bones=Hm.round(6).ravel().tolist(),SC=SC,parts=parts,arrays=pk.h,styles=list(styles)),open(f'{out}/raw.json','w'));open(f'{out}/raw.bin','wb').write(pk.b);print(len(pk.b),o,parts)
