# Assembles, paints and skins the athlete -> player.glb
import io,sys,body,mh,numpy as np
from glb import GLB
from PIL import Image,ImageDraw,ImageFilter
from scipy.spatial import cKDTree
from scipy.ndimage import gaussian_filter,map_coordinates,distance_transform_edt
from v0 import normals,top4,nodes
SC=.1035                       # 1.80 m adult
rng=np.random.default_rng(8)
b=body.make();P=b['P'];names=b['names'];H,TL=b['head'],b['tail'];I=names.index
kit=np.load('kit.npz')
TEAL=np.array([6,104,112.]);CORAL=np.array([240,92,70.]);WHITE=np.array([236,238,236.]);DARK=np.array([14,40,48.])
sm=lambda a,b_,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b_-a),0,1))
mix=lambda A,B,t:A+(B-A)*t[...,None]
def noise3(X,f,seed=0):
    g=np.random.default_rng(seed).random((32,32,32));return map_coordinates(g,(X.reshape(-1,3)*f).T%32,order=1,mode='grid-wrap').reshape(X.shape[:-1])
def fbm(X,f,o=4,seed=0): return sum(noise3(X,f*2**i,seed+i)*.5**i for i in range(o))/sum(.5**i for i in range(o))
# --- texel -> 3D position
def bake(size,uv,tri,V):
    pos=np.zeros((size,size,3),np.float32);m=np.zeros((size,size),bool);q=uv*size-.5
    for t in tri:
        a,c,d=q[t];lo=np.floor(np.minimum(np.minimum(a,c),d)).astype(int);hi=np.ceil(np.maximum(np.maximum(a,c),d)).astype(int)+1
        lo=np.maximum(lo,0);hi=np.minimum(hi,size)
        if (hi<=lo).any():continue
        X,Y=np.meshgrid(np.arange(lo[0],hi[0]),np.arange(lo[1],hi[1]))
        e=(c[0]-a[0])*(d[1]-a[1])-(d[0]-a[0])*(c[1]-a[1])
        if abs(e)<1e-9:continue
        w1=((X-a[0])*(d[1]-a[1])-(d[0]-a[0])*(Y-a[1]))/e;w2=((c[0]-a[0])*(Y-a[1])-(X-a[0])*(c[1]-a[1]))/e
        k=(w1>-.02)&(w2>-.02)&(w1+w2<1.02);p=V[t[0]]+(V[t[1]]-V[t[0]])*w1[...,None]+(V[t[2]]-V[t[0]])*w2[...,None]
        pos[Y[k],X[k]]=p[k];m[Y[k],X[k]]=True
    ii=distance_transform_edt(~m,return_distances=False,return_indices=True);return pos[ii[0],ii[1]],m
def cyl(V,tri,groups):
    """groups: [(face mask,origin,axis,front,rect(u0,v0,u1,v1))] -> split verts"""
    vs=[];uv=[];T=[];src=[]
    for fm,o,ax,fr,rc in groups:
        t=tri[fm];u_=np.unique(t);ax=ax/np.linalg.norm(ax);fr=fr-ax*(fr@ax);fr/=np.linalg.norm(fr);rt=np.cross(ax,fr)
        d=V-o;th=np.arctan2(d@rt,d@fr);h=d@ax;h0,h1=h[u_].min(),h[u_].max()
        tt=th[t];wrap=(tt.max(1)-tt.min(1))>np.pi;tt=np.where(wrap[:,None]&(tt<0),tt+2*np.pi,tt)
        key=np.stack([t.ravel(),(tt.ravel()>np.pi).astype(int)],1);k,inv=np.unique(key,axis=0,return_inverse=True)
        a=th[k[:,0]]+2*np.pi*k[:,1];uu=(a+np.pi)/(2*np.pi+.5);vv=(h1-h[k[:,0]])/(h1-h0)
        uv.append(np.stack([rc[0]+uu*(rc[2]-rc[0]),rc[1]+vv*(rc[3]-rc[1])],1));T.append(inv.reshape(-1,3)+sum(len(x) for x in src));src.append(k[:,0])
    s=np.concatenate(src);return V[s],np.concatenate(uv),np.concatenate(T),s
