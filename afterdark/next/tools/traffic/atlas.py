# atlas.py <dir of dumps> <out.webp> : six car skins, one lamp sheet and one wheel in a 4 x 2 atlas. Paint is stored as plain shade with alpha 0, so any colour can be put on it.
import sys, numpy as np
from PIL import Image
D, O = sys.argv[1:3]; S = 512; A = np.zeros((S * 2, S * 4, 4), np.float32); A[..., 3] = 1
load = lambda f: np.asarray(Image.open(f'{D}/{f}').convert('RGB').resize((S, S), Image.LANCZOS), np.float32) / 255
step = lambda a, b, x: np.clip((x - a) / (b - a), 0, 1) ** 2 * (3 - 2 * np.clip((x - a) / (b - a), 0, 1))
for i, c in enumerate(['sedan', 'hatch', 'suv', 'wagon', 'van', 'pickup']):
    t = load(c + ('-t1.png' if c == 'van' else '-t0.png')); hi = t.max(2); lo = t.min(2)
    if c == 'suv': m = step(.016, .026, hi) * (1 - step(.17, .24, hi)); m[int(S * .75):, :int(S * .235)] = 0; shade = (hi / .115) ** .62
    else:
        sat = (hi - lo) / np.maximum(hi, .02); a, b = (.2, .42) if c == 'wagon' else (.35, .6); m = step(a, b, sat) * step(.05, .12, hi); shade = hi / np.percentile(hi[m > .9], 88)
    y, x = divmod(i, 4); q = A[y * S:(y + 1) * S, x * S:(x + 1) * S]; shade = np.clip(shade, .12, 1.12) ** .8 * .86; q[..., :3] = t * (1 - m[..., None]) + np.clip(shade, 0, 1)[..., None] * m[..., None]; q[..., 3] = 1 - m
q = A[S:, 2 * S:3 * S]; q[..., :3] = load('sedan-t1.jpeg'); q[int(S * .86):, :int(S * .16), :3] = .9; q[int(S * .86):, :int(S * .16), 3] = 0; q[int(S * .86):, int(S * .18):int(S * .33), :3] = .11   # spare corner: plain paint, plain trim
q = A[S:, 3 * S:]; q[..., :3] = load('hatch-t2.png')
# the blurred hollows painted behind the door handles come off: each column runs straight from the clean paint above to the clean paint below, and fleet.js draws a sharp hollow there
for x0, x1, y0, y1 in [(238, 275, 58, 76), (342, 380, 58, 76), (748, 787, 75, 94), (885, 924, 72, 90), (1240, 1283, 77, 102), (1345, 1387, 74, 99), (1771, 1809, 58, 76), (1875, 1912, 58, 76), (183, 251, 589, 616), (706, 745, 580, 603)]:
    k = np.linspace(0, 1, y1 - y0)[:, None, None]; A[y0:y1, x0:x1] = A[y0 - 2, x0:x1][None] * (1 - k) + A[y1 + 1, x0:x1][None] * k
im = Image.fromarray((A * 255 + .5).astype(np.uint8), 'RGBA'); im.save(O, quality=82, method=6, exact=True, alpha_quality=70); im.convert('RGB').save(O + '.jpg')
