"""Houses for the towns the open map has streets for but no buildings.

Many Omani towns are drawn in OpenStreetMap as a street grid with few or no buildings. This
walks every mapped street and proposes a house on each side every plot-width; a proposal is kept
only where the ESA WorldCover 2021 land-cover map (10 m, from Sentinel satellites) says the ground
at that spot and around it is built on, and where no building is mapped nearby. So the houses stand
where buildings really are, on the real streets, but their exact outlines are estimated.

The land-cover map calls tarmac "built" as well, so a proposal is also thrown out when it falls on
a car park, an airport, a park, a pitch or a graveyard, or on a patch of ground that roads close in
on every side and that is round (a roundabout), narrow (a central reservation) or simply too small.

  python3 infill.py <input-dir> [cache-dir]      writes <input-dir>/infill.npz
"""
import json, os, sys
from concurrent.futures import ThreadPoolExecutor
import numpy as np, shapely, pyarrow.parquet as pq
from scipy.spatial import cKDTree

SRC = sys.argv[1]
CACHE = sys.argv[2] if len(sys.argv) > 2 else os.path.join(SRC, 'worldcover')
HERE = os.path.dirname(os.path.abspath(__file__))
os.makedirs(CACHE, exist_ok=True)

LAT0 = 21.5; C = 40075016.686; SCALE = np.cos(np.radians(LAT0)); U0 = (56 + 180) / 360; W = C * SCALE
def lat_to_v(lat): return (1 - np.arcsinh(np.tan(np.radians(lat))) / np.pi) / 2
V0 = lat_to_v(LAT0)
def project(c): return np.column_stack([((c[:, 0] + 180) / 360 - U0) * W, (lat_to_v(c[:, 1]) - V0) * W])
def unproject(x, z): return (x / W + U0) * 360 - 180, np.degrees(np.arctan(np.sinh(np.pi * (1 - 2 * (z / W + V0)))))

border = shapely.transform(shapely.geometry.shape(json.load(open(os.path.join(HERE, 'oman-border.geojson')))), project)
shapely.prepare(border)
rng = np.random.default_rng(11)

# ---- streets
T = pq.read_table(os.path.join(SRC, 'roads.parquet'), columns=['geometry', 'class', 'road_surface'])
cls = np.array(T['class'].to_pylist())
geom = shapely.transform(shapely.from_wkb(T['geometry'].to_numpy(zero_copy_only=False)), project)
line = shapely.get_type_id(geom) == 1
drivable = line & np.isin(cls, ['motorway', 'trunk', 'primary', 'secondary', 'tertiary', 'residential', 'unclassified', 'living_street', 'service'])
street = line & np.isin(cls, ['residential', 'living_street', 'unclassified', 'tertiary'])
mid = shapely.get_coordinates(shapely.line_interpolate_point(geom, 0.5, normalized=True))
street &= shapely.contains_xy(border, mid[:, 0], mid[:, 1])
print('streets', int(street.sum()), flush=True)

# Every road as a cloud of points 7 m apart, to keep houses off the tarmac.
def sample(lines, step):
    length = shapely.length(lines)
    n = np.maximum(1, np.floor(length / step).astype(int))
    idx = np.repeat(np.arange(len(lines)), n)
    first = np.cumsum(n) - n
    k = np.arange(len(idx)) - first[idx]
    d = (k + 0.5) * (length[idx] / n[idx])
    return idx, d, length
near_box = shapely.box(*shapely.bounds(border.buffer(3000)))
keep = drivable & shapely.intersects(near_box, geom)
ri, rd, _ = sample(geom[keep], 7.0)
road_tree = cKDTree(shapely.get_coordinates(shapely.line_interpolate_point(geom[keep][ri], rd)))
print('road points', road_tree.n, flush=True)

# ---- proposals
S = geom[street]
homely = np.isin(cls[street], ['residential', 'living_street'])
si, sd, slen = sample(S, 25.0)
sd = sd + rng.uniform(-4, 4, len(sd))
p0 = shapely.get_coordinates(shapely.line_interpolate_point(S[si], np.clip(sd - 1, 0, slen[si])))
p1 = shapely.get_coordinates(shapely.line_interpolate_point(S[si], np.clip(sd + 1, 0, slen[si])))
d = p1 - p0; dl = np.hypot(d[:, 0], d[:, 1]); ok = dl > 0.5
p0, p1, d, dl, own = p0[ok], p1[ok], d[ok] / dl[ok, None], dl[ok], homely[si][ok]
c = (p0 + p1) / 2
normal = np.column_stack([d[:, 1], -d[:, 0]])
cand = []
for side in (1, -1):
    n = len(c)
    front = rng.uniform(11, 18, n); depth = rng.uniform(10, 15.5, n); back = rng.uniform(7.5, 12.5, n)
    off = 3.2 + back + depth / 2
    pos = c + normal * (side * off)[:, None]
    turn = rng.random(n) < 0.3                      # some houses stand end-on to the street
    along = np.arctan2(d[:, 1], d[:, 0]) + rng.normal(0, 0.035, n)
    cand.append(np.column_stack([pos, np.where(turn, depth, front), np.where(turn, front, depth), np.where(turn, along + np.pi / 2, along), off, own]))
