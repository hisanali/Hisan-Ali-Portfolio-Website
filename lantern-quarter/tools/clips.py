import sys; sys.path.insert(0,'.'); from lq import *
OUT=sys.argv[1]
CL={ # out: (file, fps, loop, (start,end) frames or None)
 'walk':('walk_neutral',30,1),'stroll':('walk_stroll_01',30,1),'run':('run_neutral',30,1),
 'idle':('idle_neutral_01',10,1),'idle2':('idle_breathe_01',10,1),'lookabout':('idle_look_around_01',10,1),
 'talk':('gestic_talk_neutral_01',12,1),'talk2':('gestic_talk_relaxed_01',12,1),'listen':('gestic_listen_accept_01',12,1),
 'table':('work_table',12,1),'sit':('sit_chair_idle_neutral_01',10,1),'take':('documents_take',15,0),'think':('gestic_thoughtful_01',12,1)}
for sx in 'mf':
    g=GLB(); first=True; info={}
    for k,(f,fps,loop) in CL.items():
        fs=glob.glob(R+'Animations/*/'+sx+'_'+f+'.max.fbx')
        if not fs: print('no',sx,f); continue
        bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.import_scene.fbx(filepath=fs[0])
        a=[o for o in bpy.data.objects if o.type=='ARMATURE'][0]; ac=[x for x in bpy.data.actions]; f0,f1=ac[0].frame_range
        names,par,W,mp=rig(a); keep=[i for i,n in enumerate(names) if (n not in FACE_KEEP or n=='MJaw') and 'Nub' not in n and n!='BipFootsteps']
        if f=='zz': pass
        n=max(2,int(round((f1-f0)/30*fps))+1); n=min(n,int(11*fps)+1) if not f.startswith(('walk','run')) else n
        ts=np.linspace(0,(n-1)/fps,n); Q=[];P=[]; s=bpy.context.scene; pb=[None]*len(names)
        for b in a.pose.bones:
            if short(b.name) in names and mp[b.name]==short(b.name): pb[names.index(short(b.name))]=b
        dur=(f1-f0)/30
        if f.startswith(('walk','run')): ts=np.linspace(0,dur,n)
        for t in ts:
            fr=f0+t*30; s.frame_set(int(fr),subframe=float(fr-int(fr))); mw=np.array(a.matrix_world); WW=[C@rigid(mw@np.array(b.matrix)) for b in pb]
            Q.append([quat(m[:3,:3]) for m in local(WW,par)]); P.append(WW[0][:3,3])
        Q=np.array(Q);P=np.array(P)
        for i in range(1,n): sg=np.sign((Q[i]*Q[i-1]).sum(-1,keepdims=True)); Q[i]*=np.where(sg==0,1,sg)
        d=P[-1]-P[0]; err=1-np.abs((Q[0]*Q[-1]).sum(-1)); sp=d[2]/ts[-1] if f.startswith(('walk','run')) else 0
        if sp: P=P-np.outer(ts/ts[-1],np.array([d[0],0,d[2]]))
        P[:,[0,2]]-=P[:,[0,2]].mean(0) if sp else P[0,[0,2]]
        if loop and not sp and 1-np.abs((Q[0]*Q[-1]).sum(-1)).min()>1e-4: # ease a cut take back into its first frame
            m=int(1.1*fps)
            for i in range(m):
                w=(i+1)/m; w=w*w*(3-2*w); q0=Q[0]*np.sign((Q[n-m+i]*Q[0]).sum(-1,keepdims=True)); x=Q[n-m+i]*(1-w)+q0*w; Q[n-m+i]=x/np.linalg.norm(x,axis=-1,keepdims=True); P[n-m+i]=P[n-m+i]*(1-w)+P[0]*w
        if first: g.skeleton(names,par,W); first=False; base=names; hip=W[0][1,3]
        assert names==base
        info[k]=[round(float(sp),3),round(float(ts[-1]),3)]; print(sx,k,n,'speed',round(sp,2),'dur',round(ts[-1],2),'side',d.round(2),'loop err',err.max().round(4),names[err.argmax()])
        T=g.acc(ts.astype(np.float32),5126,'SCALAR',mm=True); an=dict(name=k,channels=[],samplers=[],extras=dict(speed=round(float(sp),3),loop=loop))
        for i in keep:
            an['samplers'].append(dict(input=T,output=g.acc(np.round(Q[:,i]*32767).astype(np.int16),5122,'VEC4',True))); an['channels'].append(dict(sampler=len(an['samplers'])-1,target=dict(node=i,path='rotation')))
        an['samplers'].append(dict(input=T,output=g.acc(P.astype(np.float32),5126,'VEC3'))); an['channels'].append(dict(sampler=len(an['samplers'])-1,target=dict(node=0,path='translation')))
        g.j.setdefault('animations',[]).append(an)
    print(sx,'hip',hip,g.save(f'{OUT}/clips-{sx}.glb'))
