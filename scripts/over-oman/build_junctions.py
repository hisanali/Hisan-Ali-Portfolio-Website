#!/usr/bin/env python3
"""How every mapped road ends: at a junction, at a change of surface, or nowhere.

    python3 build_junctions.py <data/v1> [name=rj1]

Reads the published road tiles (w2/roads/a, b, c) and nothing else, so it can be run from the
repository alone. For each end of each line it writes two bytes:

    setback   how far back from the end the joined road's edge is, in quarter metres (0 = none)
    kind      bits 0-2: 0 carries on (or cut by a tile edge), 1 dead end, 2 meets a road that runs
              through, 3 carries on with a different surface
              bit 3: the joined road is unpaved        bits 4-7: the joined road's class

The client uses this to break kerbs and edge lines at side roads, to place stop lines, and to
fray asphalt into gravel where the map says the surface changes. Lines keep the order they have
in the tile, so nothing in w2 is rewritten. One pack per zoom-10 tile keeps the file count down.
"""
import glob, os, struct, sys, json, math
import numpy as np
import shapely

ROOT = sys.argv[1]
NAME = sys.argv[2] if len(sys.argv) > 2 else 'rj1'
W = 40075016.686 * math.cos(math.radians(21.5)); U0 = (56 + 180) / 360
V0 = 0.5 - math.log(math.tan(math.pi / 4 + math.radians(21.5) / 2)) / (2 * math.pi)
HALF = [7.4, 6.2, 5.4, 4.4, 3.7, 3.1, 2.9, 2.5, 2.5, 2.9, 11.5, 3.2]
BAY = 5.3
SETS = {'a': 10, 'b': 12, 'c': 12}

def origin(z, x, y):
    n = 2 ** z
    return (x / n - U0) * W, (y / n - V0) * W, W / n

lines, meta = [], []          # geometry; (set, x, y, index in tile)
cls_, flg_, cut0, cut1 = [], [], [], []
tiles = {}
for s, z in SETS.items():
    for path in sorted(glob.glob(os.path.join(ROOT, 'w2', 'roads', s, '*.bin'))):
        x, y = map(int, os.path.basename(path)[:-4].split('_'))
        b = open(path, 'rb').read()
        n, total = struct.unpack_from('<II', b, 4); o = 12
        c = np.frombuffer(b, np.uint8, n, o); o += n
        f = np.frombuffer(b, np.uint8, n, o); o += n; o += o & 1
        cnt = np.frombuffer(b, '<u2', n, o).astype(np.int64); o += 2 * n
        q = np.frombuffer(b, '<u2', total * 2, o).reshape(-1, 2)
        ox, oz, size = origin(z, x, y)
        xy = q.astype(np.float64) * (size / 65535) + [ox, oz]
        st = np.concatenate([[0], np.cumsum(cnt)])
        tiles[(s, x, y)] = (len(lines), n)
        for i in range(n):
            a, e = st[i], st[i + 1]
            lines.append(shapely.LineString(xy[a:e]) if e - a >= 2 else shapely.LineString([xy[a], xy[a] + 0.01]))
            edge = lambda p: bool(((p == 0) | (p == 65535)).any())
            cut0.append(edge(q[a])); cut1.append(edge(q[e - 1]))
        cls_.append(c); flg_.append(f)
lines = np.array(lines); cls_ = np.concatenate(cls_).astype(int); flg_ = np.concatenate(flg_).astype(int)
cut = np.column_stack([cut0, cut1])
N = len(lines)
rough = (flg_ & 2) > 0
hw = np.where(rough, np.where(cls_ == 8, 1.9, 2.4), np.where(((flg_ & 4) > 0) & (cls_ <= 2), 4.0,
     np.where((cls_ == 9) & ((flg_ & 24) > 0), HALF[9] + BAY, np.array(HALF)[np.minimum(cls_, 11)])))
print('lines', N, flush=True)

# The two ends of every line, and the direction the line leaves each end by (pointing out of the line).
coords, index = shapely.get_coordinates(lines, return_index=True)
first = np.searchsorted(index, np.arange(N)); last = np.searchsorted(index, np.arange(N), side='right') - 1
def unit(v):
    return v / np.maximum(np.hypot(v[:, 0], v[:, 1]), 1e-9)[:, None]
def away(end, step):
    # Look a few metres back along the line for the direction, so a kink at the very end does not decide it.
    L = shapely.length(lines); t = np.minimum(6.0, L * 0.5)
    inner = shapely.get_coordinates(shapely.line_interpolate_point(lines, t if step > 0 else L - t))
    return unit(coords[end] - inner)
ends = np.stack([coords[first], coords[last]], 1)                 # N, 2, 2
outw = np.stack([away(first, 1), away(last, -1)], 1)              # N, 2, 2

