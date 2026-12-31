"""Sheet metal: panels cut out of a curved skin, with folded edges and true gaps between them.

A skin is a function of (s, v) in metres: s runs round the car from the middle of the nose to the middle of the tail,
v runs up it. Everything is built for the left half (+x) and mirrored.
"""
import bpy, numpy as np
from mathutils import Vector
from mathutils.geometry import delaunay_2d_cdt

DARK = [False]  # in the game the folded edge of a panel is drawn as the shadow it stands in
COARSE = [1.0]  # how coarse: 1 is for the car beside you
PAINT, GLOSS, GLASS, CHROME, SATIN, RUBBER, RIM, CLEAR, RED, AMBER, GLOW, VOID, PLATE, STEEL, TRIM, HOT = range(16)
unit = lambda a: a / np.maximum(np.linalg.norm(a, axis=-1, keepdims=True), 1e-9)

class Mesh:
    def __init__(self): self.p, self.n, self.m, self.f, self.c, self.raw = [], [], [], [], 0, []
    def add(self, p, n, f, mat, mirror=True):
        p, n, f = np.asarray(p, float), unit(np.asarray(n, float)), np.asarray(f, int)
        if not len(f): return
        # Turn every face the way its normals point.
        g = np.cross(p[f[:, 1]] - p[f[:, 0]], p[f[:, 2]] - p[f[:, 0]]); bad = (g * n[f].sum(1)).sum(1) < 0; f = f.copy(); f[bad] = f[bad][:, ::-1]
        self.raw.append((p, n, f, mat, mirror))
        for k in ((1, -1) if mirror else (1,)):
            q = np.array([k, 1, 1]); self.p.append(p * q); self.n.append(n * q); self.m.append(np.full(len(p), mat)); self.f.append((f if k > 0 else f[:, ::-1]) + self.c); self.c += len(p)
    def done(self): return np.concatenate(self.p), np.concatenate(self.n), np.concatenate(self.m), np.concatenate(self.f)

def curve(pts, n=400):
    """A smooth line through points that never overshoots, as a function of the first coordinate."""
    pts = sorted(map(tuple, pts)); x = np.array([p[0] for p in pts], float); y = np.array([p[1] for p in pts], float); h = np.diff(x); d = np.diff(y) / h
    m = np.zeros(len(x)); m[0], m[-1] = d[0], d[-1]
    for i in range(1, len(x) - 1): m[i] = 0 if d[i - 1] * d[i] <= 0 else 3 * (h[i - 1] + h[i]) / ((2 * h[i] + h[i - 1]) / d[i - 1] + (h[i] + 2 * h[i - 1]) / d[i])
    def f(t):
        t = np.clip(np.asarray(t, float), x[0], x[-1]); i = np.clip(np.searchsorted(x, t) - 1, 0, len(h) - 1); u = (t - x[i]) / h[i]
        return y[i] * (1 + 2 * u) * (1 - u) ** 2 + m[i] * h[i] * u * (1 - u) ** 2 + y[i + 1] * u * u * (3 - 2 * u) + m[i + 1] * h[i] * u * u * (u - 1)
    return f

def straight(pts, soft=0.012):
    """Pressed creases: straight between points with a small radius at each."""
    x = np.array([p[0] for p in pts], float); y = np.array([p[1] for p in pts], float); w = np.array([-0.86, -0.34, 0.34, 0.86]) * soft; k = np.array([0.348, 0.652, 0.652, 0.348]) / 2
    return lambda t: sum(np.interp(np.asarray(t, float) + a, x, y) * b for a, b in zip(w, k))

def rounded(pts, r=0.02, step=0.03):
    """A closed outline with its corners rounded; a corner may bring its own radius as a third number."""
    out = []; n = len(pts)
    for i in range(n):
        a, b, c = (np.array(pts[(i + k) % n][:2], float) for k in (-1, 0, 1)); q = pts[i][2] if len(pts[i]) > 2 else r
        u, w = a - b, c - b; lu, lw = np.linalg.norm(u), np.linalg.norm(w); u, w = u / lu, w / lw; cos = np.clip(u @ w, -1, 1); half = np.arccos(cos) / 2
        if q < 1e-5 or half > 1.54: out.append(b); continue
        t = min(q / np.tan(half), lu * 0.48, lw * 0.48); q = t * np.tan(half); mid = b + unit(u + w) * q / np.sin(half); p0, p1 = b + u * t - mid, b + w * t - mid
        a0 = np.arctan2(p0[1], p0[0]); d = (np.arctan2(p1[1], p1[0]) - a0 + np.pi) % (2 * np.pi) - np.pi; k = max(2, int(np.ceil(abs(d) / (0.32 * max(1, COARSE[0] * 0.6)))))
        out += [mid + q * np.array([np.cos(a0 + d * j / k), np.sin(a0 + d * j / k)]) for j in range(k + 1)]
    return dense(np.array(out), step)

