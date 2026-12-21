#!/usr/bin/env python3
"""Build the streamed terrain for /over-oman/.

Each node of the quadtree is a web-mercator tile (z, x, y) with two files:

  h/{z}/{x}/{y}.webp  259x259 lossless. Elevation in half metres packed in red (high byte) and
                      green (low byte); blue is the share of water. Samples sit on the tile's
                      257x257 vertex grid plus a one-sample border for normals.
  c/{z}/{x}/{y}.webp  512x512 colour from the Sentinel-2 composite, water repainted.

Usage:
  build_tiles.py plan            # choose nodes, print counts
  build_tiles.py build [--only z/x/y] [--jobs N]
  build_tiles.py gaps --to DIR   # rebuild the published nodes that have land the composite never saw

OVER_OMAN_BUILDINGS names buildings.npz from fetch_overture.py; with it, a dark roof read as a pond is ground.
"""
import argparse
import json
import math
import os
import sys
from multiprocessing import Pool

import numpy as np
from PIL import Image
from scipy import ndimage

import sources as S

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.normpath(os.path.join(HERE, '..', '..', 'over-oman', 'data', 'v1'))
BORDER = os.path.join(HERE, 'oman-border.geojson')

ZMIN = 7
Z_ALL = 9          # every node inside the bounds exists down to here
Z_COUNTRY = 10     # every node with Omani land
Z_SCENIC = 11      # relief, coast and dunes
Z_HERO = 12        # named places worth a close pass

# lon0, lat0, lon1, lat1
SCENIC_BOXES = [
    (58.25, 20.95, 59.40, 22.65),   # Sharqiyah (Wahiba) Sands
]
HERO_BOXES = [
    (56.02, 25.95, 56.56, 26.42),   # Musandam fjords and Khasab
    (57.02, 23.05, 57.48, 23.38),   # Jebel Shams, Wadi Ghul, Al Hamra, Jebel Misht edge
    (57.48, 22.98, 57.80, 23.25),   # Jebel Akhdar and the Saiq plateau
    (58.36, 23.46, 58.80, 23.68),   # Muscat, Muttrah, Qantab, Bandar Khayran
    (59.02, 22.76, 59.30, 23.08),   # Bimmah, Fins, Tiwi, Wadi Shab
    (53.98, 16.95, 54.30, 17.20),   # Salalah plain and its escarpment
]
OVR = {12: 2, 11: 4, 10: 8}          # composite decimation per zoom; 16 below
ALBEDO_GAIN = 1.7
SEA_LEVEL_MAX = 6.0                  # metres: water in the composite must also be this low
SEA_SURVEY_MAX = 0.5                 # metres: a gap in the composite is sea where the Copernicus surface is this low


def srgb(x):
    x = np.clip(x, 0.0, 1.0)
    return np.where(x < 0.0031308, 12.92 * x, 1.055 * np.power(x, 1 / 2.4) - 0.055)


# ---------- which nodes exist ----------

class OmanMask:
    """Coarse raster of Oman's land border, with a buffered copy."""

    def __init__(self, ppd=60):
        from rasterio import features
        from rasterio.transform import from_origin
        geom = json.load(open(BORDER))
        self.ppd = ppd
        self.w = int((S.EAST - S.WEST) * ppd)
        self.h = int((S.NORTH - S.SOUTH) * ppd)
        tr = from_origin(S.WEST, S.NORTH, 1 / ppd, 1 / ppd)
        self.inside = features.rasterize([(geom, 1)], out_shape=(self.h, self.w), transform=tr,
                                         all_touched=True).astype(bool)
        self.near = ndimage.binary_dilation(self.inside, iterations=int(0.25 * ppd))
        self.close = ndimage.binary_dilation(self.inside, iterations=int(0.06 * ppd))

    def _hit(self, arr, lon0, lat0, lon1, lat1):
        x0 = max(0, int((lon0 - S.WEST) * self.ppd))
        x1 = min(self.w, int(math.ceil((lon1 - S.WEST) * self.ppd)))
        y0 = max(0, int((S.NORTH - lat1) * self.ppd))
        y1 = min(self.h, int(math.ceil((S.NORTH - lat0) * self.ppd)))
        return x1 > x0 and y1 > y0 and bool(arr[y0:y1, x0:x1].any())


