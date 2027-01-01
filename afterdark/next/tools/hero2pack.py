import numpy as np
def planar(a): a=a.astype(np.int64); return np.diff(a,axis=0,prepend=0).T.ravel()
def zz16(x): x=((x+32768)%65536-32768); z=((x<<1)^(x>>63))&0xffff; z=z.astype('<u2').tobytes(); b=np.frombuffer(z,np.uint8).reshape(-1,2); return b[:,0].tobytes()+b[:,1].tobytes()
