"""The Grandee: a full-size luxury estate-wagon off-roader. The proportions of its kind, with a face, a badge and details of its own."""
from body import *; from parts import *; from shapely.geometry import LineString; import metal
FA, RA, WY, WR, AR = 1.56, -1.47, 0.42, 0.42, 0.470  # axles, wheel centre and radius, wheel arch radius
BELT, FLARE = 1.292, 0.565
ease = lambda t: (lambda u: u * u * (3 - 2 * u))(np.clip(t, 0, 1))

lid_z = curve([(2.54, 1.150), (2.38, 1.196), (2.0, 1.234), (1.6, 1.262), (1.25, 1.288), (0.9, 1.297), (-2.7, 1.297)])
def lid(x, z):
    x = np.abs(x); on = ease((z - 0.95) / 0.5); w = 0.40 + 0.20 * np.clip((2.4 - z) / 1.2, 0, 1)
    return lid_z(z) + on * (0.018 * (1 - (x / 0.95) ** 2) + 0.022 / (1 + np.exp((x - w) / 0.020)) - 0.012 * np.exp(-((x - w - 0.09) / 0.07) ** 2))
side = straight([(0.30, 0.105), (0.40, 0.050), (0.50, 0.012), (0.585, 0.002), (0.655, 0.022), (0.86, 0.008), (1.07, 0.0), (1.12, 0.004), (1.30, 0.030)], 0.034)
front = straight([(0.30, 0.10), (0.42, 0.03), (0.58, 0.0), (0.66, 0.012), (1.12, 0.030), (1.20, 0.045)], 0.03)
back = straight([(0.30, 0.10), (0.46, 0.015), (0.66, 0.0), (0.72, 0.030), (1.0, 0.030), (1.30, 0.060)], 0.02)
def swell(z, y):
    k = 0
    for c in (FA, RA): d = np.hypot(z - c, y - WY); k = k + 0.024 * ease((FLARE - d) / 0.030) + 0.016 * np.exp(-((z - c) / 0.50) ** 2) * ease((y - 0.35) / 0.4) * ease((1.24 - y) / 0.45)
    return k
B = Skin([(0, 2.500), (0.48, 2.478), (0.77, 2.410), (0.915, 2.275), (0.968, 2.05), (0.980, 1.7), (0.980, 0.9), (0.980, 0), (0.980, -1.5), (0.970, -2.08), (0.930, -2.38), (0.81, -2.505), (0.48, -2.555), (0, -2.570)], lid, 0.060, side, front, back, swell, smooth=0.035)

roof_z = curve([(0.62, 1.825), (0.30, 1.880), (-0.3, 1.922), (-1.2, 1.924), (-1.9, 1.902), (-2.4, 1.862)])
roof = lambda x, z: roof_z(z) + 0.020 * (1 - (np.abs(x) / 0.78) ** 2)
none = lambda y: np.zeros_like(y); bow = lambda y: 0.016 * ((np.clip(y, 1.25, 1.95) - 1.55) / 0.33) ** 2
G = Skin([(0, 1.360), (0.45, 1.315), (0.755, 1.185), (0.885, 0.985), (0.918, 0.62), (0.918, 0), (0.914, -1.3), (0.900, -2.05), (0.862, -2.31), (0.74, -2.415), (0.4, -2.455), (0, -2.465)], roof, 0.055, bow, none, none,
         upper=[(0, 0.455), (0.40, 0.430), (0.665, 0.345), (0.757, 0.205), (0.788, -0.05), (0.794, -0.5), (0.792, -1.3), (0.782, -1.88), (0.745, -2.09), (0.645, -2.180), (0.35, -2.215), (0, -2.225)], rise=(1.28, 1.875), smooth=0.035)
Z = lambda z: float(B.z(z))
def GZ(z, y=1.30):
    q = G.line(G.s, np.full(len(G.s), y)); k = np.where(q[:, 0] > q[:, 0].max() * 0.55)[0]; return float(np.interp(-z, -q[k, 1], G.s[k]))
half = poly([(0, 0), (9, 0), (9, 3), (0, 3)])

