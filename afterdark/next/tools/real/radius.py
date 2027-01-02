"""5 km Al Ma'bela extract from Overture Maps 2026-12-16.0.
Run from next with an input directory containing core.json and trusted pickles
from fetch.py (BB 58.043,23.604,58.144,23.696). ODbL, see CREDITS.txt.
"""
import json, math, pickle, sys
from pathlib import Path
import shapely as s
from shapely.geometry.polygon import orient
from collections import Counter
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
disk=s.Point(0,0).buffer(5000,quad_segs=256)
widths={'motorway':6.8,'trunk':5.5,'primary':5,'secondary':4.6,'tertiary':4,'residential':3.4,'service':2.6,'living_street':3,'unclassified':3.3,'track':2}
existing=[s.Polygon(p).buffer(0) for _,p,_ in core]
plots=s.STRtree(existing)
old=[s.LineString(p) for w,p in ways]
protected=s.union_all([l.buffer(w+.6) for l,(w,p) in zip(old,ways)])
s.prepare(protected)
roads=[]
def lines(g):
    if g.geom_type=='LineString' and g.length>1:
        yield g
    elif hasattr(g,'geoms'):
        for piece in g.geoms:yield from lines(piece)
for r,g in read('segment'):
    k=r.get('class')
    if k not in widths or g.geom_type!='LineString':continue
    w=widths[k]
    l=s.LineString([loc(*p) for p in g.coords]).intersection(disk)
    if l.is_empty:continue
    if protected.intersects(l):
        l=l.difference(protected)
    for j in plots.query(l.buffer(w)):
        if l.distance(existing[j])<w:l=l.difference(existing[j].buffer(w+.2))
    for q in lines(l):
        roads.append([w,[[round(x,1),round(z,1)] for x,z in q.simplify(.18).coords],k])
allways=[r for r in ways if s.LineString(r[1]).length>.01]+roads
center=[s.remove_repeated_points(s.LineString(p)) for w,p,*_ in allways]
paved=[l.buffer(row[0]+.15) for l,row in zip(center,allways)]
streets=s.STRtree(paved)
candidates=[]
counts=Counter()
for r,g in read('building'):
    for piece in s.get_parts(g):
        if piece.geom_type!='Polygon':continue
        p=s.Polygon([loc(*c) for c in piece.exterior.coords]).buffer(0)
        if p.is_empty or p.centroid.distance(s.Point(0,0))>5000:continue
        counts['source']+=1
        if plots.query(p.buffer(.3),predicate='intersects').size:
            counts['existing_or_conflicting']+=1
            continue
        for j in streets.query(p,predicate='intersects'):p=p.difference(paved[j])
        if p.is_empty or p.area<9:
            counts['road_or_small']+=1
            continue
        p=max(s.get_parts(p),key=lambda t:t.area)
        p=s.set_precision(p,.1)
        if p.geom_type!='Polygon' or p.area<9:continue
        candidates.append((orient(p),r))
ct=s.STRtree([p for p,r in candidates])
accepted=set()
buildings=[]
for i in sorted(range(len(candidates)),key=lambda i:-candidates[i][0].area):
    p,r=candidates[i]
    shared=[candidates[j][0] for j in ct.query(p) if j in accepted and p.intersection(candidates[j][0]).area>1e-7]
    if shared:
        remains=p.difference(s.union_all(shared).buffer(.12))
        part=max(s.get_parts(remains),key=lambda t:t.area,default=None)
        if not part or part.area<max(10,p.area*.68) or part.interiors:
            counts['overlap']+=1
            continue
        p=orient(part)
        candidates[i]=(p,r)
        counts['trimmed']+=1
    accepted.add(i)
    # Round once before choosing a wall. Discard slivers from coincident outlines.
    p=orient(max(s.get_parts(s.Polygon([(round(x,1),round(z,1)) for x,z in p.exterior.coords]).buffer(0)),key=lambda a:a.area))
    c=p.centroid
    close=streets.query(c.buffer(100))
    road=min(close,key=lambda j:center[j].distance(c),default=None)
    target=center[road].interpolate(center[road].project(c)) if road is not None else c
    pt=list(p.exterior.coords)[:-1]
    def score(k):
        x,z=pt[k];t,b=pt[(k+1)%len(pt)]
        length=math.hypot(t-x,b-z)
        return ((b-z)*(target.x-x)-(t-x)*(target.y-z))/length+min(length,18)*.55
    first=max(range(len(pt)),key=score)
    h=r.get('height') or (r.get('num_floors') or 0)*3.5
    buildings.append([round(h,1),[[round(x,1),round(z,1)] for x,z in pt[first:]+pt[:first]],r.get('class')])
places=[]
features=[]
centers=s.STRtree(center)
built=s.STRtree([s.Polygon(p) for h,p,k in buildings])
for lon,lat,kind,name,arabic in json.loads((root/'services.json').read_text()):
    x,z=loc(lon,lat)
    if math.hypot(x,z)>5000:continue
    if name:
        if name.casefold() not in ('home','house','my home','john uncle'):
            places.append([x,z,name,kind,1,arabic])
        continue
    pt=s.Point(x,z)
    j=centers.nearest(pt)
    l=center[j];w=allways[j][0]
    d=l.project(pt)
    c=l.interpolate(d)
    if kind=='hump':
        if pt.distance(c)>w+2:continue
        left=l.interpolate(max(0,d-2));right=l.interpolate(d+2)
        angle=math.atan2(right.y-left.y,right.x-left.x)
        features.append([kind,round(c.x,2),round(c.y,2),math.cos(angle),math.sin(angle),w])
    elif pt.distance(c)>w+.25 and not any(tree.query(pt.buffer(.4),predicate='intersects').size for tree in (plots,built)):
        angle=math.atan2(c.y-z,c.x-x)
        features.append([kind,x,z,math.cos(angle),math.sin(angle)])
