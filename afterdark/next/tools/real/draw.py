# Draws docs/mabela-day-one.svg from the fetched place.pkl, segment.pkl and building.pkl. Run from afterdark/next: python tools/real/draw.py <folder>
import pickle,math,html,collections,shapely,json
import sys
S=sys.argv[1].rstrip('/')+'/'
P,R,B=[pickle.load(open(S+n+'.pkl','rb')) for n in('place','segment','building')]
la0,lo0=23.649679,58.0934382;kx=111320*math.cos(math.radians(la0));ky=110900
H=300;K=3
def xy(c):return((c[0]-lo0)*kx,-(c[1]-la0)*ky)
def g(d):return shapely.from_wkb(d['geometry'])
def nm(d):return((d.get('names') or {}).get('primary') or '')
box=shapely.box(-H,-H,H,H);tr=lambda q:shapely.transform(q,lambda a:__import__('numpy').array([xy(p) for p in a]))
o=[];st=collections.Counter();pt=lambda c:' '.join(f'{(x+H)*K:.1f},{(y+H)*K:.1f}' for x,y in c)
W=dict(motorway=22,trunk=20,primary=16,secondary=13,tertiary=10,residential=7,unclassified=7,service=4.5)
rd=[]
for d in R:
    q=tr(g(d))
    if d.get('subtype')=='road' and q.intersects(box):
        st['roads']+=1;st['road m']+=q.intersection(box).length;w=W.get(d['class'],2.2);rd.append((w,q,nm(d)))
for d in B:
    q=tr(g(d))
    if q.intersects(box):
        st['buildings']+=1;st['with height']+=d.get('height') is not None;st['with floors']+=d.get('num_floors') is not None;st['src '+str((d['sources'] or [{}])[0].get('dataset'))]+=1
        for r in (q.geoms if q.geom_type=='MultiPolygon' else[q]):o.append(f'<polygon points="{pt(r.exterior.coords)}" fill="#cbbfa8" stroke="#8f8267" stroke-width="1"/>')
rs=[f'<polyline points="{pt(l.coords)}" fill="none" stroke="#6b7076" stroke-width="{w*K}" stroke-linecap="round" stroke-linejoin="round"/>' for w,q,n in sorted(rd,key=lambda a:a[0]) for l in [q]]
near=[]
for d in P:
    x,y=xy(g(d).coords[0])
    if abs(x)<H and abs(y)<H:near.append((round(math.hypot(x,y)),nm(d),(d.get('categories') or {}).get('primary'),round(d['confidence'],2),x,y,(d['sources'] or [{}])[0].get('dataset')))
near.sort();lab=[];used=[]
def L(x,y,t,c,z=19):
    X,Y=(x+H)*K,(y+H)*K;w=len(t)*z*.56
    X0=min(max(X+12,4),H*2*K-w-4);
    while any(abs(Y-b)<z+3 and X0<a+aw and a<X0+w for a,b,aw in used):Y+=z+3
    used.append((X0,Y,w));lab.append(f'<circle cx="{(x+H)*K}" cy="{(y+H)*K}" r="7" fill="{c}" stroke="#fff" stroke-width="2"/><text x="{X0}" y="{Y+6}" font-size="{z}" font-weight="600" fill="{c}" stroke="#fff" stroke-width="5" paint-order="stroke">{html.escape(t)}</text>')
L(0,0,'Bella Bathwares','#c2410c',26)
for n in near:
    if n[3]>=.6 and 'bella' not in n[1].lower():L(n[4],n[5],n[1],'#0f4c5c')
s=H*2*K
open('docs/mabela-day-one.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {s} {s+150}" width="{s}" height="{s+150}" font-family="Arial, Noto Sans Arabic, sans-serif"><rect width="{s}" height="{s+150}" fill="#fff"/><text x="24" y="44" font-size="32" font-weight="700" fill="#222">Real Ma&#8217;bela, 600 m around Bella Bathwares</text><text x="24" y="76" font-size="18" fill="#222">True roads and building outlines. Not built in the game yet. North is up.</text><svg y="96" width="{s}" height="{s}" viewBox="0 0 {s} {s}"><rect width="{s}" height="{s}" fill="#efe6d3"/>{"".join(rs)}{"".join(o)}{"".join(lab)}<path d="M{s-340} {s-30}h300m-300 -8v16m300 -16v16" stroke="#222" stroke-width="4"/><text x="{s-190}" y="{s-42}" font-size="20" text-anchor="middle">100 m</text></svg><text x="24" y="{s+130}" font-size="17" fill="#444">Map data © OpenStreetMap contributors, Overture Maps Foundation.</text></svg>')
print(dict(st));print('all places by source',collections.Counter((d['sources'] or [{}])[0].get('dataset') for d in P));print('conf>=.6 total',sum(d['confidence']>=.6 for d in P))
for n in near:print(n[:4],n[6])
print('road names',sorted({n for _,_,n in rd if n}));print([ (nm(d),(d.get('categories')or{}).get('primary')) for d in P if 'bella' in nm(d).lower()])