class Parts(dict):
    def __missing__(self, k): self[k] = Mesh(); return self[k]

def build():
    P = Parts(); M = P['body']; g = 0.0035  # half a gap between two panels
    arch = lambda z, r=AR: disc(Z(z), WY + 0.006, r); wheels = unary_union([arch(FA), arch(RA)])
    top = lambda a, b, over=0.03, n=40: [(s, float(B.rim(s, over)[0])) for s in np.linspace(a, b, n)]
    # Points along the fold of each wheel arch, so that it is drawn crisply.
    folds = np.concatenate([np.array([(Z(z) + r * np.cos(a), WY + r * np.sin(a)) for a in np.linspace(-0.1, np.pi + 0.1, 44 if metal.COARSE[0] < 2 else 24)]) for z in (FA, RA) for r in ((FLARE - 0.034, FLARE - 0.017, FLARE) if metal.COARSE[0] < 2 else (FLARE - 0.032, FLARE + 0.002, FLARE + 0.055))])
    def press(M, shape, mat, skin=B, folded=False, **k):
        for o, h in loops(shape):
            if folded: d = np.min([dist(l, folds) for l in [o] + h], axis=0); k['extra'] = folds[inside(o, folds) & (d > 0.014)]
            panel(M, skin, o, mat, h, **k)
    # ---- The sides, from the front wing to the rear quarter.
    fz, d0, d1, d2, tz = 2.10, 0.90, -0.30, -1.27, -2.27; low, hi = 0.445, 1.262; rows = (0.50, 0.585, 0.62, 0.655, 0.86, 1.07, 1.12); o = dict(rows=rows, folded=True, step=(0.06, 0.045))
    wing = poly([(Z(fz) + g + 0.0, 0.36), (Z(d0) - g, 0.36)] + top(Z(d0) - g, Z(fz) + g)).difference(wheels); press(M, wing, PAINT, **o)
    dr = lambda a, b: poly(rounded([(Z(a) + g, low), (Z(b) - g, low), (Z(b) - g, hi), (Z(a) + g, hi)], 0.03))
    press(P['door1'], dr(d0, d1), PAINT, **o); press(P['door2'], dr(d1, d2).difference(arch(RA, FLARE + 0.012)), PAINT, **o)
    quarter = poly([(Z(d2) + g, 0.36), (Z(tz) - g, 0.36), (Z(tz) - g, hi), (Z(d2) + g, hi)]); keep = arch(RA, FLARE + 0.012 - 2 * g).intersection(poly([(Z(d1), 0.36), (Z(d2) + 3 * g, 0.36), (Z(d2) + 3 * g, 1.1), (Z(d1), 1.1)]))
    flap = poly(rounded([(Z(-1.98), 0.93), (Z(-2.14), 0.93), (Z(-2.14), 1.11), (Z(-1.98), 1.11)], 0.03, 0.02)); quarter = unary_union([quarter, keep]).difference(wheels)
    press(M, quarter.difference(flap.buffer(0.004)), PAINT, **o); press(M, flap, PAINT)
    sill = poly([(Z(FA - AR), 0.33), (Z(RA + AR), 0.33), (Z(RA + AR), low - 2 * g), (Z(FA - AR), low - 2 * g)]).difference(wheels); press(M, sill, GLOSS)
    solid(M, (0.925, 0.340, 0.045), (0.17, 0.060, 1.98), TRIM, 0.018); solid(M, (1.006, 0.334, 0.045), (0.010, 0.012, 1.94), CHROME, 0.004)
    for d, a, b in (('door1', d0 - 0.04, d1), ('door2', d1, -0.97)):
        rib(P[d], B, [(Z(a) + 0.02, 0.487), (Z(b) - 0.02, 0.487)], 0.030, 0.012, GLOSS)
    rib(P['door1'], B, [(Z(d0 - 0.05), 0.500), (Z(d0 - 0.36), 0.500)], 0.036, 0.018, GLOSS)
    for z in (FA, RA):  # wheel wells
        n0 = 30; t = np.linspace(-0.10, np.pi + 0.10, n0 + 1); r = AR + 0.012; p = np.array([[x, WY + r * np.sin(a), z + r * np.cos(a)] for x in (0.55, 0.962) for a in t]); n = np.array([[0, -np.sin(a), -np.cos(a)] for _ in (0, 1) for a in t]); i = np.arange(n0); M.add(p, n, np.concatenate([np.stack([i, i + 1, i + n0 + 1], 1), np.stack([i + 1, i + n0 + 2, i + n0 + 1], 1)]), VOID)
        c = np.concatenate([[[0.55, WY, z]], p[:n0 + 1]]); M.add(c, np.tile([1., 0, 0], (n0 + 2, 1)), [[0, k, k + 1] for k in range(1, n0 + 1)], VOID)
    for at, size in (((0, 0.38, 0.045), (1.72, 0.12, 2.1)), ((0, 0.45, FA + 0.12), (1.06, 0.2, 1.4)), ((0, 0.42, -1.78), (1.06, 0.14, 1.3))): solid(M, at, size, VOID, 0.02, k=1, mirror=False)
    panel(M, B, [(Z(1.08), 0.42), (Z(-0.98), 0.42), (Z(-0.98), 1.22), (Z(1.08), 1.22)], VOID, off=-0.032, lip=0.001, deep=0.002, step=(0.2, 0.15))
    # ---- The nose: one deep moulding with the grille, the lamps and the intakes let into it.
    xs = B.nose; e = Z(fz) - g; snap0 = lambda o: np.stack([np.where(o[:, 0] < 0.003, 0, o[:, 0]), o[:, 1]], 1)
    face = poly([(0, 0.45), (e, 0.45)] + top(e, 0.0)).difference(wheels)
    ends = lambda s: s.intersection(half)
    grille = poly(rounded([(-0.4, 0.640), (xs(0.44), 0.640, 0.09), (xs(0.560), 0.720, 0.07), (xs(0.615), 1.105, 0.030), (-0.4, 1.118)], 0.03, 0.02))
    strip = poly(rounded([(xs(0.645), 1.070), (xs(0.645), 1.098), (Z(2.12), 1.118, 0.012), (Z(2.17), 1.055, 0.012), (Z(2.24), 1.055), (Z(2.24), 1.078, 0.02)], 0.006, 0.02))
    lamp = poly(rounded([(xs(0.690), 0.80), (xs(0.775), 1.022, 0.02), (Z(2.235), 1.030, 0.02), (Z(2.265), 0.60, 0.02), (xs(0.845), 0.555, 0.02), (xs(0.745), 0.615, 0.02)], 0.015, 0.02))
    intake = poly(rounded([(-0.4, 0.462), (xs(0.70), 0.470, 0.015), (xs(0.62), 0.560, 0.02), (-0.4, 0.560)], 0.02, 0.02)); slot = poly(rounded([(xs(0.735), 0.468), (Z(2.12), 0.480), (Z(2.12), 0.498), (xs(0.72), 0.494)], 0.008, 0.02))
    holes = ends(unary_union([grille, strip, lamp, intake, slot])); press(M, face.difference(holes), PAINT, mid=(0,), step=(0.05, 0.04), deep=0.035)
    back_ = lambda s, d, m=VOID: [panel(M, B, snap0(o), m, off=-d, lip=0.001, deep=0.002, mid=(0,), step=(0.12, 0.09), bare=True) for o, _ in loops(ends(s.simplify(0.006).buffer(0.03, join_style=2)))]
    back_(grille, 0.060); back_(intake, 0.055); back_(strip, 0.016, GLOSS); back_(lamp, 0.030, GLOSS); back_(slot, 0.02, GLOSS)
    chin = poly([(0, 0.335), (e, 0.335), (e, 0.45 - 2 * g), (0, 0.45 - 2 * g)]).difference(wheels); press(M, chin, TRIM, mid=(0,), step=(0.08, 0.05), off=-0.004); rib(M, B, [(0, 0.405), (xs(0.62), 0.405)], 0.030, -0.001, VOID, ends=False)
    def trace(s, d, w, h, m, sk=B, sink=0.012):
        p = dense(np.array(s.buffer(d).exterior.coords)[:-1], 0.02); k = np.where(p[:, 0] < 0)[0]
        if len(k):
            j = [i for i in range(len(p)) if p[i, 0] < 0 <= p[(i + 1) % len(p), 0]][0]; c = np.roll(p, -(j + 1), axis=0); c = c[c[:, 0] >= 0]; a, b = c[0].copy(), c[-1].copy(); a[0] = b[0] = 0; rib(M, sk, np.concatenate([[a], c[c[:, 0] > 0.004], [b]]), w, h, m, sink=sink, ends=False)
        else: rib(M, sk, p, w, h, m, True, sink=sink)
    trace(grille, -0.004, 0.034, 0.012, GLOSS, sink=0.05); trace(grille, -0.030, 0.009, 0.007, SATIN, sink=0.045)
    # The mesh: dark bright-edged links, each row half a step along from the last.
    inner = grille.buffer(-0.034); a, b = 0.062, 0.0260; y0 = 0.655 if metal.COARSE[0] < 2 else 9
    for i in range(19):
        y = y0 + i * b; pts = [(k * a / 2, y + (0.0070 if (k + i) % 2 else -0.0070)) for k in range(0, 40)]; c = LineString(pts).intersection(inner)
        for l in (c.geoms if hasattr(c, 'geoms') else [c]):
            if l.is_empty or l.length < 0.01: continue
            q = np.array(l.coords); A, n = frame(B, q, -0.012); m = len(q); up = np.array([0, 0.0038, 0]); f = n * 0.004; F = []; pt = np.concatenate([A - up - f, A - up * 0.6, A + up * 0.6, A + up - f]); nr = np.concatenate([[0, -1, 0] + n * 0.4, n + [0, -0.3, 0], n + [0, 0.3, 0], [0, 1, 0] + n * 0.4])
            for r in range(3): F += [t for j in range(m - 1) for t in ([r * m + j, r * m + j + 1, r * m + m + j], [r * m + j + 1, r * m + m + j + 1, r * m + m + j])]
            M.add(pt, nr, F, RIM)
        for k in range(0, 40):
            if (k + i) % 2 or i == 18: continue
            x = k * a / 2
            if x and inner.contains(Point(x, y + 0.007)) and inner.contains(Point(x, y + b - 0.007)): A, n = frame(B, np.array([(x - 0.002, y), (x + 0.002, y), (x - 0.002, y + b), (x + 0.002, y + b)]), -0.015); M.add(A, n, [[0, 1, 2], [1, 3, 2]], RIM)
    if metal.COARSE[0] >= 2:
        for i in range(8): y = 0.67 + i * 0.056; q = np.array(LineString([(0, y), (1, y)]).intersection(inner).coords); len(q) and rib(M, B, q, 0.010, -0.012, RIM, sink=0.02, ends=False, step=0.2)
    # Our own badge: an upright oval with a rising road across it.
    p0, n0 = frame(B, np.array([(0.0, 0.985)])); tilt = float(-np.arcsin(n0[0, 1])); at = p0[0] + n0[0] * 0.012
    lathe(M, [(0.052, -0.02), (0.052, 0.006), (0.047, 0.010), (0.042, 0.006)][::-1], CHROME, at=at, axis='z', n=36, mirror=False, rot=(tilt, 0, 0)); lathe(M, [(0.0001, 0.005), (0.043, 0.005)], GLOSS, at=at, axis='z', n=36, mirror=False, rot=(tilt, 0, 0)); solid(M, at + n0[0] * 0.006, (0.074, 0.012, 0.008), CHROME, 0.003, (tilt, 0, 0.5), 2, False); solid(M, at + n0[0] * 0.006 + [0.006, -0.020, 0], (0.044, 0.009, 0.008), CHROME, 0.003, (tilt, 0, 0.5), 2, False)
    for i in range(4): y = 0.483 + i * 0.019; rib(M, B, [(0, y), (xs(0.655 - i * 0.012), y)], 0.007, -0.012, SATIN, sink=0.03, ends=False)
    rib(M, B, [(Z(2.14), 0.489), (xs(0.73), 0.482)], 0.008, 0.002, SATIN)
    # The thread of light under the bonnet, and the tall lamps: dark louvres, a stack of glass blocks and an upright bar of light.
    rib(M, B, [(xs(0.655), 1.083), (Z(2.225), 1.094), (Z(2.150), 1.097)], 0.016, 0.001, GLOW, sink=0.02)
    lp = lambda t: xs(0.868) + 0.0 * t
    lx = lambda y: 0.846 + 0.030 * (y - 0.6) / 0.4
    rib(M, B, [(xs(lx(y) + 0.030), y) for y in (0.582, 0.72, 0.86, 1.008)], 0.030, 0.000, GLOW, sink=0.04)
    for i in range(9):
        y = 0.607 + i * 0.047; p, n = frame(B, np.array([(xs(lx(y) - 0.012), y)]), -0.012); ry = float(np.arctan2(n[0, 0], n[0, 2])); solid(M, p[0], (0.042, 0.038, 0.030), CHROME, 0.006, (0, ry, 0), 1) if metal.COARSE[0] < 2 else 0; solid(M, p[0] + n[0] * 0.006, (0.032, 0.029, 0.026), CLEAR, 0.009, (0, ry, 0), 1)
    for i in range(0, 10, 1 if metal.COARSE[0] < 2 else 3):
        y = 0.628 + i * 0.041; x0 = 0.745 - 0.055 * min(1, (y - 0.61) / 0.19) + 0.085 * max(0, (y - 0.80) / 0.222); rib(M, B, [(xs(x0 + 0.018), y), (xs(lx(y) - 0.050), y)], 0.010, -0.006, SATIN if i % 5 == 0 else RIM, sink=0.03, step=0.06)
    rib(M, B, [(xs(0.735), 0.600), (xs(0.83), 0.572), (Z(2.275), 0.612)], 0.010, 0.002, RIM, sink=0.03)
    amber = [(Z(FA) + (FLARE - 0.045) * np.cos(a), WY + 0.006 + (FLARE - 0.045) * np.sin(a)) for a in np.linspace(np.pi - 0.42, np.pi - 0.85, 9)]; rib(M, B, amber, 0.034, 0.006, AMBER)
    # ---- Bonnet: a clamshell with a raised middle; behind it the black scuttle.
    L = Lid(lid); ru = lambda s, k: [(p[0], p[2]) for p in B(s, B.rim(s, 0.03 + k * g))]
    o = np.array([(0, 1.275), (0.42, 1.240), (0.76, 1.115)] + ru(np.linspace(Z(1.09), Z(fz), 26), 2) + ru(np.linspace(Z(fz), 0, 28), 2)[1:]); panel(M, L, dense(o, 0.04), PAINT, step=(0.040, 0.07), mid=(0,), deep=0.03)
    panel(M, L, dense(np.array([(0, 0.9), (0.86, 0.9), (0.905, 1.09), (0.80, 1.20), (0.42, 1.33), (0, 1.36)]), 0.08), TRIM, mid=(0,), off=-0.022, lip=0.001, deep=0.003, step=(0.1, 0.08))
    panel(M, L, dense(np.array([(0, 0.9), (0.86, 0.9), (0.86, 2.0), (0.6, 2.32), (0, 2.42)]), 0.1), VOID, mid=(0,), off=-0.05, lip=0.001, deep=0.003, step=(0.2, 0.2))
    # The shoulder under the glass.
    m = 60; ss = np.linspace(Z(d0) - g, Z(tz), m); a = B(ss, np.full(m, hi - 0.008)); q0 = a + [-0.004, 0.006, 0]; q1 = q0 + [-0.080, 0.032, 0]; i = np.arange(m - 1); M.add(np.concatenate([q0, q1]), np.tile([0.25, 1, 0], (2 * m, 1)), np.concatenate([np.stack([i, i + 1, i + m], 1), np.stack([i + 1, i + m + 1, i + m], 1)]), GLOSS)
    # ---- Greenhouse: painted roof and front posts, one long dark window line, tall lamps at the back.
    gx = G.nose; dome = lambda a, b, over=0.02, n=30: [(s, float(G.rim(s, over)[0])) for s in np.linspace(a, b, n)]
    f0 = gx(0.822); T = G.len; tl = G.tail(0.70); right = poly([(0, 0), (T, 0), (T, 3), (0, 3)])
    screen = ends(poly(rounded([(-0.5, 1.255), (f0, 1.255, 0.03), (f0 - 0.030, 1.790, 0.06), (-0.5, 1.812)], 0.03, 0.03)))
    P_ = lambda z, y, *r: (GZ(z, y), y, *r)
    dlo = poly(rounded([P_(1.015, 1.288, 0.012), P_(-1.24, 1.288, 0.05), P_(-1.44, 1.338, 0.05), P_(-2.235, 1.338, 0.01), P_(-2.075, 1.850, 0.01), P_(-0.9, 1.868), P_(0.115, 1.852, 0.20)], 0.02, 0.03))
    w1 = poly(rounded([P_(0.960, 1.310, 0.012), P_(-0.235, 1.310), P_(-0.235, 1.846), P_(0.105, 1.836, 0.18)], 0.018, 0.03))
    w2 = poly(rounded([P_(-0.365, 1.310), P_(-1.030, 1.310), P_(-1.030, 1.848), P_(-0.365, 1.848)], 0.018, 0.03)); w2b = poly(rounded([P_(-1.070, 1.310), P_(-1.232, 1.310), P_(-1.112, 1.848), P_(-1.070, 1.848)], 0.010, 0.03))
    w3 = poly(rounded([P_(-1.475, 1.356), P_(-2.170, 1.356), P_(-2.040, 1.836), P_(-1.330, 1.848)], 0.025, 0.03))
    rg = poly(rounded([(tl + 0.03, 1.355), (T + 0.5, 1.345), (T + 0.5, 1.80), (tl + 0.045, 1.80)], 0.03, 0.03)).intersection(right)
    tail = poly(rounded([(G.tail(0.885), 1.25), (G.tail(0.775), 1.25), (G.tail(0.715), 1.812), (G.tail(0.775), 1.812)], 0.012, 0.03))
    side_black = poly([P_(-2.20, 1.338), (G.tail(0.70), 1.338), (G.tail(0.70), 1.850), P_(-2.05, 1.850)])  # the dark post between the side glass and the lamp
    black = unary_union([dlo, side_black]).difference(tail.buffer(0.003))
    shell = poly([(0, 1.262), (T, 1.262)] + dome(T, 0, 0.02, 90 if metal.COARSE[0] < 2 else 46)).difference(unary_union([screen, black.buffer(0.0005), rg, tail])); press(M, shell, PAINT, G, mid=(0, T), step=(0.06, 0.05), deep=0.03)
    snap = lambda o: np.stack([np.where(o[:, 0] < 0.003, 0, np.where(o[:, 0] > T - 0.003, T, o[:, 0])), o[:, 1]], 1)
    pane = lambda M, s, off=-0.007, m=GLASS: [panel(M, G, snap(o), m, off=off, lip=0.0005, mid=(0, T), step=(0.09, 0.09), bare=True) for o, _ in loops(s)]
    pane(M, screen.buffer(-0.002)); pane(M, rg.buffer(-0.002))
    cut = black.difference(unary_union([w1, w2, w2b, w3]))
    m1, m2 = GZ(-0.30), GZ(-1.34); box = lambda a, b: poly([(a, 1), (b, 1), (b, 2), (a, 2)]); lean = lambda s, o_: poly([(GZ(-1.36) + s, 1.0), (GZ(-1.36) + s, 1.288), (GZ(-1.225, 1.87) + s, 1.87), (GZ(-1.225, 1.87) + s, 2.0), (o_, 2.0), (o_, 1.0)])
    for d, s, area_ in (('door1', w1, box(0, m1 - g)), ('door2', unary_union([w2, w2b]), lean(-g, m1 + g)), ('body', w3, lean(g, T))): press(P[d], cut.intersection(area_), GLOSS, G, off=-0.003, deep=0.02, lip=0.002); pane(P[d], s, -0.007)
    bot = lambda a, b: [(s, 1.283) for s in np.linspace(a, b, 12)]
    for d, a, b in (('door1', GZ(1.0), m1 - g), ('door2', m1 + g, GZ(-1.24))): rib(P[d], G, bot(a, b), 0.014, 0.007, GLOSS, sink=0.02)
    # Roof skin between two dark ditches, black rails on it, an aerial fin.
    R = Lid(roof); s_ = np.linspace(0.0, T, 90 if metal.COARSE[0] < 2 else 46); ro = G(s_, G.rim(s_, 0.02 + 2 * g)); panel(M, R, dense(ro[:, [0, 2]], 0.05), PAINT, mid=(0,), step=(0.10, 0.10), deep=0.012)
    panel(M, R, dense(ro[:, [0, 2]] * [0.99, 1], 0.2), VOID, mid=(0,), off=-0.02, lip=0.001, deep=0.002, step=(0.3, 0.3))
    m = 30; rz = np.linspace(-0.02, -1.98, m); up = 0.034 * np.clip(np.minimum((-0.02 - rz) / 0.30, (rz + 1.98) / 0.22), 0, 1) ** 0.6; tube(M, np.stack([np.full(m, 0.655), roof(np.full(m, 0.655), rz) + 0.004 + up, rz], 1), 0.016, GLOSS, 8, flat=0.8)
    for z in (-0.72, -1.36): solid(M, (0.655, float(roof(0.655, np.array([z]))[0]) + 0.016, z), (0.020, 0.034, 0.08), GLOSS, 0.006)
    solid(M, (0, float(roof(0, np.array([-0.10]))[0]) + 0.022, -0.10), (0.060, 0.056, 0.17), PAINT, 0.022, (0.05, 0, 0), 3, False, (0.45, 0.45))
    # ---- The tail: lift gate, bumper, lamps from the bumper to the roof.
    bt = B.tail; e2 = Z(tz) + g; TT = B.len; R_ = poly([(0, 0), (TT, 0), (TT, 3), (0, 3)])
    lampb = poly(rounded([(bt(0.935), 0.790), (bt(0.800), 0.790), (bt(0.785), 1.40), (bt(0.925), 1.40)], 0.012, 0.03)); under = poly([(0, 0), (99, 0), (99, hi), (0, hi)])
    corner = poly([(e2, 0.72 + g), (bt(0.79) - g, 0.72 + g), (bt(0.79) - g, hi), (e2, hi)]).difference(lampb); press(M, corner, PAINT, step=(0.04, 0.05))
    gate = poly([(bt(0.79) + g, 0.72 + g), (TT, 0.72 + g), (TT, hi), (bt(0.79) + g, hi)]); recess = poly(rounded([(bt(0.30), 0.88), (TT + 0.4, 0.88), (TT + 0.4, 1.085), (bt(0.34), 1.085)], 0.03, 0.03)).intersection(R_); press(P['gate'], gate.difference(recess), PAINT, mid=(TT,), step=(0.06, 0.05))
    panel(P['gate'], B, loops(recess.buffer(0.01).intersection(R_))[0][0], PAINT, off=-0.024, lip=0.001, deep=0.002, mid=(TT,), step=(0.06, 0.05))
    m = 60; sg = np.linspace(e2, TT, m); a = B(sg, np.full(m, hi - 0.006)); b = G(np.interp(np.arange(m), [0, m - 1], [GZ(-2.20), T]), np.full(m, hi + 0.018)); i = np.arange(m - 1); lit = (sg[:-1] > bt(0.925) - 0.004) & (sg[1:] < bt(0.785) + 0.012)
    for on, mat in ((i[~lit], PAINT), (i[lit], RED)): M.add(np.concatenate([a, b]), np.tile([0, 1., -0.35], (2 * m, 1)), np.concatenate([np.stack([on, on + 1, on + m], 1), np.stack([on + 1, on + m + 1, on + m], 1)]), mat)
    bump = poly([(e2, 0.50 + g), (TT, 0.50 + g), (TT, 0.72 - g), (e2, 0.72 - g)]).difference(wheels); skirt = poly([(e2, 0.335), (TT, 0.335), (TT, 0.50 - g), (e2, 0.50 - g)]).difference(wheels); refl = poly(rounded([(bt(0.90), 0.535), (bt(0.72), 0.535), (bt(0.72), 0.568), (bt(0.90), 0.568)], 0.008, 0.03))
    press(M, bump.difference(refl), PAINT, mid=(TT,), step=(0.06, 0.05), deep=0.03); press(M, skirt, GLOSS, mid=(TT,), step=(0.07, 0.05)); press(M, refl, RED, off=-0.003, lip=0.002, deep=0.012)
    rib(M, B, [(bt(0.66), 0.700), (TT, 0.700)], 0.034, 0.008, GLOSS, ends=False); rib(P['gate'], B, [(bt(0.36), 1.105), (TT, 1.105)], 0.026, 0.014, GLOSS, ends=False)
    for skin, shp, lo, up_, xa, xb in ((B, lampb.intersection(under), 0.815, hi, (0.850, 0.838), (0.905, 0.900)), (G, tail, 1.272, 1.79, (0.795, 0.735), (0.838, 0.762))):
        for o, _ in loops(shp.buffer(0.006)): panel(M, skin, o, GLOSS, off=-0.030, lip=0.001, bare=True, step=(0.05, 0.05))
        rib(M, skin, [(skin.tail(xa[0]), lo), (skin.tail(xa[1]), up_)], 0.018, -0.004, HOT, sink=0.024)
        for o, _ in loops(shp.buffer(-0.002)): panel(M, skin, o, RED, off=-0.001, lip=0.003, deep=0.014, step=(0.04, 0.05))
    solid(M, (0.56, 0.400, -2.50), (0.20, 0.055, 0.09), GLOSS, 0.016); solid(M, (0.56, 0.400, -2.512), (0.17, 0.032, 0.08), VOID, 0.010)
    z_ = lambda s, y: float(B(np.array([s]), np.array([y]))[0, 2]); plate(M, 0.975, z_(TT, 0.975) + 0.020, 0.0, True); plate(M, 0.512, z_(0.0, 0.512) + 0.006, 0.0)
    zt = -2.205; solid(M, (0, 1.848, zt - 0.005), (1.34, 0.030, 0.19), PAINT, 0.013, (0.10, 0, 0), 3, False, (0.98, 1)); solid(M, (0, 1.845, zt - 0.101), (0.42, 0.010, 0.010), RED, 0.003, (0, 0, 0), 1, False)
    p, n = frame(G, np.array([(T, 1.385), (T - 0.38, 1.410)]), 0.012); tube(M, p, 0.007, TRIM, 6, False); solid(M, p[0], (0.05, 0.05, 0.05), TRIM, 0.015, mirror=False)
    # ---- What hangs on it.
    handle(P['door1'], B, Z(-0.13), 1.120, 0.21, PAINT); handle(P['door2'], B, Z(-1.08), 1.120, 0.21, PAINT)
    mirror(P['door1'], 1.075, 1.400, 0.690, 0.235, 0.185, 0.130, 0.06)
    for x0, x1 in ((-0.64, 0.02), (0.06, 0.64)):
        q = lambda x, y: (lambda a, b: a[0] * [np.sign(x) or 1, 1, 1] + b[0] * [np.sign(x) or 1, 1, 1] * 0.012)(*frame(G, np.array([(gx(abs(x)), y)]))); tube(M, [q(x, 1.283) for x in np.linspace(x0, x1, 10)], 0.008, TRIM, 6, False)
    wheel(P['wheel'], 0, 0, 0, WR, 0.275, 0.745, 11, True, 0.040, False)
    return P
