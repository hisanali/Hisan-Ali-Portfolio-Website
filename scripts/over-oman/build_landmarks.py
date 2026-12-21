#!/usr/bin/env python3
"""Landmarks for Over Oman: mosques, forts, airports and the places people know, modelled on their real ground plans.

    build_landmarks.py <input-dir> <over-oman/data/v1/lm1>

The input directory holds what fetch_landmarks.py and fetch_overture.py leave behind: sites.parquet (every
building round the hand-picked sites), named.parquet (every named building in the country) and buildings.npz
(the boxes already in the world, so the ones a landmark replaces can be taken out).

Nobody publishes these buildings in three dimensions, so the shapes here are built from the mapped outline of
each one plus what is known about it: how tall the minarets are, where the dome sits, which walls are arcades.
Everything is written as a short list of simple solids that the page turns into geometry.
"""
import sys, os, json, math, hashlib
import numpy as np, pyarrow.parquet as pq, shapely, shapely.ops
from shapely.geometry import Polygon, MultiPolygon, Point, box, LineString
from shapely import affinity
from scipy.spatial import cKDTree

SRC, OUT = sys.argv[1], sys.argv[2]
HERE = os.path.dirname(os.path.abspath(__file__))
LAT0 = 21.5; C = 40075016.686; SCALE = math.cos(math.radians(LAT0)); U0 = (56 + 180) / 360
def lat_to_v(lat): return (1 - np.arcsinh(np.tan(np.radians(lat))) / np.pi) / 2
V0 = lat_to_v(LAT0)
def lon_to_x(lon): return ((np.asarray(lon) + 180) / 360 - U0) * C * SCALE
def lat_to_z(lat): return (lat_to_v(np.asarray(lat)) - V0) * C * SCALE
def to_world(g): return shapely.transform(g, lambda c: np.column_stack([lon_to_x(c[:, 0]), lat_to_z(c[:, 1])]))

# Styles the page knows how to paint.
BLOCK, MOSQUE, FORT, GLASS, ARCADE, PALACE, STONE, PAVING, METAL, SHED = range(10)
GOLD, WHITE, TILE, MINARET, TOWER, COLUMN, PLANE, DARK, LEAD, SHAFT = range(10, 20)
# Lathed shapes.
DOME, ONION, SLIM, GRAND, BASTION, PENCIL, DRUM, BURNER, CONTROL, FLARE, BIGDOME = range(11)

def h01(*a): return int(hashlib.md5(repr(a).encode()).hexdigest()[:8], 16) / 0xffffffff
def name_of(r): return ((r.get('names') or {}).get('primary') or '') if r.get('names') else ''
def has(s, *keys): s = s.lower(); return any(k in s for k in keys)
def is_mosque(r): return r.get('class') == 'mosque' or has(name_of(r), 'مسجد', 'جامع', 'mosque', 'masjid', 'جامِع')
def is_fort(r): return has(name_of(r), 'قلعة', 'حصن', 'fort', 'castle', 'قلعه', 'bait al', 'برج ') and not has(name_of(r), 'hotel', 'ticket', 'restaurant', 'coffee', 'فندق', 'مطعم', 'شقق', 'fortune', 'comfort')
def polys(g):
    g = g if g.is_valid else g.buffer(0)
    return [p for p in (g.geoms if hasattr(g, 'geoms') else [g]) if isinstance(p, Polygon) and p.area > 4]

