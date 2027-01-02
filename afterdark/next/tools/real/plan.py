"""Real map data -> src/mabela/data.js.  python3 -I plan.py <folder with building.pkl, segment.pkl, block.json> <out.js>
Metres, turned so that the main street runs along x and Bella's street front looks towards -z:
  x' = towards the north-north-east along Halban Street, z' = away from it, inland.
Outlines and roads: Overture Maps (buildings: Microsoft and OpenStreetMap; roads: OpenStreetMap), ODbL."""
import json, math, pickle, sys
from shapely import wkb
from shapely.geometry import Polygon, LineString, box
src, out = sys.argv[1:3]
LA, LO = 23.649679, 58.0934382
KX, KZ = 111320 * math.cos(math.radians(LA)), 110900
A = math.radians(21.35)
U, V = (math.sin(A), -math.cos(A)), (math.cos(A), math.sin(A))  # north-ish and east-ish, in (east, south)
def turn(e, s): return (e * U[0] + s * U[1], e * V[0] + s * V[1])
def loc(lon, lat): return turn((lon - LO) * KX, -(lat - LA) * KZ)
old = [(b['i'], turn(b['cx'], b['cz'])) for b in json.load(open(src + '/block.json'))['b']]
near, more, third, tenth, inland, across, seven, far = [], [], [], [], [], [], [], []
for r in pickle.load(open(src + '/building.pkl', 'rb')):
    g = wkb.loads(r['geometry'])
    if g.geom_type != 'Polygon': g = max(g.geoms, key=lambda q: q.area)
    P = Polygon([loc(*c[:2]) for c in g.exterior.coords]).buffer(0)
    if P.geom_type != 'Polygon': P = max(P.geoms, key=lambda q: q.area)
    P = P.simplify(.7); c = P.centroid
    if P.area < 8: continue
    if abs(c.x) < 335 and abs(c.y) < 335:
        q = list(P.exterior.coords)[:-1]
        if P.exterior.is_ccw: q = q[::-1]
        near.append([min(old, key=lambda o: math.hypot(o[1][0] - c.x, o[1][1] - c.y)), c, P, q])
    elif -548 < c.x <= -335 and abs(c.y) < 335:  # the second stretch, south along Halban Street
        q = list(P.exterior.coords)[:-1]
        if P.exterior.is_ccw: q = q[::-1]
        more.append([c, q])
    elif -700 < c.x <= -548 and abs(c.y) < 335:  # the third, up to the row on Road 10
        q = list(P.exterior.coords)[:-1]
        if P.exterior.is_ccw: q = q[::-1]
        third.append([c, q])
    elif -830 < c.x <= -700 and abs(c.y) < 335:  # the fourth, both sides of Road 10
        q = list(P.exterior.coords)[:-1]
        if P.exterior.is_ccw: q = q[::-1]
        tenth.append([c, q])
    elif 335 <= c.y < 560 and -830 < c.x < -540 or -905 < c.x <= -830 and 440 < c.y < 530 or -1080 < c.x < -940 and 240 < c.y < 380 and P.area > 1500:  # the fifth: Road 10 further inland to the big junction, the long block beyond it and the college
        q = list(P.exterior.coords)[:-1]
        if P.exterior.is_ccw: q = q[::-1]
        inland.append([c, q])
    elif 530 <= c.y < 712 and -905 < c.x < -515:  # the sixth: both sides of Road 10 past the big junction
        q = list(P.exterior.coords)[:-1]
        if P.exterior.is_ccw: q = q[::-1]
        across.append([c, q])
    elif 712 <= c.y < 912 and -930 < c.x < -600:  # the seventh: on along Road 10 to the next cross road
        q = list(P.exterior.coords)[:-1]
        if P.exterior.is_ccw: q = q[::-1]
        seven.append([c, q])
    elif abs(c.x) < 1150 and abs(c.y) < 1150:
        m = P.minimum_rotated_rectangle; m = list(m.exterior.coords); a = math.hypot(m[1][0] - m[0][0], m[1][1] - m[0][1]); b = math.hypot(m[2][0] - m[1][0], m[2][1] - m[1][1])
        far.append([round(c.x), round(c.y), round(a, 1), round(b, 1), round(math.degrees(-math.atan2(m[1][1] - m[0][1], m[1][0] - m[0][0]))) % 90 if a >= b else (round(math.degrees(-math.atan2(m[1][1] - m[0][1], m[1][0] - m[0][0]))) % 180), round(math.sqrt(P.area / (a * b)), 2)])
used, nxt, B = set(), 200, []
for (i, oc), c, P, q in sorted(near, key=lambda n: math.hypot(n[1].x, n[1].y)):
    if i in used or math.hypot(oc[0] - c.x, oc[1] - c.y) > 2: i = nxt; nxt += 1
    used.add(i); B.append([i, [round(v, 1) for p in q for v in p]])
