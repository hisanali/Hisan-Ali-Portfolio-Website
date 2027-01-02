import sys; from fbx import *
FACE_KEEP.clear(); FACE_KEEP.update({k:k for k in ['MJaw','LEye','REye','LEyeBlinkTop','REyeBlinkTop','LEyeBlinkBottom','REyeBlinkBottom']}); FACE_KEEP.update({'MBottomLip':'MJaw','MTongue':'MJaw','LMouthBottom':'MJaw','RMouthBottom':'MJaw'})
for n in sys.argv[1:]:
    a,m,tex=load('Male_Adult_'+n)
    for b in list(a.data.bones): pass
    names,par,W,mp=rig(a); d=mesh_arrays(m,mp,names); mats=[x.name.split('_')[-1] for x in m.data.materials]
    np.savez_compressed(f'../don/{n}.npz',names=names,par=par,rest=np.array(W),mats=mats,**d); print(n,names.__len__(),mats,len(d['P']),len(d['tri']))
