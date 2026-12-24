import sys,json,gzip,struct,os; sys.path.insert(0,'tools')
from hero1 import *
exec(open('tools/isl.py').read().split("C={m:tex")[0].split("from scipy.sparse import",1)[1].join(["from scipy.sparse import",""]))
S=2048; G=lambda a,s:ni.gaussian_filter(a,(s,s,0) if a.ndim==3 else s)
sm=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
OUT='out/hero'; os.makedirs(OUT,exist_ok=True)
# ---------------- face geometry: a new man from three heads that share one uv layout
pm=np.load('don/pm.npz'); base=d; hi=list(d['mats']).index('head'); headv=np.zeros(len(d['P']),bool); headv[d['tri'][d['mat']==hi]]=1
def at(m,uv): 
    x=uv[:,0]%1.0000001*1024-.5; y=(1-uv[:,1]%1.0000001)*1024-.5; return np.stack([ni.map_coordinates(m[...,c],[y,x],order=1,mode='nearest') for c in range(m.shape[2])],1)
P=d['P'].copy(); uv=d['uv']; X=uv[:,0]; Y=1-uv[:,1]
face=headv&(Y<.66)&(np.hypot(P[:,0]*0,0)==0)
r=np.sqrt(((X-.5)/.235)**2+((Y-.315)/.20)**2); wf=np.where(face,1-sm(.62,1.0,r),0)
mix={'21':.34,'17':.26,'15':.10}; tgt=P*(1-sum(mix.values()))
for n,w in mix.items(): tgt=tgt+w*at(pm[n],uv)
D0=(tgt-P)*wf[:,None]
# own proportions: a little longer jaw, fuller brow, slimmer cheeks
chin=np.exp(-((P[:,1]-1.585)/.022)**2)*sm(.03,.10,P[:,2])*headv; D0[:,1]-=.0035*chin; D0[:,2]+=.002*chin
ck=np.exp(-((P[:,1]-1.63)/.03)**2)*sm(.02,.09,P[:,2])*headv*(np.abs(P[:,0])>.02)*(Y<.66); D0[:,0]-=np.sign(P[:,0])*.0016*ck
inner=headv&(Y>=.66)  # eyes, teeth stay with their bones
D0[inner]=0; P+=D0
# trousers: tapered leg instead of a boot cut
names=list(d['names']); rest=d['rest'][:,:3,3]
isl=uvc; islv=np.zeros(len(P),int)-1
for c in range(uvc.max()+1): islv[d['tri'][uvc==c]]=c
TR=[5,29]; SH=[3,4,38,40]; TEE=[14]; HAND=[0,43]
for c,s in((5,'R'),(29,'L')):
    a,b=rest[names.index(s+'Calf')],rest[names.index(s+'Foot')]; k=islv==c; y=P[k,1]; t=np.clip((a[1]-y)/(a[1]-b[1]),0,1.15); cx=a[0]+(b[0]-a[0])*t; cz=a[2]+(b[2]-a[2])*t-.004
    f=1-.17*sm(-.05,.75,t)*(1-.75*sm(.82,1.0,t)); P[k,0]=cx+(P[k,0]-cx)*f; P[k,2]=cz+(P[k,2]-cz)*(1-(1-f)*.9)
# normals follow the reshaped surface
def smooth(P):
    q=np.zeros((v.max()+1,3)); T=d['tri']; fn=np.cross(P[T[:,1]]-P[T[:,0]],P[T[:,2]]-P[T[:,0]])
    for i in range(3): np.add.at(q,v[T[:,i]],fn)
    return (q/(np.linalg.norm(q,axis=1,keepdims=True)+1e-12))[v]
N=d['N']+smooth(P)-smooth(d['P']); N/=np.linalg.norm(N,axis=1,keepdims=True)
# ---------------- skin
H={n:tex(n,'head_color')[...,:3] for n in ['08','21','17','15']}
yy,xx=np.mgrid[0:S,0:S]/S
ref=H['21'][int(.27*S):int(.33*S),int(.36*S):int(.41*S)].reshape(-1,3); tone=np.array([.735,.545,.405])
def grade(im,box,to): 
    y0,y1,x0,x1=[int(q*S) for q in box]; m=np.median(im[y0:y1,x0:x1].reshape(-1,3),0); return np.clip(im*(to/m),0,1.2)