def node_bounds(z, x, y):
    return float(S.x2lon(x, z)), float(S.y2lat(y + 1, z)), float(S.x2lon(x + 1, z)), float(S.y2lat(y, z))


def overlaps(b, box):
    return b[0] < box[2] and b[2] > box[0] and b[1] < box[3] and b[3] > box[1]


def node_stats(z, x, y):
    """Relief (m) and water share of a node, from zoom-matched elevation and the coarse composite."""
    h = np.maximum(S.terrarium(z, x, y), 0)
    lon0, lat0, lon1, lat1 = node_bounds(z, x, y)
    n = 64
    lon = np.linspace(lon0, lon1, n)[None, :].repeat(n, 0)
    lat = np.linspace(lat1, lat0, n)[:, None].repeat(n, 1)
    a = S.s2_sample(lon, lat, 16)
    hs = h[::4, ::4]
    water = water_mask(a, hs)
    lo, hi = np.percentile(h, [2, 98])
    return float(hi - lo), float(water.mean())


def water_mask(a, h_land, lon=None, lat=None):
    # A gap in the composite is open sea only where the ground is at sea level too. The composite
    # also has gaps over land (cloud on the high peaks, bright roofs and sand on the shore), and
    # those are ground. On low ground a second survey says which it is, when positions are given.
    ndwi = (a[1] - a[3]) / np.maximum(a[1] + a[3], 1.0)
    low = h_land <= SEA_LEVEL_MAX
    gap = (a[0] <= 0) & low
    if lon is not None and gap.any():
        gap[gap] = S.cop_sample(lon[gap], lat[gap]) <= SEA_SURVEY_MAX
    return gap | ((ndwi > 0.0) & low)


# Mapped buildings, to tell a dark roof from a pond: world x and z of each, sorted by zoom-10 tile.
_built = None
WORLD_W = 40075016.686 * math.cos(math.radians(21.5))
WORLD_U0 = (56.0 + 180.0) / 360.0
WORLD_V0 = (1.0 - math.asinh(math.tan(math.radians(21.5))) / math.pi) / 2.0
POND_MAX = 250000.0                  # square metres: a larger sheet of water is not a roof


def built():
    global _built
    if _built is None:
        p = os.environ.get('OVER_OMAN_BUILDINGS')
        if not p or not os.path.exists(p):
            _built = (np.zeros(0, np.int64), np.zeros((0, 2)))
        else:
            rec = np.load(p)['rec']
            u, v = rec[:, 0] / WORLD_W + WORLD_U0, rec[:, 1] / WORLD_W + WORLD_V0
            key = np.floor(u * 1024).astype(np.int64) * 4096 + np.floor(v * 1024).astype(np.int64)
            o = np.argsort(key, kind='stable')
            _built = (key[o], np.column_stack([u[o], v[o]]))
    return _built


def roof_ponds(water, z, x, y, ss):
    """Small sheets of 'water' wholly inside the tile that have a mapped building standing in them:
    a dark roof or its shadow, read as water by its colour."""
    key, uv = built()
    if not len(key) or not water.any():
        return None
    n = water.shape[0]
    s10 = 1 << (z - 10)
    k = (x // s10) * 4096 + (y // s10)
    a, b = np.searchsorted(key, [k, k + 1])
    if a == b:
        return None
    # pixel of each building: pixel centres sit at (index + 0.5) / ss - 3 of a 512 px tile
    px = ((uv[a:b, 0] * (1 << z) - x) * 512.0 + 3.0) * ss
    py = ((uv[a:b, 1] * (1 << z) - y) * 512.0 + 3.0) * ss
    ok = (px >= 0) & (px < n) & (py >= 0) & (py < n)
    if not ok.any():
        return None
    lab, count = ndimage.label(water)
    hit = np.unique(lab[py[ok].astype(int), px[ok].astype(int)])
    hit = hit[hit > 0]
    if not len(hit):
        return None
    edge = np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))
    size = np.bincount(lab.ravel(), minlength=count + 1)
    metres = WORLD_W / ((1 << z) * 512.0 * ss)
    hit = [i for i in hit if i not in edge and size[i] * metres * metres <= POND_MAX]
    return np.isin(lab, hit) if hit else None