def dense(p, step, closed=True):
    step *= COARSE[0]
    out = []; n = len(p)
    for i in range(n if closed else n - 1):
        a, b = p[i], p[(i + 1) % n]; k = max(1, int(np.ceil(np.linalg.norm(b - a) / step))); out += [a + (b - a) * j / k for j in range(k)]
    if not closed: out.append(p[-1])
    q = np.array(out); keep = np.linalg.norm(q - np.roll(q, 1, 0), axis=1) > 1e-5
    if not closed: keep[0] = True
    return q[keep]

def area(p): x, y = p[:, 0], p[:, 1]; return 0.5 * np.sum(x * np.roll(y, -1) - np.roll(x, -1) * y)
def inside(p, q):
    r = np.zeros(len(q), bool); n = len(p)
    for i in range(n):
        a, b = p[i], p[i - 1]; c = (a[1] > q[:, 1]) != (b[1] > q[:, 1])
        with np.errstate(divide='ignore', invalid='ignore'): r ^= c & (q[:, 0] < (b[0] - a[0]) * (q[:, 1] - a[1]) / (b[1] - a[1]) + a[0])
    return r
def dist(p, q):
    a, b = p, np.roll(p, -1, 0); d = b - a; best = np.full(len(q), 9.)
    for i in range(len(p)): t = np.clip(((q - a[i]) @ d[i]) / max(d[i] @ d[i], 1e-12), 0, 1); best = np.minimum(best, np.linalg.norm(q - a[i] - t[:, None] * d[i], axis=1))
    return best
def inset(p, r):
    d = unit(np.roll(p, -1, 0) - p); e = np.roll(d, 1, 0); nd, ne = np.stack([-d[:, 1], d[:, 0]], 1), np.stack([-e[:, 1], e[:, 0]], 1); m = unit(nd + ne); return p + m * (r / np.maximum((m * nd).sum(1), 0.5))[:, None]

def frame(skin, q, off=0.0):
    e = 0.0015; p = skin(q[:, 0], q[:, 1]); a = skin(q[:, 0] + e, q[:, 1]) - skin(q[:, 0] - e, q[:, 1]); b = skin(q[:, 0], q[:, 1] + e) - skin(q[:, 0], q[:, 1] - e); n = unit(np.cross(b, a)); n = np.where((n * skin.out(p)).sum(1, keepdims=True) < 0, -n, n); return p + n * off, n

def panel(M, skin, outline, mat, holes=(), step=(0.07, 0.05), off=0.0, lip=0.005, deep=0.025, rows=(), mid=(), mirror=True, extra=None, bare=False):
    """One pressing: `outline` in (s, v), ccw or not. `mid`: values of s where the car is mirrored, so the metal simply goes on."""
    fold = VOID if DARK[0] and mat in (PAINT, GLOSS, RED) else mat; lip = min(lip, 0.0025 * max(1, COARSE[0] * 0.5)) if fold != mat else lip
    step = (step[0] * COARSE[0], step[1] * COARSE[0]); loops = [np.asarray(outline, float)] + [np.asarray(h, float) for h in holes]; loops = [l if (area(l) > 0) == (i == 0) else l[::-1] for i, l in enumerate(loops)]
    on = lambda q: np.any([np.abs(q[:, 0] - m) < 1e-4 for m in mid], axis=0) if len(mid) else np.zeros(len(q), bool)
    rings = []
    for l in loops:
        i = inset(l, lip); o = on(l); i[o, 0] = l[o, 0]; rings.append(i)
    lo, hi = loops[0].min(0), loops[0].max(0); xs = np.linspace(lo[0], hi[0], max(2, int((hi[0] - lo[0]) / step[0])) + 1)[1:-1]
    ys = np.linspace(lo[1], hi[1], max(2, int((hi[1] - lo[1]) / step[1])) + 1)[1:-1]; rows = np.array(rows, float); rows = rows[(rows > lo[1]) & (rows < hi[1])]
    if len(rows): ys = np.sort(np.concatenate([[y for y in ys if np.min(np.abs(rows - y)) > step[1] * 0.3], rows]))
    g = np.array([(x, y) for x in xs for y in ys]).reshape(-1, 2)
    if extra is not None and len(extra): g = np.concatenate([g[np.min(np.linalg.norm(g[:, None] - extra[None], axis=2), axis=1) > 0.022 * COARSE[0]], extra[::int(COARSE[0])]]) if len(g) else extra
    if len(g): ok = inside(rings[0], g) & (dist(rings[0], g) > step[1] * 0.3)
    if len(g):
        for r in rings[1:]: ok &= ~inside(r, g) & (dist(r, g) > step[1] * 0.3)
        g = g[ok]
    pts = np.concatenate(rings + [g]); faces, k = [], 0
    for r in rings: faces.append(list(range(k, k + len(r)))); k += len(r)
    co, _, fa, _, _, _ = delaunay_2d_cdt([Vector(p) for p in pts], [], faces, 2, 1e-7); q = np.array([tuple(c) for c in co]); f = [t for a in fa for t in ([a] if len(a) == 3 else [[a[0], a[i], a[i + 1]] for i in range(1, len(a) - 1)])]
    p, n = frame(skin, q, off); M.add(p, n, f, mat, mirror)
    for l, r in zip(loops, rings) if not bare else ():
        o = on(l) & on(np.roll(l, -1, 0)); a, an = frame(skin, r, off); b, bn = frame(skin, l, off - lip * 0.8); c, _ = frame(skin, l, off - deep); side = unit(b - a + bn * lip * 0.8); side[np.linalg.norm(l - r, axis=1) < 1e-6] = 0; N = len(l)
        P = np.concatenate([a, b, b, c]); Q = np.concatenate([an, an * 0.35 + side, side + an * 0.12, side]); idx = np.arange(N)[~o]; j = (idx + 1) % N
        for u, w in ((0, 1), (2, 3)): M.add(P, Q, np.concatenate([np.stack([idx + u * N, j + u * N, idx + w * N], 1), np.stack([j + u * N, j + w * N, idx + w * N], 1)]), fold, mirror)

