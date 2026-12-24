# Packs Poly Haven CC0 sky photographs (HDR, 4k) for the game.  python3 ground-control/tools/skies.py <folder of .hdr>
# Per time of day, in assets/sky/:
#   <time>-bg.webp   the visible sky, 4096 x 2048. Brightness is stored as (min(L, 4) / 4) ^ (1 / 2.2), so the
#                    game gets real light levels back from an ordinary picture file. The sun's disc is drawn by the game.
#   <time>-env.hdr   256 x 128, what lights the scene and shows in reflections. The sun is capped: the game's own sun light adds it.
# Each sky is turned so its sun stands at the game's sun bearing for that time. Sun height and horizon colour go to src/sky.json.
import sys, os, json, math
import numpy as np, cv2
src = sys.argv[1]; here = os.path.dirname(os.path.abspath(__file__)); out = os.path.join(here, '..', 'assets', 'sky')
#        time     Poly Haven id                            gain   game sun bearing (x, z)   lowest sun height used, degrees
SKIES = [('day', 'kloofendal_48d_partly_cloudy_puresky', 1.0, (0.22, 0.3), 0), ('gold', 'qwantani_sunset_puresky', 0.8, (-0.86, 0.36), 9),
         ('dawn', 'qwantani_sunrise_puresky', 0.7, (0.86, -0.33), 8), ('night', 'qwantani_night_puresky', 0.018, None, 0)]
info = {}
for name, sid, gain, bearing, floor in SKIES:
    im = cv2.imread(os.path.join(src, sid + '.hdr'), cv2.IMREAD_UNCHANGED).astype(np.float32) * gain; h, w, _ = im.shape
    lum = im @ np.array([0.0722, 0.7152, 0.2126], np.float32); y, x = np.unravel_index(np.argmax(cv2.GaussianBlur(lum, (0, 0), 3)), lum.shape); el = 90 - (y + 0.5) / h * 180
    if bearing:  # three.js reads an equirectangular picture with u = atan2(z, x) / 2 pi + 0.5
        want = (math.atan2(bearing[1], bearing[0]) / (2 * math.pi) + 0.5) * w; im = np.roll(im, int(round(want - x)), axis=1)
    horizon = im[int(h * 0.455):int(h * 0.485)].reshape(-1, 3); horizon = np.median(np.minimum(horizon, 6), axis=0)[::-1]
    bg = (np.clip(im, 0, 4) / 4) ** (1 / 2.2); bg = np.clip(bg * 255 + np.random.default_rng(1).uniform(-0.5, 0.5, bg.shape), 0, 255).astype(np.uint8)
    cv2.imwrite(os.path.join(out, name + '-bg.webp'), bg, [cv2.IMWRITE_WEBP_QUALITY, 82])
    env = cv2.resize(np.minimum(im, 24), (256, 128), interpolation=cv2.INTER_AREA); cv2.imwrite(os.path.join(out, name + '-env.hdr'), env)
    info[name] = {'el': round(max(el, floor), 1) if bearing else None, 'horizon': [round(float(v), 4) for v in horizon]}
    print(name, sid, 'sun height', round(el, 1), 'horizon', info[name]['horizon'], os.path.getsize(os.path.join(out, name + '-bg.webp')), os.path.getsize(os.path.join(out, name + '-env.hdr')))
json.dump(info, open(os.path.join(here, '..', 'src', 'sky.json'), 'w'), indent=1)
