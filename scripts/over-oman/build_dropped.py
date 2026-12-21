"""List the buildings Over Oman should leave out because a road or a bridge is in the way.

A guard hut, a toll canopy or a border post is mapped as a building, and drawn as a solid block it
would stand in the middle of the road it serves. The same goes for whatever the map has beneath a
flyover. This reads the published tiles, as the site draws them, and writes the short list of
buildings to skip; the building tiles themselves stay as they are.

    python3 build_dropped.py <over-oman/data/v1> [name]

Reads   w2/bld, w2/roads/a, w2/roads/b, br1
Writes  <name>/drop.json   {"v":1,"tiles":{"<x*8192+y>":[index in the tile, ...]}}   (name: bx1)

Left out:
  - a building whose centre is on the painted width of a road (a large one only on a main road:
    a street through a big compound is the compound's own);
  - a small one with half its footprint on a road, or a third of it on a main road;
  - a canopy or shed up to 5000 m2 that a highway runs through;
  - one with more than a tenth of its footprint under a raised deck.
Hangars keep their taxiways.
"""
import json
import math
import os
import struct
import sys

import numpy as np
import shapely

DATA = sys.argv[1]
NAME = sys.argv[2] if len(sys.argv) > 2 else 'bx1'
W = 40075016.686 * math.cos(math.radians(21.5))
U0 = (56 + 180) / 360
V0 = (1 - math.asinh(math.tan(math.radians(21.5))) / math.pi) / 2
HALF = np.array([7.4, 6.2, 5.4, 4.4, 3.7, 3.1, 2.9, 2.5, 2.5, 2.9, 11.5, 3.2])     # painted half width by road class
TAXIWAY = 10
ON_ROAD, BIG, UNDER = 0.8, 600.0, 0.1
HALF_ON, THIRD_ON, THROUGH, CANOPY = 0.5, 0.35, 8.0, 5000.0


def origin(tx, ty, zoom):
    n = 2 ** zoom
    return (tx / n - U0) * W, (ty / n - V0) * W, W / n


def buildings():
    cols = [[] for _ in range(8)]
    rec = np.dtype([('x', '<u2'), ('z', '<u2'), ('l', '<u2'), ('s', '<u2'), ('a', 'u1'), ('h', 'u1'), ('k', 'u1'), ('r', 'u1')])
    for f in sorted(os.listdir(os.path.join(DATA, 'w2', 'bld'))):
        tx, ty = map(int, f[:-4].split('_'))
        ox, oz, size = origin(tx, ty, 12)
        b = open(os.path.join(DATA, 'w2', 'bld', f), 'rb').read()
        n = struct.unpack('<I', b[4:8])[0]
        r = np.frombuffer(b, rec, n, 8)
        for c, v in zip(cols, (np.full(n, tx * 8192 + ty), np.arange(n), r['x'] * size / 65535 + ox, r['z'] * size / 65535 + oz,
                               r['l'] * 0.05, r['s'] * 0.05, r['a'] / 256 * np.pi, r['k'])):
            c.append(v)
    return [np.concatenate(c) for c in cols]


def roads(folder, zoom):
    lines, cls, flags = [], [], []
    d = os.path.join(DATA, 'w2', 'roads', folder)
    for f in os.listdir(d):
        tx, ty = map(int, f[:-4].split('_'))
        ox, oz, size = origin(tx, ty, zoom)
        b = open(os.path.join(d, f), 'rb').read()
        _, n, total = struct.unpack('<4sII', b[:12])
        o = 12
        c = np.frombuffer(b, np.uint8, n, o); o += n
        fl = np.frombuffer(b, np.uint8, n, o); o += n; o += o & 1
        count = np.frombuffer(b, '<u2', n, o); o += n * 2
        p = np.frombuffer(b, '<u2', total * 2, o).reshape(-1, 2) * size / 65535 + [ox, oz]
        s = 0
        for i in range(n):
            k = int(count[i])
            if k > 1:
                lines.append(shapely.LineString(p[s:s + k])); cls.append(int(c[i])); flags.append(int(fl[i]))
            s += k
    return lines, cls, flags