tree = shapely.STRtree(lines)
pts = shapely.points(ends.reshape(-1, 2))
REACH = 1.6
ei, li = tree.query(pts, predicate='dwithin', distance=REACH)
own = ei // 2
keep = own != li
ei, li, own = ei[keep], li[keep], own[keep]
print('end/line pairs', len(ei), flush=True)
p = ends.reshape(-1, 2)[ei]
d0 = np.hypot(*(p - ends[li, 0]).T); d1 = np.hypot(*(p - ends[li, 1]).T)
at_end = np.where(d0 <= d1, 0, 1); near_end = np.minimum(d0, d1) < 2.2
# Direction of the joined line where the end touches it, for the angle of the junction.
proj = shapely.line_locate_point(lines[li], pts[ei])
Lj = shapely.length(lines[li])
ta = shapely.get_coordinates(shapely.line_interpolate_point(lines[li], np.clip(proj - 2, 0, Lj)))
tb = shapely.get_coordinates(shapely.line_interpolate_point(lines[li], np.clip(proj + 2, 0, Lj)))
tang = unit(tb - ta)

setback = np.zeros((N, 2), np.uint8); kind = np.zeros((N, 2), np.uint8)
order = np.argsort(ei, kind='stable'); ei, li, at_end, near_end, tang = ei[order], li[order], at_end[order], near_end[order], tang[order]
starts = np.searchsorted(ei, np.arange(2 * N)); stops = np.searchsorted(ei, np.arange(2 * N), side='right')
stats = {'carries on': 0, 'dead end': 0, 'meets a through road': 0, 'surface change': 0, 'cut by tile': 0}
for e in range(2 * N):
    i, k = e // 2, e % 2
    if cut[i, k]: stats['cut by tile'] += 1; continue
    if cls_[i] >= 9: continue                                  # aisles, taxiways and piers are left as they are
    a, b = starts[e], stops[e]
    if a == b: kind[i, k] = 1; stats['dead end'] += 1; continue
    js, ends_j, near, tg = li[a:b], at_end[a:b], near_end[a:b], tang[a:b]
    road = cls_[js] <= 8
    if not road.any(): stats['carries on'] += 1; continue      # runs into a car park aisle: neither a junction nor an end
    me = outw[i, k]
    # Legs that meet this end with an end of their own, and roads that run past it.
    legs = [(j, outw[j, ej]) for j, ej, nr, r in zip(js, ends_j, near, road) if nr and r]
    past = [(j, t) for j, nr, r, t in zip(js, near, road, tg) if not nr and r]
    partner = max((-float(me @ d) for _, d in legs), default=-1.0)       # how straight this road carries on
    through, sine = None, 1.0
    if past:
        j, t = max(past, key=lambda it: hw[it[0]])
        if not (partner > 0.5 and cls_[j] > cls_[i]): through, sine = [j], abs(float(me[0] * t[1] - me[1] * t[0]))
    if through is None and len(legs) >= 2:
        best = None
        for u in range(len(legs)):
            for v in range(u + 1, len(legs)):
                s = -float(legs[u][1] @ legs[v][1])
                if best is None or s > best[0]: best = (s, legs[u][0], legs[v][0], legs[u][1])
        s, ju, jv, du = best
        grander = max(cls_[ju], cls_[jv]) < cls_[i]
        if s > max(partner, 0.5) + 0.05 or (grander and s > 0.3 and partner < 0.9):
            through, sine = [ju, jv], abs(float(me[0] * du[1] - me[1] * du[0]))
    if through is not None:
        j = max(through, key=lambda t: hw[t])
        if rough[i] and rough[j]: stats['carries on'] += 1; continue   # one track running into another needs nothing
        back = hw[j] / max(sine, 0.6)
        setback[i, k] = min(255, int(round(back * 4)))
        kind[i, k] = 2 | (8 if rough[j] else 0) | (min(int(cls_[j]), 15) << 4)
        stats['meets a through road'] += 1
        continue
    if legs:
        j = max(legs, key=lambda it: -float(me @ it[1]))[0]
        if rough[j] != rough[i]:
            kind[i, k] = 3 | (8 if rough[j] else 0) | (min(int(cls_[j]), 15) << 4)
            stats['surface change'] += 1; continue
    stats['carries on'] += 1
print(stats, flush=True)

out = os.path.join(ROOT, NAME)
os.makedirs(out, exist_ok=True)
packs = {}
for (s, x, y), (base, n) in tiles.items():
    z = SETS[s]; px, py = x >> (z - 10), y >> (z - 10)
    packs.setdefault((px, py), []).append((s, x, y, base, n))
names, size = [], 0
for (px, py), items in sorted(packs.items()):
    head = struct.pack('<4sI', b'OOJ1', len(items)); body = b''; table = b''
    offset = 8 + 16 * len(items)
    for s, x, y, base, n in sorted(items):
        table += struct.pack('<BxHHxxII', 'abc'.index(s), x, y, n, offset + len(body))
        body += np.column_stack([setback[base:base + n, 0], kind[base:base + n, 0], setback[base:base + n, 1], kind[base:base + n, 1]]).astype(np.uint8).tobytes()
    with open(os.path.join(out, f'{px}_{py}.bin'), 'wb') as f: f.write(head + table + body)
    names.append(px * 8192 + py); size += len(head) + len(table) + len(body)
json.dump({'v': 1, 'packs': names}, open(os.path.join(out, 'index.json'), 'w'), separators=(',', ':'))
print('packs', len(names), 'bytes', size)
