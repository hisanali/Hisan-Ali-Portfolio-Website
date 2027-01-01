"""Things every car has: wheels, mirrors, handles, lamps, wipers, plates."""
from metal import *

def wheel(M, x, y, z, R, wide, rim=0.76, spokes=12, twin=True, dish=0.03, mirror=True, face=RIM):
    """`x` is the outer face of the tyre; the wheel goes inwards from it."""
    far = COARSE[0] > 2; r, w = R * rim, wide; at = (x - w / 2, y, z); h = w / 2; o = dict(at=at, mirror=mirror)
    # Tyre: a square shoulder, a sidewall that swells a little, a bead that sits on the rim.
    tyre = [(r - 0.004, h - 0.022), (r + 0.004, h - 0.010), (r + 0.014, h - 0.002), (r + (R - r) * 0.32, h + 0.006), (r + (R - r) * 0.55, h + 0.004), (R - 0.03, h - 0.006), (R - 0.012, h - 0.018), (R - 0.003, h - 0.034), (R, h - 0.055)]
    lathe(M, [(a, b) for a, b in tyre][::-1] , RUBBER, n=72, crease=0.3, **o); lathe(M, [(a, -b) for a, b in tyre], RUBBER, n=72, crease=0.3, **o)
    lathe(M, [(r + (R - r) * 0.42, h + 0.009), (r + (R - r) * 0.38, h + 0.0085)], TRIM, n=72, **o)
    # Tread: ribs with grooves between them.
    xs = np.linspace(-(h - 0.055), h - 0.055, 5); g = 0.008; sec = []
    for i in range(4): sec += [(R, xs[i] + (g / 2 if i else 0)), (R, xs[i + 1] - (g / 2 if i < 3 else 0))] + ([(R - 0.008, xs[i + 1] - g / 2), (R - 0.008, xs[i + 1] + g / 2)] if i < 3 else [])
    if far: sec = [sec[0], sec[-1]]
    lathe(M, sec, RUBBER, n=72, crease=0.9, **o)
    # Rim: a polished lip, a dark barrel, and spokes that sweep back to the hub.
    f = h - 0.006; lathe(M, [(r - 0.016, f - 0.03), (r - 0.013, f - 0.006), (r - 0.006, f), (r + 0.001, f - 0.002), (r + 0.003, f - 0.012)][::1], face, n=72, crease=0.2, **o)
    lathe(M, [(r - 0.02, -h + 0.02), (r - 0.034, -0.02), (r - 0.018, f - 0.03)], VOID, n=48, **o); M.n[-1] *= -1; M.f[-1] = M.f[-1][:, ::-1]
    if mirror: M.n[-2] *= -1; M.f[-2] = M.f[-2][:, ::-1]
    hub = 0.062; k = 3 if far else 7 if COARSE[0] < 1.3 else 5
    def spoke(a, wa, wb, bend, mat, high=0.0):
        P, Q, F = [], [], []; t = np.linspace(0, 1, k + 1); rr = hub * 0.8 + (r - 0.012 - hub * 0.8) * t; ang = a + bend * np.sin(t * np.pi) + 0 * t; fx = f - 0.008 - dish * (1 - t) ** 1.6 + high; ww = (wa + (wb - wa) * t) * (1 + 0.5 * np.clip((t - 0.86) / 0.14, 0, 1) ** 2); c, s = np.cos(ang), np.sin(ang)
        sec = [(-1, -0.034), (-1, -0.006), (-0.62, 0), (0.62, 0), (1, -0.006), (1, -0.034)]; nor = [(-1, 0), (-0.9, 0.45), (-0.12, 1), (0.12, 1), (0.9, 0.45), (1, 0)]
        if far: sec, nor = [(-1, -0.02), (-0.8, 0), (0.8, 0), (1, -0.02)], [(-0.9, 0.3), (-0.3, 1), (0.3, 1), (0.9, 0.3)]
        for (u, d), (nu, nx) in zip(sec, nor): P.append(np.stack([fx + d, rr * c - u * ww / 2 * s, rr * s + u * ww / 2 * c], 1)); Q.append(np.stack([np.full(k + 1, nx), -nu * s, nu * c], 1))
        for j in range(len(sec) - 1):
            for i in range(k): q = j * (k + 1) + i; F += [[q, q + 1, q + k + 1], [q + 1, q + k + 2, q + k + 1]]
        M.add(np.concatenate(P) + at, np.concatenate(Q), F, mat, mirror)
    for i in range(spokes):
        a = 2 * np.pi * i / spokes + 0.1
        if twin: d = np.pi / spokes * 0.36; spoke(a - d, 0.024, 0.026, -0.02, face); spoke(a + d, 0.024, 0.026, 0.02, face)
        else: spoke(a, 0.045, 0.034, 0, face)
    c = f - 0.008 - dish; lathe(M, [(hub + 0.012, c - 0.03), (hub + 0.012, c - 0.003), (hub + 0.004, c + 0.003), (hub * 0.62, c + 0.003), (hub * 0.58, c + 0.008), (hub * 0.5, c + 0.011), (0.0001, c + 0.012)][::-1], face, n=36, crease=0.7, **o); M_flip(M, mirror)
    if far: lathe(M, [(r * 0.78, 0.0), (r * 0.78, 0.022), (0.02, 0.026)], STEEL, n=48, **o); return
    for i in range(6): a = 2 * np.pi * i / 6 + 0.2; lathe(M, [(0.0001, c + 0.009), (0.006, c + 0.009), (0.0075, c + 0.002)][::-1], STEEL, at=(at[0], y + hub * 0.83 * np.cos(a), z + hub * 0.83 * np.sin(a)), n=6, mirror=mirror)
    # Brake: a drilled disc and its caliper.
    lathe(M, [(r * 0.78, 0.0), (r * 0.78, 0.022), (r * 0.42, 0.022), (r * 0.40, 0.034), (0.02, 0.034)], STEEL, n=48, **o)
    for i in range(-3, 4): a = 0.35 + i * 0.105; solid(M, (at[0] + 0.02, y + r * 0.66 * np.sin(a), z + r * 0.66 * np.cos(a)), (0.075, 0.072, 0.03), TRIM, 0.006, (np.pi / 2 - a - np.pi / 2, 0, 0), 1, mirror)