ck=(.30,.35,.36,.42); h08=grade(H['08'],ck,tone); h21=grade(H['21'],ck,tone); h17=grade(H['17'],ck,tone); h15=grade(H['15'],ck,tone)
R=lambda cx,cy,ax,ay,a,b:1-sm(a,b,np.sqrt(((xx-cx)/ax)**2+((yy-cy)/ay)**2))
Mf=R(.5,.30,.17,.19,.72,1.0)[...,None]
lowmix=.45*G(h21,34)+.3*G(h17,34)+.25*G(h08,34)
hi21=h21/(G(h21,34)+1e-3); facec=lowmix*hi21
Mb=np.maximum(R(.435,.262,.075,.050,.6,1),R(.565,.262,.075,.050,.6,1))[...,None]
facec=facec*(1-Mb)+h17*Mb*.98
col=h08*(1-Mf)+facec*Mf
# trimmed short beard: 15's jaw line over 21's stubble, softened
b15=np.clip(h15.mean(2)/.50,0,1); bz=R(.5,.44,.19,.115,.8,1.0)*sm(.335,.40,yy+.06*np.exp(-((xx-.5)/.045)**2))
den=1-sm(.25,.95,G(b15,1.2)); lips=R(.5,.408,.046,.017,.75,1.0)
grain=np.random.default_rng(4).normal(0,1,(S,S)); grain=ni.gaussian_filter(grain,(2.0,.55)); grain/=grain.std()
jaw=R(.5,.455,.165,.085,.62,1.02)*(1-R(.5,.36,.105,.075,.8,1.05))*sm(.30,.40,yy); mus=R(.5,.378,.062,.014,.55,1.1); jaw=np.maximum(np.maximum(jaw*.80,den*bz*.75),mus*.75)*(1-lips)*(1-sm(.50,.555,yy))
a=np.clip(jaw*(.86+.16*grain),0,.93)[...,None]; col=col*(1-a)+np.array([.085,.066,.055])*(1+.25*grain[...,None])*a
# hair: 08's cut, near black with warm grain
L=H['08'].mean(2); Ls=G(L,3); hairz=np.maximum(1-R(.5,.31,.225,.215,.86,1.0),0)*(1-sm(.40,.60,yy)); above=1-sm(.115,.15,yy)
hd=np.clip(1-sm(.40,.60,Ls),0,1)*hairz; hd=np.maximum(hd,above*(1-sm(.42,.62,Ls))); hd=np.maximum(hd,sm(.35,.7,G(hd,26))); hd=G(hd,1.5)[...,None]
ear=np.maximum(R(.235,.355,.05,.075,.85,1.05),R(.765,.355,.05,.075,.85,1.05))[...,None]; hd=hd*(1-ear)
hc=np.stack([L*.36+.012,L*.30+.010,L*.26+.009],2); col=col*(1-hd)+hc*hd
# eyes and mouth from 17/21 layout (08 layout), brown iris from 21
low=((yy>.585)&(xx<.36)&((xx<.16)|(yy>.80)))[...,None]; col=np.where(low,H['21'],col)
col=np.where((yy>.84)[...,None]&(xx>.2)[...,None],np.clip((H['21']-.06)*1.12,0,1),col)
im=lambda a:Image.fromarray((np.clip(a,0,1)*255+.5).astype(np.uint8))
hn=tex('08','head_normal')[...,:3]; n21=tex('21','head_normal')[...,:3]; hn=hn*(1-Mf)+n21*Mf
# ---------------- body atlas
B=tex('08','body_color')[...,:3]; bn=tex('08','body_normal')[...,:3]; lab=np.zeros((S,S),np.uint8)
from PIL import ImageDraw
li=Image.new('L',(S,S)); dr=ImageDraw.Draw(li); cls={**{c:1 for c in range(44)},**{c:2 for c in TR},3:3,38:3,4:4,40:4,14:5,0:6,43:6}
for t,c,m in zip(d['tri'],uvc,d['mat']):
    if d['mats'][m]=='body': dr.polygon([(uv[i,0]%1.0000001*S,(1-uv[i,1]%1.0000001)*S) for i in t],fill=cls[c],outline=cls[c])
lab=np.asarray(li); ix=ni.distance_transform_edt(lab==0,return_distances=False,return_indices=True); lab=lab[tuple(ix)]
lum=B.mean(2,keepdims=True); out=B.copy()
def dye(k,c,g=1.,con=1.):
    global out; m=lab==k; md=np.median(lum[m]); f=(lum/md)**con; out=np.where(m[...,None],np.clip(np.array(c)*f*g,0,1),out)
