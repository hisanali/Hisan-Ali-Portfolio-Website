# Tailors a trench coat on a Rocketbox body: lofted panels -> cloth sim -> structured grids saved to npz (Blender space, metres)
import sys; sys.path.insert(0,'.'); from lq import *
import bmesh,math
from mathutils import Vector
from mathutils.bvhtree import BVHTree
name,out=sys.argv[1],sys.argv[2]; FR=int(sys.argv[3]) if len(sys.argv)>3 else 70
a,m,tex=load(name); a.data.pose_position='REST'; bpy.context.view_layer.update()
mw=m.matrix_world; me=m.data; gn=[g.name for g in m.vertex_groups]
V=[mw@v.co for v in me.vertices]
def arm_w(v): return sum(g.weight for g in v.groups if any(k in gn[g.group] for k in('UpperArm','Forearm','Hand','Finger')))
def head_w(v): return sum(g.weight for g in v.groups if 'Head' in gn[g.group] or gn[g.group].split()[-1][0] in 'M' )
AW=[arm_w(v) for v in me.vertices]
F=[list(p.vertices) for p in me.polygons]
B=lambda n: a.matrix_world@a.data.bones['Bip01 '+n].head_local
# torso solid: body without arms, holes closed, slightly inflated + smoothed
def solid(keep):
    vs=[]; fs=[]
    for f in F:
        if all(keep(i) for i in f): fs.append([len(vs)+k for k in range(len(f))]); vs+=[V[i] for i in f]
    return BVHTree.FromPolygons(vs,fs)
from scipy.ndimage import gaussian_filter,median_filter,gaussian_filter1d
def far(tree,o,d,lim):
    """outermost skin along a ray"""
    best=None; t=0
    for _ in range(12):
        h=tree.ray_cast(o+d*t,d,lim-t)
        if not h[0]: break
        t+=h[3]+1e-4; best=t
        if t>=lim: break
    return best
def fill(R,wrap=True):
    """close holes in a polar height field by relaxing inwards from known cells"""
    M=np.isfinite(R); X=np.where(M,R,np.nanmedian(R,axis=1,keepdims=True)); X=np.where(np.isfinite(X),X,np.nanmedian(R))
    for _ in range(400):
        Y=X.copy(); Y[1:-1]=(np.roll(X,1,1)[1:-1]+np.roll(X,-1,1)[1:-1]+X[2:]+X[:-2])/4; Y[0]=(np.roll(X,1,1)[0]+np.roll(X,-1,1)[0]+X[1])/3; Y[-1]=(np.roll(X,1,1)[-1]+np.roll(X,-1,1)[-1]+X[-2])/3; X=np.where(M,R,Y)
    return X
SH=B('L UpperArm'); zn=B('Neck').z; hips=B('L Thigh').z
torso=solid(lambda i:AW[i]<.45 and V[i].z<zn+.07 and V[i].z>hips-.10 and head_w(me.vertices[i])<.2)
yc=.5*(B('Spine1').y+SH.y)
from math import pi,sin,cos
ss=lambda a,b,x:(lambda t:t*t*(3-2*t))(min(1,max(0,(x-a)/(b-a))))
NU,NV=150,170                      # girth x height of the body panel
ZT,ZH=zn+.035,.40                  # neck seam, hem
BELT=B('Spine').z+.075; LAP=.62    # belt height, overlap in radians
org=Vector((0,yc,SH.z-.13)); NA=180; EL=math.radians(74)
# polar height fields: fan (chest..neck) and drum (hips..chest)
A=np.arange(NA)/NA*2*pi; vf=np.linspace(0,1,60); R1=np.full((60,NA),np.nan)
for j,t in enumerate(vf):
    el=(1-t)**1.15*EL
    for i,th in enumerate(A): R1[j,i]=far(torso,org,Vector((cos(th)*cos(el),sin(th)*cos(el),sin(el))),.45) or np.nan
zs=np.linspace(org.z,hips-.06,60); R2=np.full((60,NA),np.nan)
for j,z in enumerate(zs):
    for i,th in enumerate(A): R2[j,i]=far(torso,Vector((0,yc,z)),Vector((cos(th),sin(th),0)),.4) or np.nan
def sm(R,s): return gaussian_filter(median_filter(R,5,mode='nearest'),s,mode=('nearest','wrap'))
R=fill(np.concatenate([R1,R2[1:]])); 
R=sm(R,(3.2,2.6)); R1,R2=R[:60],np.concatenate([R[59:60],R[60:]])
print('fields',R1.min(),R1.max(),R2.min(),R2.max())
def samp(R,v,th):
    y=v*(len(R)-1); j=min(int(y),len(R)-2); f=y-j; x=(th%(2*pi))/(2*pi)*NA; i=int(x)%NA; g=x-int(x); k=(i+1)%NA
    return (R[j,i]*(1-g)+R[j,k]*g)*(1-f)+(R[j+1,i]*(1-g)+R[j+1,k]*g)*f
