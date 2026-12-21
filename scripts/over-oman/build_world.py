"""Cut roads, buildings and airfields into the tiles Over Oman loads while flying.

Input is five files made by fetch_overture.py from the Overture Maps open data
(© OpenStreetMap contributors, Overture Maps Foundation):
  roads.parquet, buildings.npz, infra.parquet, parking.parquet, landuse.parquet
and, if it is there, infill.npz from infill.py: estimated houses for towns mapped without buildings.

  python3 build_world.py <input-dir> <over-oman/data/v1/w2>

Output, all in the game's own flat map (metres, +x east, +z south):
  roads/a/<x>_<y>.bin   main and district roads, taxiways and piers, in zoom-10 tiles
  roads/b/<x>_<y>.bin   streets, in zoom-12 tiles
  roads/c/<x>_<y>.bin   service roads, car-park aisles and desert tracks, in zoom-12 tiles
  bld/<x>_<y>.bin       buildings as upright boxes, in zoom-12 tiles
  area/<x>_<y>.bin      car parks, squares, lawns, gardens, groves and fields as triangles, in zoom-12 tiles
  areas.bin             aprons and quays as triangles
  world.json            which tiles exist, and the runways

Files under data/v1 are cached by browsers for a year, so a changed build goes in a new folder.
"""
import json, os, struct, sys
import numpy as np, shapely, shapely.ops, pyarrow.parquet as pq
from scipy.spatial import cKDTree

SRC, OUT = sys.argv[1], sys.argv[2]
HERE = os.path.dirname(os.path.abspath(__file__))

LAT0 = 21.5; C = 40075016.686; SCALE = np.cos(np.radians(LAT0)); U0 = (56 + 180) / 360; W = C * SCALE
def lat_to_v(lat): return (1 - np.arcsinh(np.tan(np.radians(lat))) / np.pi) / 2
V0 = lat_to_v(LAT0)
def project(c): return np.column_stack([((c[:, 0] + 180) / 360 - U0) * W, (lat_to_v(c[:, 1]) - V0) * W])
def tile_index(x, z, zoom): n = 2 ** zoom; return np.floor((x / W + U0) * n).astype(np.int64), np.floor((z / W + V0) * n).astype(np.int64)
def tile_origin(tx, ty, zoom): n = 2 ** zoom; return (tx / n - U0) * W, (ty / n - V0) * W, W / n

import shutil
for old in ('bld', 'roads', 'area'): shutil.rmtree(os.path.join(OUT, old), ignore_errors=True)      # nothing stale left behind

border = shapely.geometry.shape(json.load(open(os.path.join(HERE, 'oman-border.geojson')))).buffer(0.04)
border = shapely.transform(border, project)
shapely.prepare(border)

# ---------------------------------------------------------------- buildings
B = np.load(os.path.join(SRC, 'buildings.npz'))
rec, cls = B['rec'], B['cls']
if os.path.exists(os.path.join(SRC, 'infill.npz')):
    extra = np.load(os.path.join(SRC, 'infill.npz'))['rec']
    print('mapped buildings', len(rec), 'estimated houses', len(extra), flush=True)
    rec, cls = np.concatenate([rec, extra]), np.concatenate([cls, np.full(len(extra), '', dtype=cls.dtype)])
bx, bz, blong, bshort, bang, barea, bh, bfl = rec.T
keep = (blong < 700) & (bshort > 2.2)
rec, cls = rec[keep], cls[keep]
bx, bz, blong, bshort, bang, barea, bh, bfl = rec.T

CELL = 400.0
gx0, gz0 = bx.min() - 4000, bz.min() - 4000
gw, gh = int((bx.max() - gx0) / CELL) + 12, int((bz.max() - gz0) / CELL) + 12
density = np.zeros((gh, gw), np.float32)
np.add.at(density, (((bz - gz0) / CELL).astype(int), ((bx - gx0) / CELL).astype(int)), 1)
def spread(a, r):
    out = np.zeros_like(a)
    for dy in range(-r, r + 1):
        for dx in range(-r, r + 1):
            out += np.roll(np.roll(a, dy, 0), dx, 1)
    return out
around = spread(density, 1)            # buildings in the 1.2 km square around each cell
urban = around >= 14
urban_wide = spread(urban.astype(np.float32), 2) > 0
def grid_at(g, x, z):
    i = np.clip(((z - gz0) / CELL).astype(int), 0, gh - 1); j = np.clip(((x - gx0) / CELL).astype(int), 0, gw - 1)
    return g[i, j]

