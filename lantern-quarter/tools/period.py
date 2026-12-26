"""Take the modern clothes out of the character sheets: denim, zips, drawstrings, trainers, prints and satin become wool, linen and leather.
Reads the sheets as first made (git show BASE:...), so it can be run again and again.   python3 period.py [out dir] [names...]"""
import sys, io, json, struct, subprocess, numpy as np
from PIL import Image, ImageDraw, ImageFilter
BASE = '1d8f2f74'; OUT = sys.argv[1] if len(sys.argv) > 1 else '../assets'
def G(a, s): # a soft blur, any number of channels, edges held
    n = int(3 * s + 1); k = np.exp(-.5 * (np.arange(-n, n + 1) / s) ** 2); k /= k.sum(); a = np.asarray(a, np.float32)
    for ax in (0, 1): p = [(0, 0)] * a.ndim; p[ax] = (n, n); L = a.shape[ax] + 2 * n; f = np.fft.rfft(np.pad(a, p, 'edge'), L, axis=ax); q = np.zeros(L); q[:2 * n + 1] = k; q = np.fft.rfft(np.roll(q, -n)); f *= q.reshape([-1 if i == ax else 1 for i in range(a.ndim)]); a = np.fft.irfft(f, L, axis=ax).astype(np.float32); a = np.take(a, range(n, L - n), axis=ax)
    return a
S = lambda x, a, b: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))
def med(a, n): return np.stack([np.asarray(Image.fromarray(a[..., i].clip(0, 255).astype(np.uint8)).filter(ImageFilter.MedianFilter(n))) for i in range(a.shape[2])], -1).astype(np.float32)
def box(sh, *bs, soft=0):
    m = np.zeros(sh[:2], np.float32); H, W = sh[:2]
    for x0, y0, x1, y1 in bs: m[int(y0):int(y1), int(x0):int(x1)] = 1
    return G(m, soft) if soft else m
