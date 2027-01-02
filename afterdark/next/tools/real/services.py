"""Named services and roadside features via Overpass API."""
import json,sys,urllib.request,urllib.parse
from pathlib import Path
data=[]
def point(tags,x,y):
    if not (58.043<x<58.144 and 23.604<y<23.696):return
    kind=next((tags[k] for k in ['shop','amenity','tourism','office','craft','leisure','healthcare'] if k in tags),None)
    name=tags.get('name:en') or tags.get('name')
    ar=tags.get('name:ar')
    if kind and name:
        data.append([x,y,kind,name,ar])
    elif tags.get('traffic_calming') in ('bump','hump','table','cushion'):
        data.append([x,y,'hump',None,None])
    elif tags.get('natural')=='tree' or tags.get('highway') in ('street_lamp','stop','traffic_signals') or tags.get('amenity') in ('waste_basket','waste_disposal'):
        data.append([x,y,tags.get('natural') or tags.get('highway') or tags.get('amenity'),None,None])
root=Path(sys.argv[1])
source=root/'more.json'
if not source.exists():
    around='(around:5000,23.649679,58.0934382);'
    query='[out:json][timeout:65];('+''.join(f+around for f in [
        'nwr[~"^(shop|amenity|craft|tourism|healthcare|office|leisure)$"~"."]',
        'node[traffic_calming]','node[natural=tree]','node[highway~"^(stop|street_lamp|traffic_signals)$"]'])+');out center;'
    url='https://overpass-api.de/api/interpreter?'+urllib.parse.urlencode({'data':query})
    req=urllib.request.Request(url,headers={'User-Agent':'DarbOmanMapReview/1.0 (https://hisanali.com)'})
    source.write_bytes(urllib.request.urlopen(req,timeout=100).read())
doc=json.loads(source.read_text())
if doc.get('remark'):raise ValueError(doc['remark'])
for feature in doc['elements']:
    p=feature.get('center',feature)
    point(feature['tags'],p['lon'],p['lat'])
(root/'services.json').write_text(json.dumps(data,ensure_ascii=False))
print(len(data))