cand = np.concatenate(cand)
cand = cand[rng.permutation(len(cand))]
print('proposals', len(cand), flush=True)

# No other road closer than the house's own street.
dist, _ = road_tree.query(cand[:, :2], workers=-1)
cand = cand[dist > cand[:, 5] - 2.5]
print('clear of roads', len(cand), flush=True)

# A through road has houses along it only where it passes housing: the roads round an airport, a port
# or a factory are the same class of road as a village street, and it is the side streets that tell them apart.
hi, hd, _ = sample(S[homely], 7.0)
side_streets = cKDTree(shapely.get_coordinates(shapely.line_interpolate_point(S[homely][hi], hd)))
cand = cand[(cand[:, 6] > 0) | (side_streets.query_ball_point(cand[:, :2], 150, return_length=True, workers=-1) >= 8)]
print('among housing', len(cand), flush=True)

# Not where buildings are already mapped: their neighbourhoods are taken as complete.
B = np.load(os.path.join(SRC, 'buildings.npz'))['rec']
real = cKDTree(B[:, :2])
count = real.query_ball_point(cand[:, :2], 140, return_length=True, workers=-1)
nearest, _ = real.query(cand[:, :2], workers=-1)
cand = cand[(count < 4) & (nearest > 32)]
print('away from mapped buildings', len(cand), flush=True)

# ---- not on a car park, an airfield, a park or anything else the map says is not housing
def polygons(name, keep=None):
    t = pq.read_table(os.path.join(SRC, name))
    g = shapely.from_wkb(t['geometry'].to_numpy(zero_copy_only=False))
    ok = np.isin(shapely.get_type_id(g), [3, 6])
    if keep is not None: ok &= keep(np.array([c or '' for c in t['class'].to_pylist()]))
    return shapely.transform(g[ok], project)
NO_HOUSES = ['grass', 'orchard', 'garden', 'pitch', 'park', 'bunker', 'tee', 'meadow', 'green', 'pedestrian', 'plaza', 'playground', 'fairway', 'rough',
             'quarry', 'track', 'cemetery', 'grave_yard', 'flowerbed', 'aquaculture', 'stadium', 'plant_nursery', 'golf_course', 'water_hazard',
             'lateral_water_hazard', 'landfill', 'range', 'marina', 'recreation_ground', 'railway', 'village_green', 'airfield', 'allotments',
             'driving_range', 'dog_park', 'salt_pond', 'zoo', 'water_park', 'schoolyard', 'works', 'school', 'kindergarten', 'college', 'university',
             'hospital', 'religious', 'military', 'barracks', 'base', 'naval_base']
closed = [polygons('parking.parquet', lambda c: np.isin(c, ['parking', 'parking_space', 'apron', 'helipad'])),
          polygons('infra.parquet', lambda c: np.char.endswith(c, 'airport') | np.isin(c, ['apron', 'runway', 'taxiway', 'heliport'])),
          polygons('landuse.parquet', lambda c: np.isin(c, NO_HOUSES))]
closed = np.concatenate(closed)
# A big airport's roads, car parks and cargo sheds lie outside its fence: keep clear of those too.
closed = shapely.buffer(closed, 4.0)
fields = polygons('infra.parquet', lambda c: np.char.endswith(c, 'airport'))
closed = np.concatenate([closed, shapely.buffer(fields[shapely.area(fields) > 1.5e6], 450.0)])
hit = shapely.STRtree(closed).query(shapely.points(cand[:, :2]), predicate='within')[0]
off_limits = np.zeros(len(cand), bool); off_limits[hit] = True
cand = cand[~off_limits]
print('off car parks, airfields and parks', len(cand), flush=True)

# ---- is the ground there built on?
lon, lat = unproject(cand[:, 0], cand[:, 1])
tlon, tlat = np.floor(lon / 3).astype(int) * 3, np.floor(lat / 3).astype(int) * 3
col = np.clip(((lon - tlon) * 12000).astype(int), 0, 35999); row = np.clip(((tlat + 3 - lat) * 12000).astype(int), 0, 35999)
bcol, brow = col // 1024, row // 1024
key = ((tlat + 90) * 400 + (tlon + 180)) * 10000 + brow * 100 + bcol
order = np.argsort(key, kind='stable'); cuts = np.flatnonzero(np.diff(key[order])) + 1
groups = np.split(order, cuts)
print('land-cover blocks to read', len(groups), flush=True)

