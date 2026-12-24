import json,struct,io,numpy as np,sys
from PIL import Image
from scipy import ndimage as N
G='../../football/training/assets/player.glb'
im=np.asarray(Image.open('hairtex.png')).astype(float).copy();a=im[...,3]/255;H,W=a.shape
cap=np.zeros_like(a,bool);cap[int(H*.062):int(H*.985),:int(W*.703)]=1
lab,n=N.label((a>.42)&cap);sz=N.sum(np.ones_like(a),lab,range(1,n+1));big=np.isin(lab,[i+1 for i in range(n) if sz[i]>40000])
d,(iy,ix)=N.distance_transform_edt(N.binary_fill_holes(big),return_indices=True)
yy,xx=np.mgrid[:H,:W];down=(iy-yy)/np.maximum(d,1)
w=float(sys.argv[1]);r=np.random.default_rng(3);nz=N.gaussian_filter(r.random(a.shape),.7);ds=N.gaussian_filter(d,4);gy,gx=np.gradient(ds);l=np.hypot(gx,gy)+1e-6;gx/=l;gy/=l
acc=np.zeros_like(a);
for s in(-1,1):
    px,py=xx.astype(float),yy.astype(float)
    for _ in range(14):
        acc+=N.map_coordinates(nz,[py,px],order=1,mode='nearest');u=N.map_coordinates(gx,[py,px],order=1,mode='nearest');v=N.map_coordinates(gy,[py,px],order=1,mode='nearest');px+=s*u;py+=s*v
acc-=acc.mean();acc/=acc.std()
top=np.zeros_like(big);
for q in np.unique(lab[big]):
    L=N.binary_fill_holes(lab==q);above=np.maximum.accumulate(L,axis=0);top|=L&~above[iy,ix]
hl=~top;edge=big&hl&(d<4);near=N.distance_transform_edt(~edge);arc=N.distance_transform_edt(~(big&~hl&(d<4)));m=((near<w*1.3)&cap&((near<arc)|(near<w*.9))).astype(float);m=np.maximum(N.gaussian_filter(m,2)*(d>0),m*(d<=0))
e=np.clip(np.where(d>0,near,0)/w,0,1);t=np.clip(e**.8*.62+.4*e**3+acc*.16*np.sqrt(e*(1-e))*2,0,1)
a2=a*(1-m+m*t);im[...,3]=a2*255
buf=io.BytesIO();Image.fromarray(im.astype(np.uint8)).save(buf,'PNG',optimize=True);new=buf.getvalue()
Image.fromarray((a2*255).astype(np.uint8)).resize((700,700)).save('ha2.png')
b=open(G,'rb').read();n=struct.unpack('<I',b[12:16])[0];j=json.loads(b[20:20+n]);bd=b[28+n:]
k=j['images'][12]['bufferView'];out=b''
for i,v in enumerate(j['bufferViews']):
    c=new if i==k else bd[v.get('byteOffset',0):][:v['byteLength']];out+=b'\0'*(-len(out)%4);v['byteOffset']=len(out);v['byteLength']=len(c);out+=c
out+=b'\0'*(-len(out)%4);j['buffers'][0]['byteLength']=len(out);js=json.dumps(j,separators=(',',':')).encode();js+=b' '*(-len(js)%4)
open(G,'wb').write(struct.pack('<III',0x46546C67,2,28+len(js)+len(out))+struct.pack('<II',len(js),0x4E4F534A)+js+struct.pack('<II',len(out),0x4E4942)+out);print(len(new),len(out))
