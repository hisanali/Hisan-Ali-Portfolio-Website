"""Improve map approaches using the samples emitted by safe-starts.mjs.
Tests 2D footprint visibility from both car and pedestrian, not frontage identity.
"""
import json
import math
from pathlib import Path
import sys
import shapely as s

path = Path('assets/mabela-5km.json')
d = json.loads(path.read_text())
samples = json.loads(Path(sys.argv[1]).read_text())
roads = s.STRtree(s.points([a[:2] for a in samples]))
lots = d['buildings'] + d['core']
polys = [s.Polygon(p).buffer(0) for _, p, *_ in lots]
index = s.STRtree(polys)
reviewed = {i for i, *_ in d['labels']}


def visible(start, target, own):
    x, z, yaw = start
    for t in (0, 3.9):
        origin = x+t*math.sin(yaw), z+t*math.cos(yaw)
        ray = s.LineString([origin, target])
        if any(j != own for j in index.query(ray, predicate='intersects')):
            return False
    return True


def improve(starts, i, target, own):
    old = starts[i]
    if visible(old, target, own):
        return 'clear'
    # Bound detours, including on the far side of walled compounds.
    limit = min(140, math.dist(old[:2], target)+65)
    nearby = roads.query(s.Point(target), predicate='dwithin', distance=limit)
    def score(j):
        p = samples[j][:2]
        return math.dist(p, target) + .17*math.dist(p, old[:2]), j
    for j in sorted(nearby, key=score):
        if visible(samples[j], target, own):
            starts[i] = samples[j]
            return 'moved'
    return 'blocked'


# Where the midpoint is hidden, look at a broad exposed edge instead.
# Keep these sparse overrides in sync with the map and the player camera.
aims = {}
blocked = {'entries': [], 'access': []}
for key in blocked:
    moved = []
    for i in range(len(d[key])):
        if key == 'entries':
            if i in reviewed:
                continue
            target = d['places'][i][:2]
            hits = index.query(s.Point(target), predicate='within')
            if len(hits) != 1:
                continue
            own = hits[0]
        else:
            own = i
            vertices = lots[i][1]
            target = [sum(axis)/len(vertices) for axis in zip(*vertices)]
        result = improve(d[key], i, target, own)
        if result == 'blocked' and key == 'access':
            edges = sorted(zip(vertices, vertices[1:]+vertices[:1]),
                           key=lambda edge: -math.dist(*edge))
            for a, b in edges[:6]:
                if math.dist(a, b) < 2:
                    continue
                face = [round((u+v)/2, 2) for u, v in zip(a, b)]
                if improve(d[key], i, face, own) != 'blocked':
                    aims[i] = face
                    result = 'edge'
                    break
        if result == 'blocked':
            blocked[key].append(i)
        elif result == 'moved':
            moved.append(i)
    print(key, 'moved', len(moved), 'blocked', len(blocked[key]))
    if key == 'entries':
        print('updated pins', moved, 'unresolved pins', blocked[key])
print('edge targets', len(aims))
# June 2024, 23.659327, 58.1083914 facing 209.7 degrees.
# Keep this association pinned to the reviewed release geometry.
if d['places'][306][2] != 'Saud Bahwan Automotive' or d['buildings'][71][1][9] != [1525.3, 1010.5]:
    raise ValueError('Recheck Toyota frontage against the new extract')
if 306 not in reviewed:
    d['labels'].append([306, 71, 9])
# June 2024 Honda Service & Parts, 23.658379, 58.1089816.
# These two starts use collision-tested road samples near the panoramas.
if d['buildings'][595][1][1] != [1460, 1100.2] or 'هوندا' not in d['places'][41][2]:
    raise ValueError('Recheck Honda against the new extract')
if 41 not in reviewed:
    d['labels'].append([41, 595, 1])
d['entries'][41] = [1476, 1122.8, 1.5526]
d['entries'][306] = [1548.1, 1027.2, 3.1299]
# July 2024 frontages, anchored by observed direction and footprint edge.
runs = [
    (80,2953,2),(44,1040,1),(222,22,25),(39,380,3),(165,1726,1),
    (167,24,17),(500,2040,1),(456,78,7),(457,118,0),(415,628,6),
    (511,860,5),(88,314,0),(206,130,0),(207,130,0),(109,201,0),
    (356,3255,0),(355,3255,0),(119,114,4),(385,255,2),(371,1238,3),
    (87,174,4),(350,62,15),(192,3674,0),(57,1165,0),(27,226,0),
    (30, 226, 1),(42, 65, 1),(348, 1140, 0),(158, 3571, 2),(407, 3571, 2),(61, 82, 7),
    (361, 3703, 1),(362, 302, 2),(485, 444, 0),(486, 444, 0),(52, 87, 13),(359, 356, 5),
    (418, 879, 4),(419, 879, 4),(126, 879, 3),(436, 121, 0),(438, 121, 0),(439, 121, 3),(460, 680, 3),(461, 309, 1),(434, 4191, 0),
    (542, 3590, 0),(137, 1733, 2),(470, 5112, 0),(366, 373, 2),(0, 12051, 1),(115, 9851, 0),(230, 248, 1),(139, 313, 2),(473, 1098, 0),(551, 367, 13)
]
for pin, lot, edge in runs:
    if pin not in reviewed:
        d['labels'].append([pin,lot,edge])
d['aims'] = aims
d['obstructed'] = blocked
path.write_text(json.dumps(d, separators=(',', ':'), ensure_ascii=False))
