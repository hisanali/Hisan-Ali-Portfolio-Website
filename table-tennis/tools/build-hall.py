"""Builds the Training Hall for the web: geometry, baked light, reflections and the paddle with its hand.
Run:  python tools/build-hall.py <out dir> [samples] [lightmap size]      (needs the bpy package, 5.3)
The hand comes from the MIT Rocketbox model already in ../lantern-quarter/assets. No generative tool is used.
Coordinates: x right, y away from the player, z up, metres."""
import bpy,sys,math,random,os
from mathutils import Vector as V, Matrix as M, Euler
from mathutils.bvhtree import BVHTree
OUT=os.path.abspath(sys.argv[1]); SAMP=int(sys.argv[2]) if len(sys.argv)>2 else 64; SIZE=int(sys.argv[3]) if len(sys.argv)>3 else 2048
HERE=os.path.dirname(os.path.abspath(__file__)); os.makedirs(OUT,exist_ok=True)
random.seed(4)
bpy.ops.wm.read_factory_settings(use_empty=True)
S=bpy.context.scene; C=S.collection
def mat(n,col,r=.6,metal=0,bump=None,noise=None,trans=0,emit=None,sheen=0):
    m=bpy.data.materials.new(n); m.use_nodes=True; nt=m.node_tree; b=nt.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value=(*col,1); b.inputs['Roughness'].default_value=r; b.inputs['Metallic'].default_value=metal
    if trans: b.inputs['Alpha'].default_value=1-trans
    if emit: b.inputs['Emission Color'].default_value=(1,.93,.82,1); b.inputs['Emission Strength'].default_value=emit
    if bump or noise:
        tc=nt.nodes.new('ShaderNodeTexCoord'); no=nt.nodes.new('ShaderNodeTexNoise'); no.inputs['Scale'].default_value=(bump or noise)[0]; no.inputs['Detail'].default_value=4
        mp=nt.nodes.new('ShaderNodeMapping'); nt.links.new(tc.outputs['Object'],mp.inputs[0]); nt.links.new(mp.outputs[0],no.inputs['Vector'])
        if noise and len(noise)>2: mp.inputs['Scale'].default_value=noise[2]
        if bump:
            bp=nt.nodes.new('ShaderNodeBump'); bp.inputs['Strength'].default_value=bump[1]; bp.inputs['Distance'].default_value=.0006; nt.links.new(no.outputs[0],bp.inputs['Height']); nt.links.new(bp.outputs[0],b.inputs['Normal'])
        if noise:
            mx=nt.nodes.new('ShaderNodeMixRGB'); mx.inputs[1].default_value=(*[c*(1-noise[1]) for c in col],1); mx.inputs[2].default_value=(*[min(1,c*(1+noise[1])) for c in col],1); nt.links.new(no.outputs[0],mx.inputs[0]); nt.links.new(mx.outputs[0],b.inputs['Base Color'])
    return m
WALL=mat('wall',(.72,.68,.6),.9,bump=(60,.2)); BACK=mat('back',(.035,.075,.08),.85,bump=(80,.25)); OAK=mat('oak',(.42,.26,.13),.45,noise=(6,.35,(1,.08,1))); OAKF=mat('boards',(.42,.26,.13),.45); OAKD=mat('oakd',(.2,.11,.055),.5,noise=(6,.35,(1,1,.08)))
VIN=mat('vinyl',(.20,.062,.045),.55,bump=(900,.35),noise=(3,.08)); SEAM=mat('seam',(.10,.03,.022),.5); TAB=mat('table',(.008,.018,.058),.42,bump=(2600,.55)); WHITE=mat('white',(.85,.85,.82),.6)
STEEL=mat('steel',(.03,.032,.036),.38,.6); CHR=mat('chrome',(.7,.7,.72),.22,1); NETM=mat('net',(.012,.02,.035),.8); TAPE=mat('tape',(.82,.81,.77),.85,bump=(1500,.5)); RUB=mat('rubber',(.015,.015,.016),.7)
RED=mat('red',(.30,.006,.010),.5,bump=(1800,.35)); BLK=mat('blk',(.010,.010,.012),.5,bump=(1800,.35)); SPG=mat('sponge',(.75,.42,.09),.9); PLY1=mat('ply1',(.62,.43,.24),.55,noise=(40,.2)); PLY2=mat('ply2',(.36,.21,.1),.55); BALL=mat('ball',(.88,.88,.84),.55,bump=(3000,.15)); GRIP=mat('grip',(.5,.31,.16),.5,noise=(60,.3,(1,.06,1))); DARK=mat('dark',(.02,.028,.04),.8); LAMP=mat('lamp',(1,1,1),.5,emit=5); CLOTH=mat('cloth',(.55,.6,.58),.95); INK=mat('ink',(.02,.05,.2),.5)
def box(cx,cy,cz,sx,sy,sz,m,bev=0,rot=None,name='b'):
    me=bpy.data.meshes.new(name); x,y,z=sx/2,sy/2,sz/2
    v=[(-x,-y,-z),(x,-y,-z),(x,y,-z),(-x,y,-z),(-x,-y,z),(x,-y,z),(x,y,z),(-x,y,z)]
    me.from_pydata(v,[],[(0,3,2,1),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)]); o=bpy.data.objects.new(name,me); C.objects.link(o); o.location=(cx,cy,cz); me.materials.append(m)
    if rot: o.rotation_euler=rot
    if bev: b=o.modifiers.new('b','BEVEL'); b.width=bev; b.segments=3
    return o
