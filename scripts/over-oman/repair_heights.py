"""Repair faulty patches in the Over Oman height tiles.

The Terrarium elevation tiles carry stray faults: needle peaks hundreds of metres tall on flat
ground, blocks of land standing in the sea, canyons filled in where the radar saw nothing. Each
zoom level has its own. This pass checks every height tile against an independent survey, the
Copernicus DEM (GLO-90, and GLO-30 for the finest tiles), and where the two disagree by more than
the ground itself varies nearby, takes the Copernicus height for that patch, feathered at the edges.

    python3 repair_heights.py <over-oman/data/v1> [fix-name]

Reads   h/{z}/{x}/{y}.webp and manifest.json
Writes  <fix-name>/{z}/{x}/{y}.webp for the tiles that change, and <fix-name>/index.json listing them.
Published data is cached for a year, so a new repair goes under a new name (h2, h3, ...).

Copernicus DEM: (c) DLR e.V. 2010-2014 and (c) Airbus Defence and Space GmbH 2014-2018, provided
under COPERNICUS by the European Union and ESA; all rights reserved.
"""
import functools
import json
import math
import os
import sys
import urllib.error
import urllib.request
from concurrent.futures import ThreadPoolExecutor

import numpy as np
import rasterio
from PIL import Image
from scipy import ndimage

DATA = sys.argv[1]
NAME = sys.argv[2] if len(sys.argv) > 2 else 'h2'
CACHE = os.environ.get('OVER_OMAN_CACHE', '/tmp/over-oman-cache')
COP = {90: ('copernicus-dem-90m', 30, 1200), 30: ('copernicus-dem-30m', 10, 3600)}
MARGIN = 16                    # vertices of neighbouring tiles taken in, so edges come out the same from both sides
CORE, GROW, NEAR = 60.0, 20.0, 15.0

manifest = json.load(open(os.path.join(DATA, 'manifest.json')))
HAVE = {int(z): {(x, y) for x, y, c in v} for z, v in manifest['nodes'].items()}


# ---------- Copernicus ----------

def cell_path(res, lat, lon):
    return os.path.join(CACHE, 'cop%d' % res, 'N%02dE%03d.tif' % (lat, lon))


def fetch_cell(job):
    res, lat, lon = job
    p = cell_path(res, lat, lon)
    if os.path.exists(p) or os.path.exists(p + '.none'):
        return
    os.makedirs(os.path.dirname(p), exist_ok=True)
    bucket, code, _ = COP[res]
    n = 'Copernicus_DSM_COG_%d_N%02d_00_E%03d_00_DEM' % (code, lat, lon)
    last = None
    for _ in range(5):
        try:
            d = urllib.request.urlopen('https://%s.s3.amazonaws.com/%s/%s.tif' % (bucket, n, n), timeout=180).read()
            with open(p + '.part', 'wb') as f:
                f.write(d)
            os.replace(p + '.part', p)
            return
        except urllib.error.HTTPError as e:
            if e.code in (403, 404):               # open sea: no cell
                open(p + '.none', 'w').close()
                return
            last = e
        except Exception as e:
            last = e
    raise RuntimeError('fetch failed %s: %s' % (n, last))


@functools.lru_cache(maxsize=24)
def cell(res, lat, lon):
    p = cell_path(res, lat, lon)
    fetch_cell((res, lat, lon))
    ppd = COP[res][2]
    if not os.path.exists(p):
        return np.zeros((ppd, ppd), np.float32)
    a = rasterio.open(p).read(1).astype(np.float32)
    assert a.shape == (ppd, ppd), (p, a.shape)
    return np.maximum(a, 0.0)