def rib(M, skin, path, wide, high, mat, closed=False, step=0.03, sink=0.004, crown=0.45, mirror=True, ends=True):
    """A moulding laid along a line on the skin: chamfered, `wide` across and standing `high` off it."""
    p = np.asarray(path, float); p = dense(p, step, closed); p = p[::2] if COARSE[0] > 2 and closed and len(p) > 16 else p; N = len(p); d = (np.roll(p, -1, 0) - np.roll(p, 1, 0)); 
    if not closed: d[0], d[-1] = p[1] - p[0], p[-1] - p[-2]
    d = unit(d); w = np.stack([-d[:, 1], d[:, 0]], 1); sec = [(-0.5, -sink), (-0.5, high * 0.45), (-crown * 0.72, high * 0.9), (0, high), (crown * 0.72, high * 0.9), (0.5, high * 0.45), (0.5, -sink)]
    rows, nor = [], []; A, an = frame(skin, p, 0); B, _ = frame(skin, p + w * 0.002, 0); W = unit(B - A)
    for a, h in sec: c, cn = frame(skin, p + w * a * wide, 0); rows.append(A + W * a * wide + ((c - A) * an).sum(1)[:, None] * an + an * h)
    for (a, h), (nw, nh) in zip(sec, [(-1, 0), (-0.95, 0.4), (-0.35, 1), (0, 1), (0.35, 1), (0.95, 0.4), (1, 0)]): nor.append(W * nw + an * nh)
    P, Q, f = np.concatenate(rows), np.concatenate(nor), []; m = N if closed else N - 1
    for r in range(len(sec) - 1):
        for i in range(m): j = (i + 1) % N; f += [[r * N + i, r * N + j, r * N + N + i], [r * N + j, r * N + N + j, r * N + N + i]]
    M.add(P, Q, f, mat, mirror)
    if not closed and ends:
        for i, s in ((0, -1), (N - 1, 1)):
            t = unit(A[i] - A[i + (1 if i == 0 else -1)]); c = np.array([r[i] for r in rows]); M.add(c, np.tile(t, (len(c), 1)), [[0, k, k + 1] for k in range(1, len(c) - 1)], mat, mirror)