def plan(verbose=True):
    S.prefetch_s2([(la, lo) for la in range(int(S.SOUTH) - 1, int(S.NORTH) + 1)
                   for lo in range(int(S.WEST) - 1, int(S.EAST) + 1)], 16)
    mask = OmanMask()
    nodes = {}                      # (z, x, y) -> 1 if it has colour
    x0, x1, y0, y1 = S.tile_range(Z_ALL)
    for z in range(ZMIN, Z_ALL + 1):
        a0, a1, b0, b1 = S.tile_range(z)
        S.prefetch_terrarium([(z, x, y) for x in range(a0, a1 + 1) for y in range(b0, b1 + 1)])
        for x in range(a0, a1 + 1):
            for y in range(b0, b1 + 1):
                relief, water = node_stats(z, x, y)
                nodes[(z, x, y)] = 1 if water < 0.999 else 0
    frontier = [k for k in nodes if k[0] == Z_ALL and nodes[k]]
    for z in range(Z_ALL + 1, Z_HERO + 1):
        kids = [(z, 2 * x + i, 2 * y + j) for (_, x, y) in frontier for i in (0, 1) for j in (0, 1)]
        S.prefetch_terrarium(kids)
        nxt = []
        for k in kids:
            b = node_bounds(*k)
            if z == Z_COUNTRY:
                if not mask._hit(mask.near, *b):
                    continue
            elif z == Z_SCENIC:
                if not mask._hit(mask.close, *b):
                    continue
            elif not any(overlaps(b, box) for box in HERO_BOXES):
                continue
            relief, water = node_stats(*k)
            if water >= 0.999:
                continue
            if z == Z_SCENIC:
                coast = 0.01 < water < 0.99
                if not (relief > 260 or coast or any(overlaps(b, box) for box in SCENIC_BOXES + HERO_BOXES)):
                    continue
            nodes[k] = 1
            nxt.append(k)
        frontier = nxt
    if verbose:
        for z in range(ZMIN, Z_HERO + 1):
            zs = [k for k in nodes if k[0] == z]
            print('z%d: %d nodes, %d with colour' % (z, len(zs), sum(nodes[k] for k in zs)))
        print('total', len(nodes))
    return nodes


# ---------- one node ----------

def build_heights(z, x, y):
    """259x259 float32 land elevation on the vertex grid with a one-sample border."""
    mos = S.elevation_block(z, x - 1, y - 1, 3, 3)
    mos = np.maximum(mos, 0.0)
    a = mos[254:514, 254:514]                      # pixel centres 254.5 .. 513.5
    return (a[:-1, :-1] + a[1:, :-1] + a[:-1, 1:] + a[1:, 1:]) * 0.25


def turquoise(a):
    """0 for deep water, 1 for bright sand shallows, read from the composite's colour."""
    r, g = a[0] / 10000.0, a[1] / 10000.0
    turq = np.clip(((g - r) - 0.014) / 0.046, 0.0, 1.0)
    bright = np.clip((g - 0.085) / 0.10, 0.0, 1.0)
    return np.clip(turq * 0.75 + turq * bright * 0.6, 0.0, 1.0)


SEA_PPD = 150
SEA_BOUNDS = (S.WEST - 1.0, S.SOUTH - 1.0, S.EAST + 1.0, S.NORTH + 1.0)
_sea = None