def M_flip(M, mirror):
    pass

def mirror(M, x, y, z, w=0.24, h=0.17, d=0.13, foot=0.1):
    """A door mirror: a shell with a flat back for the glass, on a short dark foot."""
    nu, nv = (14, 6) if COARSE[0] > 2 else (28, 14); P, Q = [], []
    for i in range(nv + 1):
        f = i / nv; k = (1 - f ** 2.6) ** (1 / 2.2)
        for j in range(nu + 1):
            a = 2 * np.pi * j / nu; c, s = np.cos(a), np.sin(a); e = 2 / 3.6; P.append([x + w / 2 * np.sign(c) * abs(c) ** e * k * (1 - 0.0 * f), y + h / 2 * np.sign(s) * abs(s) ** e * k * (1.0 + 0.10 * c), z + d * f - 0.10 * (np.sign(c) * abs(c) ** e * k) * w])
    P = np.array(P); G = P.reshape(nv + 1, nu + 1, 3); du = np.gradient(G, axis=1); du[:, 0] = du[:, -1] = (G[:, 1] - G[:, -2]) / 2; dv = np.gradient(G, axis=0); n = np.cross(du, dv); mid = np.array([x, y, z]); n[-1] = [0, 0, 1]; n = np.where(((G - mid) * n).sum(-1, keepdims=True) < 0, -n, n); i = np.arange((nv + 1) * (nu + 1)).reshape(nv + 1, -1); tri = lambda a, b: np.concatenate([np.stack([i[a:b, :-1], i[a + 1:b + 1, :-1], i[a:b, 1:]], -1).reshape(-1, 3), np.stack([i[a + 1:b + 1, :-1], i[a + 1:b + 1, 1:], i[a:b, 1:]], -1).reshape(-1, 3)])
    q = lambda k: (G[..., 1] > y - h * 0.24).reshape(-1)
    f = tri(0, nv); up = q(0)[f].all(1); M.add(P, n.reshape(-1, 3), f[up], PAINT); M.add(P, n.reshape(-1, 3), f[~up], GLOSS)
    back = G[0]; c = back.mean(0); inn = c + (back - c) * 0.93; M.add(np.concatenate([back, inn - [0, 0, 0.006]]), np.tile([0, 0, -1.], (2 * nu + 2, 1)), np.concatenate([np.stack([np.arange(nu), np.arange(nu) + 1, np.arange(nu) + nu + 1], 1), np.stack([np.arange(nu) + 1, np.arange(nu) + nu + 2, np.arange(nu) + nu + 1], 1)]), GLOSS)
    pane = c + (back - c) * 0.93 + [0, 0, 0.004]; M.add(np.concatenate([[c + [0, 0, 0.004]], pane]), np.tile([0, 0, -1.], (nu + 2, 1)), [[0, k, k + 1] for k in range(1, nu + 1)], CHROME)
    solid(M, (x - w / 2 - foot / 2 + 0.02, y - h * 0.40, z + 0.045), (foot + 0.07, 0.045, 0.085), GLOSS, 0.016); solid(M, (x + w / 2 - 0.035, y - 0.012, z + d * 0.52), (0.07, 0.014, 0.05), AMBER, 0.005, (0, 0.5, 0))