def cyl(p,q,r,m,n=20,r2=None):
    p,q=V(p),V(q); bpy.ops.mesh.primitive_cone_add(vertices=n,radius1=r,radius2=r if r2 is None else r2,depth=(q-p).length,location=(p+q)/2); o=bpy.context.object; o.rotation_euler=(q-p).to_track_quat('Z','Y').to_euler(); o.data.materials.append(m)
    for f in o.data.polygons: f.use_smooth=len(f.vertices)==4
    return o
def sph(p,r,m,seg=48):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=seg,ring_count=seg//2,radius=r,location=p); o=bpy.context.object; o.data.materials.append(m); bpy.ops.object.shade_smooth(); return o
# ---- hall. x -3.5 (windows) to 4.5, y -7 (player end) to 7, 5.4 m clear
H=5.4; W0,W1=-3.5,4.5
# floor boards only where the sprung vinyl does not cover them
box(-3.4,0,-.05,.2,14,.10,OAKF); box(3.9,0,-.05,1.2,14,.10,OAKF); box(0,-6.85,-.05,6.6,.3,.10,OAKF); box(0,6.85,-.05,6.6,.3,.10,OAKF); [box(x,0,.04,.02,14,.1,OAKD) for x in (W0+.01,W1-.05)]; [box(.5,y,.04,8,.02,.1,OAKD) for y in (-6.99,6.99)]
# board joints, vinyl seams and table lines are drawn in the shader
box(0,0,-.05,6.6,13.4,.10,VIN)
wy=[-4.8,-2.4,0,2.4,4.8]; sill,head,ww=1.1,4.2,1.5
box(W0-.15,0,sill/2,.3,14,sill,WALL); box(W0-.15,0,(head+H)/2,.3,14,H-head,WALL)
e=[-7]+sum([[y-ww/2,y+ww/2] for y in wy],[])+[7]
for i in range(0,len(e),2): box(W0-.15,(e[i]+e[i+1])/2,(sill+head)/2,.3,e[i+1]-e[i],head-sill,WALL)
for y in wy:
    box(W0-.02,y,sill+.02,.42,ww+.16,.045,OAK,.004)
    for d in (-ww/2+.03,0,ww/2-.03): box(W0-.2,y+d,(sill+head)/2,.06,.045,head-sill,OAKD)
    for z in (sill+.03,2.15,3.2,head-.03): box(W0-.2,y,z,.06,ww,.045,OAKD)
box(W1+.1,0,H/2,.2,14,H,WALL); box(W1-.012,0,1.2,.024,14,2.4,OAK)
for i in range(0,140): box(W1-.03,-6.95+i*.1,1.2,.03,.045,2.4,OAKD if i%1 else OAK)
box(.5,7.1,H/2,8,.2,H,BACK); box(.5,-7.1,H/2,8,.2,H,BACK)
for i in range(80): box(W0+.05+i*.1,6.96,4.0,.045,.06,2.6,OAKD)
box(.5,6.95,2.66,8,.09,.06,OAKD)
box(.5,0,H+.1,8,14,.2,WALL)
for y in (-6,-3.6,-1.2,1.2,3.6,6): box(.5,y,H-.14,8,.16,.28,OAK)
for x in (-1.55,1.55):
    for y in (-4.8,-2.4,0,2.4,4.8): box(x,y,5.03,.12,1.7,.05,LAMP); box(x,y,5.085,.15,1.74,.06,STEEL); 
for i in range(4): # surrounds
    box(-2.55+i*1.45,6.35,.375,1.40,.03,.72,DARK,.006)
    for s in (-.6,.6): box(-2.55+i*1.45+s,6.35,.03,.04,.32,.05,STEEL)
