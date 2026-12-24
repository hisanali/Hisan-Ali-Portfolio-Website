import sys; from fbx import *
FACE_KEEP.clear(); FACE_KEEP.update({k:k for k in ['MJaw']})
for n in sys.argv[1:]:
    a,m,tex=load(n); names,par,W,mp=rig(a); d=mesh_arrays(m,mp,names); mats=[x.name for x in m.data.materials]
    np.savez_compressed(f'../don/{n}.npz',names=names,par=par,rest=np.array(W),mats=mats,**d); print(n,len(names),mats,len(d['tri']),[int((d['mat']==i).sum()) for i in range(len(mats))],d['P'].max(0),list(tex))