def sea_fill():
    """Shallowness for water the composite never covered: carried out from the nearest covered water
    and faded to deep sea over about 30 km, so offshore gaps do not read as dark squares."""
    global _sea
    if _sea is not None:
        return _sea
    p = os.path.join(S.CACHE, 'sea-fill3-%d.npy' % SEA_PPD)
    if not os.path.exists(p):
        w, s, e, n = SEA_BOUNDS
        W, H = int((e - w) * SEA_PPD), int((n - s) * SEA_PPD)
        lon = (w + (np.arange(W) + 0.5) / SEA_PPD)[None, :].repeat(H, 0)
        lat = (n - (np.arange(H) + 0.5) / SEA_PPD)[:, None].repeat(W, 1)
        a = S.s2_sample(lon, lat, 16)
        ndwi = (a[1] - a[3]) / np.maximum(a[1] + a[3], 1.0)
        valid = (a[0] > 0) & (ndwi > 0.0)
        land = (a[0] > 0) & ~valid
        # Ignore the first kilometre or two off the beach: surf and sand there read far brighter
        # than the water further out, and would smear a pale halo over the open sea.
        clear = valid & (ndimage.distance_transform_edt(~land) > 2.5)
        t = np.where(clear, turquoise(a), 0.0).astype(np.float32)
        w8 = clear.astype(np.float32)
        # Push-pull fill: wide weighted averages first, narrower ones overrule them wherever they
        # have enough covered water nearby. Open sea with no cover nearby stays deep.
        fill = np.zeros_like(t)
        for sigma in (24, 12, 6, 3):
            num = ndimage.gaussian_filter(t * w8, sigma)
            den = ndimage.gaussian_filter(w8, sigma)
            k = np.clip((den - 0.12) / 0.3, 0.0, 1.0)
            fill = fill * (1 - k) + num / np.maximum(den, 1e-6) * k
        np.save(p, fill.astype(np.float32))
    _sea = np.load(p, mmap_mode='r')
    return _sea


def sea_fill_at(lon, lat):
    w, s, e, n = SEA_BOUNDS
    sea = sea_fill()
    x = np.clip((lon - w) * SEA_PPD - 0.5, 0, sea.shape[1] - 1)
    y = np.clip((n - lat) * SEA_PPD - 0.5, 0, sea.shape[0] - 1)
    return ndimage.map_coordinates(sea, [y, x], order=1, mode='nearest')


def paint_water(a, lon, lat, blur, seam):
    """Water body colour (linear): deep sea through to turquoise shallows."""
    t = turquoise(a)
    gap = a[0] <= 0
    if gap.any():
        # Ease covered water into the filled value near a gap, so the gap's outline does not show.
        w = np.clip(ndimage.gaussian_filter(gap.astype(np.float32), seam) * 2.0, 0.0, 1.0)
        t = t * (1 - w) + sea_fill_at(lon, lat) * w
    t = ndimage.gaussian_filter(t, blur)
    deep = np.array([0.006, 0.030, 0.070])
    mid = np.array([0.012, 0.130, 0.190])
    shallow = np.array([0.090, 0.400, 0.360])
    t1 = np.clip(t * 2.0, 0, 1)[..., None]
    t2 = np.clip(t * 2.0 - 1.0, 0, 1)[..., None]
    return (deep * (1 - t1) + mid * t1) * (1 - t2) + shallow * t2


FILL_PAD = 96                        # colour pixels looked at beyond the tile when filling a gap


def fill_gaps(land, hole, z, x, y, ss, ovr):
    """Colour for land the composite never saw: carried in from the nearest ground that it did see,
    then softened. Looks a little way past the tile so both sides of an edge fill alike."""
    n, pad = land.shape[1], FILL_PAD * ss
    px = (np.arange(n + 2 * pad) + 0.5 - pad) / ss - 3.0
    lon = S.x2lon(x + px / 512.0, z)[None, :].repeat(len(px), 0)
    lat = S.y2lat(y + px / 512.0, z)[:, None].repeat(len(px), 1)
    a = S.s2_sample(lon, lat, ovr)
    seen = (a[0] > 0) & ((a[1] - a[3]) <= 0.0)                  # ground, not water
    if not seen.any():
        land[:, hole] = np.array([0.42, 0.33, 0.24])[:, None]
        return
    wide = np.clip(a[:3] / 10000.0 * ALBEDO_GAIN, 0.0, 1.0)
    iy, ix = ndimage.distance_transform_edt(~seen, return_distances=False, return_indices=True)
    wide = ndimage.gaussian_filter(wide[:, iy, ix], (0, 3.0 * ss, 3.0 * ss))
    land[:, hole] = wide[:, pad:-pad, pad:-pad][:, hole]