print(Counter(t[0] for t in features))
for r,g in read('place'):
    name=(r.get('names') or {}).get('primary')
    if not name or g.geom_type!='Point' or r.get('operating_status') in ['closed','permanently_closed']:continue
    x,z=loc(g.x,g.y)
    if math.hypot(x,z)<=5000 and (r.get('confidence') or 0)>=.6 and not any(
        q[2].casefold()==name.casefold() and math.hypot(x-q[0],z-q[1])<65 for q in places):
        places.append([x,z,name,(r.get('categories') or {}).get('primary'),r.get('confidence')])
# Record labels separately from the survey geometry. Never attach a distant pin.
places=[r for r in places if not r[2].casefold().endswith((' house',' close',' parking')) and r[3] not in ('apartment','viewpoint')]
# June 2024 panoramas at 23.6535766,58.1221344 and 23.6379016,58.1133779.
for r in places:
    if r[:2]==[1464.8,2548.5]:r[2:]=['New World','restaurant',1,'العالم الجديد']
    if r[:2]==[-498.3,2391.6]:r[2:]=['Al Marwa Hypermarket','supermarket',1,'المروة هايبر ماركت']
    if r[:2]==[1449.5,2548.1]:r[5]='مطعم الصدف'
labels=[]
for i,(x,z,name,kind,confidence,*_) in enumerate(places):
    point=s.Point(x,z)
    hits=built.query(point,predicate='within')
    if len(hits)==1 and confidence>=.8 and kind not in ['park','pitch','playground','parking','garden','fuel','place_of_worship','university','school','college','library']:
        j=int(hits[0])
        p=buildings[j][1]
        edges=[s.LineString([a,b]) for a,b in zip(p,p[1:]+p[:1])]
        viable=[k for k,e in enumerate(edges) if e.length>=4.5]
        if not viable:continue
        face=min(viable,key=lambda k:edges[k].distance(point))
        if name=='Al Marwa Hypermarket':face=0
        if name in ('New World','Sadaf Iranian Restaurant'):face=1
        labels.append([i,j,face])

print('pins inside footprint',len(labels))
# Closest road positions for the local inspection map and gameplay starts.
gold=next(i for i,(_,p,_) in enumerate(buildings) if p[0]==[-513.3,2336])
labels.append([len(places),gold,1])
places.append([-498,2346,'Golden Ice','shop',1,'جولدن آيس'])
entries=[]
for x,z,*_ in places:
    pt=s.Point(x,z)
    j=centers.nearest(pt)
    l=center[j]
    d=l.project(pt)
    c=l.interpolate(d)
    b=l.interpolate(max(0,d-4));e=l.interpolate(d+4)
    entries.append([round(c.x,1),round(c.y,1),round(math.atan2(e.x-b.x,e.y-b.y),4)])
# A pin is often inside a shop near the party wall. Look for the exterior
# edge facing an accessible road, never a wall shared with another shop.
clear=[]
for idx,(i,j,k) in enumerate(labels):
    p=buildings[j][1]
    x,z,name,*_=places[i]
    fixed=name in ('New World','Sadaf Iranian Restaurant','Golden Ice','Al Marwa Hypermarket')
    options=[]
    for f,((a,b),(c,d)) in enumerate(zip(p,p[1:]+p[:1])):
        length=math.hypot(c-a,d-b)
        if length<4.5 or (fixed and f!=k):continue
        mid=s.Point((a+c)/2,(b+d)/2)
        for q in centers.query(mid.buffer(80)):
            l=center[q];at=l.project(mid);pos=l.interpolate(at)
            outward=((d-b)*(pos.x-a)-(c-a)*(pos.y-b))/length
            dist=mid.distance(pos)
            if math.hypot(mid.x-x,mid.y-z)>18 and not fixed:continue
            if name=='Chick Hut' and f==1:continue # June 2024 shows only Sadaf and New World
            if outward<max(3,.48*dist):continue
            if built.query(s.LineString([mid,pos]).buffer(.2),predicate='intersects').size>1:continue
            score=dist+.46*math.hypot(x-mid.x,z-mid.y)+(dist-outward)*1.8
            options.append((score,f,q,at,pos))
    if options:
        _,f,q,at,pos=min(options,key=lambda r:r[0])
        l=center[q];b=l.interpolate(max(0,at-4));e=l.interpolate(at+4)
        clear.append([i,j,f])
        entries[i]=[round(pos.x,1),round(pos.y,1),round(math.atan2(e.x-b.x,e.y-b.y),4)]
    else: print('no clear frontage',i,name)
result=dict(entries=entries,core=core,ways=ways,roads=roads,buildings=buildings,places=places,features=features,labels=clear)
Path('assets/mabela-5km.json').write_text(json.dumps(result,ensure_ascii=False,separators=(',',':')))
print(counts,'core',len(core),'roads',len(roads),'km',round(sum(l.length for l in center[-len(roads):])/1000),'buildings',len(buildings),'known heights',sum(bool(h) for h,*_ in buildings),'places',len(places))
