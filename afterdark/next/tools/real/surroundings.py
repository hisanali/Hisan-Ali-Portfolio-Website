"""Add mapped outdoor features to the survey extract, avoiding the original lots."""
import json,math,sys,urllib.parse,urllib.request
from pathlib import Path
from collections import Counter
import shapely as s
import numpy as np, mapbox_earcut
source=Path(sys.argv[1])/'walls.json'
if not source.exists():
    around='(around:5000,23.649679,58.0934382);'
    query='[out:json][timeout:60];('+''.join(q+around for q in [
        'way[barrier~"^(wall|fence|city_wall|hedge|guard_rail)$"]','way[amenity=parking]',
        'way[landuse~"^(grass|recreation_ground)$"]','way[leisure~"^(pitch|park)$"]',
        'way[highway~"^(footway|pedestrian|path)$"]','node[barrier=gate]'])+');out geom;'
    url='https://overpass-api.de/api/interpreter?'+urllib.parse.urlencode({'data':query})
    source.write_bytes(urllib.request.urlopen(urllib.request.Request(url,headers={'User-Agent':'DarbOmanMapReview/1.0 (https://hisanali.com)'}),timeout=90).read())
doc=json.loads(source.read_text())
if doc.get('remark'):raise ValueError(doc['remark'])
rows=doc['elements']
a=math.radians(21.35)
def loc(p):
    e=(p['lon']-58.0934382)*111320*math.cos(math.radians(23.649679))
    n=(p['lat']-23.649679)*110900
    return [e*math.sin(a)+n*math.cos(a),e*math.cos(a)-n*math.sin(a)]
file=Path('assets/mabela-5km.json')
d=json.loads(file.read_text())
mask=[s.LineString(p).buffer(w+.32) for w,p,*_ in d['roads']+d['ways']]
mask.extend(s.Polygon(p).buffer(.24) for _,p,*_ in d['buildings']+d['core'])
tree=s.STRtree(mask)
disk=s.Point(0,0).buffer(5000,quad_segs=128)
def clip(line):
    return line.intersection(disk).difference(s.union_all([mask[i] for i in tree.query(line)]))
def coords(p):return [[round(x,2),round(z,2)] for x,z in p]
gates={r['id']:s.Point(loc(r)) for r in rows if r['type']=='node'}
out=[]
seen=set()
for r in rows:
    if r['type']!='way':continue
    t=r['tags']
    k=next(t[key] for key in ('barrier','highway','amenity','landuse','leisure') if key in t)
    pts=[loc(q) for q in r['geometry']]
    if k in ('wall','fence','footway'):
        line=s.LineString(pts)
        trimmed=clip(line)
        for n in r['nodes']:
            if n not in gates or k=='footway':continue
            p=gates[n]
            trimmed=trimmed.difference(p.buffer(1.95))
            if n in seen or not disk.contains(p):continue
            seen.add(n)
            u=line.project(p)
            l=line.interpolate(max(0,u-1.86));e=line.interpolate(u+1.86)
            if l.distance(e)<2.6 or tree.query(s.LineString([l,e]),predicate='intersects').size:continue
            out.append(['gate',coords([l.coords[0],e.coords[0]])])
        for part in s.get_parts(trimmed):
            if part.geom_type=='LineString' and part.length>.6:
                out.append([k,coords(s.segmentize(part,42).coords)])
    elif k in ('parking','grass','park','pitch') and pts[0]==pts[-1]:
        for part in s.get_parts(clip(s.Polygon(pts).buffer(0))):
            if part.geom_type!='Polygon' or part.area<8:continue
            # Constrained triangulation keeps concave kerbs and interior islands.
            part=part.simplify(.045)
            rings=[list(q.coords)[:-1] for q in [part.exterior,*part.interiors]]
            xy=np.array([point for ring in rings for point in ring],dtype=np.float64)
            ends=np.cumsum([len(ring) for ring in rings],dtype=np.uint32)
            tris=mapbox_earcut.triangulate_float64(xy,ends).reshape((-1,3))
            for indices in tris:
                out.append([k,coords(xy[indices])])
d['outdoors']=out
print(Counter(k for k,p in out))
file.write_text(json.dumps(d,ensure_ascii=False,separators=(',',':')))