class Site:
    def __init__(s, sid, ox, oz, hero):
        s.id, s.ox, s.oz, s.hero = sid, ox, oz, hero
        s.anchors, s.prims, s.paint, s.claims, s.r = [], [], [], [], 0.0
    def reach(s, g):
        b = g.bounds; s.r = max(s.r, math.hypot(max(abs(b[0]), abs(b[2])), max(abs(b[1]), abs(b[3]))))
    def anchor(s, g, spread=None):
        c = g.centroid if not isinstance(g, tuple) else Point(g)
        if spread is None: b = g.bounds; spread = min(60, 0.35 * max(b[2] - b[0], b[3] - b[1]))
        s.anchors.append([round(c.x, 1), round(c.y, 1), round(spread, 1)]); return len(s.anchors) - 1
    def prism(s, a, g, style, y0, h, tint=0.0, flags=0):
        for p in polys(g):
            p = shapely.geometry.polygon.orient(p.simplify(0.25), 1.0)
            if p.area < 3: continue
            ring = lambda c: [round(v, 1) for xy in list(c.coords)[:-1] for v in xy]
            s.prims.append([0, a, style, round(y0, 1), round(h, 1), round(tint, 2), flags, ring(p.exterior), [ring(i) for i in p.interiors if Polygon(i).area > 6]])
            s.reach(p)
    def lathe(s, a, kind, style, x, z, y, r, h, tint=0.0):
        s.prims.append([1, a, style, round(x, 1), round(z, 1), round(y, 1), round(r, 2), round(h, 1), round(tint, 2), kind])
        s.r = max(s.r, math.hypot(x, z) + r)
    def plane(s, a, x, z, heading, scale, tint):
        s.prims.append([2, a, round(x, 1), round(z, 1), round(heading, 3), round(scale, 2), round(tint, 2)])
    def ground(s, g, tone):
        for p in polys(g):
            p = p.simplify(0.5)
            s.paint.append([round(tone, 2), [round(v, 1) for xy in list(p.exterior.coords)[:-1] for v in xy]])
    def out(s):
        return {'id': s.id, 'x': round(s.ox, 1), 'z': round(s.oz, 1), 'r': round(s.r + 20), 'hero': s.hero, 'a': s.anchors, 'p': s.prims, 'g': s.paint}

def rect(cx, cz, w, d, ang=0.0): return affinity.rotate(box(cx - w / 2, cz - d / 2, cx + w / 2, cz + d / 2), ang, origin=(cx, cz), use_radians=True)
def axis(g):
    """Direction of a shape's long side, as an angle in the ground plane."""
    c = list(shapely.oriented_envelope(g).exterior.coords)
    e = max(((c[i + 1][0] - c[i][0], c[i + 1][1] - c[i][1]) for i in range(4)), key=lambda v: v[0] ** 2 + v[1] ** 2)
    return math.atan2(e[1], e[0])
def heart(g):
    """The middle of the widest open floor in a plan, and how far the walls are from it."""
    l = shapely.maximum_inscribed_circle(g, tolerance=0.5); c = list(l.coords)
    return c[0][0], c[0][1], l.length