rng = np.random.default_rng(7)
r1, r2 = rng.random(len(rec)), rng.random(len(rec))
dens = grid_at(around, bx, bz)
storeys = np.where(barea < 45, 1, np.where(barea < 140, 1 + (r1 < 0.3), np.where(barea < 520, 1 + (r1 < 0.72) + (r1 < 0.12), 1 + (r1 < 0.6) + (r1 < 0.25))))
# Town centres are built up: where buildings stand shoulder to shoulder the larger ones are blocks of flats.
centre = (dens > 110) & (barea > 260) & (barea < 2600)
storeys = np.where(centre & (r2 < 0.55), 3 + np.floor(r1 * 6), storeys)
tall = np.isin(cls, ['apartments', 'commercial', 'hotel', 'office', 'hospital', 'government'])
storeys = np.where(tall, np.maximum(storeys, 3 + np.floor(r2 * 6)), storeys)
height = storeys * 3.3 + 0.9
shed = np.isin(cls, ['industrial', 'warehouse', 'retail', 'hangar', 'supermarket']) | ((barea > 2600) & ~tall)
height = np.where(shed, 6.5 + r1 * 5, height)
low = np.isin(cls, ['roof', 'carport', 'shed', 'garage', 'garages', 'hut', 'greenhouse'])
height = np.where(low, 2.8 + r1 * 0.8, height)
height = np.where(bfl > 0, bfl * 3.3 + 0.9, height)
height = np.where(bh > 0, bh, height)
mosque = cls == 'mosque'
height = np.where(mosque & (bh <= 0), np.clip(5.5 + np.sqrt(barea) * 0.16, 6, 16), height)
kind = np.where(mosque, 1, np.where(tall | (storeys >= 4), 2, np.where(shed, 3, np.where(low, 4, 0)))).astype(np.uint8)

# A box drawn round an L or U shaped building is bigger than the building: pull it in.
fill = np.clip(barea / (blong * bshort), 0.2, 1)
pull = np.where(fill < 0.72, np.sqrt(fill / 0.72), 1)
blong, bshort = blong * pull, bshort * pull
ang = np.mod(bang, np.pi)

os.makedirs(os.path.join(OUT, 'bld'), exist_ok=True)
tx, ty = tile_index(bx, bz, 12)
order = np.lexsort((ty, tx)); key = tx[order] * 8192 + ty[order]
cuts = np.flatnonzero(np.diff(key)) + 1
bld_tiles, total = [], 0
for part in np.split(order, cuts):
    x, y = int(tx[part[0]]), int(ty[part[0]]); ox, oz, size = tile_origin(x, y, 12)
    a = np.zeros(len(part), dtype=[('x', '<u2'), ('z', '<u2'), ('l', '<u2'), ('s', '<u2'), ('a', 'u1'), ('h', 'u1'), ('k', 'u1'), ('r', 'u1')])
    a['x'] = np.clip(np.round((bx[part] - ox) / size * 65535), 0, 65535); a['z'] = np.clip(np.round((bz[part] - oz) / size * 65535), 0, 65535)
    a['l'] = np.clip(np.round(blong[part] * 10), 0, 65535); a['s'] = np.clip(np.round(bshort[part] * 10), 0, 65535)
    a['a'] = np.round(ang[part] / np.pi * 256).astype(int) % 256; a['h'] = np.clip(np.round(height[part] * 2), 4, 255)
    a['k'] = kind[part]; a['r'] = (r2[part] * 256).astype(int) % 256
    with open(os.path.join(OUT, 'bld', f'{x}_{y}.bin'), 'wb') as f: f.write(struct.pack('<4sI', b'OOB1', len(part))); f.write(a.tobytes())
    bld_tiles.append(x * 8192 + y); total += len(part)
print('buildings', total, 'tiles', len(bld_tiles), flush=True)

# ---------------------------------------------------------------- roads
CLASSES = {'motorway': 0, 'trunk': 1, 'primary': 2, 'secondary': 3, 'tertiary': 4, 'residential': 5, 'unclassified': 6, 'living_street': 7, 'service': 8, 'track': 8}
AISLE, TAXIWAY, PIER = 9, 10, 11
BAYS_LEFT, BAYS_RIGHT = 8, 16
ROUGH = {'unpaved', 'gravel', 'dirt', 'ground', 'sand', 'compacted', 'earth', 'fine_gravel'}

def first(v, f):
    for e in v or []:
        if e.get('between') is None: return f(e)
    return None