P=np.zeros((NV,NU,3)); U=np.linspace(0,1,NU); arc=.27
for j in range(NV):
    v=j/(NV-1)
    for i in range(NU):
        th=-pi/2+(-LAP/2+(2*pi+LAP)*U[i]); dx,dy=cos(th),sin(th)
        if v<arc: t=v/arc; el=(1-t)**1.15*EL; d=Vector((dx*cos(el),dy*cos(el),sin(el))); p=org+d*(samp(R1,t,th)+.006+.012*ss(0,.5,t)); 
        else:
            z=org.z+(ZH-org.z)*(v-arc)/(1-arc); d=Vector((dx,dy,0)); r=samp(R2,min(1,(org.z-z)/(org.z-zs[-1])),th)
            el=1/math.sqrt((dx/.205)**2+(dy/.170)**2); k=ss(hips+.06,hips-.20,z); r=r*(1-k)+max(el,r*.98)*k+max(0,hips+.06-z)*.135; p=Vector((0,yc,z))+d*(r+.018)
        ov=(U[i]-.5)*2; p=p+Vector((dx,dy,0))*(.008*ss(.82,.95,ov)-.004*ss(-.82,-.95,ov)) # the wearer's left front lies on top
        P[j,i]=p
def grid_obj(P,name,wrapu=False):
    nv,nu=P.shape[:2]; f=[(j*nu+i,j*nu+(i+1)%nu,(j+1)*nu+(i+1)%nu,(j+1)*nu+i) for j in range(nv-1) for i in range(nu if wrapu else nu-1)]
    x=bpy.data.meshes.new(name); x.from_pydata(P.reshape(-1,3).tolist(),[],f); o=bpy.data.objects.new(name,x); bpy.context.scene.collection.objects.link(o); return o
# sleeves: tube round the bent arm
armt=solid(lambda i:AW[i]>.3 and V[i].x>0)
S0,S1,S2=SH,B('L Forearm'),B('L Hand'); ax=[S0+Vector((-.050,0,.004)),S0,S1,S2+(S2-S1).normalized()*.012]
MU,MV=56,120; Lp=[0]; 
for q,w in zip(ax,ax[1:]): Lp.append(Lp[-1]+(w-q).length)
def on(s):
    s=s*Lp[-1]
    for k in range(3):
        if s<=Lp[k+1] or k==2: t=(s-Lp[k])/(Lp[k+1]-Lp[k]); return ax[k].lerp(ax[k+1],t)
D0,D1=(ax[1]-ax[0]).normalized(),(S2-S1).normalized(); E=(S1-ax[0]).length/Lp[-1]; SL=np.zeros((MV,MU,3)); last=.06
for j in range(MV):
    s=j/(MV-1); c=on(s); k=ss(E-.14,E+.14,s); t=(D0*(1-k)+D1*k).normalized(); n=Vector((0,1,0)); n=(n-t*n.dot(t)).normalized(); b=t.cross(n); rr=[]
    for i in range(MU):
        h=2*pi*i/MU; d=n*cos(h)+b*sin(h); r=far(armt,c,d,.125); rr.append(r or np.nan)
    AR=globals().setdefault('AR',[]); FR_=globals().setdefault('FR_',[]); AR.append(rr); FR_.append((c,n,b))
AR=fill(np.array(AR)); AR=gaussian_filter(median_filter(AR,5,mode='nearest'),(1.6,1.6),mode=('nearest','wrap')); print('sleeve',AR.min(),AR.max())
for j in range(MV):
    s=j/(MV-1); c,n,b=FR_[j]; md=np.median(AR[j]); fl=.013+.014*ss(.62,1,s)+.004*ss(.25,.0,s)
    for i in range(MU):
        h=2*pi*i/MU; d=n*cos(h)+b*sin(h); r=AR[j,i]*.55+md*.45; SL[j,i]=c+d*(max(r,.040)+fl)*(.80+.20*ss(0,.13,s))
for _ in range(3):
    Q=SL.copy(); Q[1:-1]=(SL[1:-1]*4+SL[:-2]+SL[2:]+np.roll(SL,1,1)[1:-1]+np.roll(SL,-1,1)[1:-1])/8; SL=Q
np.savez(out+'.pre.npz',P=P,SL=SL)
if FR<2: sys.exit()
WHICH=sys.argv[4]
# ---- cloth ------------------------------------------------------------------
sc=bpy.context.scene; sc.frame_start=1; sc.frame_end=FR
for x in list(m.modifiers): m.modifiers.remove(x)
def cloth(o,pin,grow,bend,mass=.35,col=True,selfc=False):
    g=o.vertex_groups.new(name='pin'); 
    for i,w in enumerate(pin): 
        if w>0: g.add([i],float(w),'REPLACE')
    c=o.modifiers.new('c','CLOTH'); s=c.settings; s.quality=5; s.mass=mass; s.tension_stiffness=s.compression_stiffness=22; s.shear_stiffness=9; s.bending_stiffness=bend; s.air_damping=2; s.tension_damping=s.compression_damping=6; s.vertex_group_mass='pin'; s.pin_stiffness=1
    s.shrink_min=grow; c.collision_settings.distance_min=.004; c.collision_settings.collision_quality=3; c.collision_settings.use_self_collision=selfc; c.collision_settings.self_distance_min=.003; c.point_cache.frame_start=1; c.point_cache.frame_end=FR
    return c