# numbers from 400 up, nearest first, so that the first block keeps its own
for i, (c, q) in enumerate(sorted(more, key=lambda n: math.hypot(n[0].x, n[0].y))): B.append([400 + i, [round(v, 1) for p in q for v in p]])
for i, (c, q) in enumerate(sorted(third, key=lambda n: math.hypot(n[0].x, n[0].y))): B.append([600 + i, [round(v, 1) for p in q for v in p]])
for i, (c, q) in enumerate(sorted(tenth, key=lambda n: math.hypot(n[0].x, n[0].y))): B.append([800 + i, [round(v, 1) for p in q for v in p]])
for i, (c, q) in enumerate(sorted(inland, key=lambda n: math.hypot(n[0].x + 760, n[0].y - 335))): B.append([900 + i, [round(v, 1) for p in q for v in p]])
for i, (c, q) in enumerate(sorted(across, key=lambda n: math.hypot(n[0].x + 760, n[0].y - 560))): B.append([1000 + i, [round(v, 1) for p in q for v in p]])
for i, (c, q) in enumerate(sorted(seven, key=lambda n: math.hypot(n[0].x + 760, n[0].y - 712))): B.append([1100 + i, [round(v, 1) for p in q for v in p]])
# ---- roads: cut to the block, split where another one joins half-way
W = {'secondary': 's', 'tertiary': 't', 'residential': 'r', 'service': 'v', 'track': 'k', 'unclassified': 'r', 'living_street': 'r'}
seg = []; late = []; R = 760
for r in pickle.load(open(src + '/segment.pkl', 'rb')):
    if r.get('class') not in W: continue
    L = LineString([loc(*c[:2]) for c in wkb.loads(r['geometry']).coords])
    if L.intersects(box(-R, -R, R, R)): seg.append([W[r['class']], [tuple(p) for p in L.coords]])
    elif L.intersects(box(-1000, 540, -560, 1000)): late.append([W[r['class']], [tuple(p) for p in L.coords]])  # Road 10 leaves that square just past the big junction
ends = [p for _, q in seg for p in (q[0], q[-1])]; ends2 = ends + [p for _, q in late for p in (q[0], q[-1])]
cut = []
for k, q, ends in [(k, q, ends) for k, q in seg] + [(k, q, ends2) for k, q in late]:
    L = LineString(q); at = sorted({round(L.project(__import__('shapely').Point(e)), 2) for e in ends if L.distance(__import__('shapely').Point(e)) < .6})
    at = [a for a in at if 1.5 < a < L.length - 1.5]
    from shapely.ops import substring
    s = [0] + at + [L.length]
    for a, b in zip(s, s[1:]): cut.append([k, list(substring(L, a, b).coords)])
def clip(q):
    """keep whole pieces that start or end inside"""
    return any(abs(x) < 345 and abs(z) < 345 for x, z in q)
def south(q): return not clip(q) and any(-555 < x < -330 and abs(z) < 345 for x, z in q)
def on(q): return not clip(q) and not south(q) and any(-712 < x <= -555 and abs(z) < 345 for x, z in q)
def ten(q): return not clip(q) and not south(q) and not on(q) and any(-790 < x <= -712 and abs(z) < 345 for x, z in q)
def inl(q): return not (clip(q) or south(q) or on(q) or ten(q)) and any(-905 < x < -545 and 345 <= z < 560 for x, z in q)
def acr(q): return not (clip(q) or south(q) or on(q) or ten(q) or inl(q)) and any(-905 < x < -560 and 560 <= z < 700 for x, z in q)
def sev(q): return not (clip(q) or south(q) or on(q) or ten(q) or inl(q) or acr(q)) and any(-930 < x < -560 and 700 <= z < 905 for x, z in q)
near_r = [[k, [round(v, 1) for p in q for v in p]] for f in (clip, south, on, ten, inl, acr, sev) for k, q in cut if f(q)]
far_r = [[k, [round(v) for p in LineString(q).simplify(2).coords for v in p]] for k, q in cut if not clip(q) and not south(q) and not on(q) and not ten(q) and not inl(q) and not acr(q) and not sev(q)]
js = lambda v: json.dumps(v, separators=(',', ':'))
open(out, 'w').write('// Made by tools/real/plan.py from real map data; do not edit by hand.\n// Building outlines and roads: Overture Maps, OpenStreetMap contributors (ODbL), Microsoft building outlines.\n'
  f'export const OUTLINES={js(B)};\nexport const ROADS={js(near_r)};\nexport const FAR={js(far)};\nexport const FARROADS={js(far_r)};\n')
print(len(B), len(near_r), len(far), len(far_r))
