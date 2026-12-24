# Cuts, lengthens and drapes the shirt and shorts over the athlete with Blender cloth.
import bpy,bmesh,mh,body,numpy as np,time,sys
from mathutils import Vector
from mathutils.bvhtree import BVHTree
SC=.1
b=body.make();P=b['P'];W=b['W'];names=b['names']
bpy.ops.wm.read_factory_settings(use_empty=True)
sc=bpy.context.scene;sc.gravity=(0,-9.81,0)
tris=b['src'][b['tri']]
bi=[names.index(n) for n in names if n.startswith(('hand','lowerarm','index','middle','ring','pinky','thumb','eye'))]
def mk(name,V,F):
    m=bpy.data.meshes.new(name);m.from_pydata([tuple(v) for v in V],[],[tuple(int(i) for i in f) for f in F]);m.update();o=bpy.data.objects.new(name,m);sc.collection.objects.link(o);return o
nohand=W[:,bi].sum(1)<.6
coll=mk('body',P*SC,[t for t in tris if nohand[t].all()])
lower=[i for i,n in enumerate(names) if n in('pelvis','spine_01','spine_02','thigh_l','thigh_r','calf_l','calf_r')]
tree=BVHTree.FromPolygons([Vector(v) for v in P*SC],[tuple(int(i) for i in t) for t in tris if (W[t][:,lower].sum(1)>.5).all()])
def side(s):
    ii=[names.index('thigh_'+s),names.index('calf_'+s)]
    return BVHTree.FromPolygons([Vector(v) for v in P*SC],[tuple(int(i) for i in t) for t in tris if (W[t][:,ii].sum(1)>.45).all()])
def garment(n):
    it=mh.item(n);V=mh.fit(it,P);T=it['src'][it['tri']];o=mk(n,V*SC,T)
    bm=bmesh.new();bm.from_mesh(o.data);bmesh.ops.remove_doubles(bm,verts=bm.verts,dist=1e-5)
    bmesh.ops.dissolve_degenerate(bm,edges=bm.edges,dist=1e-6)
    return o,bm,it
def loops(bm):
    e=set(x for x in bm.edges if x.is_boundary);out=[]
    while e:
        x=e.pop();L=[x];st=[x]
        while st:
            y=st.pop()
            for v in y.verts:
                for z in v.link_edges:
                    if z in e:e.remove(z);L.append(z);st.append(z)
        c=sum((v.co for x in L for v in x.verts),Vector())/(2*len(L));out.append((c,L))
    return out
def quads(bm):
    bmesh.ops.join_triangles(bm,faces=bm.faces,angle_face_threshold=.7,angle_shape_threshold=.9,cmp_seam=False)
def grow(bm,d,cond=None):
    bm.normal_update();n={v:v.normal.copy() for v in bm.verts}
    for v in bm.verts:
        w=d if cond is None else d*cond(v.co);v.co+=n[v]*w
def extrude(bm,edges,fn):
    r=bmesh.ops.extrude_edge_only(bm,edges=edges);vs=[x for x in r['geom'] if isinstance(x,bmesh.types.BMVert)];es=[x for x in r['geom'] if isinstance(x,bmesh.types.BMEdge)]
    for v in vs:v.co=fn(v.co)
    return [e for e in es if e.is_boundary]
def radial(tree,c,axis,p,ease,mn=0):
    d=(p-c);d-=axis*d.dot(axis);r=d.length;d.normalize()
    h=tree.ray_cast(c+d*.6,-d,.6)
    rb=(h[0]-c).dot(d) if h[0] else 0
    return c+d*max(rb+ease,r*mn)
def finish(o,bm,ease=0):
    bmesh.ops.recalc_face_normals(bm,faces=bm.faces);bm.to_mesh(o.data);bm.free()
    m=o.modifiers.new('s','SUBSURF');m.levels=1;m.boundary_smooth='PRESERVE_CORNERS'
    dg=bpy.context.evaluated_depsgraph_get();me=bpy.data.meshes.new_from_object(o.evaluated_get(dg));o.modifiers.clear();o.data=me
