"""The skins a car is cut from: a lower body and a greenhouse, each a line round the car carried upwards and rolled over at the top."""
import numpy as np
from shapely.geometry import Polygon, Point
from shapely.ops import unary_union
from metal import *

def ring(pts, smooth=0.05, n=1600):
    """Half the plan of a car, nose to tail, evenly spaced and fair. Returns points and which control point each lies at."""
    p = np.array(pts, float); t = np.concatenate([[0], np.cumsum(np.sqrt(np.linalg.norm(np.diff(p, axis=0), axis=1)))]); k = np.linspace(0, t[-1], 6000); q = np.stack([curve(np.stack([t, p[:, i]], 1))(k) for i in (0, 1)], 1)
    a = np.concatenate([[0], np.cumsum(np.linalg.norm(np.diff(q, axis=0), axis=1))]); s = np.linspace(0, a[-1], n); q = np.stack([np.interp(s, a, q[:, i]) for i in (0, 1)], 1); mark = np.interp(s, a, k)
    w = max(1, int(smooth / (a[-1] / n))); g = np.exp(-0.5 * (np.arange(-3 * w, 3 * w + 1) / w) ** 2); g /= g.sum(); e = np.concatenate([(q[1:3 * w + 1] * [-1, 1])[::-1], q, (q[-3 * w - 1:-1] * [-1, 1])[::-1]]); q = np.stack([np.convolve(e[:, i], g, 'valid') for i in (0, 1)], 1); q[0, 0] = q[-1, 0] = 0
    return s, q, mark

class Skin:
    """`side`, `front`, `back`: how far in the metal lies at each height. `top(x, z)`: the lid it rolls into, with radius `r`."""
    def __init__(self, pts, top, r, side, front, back, swell=None, upper=None, rise=None, smooth=0.05):
        self.s, self.q, m = ring(pts, smooth); self.len = self.s[-1]; self.top, self.r, self.d, self.swell = top, r, (side, front, back), swell; self.q2 = None; self.rise = rise
        if upper is not None:
            s2, q2, m2 = ring(upper, smooth); at = m / m[-1]; self.q2 = np.stack([np.interp(at, m2 / m2[-1], q2[:, i]) for i in (0, 1)], 1); self.q2[0, 0] = self.q2[-1, 0] = 0
        side_ = np.where(self.q[:, 0] > self.q[:, 0].max() * 0.55)[0]; z = self.q[side_, 1]; ok = np.concatenate([[True], np.diff(np.minimum.accumulate(z)) < -1e-7]); self.zs, self.ss = z[ok][::-1], self.s[side_][ok][::-1]; h = len(self.s) // 2; self.xf, self.sf = np.maximum.accumulate(self.q[:h, 0]), self.s[:h]; self.xb, self.sb = np.maximum.accumulate(self.q[h:, 0][::-1]), self.s[h:][::-1]
    def z(self, z): return np.interp(z, self.zs, self.ss)
    def nose(self, x): return float(np.interp(x, self.xf, self.sf))
    def tail(self, x): return float(np.interp(x, self.xb, self.sb))
    def line(self, s, y):
        k = lambda q: np.stack([np.interp(s, self.s, q[:, 0]) + np.where(s < 0, s, 0) - np.where(s > self.len, s - self.len, 0), np.interp(s, self.s, q[:, 1])], -1)
        if self.q2 is None: return k(self.q)
        u = np.clip((y - self.rise[0]) / (self.rise[1] - self.rise[0]), -0.3, 1.2)[:, None]; return k(self.q) * (1 - u) + k(self.q2) * u
    def edge(self, s):
        """Height at which the roll begins."""
        s = np.atleast_1d(np.asarray(s, float)); y = np.full(len(s), self.rise[1] if self.rise else 1.0)
        for _ in range(3): p = self.at(s, y - self.r); y = self.top(p[:, 0], p[:, 1])
        return y - self.r
    def at(self, s, y, more=0.0):
        e = 0.004; p = self.line(s, y); t = self.line(s + e, y) - self.line(s - e, y); n = unit(np.stack([-t[:, 1], t[:, 0]], 1)); n = np.where((s < 1e-3)[:, None], [0, 1], np.where((s > self.len - 1e-3)[:, None], [0, -1], n)); side, front, back = self.d
        wx, wf, wb = n[:, 0] ** 2, np.maximum(n[:, 1], 0) ** 2, np.maximum(-n[:, 1], 0) ** 2; d = wx * side(y) + wf * front(y) + wb * back(y)
        if self.swell: d = d - self.swell(p[:, 1], y) * wx
        return p - n * (d + more)[:, None]
    def __call__(self, s, v):
        s, v = np.asarray(s, float), np.asarray(v, float); y0 = self.edge(s); r = self.r; a = np.clip((v - y0) / r, 0, np.pi / 2); past = np.maximum(v - y0 - r * np.pi / 2, 0); low = v <= y0
        p = self.at(s, np.where(low, v, y0), np.where(low, 0, r * (1 - np.cos(a)) + past)); lid = self.top(p[:, 0], p[:, 1]); y1 = self.at(s, y0); lid1 = self.top(y1[:, 0], y1[:, 1])
        y = np.where(low, v, y0 + r * np.sin(a) + (lid - lid1) * np.clip(np.sin(a), 0, 1)); return np.stack([p[:, 0], y, p[:, 1]], 1)
    def rim(self, s, over=0.05):
        """The v at which the metal has gone `over` metres in along the lid."""
        return self.edge(s) + self.r * np.pi / 2 + over
    def out(self, p): return np.stack([p[:, 0], np.maximum(p[:, 1] - self.edge(np.zeros(1))[0], 0) * 6 + 0.02, p[:, 2] * 0.4 + np.sign(p[:, 2]) * np.maximum(np.abs(p[:, 2]) - 1.9, 0) * 6], 1)

class Lid:
    """A panel seen from above: (x, z) with a height."""
    def __init__(self, top): self.top = top
    def __call__(self, x, z): return np.stack([x, self.top(x, z), z], 1)
    def out(self, p): return np.tile([0, 1., 0], (len(p), 1))

def poly(p): return Polygon(np.asarray(p))
def disc(s, y, r): return Point(s, y).buffer(r, 48)
def loops(shape):
    """The outlines of a cut shape, fine enough to follow the skin."""
    out = []
    for g in (shape.geoms if hasattr(shape, 'geoms') else [shape]):
        if g.area < 1e-4: continue
        out.append((dense(np.array(g.exterior.coords)[:-1], 0.03), [dense(np.array(i.coords)[:-1], 0.03) for i in g.interiors]))
    return out