import rasterio
from rasterio.windows import Window
URL = 'https://esa-worldcover.s3.eu-central-1.amazonaws.com/v200/2021/map/ESA_WorldCover_10m_2021_v200_N{lat:02d}E{lon:03d}_Map.tif'
def read(group):
    i = group[0]
    name = os.path.join(CACHE, f'N{tlat[i]:02d}E{tlon[i]:03d}_{brow[i]}_{bcol[i]}.npy')
    if os.path.exists(name): block = np.load(name)
    else:
        with rasterio.Env(GDAL_DISABLE_READDIR_ON_OPEN='EMPTY_DIR', CPL_VSIL_CURL_ALLOWED_EXTENSIONS='.tif', GDAL_HTTP_MAX_RETRY='5', GDAL_HTTP_RETRY_DELAY='2'):
            with rasterio.open(URL.format(lat=tlat[i], lon=tlon[i])) as src:
                block = src.read(1, window=Window(int(bcol[i]) * 1024, int(brow[i]) * 1024, 1024, 1024), boundless=True, fill_value=0)
        np.save(name, block)
    # The spot itself, and most of the 30 m square around it.
    r, c = row[group] - brow[i] * 1024, col[group] - bcol[i] * 1024
    on = block == 50
    around = sum(on[np.clip(r + dr, 0, 1023), np.clip(c + dc, 0, 1023)] for dr in (-1, 0, 1) for dc in (-1, 0, 1))
    return group, on[r, c] & (around >= 6)
built = np.zeros(len(cand), bool)
done = 0
with ThreadPoolExecutor(12) as pool:
    for group, values in pool.map(read, groups):
        built[group] = values
        done += 1
        if done % 200 == 0: print('  blocks', done, flush=True)
cand = cand[built]
print('on built ground', len(cand), flush=True)

# ---- not on a traffic island
# Cut the road map into the patches of ground the roads enclose. A house needs a patch that is big
# enough, wide enough for a row of plots, and not round.
lines = geom[keep]
net = shapely.STRtree(lines)
CELL, MARGIN = 1500.0, 500.0
ci, cj = np.floor(cand[:, 0] / CELL).astype(int), np.floor(cand[:, 1] / CELL).astype(int)
order = np.lexsort((cj, ci)); cuts = np.flatnonzero(np.diff(ci[order] * 100000 + cj[order])) + 1
island = np.zeros(len(cand), bool)
done = 0
for part in np.split(order, cuts):
    x0, z0 = ci[part[0]] * CELL - MARGIN, cj[part[0]] * CELL - MARGIN
    box = (x0, z0, x0 + CELL + 2 * MARGIN, z0 + CELL + 2 * MARGIN)
    near = net.query(shapely.box(*box))
    if len(near) < 2: continue
    faces = shapely.get_parts(shapely.polygonize([shapely.unary_union(shapely.clip_by_rect(lines[near], *box))]))
    if not len(faces): continue
    area = shapely.area(faces)
    faces, area = faces[area < 90000], area[area < 90000]
    if not len(faces): continue
    round_ = 4 * np.pi * area / shapely.length(faces) ** 2
    width = 2 * shapely.length(shapely.maximum_inscribed_circle(faces))
    bad = faces[(area < 1800) | (width < 34) | (round_ > 0.86)]
    if not len(bad): continue
    hit = shapely.STRtree(bad).query(shapely.points(cand[part, :2]), predicate='within')[0]
    island[part[hit]] = True
    done += 1
    if done % 500 == 0: print('  squares', done, flush=True)
cand = cand[~island]
print('off traffic islands', len(cand), flush=True)

# ---- no two houses on the same plot: first come, first kept
alive = np.ones(len(cand), bool)
pairs = cKDTree(cand[:, :2]).query_pairs(19.0, output_type='ndarray')
pairs = pairs[np.lexsort((pairs[:, 1], pairs[:, 0]))]
for a, b in pairs:
    if alive[a] and alive[b]: alive[b] = False
cand = cand[alive]
print('houses', len(cand), flush=True)

rec = np.column_stack([cand[:, 0], cand[:, 1], np.maximum(cand[:, 2], cand[:, 3]), np.minimum(cand[:, 2], cand[:, 3]),
                       np.where(cand[:, 2] >= cand[:, 3], cand[:, 4], cand[:, 4] + np.pi / 2), cand[:, 2] * cand[:, 3], np.full(len(cand), -1.0), np.full(len(cand), -1.0)])
np.savez_compressed(os.path.join(SRC, 'infill.npz'), rec=rec)
