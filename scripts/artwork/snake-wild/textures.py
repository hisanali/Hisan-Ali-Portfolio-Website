"""Paints the leaf atlas and leaf-litter ground for Snake — Into the Wild, and repacks the
CC0 / already-credited scans used by the game into small WebP files.
Run from the repository root, once per stage (they can run side by side):
python3 scripts/artwork/snake-wild/textures.py leaves|ground|scans"""
import sys
import numpy as np
from PIL import Image, ImageFilter
STAGE = sys.argv[1]
OUT = 'games/snake-wild/assets/'
rng = np.random.default_rng(7)

def smooth(a, b, x):
    t = np.clip((x - a) / (b - a), 0, 1)
    return t * t * (3 - 2 * t)

def fbm(n, octaves, base=4):
    """tileable value noise"""
    out = np.zeros((n, n)); amp = 1.0; tot = 0
    for o in range(octaves):
        c = base * 2 ** o
        if c > n: break
        g = rng.random((c, c))
        y, x = np.mgrid[0:n, 0:n] * c / n
        xi, yi = x.astype(int), y.astype(int)
        fx, fy = x - xi, y - yi
        fx, fy = fx * fx * (3 - 2 * fx), fy * fy * (3 - 2 * fy)
        a, b = g[yi % c, xi % c], g[yi % c, (xi + 1) % c]
        d, e = g[(yi + 1) % c, xi % c], g[(yi + 1) % c, (xi + 1) % c]
        out += amp * ((a * (1 - fx) + b * fx) * (1 - fy) + (d * (1 - fx) + e * fx) * fy)
        tot += amp; amp *= .5
    return out / tot

def normal(h, s):
    gx = (np.roll(h, -1, 1) - np.roll(h, 1, 1)) * s
    gy = (np.roll(h, -1, 0) - np.roll(h, 1, 0)) * s
    n = np.dstack([-gx, gy, np.ones_like(h)])
    n /= np.linalg.norm(n, axis=2, keepdims=True)
    return (n * .5 + .5) * 255

def blur(a, r):
    k = np.exp(-np.arange(-4, 5) ** 2 / (2 * r * r)); k /= k.sum()
    for axis in (0, 1): a = sum(np.roll(a, i - 4, axis) * k[i] for i in range(9))
    return a

def leaf(n, half, veins, sweep, body, vein, edge, holes=0, stripe=None, gloss=.0):
    """One leaf, stem at the bottom. half(t) = half width at height t (0 stem..1 tip)"""
    y, x = np.mgrid[0:n, 0:n]
    t = 1 - (y + .5) / n
    u = ((x + .5) / n - .5) * 2
    tt = (t - .03) / .94
    w = np.where((tt > 0) & (tt < 1), half(np.clip(tt, 0, 1)), 0)
    wob = 1 + .010 * np.sin(tt * 23) + .006 * np.sin(tt * 61 + 1)
    w = w * wob
    a = np.abs(u)
    r = a / np.maximum(w, 1e-4)
    inside = smooth(1.0, .985, r) * (w > .004)
    # side veins leave the midrib and sweep towards the tip
    p = (tt - sweep * a * (1 + .35 * a)) * veins + (u > 0) * .5
    f = np.abs((p % 1) - .5) * 2            # 1 on the vein, 0 between
    fine = np.abs(((p * 5 + 3 * a) % 1) - .5) * 2
    vline = smooth(.9, .99, f) * smooth(1.0, .75, r)
    fline = smooth(.8, 1, fine) * .25
    mid = smooth(.012 + .020 * (1 - np.clip(tt, 0, 1)), .004, a)
    if holes:
        # monstera: splits between the veins, running in from the margin
        inside = inside * (1 - smooth(.42, .3, f) * smooth(.45, .6, r) * smooth(.1, .2, tt) * smooth(.97, .85, tt))
    noise = fbm(n, 6, 4)
    quilt = np.sin(np.clip(1 - f, 0, 1) * np.pi / 2)      # tissue swells between veins
    c = np.array(body)[None, None] * (.72 + .5 * noise[..., None]) * (.8 + .3 * quilt[..., None])
    if stripe is not None:
        band = smooth(.25, .6, f) * smooth(.97, .7, r) * smooth(.05, .2, r)
        c = c * (1 - band[..., None] * .75) + np.array(stripe)[None, None] * band[..., None] * .75
    m = np.maximum(vline * .65, np.maximum(mid, fline * .5))[..., None]
    c = c * (1 - m) + np.array(vein)[None, None] * m
    e = smooth(.88, 1, r)[..., None] * .5
    c = c * (1 - e) + np.array(edge)[None, None] * e
    spots = smooth(.72, .8, fbm(n, 5, 16))[..., None] * .35
    c = c * (1 - spots) + np.array([88, 74, 30])[None, None] * spots
    h = quilt * .9 - vline * .7 - mid * 1.2 + noise * .5
    return np.clip(c, 0, 255), inside * 255, h

