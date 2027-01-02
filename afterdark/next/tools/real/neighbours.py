"""Recover clipped neighbours after surroundings.py, before rebuilding access and elevations."""
import json, math, pickle, sys
from pathlib import Path
import shapely as s
from shapely.geometry.polygon import orient
root=Path(sys.argv[1])
core,ways=json.loads((root/'core.json').read_text())
a=math.radians(21.35)
u,v=math.sin(a),math.cos(a)
def loc(lon,lat,*extra):
    e=(lon-58.0934382)*111320*math.cos(math.radians(23.649679))
    n=(lat-23.649679)*110900
    return (round(e*u+n*v,1),round(e*v-n*u,1))
def read(kind):
    for r in pickle.loads((root/(kind+'.pkl')).read_bytes()):
        yield r,s.from_wkb(r['geometry'])
existing=[s.Polygon(p).buffer(0) for _,p,_ in core]
plots=s.STRtree(existing)
d=json.load(open('assets/mabela-5km.json'))
occupied=existing+[s.Polygon(p).buffer(0) for h,p,*_ in d['buildings']]
tree=s.STRtree(occupied)
paved=[s.LineString(p).buffer(w+.65) for w,p,*_ in ways+d['roads']]
street=s.STRtree(paved)
extra=[]
for r,g in read('building'):
 for piece in s.get_parts(g):
  if piece.geom_type!='Polygon':continue
  p=s.Polygon([loc(*c) for c in piece.exterior.coords]).buffer(0)
  if p.area<100 or p.centroid.distance(s.Point(0,0))>5000 or not plots.query(p,predicate='dwithin',distance=.31).size:continue
  q=p
  for t,items in [(tree,occupied),(street,paved)]:
   for j in t.query(p,predicate='dwithin',distance=.22):q=q.difference(items[j].buffer(.2))
  if q.area<p.area*.72:continue
  q=max(s.get_parts(q),key=lambda a:a.area)
  if q.area<p.area*.72:continue

  q=s.set_precision(q,.1)
  if q.geom_type!='Polygon' or q.interiors or q.area<100:continue
  if any(q.intersects(other) for other in extra):continue
  extra.append(q)
  pts=list(orient(q).exterior.coords)[:-1]
  d['buildings'].append([r.get('height') or (r.get('num_floors') or 0)*3.5,pts,r.get('class')])
print('Recovered adjacent footprints',len(extra))
Path('assets/mabela-5km.json').write_text(json.dumps(d,separators=(',',':'),ensure_ascii=False))