def corners(g, n, inset):
    """Up to n well-spread outer corners of a plan, pulled a little way inside."""
    hull = g.convex_hull.simplify(3.0); pts = list(hull.exterior.coords)[:-1]; c = g.centroid
    if not pts: return []
    chosen = [max(pts, key=lambda p: (p[0] - c.x) ** 2 + (p[1] - c.y) ** 2)]
    while len(chosen) < min(n, len(pts)):
        nxt = max(pts, key=lambda p: min((p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2 for q in chosen))
        if min(math.hypot(nxt[0] - q[0], nxt[1] - q[1]) for q in chosen) < 12: break
        chosen.append(nxt)
    res = []
    for p in chosen:
        d = math.hypot(c.x - p[0], c.y - p[1]) or 1
        res.append((p[0] + (c.x - p[0]) / d * inset, p[1] + (c.y - p[1]) / d * inset))
    return res

def block_height(r, area, seed):
    if r.get('height') and r['height'] > 2: return float(r['height'])
    if r.get('num_floors') and r['num_floors'] > 0: return r['num_floors'] * 3.4 + 1
    cls = r.get('class') or ''; nm = name_of(r)
    if cls in ('hotel',) or has(nm, 'hotel', 'فندق'): return 18 + 14 * seed
    if cls in ('hospital', 'university', 'college', 'government', 'office', 'commercial'): return 11 + 8 * seed
    if cls in ('hangar', 'warehouse', 'industrial'): return 9 + 5 * seed
    if cls in ('roof',): return 4.5
    if cls in ('stadium', 'grandstand'): return 15
    if area > 8000: return 11 + 5 * seed
    if area < 60: return 3.2
    return float(np.clip(5 + math.sqrt(area) * 0.07 + 4 * seed, 4.5, 16))

def block(s, g, r, style=None, h=None, tint=None, y0=0.0):
    seed = h01(round(g.centroid.x), round(g.centroid.y))
    cls = r.get('class') or ''
    if style is None: style = SHED if cls in ('hangar', 'warehouse', 'industrial') else BLOCK
    if cls == 'roof' and style == BLOCK:
        s.prism(s.anchor(g), g, METAL, 4.2, 0.45, seed, 1); return
    if style == BLOCK and g.area > 2500 and (cls == 'transportation' or has(name_of(r), 'airport', 'مطار', 'terminal')) and not has(name_of(r), 'old', 'القديم', 'cargo', 'الشحن'):
        # Any other terminal: glass under a broad metal roof.
        a = s.anchor(g); hh = h or (17 if g.area > 20000 else 12)
        s.prism(a, g, GLASS, 0, hh, 0.3); s.prism(a, g.buffer(4, join_style=2), METAL, hh, 1.4, 0.7, 1); return
    s.prism(s.anchor(g), g, style, y0, h or block_height(r, g.area, seed), seed if tint is None else tint)

def mosque(s, g, r, minarets=None, dome=None, tall=None, tint=None, towers=None, wall=None):
    """A prayer hall on its real plan, a dome over the widest floor, and minarets at the outer corners."""
    area = g.area; seed = h01(round(g.centroid.x), round(g.centroid.y)); nm = name_of(r)
    a = s.anchor(g)
    h = wall or float(np.clip(5.5 + math.sqrt(area) * 0.11, 6, 15))
    grand = has(nm, 'السلطان قابوس', 'sultan qaboos', 'grand', 'الأكبر', 'محمد الأمين')
    s.prism(a, g, MOSQUE, 0, h, seed if tint is None else tint)
    cx, cz, ri = heart(g)
    if dome is None: dome = GOLD if grand or seed > 0.86 else TILE if seed < 0.2 else WHITE
    r0 = float(np.clip(ri * 0.62, 2.4, 15))
    s.lathe(a, DOME if r0 < 9 else BIGDOME, dome, cx, cz, h, r0, r0 * (1.25 if r0 < 9 else 1.5), seed)
    if area > 1800:
        # A big mosque has lesser domes along its length.
        ang = axis(g); dx, dz = math.cos(ang), math.sin(ang)
        for k in (-1, 1):
            for step in (1.75, 3.0):
                px, pz = cx + dx * r0 * step * k * 1.2, cz + dz * r0 * step * k * 1.2
                if g.buffer(-r0 * 0.5).contains(Point(px, pz)): s.lathe(a, DOME, dome, px, pz, h, r0 * 0.36, r0 * 0.5, seed)
    if towers is None:
        n = minarets if minarets is not None else (1 if area < 1400 else 2 if area < 7000 else 4)
        mh = tall or float(np.clip(h * 2.7 + math.sqrt(area) * 0.12, 17, 62))
        for (px, pz) in corners(g, n, 2.2 + mh * 0.03):
            s.lathe(a, SLIM, MINARET, px, pz, -2, float(np.clip(mh * 0.052, 1.0, 3.2)), mh + 2, seed)
    return a, h

def fort(s, g, r, wall=None, towers=None, keep=True, tint=None):
    """Mud-plastered walls with battlements, a taller keep inside and round towers on the outer corners."""
    area = g.area; hull = g.convex_hull; seed = h01(round(g.centroid.x), round(g.centroid.y))
    tint = seed if tint is None else tint
    a = s.anchor(g, min(80, 0.5 * math.sqrt(hull.area)))
    if area / hull.area < 0.3:
        # Only a curtain wall is mapped.
        h = wall or 5.0
        s.prism(a, g, FORT, 0, h, tint)
        for (px, pz) in corners(g, 4, 0.5): s.lathe(a, BASTION, TOWER, px, pz, -3, 2.6, h + 5.5, tint)
        return a, h
    h = wall or float(np.clip(7 + math.sqrt(area) * 0.055, 7.5, 13.5))
    s.prism(a, g, FORT, 0, h, tint)
    cx, cz, ri = heart(g)
    if keep and ri > 7:
        inner = g.buffer(-ri * 0.42).simplify(1.5)
        if not inner.is_empty: s.prism(a, max(polys(inner), key=lambda p: p.area, default=None) or inner, FORT, 0, h + 3.6 + ri * 0.1, tint)
    n = towers if towers is not None else (2 if area < 900 else 3 if area < 2600 else 4 if area < 6000 else 5)
    tr = float(np.clip(math.sqrt(area) * 0.075, 3.2, 7.5))
    for (px, pz) in corners(g, n, tr * 0.55): s.lathe(a, BASTION, TOWER, px, pz, -4, tr, h + 4 + tr * 0.5 + 4, tint)
    return a, h

# ---------------------------------------------------------------------------------------------------------------------
sites_in = json.load(open(os.path.join(HERE, 'landmark_sites.json')))
rows = pq.read_table(os.path.join(SRC, 'sites.parquet')).to_pylist()
named = pq.read_table(os.path.join(SRC, 'named.parquet')).to_pylist()
border = shapely.geometry.shape(json.load(open(os.path.join(HERE, 'oman-border.geojson')))).buffer(0.04)
out_sites, used = [], []

def prepare(sd):
    """A site's buildings in metres round its centre, with a way to point at one by where it is on the plan."""
    ox, oz = float(lon_to_x(sd['lon'])), float(lat_to_z(sd['lat']))
    k = SCALE / math.cos(math.radians(sd['lat']))          # plan metres to world metres at this latitude
    items = []
    for r in rows:
        if r['site'] != sd['id']: continue
        g = affinity.translate(to_world(shapely.from_wkb(r['geometry'])), -ox, -oz)
        for p in polys(g): items.append({'g': p, 'r': r, 'done': False, 'name': name_of(r)})
    def pick(e, n, tol=14):
        pt = Point(e * k, -n * k); best = min(items, key=lambda it: it['g'].distance(pt), default=None)
        return best if best is not None and best['g'].distance(pt) <= tol else None
    return Site(sd['id'], ox, oz, 1), items, pick, k

def finish(s, items, skip=()):
    """Whatever a recipe has not shaped itself: mosques and forts by rule, everything else as a block on its real plan."""
    for it in items:
        if it['done'] or it in skip: continue
        g, r = it['g'], it['r']
        if is_mosque(r) and g.area > 90: mosque(s, g, r)
        elif is_fort(r) and g.area > 150: fort(s, g, r)
        else: block(s, g, r)
        it['done'] = True
    for it in items: used.append((it['g'], s))
    out_sites.append(s)

def take(it): it['done'] = True; return it['g']

def grand_mosque(sd):
    s, items, pick, k = prepare(sd)
    main = pick(-25, -4); g = take(main)
    a = s.anchor(g, 60)
    everything = shapely.unary_union([it['g'] for it in items if it['g'].distance(g) < 75]).convex_hull
    # A marble platform under the whole precinct.
    s.prism(a, everything.buffer(5), PAVING, 0, 1.0, 0.2)
    s.ground(everything.buffer(12), 0.8)
    cut = -14 * k
    hall = g.intersection(box(-1e4, -1e4, cut, 1e4)); rest = g.difference(box(-1e4, -1e4, cut, 1e4))
    s.prism(a, hall, MOSQUE, 0, 17.5, 0.7)
    s.prism(a, rest, MOSQUE, 0, 10.5, 0.7)
    hb = hall.bounds; hx, hz = (hb[0] + hb[2]) / 2, (hb[1] + hb[3]) / 2
    s.prism(a, rect(hx, hz, 40, 40), MOSQUE, 0, 23.5, 0.7)
    s.lathe(a, BIGDOME, GOLD, hx, hz, 23.5, 13.2, 27.5, 0.5)
    for dx in (-1, 1):
        for dz in (-1, 1): s.lathe(a, DOME, WHITE, hx + dx * 27, hz + dz * 27, 17.5, 3.4, 4.6, 0.3)
    rb = rest.bounds
    s.lathe(a, DOME, WHITE, rb[2] - 16 * k, (rb[1] + rb[3]) / 2, 10.5, 5.2, 7.0, 0.3)
    for it in items:
        if it['done']: continue
        gg, r = it['g'], it['r']
        if gg.distance(g) > 75: continue
        ht = r.get('height') or 0
        if ht > 30 and gg.area < 160:
            c = gg.centroid; it['done'] = True
            s.lathe(a, GRAND, MINARET, c.x, c.y, 0, 5.6 if ht > 60 else 3.3, ht, 0.3)
        elif r.get('class') == 'roof' or 'corridor' in it['name'].lower() or (gg.area / gg.convex_hull.area > 0.6 and gg.area > 60 and max(gg.bounds[2] - gg.bounds[0], gg.bounds[3] - gg.bounds[1]) > 18 and 'Entrance' not in it['name']):
            it['done'] = True; s.prism(a, gg, ARCADE, 0, 9.0, 0.7)
        else:
            it['done'] = True; s.prism(a, gg, MOSQUE, 0, 7.0, 0.7)
    finish(s, items)

def airport(sd):
    s, items, pick, k = prepare(sd)
    terminals = [it for it in items if it['g'].area > 30000 and (it['r'].get('class') == 'transportation' or has(it['name'], 'صالة رقم', 'airport', 'terminal'))]
    piers = [it for it in items if 9000 < it['g'].area < 20000 and it['g'].area / shapely.oriented_envelope(it['g']).area > 0.5
             and max(shapely.oriented_envelope(it['g']).length / 2 - 2 * math.sqrt(it['g'].area), 0) > 0 and any(it['g'].distance(t['g']) < 30 for t in terminals) and not has(it['name'], 'p1', 'مواقف')]
    base = s.anchor(shapely.unary_union([t['g'] for t in terminals]).convex_hull if terminals else Point(0, 0).buffer(50), 80)
    for t in terminals:
        g = take(t); old = has(t['name'], 'القديم', 'old')
        if old: s.prism(base, g, BLOCK, 0, 13, 0.1)
        else:
            s.prism(base, g, GLASS, 0, 25 if g.area > 60000 else 17, 0.3)
            s.prism(base, g.buffer(7, join_style=2), METAL, 25 if g.area > 60000 else 17, 1.8, 0.7, 1)
            cx, cz, ri = heart(g)
            s.prism(base, g.buffer(-ri * 0.55), GLASS, 0, 31 if g.area > 60000 else 21, 0.3)
            s.prism(base, g.buffer(-ri * 0.55).buffer(5, join_style=2), METAL, 31 if g.area > 60000 else 21, 1.6, 0.7, 1)
    for p in piers:
        g = take(p)
        s.prism(base, g, GLASS, 0, 13.5, 0.3)
        s.prism(base, g.buffer(3, join_style=2), METAL, 13.5, 1.2, 0.7, 1)
    gates = shapely.unary_union([p['g'] for p in piers] + [t['g'] for t in terminals if not has(t['name'], 'القديم', 'old')]) if piers or terminals else None
    n = 0
    for it in items:
        if it['done'] or gates is None: continue
        g = it['g']
        if g.area < 520 and g.distance(gates) < 6 and piers and min(g.distance(p['g']) for p in piers) < 6:
            # A jet bridge: an aircraft stands nose-in at its far end.
            it['done'] = True
            s.prism(base, g, METAL, 3.6, 3.0, 0.5, 1)
            far = max(g.exterior.coords, key=lambda c: gates.distance(Point(c)))
            near = shapely.ops.nearest_points(gates, Point(far))[0]
            d = math.hypot(far[0] - near.x, far[1] - near.y)
            if d < 18: continue
            ox_, oz_ = (far[0] - near.x) / d, (far[1] - near.y) / d
            seed = h01(round(far[0]), round(far[1]))
            if seed < 0.72:
                scale = 1.0 if seed < 0.3 else 0.62
                s.plane(base, far[0] + ox_ * 21 * scale - oz_ * 5.5, far[1] + oz_ * 21 * scale + ox_ * 5.5, math.atan2(-oz_, -ox_), scale, seed); n += 1
    for it in items:
        if it['done']: continue
        nm = it['name']
        if has(nm, 'tower') or (sd['id'] == 'airport' and it is pick(815, 796, 4)):
            c = it['g'].centroid; it['done'] = True
            s.lathe(s.anchor(it['g'], 10), CONTROL, SHAFT, c.x, c.y, -2, 5.2, (60 if has(nm, 'new') else 30 if has(nm, 'old') else 97) + 2, 0.5)
    live = [t for t in terminals if not has(t['name'], 'القديم', 'old')]
    if n == 0 and live:
        # No jet bridges mapped: park a few on the apron, noses to the terminal, on the side the runway is.
        t = max(live, key=lambda t: t['g'].area); c = t['g'].centroid; best = None
        for x0, z0, x1, z1, w, paved in json.load(open(os.path.join(OUT, '..', 'w1', 'world.json')))['runways']:
            q = shapely.ops.nearest_points(LineString([(x0 - s.ox, z0 - s.oz), (x1 - s.ox, z1 - s.oz)]), c)[0]
            if best is None or q.distance(c) < best.distance(c): best = q
        d = best.distance(c)
        if 150 < d < 2500:
            ux, uz = (best.x - c.x) / d, (best.y - c.y) / d
            out = max((x - c.x) * ux + (z - c.y) * uz for x, z in t['g'].convex_hull.exterior.coords)
            for i in (-1, 0, 1):
                sc = 0.62 if i else 1.0
                s.plane(base, c.x + ux * (out + 14 + 31 * sc) - uz * i * 62, c.y + uz * (out + 14 + 31 * sc) + ux * i * 62, math.atan2(-uz, -ux), sc, h01(sd['id'], i)); n += 1
    print(' ', sd['id'], 'terminals', len(terminals), 'piers', len(piers), 'aircraft', n)
    finish(s, items)

def opera(sd):
    s, items, pick, k = prepare(sd)
    it = pick(0, 1); g = take(it); a = s.anchor(g, 60)
    s.ground(g.buffer(14), 0.82)
    s.prism(a, g, STONE, 0, 17, 0.3)
    cx, cz, ri = heart(g); ang = axis(g)
    # The stage house rises out of the middle; slim square towers mark the corners of the halls.
    s.prism(a, rect(cx, cz, ri * 1.5, ri * 1.25, ang), STONE, 0, 31, 0.3)
    core = g.buffer(-ri * 0.3)
    s.prism(a, core, STONE, 0, 21.5, 0.3)
    for (px, pz) in corners(g, 8, 4.5):
        s.prism(a, rect(px, pz, 6.5, 6.5, ang), STONE, 0, 23.5, 0.3)
        s.lathe(a, DOME, WHITE, px, pz, 23.5, 2.2, 3.0, 0.3)
    for other in items:
        if not other['done'] and other['g'].distance(g) < 90 and other['g'].area > 150:
            s.prism(s.anchor(other['g']), take(other), STONE, 0, 12, 0.3)
    finish(s, items)

def old_muscat(sd):
    s, items, pick, k = prepare(sd)
    palace = [pick(135, -15), pick(165, -95), pick(152, -215), pick(-30, -5), pick(-8, -62), pick(8, -84), pick(68, -102), pick(240, -105), pick(-85, -32), pick(180, -235), pick(190, -280)]
    front = pick(12, -102)
    for it in palace:
        if it is None or it['done'] or it is front: continue
        g = take(it); s.prism(s.anchor(g, 30), g, PALACE, 0, 13 if g.area > 8000 else 10, 0.1)
    if front is not None:
        # The face everyone photographs: a flat roof carried on four flared columns, two gold and two blue.
        g = take(front); a = s.anchor(g, 30); b = g.bounds
        s.prism(a, g, PALACE, 0, 10, 0.1)
        cx, zs = (b[0] + b[2]) / 2, b[3]
        s.prism(a, rect(cx, zs + 2, 40, 20), PALACE, 14.2, 1.6, 0.9, 1)
        s.prism(a, rect(cx, zs - 4, 30, 10), PALACE, 0, 14.2, 0.1)
        for i, dx in enumerate((-14.5, -5, 5, 14.5)):
            s.lathe(a, FLARE, COLUMN, cx + dx, zs + 7, 0, 2.0, 14.2, 0.0 if i in (0, 3) else 1.0)
        s.ground(rect(cx, zs + 34, 86, 62), 0.84)
    for it in items:
        if it['done']: continue
        nm = it['name']
        if has(nm, 'الجلالي', 'الميراني', 'jalali', 'mirani'):
            g = take(it); a, h = fort(s, g, it['r'], wall=15, towers=4, keep=True, tint=0.55)
        elif has(nm, 'bab '): s.prism(s.anchor(it['g']), take(it), FORT, 0, 9, 0.75)
        elif nm and not is_mosque(it['r']) and it['g'].area > 500: s.prism(s.anchor(it['g']), take(it), PALACE, 0, block_height(it['r'], it['g'].area, 0.3), 0.3)
    finish(s, items)

def nizwa(sd):
    s, items, pick, k = prepare(sd)
    it = pick(-47, 0); g = take(it); a = s.anchor(g, 30)
    s.prism(a, g, FORT, 0, 11, 0.4)
    # The great round tower: fit a circle to the rounded east end of the plan.
    pts = np.array(g.exterior.coords); east = pts[pts[:, 0] > pts[:, 0].max() - 16]
    A = np.column_stack([2 * east[:, 0], 2 * east[:, 1], np.ones(len(east))]); bb = (east ** 2).sum(1)
    cx, cz, c0 = np.linalg.lstsq(A, bb, rcond=None)[0]; rad = float(np.sqrt(c0 + cx * cx + cz * cz))
    if not (14 < rad < 28): cx, cz, rad = pts[:, 0].max() - 20, g.centroid.y, 20
    s.lathe(a, DRUM, TOWER, float(cx), float(cz), -3, rad, 30 + 3, 0.4)
    west = g.intersection(box(-1e4, -1e4, cx - rad, 1e4))
    if not west.is_empty:
        for (px, pz) in corners(west, 2, 3): s.lathe(a, BASTION, TOWER, px, pz, -3, 4.2, 19, 0.4)
    m = pick(49, 42)
    if m is not None: mosque(s, take(m), m['r'], minarets=2, dome=TILE, tall=70, wall=14)
    for o in items:
        if not o['done'] and has(o['name'], 'souk', 'souq', 'سوق'): s.prism(s.anchor(o['g']), take(o), FORT, 0, 6.5, 0.7)
    finish(s, items)

def forts(sd, spec):
    s, items, pick, k = prepare(sd)
    for (e, n, kw) in spec:
        it = pick(e, n)
        if it is not None and not it['done']: fort(s, take(it), it['r'], **kw)
    finish(s, items)

def big_mosque(sd, e, n, **kw):
    s, items, pick, k = prepare(sd)
    it = pick(e, n)
    if it is not None:
        g = take(it)
        # Small square plans hard against the corners are the minaret bases.
        bases = [o for o in items if not o['done'] and o['g'].area < 260 and o['g'].distance(g) < 6]
        s.ground(g.buffer(12), 0.82)
        if len(bases) >= 2:
            a, h = mosque(s, g, it['r'], towers=[], **{k_: v for k_, v in kw.items() if k_ != 'tall'})
            for o in bases:
                c = take(o).centroid; s.lathe(a, GRAND, MINARET, c.x, c.y, 0, 3.2, kw.get('tall', 45), 0.3)
        else: mosque(s, g, it['r'], **kw)
    finish(s, items)

def majlis(sd):
    s, items, pick, k = prepare(sd)
    it = pick(-2, 4); g = take(it); a = s.anchor(g, 60)
    s.prism(a, g, PALACE, 0, 15, 0.1)
    cx, cz, ri = heart(g)
    s.prism(a, rect(cx, cz, 13, 13, axis(g)), PALACE, 0, 60, 0.1)
    s.lathe(a, DOME, GOLD, cx, cz, 60, 5.2, 7.5, 0.5)
    s.lathe(a, DOME, WHITE, cx + 34, cz, 15, 9, 11, 0.3)
    finish(s, items)

def modern(sd, picks):
    s, items, pick, k = prepare(sd)
    for (e, n, h) in picks:
        it = pick(e, n)
        if it is None or it['done']: continue
        g = take(it); a = s.anchor(g, 60)
        s.prism(a, g, GLASS, 0, h, 0.6)
        s.prism(a, g.buffer(5, join_style=2), METAL, h, 1.5, 0.7, 1)
    finish(s, items)

def mutrah(sd):
    s, items, pick, k = prepare(sd)
    it = pick(-294, -2)
    if it is not None: fort(s, take(it), it['r'], wall=11, towers=3, tint=0.5)
    m = pick(-748, 83)
    if m is not None: mosque(s, take(m), m['r'], minarets=1, dome=TILE, tall=38)
    # The giant incense burner on the headland above Riyam.
    bx, bz = float(lon_to_x(58.5798)) - s.ox, float(lat_to_z(23.6237)) - s.oz
    a = s.anchor((bx, bz), 25)
    s.lathe(a, BURNER, WHITE, bx, bz, -3, 9.5, 34, 0.3)
    finish(s, items)

def sahwa(sd):
    s, items, pick, k = prepare(sd)
    # The clock tower in the middle of the roundabout: four legs meeting under a clock stage and a small dome.
    a = s.anchor((0, 0), 20)
    for dx in (-1, 1):
        for dz in (-1, 1): s.prism(a, rect(dx * 6.5, dz * 6.5, 3.4, 3.4), PALACE, 0, 22, 0.1)
    s.prism(a, rect(0, 0, 17, 17), PALACE, 22, 9, 0.1, 1)
    s.prism(a, rect(0, 0, 9, 9), PALACE, 31, 9, 0.1, 1)
    s.lathe(a, DOME, GOLD, 0, 0, 40, 4.2, 6, 0.5)
    s.ground(Point(0, 0).buffer(30), 0.8)
    finish(s, items)

RECIPES = {
    'grandmosque': grand_mosque, 'airport': airport, 'salalahairport': airport, 'opera': opera, 'oldmuscat': old_muscat, 'nizwa': nizwa,
    'mutrah': mutrah, 'majlis': majlis, 'sahwa': sahwa,
    'bahla': lambda sd: forts(sd, [(3, -1, dict(wall=13, towers=5, tint=0.45))]),
    'jabrin': lambda sd: forts(sd, [(4, 4, dict(wall=17, towers=2, keep=False, tint=0.6))]),
    'nakhal': lambda sd: forts(sd, [(-2, 4, dict(wall=12, towers=5, tint=0.5))]),
    'rustaq': lambda sd: forts(sd, [(-4, -2, dict(wall=12, towers=4, tint=0.5))]),
    'soharfort': lambda sd: forts(sd, []),
    'sur': lambda sd: forts(sd, [(-4, -3, dict(wall=9, towers=4, keep=False, tint=0.6))]),
    'ayjah': lambda sd: forts(sd, [(-1, -3, dict(wall=9, towers=3, tint=0.6))]),
    'taqah': lambda sd: forts(sd, [(5, -1, dict(wall=8, towers=2, tint=0.7)), (-36, 135, dict(wall=7, towers=2, tint=0.7))]),
    'barka': lambda sd: forts(sd, [(3, 1, dict(wall=10, towers=4, tint=0.6))]),
    'ameen': lambda sd: big_mosque(sd, 0, 0, minarets=2, dome=WHITE, tall=62, wall=16, tint=0.02),
    'salalahmosque': lambda sd: big_mosque(sd, -3, -1, minarets=2, dome=GOLD, tall=52, wall=13),
    'soharmosque': lambda sd: big_mosque(sd, 2, 0, dome=TILE, tall=45, wall=12),
    'khasab': lambda sd: big_mosque(sd, -76, -311, minarets=2, dome=GOLD, tall=42),
    'ocec': lambda sd: modern(sd, [(-1, 2, 24), (175, 169, 20), (311, 291, 46)]),
    'bustan': lambda sd: forts(sd, []),
}
for sd in sites_in:
    RECIPES.get(sd['id'], lambda sd: forts(sd, []))(sd)
    print(sd['id'], len(out_sites[-1].prims), 'solids', flush=True)

# Everything else that has a name, grouped by map square: real outlines for mosques, forts, halls and hotels alike.
taken = shapely.STRtree([g_ for g_, s_ in used]) if used else None
world_used = [affinity.translate(g_, s_.ox, s_.oz) for g_, s_ in used]
tree = shapely.STRtree(world_used) if world_used else None
cells, counts = {}, {'mosque': 0, 'fort': 0, 'block': 0}
for r in named:
    g0 = shapely.from_wkb(r['geometry'])
    if not border.contains(g0.representative_point()): continue
    gw = to_world(g0)
    if tree is not None:
        # Already shaped at one of the sites? (A plan with a courtyard has its centre in the open, so compare the plans themselves.)
        hits = tree.query(gw, predicate='intersects')
        if any(gw.intersection(world_used[i]).area > 0.3 * min(gw.area, world_used[i].area) for i in hits): continue
    for g in polys(gw):
        if g.area < 40: continue
        c = g.centroid; key = (math.floor(c.x / 4000), math.floor(c.y / 4000))
        if key not in cells: cells[key] = Site('c%d_%d' % key, (key[0] + 0.5) * 4000, (key[1] + 0.5) * 4000, 0)
        s = cells[key]; gl = affinity.translate(g, -s.ox, -s.oz)
        if is_mosque(r) and g.area > 90: mosque(s, gl, r); counts['mosque'] += 1
        elif is_fort(r) and g.area > 150: fort(s, gl, r); counts['fort'] += 1
        else: block(s, gl, r); counts['block'] += 1
        used.append((gl, s))
out_sites += list(cells.values())
print('elsewhere', counts, 'in', len(cells), 'squares')

# The boxes these replace: find each outline's box in the world's building list and note where it stands.
b = np.load(os.path.join(SRC, 'buildings.npz'))['rec']
kd = cKDTree(b[:, :2]); claims, miss = [], 0
for g, s in used:
    c = shapely.oriented_envelope(g).centroid; wx, wz = c.x + s.ox, c.y + s.oz
    d, i = kd.query([wx, wz])
    if d < 4: claims.append(i)
    else:
        near = kd.query_ball_point([g.centroid.x + s.ox, g.centroid.y + s.oz], max(6, 0.3 * math.sqrt(g.area)))
        inside = [j for j in near if g.buffer(1).contains(Point(b[j, 0] - s.ox, b[j, 1] - s.oz))]
        claims += inside; miss += not inside
claims = sorted(set(claims))
print('boxes replaced', len(claims), 'outlines with no box', miss)

os.makedirs(OUT, exist_ok=True)
doc = {'version': 1, 'claims': [round(float(v), 1) for i in claims for v in b[i, :2]], 'sites': [s.out() for s in out_sites if s.prims]}
path = os.path.join(OUT, 'landmarks.json')
json.dump(doc, open(path, 'w'), separators=(',', ':'))
print('wrote', path, round(os.path.getsize(path) / 1e6, 2), 'MB', len(doc['sites']), 'sites', sum(len(s['p']) for s in doc['sites']), 'solids')
