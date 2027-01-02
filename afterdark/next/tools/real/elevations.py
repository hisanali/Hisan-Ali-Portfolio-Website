"""Enrich the optional radius survey after safe-starts. Requires shapely 2 and rasterio.
GHSL ANBH 2018 = neighbourhood prior only. Do not overwrite measured heights.
"""
import math,json,sys,urllib.request,urllib.parse
from pathlib import Path
from collections import Counter
import shapely as s
root=Path(sys.argv[1])
file=Path('assets/mabela-5km.json')
d=json.loads(file.read_text())
zones=root/'zones.json'
if not zones.exists():
    query='[out:json][timeout:65];(way[landuse~"^(industrial|retail|commercial|residential|construction|education|cemetery)$"](around:5800,23.649679,58.0934382);way["building:levels"](around:5000,23.649679,58.0934382);way[building~"^(retail|industrial|commercial|warehouse|apartments|school|hospital|mosque)$"](around:5000,23.649679,58.0934382););out geom;'
    url='https://overpass-api.de/api/interpreter?'+urllib.parse.urlencode({'data':query})
    zones.write_bytes(urllib.request.urlopen(urllib.request.Request(url,headers={'User-Agent':'DarbOmanMapReview/1.0 (https://hisanali.com)'}),timeout=90).read())
grid=root/'ghsl.json'
if not grid.exists():
    import rasterio as r
    url='https://jrc-ghsl.s3.amazonaws.com/ghs-built-h-anbh/r2023a/4326/3asec/2018/GHS_BUILT_H_ANBH_E2018_GLOBE_R2023A_4326_3ss_V1_0.tif'
    with r.Env(GDAL_DISABLE_READDIR_ON_OPEN='EMPTY_DIR',GDAL_HTTP_MAX_RETRY='2',GDAL_HTTP_TIMEOUT='40'):
        with r.open('/vsicurl/'+url) as f:
            i,j=f.index(58.04,23.70)
            w=r.windows.Window(j,i,128,128)
            grid.write_text(json.dumps([list(f.window_transform(w))[:6],f.read(1,window=w,masked=True).filled(0).tolist()]))
(dx,_,lon,_,dy,lat),values=json.loads(grid.read_text())
u=math.sin(math.radians(21.35));v=math.cos(math.radians(21.35))
kx=111320*math.cos(math.radians(23.649679))
def loc(q):
    n=(q['lat']-23.649679)*110900;e=(q['lon']-58.0934382)*kx
    return (u*e+v*n,v*e-u*n)
areas=[];types=[]
for row in json.loads(zones.read_text())['elements']:
    if row['nodes'][0]!=row['nodes'][-1]:continue
    p=s.Polygon([loc(q) for q in row['geometry']]).buffer(0)
    areas.append(p)
    types.append(row['tags'].get('building') or row['tags'].get('landuse'))
zone=s.STRtree(areas)
lots=d['buildings']
polys=[s.Polygon(p) for _,p,*_ in lots+d['core']]
tree=s.STRtree(polys)
signed={j for _,j,_ in d['labels']}
metadata=[]
for i,(h,p,kind) in enumerate(lots):
    c=polys[i].centroid;x,z=c.coords[0];area=polys[i].area
    district=min(zone.query(c,predicate='within'),key=lambda a:areas[a].area,default=None)
    usage=kind or (types[district] if district is not None else None)
    gh=values[int((23.649679+(x*v-z*u)/110900-lat)/dy)][int((58.0934382+(x*u+z*v)/kx-lon)/dx)]
    estimate=0
    if not h and gh>=3 and area>=75:
        levels=max(1,min(6,round(gh/3.6)))
        if usage in ('industrial','warehouse'):levels=min(2,levels)
        if usage in ('house','residential') and area<260:levels=min(levels,2)
        estimate=round(3.45*levels+.68,2)
    X,Z,_=d['access'][i]
    solid=[];opts=[]
    for k,((a,b),(r,t)) in enumerate(zip(p,p[1:]+p[:1])):
        l=math.hypot(r-a,t-b)
        if l<2.3:continue
        m=(a+r)/2;n=(b+t)/2;nx=(t-b)/l;nz=(a-r)/l
        check=s.LineString([(m,n),(m+.68*nx,n+.68*nz)])
        if any(idx!=i for idx in tree.query(check,predicate='intersects')):
            solid.append(k);continue
        distance=math.hypot(X-m,Z-n)
        cosine=((X-m)*nx+(Z-n)*nz)/max(.1,distance)
        if cosine>.15:opts.append((cosine*28+min(l,15)*.5-distance*.35,k))
    front=max(opts)[1] if opts else next((k for k in range(len(p)) if k not in solid and math.dist(p[k],p[(k+1)%len(p)])>2.3),-1)
    metadata.append([estimate,usage,front,solid])
d['elevations']=metadata
print(Counter(r[1] for r in metadata),Counter(r[0] for r in metadata))
print('blocked walls',sum(len(r[3]) for r in metadata),'changed entrances',sum(r[2]>0 for r in metadata))
file.write_text(json.dumps(d,separators=(',',':'),ensure_ascii=False))
