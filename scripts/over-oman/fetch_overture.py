"""Fetch the roads, buildings, airfields, car parks and green spaces of Oman and its neighbours from Overture Maps.

Overture publishes the whole world as GeoParquet on AWS Open Data. This reads the files over
HTTPS range requests and takes only the row groups whose bounding boxes touch the map, so a few
hundred megabytes come down rather than hundreds of gigabytes.

  python3 fetch_overture.py <output-dir>

Writes roads.parquet, buildings.npz, infra.parquet, parking.parquet and landuse.parquet for build_world.py and infill.py.
Data © OpenStreetMap contributors and Overture Maps Foundation (ODbL).
"""
import json, os
import numpy as np, shapely, pyarrow as pa, pyarrow.compute as pc
import io, re, sys, requests, pyarrow.parquet as pq
BASE = 'https://overturemaps-us-west-2.s3.amazonaws.com/'
REL = 'release/2026-12-16.0/'
S = requests.Session()
def ls(prefix):
    out, token = [], None
    while True:
        url = BASE + '?list-type=2&prefix=' + prefix + ('&continuation-token=' + requests.utils.quote(token, safe='') if token else '')
        x = S.get(url, timeout=60).text
        out += [(k, int(s)) for k, s in re.findall(r'<Key>([^<]+)</Key>.*?<Size>(\d+)</Size>', x)]
        m = re.search(r'<NextContinuationToken>([^<]+)</NextContinuationToken>', x)
        if not m: return out
        token = m.group(1)
class Remote(io.RawIOBase):
    def __init__(self, key, size): self.url, self.size, self.pos, self.bytes = BASE + key, size, 0, 0
    def seekable(self): return True
    def readable(self): return True
    def tell(self): return self.pos
    def seek(self, off, whence=0):
        self.pos = off if whence == 0 else self.pos + off if whence == 1 else self.size + off
        return self.pos
    def read(self, n=-1):
        if n < 0: n = self.size - self.pos
        if n == 0 or self.pos >= self.size: return b''
        end = min(self.size, self.pos + n) - 1
        for attempt in range(5):
            try:
                r = S.get(self.url, headers={'Range': f'bytes={self.pos}-{end}'}, timeout=180); r.raise_for_status(); break
            except Exception as e:
                if attempt == 4: raise
        self.pos = end + 1; self.bytes += len(r.content)
        return r.content
    def readinto(self, b):
        d = self.read(len(b)); b[:len(d)] = d; return len(d)
def scan(prefix, box, columns, where=None):
    """Yield pyarrow tables of rows from row groups whose bbox statistics touch box = (w, s, e, n)."""
    w, s, e, n = box
    for key, size in ls(REL + prefix):
        if not key.endswith('.parquet'): continue
        f = Remote(key, size)
        pf = pq.ParquetFile(f, pre_buffer=False)
        md = pf.metadata
        names = [md.schema.column(i).path for i in range(md.num_columns)]
        ix = {p: names.index('bbox.' + p) for p in ('xmin', 'xmax', 'ymin', 'ymax')}
        groups = []
        for g in range(md.num_row_groups):
            rg = md.row_group(g); st = {p: rg.column(i).statistics for p, i in ix.items()}
            if any(v is None or not v.has_min_max for v in st.values()): groups.append(g); continue
            if st['xmin'].min <= e and st['xmax'].max >= w and st['ymin'].min <= n and st['ymax'].max >= s: groups.append(g)
        if groups:
            print(f'  {key.split("/")[-1][:40]} groups {len(groups)}/{md.num_row_groups}', file=sys.stderr, flush=True)
        for g in groups:
            yield pf.read_row_group(g, columns=columns)

OUT = sys.argv[1]
HERE = os.path.dirname(os.path.abspath(__file__))
BOX = (51.9, 16.2, 60.2, 26.8)
LAT0 = 21.5; C = 40075016.686; SCALE = np.cos(np.radians(LAT0)); U0 = (56 + 180) / 360
def lat_to_v(lat): return (1 - np.arcsinh(np.tan(np.radians(lat))) / np.pi) / 2
V0 = lat_to_v(LAT0)
def lon_to_x(lon): return ((np.asarray(lon) + 180) / 360 - U0) * C * SCALE
def lat_to_z(lat): return (lat_to_v(np.asarray(lat)) - V0) * C * SCALE

def in_box(b):
    return pc.and_(pc.and_(pc.less_equal(pc.struct_field(b, 'xmin'), BOX[2]), pc.greater_equal(pc.struct_field(b, 'xmax'), BOX[0])),
                   pc.and_(pc.less_equal(pc.struct_field(b, 'ymin'), BOX[3]), pc.greater_equal(pc.struct_field(b, 'ymax'), BOX[1])))