bodyV=np.unique(b['src']);tree=cKDTree(P[bodyV])
def bodyskin(V,allow,k=6,smooth=0,tri=None):
    ok=bodyV[(b['W'][bodyV][:,[I(n) for n in allow]].sum(1)>.5)];t=cKDTree(P[ok]);d,i=t.query(V,k);w=1/(d+.02)**2;w/=w.sum(1)[:,None]
    W=(b['W'][ok][i]*w[...,None]).sum(1);keep=np.zeros(W.shape[1]);keep[[I(n) for n in allow]]=1;W=W*keep;W/=W.sum(1)[:,None]
    if smooth:
        import scipy.sparse as sp
        e=np.concatenate([tri[:,[0,1]],tri[:,[1,2]],tri[:,[2,0]]]);n=len(V);A=sp.coo_matrix((np.ones(len(e)*2),(np.r_[e[:,0],e[:,1]],np.r_[e[:,1],e[:,0]])),(n,n)).tocsr();A.data[:]=1;A=sp.diags(1/np.maximum(A.sum(1).A1,1))@A
        for _ in range(smooth):W=.5*W+.5*(A@W)
    return W
g=GLB();nodes(g,b,SC,np.zeros(3));off=np.zeros(3);prims=[]
def jpg(a,q=88):
    f=io.BytesIO();Image.fromarray(np.clip(a,0,255).astype(np.uint8)).save(f,'JPEG',quality=q);return f.getvalue()
def mat(name,tex=None,mime='image/jpeg',color=(1,1,1,1),rough=.7,alpha=None,bump=None,double=False):
    m=dict(name=name,pbrMetallicRoughness=dict(baseColorFactor=list(color),metallicFactor=0,roughnessFactor=rough))
    if tex:m['pbrMetallicRoughness']['baseColorTexture']=dict(index=g.image(tex,mime))
    if bump:m['occlusionTexture']=dict(index=g.image(bump,'image/jpeg'),strength=0)   # height map, used as bump by the game
    if alpha:m['alphaMode']='MASK';m['alphaCutoff']=alpha
    if double:m['doubleSided']=True
    g.j['materials'].append(m);return len(g.j['materials'])-1
KEEP={}   # raw pieces reused by squad.py
def add(name,V,uv,tri,src,W,mt,N=None):
    KEEP[name]=dict(V=np.asarray(V),uv=np.asarray(uv),tri=np.asarray(tri),W=np.asarray(W),N=normals(V,tri,src) if N is None else N)
    i,w=top4(W);prims.append((name,g.prim(V*SC+off,normals(V,tri,src) if N is None else N,uv,tri,i,w,mt)))
