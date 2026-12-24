import bvh,body,numpy as np,sys
from scipy.spatial.transform import Rotation as R
from scipy.ndimage import gaussian_filter1d as gf
SC=.1035
b=body.make();N=b['names'];PA=b['parent'];HD=b['head']*SC;TL=b['tail']*SC
M=dict(pelvis='Hips',spine_01='LowerBack',spine_02='Spine',spine_03='Spine1',neck_01='Neck1',head='Head')
for s,S in(('l','Left'),('r','Right')):
    M.update({f'thigh_{s}':S+'UpLeg',f'calf_{s}':S+'Leg',f'foot_{s}':S+'Foot',f'ball_{s}':S+'ToeBase',f'clavicle_{s}':S+'Shoulder',f'upperarm_{s}':S+'Arm',f'lowerarm_{s}':S+'ForeArm',f'hand_{s}':S+'Hand'})
BN=[n for n in N if n in M]
def arc(a,c):
    a=a/np.linalg.norm(a);c=c/np.linalg.norm(c);v=np.cross(a,c);k=1/(1+a@c);K=np.array([[0,-v[2],v[1]],[v[2],0,-v[0]],[-v[1],v[0],0]]);return np.eye(3)+K+K@K*k
LEG=np.linalg.norm(HD[N.index('thigh_l')]-HD[N.index('calf_l')])+np.linalg.norm(HD[N.index('calf_l')]-HD[N.index('foot_l')])
ANK=HD[N.index('foot_l')][1]-(-.8184*1.035-.0)  # refined below
def retarget(f):
    m=bvh.read(f);n=m['names'];ix=n.index;rs=m['rest'];kid={'UpLeg':'Leg','Leg':'Foot','Arm':'ForeArm','ForeArm':'Hand'}
    G={}
    for t in BN:
        s=M[t];A=np.eye(3)
        if t[:-2] in('thigh','calf','upperarm','lowerarm'):
            for k,v in kid.items():
                if s.replace('Left','').replace('Right','')==k:c=s.replace(k,v) if k!='Leg' else s.replace('Leg','Foot')
            A=arc(TL[N.index(t)]-HD[N.index(t)],rs[ix(c)]-rs[ix(s)])
        elif t.startswith('hand'): A=arc(TL[N.index('lowerarm_'+t[-1])]-HD[N.index('lowerarm_'+t[-1])],rs[ix(s)]-rs[ix(s.replace('Hand','ForeArm'))])
        G[t]=m['R'][ix(s)]@A
    sl=np.linalg.norm(rs[ix('LeftLeg')]-rs[ix('LeftUpLeg')])+np.linalg.norm(rs[ix('LeftFoot')]-rs[ix('LeftLeg')])
    k=LEG/sl;root=m['P'][0]*k
    # hips to mean hip-joint offset: keep hip-joint mid on the source path
    src=(m['P'][ix('LeftUpLeg')]+m['P'][ix('RightUpLeg')])/2*k;off=(HD[N.index('thigh_l')]+HD[N.index('thigh_r')])/2-HD[N.index('pelvis')]
    root=src-np.einsum('nij,j->ni',G['pelvis'],off)
    return dict(G=G,root=root,n=m['n'],dt=m['dt'])
def fk(G,root):
    P={'pelvis':root}
    for t in BN[1:]:
        p=N[PA[N.index(t)]];P[t]=P[p]+np.einsum('nij,j->ni',G[p],HD[N.index(t)]-HD[N.index(p)])
    for s in 'lr':P['toe_'+s]=P['ball_'+s]+np.einsum('nij,j->ni',G['ball_'+s],TL[N.index('ball_'+s)]-HD[N.index('ball_'+s)]);P['heel_'+s]=P['foot_'+s]+np.einsum('nij,j->ni',G['foot_'+s],np.array([0,-.075,-.045]))
    return P
def heading(G):
    f=G['pelvis'][:,:,2];return np.arctan2(f[:,0],f[:,2])
if __name__=='__main__':
    import matplotlib