def roads():
    keep = ['motorway', 'trunk', 'primary', 'secondary', 'tertiary', 'residential', 'unclassified', 'living_street', 'service', 'track']
    out = []
    for t in scan('theme=transportation/type=segment/', BOX, ['geometry', 'subtype', 'class', 'subclass', 'bbox', 'road_surface', 'road_flags', 'level_rules']):
        t = t.filter(pc.and_(pc.and_(pc.equal(t['subtype'], 'road'), pc.is_in(t['class'], pa.array(keep))), in_box(t['bbox'])))
        if t.num_rows: out.append(t.select(['geometry', 'class', 'subclass', 'road_surface', 'road_flags', 'level_rules']))
    pq.write_table(pa.concat_tables(out), os.path.join(OUT, 'roads.parquet'), compression='zstd')

def buildings():
    # Each building is kept as the tightest box round its outline: centre, long side, short side, turn, true area, height, floors.
    border = shapely.geometry.shape(json.load(open(os.path.join(HERE, 'oman-border.geojson')))).buffer(0.04)
    shapely.prepare(border)
    cols = []
    for t in scan('theme=buildings/type=building/', (51.9, 16.4, 60.1, 26.7), ['geometry', 'height', 'num_floors', 'class', 'bbox']):
        b = t['bbox']
        cx = (pc.struct_field(b, 'xmin').to_numpy() + pc.struct_field(b, 'xmax').to_numpy()) / 2
        cy = (pc.struct_field(b, 'ymin').to_numpy() + pc.struct_field(b, 'ymax').to_numpy()) / 2
        m = shapely.contains_xy(border, cx.astype(float), cy.astype(float))
        if not m.any(): continue
        t = t.filter(m)
        g = shapely.from_wkb(t['geometry'].to_numpy(zero_copy_only=False))
        g = shapely.transform(g, lambda c: np.column_stack([lon_to_x(c[:, 0]), lat_to_z(c[:, 1])]))
        area = shapely.area(g)
        env = shapely.oriented_envelope(g)
        ok = (shapely.get_type_id(env) == 3) & (area > 12)
        ring = shapely.get_coordinates(shapely.get_exterior_ring(env[ok])).reshape(-1, 5, 2)
        a, b2, c2 = ring[:, 0], ring[:, 1], ring[:, 2]
        e1, e2 = b2 - a, c2 - b2
        l1, l2 = np.hypot(e1[:, 0], e1[:, 1]), np.hypot(e2[:, 0], e2[:, 1])
        ang = np.where(l1 >= l2, np.arctan2(e1[:, 1], e1[:, 0]), np.arctan2(e2[:, 1], e2[:, 0]))
        ctr = (a + c2) / 2
        h = t['height'].to_numpy(zero_copy_only=False).astype(float)[ok]; fl = t['num_floors'].to_numpy(zero_copy_only=False).astype(float)[ok]
        cls = np.array([c or '' for c in t['class'].to_pylist()])[ok]
        cols.append((np.column_stack([ctr[:, 0], ctr[:, 1], np.maximum(l1, l2), np.minimum(l1, l2), ang, area[ok], np.nan_to_num(h, nan=-1), np.nan_to_num(fl, nan=-1)]), cls))
    np.savez_compressed(os.path.join(OUT, 'buildings.npz'), rec=np.concatenate([c[0] for c in cols]), cls=np.concatenate([c[1] for c in cols]))

def infrastructure():
    out = []
    for t in scan('theme=base/type=infrastructure/', BOX, ['geometry', 'subtype', 'class', 'names', 'bbox', 'surface']):
        t = t.filter(pc.and_(in_box(t['bbox']), pc.is_in(t['subtype'], pa.array(['airport', 'bridge', 'tower', 'pier', 'power', 'communication']))))
        if t.num_rows: out.append(t.drop_columns(['bbox']))
    pq.write_table(pa.concat_tables(out), os.path.join(OUT, 'infra.parquet'), compression='zstd')

def ground():
    # Car parks, aprons and fountains, then every mapped land use: parks, lawns, gardens, groves, fields, squares.
    out = []
    kinds = pa.array(['parking', 'parking_space', 'airport_gate', 'apron', 'helipad', 'toll_booth', 'fountain', 'pedestrian_crossing'])
    for t in scan('theme=base/type=infrastructure/', BOX, ['geometry', 'subtype', 'class', 'bbox']):
        t = t.filter(pc.and_(in_box(t['bbox']), pc.fill_null(pc.is_in(t['class'], kinds), False)))
        if t.num_rows: out.append(t.drop_columns(['bbox']))
    pq.write_table(pa.concat_tables(out), os.path.join(OUT, 'parking.parquet'), compression='zstd')
    out = []
    for t in scan('theme=base/type=land_use/', BOX, ['geometry', 'subtype', 'class', 'bbox']):
        t = t.filter(in_box(t['bbox']))
        if t.num_rows: out.append(t.drop_columns(['bbox']))
    pq.write_table(pa.concat_tables(out), os.path.join(OUT, 'landuse.parquet'), compression='zstd')

if __name__ == '__main__':
    os.makedirs(OUT, exist_ok=True)
    roads(); buildings(); infrastructure(); ground()
