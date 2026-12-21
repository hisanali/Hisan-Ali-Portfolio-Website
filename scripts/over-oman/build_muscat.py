"""Extract a supplemental Muscat layer, without changing the base tiles.
python build_muscat.py gcc-states-261220.osm.pbf ../../over-oman/data/v1
Requires osmium and shapely. Source © OpenStreetMap contributors (ODbL),
https://download.geofabrik.de/asia/gcc-states.html. Coordinates in tile-local dm.
"""
from collections import defaultdict, Counter
import math, struct, json, sys
from pathlib import Path
import osmium
import shapely
from shapely.geometry import Polygon, LineString

source, root = sys.argv[1], Path(sys.argv[2])
out = root / 'muscat1'
out.mkdir(exist_ok=True)
W = math.cos(math.radians(21.5))*40075016.686 / 4096
classes = ['motorway','trunk','primary','secondary','tertiary','residential','unclassified','living_street']
tiles = defaultdict(lambda:dict(plans={},walks=[],trees=[],roads=[]))
indices = {}
counts = Counter()

def project(p):
    return (p.lon+180)*4096/360, (1-math.asinh(math.tan(math.radians(p.lat)))/math.pi)*2048

def inside(p):
    return p.valid() and 58.04 < p.lon < 58.68 and 23.46 < p.lat < 23.72

def match(tx,ty,x,z,l,w):
    key = f'{tx}_{ty}'
    if key not in indices:
        index = indices[key] = defaultdict(list)
        f = root/'w2'/'bld'/(key+'.bin')
        if f.exists():
            for i,(a,b,c,d,_,h,k,_) in enumerate(struct.iter_unpack('<4H4B',f.read_bytes()[8:])):
                if k == 1: continue
                a,b = a*W/65535,b*W/65535
                index[round(a),round(b)].append((a,b,c/10,d/10,i))
    for a in range(round(x)-1,round(x)+2):
        for b in range(round(z)-1,round(z)+2):
            for u,v,L,S,i in indices[key].get((a,b),()):
                if math.hypot(u-x,v-z)<0.7 and abs(l-L)<0.9 and abs(w-S)<0.9:
                    return i