def handle(M, skin, s, v, long=0.2, mat=PAINT):
    """A pull that stands off the door over a scooped recess."""
    c = rounded([(s - long * 0.42, v - 0.022), (s + long * 0.42, v - 0.022), (s + long * 0.42, v + 0.022), (s - long * 0.42, v + 0.022)], 0.02, 0.02); panel(M, skin, c, GLOSS, off=0.001, lip=0.002, deep=0.004)
    p = np.linspace(-0.5, 0.5, 15); path = np.stack([s + p * long, np.full(15, v)], 1); A, n = frame(skin, path, 0); h = 0.030 * (1 - np.abs(2 * p) ** 6) + 0.004; tube(M, A + n * h[:, None], 0.0125, mat, 10, flat=1.0)

def plate(M, y, z, rx=0.0, back=False):
    s = -1 if back else 1; solid(M, (0, y, z), (0.36, 0.125, 0.012), TRIM, 0.004, (rx, 0, 0), 1, False); solid(M, (0, y, z + s * 0.004), (0.345, 0.11, 0.012), PLATE, 0.003, (rx, 0, 0), 1, False)
    for i, x in enumerate((-0.125, -0.085, -0.045, 0.035, 0.075, 0.115)): solid(M, (x, y - 0.004, z + s * 0.0065), (0.026, 0.056, 0.01), VOID, 0.002, (rx, 0, 0), 1, False)

def lens(M, at, r, n, mat=CLEAR):
    """A projector: bright ring, dark bowl and a glass eye, looking along n (x and z)."""
    ry = np.arctan2(n[0], n[2]); q = dict(at=at, axis='z', n=32, rot=(0, ry, 0)); lathe(M, [(r * 1.0, -0.03), (r * 1.0, 0.004), (r * 0.94, 0.008), (r * 0.86, 0.004), (r * 0.80, -0.012)], CHROME, crease=0.3, **q); t = np.linspace(np.pi / 2, 0.0, 9); lathe(M, [(r * 0.8 * np.sin(a) + 1e-4, -0.012 + r * 0.42 * np.cos(a)) for a in t[::1]], mat, crease=0.1, **q)