# collide with a clean form (dress-maker's dummy), not with the suit's lapels and pockets
if WHICH=='body':
    CN=96; rows=[]
    for t in np.linspace(0,1,26)[:-1]:
        el=(1-t)**1.15*EL; rows.append([list(org+Vector((cos(q)*cos(el),sin(q)*cos(el),sin(el)))*(samp(R1,t,q)-.004)) for q in np.arange(CN)/CN*2*pi])
    for z in np.linspace(org.z,hips-.05,34): cn=1-.085*math.exp(-((z-BELT)/.05)**2); rows.append([[cos(q)*(samp(R2,(org.z-z)/(org.z-zs[-1]),q)*cn-.004),yc+sin(q)*(samp(R2,(org.z-z)/(org.z-zs[-1]),q)*cn-.004),z] for q in np.arange(CN)/CN*2*pi])
    dm=[grid_obj(np.array(rows)[:,::-1],'dummy',True)]
    for sd in(-1,1):
        T0,T1,T2=[B(('L ' if sd>0 else 'R ')+k) for k in('Thigh','Calf','Foot')]; leg=[]
        for t in np.linspace(0,1,26):
            c=T0.lerp(T1,t/.5) if t<.5 else T1.lerp(T2,(t-.5)/.5); r=.098-.030*min(1,t/.5); leg.append([[c.x+cos(q)*r,c.y+sin(q)*r,c.z] for q in np.arange(28)/28*2*pi])
        dm.append(grid_obj(np.array(leg)[:,::-1],'leg',True))
else:
    rows=[]
    for j in range(0,MV,3): c,n,b=FR_[j]; md=np.median(AR[j]); rows.append([list(c+(n*cos(2*pi*i/MU)+b*sin(2*pi*i/MU))*(AR[j,i]*.5+md*.5-.004)) for i in range(0,MU,2)])
    dm=[grid_obj(np.array(rows),'arm',True)]
for o in dm: o.modifiers.new('col','COLLISION'); o.collision.thickness_outer=.005; o.collision.cloth_friction=8
bpy.data.objects.remove(m)
body=grid_obj(P,'body'); 
z=P[...,2]; pin=np.zeros((NV,NU)); r=np.linspace(0,1,NV)
pin[0:3]=1
yoke=np.clip((z-(SH.z-.10))/.10,0,1); pin=np.maximum(pin,yoke*.55)
belt=np.exp(-((z-BELT)/.016)**2); pin=np.maximum(pin,np.where(belt>.35,1,0))
pin[:,:3]=np.maximum(pin[:,:3],.12); pin[:,-3:]=np.maximum(pin[:,-3:],.12)
# belt draws the waist in: shape key target through an animated mesh is overkill, so cinch the pinned rest shape itself
cin=np.exp(-((z-BELT)/.05)**2)[...,None]; ctr=np.array([0,yc,0]); P2=P.copy(); rad=P-np.stack([0*z,0*z+yc,z],-1); P2=P-rad*cin*.075
body.shape_key_add(name='Basis'); k=body.shape_key_add(name='cinch'); 
k.data.foreach_set('co',P2.reshape(-1)); k.value=0; k.keyframe_insert('value',frame=1); k.value=1; k.keyframe_insert('value',frame=24)
c=cloth(body,pin.reshape(-1),-.009,18); c.settings.use_dynamic_mesh=False
if WHICH=='sl': bpy.data.objects.remove(body)
sl=grid_obj(SL,'sl',True); pn=np.zeros((MV,MU)); vv=np.linspace(0,1,MV); pn[vv<.17]=1; pn[-3:]=.25; pn[(vv>=.17)&(vv<.24)]=.4; cloth(sl,pn.reshape(-1),-.028,3.2)
if WHICH=='body': bpy.data.objects.remove(sl)
for f in range(1,FR+1): sc.frame_set(f)
dg=bpy.context.evaluated_depsgraph_get(); RR={}
for o,sh in([(body,(NV,NU,3))] if WHICH=='body' else [(sl,(MV,MU,3))]):
    e=o.evaluated_get(dg).to_mesh(); x=np.zeros(len(e.vertices)*3); e.vertices.foreach_get('co',x); RR[o.name]=x.reshape(sh)
if 'sl' in RR: # keep the cuff crisp
    k_=np.clip((np.linspace(0,1,MV)-.80)/.12,0,1)[:,None,None]*.85; RR['sl']=RR['sl']*(1-k_)+SL*k_
g0=dict(body=P,sl=SL); [print(WHICH,'moved',np.abs(RR[k]-g0[k]).max()) for k in RR]
np.savez(out+'.'+WHICH+'.npz',**RR,body0=P,sl0=SL,belt=BELT,yc=yc,sh=np.array(SH),zn=zn,hips=hips,arm=np.array([list(x) for x in ax]),frame=np.array([[list(q) for q in f] for f in FR_]))