T = pq.read_table(os.path.join(SRC, 'roads.parquet'))
rc = np.array([CLASSES.get(c, -1) for c in T['class'].to_pylist()])
sel = np.flatnonzero(rc >= 0)
print('road segments', len(sel), flush=True)
surf = T['road_surface'].take(sel).to_pylist(); flg = T['road_flags'].take(sel).to_pylist(); sub = T['subclass'].take(sel).to_pylist()
rough = np.array([first(s, lambda e: e['value'] in ROUGH) or False for s in surf]) | (np.array(T['class'].take(sel).to_pylist()) == 'track')
gone = np.array([first(f, lambda e: bool({'is_under_construction', 'is_tunnel', 'is_abandoned'} & set(e['values']))) or False for f in flg])
link = np.array([(s == 'link') or (first(f, lambda e: 'is_link' in e['values']) or False) for s, f in zip(sub, flg)])
geom = shapely.from_wkb(T['geometry'].take(sel).to_numpy(zero_copy_only=False))
rc = rc[sel]
rc[np.array([v == 'parking_aisle' for v in sub])] = AISLE
ok = ~gone & (shapely.get_type_id(geom) == 1)
geom, rc, rough, link = geom[ok], rc[ok], rough[ok], link[ok]
geom = shapely.transform(geom, project)
mid = shapely.get_coordinates(shapely.line_interpolate_point(geom, 0.5, normalized=True))
# Streets only inside Oman; main and district roads for the whole map.
inside = shapely.contains_xy(border, mid[:, 0], mid[:, 1])
ok = (rc <= 4) | inside
geom, rc, rough, link, mid = geom[ok], rc[ok], rough[ok], link[ok], mid[ok]
geom = shapely.simplify(geom, np.where(rc <= 2, 1.2, np.where(rc <= 7, 1.6, 1.0)), preserve_topology=False)
ok = ~shapely.is_empty(geom) & (shapely.length(geom) > 1)
geom, rc, rough, link, mid = geom[ok], rc[ok], rough[ok], link[ok], mid[ok]
lit = np.where(rc <= 2, grid_at(urban_wide, mid[:, 0], mid[:, 1]), grid_at(urban, mid[:, 0], mid[:, 1])) & ~rough
flags = lit.astype(np.uint8) | (rough.astype(np.uint8) << 1) | (link.astype(np.uint8) << 2)

# Taxiways and piers ride along with the main roads.
I = pq.read_table(os.path.join(SRC, 'infra.parquet'))
isub, icls = np.array(I['subtype'].to_pylist()), np.array(I['class'].to_pylist())
igeom = shapely.transform(shapely.from_wkb(I['geometry'].to_numpy(zero_copy_only=False)), project)
itype = shapely.get_type_id(igeom)
isurf = np.array([s or '' for s in I['surface'].to_pylist()])
def extra(mask, code):
    g = shapely.simplify(igeom[mask], 1.0)
    return g, np.full(len(g), code), np.zeros(len(g), np.uint8)
tg, tc, tf = extra((icls == 'taxiway') & (itype == 1), TAXIWAY)
pg, pc_, pf = extra((icls == 'pier') & (itype == 1), PIER)
pin = shapely.contains(border, shapely.centroid(pg)); pg, pc_, pf = pg[pin], pc_[pin], pf[pin]

def write_tiles(folder, zoom, geom, code, flags):
    os.makedirs(os.path.join(OUT, 'roads', folder), exist_ok=True)
    b = shapely.bounds(geom)
    x0, y0 = tile_index(b[:, 0], b[:, 1], zoom); x1, y1 = tile_index(b[:, 2], b[:, 3], zoom)
    bins = {}
    one = (x0 == x1) & (y0 == y1)
    for i in np.flatnonzero(one): bins.setdefault((int(x0[i]), int(y0[i])), []).append((geom[i], code[i], flags[i]))
    for i in np.flatnonzero(~one):
        for x in range(int(x0[i]), int(x1[i]) + 1):
            for y in range(int(y0[i]), int(y1[i]) + 1):
                ox, oz, size = tile_origin(x, y, zoom)
                cut = shapely.clip_by_rect(geom[i], ox, oz, ox + size, oz + size)
                for part in shapely.get_parts(cut):
                    if shapely.get_type_id(part) == 1 and shapely.length(part) > 0.5: bins.setdefault((x, y), []).append((part, code[i], flags[i]))
    names, points = [], 0
    for (x, y), items in bins.items():
        ox, oz, size = tile_origin(x, y, zoom)
        items.sort(key=lambda it: it[1])
        lines = np.array([it[0] for it in items])
        xy, idx = shapely.get_coordinates(lines, return_index=True)
        counts = np.bincount(idx, minlength=len(lines))
        if counts.max() > 65535: raise SystemExit('line too long')
        q = np.clip(np.round((xy - [ox, oz]) / size * 65535), 0, 65535).astype('<u2')
        n = len(lines)
        head = struct.pack('<4sII', b'OOR1', n, len(q))
        body = np.array([it[1] for it in items], np.uint8).tobytes() + np.array([it[2] for it in items], np.uint8).tobytes()
        body += b'\0' * (-(len(head) + len(body)) % 2)
        with open(os.path.join(OUT, 'roads', folder, f'{x}_{y}.bin'), 'wb') as f:
            f.write(head); f.write(body); f.write(counts.astype('<u2').tobytes()); f.write(q.tobytes())
        names.append(x * 8192 + y); points += len(q)
    print('roads', folder, 'tiles', len(names), 'lines', sum(len(v) for v in bins.values()), 'points', points, flush=True)
    return names