def collide(o,t=.003):
    m=o.modifiers.new('c','COLLISION');o.collision.thickness_outer=t;o.collision.cloth_friction=12
def sim(o,frames,pin,mass=.18,bend=.25,shrink=0,stiff=12):
    g=o.vertex_groups.new(name='pin')
    for v in o.data.vertices:
        w=pin(v.co)
        if w>0:g.add([v.index],w,'REPLACE')
    m=o.modifiers.new('cl','CLOTH');s=m.settings;s.quality=6;s.mass=mass;s.tension_stiffness=s.compression_stiffness=stiff;s.shear_stiffness=stiff*.5;s.bending_stiffness=bend;s.air_damping=2
    s.vertex_group_mass='pin';s.pin_stiffness=1;s.shrink_min=shrink
    c=m.collision_settings;c.distance_min=.004;c.collision_quality=4;c.use_self_collision=True;c.self_distance_min=.003
    m.point_cache.frame_start=1;m.point_cache.frame_end=frames;sc.frame_end=frames
    for f in range(1,frames+1):sc.frame_set(f)
    dg=bpy.context.evaluated_depsgraph_get();me=bpy.data.meshes.new_from_object(o.evaluated_get(dg));o.modifiers.clear();o.data=me
def ptp(a):return a.max(0)-a.min(0)
def out(o,key,D):
    me=o.data;me.calc_loop_triangles()
    D[key+'P']=np.array([v.co[:] for v in me.vertices])/SC;D[key+'T']=np.array([t.vertices[:] for t in me.loop_triangles])
    print(key,len(D[key+'P']),len(D[key+'T']),D[key+'P'].min(0).round(2),D[key+'P'].max(0).round(2),flush=True)
collide(coll);D={};t0=time.time()
# --- shorts
o,bm,it=garment('cortu_jeans_shorts');L=loops(bm)
print('shorts loops',[(c[:],len(l)) for c,l in L]);
grow(bm,.012,lambda c:min(1,max(0,(.145-c.y)/.05)))
L=loops(bm)
for s in(1,-1):
    l=[l for c,l in L if c.x*s>.03 and c.y<.05][0];tr=side('l' if s>0 else 'r')
    h=Vector(b['head'][names.index('thigh_l' if s>0 else 'thigh_r')]*SC);k=Vector(b['tail'][names.index('thigh_l' if s>0 else 'thigh_r')]*SC);ax=(k-h).normalized()
    y0=np.mean([v.co.y for e in l for v in e.verts])
    for i in range(6):
        f=(i+1)/6;yy=y0+(-.185-y0)*f;ea=.014+.016*f
        def fn(p):
            cc=h+ax*((h.y-yy)/-ax.y);cc=cc+Vector((s*.004,0,0));q=Vector((p.x,yy,p.z));r=radial(tr,Vector((cc.x,yy,cc.z)),Vector((0,1,0)),q,ea)
            return r
        l=extrude(bm,l,fn)
