"""Run after neighbours.py. Keep the road and rear boundaries fixed.
Clearances are estimates. Only trim auto-clipped, unsigned survey shells.
"""
from pathlib import Path
import json
import shapely as s
from shapely.geometry.polygon import orient

path = Path('assets/mabela-5km.json')
data = json.loads(path.read_text())
roads = data['ways'] + data['roads']
asphalt = [s.LineString(p).buffer(w, quad_segs=8) for w,p,*_ in roads]
index = s.STRtree(asphalt)
signed = {j for _,j,_ in data['labels']}
changed = []
for i,lot in enumerate(data['buildings']):
    # June 2024, pin 473. Parking lane and a raised shop apron.
    if i == 1098:
        assert lot[1][0] == [1193.6,4509.9]
        lot[1][:2] = [[1186.4,4509.9],[1186.2,4545]]
        continue
    if i in signed or lot[0] or len(lot[1]) > 16:
        continue
    p = s.Polygon(lot[1])
    if not p.is_valid or p.area < 55:
        continue
    nearby = index.query(p, predicate='dwithin', distance=.23)
    if not any(len(roads[j])>2 and roads[j][2] in ('service','residential')
               and .06 < asphalt[j].distance(p) <= .23 for j in nearby):
        continue
    # Imported shells clipped to the old 15 cm road margin lose their
    # entire verge. Retain at least 90% of each footprint and all rear walls.
    mask = s.union_all([asphalt[j] for j in nearby]).buffer(1.65,quad_segs=4)
    q = p.difference(mask)
    if q.geom_type!='Polygon' or q.interiors or q.area < p.area*.90:
        continue
    q = s.set_precision(q.simplify(.06),.1)
    if q.geom_type!='Polygon' or q.interiors or q.area < p.area*.90 or not p.buffer(.08).covers(q):
        continue
    if any(q.distance(asphalt[j]) < 1.5 for j in nearby):
        continue
    lot[1] = list(orient(q).exterior.coords)[:-1]
    changed.append(i)
if len(data['places'])==563:
    data['places'].append([338.95,54.6,'Liaqat Residence Building 15 · Liaqat Trading','apartments',1,'Liyaqat · Arabella · Al Hossam'])
    data['entries'].append([363.48,49.3,-.0234])
print('Estimated verge corrections',len(changed))
path.write_text(json.dumps(data,ensure_ascii=False,separators=(',',':')))
