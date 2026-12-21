"""Put the gap-filled tiles out under new names.

The Sentinel-2 composite has gaps over land (cloud on the high peaks, bright roofs and sand on
the shore). The first build read every gap as sea, which left sea-level pits on the mountains and
fishing villages standing in the water; it also read some dark roofs as ponds. `build_tiles.py
gaps` rebuilds the nodes concerned; this pass runs the Copernicus repair over the result and writes
whatever now differs from what is being served.

    OVER_OMAN_BUILDINGS=<input-dir>/buildings.npz python3 build_tiles.py gaps --to WORK/gaps
    python3 publish_gaps.py WORK <over-oman/data/v1>

Writes  h3/{z}/{x}/{y}.webp + h3/index.json   heights (served ahead of h2 and h)
        c2/{z}/{x}/{y}.webp + c2/index.json   colour  (served ahead of c)
"""
import json
import os
import shutil
import subprocess
import sys

import numpy as np
from PIL import Image

WORK, DATA = sys.argv[1], sys.argv[2]
HERE = os.path.dirname(os.path.abspath(__file__))


def pixels(p):
    return np.asarray(Image.open(p).convert('RGB'))


def main():
    gaps = set(json.load(open(os.path.join(WORK, 'gaps', 'nodes.json'))))
    manifest = json.load(open(os.path.join(DATA, 'manifest.json')))
    keys = ['%s/%d/%d' % (z, x, y) for z, v in manifest['nodes'].items() for x, y, c in v]

    # The published heights with the rebuilt nodes laid over them, then the Copernicus repair again.
    tree = os.path.join(WORK, 'tree')
    shutil.rmtree(tree, ignore_errors=True)
    for k in keys:
        os.makedirs(os.path.dirname(os.path.join(tree, 'h', k)), exist_ok=True)
        os.symlink(os.path.abspath(os.path.join(WORK, 'gaps', 'h', k + '.webp') if k in gaps else os.path.join(DATA, 'h', k + '.webp')),
                   os.path.join(tree, 'h', k + '.webp'))
    shutil.copy(os.path.join(DATA, 'manifest.json'), tree)
    subprocess.check_call([sys.executable, os.path.join(HERE, 'repair_heights.py'), tree, 'fix'])
    fixed = set(json.load(open(os.path.join(tree, 'fix', 'index.json')))['tiles'])
    served = set(json.load(open(os.path.join(DATA, 'h2', 'index.json')))['tiles'])

    out = []
    for k in keys:
        new = os.path.join(tree, 'fix' if k in fixed else 'h', k + '.webp')
        old = os.path.join(DATA, 'h2' if k in served else 'h', k + '.webp')
        if not np.array_equal(pixels(new), pixels(old)):
            dst = os.path.join(DATA, 'h3', k + '.webp')
            os.makedirs(os.path.dirname(dst), exist_ok=True)
            shutil.copyfile(os.path.realpath(new), dst)
            out.append(k)
    json.dump({'v': 1, 'tiles': sorted(out)}, open(os.path.join(DATA, 'h3', 'index.json'), 'w'), separators=(',', ':'))

    col = []
    for k in sorted(gaps):
        src = os.path.join(WORK, 'gaps', 'c', k + '.webp')
        if os.path.exists(src):
            dst = os.path.join(DATA, 'c2', k + '.webp')
            os.makedirs(os.path.dirname(dst), exist_ok=True)
            shutil.copyfile(src, dst)
            col.append(k)
    json.dump({'v': 1, 'tiles': col}, open(os.path.join(DATA, 'c2', 'index.json'), 'w'), separators=(',', ':'))
    print('heights', len(out), 'colour', len(col))


if __name__ == '__main__':
    main()