def road_index():
    # Read the shipped road centre lines, excluding rough tracks, piers and
    # taxiways. Only animate OSM ways which still coincide with these lines.
    lines=[]
    widths=[]
    for folder,scale in [('a',4),('b',1)]:
        for x in range(2706//scale,2718//scale+1):
            for y in range(1768//scale,1775//scale+1):
                f=root/'w2'/'roads'/folder/f'{x}_{y}.bin'
                if not f.exists(): continue
                raw=f.read_bytes()
                n=struct.unpack_from('<I',raw,4)[0]
                lengths=struct.unpack_from(f'<{n}H',raw,12+2*n)
                cursor=12+4*n
                for i,count in enumerate(lengths):
                    if raw[12+i]<8 and not raw[12+n+i]&2 and count>=2:
                        points=struct.iter_unpack('<HH',raw[cursor:cursor+count*4])
                        widths.append([7.4,6.2,5.4,4.4,3.7,3.1,2.9,2.5][raw[12+i]])
                        lines.append(LineString([((x+a/65535)*W*scale,(y+b/65535)*W*scale) for a,b in points]))
                    cursor+=count*4
    return shapely.STRtree(lines),widths

roads,widths=road_index()

def pavement(tile,coords,tx,ty):
    # Trim the raised part where the path crosses another road. Leave
    # the carriageway visible through intersections and curb cuts.
    line=LineString([(tx*W+x,ty*W+z) for x,z in coords])
    for idx in roads.query(line,predicate='dwithin',distance=8):
        way=roads.geometries[idx]
        line=line.difference(way.buffer(widths[idx]-0.12,quad_segs=3))
        if line.is_empty: return
    for segment in shapely.get_parts(line):
        if segment.length>1.5:
            tile['walks'].append(dm([(x-tx*W,z-ty*W) for x,z in segment.coords]))

def palm(t):
    return int(any(word in ' '.join(t.get(k,'') for k in ('genus','species','species:en','taxon','trees','family')).lower()
                   for word in ('palm','phoenix','arecaceae','washingtonia','cocos','نخيل')))

def dm(coords):
    return [round(n*10) for p in coords for n in p]

class Extract(osmium.SimpleHandler):
    def node(self,n):
        if n.tags.get('natural')!='tree' or not inside(n.location): return
        x,y=project(n.location)
        tile=tiles[int(x),int(y)]
        tile['trees'].append([round(x%1*W*10),round(y%1*W*10),palm(n.tags)])
        counts['trees']+=1
        counts['palms']+=palm(n.tags)

    def way(self,w):
        if len(w.nodes)<2 or not inside(w.nodes[0].location): return
        t=w.tags
        road=t.get('highway','')
        if not (road or 'building' in t or t.get('natural')=='tree_row'): return
        if any(not n.location.valid() for n in w.nodes): return
        pts=[project(n.location) for n in w.nodes]
        tx,ty=map(int,pts[0])
        coords=[((x-tx)*W,(y-ty)*W) for x,y in pts]
        if 'building' in t and w.is_closed() and len(coords)>=5:
            poly=Polygon(coords)
            if not poly.is_valid or poly.area < 12: return
            box=poly.minimum_rotated_rectangle
            if poly.area/box.area>0.985: return
            x,z=box.centroid.coords[0]
            dx,dz=math.floor(x/W),math.floor(z/W)
            a,b,c=box.exterior.coords[:3]
            pull=min(1,math.sqrt(max(.2,poly.area/box.area)/.72))
            l,s=sorted((math.dist(a,b)*pull,math.dist(b,c)*pull),reverse=True)
            idx=match(tx+dx,ty+dz,x-dx*W,z-dz*W,l,s)
            if idx is None: return
            plan=poly.simplify(.16,preserve_topology=True)
            ring=dm([(u-dx*W,v-dz*W) for u,v in list(plan.exterior.coords)[:-1]])
            if len(ring)>=6:
                if idx in tiles[tx+dx,ty+dz]['plans']: return
                tiles[tx+dx,ty+dz]['plans'][idx]=ring
                counts['plans']+=1
            return
        tile=tiles[tx,ty]
        if t.get('natural')=='tree_row':
            line=LineString(coords)
            for d in range(3,int(line.length),8):
                tile['trees'].append(dm(line.interpolate(d).coords)+[palm(t)])
                counts['row_samples']+=1
                counts['row_palms']+=palm(t)
            return
        if t.get('bridge','no')!='no' or t.get('tunnel','no')!='no' or t.get('area')=='yes': return
        if road=='footway' and t.get('footway')=='sidewalk':
            pavement(tile,coords,tx,ty)
            counts['sidewalks']+=1
        if road not in classes: return
        cls=classes.index(road)
        line=LineString(coords)
        for side,sign in [('right',1),('left',-1)]:
            if t.get('sidewalk:'+side, t.get('sidewalk:both',t.get('sidewalk'))) in ('yes',side,'both'):
                # +z south, so the right side of an eastbound way is +z.
                path=line.offset_curve(sign*([7.4,6.2,5.4,4.4,3.7,3.1,2.9,2.5][cls]+.95))
                if path.geom_type=='LineString' and not path.is_empty:
                    pavement(tile,path.coords,tx,ty)
                    counts['tagged_sides']+=1
        if line.length<45 or t.get('access') in ('no','private') or t.get('motor_vehicle')=='no': return
        if t.get('surface') in ('sand','unpaved','gravel','dirt','ground'): return
        samples=shapely.points(shapely.get_coordinates(line.segmentize(10))+[tx*W,ty*W])
        hits=roads.query(samples,predicate='dwithin',distance=1.9)
        if len(set(hits[0]))!=len(samples):
            counts['excluded_routes']+=1
            return
        oneway=t.get('oneway','yes' if cls==0 or t.get('junction')=='roundabout' else 'no')
        if oneway=='-1': coords.reverse()
        tile['roads'].append([cls,int(oneway in ('yes','1','true','-1')),w.id%65521,dm(coords)])
        counts['roads']+=1

# Let libosmium discard unrelated features before Python dispatch.
Extract().apply_file(source,locations=True,filters=[osmium.filter.TagFilter(('natural','tree'),('natural','tree_row'),('building','yes'),('highway','footway'),*(( 'highway',v) for v in classes),*(('building',v) for v in ('residential','apartments','house','villa','commercial','hotel','retail','office','industrial','school','hospital','detached','public','government','warehouse','university','civic','dormitory')))])
names=[]
for (x,y),data in sorted(tiles.items()):
    if not any(data.values()): continue
    key=f'{x}_{y}'
    (out/(key+'.json')).write_text(json.dumps(data,separators=(',',':')))
    names.append(key)
(out/'index.json').write_text(json.dumps(dict(tiles=names,counts=counts,source=Path(source).name,credit='© OpenStreetMap contributors, ODbL 1.0'),indent=2))
print(counts)
