import sys; sys.path.insert(0,'tools')
from hero1 import *
from scipy.sparse import coo_matrix; from scipy.sparse.csgraph import connected_components as cc
d=D['08']; key=np.round(d['P']*1e5).astype(int); _,v=np.unique(key,axis=0,return_inverse=True); v=v.ravel()
def comps(k):
    T=k[d['tri']]; n=k.max()+1; g=coo_matrix((np.ones(len(T)*2),(np.r_[T[:,0],T[:,0]],np.r_[T[:,1],T[:,2]])),(n,n)); return cc(g,False)[1][T[:,0]]
ge=comps(v); uvk=np.unique(np.c_[v,np.round(d['uv']*4096).astype(int)],axis=0,return_inverse=True)[1].ravel(); uvc=comps(uvk)
C={m:tex('08',t) for m,t in zip(range(3),['body_color','head_color','opacity_color'])}
print('verts',v.max()+1,'comps',ge.max()+1,'uv islands',uvc.max()+1)
for c in range(uvc.max()+1):
    t=uvc==c; q=d['tri'][t]; P=d['P'][q].reshape(-1,3); u=d['uv'][q].reshape(-1,2); m=d['mat'][t][0]; im=C[m]; uc=d['uv'][q].mean(1)%1; px=im[np.minimum((1-uc[:,1])*2048,2047).astype(int),np.minimum(uc[:,0]*2048,2047).astype(int)]
    print(c,'mat',d['mats'][m],'geo',ge[t][0],'tris',t.sum(),'y %.2f-%.2f x %.2f..%.2f'%(P[:,1].min(),P[:,1].max(),P[:,0].min(),P[:,0].max()),'uv',u.min(0).round(2),u.max(0).round(2),'col',(px.mean(0)*255).astype(int))