def survey(res, z, lon, lat):
    """Copernicus height at the given vertex longitudes and latitudes (1-D each), as a grid."""
    ppd = COP[res][2]
    metres = 40075016.0 * math.cos(math.radians(21.5)) / (256 << z)          # one vertex step
    n = max(1, int(round(2 * metres / (111320.0 / ppd))))                     # a vertex is the mean of 2x2 samples
    pad = n + 2
    w, e, s, t = lon.min(), lon.max(), lat.min(), lat.max()
    c0, c1 = int(math.floor(w * ppd)) - pad, int(math.ceil(e * ppd)) + pad    # sample (r, c) sits at lat r/ppd down from the top, lon c/ppd
    r0, r1 = int(math.floor(-t * ppd)) - pad, int(math.ceil(-s * ppd)) + pad
    a = np.zeros((r1 - r0 + 1, c1 - c0 + 1), np.float32)
    for la in range(int(math.floor(-r1 / ppd)) - 1, int(math.floor(-r0 / ppd)) + 1):
        for lo in range(int(math.floor(c0 / ppd)), int(math.floor(c1 / ppd)) + 1):
            # cell N(la) E(lo): rows are latitudes la+1 down to la+1/ppd, columns longitudes lo to lo+1-1/ppd
            R0, C0 = -(la + 1) * ppd, lo * ppd
            ra, rb = max(r0, R0), min(r1, R0 + ppd - 1)
            ca, cb = max(c0, C0), min(c1, C0 + ppd - 1)
            if ra > rb or ca > cb:
                continue
            a[ra - r0:rb - r0 + 1, ca - c0:cb - c0 + 1] = cell(res, la, lo)[ra - R0:rb - R0 + 1, ca - C0:cb - C0 + 1]
    if n > 1:
        a = ndimage.uniform_filter(a, n)
    yy, xx = np.meshgrid(-lat * ppd - r0, lon * ppd - c0, indexing='ij')
    return ndimage.map_coordinates(a, [yy, xx], order=1, mode='nearest')


# ---------- our tiles ----------

@functools.lru_cache(maxsize=64)
def ours(z, x, y):
    a = np.asarray(Image.open(os.path.join(DATA, 'h', str(z), str(x), '%d.webp' % y)).convert('RGB')).astype(np.int32)
    return ((a[..., 0] << 8) | a[..., 1]) * 0.5, a[..., 2] / 255.0


def around(z, x, y):
    """Heights, water share and known-mask on the tile's vertex grid widened by MARGIN, with the
    survey on the same grid. Vertex k of tile x sits at global index 256 x + k - 1."""
    n = 259 + 2 * MARGIN
    h = np.zeros((n, n)); wf = np.ones((n, n)); known = np.zeros((n, n), bool)
    for dy in (-1, 0, 1):
        for dx in (-1, 0, 1):
            if (dx or dy) and (x + dx, y + dy) in HAVE[z]:
                paste(h, wf, known, z, x + dx, y + dy, dx, dy)
    paste(h, wf, known, z, x, y, 0, 0)
    g = np.arange(n) - MARGIN - 1
    lon = (x + g / 256.0) / (1 << z) * 360.0 - 180.0
    lat = np.degrees(np.arctan(np.sinh(np.pi * (1.0 - 2.0 * (y + g / 256.0) / (1 << z)))))
    return h, wf, known, survey(30 if z >= 12 else 90, z, lon, lat), lon, lat


def paste(h, wf, known, z, x, y, dx, dy):
    th, tw = ours(z, x, y)
    n = h.shape[0]
    ox, oy = MARGIN + dx * 256, MARGIN + dy * 256
    a0, a1 = max(ox, 0), min(ox + 259, n)
    b0, b1 = max(oy, 0), min(oy + 259, n)
    h[b0:b1, a0:a1] = th[b0 - oy:b1 - oy, a0 - ox:a1 - ox]
    wf[b0:b1, a0:a1] = tw[b0 - oy:b1 - oy, a0 - ox:a1 - ox]
    known[b0:b1, a0:a1] = True


def judge(z, x, y):
    h, wf, known, C, lon, lat = around(z, x, y)
    w = 7 if z >= 12 else 5
    relief = ndimage.maximum_filter(C, w) - ndimage.minimum_filter(C, w)
    # Water is stored at height zero; a half-water vertex that kept its height is still ground.
    water = (wf > 0.5) & (h <= 0.0)
    d = np.where(water | ~known, 0.0, h - C)
    return h, wf, C, relief, d, lon, lat, ~water


# One mark per faulty spot, shared by every zoom level so they all agree on where the faults are.
FLAG_PPD = 600
FLAG_W, FLAG_S = 50.0, 15.0
flags = np.zeros((int(13 * FLAG_PPD), int(12 * FLAG_PPD)), bool)


def flag_index(lon, lat):
    c = np.clip(np.round((lon - FLAG_W) * FLAG_PPD).astype(int), 0, flags.shape[1] - 1)
    r = np.clip(np.round((FLAG_S + 13 - lat) * FLAG_PPD).astype(int), 0, flags.shape[0] - 1)
    return r, c