main, minor = rc <= 4, rc >= 8
road_a = write_tiles('a', 10, np.concatenate([geom[main], tg, pg]), np.concatenate([rc[main], tc, pc_]), np.concatenate([flags[main], tf, pf]))
road_b = write_tiles('b', 12, geom[~main & ~minor], rc[~main & ~minor], flags[~main & ~minor])

# ---------------------------------------------------------------- car parks
# A car park is a paved area with aisles through it and bays either side of each aisle. The map has
# the areas and many of the aisles; where it has the area alone the aisles are ruled in, a row every
# 16.6 m along the longer side, which is how they are laid out.
P = pq.read_table(os.path.join(SRC, 'parking.parquet'))
pcls = np.array(P['class'].to_pylist())
pgeom = shapely.from_wkb(P['geometry'].to_numpy(zero_copy_only=False))
lots = shapely.transform(pgeom[(pcls == 'parking') & np.isin(shapely.get_type_id(pgeom), [3, 6])], project)
lots = shapely.get_parts(shapely.make_valid(lots)); lots = lots[shapely.get_type_id(lots) == 3]
lots = lots[shapely.contains(border, shapely.centroid(lots)) & (shapely.area(lots) > 60)]
lot_tree = shapely.STRtree(lots)
print('car parks', len(lots), 'hectares', round(float(shapely.area(lots).sum()) / 1e4), flush=True)

# A plain service road that runs inside a car park is an aisle whether or not it is tagged as one.
sg, sf = geom[minor], flags[minor]
sc = rc[minor].copy()
pair = lot_tree.query(sg, predicate='intersects')
inside_len = np.zeros(len(sg)); np.add.at(inside_len, pair[0], shapely.length(shapely.intersection(sg[pair[0]], lots[pair[1]])))
sc[(inside_len > 0.8 * shapely.length(sg)) & ((sf & 2) == 0)] = AISLE
lot_len = np.zeros(len(lots)); np.add.at(lot_len, pair[1], shapely.length(shapely.intersection(sg[pair[0]], lots[pair[1]])))

def pieces(line, most=45.0):
    L = line.length; n = max(1, int(np.ceil(L / most)))
    return [line] if n == 1 else [shapely.ops.substring(line, L * k / n, L * (k + 1) / n) for k in range(n)]
ruled = []
for lot, have in zip(lots, lot_len):
    if lot.area < 380 or have > 0.3 * lot.area / 16.6: continue
    c = shapely.get_coordinates(lot.minimum_rotated_rectangle)
    e0, e1 = c[1] - c[0], c[2] - c[1]
    if np.hypot(*e0) < np.hypot(*e1): e0, e1 = e1, e0
    L, Wd = np.hypot(*e0), np.hypot(*e1)
    if Wd < 11 or L < 14: continue
    u, v, o = e0 / L, e1 / Wd, c[:4].mean(0)
    rows = max(1, int(round(Wd / 16.6))); pitch = Wd / rows
    inner = lot.buffer(-1.5)
    for k in range(rows):
        t = (k + 0.5) * pitch - Wd / 2
        row = shapely.intersection(shapely.LineString([o + v * t - u * L, o + v * t + u * L]), inner)
        for part in shapely.get_parts(row):
            if shapely.get_type_id(part) == 1 and part.length > 9: ruled.append(part)
print('car parks ruled with aisles', len(ruled), flush=True)

