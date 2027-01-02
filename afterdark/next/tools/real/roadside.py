"""Match OSM surface tags to the radius extract and retain mapped infrastructure."""
import urllib.parse, urllib.request, json, sys, math
from pathlib import Path
from collections import Counter
import shapely as s
q='[out:json][timeout:80];('+''.join(x+'(around:5050,23.649679,58.0934382);' for x in ['node[power~"^(pole|tower|transformer)$"]','way[power~"^(line|minor_line)$"]','way[highway][surface]','node[barrier~"^(bollard|block)$"]','node[man_made=street_cabinet]','node[traffic_sign]','node[natural=rock]','node[man_made=utility_pole]'])+');out geom;'
url='https://overpass-api.de/api/interpreter?'+urllib.parse.urlencode({'data':q})
cache=Path(sys.argv[1])/'util.json'
if not cache.exists():
    request=urllib.request.Request(url,headers={'User-Agent':'DarbOmanMapReview/1.0 (https://hisanali.com)'})
    cache.write_bytes(urllib.request.urlopen(request,timeout=95).read())
doc=json.loads(cache.read_text())
if doc.get('remark'): raise ValueError(doc['remark'])
file=Path('assets/mabela-5km.json')
data=json.loads(file.read_text())
angle=math.radians(21.35)
u,v=math.sin(angle),math.cos(angle)
def loc(p):
    e=(p['lon']-58.0934382)*111320*math.cos(math.radians(23.649679))
    n=(p['lat']-23.649679)*110900
    return [round(e*u+n*v,2),round(e*v-n*u,2)]
roads=[]
surfaces=[]
towers={}
lines=[]
items=[]
for r in doc['elements']:
    tags=r['tags']
    if r['type']=='node':
        p=loc(r)
        if math.hypot(*p)>5000: continue
        if tags.get('power')=='tower': towers[r['id']]=p
        elif tags.get('barrier')=='block':items.append(['block',*p])
        elif tags.get('maxspeed')=='20':items.append(['limit20',*p])
    elif tags.get('power')=='line':
        lines.append(r['nodes'])
    elif tags.get('highway') not in ('construction','cycleway','footway'):
        roads.append(s.LineString(list(map(loc,r['geometry']))))
        surfaces.append(tags['surface'])
# Avoid assigning gravel to a nearby paved street or a crossing.
tree=s.STRtree(roads)
def match(path):
    line=s.LineString(path)
    if line.length<1:return None
    votes=[]
    count=max(3,math.ceil(line.length/6))
    for k in range(count):
        t=(k+.5)*line.length/count
        sample=line.interpolate(t)
        i=tree.nearest(sample)
        way=roads[i]
        if way.distance(sample)>2.25:continue
        h=way.project(sample)
        def direction(l,d):
            a,b=l.interpolate(max(0,d-1)),l.interpolate(d+1)
            return math.atan2(b.y-a.y,b.x-a.x)
        if abs(math.cos(direction(line,t)-direction(way,h)))>.94:
            votes.append(surfaces[i])
    if not votes:return None
    name,n=Counter(votes).most_common(1)[0]
    return name if n>=.8*count else None
for road in data['roads']:
    del road[3:]
    kind=match(road[1])
    if kind:road.append(kind)
segments=[]
for line in lines:
    for i,j in zip(line,line[1:]):
        if i in towers and j in towers:segments.append([towers[i],towers[j]])
# Street View facing Al Salama Polyclinic, June 2024.
items.append(['limit60',1363,2580])
data['utility']={'spans':segments,'towers':list(towers.values()),'items':items}
# Approximate runs from 7705 Way and the Brothers frontage.
data['utility']['localLines']=[[[1302, 935], [1301, 981], [1300, 1037]], [[1331, 972], [1330, 1025], [1329, 1066]], [[1547, 577], [1510, 579]]]
print(Counter(r[3] for r in data['roads'] if len(r)>3),len(towers),len(segments),items)
file.write_text(json.dumps(data,separators=(',',':'),ensure_ascii=False))
