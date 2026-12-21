"""Source data access for the Over Oman tile build.

Elevation: Mapzen/Tilezen "Terrarium" terrain tiles on AWS Open Data.
Imagery:   ESA WorldCover 2021 Sentinel-2 annual RGB+NIR composites on AWS Open Data.
Border:    Natural Earth 10m admin-0 (public domain).
Survey:    Copernicus DEM GLO-30 on AWS Open Data, as a second opinion on where the sea is.

Everything fetched is cached under CACHE so the build can be re-run offline.
"""
import io
import math
import os
import threading
import urllib.request
from concurrent.futures import ThreadPoolExecutor

import numpy as np
from PIL import Image

CACHE = os.environ.get('OVER_OMAN_CACHE', '/tmp/over-oman-cache')
TERRARIUM = 'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png'
S2 = ('https://esa-worldcover-s2.s3.eu-central-1.amazonaws.com/rgbnir/2021/'
      'N{lat3:02d}/ESA_WorldCover_10m_2021_v200_N{lat:02d}E{lon:03d}_S2RGBNIR.tif')

# World bounds of the flyable area (degrees).
WEST, EAST, SOUTH, NORTH = 51.5, 60.5, 16.0, 27.0


# ---------- web mercator helpers ----------

def lon2x(lon, z):
    return (lon + 180.0) / 360.0 * (1 << z)


def lat2y(lat, z):
    return (1.0 - math.asinh(math.tan(math.radians(lat))) / math.pi) / 2.0 * (1 << z)


def x2lon(x, z):
    return np.asarray(x, dtype=np.float64) / (1 << z) * 360.0 - 180.0


def y2lat(y, z):
    n = math.pi * (1.0 - 2.0 * np.asarray(y, dtype=np.float64) / (1 << z))
    return np.degrees(np.arctan(np.sinh(n)))


def tile_range(z):
    """Inclusive tile index range covering the flyable bounds at zoom z."""
    x0, x1 = int(math.floor(lon2x(WEST, z))), int(math.ceil(lon2x(EAST, z))) - 1
    y0, y1 = int(math.floor(lat2y(NORTH, z))), int(math.ceil(lat2y(SOUTH, z))) - 1
    return x0, x1, y0, y1


# ---------- elevation ----------

_lock = threading.Lock()


def _fetch(url, path, tries=5):
    if os.path.exists(path):
        return True
    os.makedirs(os.path.dirname(path), exist_ok=True)
    last = None
    for _ in range(tries):
        try:
            data = urllib.request.urlopen(url, timeout=60).read()
            tmp = path + '.part%d' % threading.get_ident()
            with open(tmp, 'wb') as f:
                f.write(data)
            os.replace(tmp, path)
            return True
        except Exception as e:  # network hiccup: retry
            last = e
    raise RuntimeError('fetch failed %s: %s' % (url, last))


def terrarium_path(z, x, y):
    return os.path.join(CACHE, 'terrarium', str(z), str(x), '%d.png' % y)


def prefetch_terrarium(tiles, workers=24):
    tiles = [t for t in set(tiles) if not os.path.exists(terrarium_path(*t))]
    if not tiles:
        return
    with ThreadPoolExecutor(workers) as ex:
        list(ex.map(lambda t: _fetch(TERRARIUM.format(z=t[0], x=t[1], y=t[2]), terrarium_path(*t)), tiles))


def terrarium(z, x, y):
    """256x256 float32 elevation in metres (pixel-centre registered)."""
    p = terrarium_path(z, x, y)
    _fetch(TERRARIUM.format(z=z, x=x, y=y), p)
    a = np.asarray(Image.open(p).convert('RGB')).astype(np.float32)
    return a[..., 0] * 256.0 + a[..., 1] + a[..., 2] / 256.0 - 32768.0


def elevation_block(z, x0, y0, nx, ny):
    """Mosaic of nx*ny terrarium tiles starting at (x0, y0)."""
    prefetch_terrarium([(z, x0 + i, y0 + j) for i in range(nx) for j in range(ny)])
    out = np.zeros((ny * 256, nx * 256), np.float32)
    for j in range(ny):
        for i in range(nx):
            out[j * 256:(j + 1) * 256, i * 256:(i + 1) * 256] = terrarium(z, x0 + i, y0 + j)
    return out


