# sample one Rocketbox clip to npz: per frame world matrices in glTF space for all bones
import sys,glob,os,bpy,numpy as np
from fbx import rig,rigid,C,short,local,quat
f=sys.argv[1]; k=os.path.basename(f).replace('.max.fbx','')
bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.import_scene.fbx(filepath=f)
a=[o for o in bpy.data.objects if o.type=='ARMATURE'][0]; ac=bpy.data.actions[0]; f0,f1=ac.frame_range
names,par,W,mp=rig(a); s=bpy.context.scene; fps=s.render.fps
pb={short(b.name):b for b in a.pose.bones}; pb=[pb[n] for n in names]
fr=np.arange(round(f0),round(f1)+1); O=np.zeros((len(fr),len(names),4,4))
for i,t in enumerate(fr):
    s.frame_set(int(t)); mw=np.array(a.matrix_world)
    for j,b in enumerate(pb): O[i,j]=C@rigid(mw@np.array(b.matrix))
np.savez_compressed(f'../clips/{k}.npz',W=O.astype(np.float32),names=names,par=par,rest=np.array(W),fps=fps)
