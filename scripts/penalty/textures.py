# Penalty's textures, resized from Football's CC0 squad sheets (read only). Usage: python3 scripts/penalty/textures.py
from PIL import Image
from pathlib import Path
R=Path(__file__).resolve().parents[2]; S=R/'football/match/assets'; O=R/'penalty/assets'; O.mkdir(exist_ok=True)
Image.open(S/'squad_c4096.jpg').convert('RGB').resize((2048,2048),Image.LANCZOS).save(O/'skin.webp',quality=80,method=6)
Image.open(S/'squad_x4096.jpg').convert('RGB').resize((1024,1024),Image.LANCZOS).save(O/'cloth.webp',quality=62,method=6)
h=Image.open(S/'squad_hair.webp').convert('RGBA'); W,Hh=h.size; N=1024; a=Image.new('RGBA',(N,N),(110,110,110,0))
for (x,y,w,t,X,Y,P,Q) in [(0,0,.5,1/3,0,0,.5,.5),(0,1/3,.5,1/3,.5,0,.5,.5),(.5,1/3,.5,1/3,0,.5,.5,.5),(.5,2/3,.5,1/6,.5,.5,.5,.25)]:
    c=h.crop((round(x*W),round(y*Hh),round((x+w)*W),round((y+t)*Hh))).resize((round(P*N),round(Q*N)),Image.LANCZOS); a.paste(c,(round(X*N),round(Y*N)))
r,_,_,al=a.split(); w=Image.new('L',(N,N*2)); w.paste(r,(0,0)); w.paste(al,(0,N)); w.convert('RGB').save(O/'hair.webp',quality=45,method=6) # strands above, coverage below
for f in ['skin','cloth','hair']: print(f,(O/f'{f}.webp').stat().st_size)