def blur(a, w, s): return G(a * w, s) / (G(w, s) + 1e-4)
R = np.random.default_rng(7)
def weave(h, w, amp=.05): # a twill: slanting ribs, uneven yarn, the odd slub
    y, x = np.mgrid[0:h, 0:w]; yarn = G(R.normal(size=(h, w)), .7); yarn /= yarn.std(); slub = np.asarray(Image.fromarray(G(R.normal(size=(h, max(4, w // 6))), .6).astype(np.float32)).resize((w, h))); slub = slub / slub.std(); cloud = G(R.normal(size=(h, w)), 24); cloud /= cloud.std()
    return 1 + amp * (.55 * np.sin((x + y) * 2 * np.pi / 3.6) + .55 * yarn + .3 * slub + .45 * cloud)
def cloth(im, m, col, keep=.8, low=.5, flat=5, amp=.05): # same folds and wear, other stuff: stitching ironed out, a new colour, a woven face
    c = im[..., :3]; q = med(c, flat) if flat else c; L = q @ [.3, .59, .11]; w = (m > .02).astype(np.float32); b = blur(L, w, 26); mean = (L * m).sum() / m.sum(); d = np.clip(1 + (L / (b + 2) - 1) * keep, .3, 1.7) * np.clip((b + 6) / (mean + 6), .25, 2) ** low
    n = np.asarray(col, np.float32) * (d * weave(*L.shape, amp))[..., None]; im[..., :3] = c * (1 - m[..., None]) + n.clip(0, 255) * m[..., None]
def fill(im, m, s=(3, 6, 12, 24)): # grown in from round about, with the grain of the cloth beside it
    m = G(np.asarray(Image.fromarray((m * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(5)), np.float32) / 255, 1).clip(0, 1); c = im[..., :3]; w = (m < .02).astype(np.float32); acc = np.zeros_like(c); tot = np.zeros(m.shape, np.float32)
    for k in s: g = G(w, k); u = np.clip(g * 40, 0, 1) * (1 - tot); acc += G(c * w[..., None], k) / (g[..., None] + 1e-5) * u[..., None]; tot += u
    im[..., :3] = c * (1 - m[..., None]) + acc / (tot[..., None] + 1e-5) * m[..., None]
def part(j, B, sh, of): # the piece of the sheet that dresses one part of the body, read from the figure itself
    im = Image.new('L', (sh[1], sh[0])); dr = ImageDraw.Draw(im); T = {5126: '<f4', 5123: '<u2', 5125: '<u4', 5121: 'u1', 5122: '<i2', 5120: 'i1'}
    def acc(i, c): a = j['accessors'][i]; v = j['bufferViews'][a['bufferView']]; t = np.dtype(T[a['componentType']]); o = v.get('byteOffset', 0) + a.get('byteOffset', 0); st = v.get('byteStride') or t.itemsize * c; r = np.stack([np.frombuffer(B, t, a['count'], o + t.itemsize * k) if st == t.itemsize else np.ndarray((a['count'],), t, B, o + t.itemsize * k, (st,)) for k in range(c)], -1).astype(np.float64); return r / np.iinfo(t).max if a.get('normalized') else r
    for m in j['meshes']:
        m = m['primitives'][0]; P = acc(m['attributes']['POSITION'], 3); U = acc(m['attributes']['TEXCOORD_0'], 2) * [sh[1], sh[0]]; I = acc(m['indices'], 1).astype(int).reshape(-1, 3)
        for t in I[of(P[I])]: dr.polygon([tuple(q) for q in U[t]], fill=255, outline=255)
    return np.asarray(im.filter(ImageFilter.MaxFilter(7)), np.float32) / 255
def calm(n, m, k=9): q = med(n, k); n[:] = n * (1 - m[..., None]) + q * m[..., None] # the relief follows: folds stay, seams and rivets go
LEGS = [(0, 0, 330, 485), (695, 0, 1024, 485)]
def finn(c, n):
    s = c.shape; legs = box(s, (0, 0, 316, 484), (708, 0, 1024, 484)) * (1 - ARMS); L = c[..., :3].mean(-1); sm = np.clip(box(s, (0, 440, 330, 722), (318, 0, 706, 984), (700, 440, 1024, 722)), 0, 1) * (1 - legs) * S(L, 3, 9)
    WIDE = np.asarray(Image.fromarray((FEET * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(41)), np.float32) / 255; shoe = WIDE; skin = S(c[..., 0] / (c[..., 2] + 1), 1.25, 1.4) * S(L, 90, 120); sm *= 1 - np.maximum(skin, np.maximum(FEET, WIDE * S(L, 95, 120)))
    gone = [(484, 440, 508, 604), (528, 440, 552, 624), (494, 340, 526, 412), (410, 648, 612, 756)] # drawstrings and the pouch
    for b in gone: fill(c, box(s, b)); fill(n, box(n.shape, [v / 2 for v in b]), (3, 6, 12, 24))
    for x, y in [(314, 836), (712, 836)]: fill(c, box(s, (x - 12, y - 12, x + 12, y + 12)))
    cloth(c, sm, (104, 92, 74), keep=.9, amp=.075); cloth(c, legs * S(L, 2, 8), (66, 56, 46), keep=.75, low=.35, flat=7); grey = shoe * (1 - S((c[..., :3].max(-1) - c[..., :3].min(-1)) / (c[..., :3].max(-1) + 1), .16, .3)); sole = grey * S(L, 70, 110); c[..., :3] = c[..., :3] * (1 - sole[..., None]) + np.array([46, 34, 25]) * (.55 + .45 * L / 150)[..., None] * sole[..., None]
    up = grey * (1 - S(L, 70, 110)); c[..., :3] = c[..., :3] * (1 - up[..., None]) + (c[..., :3].mean(-1)[..., None] * np.array([1.5, 1.12, .84]) + [14, 9, 6]) * up[..., None]; calm(n, box(n.shape, *[[v / 2 for v in b] for b in LEGS]), 7)
def karl(c, n):
    s = c.shape; q = c[..., :3]; L = q.mean(-1); r, g, b = q[..., 0], q[..., 1], q[..., 2]; body = box(s, (270, 0, 750, 768))
    for bx in [(378, 530, 414, 562), (612, 530, 648, 562), (580, 492, 654, 524)]: fill(c, box(s, bx)); fill(n, box(n.shape, [v / 2 for v in bx]))
    q = c[..., :3]; L = q.mean(-1); r, g, b = q[..., 0], q[..., 1], q[..., 2]; sm = G(q, 4); green = S(sm[..., 1] / (sm[..., 0] + 1), .98, 1.08) * S(L, 2, 7) * box(s, (0, 0, 1024, 866)) * (1 - FEET); vest = body * (1 - green) * (1 - FEET) * S(L, 40, 62) * S(r / (b + 1), 1.12, 1.3)
    cloth(c, vest, (84, 62, 43), keep=1.0, low=.75, flat=0, amp=.035); cloth(c, green, (102, 92, 76), keep=.9, low=.45, amp=.09)
    shoe = FEET * S((r - b) / (r + 1), .30, .40) * (1 - S(r, 175, 200)) ; c[..., :3] *= 1 - shoe[..., None] * (1 - np.array([.52, .44, .40]))
def milo(c, n):
    s = c.shape; q = c[..., :3]; shoe = FEET; r, b = q[..., 0], q[..., 2]; red = shoe * S((r - b) / (r + 1), .30, .42) * (1 - S(r, 170, 195)); L = q.mean(-1, keepdims=True); c[..., :3] = q * (1 - red[..., None]) + (L * np.array([.86, .60, .42])) * red[..., None]
    lace = shoe * S(L[..., 0], 120, 150) * (1 - S((r - b) / (r + 1), .28, .36)); c[..., :3] *= 1 - .62 * lace[..., None]
def tess(c, n):
    s = c.shape; q = c[..., :3]; L = q.mean(-1); legs = box(s, (0, 555, 314, 898), (708, 555, 1024, 898)); cloth(c, legs * S(L, 3, 9), (62, 55, 50), keep=.7, low=.3, flat=9); calm(n, box(n.shape, (0, 277, 157, 449), (354, 277, 512, 449)), 9)
    r, g, b = [c[..., i] for i in range(3)]; pink = box(s, (440, 540, 580, 670)) * S((r - g) / (r + 1), .25, .42) * S(r, 26, 46) * S(b / (g + 1), 1.0, 1.15); L = c[..., :3].mean(-1); c[..., :3] = c[..., :3] * (1 - pink[..., None]) + np.array([168, 156, 136]) * np.clip(.55 + .45 * L / 80, .4, 1.15)[..., None] * weave(*s[:2], .06)[..., None] * pink[..., None]
def lena(c, n):
    q = c[..., :3]; b = S(q[..., 2] / (q[..., 0] + 1), 1.10, 1.24) * box(c.shape, (0, 0, 1024, 1024)) * S(q.mean(-1), 8, 18); cloth(c, b, (92, 98, 110), keep=.62, low=.35, flat=3, amp=.06)
def emil(c, n):
    s = c.shape; q = c[..., :3]; L = q.mean(-1); legs = box(s, (0, 26, 314, 474), (710, 26, 1024, 474)) * S((q[..., 0] - q[..., 2]) / (q[..., 0] + 1), .16, .24) * S(L, 30, 48); cloth(c, legs, (78, 65, 51), keep=.85, low=.5, flat=5)
def vera(c, n):
    s = c.shape; q = c[..., :3]; sat = (q.max(-1) - q.min(-1)) / (q.max(-1) + 1); m = box(s, (440, 470, 560, 668), (380, 812, 652, 902)) * (1 - S(sat, .30, .42)); m = np.asarray(Image.fromarray((m * 255).astype(np.uint8)).filter(ImageFilter.MedianFilter(7)), np.float32) / 255; m = np.maximum(m, box(s, (384, 818, 648, 900)))
    w = (m > .3).astype(np.float32); L = blur(q.mean(-1), w, 7); c[..., :3] = q * (1 - m[..., None]) + np.array([150, 138, 118]) * np.clip(.62 + L / 420, .3, 1.05)[..., None] * weave(*s[:2], .07)[..., None] * m[..., None]
for name in sys.argv[2:] or ['finn', 'karl', 'milo', 'tess', 'lena', 'emil', 'vera']:
    b = subprocess.run(['git', 'show', f'{BASE}:lantern-quarter/assets/{name}.glb'], capture_output=True, check=True, cwd='..').stdout; k = struct.unpack('<I', b[12:16])[0]; j = json.loads(b[20:20 + k]); B = b[28 + k:]; view = j['bufferViews']; raw = [B[v.get('byteOffset', 0):v.get('byteOffset', 0) + v['byteLength']] for v in view]
    im = [np.asarray(Image.open(io.BytesIO(raw[i['bufferView']])).convert(m)).astype(np.float32).copy() for i, m in zip(j['images'], ['RGBA', 'RGB'])]; FEET = part(j, B, im[0].shape, lambda t: (t[..., 1] < .17).all(1)); ARMS = part(j, B, im[0].shape, lambda t: (abs(t[..., 0]) > .17).all(1) & (t[..., 1] > .9).all(1)); globals()[name](*im)
    for i, a, m in zip(j['images'], im, ['RGBA', 'RGB']):
        f = io.BytesIO(); Image.fromarray(a.clip(0, 255).round().astype(np.uint8), m).save(f, 'WEBP', quality=[84, 82][m == 'RGB'], alpha_quality=100, method=6, exact=True); raw[i['bufferView']] = f.getvalue()
    o = b''
    for v, r in zip(view, raw): o += b'\0' * (-len(o) % 4); v['byteOffset'] = len(o); v['byteLength'] = len(r); o += r
    o += b'\0' * (-len(o) % 4); j['buffers'][0]['byteLength'] = len(o); t = json.dumps(j, separators=(',', ':')).encode(); t += b' ' * (-len(t) % 4)
    open(f'{OUT}/{name}.glb', 'wb').write(struct.pack('<4sIIII', b'glTF', 2, 28 + len(t) + len(o), len(t), 0x4E4F534A) + t + struct.pack('<II', len(o), 0x004E4942) + o); print(name, len(b), '->', 28 + len(t) + len(o))
    if OUT != '../assets': Image.fromarray(im[0][..., :3].clip(0, 255).astype(np.uint8)).save(f'{OUT}/{name}.png')