Y=np.array([0,1.,0]);Z=np.array([0,0,1.])
# ===== shirt
def digit8(px):
    im=Image.new('L',(px,px*3//2),0);d=ImageDraw.Draw(im);h=px*3//2;s=int(px*.21)
    d.rounded_rectangle((px*.08,0,px*.92,h*.54),px*.3,fill=255);d.rounded_rectangle((0,h*.46,px-1,h-1),px*.34,fill=255)
    d.rounded_rectangle((px*.08+s,s,px*.92-s,h*.54-s*.62),px*.13,fill=0);d.rounded_rectangle((s,h*.46+s*.62,px-1-s,h-1-s),px*.15,fill=0)
    return np.asarray(im.filter(ImageFilter.GaussianBlur(px/256)))/255.
D8=digit8(512)
def stamp(X,Yy,w):   # local coords in units of digit width
    return map_coordinates(D8,[np.clip((.75-Yy/w)*512,-9,800),np.clip((X/w+.5)*512,-9,600)],order=1,cval=0)
V,T=kit['shirtP'],kit['shirtT']
cen=V[T].mean(1);sleeve=[]
for s in(1,-1):
    k=I('upperarm_'+('l' if s>0 else 'r'));ax=(TL[k]-H[k]);ax/=np.linalg.norm(ax);sleeve.append(((cen-H[k])@ax>.25)&(cen[:,0]*s>1.6))
tor=~(sleeve[0]|sleeve[1])
aL=TL[I('upperarm_l')]-H[I('upperarm_l')];aR=TL[I('upperarm_r')]-H[I('upperarm_r')]
sv,suv,st,ss=cyl(V,T,[(tor,np.array([0,3,.1]),Y,Z,(0,0,1,.7)),(sleeve[0],H[I('upperarm_l')],-aL,Z,(.005,.72,.49,.995)),(sleeve[1],H[I('upperarm_r')],-aR,Z,(.505,.72,.995,.995))])
p,m=bake(2048,suv,st,V[ss])
front=p[...,2]>.25
col=np.tile(TEAL,(2048,2048,1)).astype(np.float32)
# tonal diagonal panels and side stripes
band=(np.sin((p[...,1]*1.0+np.abs(p[...,0])*.55)*7.2)*.5+.5);col=mix(col,TEAL*.8,sm(.45,.6,band)*.55)
side=sm(.12,.07,np.abs(p[...,2]-.18))*(p[...,1]<3.6)*(np.abs(p[...,0])>.9)*(np.abs(p[...,0])<2.4);col=mix(col,CORAL,side)
hem=sm(.42,.38,p[...,1]);
arm=np.zeros(p.shape[:2])-9
for s in(1,-1):
    k=I('upperarm_'+('l' if s>0 else 'r'));ax=(TL[k]-H[k]);ax/=np.linalg.norm(ax);q=(p-H[k])@ax;arm=np.where(p[...,0]*s>1.7,q,arm)
end=np.percentile(arm[m&(arm>0)],99.7);col=mix(col,CORAL,sm(end-.2,end-.17,arm));seam=np.exp(-((arm-(end-.19))/.012)**2)
# collar
cl=mh.item('toigo_basic_tucked_t-shirt');CV=mh.fit(cl,P);top=np.array([0,0,0]);
import scipy.sparse as sp
E=np.sort(np.concatenate([T[:,[0,1]],T[:,[1,2]],T[:,[2,0]]]),1);ue,cn=np.unique(E,axis=0,return_counts=True);bd=ue[cn==1];bv=np.unique(bd);neck=bv[(V[bv,1]>5.2)&(np.abs(V[bv,0])<1.3)]
def dense_(e):return np.concatenate([V[e[:,0]]+(V[e[:,1]]-V[e[:,0]])*f for f in np.linspace(0,1,12)])
dn=cKDTree(dense_(bd[np.isin(bd,neck).all(1)])).query(p)[0];col=mix(col,CORAL,sm(.23,.2,dn));seam+=np.exp(-((dn-.215)/.012)**2)
dh=cKDTree(dense_(bd[(V[bd,1]<1.2).all(1)])).query(p)[0];seam+=.8*np.exp(-((dh-.2)/.012)**2)
fold0=fbm(p*np.array([1,.45,1]),1.6,3,3)
num=np.where(front,stamp(p[...,0],p[...,1]-3.55,.86),0)+np.where(~front,stamp(-p[...,0],p[...,1]-3.35,1.75),0);num*=(np.abs(p[...,0])<1.6)
col=mix(col,WHITE,np.clip(num,0,1))
# small original crest: shield with a horizon line
cx,cy=p[...,0]-.78,p[...,1]-4.62;sh=(np.abs(cx)<.2*np.sqrt(np.clip(1-np.clip(-cy/.27,0,1)**2.2,0,1)))&(cy<.17)&front;col[sh]=WHITE;inn=(np.abs(cx)<.165*np.sqrt(np.clip(1-np.clip(-cy/.23,0,1)**2.2,0,1)))&(cy<.135)&front;col[inn]=CORAL;col[inn&(cy<.02+.03*np.sin(cx*22))]=DARK
weave=(np.sin(p[...,1]*2*np.pi*42)*np.sin((np.arctan2(p[...,0],p[...,2])*1.6)*2*np.pi*42))
col*=(1-.32*np.clip(seam,0,1)*(1-num))[...,None]*(1+.05*(fold0-.5)*2)[...,None]*(1+.025*rng.standard_normal(col.shape[:2]))[...,None]
hgt=128+90*(fbm(p*np.array([1,.55,1]),2.2,4,11)-.5)-55*np.clip(seam,0,1)+7*weave+10*np.clip(num,0,1)
Wsh=bodyskin(V,['pelvis','spine_01','spine_02','spine_03','clavicle_l','clavicle_r','upperarm_l','upperarm_r','neck_01','thigh_l','thigh_r'],8,14,T)
# the lower shirt moves with the shorts beneath it, so a lifted thigh carries the hem instead of poking through
def shortskin():
    V,T=kit['shortsP'],kit['shortsT'];Wso=bodyskin(V,['pelvis','spine_01','thigh_l','thigh_r'],8,8,T);own=sm(.6,.0,V[:,1])
    for s,o_,sg in(('l','r',1),('r','l',-1)):
        k=(V[:,0]*sg>0);x=Wso[:,I('thigh_'+o_)]*own*k;Wso[:,I('thigh_'+o_)]-=x;Wso[:,I('thigh_'+s)]+=x
    return Wso
WSO=shortskin();dd,ii=cKDTree(kit['shortsP']).query(V,k=6);ww=1/(dd+.05);ww/=ww.sum(1,keepdims=True);near=(WSO[ii]*ww[...,None]).sum(1);t_=sm(1.75,1.15,V[:,1])[:,None]
A_=sp.coo_matrix((np.ones(len(ue)*2),(np.r_[ue[:,0],ue[:,1]],np.r_[ue[:,1],ue[:,0]])),shape=(len(V),)*2).tocsr();A_=sp.diags(1/np.maximum(1,np.asarray(A_.sum(1)).ravel()))@A_
Wsh=Wsh*(1-t_)+near*t_
for _ in range(5):Wsh=np.where(t_>0,.5*Wsh+.5*(A_@Wsh),Wsh)
KEEP['shirtmap']=dict(seam=seam,fold=fold0,weave=weave,cuff=sm(end-.2,end-.17,arm),neck=sm(.23,.2,dn),panel=side,hgt=hgt-10*np.clip(num,0,1),p=p)
if '--v' in sys.argv: Image.fromarray(np.clip(col,0,255).astype(np.uint8)).save('shirt.png')
add('shirt',sv,suv,st,ss,Wsh[ss],mat('shirt',jpg(col,90),rough=.82,bump=jpg(np.repeat(hgt[::2,::2,None],3,2),80),double=True))
# ===== shorts + socks
V,T=kit['shortsP'].copy(),kit['shortsT'];q_=sm(.15,.75,V[:,1])[:,None]*.1;r_=V[:,[0,2]]-[0,.05];V[:,[0,2]]-=r_/np.linalg.norm(r_,axis=1,keepdims=True)*q_;cen=V[T].mean(1);cr=.35
pel=cen[:,1]>cr;Lg=(~pel)&(cen[:,0]>0);Rg=(~pel)&(cen[:,0]<=0)
gv,guv,gt,gs=cyl(V,T,[(pel,np.array([0,1,.05]),Y,Z,(0,0,1,.24)),(Lg,np.array([1.25,-.5,.1]),Y,Z,(.003,.25,.497,.6)),(Rg,np.array([-1.25,-.5,.1]),Y,Z,(.503,.25,.997,.6))])
# socks: calf skin pushed out, with a turned welt
bt=b['src'][b['tri']];ct=P[bt].mean(1);cw=b['W'][bt][:,:,[I(n) for n in('calf_l','calf_r','foot_l','foot_r')]].sum(2).min(1)
sockT=bt[(ct[:,1]<-3.4)&(ct[:,1]>-7.75)&(cw>.35)];u,inv=np.unique(sockT,return_inverse=True);kT=inv.reshape(-1,3);kV=P[u].copy()
kN=normals(P,bt,np.arange(len(P)))[u];kW=b['W'][u]
TOP=-3.78
def clip(V,N,W,T,y):
    V=list(V);N=list(N);W=list(W);O=[];C={}
    def cut(a,c):
        k=(min(a,c),max(a,c))
        if k not in C:
            f=(y-V[a][1])/(V[c][1]-V[a][1]);C[k]=len(V)
            for L in(V,N,W):L.append(L[a]+(L[c]-L[a])*f)
        return C[k]
    for t in T:
        i=[V[k][1]<=y for k in t];n=sum(i)
        if n==3:O.append(t)
        elif n==1:
            a=i.index(True);a,c,d=t[a],t[(a+1)%3],t[(a+2)%3];O.append((a,cut(a,c),cut(a,d)))
        elif n==2:
            a=i.index(False);a,c,d=t[a],t[(a+1)%3],t[(a+2)%3];e,f=cut(a,c),cut(a,d);O+=[(e,c,d),(e,d,f)]
    O=np.array(O);u,j=np.unique(O,return_inverse=True);return np.array(V)[u],np.array(N)[u],np.array(W)[u],j.reshape(-1,3)
kV,kN,kW,kT=clip(kV,kN,kW,kT,TOP)
kV+=kN*(-.07+.125*sm(-7.4,-6.95,kV[:,1])+.03*sm(-4.02,-3.96,kV[:,1]))[:,None]
last=kV[:,1]>TOP-.02;kV[last]-=kN[last]*.05   # welt turned into the calf
kc=kV[kT].mean(1)
def legax(s):
    k=I('calf_'+s);a=H[k]-TL[k];return H[k],a
cs=[]
for s,sg,r in(('l',1,(.003,.61,.497,.997)),('r',-1,(.503,.61,.997,.997))):
    o,a=legax(s);cs.append((kc[:,0]*sg>0,o,a,Z,r))
xv,xuv,xt,xs=cyl(kV,kT,cs)
size=1536;auv=np.concatenate([guv,xuv]);aV=np.concatenate([V[gs],kV[xs]]);aT=np.concatenate([gt,xt+len(guv)]);p,m=bake(size,auv,aT,aV)
v_=(np.arange(size)+.5)/size;sock=np.broadcast_to((v_>.605)[:,None],(size,size))
col=np.tile(WHITE,(size,size,1)).astype(np.float32)
lat=np.abs(p[...,0]);sidez=sm(.16,.11,np.abs(p[...,2]-.12))*(lat>1.5);col=mix(col,TEAL,sidez*~sock)
E=np.sort(np.concatenate([T[:,[0,1]],T[:,[1,2]],T[:,[2,0]]]),1);ue,cn=np.unique(E,axis=0,return_counts=True);bd=ue[cn==1];bd=bd[(V[bd,1]<0).all(1)]
dh=np.where(sock,9,cKDTree(dense_(bd)).query(p)[0]);col=mix(col,CORAL,sm(.15,.12,dh));seam=np.exp(-((dh-.2)/.014)**2)
n8=stamp(p[...,0]-1.45,p[...,1]+.75,.5)*(~sock)*(p[...,2]>.2);col=mix(col,TEAL,np.clip(n8,0,1))
sc_=np.where(sock[...,None],TEAL*np.ones(3),col);b1=sm(.02,.0,np.abs(p[...,1]+4.62)-.16)+sm(.02,.0,np.abs(p[...,1]+4.2)-.05);sc_=mix(sc_,CORAL,np.clip(b1,0,1)*sock)
rib=np.sin(np.arctan2(p[...,2]-.1,np.abs(p[...,0])-1.7)*46);sc_*=(1+sock*.05*rib)[...,None];col=sc_
col*=(1-.25*seam)[...,None]*(1+.03*rng.standard_normal((size,size)))[...,None]*(1+.06*(fbm(p,2,3,5)-.5))[...,None]
KEEP['lowermap']=dict(sock=sock,seam=seam,rib=rib,p=p,trim=np.where(sock,np.clip(b1,0,1),sm(.15,.12,dh)),panel=sidez*~sock)
hgt=128+np.where(sock,22*rib,95*(fbm(p*np.array([1,.6,1]),2.4,4,21)-.5)-50*seam)
col=np.array(Image.fromarray(np.clip(col,0,255).astype(np.uint8)));KEEP['lowermap']['hgt']=hgt
Wso=WSO.copy()
# below the crotch each leg opening only follows its own thigh
own=sm(.6,.0,V[:,1]);
for s,o_,sg in(('l','r',1),('r','l',-1)):
    k=(V[:,0]*sg>0);x=Wso[:,I('thigh_'+o_)]*own*k;Wso[:,I('thigh_'+o_)]-=x;Wso[:,I('thigh_'+s)]+=x
A_W=np.concatenate([Wso[gs],kW[xs]]);A_s=np.concatenate([gs,xs+len(V)])
if '--v' in sys.argv: Image.fromarray(col).save('lower.png')
add('shorts_socks',aV,auv,aT,A_s,A_W,mat('kit',jpg(col,90),rough=.85,bump=jpg(np.repeat(hgt[::2,::2,None],3,2),80),double=True))
# ===== boots (own paint, moulded studs)
it=mh.item('shoes05');sV=mh.fit(it,P);sW=mh.itemskin(it,b);uv=it['uv'].copy();uv[:,1]=1-uv[:,1];s=it['src'];tr=it['tri']
low=~((uv[tr][...,1].mean(1)>.83)&(uv[tr][...,0].mean(1)>.74))&(sV[s[tr]][:,:,1].mean(1)<-6.72);tr=tr[low]
p,m=bake(1024,uv,tr,sV[s]);sole=np.zeros((1024,1024),bool);yy=p[...,1]
foot=p.copy();foot[...,0]=np.abs(p[...,0])-2.0;zz=p[...,2]
col=np.tile(np.array([20,21,24.]),(1024,1024,1));so=np.broadcast_to(((np.arange(1024)+.5)/1024<.235)[:,None],(1024,1024))
w1=np.sin(zz*9+foot[...,1]*13);sw=sm(.72,.78,np.sin(zz*3.1-yy*4.2+.4))*sm(-8.12,-8.02,yy)*sm(1.35,1.1,zz)*sm(-.35,-.15,zz)*(np.abs(foot[...,0])>.28);col=mix(col,CORAL,sw)
col=mix(col,np.array([228,230,228.]),sm(-8.09,-8.12,yy)*(~so));col=mix(col,CORAL*.9,(so*1.))
lace=(np.abs(foot[...,0])<.17)&(zz>.35)&(zz<1.15)&(yy>-7.85);col[lace]=[205,208,206];col=np.where((lace&(np.sin(zz*2*np.pi*7+np.abs(foot[...,0])*9)<-.1))[...,None],col*.28,col)
tex=fbm(p,16,3,9);knit=np.sin(zz*120)*np.sin(yy*120);col*=(1+.12*(tex-.5))[...,None];hgt=128+40*(tex-.5)+np.where(lace,45*np.sin(zz*2*np.pi*7+np.abs(foot[...,0])*9),14*np.sin(zz*24+foot[...,0]*6)*(zz>1.1))
KEEP['bootmap']=dict(col=col,hgt=hgt,sw=sw,so=so)
bm=mat('boots',jpg(col),rough=.42,bump=jpg(np.repeat(hgt[...,None],3,2)))
add('boots',sV[s],uv,tr,s,sW[s],bm)
ground=sV[np.unique(s[tr]),1].min()
sp_=[];sn=[];sf=[];sw_=[]
for sd,sg in(('l',1),('r',-1)):
    for x,z,j in((-.2,.95,0),(.24,.95,0),(-.24,1.4,0),(.28,1.35,0),(-.12,1.75,1),(.14,1.72,1),(-.18,-.2,0),(.18,-.2,0),(-.17,.12,0),(.18,.12,0)):
        ax=1.98+x+.02;c=np.array([ax*sg,ground,z]);
        q=sV[np.unique(s[tr])];q=q[(q[:,0]*sg>0)];dd=np.hypot(q[:,0]-c[0],q[:,2]-c[2]);c[1]=q[np.argsort(dd)[:10],1].min()
        n=8;a=np.arange(n)/n*2*np.pi;base=len(sum(sp_,[])) if 0 else sum(len(k) for k in sp_)
        ring=np.stack([np.cos(a),0*a,np.sin(a)],1);v=np.concatenate([c+ring*.075+[0,.05,0],c+ring*.05-[0,.11,0],[c-[0,.115,0]]]);sp_.append(v);sn.append(np.concatenate([ring,ring*.7-[0,.7,0],[[0,-1,0]]]))
        for k in range(n):
            k2=(k+1)%n;sf+=[[base+k,base+k2,base+n+k],[base+k2,base+n+k2,base+n+k],[base+n+k,base+n+k2,base+2*n]]
        w=np.zeros((len(v),len(names)));w[:,I(('ball_' if z>1.2 else 'foot_')+sd)]=1;sw_.append(w)
sV_=np.concatenate(sp_);add('studs',sV_,np.zeros((len(sV_),2)),np.array(sf),np.arange(len(sV_)),np.concatenate(sw_),mat('studs',color=(.75,.76,.75,1),rough=.4),np.concatenate(sn))
ground-=.08     # studs sink a little into turf
# ===== skin
hair=sys.argv[1] if len(sys.argv)>1 and sys.argv[1][0]!='-' else 'short01'
HI=mh.item(hair);HV=mh.fit(HI,P)
def HM(p):   # cropped hair painted on the scalp under and around the worn hair
    x=np.abs(p[...,0]);y,z=p[...,1],p[...,2]
    line=np.where(z>.95,8.93,np.where(z>.62,8.93-(.95-z)*1.3,8.5));f=sm(-.05,.10,y-line)*(z>.55)
    ear=(np.hypot(z-.30,(y-8.02)*.8)<.33)&(x>.70)
    side=(z<=.62)*sm(7.55,7.9,y+ (z>.3)*.0-(z<.0)*.0);side*=np.where(z>.28,sm(7.72,7.95,y),1)*np.where(z<.1,sm(7.05,7.45,y),1)
    burn=(z>.38)*(z<.68)*(x>.6)*sm(7.62,7.9,y)*sm(.70,.60,z)
    return np.clip(np.maximum(np.maximum(f,side*(z<.62)),burn),0,1)*(~ear)
im=np.asarray(Image.open(mh.V+'textures/skin_young_caucasian_male.jpg').convert('RGB')).astype(np.float32);sz=im.shape[0]
s=b['src'];uv=b['uv'].copy();uv[:,1]=1-uv[:,1];tr=b['tri'];hide=np.zeros(len(P),bool)
c=P[s[tr]].mean(1);Wt=b['W'][s[tr]].mean(1)
g_=lambda *n:Wt[:,[I(x) for x in n]].sum(1)
arm=g_('upperarm_l','upperarm_r','lowerarm_l','lowerarm_r','hand_l','hand_r')
drop=np.zeros(len(tr),bool)
for sg,sd in((1,'l'),(-1,'r')):
    k=I('upperarm_'+sd);ax=TL[k]-H[k];ax/=np.linalg.norm(ax);q=(c-H[k])@ax;drop|=(c[:,0]*sg>1.6)&(q<1.05)&(c[:,1]>1)&(c[:,1]<6.6)&(np.linalg.norm(c-H[k]-ax*q[:,None],axis=1)<1.1)
nk=cKDTree(kit['shirtP'][neck]).query(c)[0]
nc=kit['shirtP'][neck].mean(0);nn=np.linalg.svd(kit['shirtP'][neck]-nc)[2][2];nn*=np.sign(nn[1])
drop|=(np.abs(c[:,0])<=1.75)&(((c-nc)@nn)<-.3)&(c[:,1]>-1.1)&(arm<.5)
drop|=(c[:,1]<=1.3)&(c[:,1]>-1.15)&(arm<.5);drop|=(c[:,1]<-3.95)
tr=tr[~drop]
p,m=bake(sz,uv,b['tri'],P[s]);lum=im.mean(2,keepdims=True)
tone=np.array([.80,.69,.60]);sk=im*tone;hp=im.mean(2)-gaussian_filter(im.mean(2),6);sk+=hp[...,None]*.5
face=sm(6.9,7.1,p[...,1])*sm(.3,.7,p[...,2]);head=p[...,1]>6.6
# sun colour on nose/cheeks, knees, elbows; stubble; scalp shadow under the hair
eye=H[I('eye_l')];mouthc=np.array([0,7.45,1.55])
pore=rng.standard_normal((sz,sz));st1=gaussian_filter(rng.standard_normal((sz,sz)),.75);st1/=st1.std();KEEP['skin0']=sk.copy()
jaw=sm(7.92,7.62,p[...,1]+.16*np.abs(p[...,0])*0-.42*np.clip(np.abs(p[...,0])-.45,0,1))*sm(6.72,6.98,p[...,1]+.0)*sm(.15,.5,p[...,2])
lipm=(im[...,0]-im[...,1]>95)&head;lipm=gaussian_filter(lipm*1.,3)
if '--v' in sys.argv: print('face probes',eye,TL[I('head')])
stub=np.clip(jaw*(1-1.6*lipm),0,1);sk=mix(sk,np.array([84,66,57.]),stub*(.42+.14*sm(.2,1.6,st1)))
scalp=HM(p)*head*(im[...,0]>60);sk=mix(sk,np.array([38,30,26.]),np.clip(scalp*(.80+.16*st1),0,1))
red=np.exp(-(((np.abs(p[...,0])-.42)/.22)**2+((p[...,1]-7.72)/.22)**2))*(p[...,2]>.7)+.8*np.exp(-((p[...,0]/.16)**2+((p[...,1]-7.72)/.16)**2))*(p[...,2]>1.4);sk*=1+np.clip(red,0,1)[...,None]*np.array([.05,-.05,-.06])
sk*=(1+.035*(fbm(p,3,3,2)-.5)*2+.012*pore)[...,None]
hgt=128+hp*3.2+14*gaussian_filter(pore,.8)*2+stub*st1*7
add('skin',P[s],uv,tr,s,b['W'][s],mat('skin',jpg(sk,92),rough=.58,bump=jpg(np.repeat(np.clip(hgt,0,255)[...,None],3,2),85)))
if '--v' in sys.argv: Image.fromarray(np.clip(sk,0,255).astype(np.uint8)).save('skin.png')
# ===== eyes, lashes, brows, teeth, hair
def worn(n,name,texf,rough,alpha=None,double=False,tint=None,push=0):
    it=mh.item(n);V=mh.fit(it,P);s=it['src'];uv=it['uv'].copy();uv[:,1]=1-uv[:,1];im=Image.open(mh.V+'textures/'+texf)
    if push:V=V+normals(V,s[it['tri']],np.arange(len(V)))*push
    f=io.BytesIO()
    if tint is not None:
        a=np.asarray(im.convert('RGBA')).astype(np.float32);a[...,:3]=tint(a[...,:3]);im=Image.fromarray(np.clip(a,0,255).astype(np.uint8))
    if alpha:im.convert('RGBA').save(f,'PNG',optimize=True);mi='image/png'
    else:im.convert('RGB').resize((512,512)).save(f,'JPEG',quality=90);mi='image/jpeg'
    add(name,V[s],uv,it['tri'],s,mh.itemskin(it,b)[s],mat(name,f.getvalue(),mi,rough=rough,alpha=alpha,double=double))
worn('low-poly','eyes','eye_brown.jpg',.08,tint=lambda a:np.where((a[...,:1]-a[...,2:3])>45,a*np.array([.62,.8,.95]),a*.9))
worn('eyelashes01','lashes','eyelashes01.webp',.8,.35,True)
worn('eyebrow001','brows','eyebrow001.webp',.9,.3,True,lambda a:a*.55+np.array([10,7,5]))
worn('teeth_front','teeth','teeth_front.jpg',.35)
worn(hair,'hair',hair+'.webp',.62,.42,True,lambda a:a.mean(-1,keepdims=True)*np.array([.78,.6,.46])*(.75 if hair!='short02' else .5)+4)
for n,q in prims:
    g.j['meshes'].append(dict(name=n,primitives=[q]));g.j['nodes'].append(dict(mesh=len(g.j['meshes'])-1,skin=0,name=n));g.j['scenes'][0]['nodes'].append(len(g.j['nodes'])-1)
g.j['nodes'][0]['translation']=[0,round(float(H[0][1]-ground)*SC,5),0]
g.j['extras']=dict(height=float((np.max(P[bodyV,1])-ground)*SC))
f='player_%s.glb'%hair if len(sys.argv)>1 else 'player.glb';g.save(f);print(f,len(g.b),'height',g.j['extras'],'tris',[(n,g.j['accessors'][q['indices']]['count']//3) for n,q in prims])