quads(bm);finish(o,bm);out(o,'shorts0',D)
sim(o,45,lambda c:1 if c.y>.145 else 0,mass=.2,bend=.6);out(o,'shorts',D);print('t',time.time()-t0,flush=True)
collide(o,.003)
# --- shirt
o,bm,it=garment('toigo_basic_tucked_t-shirt');L=loops(bm);print('shirt loops',[(tuple(round(x,3) for x in c),len(l)) for c,l in L])
grow(bm,.013,lambda c:.45+.55*min(1,max(0,(.57-c.y)/.07)))
# keep yoke and collar, recut the body as a straight relaxed tube
g=bm.verts[:]+bm.edges[:]+bm.faces[:];bmesh.ops.bisect_plane(bm,geom=g,plane_co=(0,.40,0),plane_no=(0,-1,0),clear_outer=True)
for v in [v for v in bm.verts if v.co.y<.40-1e-5]:bm.verts.remove(v)
L=loops(bm);l=[l for c_,l in L if abs(c_.y-.40)<.004 and abs(c_.x)<.05][0]
sh=bpy.data.objects['cortu_jeans_shorts'];stree=BVHTree.FromPolygons([v.co.copy() for v in sh.data.vertices],[tuple(p.vertices) for p in sh.data.polygons])
core=[names.index(n) for n in('spine_01','spine_02','spine_03','pelvis','thigh_l','thigh_r')]
tree=BVHTree.FromPolygons([Vector(v) for v in P*SC],[tuple(int(i) for i in t) for t in tris if (W[t][:,core].sum(1)>.5).all()])
from scipy.spatial import ConvexHull
shV=np.array([v.co[:] for v in sh.data.vertices]);co=P[np.unique(tris[(W[tris][:,:,core].sum(2)>.5).all(1)])]*SC
def hull(y):
    pts=np.concatenate([co[abs(co[:,1]-y)<.022],shV[abs(shV[:,1]-y)<.022]])[:,[0,2]];h=ConvexHull(pts);return h.equations
def hr(eq,d):   # distance from the axis to the hull in direction d
    k=eq[:,:2]@d;return (-eq[k>1e-6,2]/k[k>1e-6]).min()
yb=.02;HB=hull(yb);R0={}
top_=sorted(set(v for e in l for v in e.verts),key=lambda v:np.arctan2(v.co.x,v.co.z))
RT=[(float(np.arctan2(v.co.x,v.co.z)),(v.co.x**2+v.co.z**2)**.5) for v in top_];TA=np.array(RT)
# even out the ring spacing so the tube has no pinched columns
bmesh.ops.remove_doubles(bm,verts=top_,dist=.006);l=[l for c_,l in loops(bm) if abs(c_.y-.40)<.004 and abs(c_.x)<.05][0]
ring=sorted(set(v for e in l for v in e.verts),key=lambda v:np.arctan2(v.co.x,v.co.z));n_=len(ring);print('ring',n_)
TH=np.array([np.arctan2(v.co.x,v.co.z) for v in ring]);UN=np.linspace(-np.pi,np.pi,n_,endpoint=False);UN+=np.mean(TH-UN)
NR=16
for i in range(NR):
    yy=.40-(i+1)*(.40-yb+.02)/NR;eq=hull(max(yy,.0));f=(i+1)/NR
    def fn(p):
        k_=int(np.argmin(np.abs(np.angle(np.exp(1j*(CUR-np.arctan2(p.x,p.z)))))));g_=min(1,(i+1)/4);th=TH[k_]+(UN[k_]-TH[k_])*g_;d=np.array([np.sin(th),np.cos(th)]);r0=np.interp(th,TA[:,0],TA[:,1],period=2*np.pi)
        r=max(hr(eq,d)+.014,(r0*(1-f)+(hr(HB,d)+.014)*f)*(1-.035*np.sin(np.pi*f)));return Vector((d[0]*r,yy,d[1]*r))
    CUR=TH+(UN-TH)*min(1,i/4)
    l=extrude(bm,l,fn)
# sleeves: longer and wider
for s in(1,-1):
    l=[l for c,l in loops(bm) if c.x*s>.12][0];tr=BVHTree.FromPolygons([Vector(v) for v in P*SC],[tuple(int(i) for i in t) for t in tris])
    ax=Vector((b['tail']-b['head'])[names.index('upperarm_l' if s>0 else 'upperarm_r')]).normalized()
    for i in range(2):
        c=sum((v.co for e in l for v in e.verts),Vector())/(2*len(l))
        l=extrude(bm,l,lambda p:c+ax*.017+((p-c)-ax*(p-c).dot(ax))*1.06)
quads(bm);finish(o,bm);out(o,'shirt0',D)
sim(o,20,lambda c:min(1,max(0,(c.y-.57)/.03)) if abs(c.x)<.13 else 0,mass=.16,bend=4);out(o,'shirt',D);print('t',time.time()-t0)
np.savez('kit.npz',**D)