dye(1,[.80,.755,.665],con=.85); dye(2,[.155,.175,.215],con=.9); dye(3,[.30,.215,.15],con=.42); dye(4,[.16,.12,.09],con=.6); dye(5,[.20,.205,.215],con=.8)
m=lab==6; md=np.median(B[m],0); sk=B/md; sk=sk**.85*np.array([.715,.53,.395]); nail=np.clip(sk,0,1); out=np.where(m[...,None],nail,out)
O=tex('08','opacity_color',1024); ol=O[...,:3].mean(2,keepdims=True); oc=np.concatenate([np.clip(ol*np.array([.50,.41,.35])+.012,0,1),O[...,3:]],2)
kw=dict(method=6)
for s,q in((1024,80),(2048,80)):
    im(col).resize((s,s),3).save(f'{OUT}/head-{s}.webp',quality=q,**kw); im(out).resize((s,s),3).save(f'{OUT}/body-{s}.webp',quality=q,**kw)
    z=s if s>1024 else 512
    im(hn).resize((z,z),3).save(f'{OUT}/head-n-{s}.webp',quality=q+4,**kw); im(bn).resize((z,z),3).save(f'{OUT}/body-n-{s}.webp',quality=q+4,**kw)
im(oc).resize((512,512),3).save(f'{OUT}/hair-512.webp',quality=80,**kw)
im(col).resize((1024,1024)).save('out/skin.png'); im(out).resize((1024,1024)).save('out/body.png')
# ---------------- mesh pack
kind=np.zeros(len(P),np.uint8)
for i in range(len(P)):
    c=islv[i]; kind[i]={1:0,2:1,3:2,4:2,5:0,6:3}[cls[c]] if c>=0 else 0
kind[[c in TEE for c in islv]]=5
hv=headv; kind[hv]=3; kind[hv&(Y>.84)&(X>.2)]=4; kind[hv&(Y>.60)&(X<.2)]=6; op=np.zeros(len(P),bool); op[d['tri'][d['mat']==list(d['mats']).index('opacity')]]=1; kind[op]=7
mat=np.where(hv,1,np.where(op,2,0)); 
key=np.c_[np.round(P*2e4),np.round(N*50),np.round(uv*8192),mat].astype(np.int64)
order=np.concatenate([d['tri'][d['mat']==list(d['mats']).index(n)] for n in('body','head','opacity')]); cnt=[int((d['mat']==list(d['mats']).index(n)).sum()*3) for n in('body','head','opacity')]
_,inv=np.unique(key,axis=0,return_inverse=True); inv=inv.ravel(); fl=inv[order.ravel()]; u,first=np.unique(fl,return_index=True); rk=np.argsort(np.argsort(first)); rem=np.zeros(inv.max()+1,int); rem[u]=rk; ind=rem[fl]; src=order.ravel()[np.sort(first)]
lo=P[src].min(0); hi_=P[src].max(0); q=np.round((P[src]-lo)/(hi_-lo)*65535).astype(np.uint16)
def planar(a): a=a.astype(np.int64); dl=np.diff(a,axis=0,prepend=0).T.ravel(); return dl
def zz16(x): x=((x+32768)%65536-32768); z=((x<<1)^(x>>63))&0xffff; z=z.astype('<u2').tobytes(); b=np.frombuffer(z,np.uint8).reshape(-1,2); return b[:,0].tobytes()+b[:,1].tobytes()
def zz8(x): x=((x+128)%256-128); return (((x<<1)^(x>>63))&255).astype(np.uint8).tobytes()
hw=0; code=np.zeros(len(ind),int)
for i,t in enumerate(ind): code[i]=hw-t; hw+=t==hw
w=np.floor(d['W'][src]*255+.5).astype(int); w[:,0]+=255-w.sum(1); jj=d['J'][src]*(w>0)
from scipy.spatial.transform import Rotation as Ro
def quat(R): q=Ro.from_matrix(R).as_quat(); return [round(float(x),7) for x in q]
par=d['par'].tolist(); W=d['rest']; loc=[W[i] if p<0 else np.linalg.inv(W[p])@W[i] for i,p in enumerate(par)]
hdr=dict(v=len(src),i=len(ind),groups=cnt,lo=lo.tolist(),hi=hi_.tolist(),bones=names if isinstance(names[0],str) and type(names[0]) is str else [str(n) for n in names],par=par,pos=[[round(float(x),6) for x in l[:3,3]] for l in loc],rot=[quat(l[:3,:3]) for l in loc])
hj=json.dumps(hdr,separators=(',',':')).encode(); hj+=b' '*(-len(hj)%4)
body=zz16(planar(q))+zz8(planar(np.round(N[src]*127)))+zz16(planar(np.round(np.clip(uv[src],0,1)*65535)))+zz8(planar(jj))+zz8(planar(w))+kind[src].tobytes()+(code%65536).astype('<u2').tobytes()
raw=struct.pack('<I',len(hj))+hj+body; open(f'{OUT}/hero.bin','wb').write(gzip.compress(raw,9,mtime=0))
print('verts',len(src),'tris',len(ind)//3,'raw',len(raw)); os.system(f'ls -l {OUT}')
