#!/usr/bin/env python3
"""Stitch the coarsest colour tiles into the overview map used by the minimap and the place picker,
and write Oman's land border as a compact outline in the same map's pixel space."""
import json
import os

import numpy as np
from PIL import Image

import build_tiles as B
import sources as S

Z = 8
SIZE = 256          # pixels per zoom-8 tile in the finished map


def main():
    m = json.load(open(os.path.join(B.OUT, 'manifest.json')))
    xs = [n[0] for n in m['nodes']['7']]
    ys = [n[1] for n in m['nodes']['7']]
    x0, x1, y0, y1 = min(xs) * 2, max(xs) * 2 + 1, min(ys) * 2, max(ys) * 2 + 1
    sheet = Image.new('RGB', ((x1 - x0 + 1) * SIZE, (y1 - y0 + 1) * SIZE), (20, 49, 74))
    for x in range(x0, x1 + 1):
        for y in range(y0, y1 + 1):
            p = os.path.join(B.OUT, 'c', str(Z), str(x), '%d.webp' % y)
            if os.path.exists(p):
                sheet.paste(Image.open(p).resize((SIZE, SIZE), Image.LANCZOS), ((x - x0) * SIZE, (y - y0) * SIZE))
    # Open sea is evened out to one colour so tile edges do not show; shallows keep their turquoise.
    a = np.asarray(sheet).astype(np.float32)
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    deep = np.clip((98 - g) / 28, 0, 1) * (b > r + 15)
    a += (np.array([21, 50, 77], np.float32) - a) * (deep * 0.92)[..., None]
    sheet = Image.fromarray(np.clip(a + 0.5, 0, 255).astype(np.uint8))
    sheet.save(os.path.join(B.OUT, 'map.webp'), 'WEBP', quality=82, method=6)
    geom = json.load(open(B.BORDER))
    rings = []
    for poly in geom['coordinates']:
        ring = poly[0]
        pts = [[round((S.lon2x(lon, Z) - x0) * SIZE, 1), round((S.lat2y(lat, Z) - y0) * SIZE, 1)] for lon, lat in ring]
        keep = [pts[0]]
        for p in pts[1:]:
            if abs(p[0] - keep[-1][0]) + abs(p[1] - keep[-1][1]) >= 1.5:
                keep.append(p)
        if len(keep) > 3:
            rings.append(keep)
    meta = {'z': Z, 'x0': x0, 'y0': y0, 'tile': SIZE, 'width': sheet.width, 'height': sheet.height, 'border': rings}
    json.dump(meta, open(os.path.join(B.OUT, 'map.json'), 'w'), separators=(',', ':'))
    print(sheet.size, os.path.getsize(os.path.join(B.OUT, 'map.webp')), sum(len(r) for r in rings), 'border points')


if __name__ == '__main__':
    main()
