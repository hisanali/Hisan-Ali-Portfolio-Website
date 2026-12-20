"""Houses for the towns the open map has streets for but no buildings.

Many Omani towns are drawn in OpenStreetMap as a street grid with few or no buildings. This
walks every mapped street and proposes a house on each side every plot-width; a proposal is kept
only where the ESA WorldCover 2021 land-cover map (10 m, from Sentinel satellites) says the ground
at that exact spot is built on, and where no building is mapped nearby. So the houses stand where
buildings really are, on the real streets, but their exact outlines are estimated.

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
si, sd, slen = sample(S, 25.0)
sd = sd + rng.uniform(-4, 4, len(sd))
p0 = shapely.get_coordinates(shapely.line_interpolate_point(S[si], np.clip(sd - 1, 0, slen[si])))
p1 = shapely.get_coordinates(shapely.line_interpolate_point(S[si], np.clip(sd + 1, 0, slen[si])))
d = p1 - p0; dl = np.hypot(d[:, 0], d[:, 1]); ok = dl > 0.5
p0, p1, d, dl = p0[ok], p1[ok], d[ok] / dl[ok, None], dl[ok]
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
    cand.append(np.column_stack([pos, np.where(turn, depth, front), np.where(turn, front, depth), np.where(turn, along + np.pi / 2, along), off]))
cand = np.concatenate(cand)
cand = cand[rng.permutation(len(cand))]
print('proposals', len(cand), flush=True)

# No other road closer than the house's own street.
dist, _ = road_tree.query(cand[:, :2], workers=-1)
cand = cand[dist > cand[:, 5] - 2.5]
print('clear of roads', len(cand), flush=True)

# Not where buildings are already mapped: their neighbourhoods are taken as complete.
B = np.load(os.path.join(SRC, 'buildings.npz'))['rec']
real = cKDTree(B[:, :2])
count = real.query_ball_point(cand[:, :2], 140, return_length=True, workers=-1)
nearest, _ = real.query(cand[:, :2], workers=-1)
cand = cand[(count < 4) & (nearest > 32)]
print('away from mapped buildings', len(cand), flush=True)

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
    return group, block[row[group] - brow[i] * 1024, col[group] - bcol[i] * 1024]
built = np.zeros(len(cand), bool)
done = 0
with ThreadPoolExecutor(12) as pool:
    for group, values in pool.map(read, groups):
        built[group] = values == 50
        done += 1
        if done % 200 == 0: print('  blocks', done, flush=True)
cand = cand[built]
print('on built ground', len(cand), flush=True)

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