box(4.08,1.2,.44,.42,2.6,.05,OAK,.008); [box(4.08,y,.21,.36,.05,.42,STEEL) for y in (.1,2.3)]
box(4.08,.55,.485,.34,.5,.035,CLOTH,.012); cyl((4.05,1.3,.465),(4.05,1.3,.66),.034,INK); cyl((4.05,1.3,.66),(4.05,1.3,.69),.018,RUB)
box(3.0,-1.6,.62,.42,.42,.03,STEEL); [cyl((3+sx*.19,-1.6+sy*.19,.03),(3+sx*.19,-1.6+sy*.19,.78),.011,STEEL) for sx in (-1,1) for sy in (-1,1)]
for z in (.7,.78): 
    for sx,sy,lx,ly in ((0,-.2,.42,.012),(0,.2,.42,.012),(-.2,0,.012,.42),(.2,0,.012,.42)): box(3+sx,-1.6+sy,z,lx,ly,.012,STEEL)
for k in range(110): sph((3+random.uniform(-.17,.17),-1.6+random.uniform(-.17,.17),.657+.034*(k//42)),.02,BALL,16)
# ---- table
T=.76; L,Wd=2.74,1.525
box(0,0,T-.0125,Wd,L,.025,TAB,.0015)
for s in (-1,1):
    box(s*(Wd/2-.085),0,T-.055,.03,L-.07,.06,STEEL,.003); box(0,s*(L/2-.035),T-.055,Wd-.1,.03,.06,STEEL,.003); box(0,s*.03,T-.055,Wd-.1,.025,.06,STEEL)
    for x in (-.6,.6):
        box(x,s*1.12,.38,.05,.05,.70,STEEL,.004); cyl((x-.02,s*1.12,.045),(x+.02,s*1.12,.045),.045,RUB,32); cyl((x-.022,s*1.12,.045),(x+.022,s*1.12,.045),.014,CHR); cyl((x,s*1.08,.42),(x,s*.35,.68),.011,STEEL)
    box(0,s*1.12,.2,1.2,.035,.035,STEEL)
# ---- net: posts' outer faces 152.5 mm outside the side lines
NX=Wd/2+.1525; NH=.1525
n=int(2*NX/.011)
vs=[];fs=[]
def strip(x0,z0,x1,z1,w,y):
    d=V((x1-x0,0,z1-z0)).normalized(); p=V((-d.z,0,d.x))*w/2; i=len(vs); vs.extend([(x0+p.x,y,z0+p.z),(x1+p.x,y,z1+p.z),(x1-p.x,y,z1-p.z),(x0-p.x,y,z0-p.z)]); fs.append((i,i+1,i+2,i+3))
for i in range(n+1): x=-NX+.012+i*(2*NX-.024)/n; strip(x,T+.003,x,T+NH-.012,.0013,.0006*(1 if i%2 else -1))
for j in range(13): strip(-NX+.012,T+.004+j*.0112,NX-.012,T+.004+j*.0112,.0013,0)
me=bpy.data.meshes.new('net'); me.from_pydata(vs,[],fs); o=bpy.data.objects.new('net',me); C.objects.link(o); me.materials.append(NETM); sm=o.modifiers.new('s','SOLIDIFY'); sm.thickness=.0011
box(0,0,T+NH-.0075,2*NX-.02,.0045,.015,TAPE,.0015); cyl((-NX,0,T+NH-.003),(NX,0,T+NH-.003),.0018,WHITE,10)
for s in (-1,1):
    xp=s*(NX-.007); box(xp,0,T+NH/2-.012,.014,.020,NH+.024,STEEL,.002); cyl((xp,0,T+NH-.002),(xp,0,T+NH+.0005),.006,CHR,16)
    xa=s*(Wd/2+.055); box(xa,0,T+.006,.175,.034,.008,STEEL,.002); box(s*(Wd/2-.022),0,T-.078,.075,.034,.008,STEEL,.002); box(s*(Wd/2+.0115),0,T-.036,.008,.034,.092,STEEL,.002); box(xa-s*.115,0,T+.0025,.03,.03,.002,RUB)
    xs=s*(Wd/2-.040); cyl((xs,0,T-.105),(xs,0,T-.028),.0045,CHR,16); cyl((xs,0,T-.125),(xs,0,T-.105),.017,RUB,24); cyl((xs,0,T-.031),(xs,0,T-.026),.012,RUB)
    for dx in (.07,.105): cyl((s*(Wd/2+dx),0,T+.0095),(s*(Wd/2+dx),0,T+.0135),.0055,CHR,6); cyl((s*(Wd/2+dx),0,T+.0133),(s*(Wd/2+dx),0,T+.0138),.0028,RUB,6)
# ---- paddle, head centre at origin, handle -Y local
def outline(sc=1,n=72):
    p=[]
    for i in range(n+1):
        t=math.radians(-62+i*304/n); p.append((.075*math.cos(t)*sc,(.0785*math.sin(t))*sc))
    return p
def plate(pts,z0,z1,m,par,bev=.0006):
    me=bpy.data.meshes.new('p'); n=len(pts); me.from_pydata([(x,y,z0) for x,y in pts]+[(x,y,z1) for x,y in pts],[],[tuple(range(n))[::-1],tuple(range(n,2*n))]+[(i,(i+1)%n,(i+1)%n+n,i+n) for i in range(n)]); o=bpy.data.objects.new('p',me); C.objects.link(o); me.materials.append(m); o.parent=par
    if bev: b=o.modifiers.new('b','BEVEL'); b.width=bev; b.segments=2; b.limit_method='ANGLE'
    return o
def paddle(mw,explode=0):
    r=bpy.data.objects.new('pad',None); C.objects.link(r)
    o=outline(); blade=o[:]  ; blade=[p for p in o]+[(-.014,-.094),(.014,-.094)]
    zs=[(-.0029,-.0023,PLY1),(-.0023,-.0010,PLY2),(-.0010,.0010,PLY1),(.0010,.0023,PLY2),(.0023,.0029,PLY1)]
    for i,(a0,b0,m) in enumerate(zs): plate(blade,a0+(i-2)*explode,b0+(i-2)*explode,m,r,.0001)
    e=explode*2.2
    for s,m in ((1,RED),(-1,BLK)):
        a0,b0,c0=sorted((s*.0029,s*.0050))+[s*.0067]; g=s*e*1.25; plate(outline(.995),a0+g,b0+g,SPG,r,0); lo,hi=sorted((s*.0050,s*.0067)); plate(outline(.995),lo+g*1.5,hi+g*1.5,m,r,.0003)
    if not explode:
        hs=[(.0145,.0118,-.070),(.0140,.0112,-.10),(.0138,.0110,-.135),(.0165,.0122,-.172),(.0168,.0124,-.176)]; vv=[];ff=[];k=24
        for (hx,hz,y) in hs:
            for i in range(k):
                t=2*math.pi*i/k; c,s=math.cos(t),math.sin(t); q=.55; vv.append((hx*math.copysign(abs(c)**q,c),y,hz*math.copysign(abs(s)**q,s)))
        for j in range(len(hs)-1):
            for i in range(k): ff.append((j*k+i,j*k+(i+1)%k,(j+1)*k+(i+1)%k,(j+1)*k+i))
        ff+=[tuple(range(k)),tuple(range((len(hs)-1)*k,len(hs)*k))[::-1]]
        me=bpy.data.meshes.new('h'); me.from_pydata(vv,[],ff); h=bpy.data.objects.new('h',me); C.objects.link(h); me.materials.append(GRIP); h.parent=r
        for f in me.polygons: f.use_smooth=len(f.vertices)==4
        me.validate(); bm=h.modifiers.new('w','WEIGHTED_NORMAL')
    r.matrix_world=mw; return r
# ---- people (Rocketbox stand-ins, MIT)
def person(n,loc,yaw,pel,lean,feet,rh,lh,look,cols,twist=0,keep=None,curl=55,lflat=False,elb=(1,1)):
    before=set(bpy.data.objects); bpy.ops.import_scene.gltf(filepath=os.path.join(HERE,'../../lantern-quarter/assets',n+'.glb')); new=[o for o in bpy.data.objects if o not in before]
    for o in new:
        if o.name.startswith('Icosphere') or o.name.startswith('lod1'): o.hide_render=True
    A=[o for o in new if o.type=='ARMATURE'][0]; me=[o for o in new if o.name.startswith('lod0')][0]
    at=me.data.color_attributes.new('kit','FLOAT_COLOR','POINT'); mw=me.matrix_world.copy()
    for i,v in enumerate(me.data.vertices):
        p=mw@v.co; k=(0,0,0,0)
        if p.z<.085: k=(.75,.76,.75,1)
        elif p.z<.97 and abs(p.x)<.30: k=(*cols[1],1)
        elif abs(p.x)<.50 and p.z<1.50: k=(*cols[0],1)
        at.data[i].color=(k[0]*k[3],k[1]*k[3],k[2]*k[3],k[3])
    m=me.data.materials[0]; nt=m.node_tree; b=bs=[q for q in nt.nodes if q.type=='BSDF_PRINCIPLED'][0]; src=b.inputs['Base Color'].links[0].from_socket
    ca=nt.nodes.new('ShaderNodeVertexColor'); ca.layer_name='kit'; bw=nt.nodes.new('ShaderNodeRGBToBW'); nt.links.new(src,bw.inputs[0]); mu=nt.nodes.new('ShaderNodeMath'); mu.operation='MULTIPLY_ADD'; mu.inputs[1].default_value=3.2; mu.inputs[2].default_value=.35; nt.links.new(bw.outputs[0],mu.inputs[0])
    tint=nt.nodes.new('ShaderNodeMixRGB'); tint.blend_type='MULTIPLY'; tint.inputs[0].default_value=1; nt.links.new(ca.outputs[0],tint.inputs[1]); nt.links.new(mu.outputs[0],tint.inputs[2]); mx=nt.nodes.new('ShaderNodeMixRGB'); nt.links.new(ca.outputs[1],mx.inputs[0]); nt.links.new(src,mx.inputs[1]); nt.links.new(tint.outputs[0],mx.inputs[2]); nt.links.new(mx.outputs[0],b.inputs['Base Color']); b.inputs['Roughness'].default_value=.8
    for l in list(b.inputs['Metallic'].links)+list(b.inputs['Roughness'].links): nt.links.remove(l)
    b.inputs['Metallic'].default_value=0
    root=bpy.data.objects.new('r',None); C.objects.link(root); 
    top=[o for o in new if o.parent is None]; 
    for o in top: o.parent=root
    root.location=loc; root.rotation_euler=(0,0,yaw)
    up=lambda: bpy.context.view_layer.update(); up(); pb=A.pose.bones; RW=root.matrix_world.copy(); w=lambda p: RW@V(p)
    hd=lambda b: A.matrix_world@pb[b].head
    def rot(b,q):
        h=hd(b); Mw=A.matrix_world@pb[b].matrix; Mw=M.Translation(h)@q.to_matrix().to_4x4()@M.Translation(-h)@Mw; pb[b].matrix=A.matrix_world.inverted()@Mw; up()
    def aim(b,ch,t): rot(b,(hd(ch)-hd(b)).rotation_difference(V(t)-hd(b)))
    ax=lambda v: (RW.to_3x3()@V(v)).normalized()
    from mathutils import Quaternion as Q
    REST=dict(e=hd('RForearm').copy(),l=(hd('RHand')-hd('RForearm')).length); REST['e']=RW.inverted()@REST['e']
    footrot={f:(A.matrix_world@pb[f].matrix).to_quaternion() for f in ('LFoot','RFoot')}
    Mw=A.matrix_world@pb['Pelvis'].matrix; pb['Pelvis'].matrix=A.matrix_world.inverted()@(M.Translation(RW.to_3x3()@V(pel))@Mw); up()
    rot('Pelvis',Q(ax((1,0,0)),math.radians(lean*.45)));
    for b in ('Spine','Spine1','Spine2'): rot(b,Q(ax((1,0,0)),math.radians(lean*.2))); rot(b,Q(ax((0,0,1)),math.radians(twist/3)))
    def ik(u,l,e,t,pole):
        t=V(t); a0=hd(u); l1=(hd(l)-a0).length; l2=(hd(e)-hd(l)).length; d=min((t-a0).length,l1+l2-.004); n=(t-a0).normalized(); ca=(l1*l1+d*d-l2*l2)/(2*l1*d); pv=V(pole)-a0; pv=(pv-n*pv.dot(n)).normalized(); k=a0+n*l1*ca+pv*l1*math.sqrt(max(0,1-ca*ca)); aim(u,l,k); aim(l,e,a0+n*d)
    for s,f in zip('LR',feet):
        t=w((f[0],f[1],.095+(f[2] if len(f)>2 else 0))); ik(s+'Thigh',s+'Calf',s+'Foot',t,w((f[0]*1.25,f[1]-1.2,.5)))
        cur=(A.matrix_world@pb[s+'Foot'].matrix).to_quaternion(); q=footrot[s+'Foot']@cur.inverted(); q=Q((0,0,1),math.radians(18 if s=='L' else -18))@q; rot(s+'Foot',q)
    ik('RUpperArm','RForearm','RHand',w(rh),w((rh[0]-.5*elb[0],.25,.7))); ik('LUpperArm','LForearm','LHand',w(lh),w((lh[0]+.5*elb[1],.25,.7)))
    # head turns to the ball
    cur=ax((0,-1,0)); h=hd('Head'); fwd=Q(ax((1,0,0)),math.radians(lean*1.05))@cur; fwd=Q(ax((0,0,1)),math.radians(twist))@fwd; q=fwd.rotation_difference((V(look)-h).normalized()); rot('Neck',Q().slerp(q,.4)); rot('Head',Q().slerp(q,.6))
    for s,cl in (('R',curl),('L',22)):
        hand=hd(s+'Hand'); k=(hd(s+'Finger2')-hand).normalized(); side=(hd(s+'Finger1')-hd(s+'Finger4')).normalized()
        for f in '1234':
            for j,b in enumerate((s+'Finger'+f,s+'Finger'+f+'1',s+'Finger'+f+'2')): rot(b,Q(side,math.radians((cl if not(f=='1' and s=='R') else cl*.35)*(1 if s=='R' else -1))))
    if keep:
        fa=me.data.color_attributes.new('fade','FLOAT_COLOR','POINT')
        for v in me.data.vertices:
            t=(REST['e']-(mw@v.co)).length/REST['l']; q=max(0,min(1,(t-.25)/.55)); fa.data[v.index].color=(q,q,q,1)

        fc=nt.nodes.new('ShaderNodeVertexColor'); fc.layer_name='fade'; nt.links.new(fc.outputs[0],bs.inputs['Alpha'])
        ids={g.index for g in me.vertex_groups if any(g.name.startswith(k) for k in keep)}; import bmesh
        bad=[v.index for v in me.data.vertices if sum(g.weight for g in v.groups if g.group in ids)<.5]; bm=bmesh.new(); bm.from_mesh(me.data); bm.verts.ensure_lookup_table(); bmesh.ops.delete(bm,geom=[bm.verts[i] for i in bad],context='VERTS'); bm.to_mesh(me.data); bm.free()
    H_=hd('RHand'); d=(hd('RFinger2')-H_).normalized(); side=(hd('RFinger1')-hd('RFinger4')).normalized(); nrm=d.cross(side).normalized()
    return dict(A=A,me=me,hand=H_,dir=d,side=side,nrm=nrm,root=root)
def hold(P,face=None,tilt=0):
    # shakehand: handle crosses the palm from the heel of the hand to the index finger
    y=(P['side']*.62+P['dir']*.78).normalized(); n=P['nrm']; n=(n-y*n.dot(y)).normalized(); x=y.cross(n).normalized(); grip=P['hand']+P['dir']*.072+n*PALM; R=M((x,y,n)).transposed().to_4x4(); return paddle(M.Translation(grip+y*.105)@R)
PALM=-.026

# ---- feeding machine at the far end: mouth at (0, 1.75, 1.08)
SHELL=mat('shell',(.035,.075,.08),.45); ORANGE=mat('accent',(.75,.22,.03),.5)
MY=1.98
box(0,MY,.02,.46,.40,.03,STEEL,.006); cyl((0,MY,.03),(0,MY,.92),.021,CHR,24); cyl((0,MY,.03),(0,MY,.10),.040,STEEL,24); cyl((0,MY,.80),(0,MY,.93),.030,STEEL,24)
box(0,MY,1.045,.20,.25,.21,SHELL,.022); box(0,MY-.128,1.08,.11,.02,.085,STEEL,.008)
for sz in (-1,1): cyl((-.021,MY-.165,1.08+sz*.052),(.021,MY-.165,1.08+sz*.052),.031,RUB,32); cyl((-.024,MY-.165,1.08+sz*.052),(.024,MY-.165,1.08+sz*.052),.012,ORANGE,20)
for sx in (-1,1): box(sx*.032,MY-.155,1.08,.008,.07,.19,STEEL,.003)
box(0,MY+.128,1.06,.10,.008,.06,ORANGE,.003)
cyl((0,MY,1.15),(0,MY,1.20),.055,STEEL,32); cyl((0,MY,1.20),(0,MY,1.34),.06,SHELL,40,.165); cyl((0,MY,1.335),(0,MY,1.345),.168,STEEL,40)
for k in range(26): r=.128*math.sqrt((k+.5)/26); t=k*2.4; sph((r*math.cos(t),MY+r*math.sin(t),1.352+.006*math.cos(k)),.02,BALL,16)

# ---- light, as in the approved pictures: 58 degree sun, stopping short of the table
sd=bpy.data.lights.new('sun','SUN'); sd.energy=9; sd.angle=.012; sd.color=(1,.9,.74); so=bpy.data.objects.new('sun',sd); C.objects.link(so); el,az=math.radians(58),math.radians(25); dr=V((math.cos(el)*math.cos(az),math.cos(el)*math.sin(az),-math.sin(el))); so.rotation_euler=dr.to_track_quat('-Z','Y').to_euler()
for y in wy:
    ad=bpy.data.lights.new('a','AREA'); ad.shape='RECTANGLE'; ad.size=3.0; ad.size_y=1.45; ad.energy=95; ad.color=(.82,.9,1); ao=bpy.data.objects.new('a',ad); C.objects.link(ao); ao.location=(W0+.02,y,2.65); ao.rotation_euler=(0,math.radians(-83),0); ao.visible_camera=False
wd=bpy.data.worlds.new('w'); S.world=wd; wd.use_nodes=True; bg=wd.node_tree.nodes['Background']; bg.inputs[0].default_value=(.72,.85,1,1); bg.inputs[1].default_value=2.2
S.render.engine='CYCLES'; S.cycles.max_bounces=6; S.cycles.diffuse_bounces=5; S.cycles.sample_clamp_indirect=6; S.render.threads_mode='FIXED'; S.render.threads=4

# ---- one mesh per lightmap group, keeping only faces somebody could see
for o in C.objects: o.select_set(False)
stat=[o for o in C.objects if o.type=='MESH' and o.data.polygons and o.data.materials[0].name not in ('net','tape')]
stat=[o for o in stat if o.data.materials[0].name!='white']
dg=bpy.context.evaluated_depsgraph_get(); near=lambda o: abs(o.location.x)<1.0 and abs(o.location.y)<2.3 and .0<o.location.z<1.45 and o.data.materials[0].name not in('vinyl','oak','oakd','boards','lamp')
data={'hall':[],'table':[]}; tri_v=[]; tri_f=[]
for o in stat:
    e=o.evaluated_get(dg); me=bpy.data.meshes.new_from_object(e); mw=o.matrix_world; n0=len(tri_v); tri_v+= [mw@v.co for v in me.vertices]
    fs=[(tuple(n0+i for i in p.vertices),p.use_smooth) for p in me.polygons]; tri_f+=[f for f,_ in fs]; data['table' if near(o) else 'hall'].append((o.data.materials[0],fs,max(range(3),key=lambda i:o.dimensions[i]) if o.data.materials[0].name in('oak','oakd') else -1))
bvh=BVHTree.FromPolygons(tri_v,tri_f); random.seed(9)
eyes=[V((random.uniform(-3.2,4.2),random.uniform(-6.6,6.6),random.uniform(.25,3.4))) for _ in range(60)]+[V((random.uniform(-1.6,1.6),random.uniform(-3,3),random.uniform(.5,1.6))) for _ in range(40)]
def seen(f):
    pts=[tri_v[i] for i in f]; c=sum(pts,V())/len(pts); n=(pts[1]-pts[0]).cross(pts[2]-pts[0])
    if n.length<1e-14: return False
    n.normalize()
    for q in [c]+[c.lerp(p,.8) for p in pts[:6]]:
        q=q+n*.0015
        for e in eyes:
            d=e-q
            if d.dot(n)>0 and bvh.ray_cast(q,d.normalized(),d.length)[0] is None: return True
    return False
groups={}
for g,parts in data.items():
    mats=[];vi={};vs=[];fs=[];mi=[];sm=[];gr=[]
    for m,pf,ax in parts:
        if m not in mats: mats.append(m)
        for f,s in pf:
            if m.name=='table' and all(tri_v[i].z<T-.0245 for i in f): continue # underside: nobody looks there
            if not seen(f): continue
            q=[]
            for i in f:
                if i not in vi: vi[i]=len(vs); vs.append(tri_v[i])
                q.append(vi[i])
            fs.append(q); mi.append(mats.index(m)); sm.append(s); gr.append(ax)
    me=bpy.data.meshes.new(g); me.from_pydata(vs,[],fs); o=bpy.data.objects.new(g,me); C.objects.link(o); [me.materials.append(m) for m in mats]
    for p,a,b in zip(me.polygons,mi,sm): p.material_index=a; p.use_smooth=b
    uv=me.uv_layers.new(name='UVMap')
    for p in me.polygons: # metres, projected along the main axis of each face
        n=p.normal; k=max(range(3),key=lambda i:abs(n[i])); g_=gr[p.index]; a,b=(1,2) if k==0 else ((0,2) if k==1 else (0,1))
        if a==g_: a,b=b,a
        for li in p.loop_indices:
            c=me.vertices[me.loops[li].vertex_index].co; uv.data[li].uv=(c[a],c[b])
    lm=me.uv_layers.new(name='lm'); me.uv_layers.active=lm; bpy.context.view_layer.objects.active=o; o.select_set(True)
    bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.smart_project(angle_limit=math.radians(66),island_margin=.0012 if g=='hall' else .0025,area_weight=0,correct_aspect=True,scale_to_bounds=False); bpy.ops.object.mode_set(mode='OBJECT'); o.select_set(False)
    groups[g]=o; print(g,'faces',len(fs),'verts',len(vs),'mats',[m.name for m in mats],flush=True)
for o in stat: bpy.data.objects.remove(o)
import numpy as np
def save(img,path,w,h):
    a=np.empty(w*h*4,np.float32); img.pixels.foreach_get(a); np.save(path,a.reshape(h,w,4)[::-1,:,:3].astype(np.float16))
def bake():
    S.cycles.samples=SAMP; b=S.render.bake; b.use_pass_direct=True; b.use_pass_indirect=True; b.use_pass_color=False; b.margin=6; b.margin_type='EXTEND'
    for g,o in groups.items():
        sz=SIZE if g=='hall' else SIZE//2; img=bpy.data.images.new('lm_'+g,sz,sz,float_buffer=True,alpha=False)
        for m in o.data.materials:
            nt=m.node_tree; n=nt.nodes.new('ShaderNodeTexImage'); n.image=img; [setattr(k,'select',False) for k in nt.nodes]; n.select=True; nt.nodes.active=n
        [k.select_set(k is o) for k in C.objects]; bpy.context.view_layer.objects.active=o; bpy.ops.object.bake(type='DIFFUSE',pass_filter={'DIRECT','INDIRECT'},margin=6); o.select_set(False)
        save(img,f'{OUT}/lm_{g}.npy',sz,sz); print('baked',g,flush=True)
def panorama():
    cd=bpy.data.cameras.new('c'); cd.type='PANO'; cd.panorama_type='EQUIRECTANGULAR'; cam=bpy.data.objects.new('c',cd); C.objects.link(cam); S.camera=cam; cam.location=(0,-.9,1.35); cam.rotation_euler=(math.pi/2,0,0)
    S.cycles.samples=SAMP; S.cycles.use_denoising=True; S.render.resolution_x,S.render.resolution_y=1024,512; S.render.resolution_percentage=100; S.view_settings.view_transform='Raw' if 'Raw' in [i.identifier for i in S.view_settings.bl_rna.properties['view_transform'].enum_items] else 'Standard'
    S.render.image_settings.file_format='OPEN_EXR'; S.render.image_settings.color_depth='16'; S.render.filepath=f'{OUT}/env.exr'; bpy.ops.render.render(write_still=True); im=bpy.data.images.load(f'{OUT}/env.exr'); im.colorspace_settings.name='Non-Color'; save(im,f'{OUT}/env.npy',1024,512)
def export(objs,name):
    for o in bpy.data.objects: o.select_set(False)
    for o in objs: o.select_set(True)
    bpy.ops.export_scene.gltf(filepath=f'{OUT}/{name}.glb',use_selection=True,export_apply=True,export_materials='EXPORT',export_image_format='NONE',export_animations=False,export_skins=False,export_morph=False,export_vertex_color='ACTIVE' if name=='paddle' else 'NONE',export_all_vertex_colors=False)
export(groups.values(),'hall')
if SAMP: panorama(); bake()

# ---- paddle and hand, in paddle space: head centre at the origin, handle down -y
for o in list(bpy.data.objects): bpy.data.objects.remove(o)
KIT2=((.42,.40,.36),(.02,.024,.04)); PALM=-.026
P=person('milo',(0,0,0),0,(0,0,0),0,[(.1,0),(-.1,0)],(-.35,-.45,1.1),(.5,0,1),(0,-3,1.5),KIT2,keep=['RHand','RFinger','RForearm'],curl=58)
pad=hold(P); inv=pad.matrix_world.inverted(); dg=bpy.context.evaluated_depsgraph_get(); keep=[]
def solid(o,name):
    me=bpy.data.meshes.new_from_object(o.evaluated_get(dg),preserve_all_data_layers=True,depsgraph=dg); me.transform(inv@o.matrix_world); q=bpy.data.objects.new(name,me); C.objects.link(q); keep.append(q); return q
bpy.context.view_layer.update(); dg=bpy.context.evaluated_depsgraph_get()
for o in list(pad.children): 
    q=solid(o,'pad_'+o.data.materials[0].name); me=q.data
    uv=me.uv_layers.active or me.uv_layers.new(name='UVMap')
    for p in me.polygons:
        n=p.normal; k=max(range(3),key=lambda i:abs(n[i]))
        for li in p.loop_indices: c=me.vertices[me.loops[li].vertex_index].co; uv.data[li].uv=(c.y,c.z) if k==0 else ((c.x,c.z) if k==1 else (c.x,c.y))
h=solid(P['me'],'hand'); me=h.data; me.materials.clear(); me.materials.append(mat('hand',(1,1,1),.6))
for n in [a.name for a in me.color_attributes if a.name!='fade']: me.color_attributes.remove(me.color_attributes[n])
me.color_attributes.active_color=me.color_attributes['fade']; me.color_attributes.render_color_index=0
us=[d.uv[:] for d in me.uv_layers[0].data]; u0,u1=min(u[0] for u in us),max(u[0] for u in us); v0,v1=min(u[1] for u in us),max(u[1] for u in us); print('hand',len(me.vertices),'uv',u0,u1,v0,v1)
import json
for i in bpy.data.images:
    if i.size[0]>1 and i.name.startswith('milo'): i.filepath_raw=f'{OUT}/{i.name}.png'; i.file_format='PNG'; i.save()
for o in list(bpy.data.objects):
    if o not in keep: bpy.data.objects.remove(o)
export(keep,'paddle'); json.dump([u0,u1,v0,v1],open(f'{OUT}/hand-uv.json','w')); print('done',flush=True)