def build_node(key, want_colour=True):
    z, x, y = key
    h = build_heights(z, x, y)                                   # 259^2
    ss = {7: 4, 8: 2}.get(z, 1)
    ovr = OVR.get(z, 16)
    n = 518 * ss
    # pixel centres of the 512 px tile padded by 3 px each side (supersampled for coarse zooms)
    px = (np.arange(n) + 0.5) / ss - 3.0
    lon = S.x2lon(x + px / 512.0, z)[None, :].repeat(n, 0)
    lat = S.y2lat(y + px / 512.0, z)[:, None].repeat(n, 1)
    a = S.s2_sample(lon, lat, ovr)
    # land elevation at each colour pixel, to tell sea from shadow
    g = ((np.arange(n) + 0.5) / ss - 0.5) / 2.0
    gy, gx = np.meshgrid(g, g, indexing='ij')
    # Lowest ground within two samples: sea under a cliff still counts as sea level, while a
    # shadowed slope high in the mountains does not.
    h_at = ndimage.map_coordinates(ndimage.minimum_filter(h, 5 if z >= 11 else 7), [gy, gx], order=1, mode='nearest')
    water = water_mask(a, h_at, lon, lat)
    # close pinholes and specks so the shore reads cleanly
    if z >= 10:
        water = ndimage.binary_opening(ndimage.binary_closing(water, iterations=1), iterations=1)
        roofs = roof_ponds(water, z, x, y, ss)
        if roofs is not None:
            water &= ~roofs
    wf = water.astype(np.float32)

    def reduce(arr, f):
        if f == 1:
            return arr
        s = arr.shape
        return arr.reshape(s[:-2] + (s[-2] // f, f, s[-1] // f, f)).mean(axis=(-3, -1))

    wf518 = reduce(wf, ss)
    wf259 = reduce(wf518, 2)
    hh = np.where(wf259 > 0.5, 0.0, np.maximum(h, 0.0))
    code = np.clip(np.round(hh * 2.0), 0, 16383).astype(np.uint16)
    himg = np.dstack([(code >> 8).astype(np.uint8), (code & 255).astype(np.uint8),
                      np.round(wf259 * 255).astype(np.uint8)])
    files = {'h': himg}
    # land the composite never saw
    hole = (a[0] <= 0) & ~water
    files['gaps'] = int(hole.sum()) + (int(roofs.sum()) if z >= 10 and roofs is not None else 0)
    if want_colour:
        land = np.clip(a[:3] / 10000.0 * ALBEDO_GAIN, 0.0, 1.0)          # linear albedo
        if hole.any():
            fill_gaps(land, hole, z, x, y, ss, ovr)
        metres = 40075016.0 * math.cos(math.radians(float(lat[n // 2, 0]))) / (512 * ss * (1 << z))
        sea = paint_water(a, lon, lat, 1.2 * ss, max(1.0, 1800.0 / metres)).transpose(2, 0, 1)
        soft = ndimage.gaussian_filter(wf, 0.6 * ss)[None]
        lin = land * (1 - soft) + sea * soft
        lin = reduce(lin, ss)[:, 3:-3, 3:-3]
        files['c'] = (srgb(lin).transpose(1, 2, 0) * 255.0 + 0.5).astype(np.uint8)
    return files


def save_node(key, files, out=OUT):
    z, x, y = key
    sizes = {}
    for kind, arr in files.items():
        if kind == 'gaps':
            continue
        d = os.path.join(out, kind, str(z), str(x))
        os.makedirs(d, exist_ok=True)
        p = os.path.join(d, '%d.webp' % y)
        im = Image.fromarray(arr, 'RGB')
        if kind == 'h':
            im.save(p, 'WEBP', lossless=True, quality=100, method=6, exact=True)
        else:
            im.save(p, 'WEBP', quality=COLOUR_QUALITY, method=6)
        sizes[kind] = os.path.getsize(p)
    return sizes


COLOUR_QUALITY = 84


def _job(item):
    key, colour = item
    try:
        return key, save_node(key, build_node(key, bool(colour)))
    except Exception as e:  # report which node failed
        return key, {'error': repr(e)}


def _gap_job(item):
    key, colour, out = item
    try:
        files = build_node(key, bool(colour))
        if files['gaps']:
            save_node(key, files, out)
        return key, files['gaps']
    except Exception as e:
        return key, repr(e)


def gaps(out, jobs):
    """Rebuild the nodes of the published manifest in which the composite has gaps over land, into
    `out`. Published tiles are cached for a year, so they go out under new names, not over the old."""
    manifest = json.load(open(os.path.join(OUT, 'manifest.json')))
    items = [((int(z), x, y), c, out) for z, v in manifest['nodes'].items() for x, y, c in v]
    sea_fill()
    print('mapped buildings', len(built()[0]), flush=True)
    hit = []
    with Pool(jobs) as pool:
        for i, (key, n) in enumerate(pool.imap_unordered(_gap_job, items, chunksize=4)):
            if isinstance(n, str):
                print('FAILED', key, n, flush=True)
            elif n:
                hit.append(key)
            if i % 100 == 0:
                print(i, len(items), len(hit), flush=True)
    hit.sort()
    with open(os.path.join(out, 'nodes.json'), 'w') as f:
        json.dump(['%d/%d/%d' % k for k in hit], f)
    print('nodes with gaps over land:', len(hit))


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('cmd', choices=['plan', 'build', 'gaps'])
    ap.add_argument('--only')
    ap.add_argument('--to')
    ap.add_argument('--jobs', type=int, default=4)
    args = ap.parse_args()
    if args.cmd == 'plan':
        plan()
        return
    if args.cmd == 'gaps':
        os.makedirs(args.to, exist_ok=True)
        gaps(args.to, args.jobs)
        return
    if args.only:
        key = tuple(int(v) for v in args.only.split('/'))
        print(save_node(key, build_node(key)))
        return
    nodes = plan()
    sea_fill()
    # warm the caches up front so the workers never race on a download
    need = set()
    for (z, x, y) in nodes:
        for i in (-1, 0, 1):
            for j in (-1, 0, 1):
                need.add((z, x + i, y + j))
    S.prefetch_terrarium(need)
    for z, ovr in OVR.items():
        cells = set()
        for k in nodes:
            if k[0] == z:
                b = node_bounds(*k)
                for la in range(int(math.floor(b[1] - 0.02)), int(math.floor(b[3] + 0.02)) + 1):
                    for lo in range(int(math.floor(b[0] - 0.02)), int(math.floor(b[2] + 0.02)) + 1):
                        cells.add((la, lo))
        print('z%d needs %d composite cells at 1/%d' % (z, len(cells), ovr), flush=True)
        S.prefetch_s2(cells, ovr, workers=4)
    items = sorted(nodes.items())
    total = {'h': 0, 'c': 0}
    per_z = {}
    with Pool(args.jobs) as pool:
        for i, (key, sizes) in enumerate(pool.imap_unordered(_job, items, chunksize=4)):
            if 'error' in sizes:
                print('FAILED', key, sizes['error'], flush=True)
                continue
            for k, v in sizes.items():
                total[k] += v
                per_z.setdefault((key[0], k), [0, 0])
                per_z[(key[0], k)][0] += 1
                per_z[(key[0], k)][1] += v
            if i % 200 == 0:
                print(i, len(items), total, flush=True)
    for k in sorted(per_z):
        print(k, per_z[k][0], 'files', round(per_z[k][1] / 1e6, 1), 'MB')
    print('total MB', {k: round(v / 1e6, 1) for k, v in total.items()})
    manifest = {'v': 1, 'bounds': [S.WEST, S.SOUTH, S.EAST, S.NORTH], 'zmin': ZMIN, 'zmax': Z_HERO,
                'nodes': {}}
    for z in range(ZMIN, Z_HERO + 1):
        manifest['nodes'][str(z)] = [[x, y, c] for (zz, x, y), c in items if zz == z]
    with open(os.path.join(OUT, 'manifest.json'), 'w') as f:
        json.dump(manifest, f, separators=(',', ':'))


if __name__ == '__main__':
    sys.exit(main())
