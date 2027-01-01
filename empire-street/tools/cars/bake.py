"""Press a car into the file the game reads: python bake.py grandee ../../src/gfx/cars/grandee.bin

Two levels: 0 for the car beside you, 1 for the ones further off. Only the left half is written down; the game mirrors it.
Raw layout, gzipped: u32 header length, JSON header, all points (low bytes, then high bytes, as zigzag steps), all triangles (varint, as the distance back from the newest point).
A group is [level, wheel?, material, both sides?, points, corners]; a point is x y z in tenths of a millimetre and an octahedral normal."""
import bpy, sys, importlib, json, gzip, struct, numpy as np
import metal
LEVELS = (1.5, 3.6)

def oct_(n):
    n = n / np.maximum(np.abs(n).sum(1, keepdims=True), 1e-9); a, b = n[:, 0].copy(), n[:, 1].copy(); low = n[:, 2] < 0; s = lambda v: np.where(v < 0, -1, 1)
    return np.stack([np.where(low, (1 - np.abs(b)) * s(a), a), np.where(low, (1 - np.abs(a)) * s(b), b)], 1)

def pack(car, out):
    metal.DARK[0] = True; head, low, high, tri = [], bytearray(), bytearray(), bytearray(); totals = []
    for level, q in enumerate(LEVELS):
        metal.COARSE[0] = q; sys.modules.pop(car, None); parts = importlib.import_module(car).build(); groups = {}
        for name, mesh in parts.items():
            for p, n, f, mat, both in mesh.raw: groups.setdefault((name == 'wheel', mat, bool(both)), []).append((p, n, f))
        count = 0
        for (wheel, mat, both), list_ in sorted(groups.items()):
            at = 0; P, N, F = [], [], []
            for p, n, f in list_: P.append(p); N.append(n); F.append(f + at); at += len(p)
            P, N, F = np.concatenate(P), np.concatenate(N), np.concatenate(F); key = np.concatenate([np.round(P * 1e4), np.round(oct_(N) * 127)], 1).astype(np.int32)
            _, first, back = np.unique(key, axis=0, return_index=True, return_inverse=True); f = back.reshape(-1)[F]; f = f[(f[:, 0] != f[:, 1]) & (f[:, 1] != f[:, 2]) & (f[:, 0] != f[:, 2])]
            # Points in the order the triangles first ask for them.
            order, seen = {}, []; flat = f.reshape(-1).tolist(); idx = []
            for v in flat:
                if v not in order: order[v] = len(seen); seen.append(v)
                idx.append(order[v])
            pts = key[first][seen]; assert np.abs(pts).max() < 32767; d = np.diff(pts, axis=0, prepend=0).astype(np.int16).astype(np.int32); z = ((d << 1) ^ (d >> 31)) & 0xffff
            low += (z.T & 255).astype(np.uint8).tobytes(); high += (z.T >> 8).astype(np.uint8).tobytes(); top = 0
            for v in idx:
                e = top - v; top += e == 0
                while True:
                    tri.append((e & 127) | (128 if e > 127 else 0)); e >>= 7
                    if not e: break
            head.append([level, int(wheel), int(mat), int(both), len(seen), len(idx)]); count += len(idx) // 3 * (2 if both else 1) * (4 if wheel else 1)
        totals.append(count)
    h = json.dumps(head, separators=(',', ':')).encode(); raw = struct.pack('<II', len(h), len(low)) + h + low + high + tri; data = gzip.compress(raw, 9, mtime=0); open(out, 'wb').write(data); print(car, 'triangles', totals, 'bytes', len(data))
if __name__ == '__main__': pack(sys.argv[1], sys.argv[2])