aisle = np.flatnonzero(sc == AISLE)
cut = [(piece, sf[i]) for i in aisle for piece in pieces(sg[i])] + [(piece, 0) for line in ruled for piece in pieces(line)]
mapped = sum(len(pieces(sg[i])) for i in aisle)
ag = np.array([c[0] for c in cut]); af = np.array([c[1] for c in cut], np.uint8)
# Bays go on a side of an aisle where there is car park to hold them and no other road in the way.
near_lots = np.unique(shapely.STRtree(geom).query(shapely.buffer(lots, 12), predicate='intersects')[1])
def along(lines, step):
    length = shapely.length(lines); n = np.maximum(1, np.round(length / step).astype(int))
    idx = np.repeat(np.arange(len(lines)), n); k = np.arange(len(idx)) - (np.cumsum(n) - n)[idx]
    return idx, (k + 0.5) * (length[idx] / n[idx]), length
ri, rd, _ = along(geom[near_lots], 3.0)
road_pts = cKDTree(shapely.get_coordinates(shapely.line_interpolate_point(geom[near_lots][ri], rd)))
ai, ad, alen = along(ag, 4.0)
a0 = shapely.get_coordinates(shapely.line_interpolate_point(ag[ai], np.clip(ad - 0.8, 0, alen[ai])))
a1 = shapely.get_coordinates(shapely.line_interpolate_point(ag[ai], np.clip(ad + 0.8, 0, alen[ai])))
d = a1 - a0; d /= np.maximum(np.hypot(d[:, 0], d[:, 1]), 1e-6)[:, None]
left = np.column_stack([d[:, 1], -d[:, 0]])                 # left of travel with north up
for bit, side in ((BAYS_LEFT, 1.0), (BAYS_RIGHT, -1.0)):
    pts = (a0 + a1) / 2 + left * side * 5.7
    on_lot = np.zeros(len(pts), bool); on_lot[lot_tree.query(shapely.points(pts), predicate='within')[0]] = True
    clear = road_pts.query(pts, workers=-1)[0] > 4.7
    share = np.bincount(ai, on_lot & clear, len(ag)) / np.bincount(ai, minlength=len(ag))
    af[share > 0.55] |= bit
keep = np.ones(len(ag), bool); keep[mapped:] = (af[mapped:] & (BAYS_LEFT | BAYS_RIGHT)) != 0
ag, af = ag[keep], af[keep]
print('aisle pieces', len(ag), 'with bays', int(((af & (BAYS_LEFT | BAYS_RIGHT)) != 0).sum()), flush=True)

rest = sc != AISLE
road_c = write_tiles('c', 12, np.concatenate([sg[rest], ag]), np.concatenate([sc[rest], np.full(len(ag), AISLE)]), np.concatenate([sf[rest], af]))

# ---------------------------------------------------------------- painted ground
# Kinds below 10 are grey paint; 10 and up are colour. Within a tile they are drawn in this order.
SQUARE, CARPARK, PARK, FIELD, GRASS, GARDEN, GROVE, SAND, POOL = 3, 4, 10, 11, 12, 13, 14, 15, 16
LAND = {'pedestrian': SQUARE, 'plaza': SQUARE, 'park': PARK, 'village_green': PARK, 'recreation_ground': PARK, 'farmland': FIELD, 'allotments': FIELD,
        'grass': GRASS, 'meadow': GRASS, 'green': GRASS, 'fairway': GRASS, 'tee': GRASS, 'garden': GARDEN, 'flowerbed': GARDEN,
        'orchard': GROVE, 'plant_nursery': GROVE, 'bunker': SAND, 'water_hazard': POOL, 'lateral_water_hazard': POOL}
U = pq.read_table(os.path.join(SRC, 'landuse.parquet'))
ukind = np.array([LAND.get(c, 0) for c in U['class'].to_pylist()])
ugeom = shapely.from_wkb(U['geometry'].take(np.flatnonzero(ukind)).to_numpy(zero_copy_only=False)); ukind = ukind[ukind > 0]
fountains = pgeom[(pcls == 'fountain') & np.isin(shapely.get_type_id(pgeom), [3, 6])]
ground = shapely.transform(np.concatenate([ugeom, fountains]), project); gkind = np.concatenate([ukind, np.full(len(fountains), POOL)])
ground = shapely.make_valid(shapely.simplify(ground, 0.7))
ok = shapely.contains(border, shapely.centroid(ground)) & (shapely.area(ground) > 25)
ground, gkind = np.concatenate([ground[ok], shapely.simplify(lots, 0.5)]), np.concatenate([gkind[ok], np.full(len(lots), CARPARK)])
# The biggest of a kind first, so a lawn inside a park is not painted over by it.
order = np.lexsort((-shapely.area(ground), gkind)); ground, gkind = ground[order], gkind[order]