def solid(M, pos, size, mat, r=0.01, rot=(0, 0, 0), k=2, mirror=True, taper=(1, 1)):
    """A block with rounded edges. `taper` narrows it in x and y towards +z."""
    k = max(1, int(round(k / COARSE[0] ** 0.6))); a = np.array(size, float) / 2; r = min(r, a.min() * 0.999); P, Q, F = [], [], []; c = 0
    for ax in range(3):
        for s in (-1, 1):
            u, v = (ax + 1) % 3, (ax + 2) % 3; line = lambda h: np.concatenate([-h + r - r * np.cos(np.linspace(0, np.pi / 2, k + 1)) * 1, h - r + r * np.sin(np.linspace(0, np.pi / 2, k + 1))]); U, V = line(a[u]), line(a[v])
            X, Y = np.meshgrid(U, V, indexing='ij'); q = np.zeros(X.shape + (3,)); q[..., u], q[..., v], q[..., ax] = X, Y, s * a[ax]; core = np.clip(q, -(a - r), a - r); n = unit(q - core + 1e-12 * np.eye(3)[ax] * s); p = core + n * r
            nu, nv = X.shape; i = np.arange(nu * nv).reshape(nu, nv); f = np.concatenate([np.stack([i[:-1, :-1], i[1:, :-1], i[:-1, 1:]], -1).reshape(-1, 3), np.stack([i[1:, :-1], i[1:, 1:], i[:-1, 1:]], -1).reshape(-1, 3)]); P.append(p.reshape(-1, 3)); Q.append(n.reshape(-1, 3)); F.append(f + c); c += nu * nv
    P, Q, F = map(np.concatenate, (P, Q, F)); t = (P[:, 2:] / a[2] + 1) / 2; P[:, 0:1] *= 1 + (taper[0] - 1) * t; P[:, 1:2] *= 1 + (taper[1] - 1) * t
    R = turn(*rot); M.add(P @ R.T + np.array(pos), Q @ R.T, F, mat, mirror)

def turn(x, y, z):
    c, s = np.cos, np.sin; return np.array([[c(y), 0, s(y)], [0, 1, 0], [-s(y), 0, c(y)]]) @ np.array([[1, 0, 0], [0, c(x), -s(x)], [0, s(x), c(x)]]) @ np.array([[c(z), -s(z), 0], [s(z), c(z), 0], [0, 0, 1]])

def lathe(M, sec, mat, at=(0, 0, 0), axis='x', n=48, mirror=True, crease=0.5, rot=None):
    """Turned about an axis: `sec` is (radius, along)."""
    n = max(6, int(n / COARSE[0])); s = np.array(sec, float); P, Q, F = [], [], []; c = 0; t = np.linspace(0, 2 * np.pi, n + 1); d = np.diff(s, axis=0); en = unit(np.stack([d[:, 1], -d[:, 0]], 1))
    for i in range(len(d)):
        na = unit(en[i] + en[i - 1]) if i > 0 and en[i] @ en[i - 1] > crease else en[i]; nb = unit(en[i] + en[i + 1]) if i < len(d) - 1 and en[i] @ en[i + 1] > crease else en[i]
        for (r, a), (nr, nx) in ((s[i], na), (s[i + 1], nb)): P.append(np.stack([np.full(n + 1, a), r * np.cos(t), r * np.sin(t)], 1)); Q.append(np.stack([np.full(n + 1, nx), nr * np.cos(t), nr * np.sin(t)], 1))
        j = np.arange(n) + c; F += [np.stack([j, j + 1, j + n + 1], 1), np.stack([j + 1, j + n + 2, j + n + 1], 1)]; c += 2 * (n + 1)
    P, Q, F = map(np.concatenate, (P, Q, F)); sgn = 1
    if axis == 'z': R = np.array([[0, 0, 1], [0, 1, 0], [1, 0, 0]], float)
    elif axis == 'y': R = np.array([[0, 1, 0], [1, 0, 0], [0, 0, 1]], float)
    else: R = np.eye(3)
    if rot is not None: R = turn(*rot) @ R
    M.add(P @ R.T + np.array(at), Q @ R.T, F, mat, mirror)

def tube(M, path, r, mat, n=8, mirror=True, flat=1.0):
    p = np.array(path, float); n = max(5, int(n / COARSE[0] ** 0.5)); p = np.concatenate([p[:-1:2], p[-1:]]) if COARSE[0] > 2 and len(p) > 6 else p; d = unit(np.gradient(p, axis=0)); up = np.array([0, 1, 0.01]); a = unit(np.cross(d, up)); b = np.cross(a, d); t = np.linspace(0, 2 * np.pi, n + 1); P = p[:, None] + r * (a[:, None] * np.cos(t)[None, :, None] + flat * b[:, None] * np.sin(t)[None, :, None]); Q = P - p[:, None]; i = np.arange(P.shape[0] * (n + 1)).reshape(-1, n + 1)
    f = np.concatenate([np.stack([i[:-1, :-1], i[1:, :-1], i[:-1, 1:]], -1).reshape(-1, 3), np.stack([i[1:, :-1], i[1:, 1:], i[:-1, 1:]], -1).reshape(-1, 3)]); M.add(P.reshape(-1, 3), Q.reshape(-1, 3), f, mat, mirror)
    for e, s in ((0, -1), (-1, 1)): M.add(np.concatenate([[p[e]], P[e]]), np.tile(d[e] * s, (n + 2, 1)), [[0, k, k + 1] for k in range(1, n + 1)], mat, mirror)
