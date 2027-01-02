"""Turns the output of build-hall.py into small web files.  python3 tools/pack-assets.py <bake dir> <geometry dir>"""
import sys,os,json,base64,subprocess,numpy as np
from PIL import Image
B,G=sys.argv[1:3]; A=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../assets'); os.makedirs(A,exist_ok=True); rng=np.random.default_rng(5); meta={}
enc=lambda v:np.where(v<=.0031308,v*12.92,1.055*np.maximum(v,1e-9)**(1/2.4)-.055)
def clean(a): # single bright specks left by the light calculation
    p=np.pad(a,((1,1),(1,1),(0,0)),'edge'); n=np.stack([p[i:i+a.shape[0],j:j+a.shape[1]] for i in range(3) for j in range(3) if (i,j)!=(1,1)]); s=np.sort(n,0); return np.where(a>s[6]*1.25+.01,s[5],a)
for n,q in(('lm_hall',96),('lm_table',95),('env',92)):
    a=np.load(f'{B}/{n}.npy').astype(np.float32); a=clean(a) if n!='env' else a; m=float(np.percentile(a.max(2),99.9)); m=min(m,9); meta[n]=round(m,4)
    Image.fromarray((enc(np.clip(a/m,0,1))*255+.5).astype(np.uint8)).save(f'{A}/{n.replace("_","-")}.webp',quality=q,method=6)
# ---- tiling surfaces, made from noise
def noise(h,w,lo,hi,sy=1,sx=1):
    f=np.fft.fft2(rng.standard_normal((h,w))); y=np.fft.fftfreq(h)[:,None]*h*sy; x=np.fft.fftfreq(w)[None]*w*sx; r=np.hypot(x,y); f*=(r>=lo)&(r<=hi); f/=np.maximum(r,1)**.5; v=np.fft.ifft2(f).real; return v/v.std()
h=noise(512,512,40,200)*.8+noise(512,512,10,60)*.35; gx=(np.roll(h,-1,1)-np.roll(h,1,1))*.22; gy=(np.roll(h,-1,0)-np.roll(h,1,0))*.22; n=np.dstack([-gx,gy,np.ones_like(h)]); n/=np.linalg.norm(n,axis=2,keepdims=True)
Image.fromarray(((n*.5+.5)*255).astype(np.uint8)).save(f'{A}/grain-n.webp',quality=72,method=6)
def wood(h,w,boards):
    out=np.zeros((h,w)); bw=w//boards
    for b in range(boards):
        warp=noise(h,w,1,5)[:, :1]*0; ring=noise(h,bw,1,14,sy=5)*.55+noise(h,bw,6,60,sy=14)*.5+noise(h,bw,30,200,sy=30)*.35; out[:,b*bw:(b+1)*bw]=ring*.5+(rng.standard_normal()*.9 if boards>1 else 0)
        if boards>1:
            j=rng.integers(0,h); out[(np.arange(3)+j)%h,b*bw:(b+1)*bw]-=5; out[:,b*bw]-=5; out[:,b*bw+1]-=2.5
    return out
def tint(v,c0,c1): t=np.clip(v*.16+.5,0,1)[...,None]; return (np.array(c0)*(1-t)+np.array(c1)*t)
for name,b in(('wood',1),('boards',8)):
    v=wood(1024,512 if b==1 else 1024,b); Image.fromarray((np.clip(tint(v,(118,112,104),(250,250,250)),0,255)).astype(np.uint8)).save(f'{A}/{name}.webp',quality=74,method=6)
# ---- hand skin: only the corner of the picture the hand uses
u0,u1,v0,v1=json.load(open(f'{G}/hand-uv.json')); 
for src,dst in(('milo','hand'),('milo-n','hand-n')):
    im=Image.open(f'{G}/{src}.png').convert('RGB'); W,H=im.size; c=(int(u0*W)-4,int((1-v1)*H)-4,int(u1*W)+4,int((1-v0)*H)+4); print(src,W,H,c)
    if src=='milo': im.save('/tmp/v_milo.png')
    c=(max(0,c[0]),max(0,c[1]),c[2],c[3]); im=im.crop(c); meta['hand']=[c[0]/W,c[1]/H,(c[2]-c[0])/W,(c[3]-c[1])/H] if src=='milo' else meta['hand']; im=im.resize((im.width*2,im.height*2),Image.LANCZOS); im.save(f'{A}/{dst}.webp',quality=86,method=6)
    if src=='milo': im.save('/tmp/v_hand.png')
json.dump(meta,open(f'{A}/meta.json','w')); print(meta)
for g in('hall','paddle'):
    subprocess.run(['npx','-y','@gltf-transform/cli@4.5.1','meshopt',f'{G}/{g}.glb',f'/tmp/{g}.glb','--level','high'],check=True,stdout=subprocess.DEVNULL)
    json.dump({'glb':base64.b64encode(open(f'/tmp/{g}.glb','rb').read()).decode()},open(f'{A}/{g}.json','w')) # some hosts refuse .glb files