def outline(width, base, tip, drip=.06):
    """base < 1 rounds the stem end; tip >= 1 draws the leaf out into a drip tip"""
    peak = (base / (base + tip)) ** base * (tip / (base + tip)) ** tip
    return lambda t: width * np.clip(t, 0, 1) ** base * np.clip(1 - t, 0, 1) ** tip / peak + drip * smooth(.8, .9, t) * np.clip(1 - t, 0, 1) * 2
heart, blade, oval, mons = outline(.84, .30, .80), outline(.30, .55, .75), outline(.54, .62, .85), outline(.92, .26, .62)

def leaves():
    N = 1024
    tiles = [
        leaf(N, heart, 9, .42, (52, 104, 30), (150, 178, 92), (70, 110, 34)),
        leaf(N, blade, 26, .22, (66, 122, 34), (168, 190, 96), (112, 110, 44)),
        leaf(N, oval, 11, .5, (34, 78, 38), (170, 150, 128), (52, 86, 44), stripe=(150, 178, 118)),
        leaf(N, mons, 8, .40, (38, 92, 30), (140, 172, 88), (50, 92, 30), holes=1),
    ]
    rgb = np.zeros((2 * N, 2 * N, 3)); al = np.zeros((2 * N, 2 * N)); hh = np.zeros((2 * N, 2 * N))
    for i, (c, a, h) in enumerate(tiles):
        yy, xx = (i // 2) * N, (i % 2) * N
        rgb[yy:yy + N, xx:xx + N] = c; al[yy:yy + N, xx:xx + N] = a; hh[yy:yy + N, xx:xx + N] = h
    Image.fromarray(np.dstack([rgb, al]).astype('uint8'), 'RGBA').resize((1024, 1024), Image.LANCZOS).save(OUT + 'leaves_d.webp', quality=84, method=6)
    nm = Image.fromarray(normal(blur(hh, 1.2), 5).astype('uint8'))
    nm.resize((1024, 1024), Image.LANCZOS).save(OUT + 'leaves_n.webp', quality=80, method=6)

def ground():
    # --- fallen leaves: 2x2 sprite atlas, also stamped into the ground ---
    dead = [((132, 84, 40), (92, 56, 26)), ((160, 112, 52), (112, 72, 34)), ((98, 58, 32), (64, 38, 20)), ((146, 126, 62), (100, 80, 36))]
    M = 512
    sp = []
    for i, (b, v) in enumerate(dead):
        shape = [oval, blade, heart, oval][i]
        c, a, h = leaf(M, shape, 9 + i, .45, b, tuple(min(255, int(k * 1.35)) for k in b), v)
        blot = smooth(.5, .7, fbm(M, 5, 3))[..., None]
        c = c * (1 - blot * .45) + np.array(v)[None, None] * blot * .45
        sp.append(Image.fromarray(np.dstack([c, a]).astype('uint8'), 'RGBA'))
    atlas = Image.new('RGBA', (2 * M, 2 * M))
    for i, s in enumerate(sp): atlas.paste(s, ((i % 2) * M, (i // 2) * M))
    atlas.resize((512, 512), Image.LANCZOS).save(OUT + 'litter.webp', quality=82, method=6)

    G = 2048
    ground = Image.open('evermile/assets/materials/forest_ground_04_diff_1k.jpg').convert('RGB').resize((G, G), Image.LANCZOS)
    g = np.asarray(ground).astype(float)
    g = g * np.array([.80, .72, .60])
    base = Image.fromarray(np.clip(g, 0, 255).astype('uint8')).convert('RGBA')
    gn = np.asarray(Image.open('evermile/assets/materials/forest_ground_04_nor_gl_1k.jpg').convert('RGB').resize((G, G))).astype(float) / 127.5 - 1
    hmap = np.zeros((G, G))
    def wrap(img, src, x, y, mask):
        for dx in (0, -G):
            for dy in (0, -G):
                px, py = x + dx, y + dy
                if px < G and py < G and px + src.size[0] > 0 and py + src.size[1] > 0: img.paste(src, (px, py), mask)
    for k in range(900):
        s = sp[rng.choice(4, p=[.36, .22, .26, .16])]
        size = int(rng.uniform(80, 190) * (1 if k < 650 else .8))
        im = s.resize((size, size), Image.LANCZOS).rotate(rng.uniform(0, 360), expand=True, resample=Image.BICUBIC)
        # foreshorten: leaves never lie quite flat
        im = im.resize((max(8, int(im.size[0] * rng.uniform(.6, 1))), im.size[1]), Image.LANCZOS)
        f = rng.uniform(.42, 1.0) * (.62 + .38 * k / 900)
        arr = np.asarray(im).astype(float)
        ramp = np.linspace(rng.uniform(.7, 1), rng.uniform(.9, 1.15), arr.shape[1])[None, :, None]
        arr[..., :3] = np.clip(arr[..., :3] * f * ramp, 0, 255)
        im = Image.fromarray(arr.astype('uint8'), 'RGBA')
        a = im.split()[3]
        x, y = int(rng.uniform(0, G)), int(rng.uniform(0, G))
        sh = a.filter(ImageFilter.GaussianBlur(6)).point(lambda v: int(v * .55))
        wrap(base, Image.new('RGBA', im.size, (14, 9, 5, 255)), x + 5, y + 7, sh)
        wrap(base, im, x, y, a)
        slope = np.linspace(rng.uniform(-1, 1), rng.uniform(-1, 1), im.size[0])[None, :] * 3 + k * .012
        ys, xs = np.nonzero(np.asarray(a) > 127)
        hmap[(ys + y) % G, (xs + x) % G] = slope[0, xs]
    base.convert('RGB').resize((1024, 1024), Image.LANCZOS).save(OUT + 'ground_d.webp', quality=80, method=6)
    h = blur(hmap, 1.6)
    ln = normal(h, .55) / 127.5 - 1
    n = np.dstack([ln[..., 0] + gn[..., 0] * .8, ln[..., 1] + gn[..., 1] * .8, np.ones((G, G))])
    n /= np.linalg.norm(n, axis=2, keepdims=True)
    Image.fromarray(((n * .5 + .5) * 255).astype('uint8')).resize((1024, 1024), Image.LANCZOS).save(OUT + 'ground_n.webp', quality=78, method=6)

def scans():
    def repack(src, dst, size, q=80, mul=None):
        im = Image.open(src)
        im = im.convert('RGBA' if im.mode in ('RGBA', 'P', 'LA') and 'leaf' in dst else 'RGB').resize((size, size), Image.LANCZOS)
        if mul:
            a = np.asarray(im).astype(float); a[..., :3] = np.clip(a[..., :3] * np.array(mul), 0, 255); im = Image.fromarray(a.astype('uint8'), im.mode)
        im.save(OUT + dst, quality=q, method=6)
    T = 'eight-worlds/assets/tex/'
    repack(T + 'moss_d.jpg', 'moss_d.webp', 1024, 78)
    repack(T + 'moss_n.jpg', 'moss_n.webp', 512, 80)
    repack('evermile/assets/materials/bark_brown_02_diff_1k.jpg', 'bark_d.webp', 1024, 76)
    repack('evermile/assets/materials/bark_brown_02_nor_gl_1k.jpg', 'bark_n.webp', 1024, 74)
    repack(T + 'leaf_ash.png', 'leafbranch.webp', 512, 84)

{'leaves': leaves, 'ground': ground, 'scans': scans}[STAGE]()
