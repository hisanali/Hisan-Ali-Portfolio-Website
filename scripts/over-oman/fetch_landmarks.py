#!/usr/bin/env python3
"""Fetch the outlines build_landmarks.py works from, out of the Overture Maps release on S3.

    fetch_landmarks.py <output-dir>

Writes two files:
  named.parquet   every building in the region that has a name, a telling class or real height
  sites.parquet   every building round each of the hand-picked places in landmark_sites.json

Only the parts of the release that touch the region are read (HTTPS range requests), so this takes minutes.
Needs: pyarrow, requests, numpy.
"""
import io, os, re, sys, json
import numpy as np, requests, pyarrow as pa, pyarrow.parquet as pq, pyarrow.compute as pc

OUT = sys.argv[1]
HERE = os.path.dirname(os.path.abspath(__file__))
BASE = 'https://overturemaps-us-west-2.s3.amazonaws.com/'
REL = 'release/2026-12-16.0/theme=buildings/type=building/'
BOX = (51.9, 16.4, 60.1, 26.7)
COLUMNS = ['geometry', 'names', 'class', 'subtype', 'height', 'num_floors', 'roof_shape', 'bbox']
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
    """A file on S3 read a range at a time."""
    def __init__(self, key, size): self.url, self.size, self.pos = BASE + key, size, 0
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
            except Exception:
                if attempt == 4: raise
        self.pos = end + 1
        return r.content
    def readinto(self, b):
        d = self.read(len(b)); b[:len(d)] = d; return len(d)

sites = json.load(open(os.path.join(HERE, 'landmark_sites.json')))
boxes = []
for s in sites:
    dlat = s['r'] / 111000; dlon = dlat / np.cos(np.radians(s['lat']))
    boxes.append((s['lon'] - dlon, s['lat'] - dlat, s['lon'] + dlon, s['lat'] + dlat))

named, near = [], []
for key, size in ls(REL):
    if not key.endswith('.parquet'): continue
    pf = pq.ParquetFile(Remote(key, size), pre_buffer=False); md = pf.metadata
    names = [md.schema.column(i).path for i in range(md.num_columns)]
    ix = {p: names.index('bbox.' + p) for p in ('xmin', 'xmax', 'ymin', 'ymax')}
    for g in range(md.num_row_groups):
        rg = md.row_group(g); st = {p: rg.column(i).statistics for p, i in ix.items()}
        if not (st['xmin'].min <= BOX[2] and st['xmax'].max >= BOX[0] and st['ymin'].min <= BOX[3] and st['ymax'].max >= BOX[1]): continue
        t = pf.read_row_group(g, columns=COLUMNS)
        b = t['bbox']; x0, x1, y0, y1 = (pc.struct_field(b, p).to_numpy() for p in ('xmin', 'xmax', 'ymin', 'ymax'))
        inside = (x0 <= BOX[2]) & (x1 >= BOX[0]) & (y0 <= BOX[3]) & (y1 >= BOX[1])
        has_name = pc.is_valid(pc.struct_field(t['names'], 'primary')).to_numpy(zero_copy_only=False)
        special = pc.fill_null(pc.is_in(t['class'], pa.array(['mosque', 'religious', 'stadium', 'transportation', 'hangar', 'grandstand', 'public', 'government', 'hotel'])), False).to_numpy(zero_copy_only=False)
        tall = pc.fill_null(pc.greater(t['height'], 25), False).to_numpy(zero_copy_only=False)
        keep = inside & (has_name | special | tall)
        if keep.any(): named.append(t.filter(keep).drop_columns(['bbox']))
        site = np.full(t.num_rows, -1)
        for k, (w, s, e, n) in enumerate(boxes): site[(x0 <= e) & (x1 >= w) & (y0 <= n) & (y1 >= s)] = k
        if (site >= 0).any():
            m = site >= 0
            near.append(t.filter(m).drop_columns(['bbox', 'subtype']).append_column('site', pa.array([sites[k]['id'] for k in site[m]])))
        print(key.split('/')[-1][:24], 'group', g, 'named', sum(x.num_rows for x in named), 'near sites', sum(x.num_rows for x in near), file=sys.stderr, flush=True)

os.makedirs(OUT, exist_ok=True)
pq.write_table(pa.concat_tables(named), os.path.join(OUT, 'named.parquet'), compression='zstd')
pq.write_table(pa.concat_tables(near), os.path.join(OUT, 'sites.parquet'), compression='zstd')
print('named', sum(x.num_rows for x in named), 'near sites', sum(x.num_rows for x in near))