# ---------- imagery ----------

def s2_path(lat, lon, ovr):
    return os.path.join(CACHE, 's2', 'ovr%d' % ovr, 'N%02dE%03d.npy' % (lat, lon))


def s2_cell(lat, lon, ovr):
    """One 1-degree cell of the Sentinel-2 composite, decimated by `ovr` (2, 4, 8 or 16).

    Returns a uint16 memmap [4, n, n] (red, green, blue, nir; reflectance * 10000; 0 = no data),
    or None where the composite has no tile (open sea).
    """
    p = s2_path(lat, lon, ovr)
    miss = p + '.missing'
    if os.path.exists(p):
        return np.load(p, mmap_mode='r')
    if os.path.exists(miss):
        return None
    import rasterio
    from rasterio.errors import RasterioIOError
    url = S2.format(lat3=lat, lat=lat, lon=lon)
    os.makedirs(os.path.dirname(p), exist_ok=True)
    n = 12000 // ovr
    last = None
    for _ in range(4):
        try:
            with rasterio.Env(GDAL_DISABLE_READDIR_ON_OPEN='EMPTY_DIR', AWS_NO_SIGN_REQUEST='YES',
                              CPL_VSIL_CURL_ALLOWED_EXTENSIONS='.tif', GDAL_HTTP_MAX_RETRY='4',
                              GDAL_HTTP_RETRY_DELAY='2', VSI_CACHE='TRUE'):
                with rasterio.open(url) as ds:
                    a = ds.read(out_shape=(4, n, n))
            tmp = p + '.part%d.npy' % threading.get_ident()
            np.save(tmp, a)
            os.replace(tmp, p)
            return np.load(p, mmap_mode='r')
        except RasterioIOError as e:
            last = str(e)
            if '404' in last or 'does not exist' in last:
                open(miss, 'w').close()
                return None
    raise RuntimeError('S2 read failed %s: %s' % (url, last))


def prefetch_s2(cells, ovr, workers=6):
    todo = [c for c in set(cells) if not os.path.exists(s2_path(c[0], c[1], ovr))
            and not os.path.exists(s2_path(c[0], c[1], ovr) + '.missing')]
    if not todo:
        return
    with ThreadPoolExecutor(workers) as ex:
        list(ex.map(lambda c: s2_cell(c[0], c[1], ovr), todo))


