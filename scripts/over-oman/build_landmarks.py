#!/usr/bin/env python3
"""Landmarks for Over Oman: mosques, forts, airports and the places people know, modelled on their real ground plans.

    build_landmarks.py <input-dir> <over-oman/data/v1/lm2> [world.json]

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
    def vault(s, a, g, style, y0, rise, tint=0.7, half=None):
        """A roof that swells from its eaves to its ridge, as terminal and hangar roofs do: rings cut ever further in from the edge, each one higher."""
        for p in polys(g):
            p = p.simplify(0.6)
            reach = shapely.maximum_inscribed_circle(p, tolerance=0.5).length
            if reach < 3: continue
            hf = min(half or reach, reach * 0.98); n = 5
            rings = [p] + [p.buffer(-hf * (1 - math.cos(k / n * math.pi / 2)), join_style=2).simplify(0.4) for k in range(1, n + 1)]
            index, verts, tris = {}, [], []
            def vid(x, z):
                key = (round(x, 1), round(z, 1))
                if key not in index:
                    d = min(p.boundary.distance(Point(x, z)) / hf, 1.0)
                    index[key] = len(verts) // 3; verts.extend([key[0], key[1], round(rise * math.sqrt(max(0.0, 1 - (1 - d) ** 2)), 2)])
                return index[key]
            for k in range(n + 1):
                band = rings[k] if k == n else rings[k].difference(rings[k + 1])
                for part in polys(band):
                    for t in shapely.constrained_delaunay_triangles(part).geoms:
                        c = list(t.exterior.coords)[:3]; ids = [vid(x, z) for x, z in c]
                        if len(set(ids)) == 3: tris.extend(ids)
            if tris:
                s.prims.append([3, a, style, round(y0, 1), round(rise, 1), round(tint, 2), round(axis(p), 3), verts, tris]); s.reach(p)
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
    if cls == 'hangar' and g.area > 700:
        # A hangar: sheet walls under a shallow curved roof.
        a = s.anchor(g); hh = h or block_height(r, g.area, seed)
        s.prism(a, g, SHED, 0, hh * 0.72, seed); s.vault(a, g, METAL, hh * 0.72, hh * 0.28 + 1.5, 0.3 + 0.3 * seed); return
    if cls == 'roof' and style == BLOCK:
        s.prism(s.anchor(g), g, METAL, 4.2, 0.45, seed, 1); return
    if style == BLOCK and g.area > 2500 and (cls == 'transportation' or has(name_of(r), 'airport', 'مطار', 'terminal')) and not has(name_of(r), 'old', 'القديم', 'cargo', 'الشحن'):
        # Any other terminal: glass under a broad metal roof.
        a = s.anchor(g); hh = h or (17 if g.area > 20000 else 12)
        roofed(s, a, g, hh - 2, 3.5, 4); return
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

def roofed(s, a, g, wall, rise, over, half=None):
    """Glass walls under a curved metal roof that oversails them."""
    eave = g.buffer(over, join_style=2)
    s.ground(g.buffer(over + 6), 0.36)                       # paved right up to the walls
    s.prism(a, g, GLASS, 0, wall, 0.3)
    s.prism(a, eave, METAL, wall, 0.7, 0.7, 1)
    s.vault(a, eave, METAL, wall + 0.7, rise, 0.7, half)

def stand(s, x, z, heading, scale):
    """Where an airliner parks: a concrete pad lighter than the apron, a guide line in from the taxi lane and a stop bar at the nose."""
    L = 62 * scale; c, sn = math.cos(heading), math.sin(heading)
    s.ground(rect(x - c * 4, z - sn * 4, L + 22, L * 0.95 + 9, heading), 0.5)
    s.ground(rect(x - c * (L * 0.5 + 22), z - sn * (L * 0.5 + 22), L + 70, 0.9, heading), 0.9)
    s.ground(rect(x + c * (L * 0.5 + 2.5), z + sn * (L * 0.5 + 2.5), 0.9, 9, heading), 0.9)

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
    """Sultan Qaboos Grand Mosque: pink sandstone walls and arcades round a white marble court, a latticed dome over gold
    on a stepped white base, one white minaret of 91.5 m with three balconies and four sandstone ones of 45 m."""
    s, items, pick, k = prepare(sd)
    PINK = 2.7                                  # the page reads a tint of 2 and over as pink sandstone
    main = pick(-25, -4); g = take(main)
    a = s.anchor(g, 60); ang = axis(g)
    turn = lambda shape, cx, cz: affinity.rotate(shape, ang, origin=(cx, cz), use_radians=True)
    everything = shapely.unary_union([it['g'] for it in items if it['g'].distance(g) < 75]).convex_hull
    # A marble platform under the whole precinct.
    s.prism(a, everything.buffer(5), PAVING, 0, 1.0, 2.2)
    s.ground(everything.buffer(12), 0.86)
    cut = -14 * k
    hall = g.intersection(box(-1e4, -1e4, cut, 1e4)); rest = g.difference(box(-1e4, -1e4, cut, 1e4))
    s.prism(a, hall, MOSQUE, 0, 17.5, PINK)
    s.prism(a, rest, MOSQUE, 0, 10.5, PINK)
    hb = hall.bounds; hx, hz = (hb[0] + hb[2]) / 2, (hb[1] + hb[3]) / 2
    # The dome stands on three white steps.
    for side, top in ((44, 20.5), (38, 22.7), (32, 24.6)): s.prism(a, turn(rect(hx, hz, side, side), hx, hz), PALACE, 0, top, 0.9)
    s.lathe(a, BIGDOME, GOLD, hx, hz, 24.6, 13.2, 26.5, 0.9)
    for dx in (-1, 1):
        for dz in (-1, 1):
            p = turn(Point(hx + dx * 29, hz + dz * 29), hx, hz); s.lathe(a, DOME, WHITE, p.x, p.y, 17.5, 3.4, 4.6, 0.3)
    rb = rest.bounds
    s.lathe(a, DOME, WHITE, rb[2] - 16 * k, (rb[1] + rb[3]) / 2, 10.5, 5.2, 7.0, 0.3)
    # Round towers at the corners of the main building, as at its gates.
    for x, z in corners(g, 4, 1.5): s.lathe(a, DRUM, MOSQUE, x, z, 0, 4.2, 13.0, PINK)
    for it in items:
        if it['done']: continue
        gg, r = it['g'], it['r']
        if gg.distance(g) > 75: continue
        ht = r.get('height') or 0
        c = gg.centroid
        if ht > 30 and gg.area < 160:
            it['done'] = True
            if ht > 60:
                # The great minaret: white marble on a tall square base.
                s.prism(a, turn(rect(c.x, c.y, 13, 13), c.x, c.y), PALACE, 0, 15, 0.9)
                s.prism(a, turn(rect(c.x, c.y, 10.4, 10.4), c.x, c.y), PALACE, 0, 17.5, 0.9)
                s.lathe(a, GRAND, MINARET, c.x, c.y, 0, 4.7, ht, 4.7)
            else:
                s.prism(a, turn(rect(c.x, c.y, 7.6, 7.6), c.x, c.y), MOSQUE, 0, 9.5, PINK)
                s.lathe(a, GRAND, MINARET, c.x, c.y, 0, 2.9, ht, 102.9)
        elif r.get('class') == 'roof' and gg.area < 130:
            # A gateway through the arcade: two piers and a deep head over a single tall opening.
            it['done'] = True
            e = shapely.oriented_envelope(gg); ga = axis(e); ec = list(e.exterior.coords)
            L = max(math.hypot(ec[i + 1][0] - ec[i][0], ec[i + 1][1] - ec[i][1]) for i in range(2)); Wd = e.area / L
            ux, uz = math.cos(ga), math.sin(ga)
            for sgn in (-1, 1):
                pier = affinity.rotate(rect(c.x + sgn * ux * (L / 2 - 1.6), c.y + sgn * uz * (L / 2 - 1.6), 3.2, Wd + 3), ga, origin=(c.x + sgn * ux * (L / 2 - 1.6), c.y + sgn * uz * (L / 2 - 1.6)), use_radians=True)
                s.prism(a, pier, MOSQUE, 0, 14.5, PINK)
            s.prism(a, affinity.rotate(rect(c.x, c.y, L, Wd + 3), ga, origin=(c.x, c.y), use_radians=True), MOSQUE, 10.2, 4.3, PINK, 1)
        elif r.get('class') == 'roof' or 'corridor' in it['name'].lower() or (gg.area / gg.convex_hull.area > 0.6 and gg.area > 60 and max(gg.bounds[2] - gg.bounds[0], gg.bounds[3] - gg.bounds[1]) > 18 and 'Entrance' not in it['name']):
            it['done'] = True; s.prism(a, gg, ARCADE, 0, 9.0, PINK)
        else:
            it['done'] = True; s.prism(a, gg, MOSQUE, 0, 7.0, PINK)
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
            big = g.area > 60000; cx, cz, ri = heart(g)
            roofed(s, base, g, 21 if big else 14, 4.5 if big else 3.5, 7, 26)
            # The hall in the middle stands above the rest under a roof of its own.
            roofed(s, base, g.buffer(-ri * 0.55), 29 if big else 20, 8 if big else 5, 5)
    for p in piers:
        g = take(p)
        roofed(s, base, g, 11.5, 5, 3)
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
                px, pz, hd = far[0] + ox_ * 21 * scale - oz_ * 5.5, far[1] + oz_ * 21 * scale + ox_ * 5.5, math.atan2(-oz_, -ox_)
                s.plane(base, px, pz, hd, scale, seed); stand(s, px, pz, hd, scale); n += 1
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
        for x0, z0, x1, z1, w, paved in json.load(open(sys.argv[3] if len(sys.argv) > 3 else os.path.join(os.path.dirname(os.path.abspath(OUT)), 'w2', 'world.json')))['runways']:
            q = shapely.ops.nearest_points(LineString([(x0 - s.ox, z0 - s.oz), (x1 - s.ox, z1 - s.oz)]), c)[0]
            if best is None or q.distance(c) < best.distance(c): best = q
        d = best.distance(c)
        if 150 < d < 2500:
            ux, uz = (best.x - c.x) / d, (best.y - c.y) / d
            out = max((x - c.x) * ux + (z - c.y) * uz for x, z in t['g'].convex_hull.exterior.coords)
            for i in (-1, 0, 1):
                sc = 0.62 if i else 1.0
                px, pz, hd = c.x + ux * (out + 14 + 31 * sc) - uz * i * 62, c.y + uz * (out + 14 + 31 * sc) + ux * i * 62, math.atan2(-uz, -ux)
                s.plane(base, px, pz, hd, sc, h01(sd['id'], i)); stand(s, px, pz, hd, sc); n += 1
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
    # The clock tower in the middle of the roundabout: four legs meeting under a clock stage and a small dome,
    # on the low paved platform the map draws as a building. The platform's box is taken out of the town.
    rec = np.load(os.path.join(SRC, 'buildings.npz'))['rec']
    d = np.hypot(rec[:, 0] - s.ox, rec[:, 1] - s.oz); i = int(np.argmin(d))
    cx, cz, ang, base = (rec[i, 0] - s.ox, rec[i, 1] - s.oz, float(rec[i, 4]), rect(rec[i, 0] - s.ox, rec[i, 1] - s.oz, rec[i, 2], rec[i, 3], float(rec[i, 4]))) if d[i] < 45 else (0.0, 0.0, 0.0, rect(0, 0, 44, 44))
    a = s.anchor((cx, cz), 20)
    turn = lambda g: affinity.rotate(g, ang, origin=(cx, cz), use_radians=True)
    s.prism(a, base, PAVING, 0, 1.4, 0.1)
    s.prism(a, base.buffer(-min(8, 0.2 * math.sqrt(base.area))), PAVING, 0, 2.6, 0.1)
    for dx in (-1, 1):
        for dz in (-1, 1): s.prism(a, turn(rect(cx + dx * 6.5, cz + dz * 6.5, 3.4, 3.4)), PALACE, 0, 22, 0.1)
    s.prism(a, turn(rect(cx, cz, 17, 17)), PALACE, 22, 9, 0.1, 1)
    s.prism(a, turn(rect(cx, cz, 9, 9)), PALACE, 31, 9, 0.1, 1)
    s.lathe(a, DOME, GOLD, cx, cz, 40, 4.2, 6, 0.5)
    used.append((Point(cx, cz).buffer(42), s))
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
doc = {'version': 2, 'claims': [round(float(v), 1) for i in claims for v in b[i, :2]], 'sites': [s.out() for s in out_sites if s.prims]}
path = os.path.join(OUT, 'landmarks.json')
json.dump(doc, open(path, 'w'), separators=(',', ':'))
print('wrote', path, round(os.path.getsize(path) / 1e6, 2), 'MB', len(doc['sites']), 'sites', sum(len(s['p']) for s in doc['sites']), 'solids')