os.makedirs(os.path.join(OUT, 'area'), exist_ok=True)
b = shapely.bounds(ground)
x0, y0 = tile_index(b[:, 0], b[:, 1], 12); x1, y1 = tile_index(b[:, 2], b[:, 3], 12)
bins = {}
for i in range(len(ground)):
    for x in range(int(x0[i]), int(x1[i]) + 1):
        for y in range(int(y0[i]), int(y1[i]) + 1):
            g = ground[i]
            if x0[i] != x1[i] or y0[i] != y1[i]:
                ox, oz, size = tile_origin(x, y, 12); g = shapely.clip_by_rect(g, ox, oz, ox + size, oz + size)
            for poly in shapely.get_parts(g):
                if shapely.get_type_id(poly) == 3 and poly.area > 4: bins.setdefault((x, y), []).append((poly, gkind[i]))
area_tiles, count = [], 0
for (x, y), items in bins.items():
    ox, oz, size = tile_origin(x, y, 12)
    polys = np.array([it[0] for it in items]); kinds = np.array([it[1] for it in items], np.uint8)
    tri, idx = shapely.get_parts(shapely.constrained_delaunay_triangles(polys), return_index=True)
    if not len(tri): continue
    xy = shapely.get_coordinates(tri).reshape(-1, 4, 2)[:, :3].reshape(-1, 2)
    q = np.clip(np.round((xy - [ox, oz]) / size * 65535), 0, 65535).astype('<u2')
    with open(os.path.join(OUT, 'area', f'{x}_{y}.bin'), 'wb') as f:
        f.write(struct.pack('<4sI', b'OOA2', len(tri))); f.write(q.tobytes()); f.write(kinds[idx].tobytes())
    area_tiles.append(x * 8192 + y); count += len(tri)
print('painted ground: tiles', len(area_tiles), 'triangles', count, flush=True)

# ---------------------------------------------------------------- aprons, quays, runways
tris, kinds = [], []
def add_area(mask, code, inside_only=False):
    for g in igeom[mask]:
        if inside_only and not shapely.contains(border, shapely.centroid(g)): continue
        g = shapely.simplify(g, 0.8)
        for poly in shapely.get_parts(g):
            if shapely.get_type_id(poly) != 3 or poly.area < 30: continue
            for t in shapely.get_parts(shapely.constrained_delaunay_triangles(poly)):
                c = shapely.get_coordinates(t)[:3]
                tris.append(c); kinds.append(code)
add_area((icls == 'apron') & np.isin(itype, [3, 6]), 0)
add_area((icls == 'pier') & (itype == 3), 1, True)
add_area(np.isin(icls, ['runway', 'taxiway']) & (itype == 3), 2)
tris = np.array(tris, np.float32).reshape(-1, 2)
with open(os.path.join(OUT, 'areas.bin'), 'wb') as f:
    f.write(struct.pack('<4sI', b'OOA1', len(tris))); f.write(tris.astype('<f4').tobytes()); f.write(np.repeat(np.array(kinds, np.uint8), 3).tobytes())
print('area triangles', len(kinds), flush=True)

runways = []
for g, s in zip(igeom[(icls == 'runway') & (itype == 1)], isurf[(icls == 'runway') & (itype == 1)]):
    c = shapely.get_coordinates(g); a, b = c[0], c[-1]; length = float(np.hypot(*(b - a)))
    if length < 350: continue
    paved = s not in ROUGH and (s != '' or length > 1500)
    width = 60 if length > 3300 else 45 if length > 1900 else 30 if length > 1000 else 23
    runways.append([round(float(v), 1) for v in (a[0], a[1], b[0], b[1])] + [width, 1 if paved else 0])
print('runways', len(runways))

json.dump({'version': 2, 'roadsA': sorted(road_a), 'roadsB': sorted(road_b), 'roadsC': sorted(road_c), 'buildings': sorted(bld_tiles), 'areas': sorted(area_tiles), 'runways': runways,
           'credit': 'Roads, buildings, car parks, parks and airfields: © OpenStreetMap contributors, Overture Maps Foundation'},
          open(os.path.join(OUT, 'world.json'), 'w'), separators=(',', ':'))