def decks():
    out = []
    d = os.path.join(DATA, 'br1')
    for f in os.listdir(d):
        if not f.endswith('.bin'):
            continue
        tx, ty = map(int, f[:-4].split('_'))
        ox, oz, _ = origin(tx, ty, 12)
        b = open(os.path.join(d, f), 'rb').read()
        _, paths, nv, _ = struct.unpack('<4sIII', b[:16])
        v = np.frombuffer(b, '<f4', nv * 4, 16 + 4 * paths).reshape(-1, 4)
        o = 0
        for i in range(paths):
            c, fl, k = struct.unpack('<BBH', b[16 + 4 * i:20 + 4 * i])
            a = v[o:o + k].astype(float); o += k
            up = a[:, 2] > 1.5
            if up.sum() > 1:
                out.append(shapely.LineString(np.column_stack([a[up, 0] + ox, a[up, 1] + oz])).buffer(4.0 if (fl & 4 and c <= 2) else HALF[c]))
    return np.array(out, dtype=object)


def main():
    tile, index, bx, bz, hl, hs, ang, kind = buildings()
    la, ca, fa = roads('a', 10)
    lb, cb, fb = roads('b', 12)
    line = np.array(la + lb, dtype=object); cls = np.array(ca + cb); flags = np.array(fa + fb)
    half = np.where((flags & 4 > 0) & (cls <= 2), 4.0, HALF[cls])
    area = 4 * hl * hs

    c, s = np.cos(ang), np.sin(ang)
    ax, az, ex, ez = c * hl, s * hl, -s * hs, c * hs
    box = shapely.polygons(np.stack([np.column_stack([bx + ax + ex, bz + az + ez]), np.column_stack([bx + ax - ex, bz + az - ez]),
                                     np.column_stack([bx - ax - ex, bz - az - ez]), np.column_stack([bx - ax + ex, bz - az + ez])], 1))

    # centre on the painted road
    pts = shapely.points(bx, bz)
    tree = shapely.STRtree(line)
    bi, ri = tree.query(pts, predicate='dwithin', distance=12.0)
    dist = shapely.distance(pts[bi], line[ri])
    road = cls[ri] != TAXIWAY
    on = (dist < half[ri] * ON_ROAD) & road & ((area[bi] <= BIG) | (cls[ri] <= 4))
    drop = set(bi[on].tolist())

    # a small one that is mostly road
    near = road & (area[bi] <= BIG) & (dist < half[ri] + 3)
    nb, nr = bi[near], ri[near]
    share = shapely.area(shapely.intersection(box[nb], shapely.buffer(line[nr], half[nr], cap_style='flat'))) / area[nb]
    drop |= set(nb[(share > HALF_ON) | ((share > THIRD_ON) & (cls[nr] <= 4))].tolist())

    # a canopy across a highway
    high = cls <= 2
    hb, hr = shapely.STRtree(line[high]).query(box, predicate='intersects')
    run = shapely.length(shapely.intersection(box[hb], line[high][hr]))
    drop |= set(hb[(run > THROUGH) & (area[hb] <= CANOPY)].tolist())
    n_road = len(drop)

    # under a raised deck
    deck = decks()
    bi, ri = shapely.STRtree(deck).query(box, predicate='intersects')
    cover = shapely.area(shapely.intersection(box[bi], deck[ri])) / shapely.area(box[bi])
    under = set(bi[cover > UNDER].tolist())
    drop |= under

    out = {}
    for i in sorted(drop):
        out.setdefault(str(int(tile[i])), []).append(int(index[i]))
    os.makedirs(os.path.join(DATA, NAME), exist_ok=True)
    json.dump({'v': 1, 'tiles': out}, open(os.path.join(DATA, NAME, 'drop.json'), 'w'), separators=(',', ':'))
    print('buildings', len(bx), 'on a road', n_road, 'under a deck', len(under), 'left out', len(drop), 'in', len(out), 'tiles')


if __name__ == '__main__':
    main()