def s2_sample(lon, lat, ovr):
    """Bilinear sample of the composite at lon/lat grids (same shape). Returns float32 [4, ...]."""
    lon = np.asarray(lon, np.float64)
    lat = np.asarray(lat, np.float64)
    n = 12000 // ovr
    lo0, lo1 = int(math.floor(lon.min() - 1e-9)), int(math.floor(lon.max() + 1e-9))
    la0, la1 = int(math.floor(lat.min() - 1e-9)), int(math.floor(lat.max() + 1e-9))
    # Pad one cell so bilinear taps at cell edges are always available.
    px = (lon - lo0) * n - 0.5
    py = (la1 + 1 - lat) * n - 0.5
    if px.min() < 0:
        lo0 -= 1
        px += n
    if px.max() > (lo1 - lo0 + 1) * n - 1:
        lo1 += 1
    if py.min() < 0:
        la1 += 1
        py += n
    if py.max() > (la1 - la0 + 1) * n - 1:
        la0 -= 1
    cols, rows = lo1 - lo0 + 1, la1 - la0 + 1
    x_lo, x_hi = int(max(0, math.floor(px.min()))), int(min(cols * n - 1, math.floor(px.max()) + 1))
    y_lo, y_hi = int(max(0, math.floor(py.min()))), int(min(rows * n - 1, math.floor(py.max()) + 1))
    mos = np.zeros((4, y_hi - y_lo + 1, x_hi - x_lo + 1), np.uint16)
    for r in range(rows):
        for c in range(cols):
            cy0, cx0 = r * n, c * n
            ay0, ay1 = max(cy0, y_lo), min(cy0 + n - 1, y_hi)
            ax0, ax1 = max(cx0, x_lo), min(cx0 + n - 1, x_hi)
            if ay0 > ay1 or ax0 > ax1:
                continue
            cell = s2_cell(la1 - r, lo0 + c, ovr)
            if cell is None:
                continue
            mos[:, ay0 - y_lo:ay1 - y_lo + 1, ax0 - x_lo:ax1 - x_lo + 1] = \
                cell[:, ay0 - cy0:ay1 - cy0 + 1, ax0 - cx0:ax1 - cx0 + 1]
    fx = np.clip(px - x_lo, 0, mos.shape[2] - 1.001)
    fy = np.clip(py - y_lo, 0, mos.shape[1] - 1.001)
    ix, iy = fx.astype(np.int32), fy.astype(np.int32)
    tx, ty = (fx - ix).astype(np.float32), (fy - iy).astype(np.float32)
    m = mos.astype(np.float32)
    a, b = m[:, iy, ix], m[:, iy, ix + 1]
    c, d = m[:, iy + 1, ix], m[:, iy + 1, ix + 1]
    # A zero is "no data"; keep it from bleeding a dark fringe into neighbours.
    valid = (np.minimum(np.minimum(a[0], b[0]), np.minimum(c[0], d[0])) > 0)
    out = (a * (1 - tx) + b * tx) * (1 - ty) + (c * (1 - tx) + d * tx) * ty
    nearest = m[:, np.round(fy).astype(np.int32), np.round(fx).astype(np.int32)]
    return np.where(valid, out, nearest)


# ---------- a second survey ----------

COP30 = 'https://copernicus-dem-30m.s3.amazonaws.com/{n}/{n}.tif'


def cop_cell(lat, lon):
    """One degree of the Copernicus GLO-30 surface as an int16 memmap [3600, 3600] in decimetres,
    north row first, or None over open sea where there is no cell."""
    p = os.path.join(CACHE, 'cop30', 'N%02dE%03d' % (lat, lon))
    if os.path.exists(p + '.npy'):
        return np.load(p + '.npy', mmap_mode='r')
    if os.path.exists(p + '.tif.none'):
        return None
    if not os.path.exists(p + '.tif'):
        import urllib.error
        n = 'Copernicus_DSM_COG_10_N%02d_00_E%03d_00_DEM' % (lat, lon)
        try:
            _fetch(COP30.format(n=n), p + '.tif')
        except RuntimeError as e:
            if '403' in str(e) or '404' in str(e):
                os.makedirs(os.path.dirname(p), exist_ok=True)
                open(p + '.tif.none', 'w').close()
                return None
            raise
    import rasterio
    a = rasterio.open(p + '.tif').read(1)
    assert a.shape == (3600, 3600), (p, a.shape)
    tmp = p + '.part%d.npy' % os.getpid()
    np.save(tmp, np.clip(np.round(a * 10.0), -32000, 32000).astype(np.int16))
    os.replace(tmp, p + '.npy')
    return np.load(p + '.npy', mmap_mode='r')


def cop_sample(lon, lat):
    """Copernicus height in metres at the nearest sample to each lon/lat; 0 where there is no cell."""
    lon = np.asarray(lon, np.float64)
    lat = np.asarray(lat, np.float64)
    out = np.zeros(lon.shape, np.float32)
    lo, la = np.floor(lon).astype(np.int32), np.floor(lat).astype(np.int32)
    for key in np.unique(la.astype(np.int64) * 1000 + lo):
        cla, clo = int(key // 1000), int(key % 1000)
        cell = cop_cell(cla, clo)
        if cell is None:
            continue
        m = (la == cla) & (lo == clo)
        r = np.clip(np.round((cla + 1 - lat[m]) * 3600).astype(np.int32), 0, 3599)
        c = np.clip(np.round((lon[m] - clo) * 3600).astype(np.int32), 0, 3599)
        out[m] = cell[r, c] / 10.0
    return out