def find(key):
    z, x, y = key
    h, wf, C, relief, d, lon, lat, land = judge(z, x, y)
    core = np.abs(d) > np.maximum(CORE, relief)
    core = core[MARGIN:-MARGIN, MARGIN:-MARGIN]
    if not core.any():
        return key, None
    jj, ii = np.nonzero(core)
    return key, (lon[MARGIN:-MARGIN][ii], lat[MARGIN:-MARGIN][jj])


def mend(key):
    z, x, y = key
    h, wf, C, relief, d, lon, lat, land = judge(z, x, y)
    r, c = flag_index(lon, lat)
    near = flags[np.ix_(r, c)]
    core = (np.abs(d) > np.maximum(CORE, relief)) | (near & (np.abs(d) > np.maximum(NEAR, 0.3 * relief)))
    if not core.any():
        return key, 0
    grow = core | (ndimage.binary_dilation(core, iterations=3) & (np.abs(d) > np.maximum(GROW, 0.35 * relief)))
    k = np.clip(ndimage.gaussian_filter(grow.astype(np.float64), 1.5) * 2.2, 0.0, 1.0)
    k[grow] = 1.0
    out = np.where(land, h + k * (C - h), 0.0)
    sea = grow & land & (C < 0.5)                    # land that the survey says is open water
    wf = np.where(sea, 1.0, wf)
    out[sea] = 0.0
    s = slice(MARGIN, -MARGIN)
    code = np.clip(np.round(out[s, s] * 2.0), 0, 16383).astype(np.uint16)
    old_h, old_w = ours(z, x, y)
    old = np.round(old_h * 2.0).astype(np.uint16)
    blue = np.where(sea[s, s], 255, np.round(old_w * 255)).astype(np.uint8)
    changed = int(np.count_nonzero((code != old) | sea[s, s]))
    if not changed:
        return key, 0
    img = np.dstack([(code >> 8).astype(np.uint8), (code & 255).astype(np.uint8), blue])
    p = os.path.join(DATA, NAME, str(z), str(x))
    os.makedirs(p, exist_ok=True)
    Image.fromarray(img, 'RGB').save(os.path.join(p, '%d.webp' % y), 'WEBP', lossless=True, quality=100, method=6, exact=True)
    return key, changed


def main():
    keys = [(z, x, y) for z in sorted(HAVE) for x, y in sorted(HAVE[z])]
    cells = set()
    for z, x, y in keys:
        w, e = x / (1 << z) * 360 - 180, (x + 1) / (1 << z) * 360 - 180
        t, s = [math.degrees(math.atan(math.sinh(math.pi * (1 - 2 * v / (1 << z))))) for v in (y, y + 1)]
        for la in range(int(math.floor(s - 0.2)), int(math.floor(t + 0.2)) + 1):
            for lo in range(int(math.floor(w - 0.2)), int(math.floor(e + 0.2)) + 1):
                cells.add((30 if z >= 12 else 90, la, lo))
    with ThreadPoolExecutor(12) as ex:
        list(ex.map(fetch_cell, sorted(cells)))
    print('survey cells', len(cells), flush=True)

    spots = 0
    for n, key in enumerate(keys):
        _, hit = find(key)
        if hit is not None:
            lon, lat = hit
            z = key[0]
            r, c = flag_index(lon, lat)
            reach = max(1, int(round(40075016.0 * math.cos(math.radians(21.5)) / (256 << z) / (111320.0 / FLAG_PPD))))
            r0, c0 = max(r.min() - reach, 0), max(c.min() - reach, 0)
            r1, c1 = min(r.max() + reach + 1, flags.shape[0]), min(c.max() + reach + 1, flags.shape[1])
            m = np.zeros((r1 - r0, c1 - c0), bool)
            m[r - r0, c - c0] = True
            flags[r0:r1, c0:c1] |= ndimage.binary_dilation(m, iterations=reach)
            spots += len(lon)
        if n % 200 == 0:
            print('find', n, len(keys), spots, flush=True)
    print('faulty vertices', spots, 'flagged cells', int(flags.sum()), flush=True)

    done = []
    for n, key in enumerate(keys):
        _, changed = mend(key)
        if changed:
            done.append(('%d/%d/%d' % key, changed))
        if n % 200 == 0:
            print('mend', n, len(keys), len(done), flush=True)
    done.sort()
    json.dump({'v': 1, 'tiles': [k for k, _ in done]}, open(os.path.join(DATA, NAME, 'index.json'), 'w'), separators=(',', ':'))
    print('tiles rewritten', len(done), 'vertices changed', sum(c for _, c in done))


if __name__ == '__main__':
    main()
