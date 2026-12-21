"""Lift the bridges and flyovers of Over Oman off the ground.

The map marks which stretch of a road is a bridge and which level it is on. A bridge that crosses
over another road is raised to clear it, with a ramp either side that runs back along the road it
belongs to; a bridge that crosses nothing we draw (a wadi bridge) becomes a low deck with barriers.
Where a ramp has no room to come down (the road stops, or meets a junction straight after the
crossing) the bridge is left painted on the ground, as an ordinary crossing, in place of a deck that ends in a wall.

  python3 build_bridges.py <input-dir> <over-oman/data/v1/br2>

Input: roads.parquet (with level_rules), buildings.npz and, if present, infill.npz, from fetch_overture.py.
Output, in the game's flat map (metres, +x east, +z south), one file per zoom-12 tile that has any:
  <x>_<y>.bin   'OOG1', paths, vertices, bytes of the roads underneath
                per path:   class u8, flags u8 (1 = lit, 4 = slip road, 8 = a low bridge that keeps its barriers), vertices u16
                per vertex: x, z from the tile's corner, height above the ground, and 0 on a solid ramp, 1 on an open span, 2 on a pier (float32 x4)
                then the stretches of road that pass underneath, in the road tiles' own 'OOR1' layout,
                measured from PAD metres outside the tile's corner so a neighbour's stretch still fits
  index.json    which tiles exist

Files under data/v1 are cached by browsers for a year, so a changed build goes in a new folder.
"""
import json, os, shutil, struct, sys
import numpy as np, shapely, shapely.ops, pyarrow.parquet as pq
from scipy.spatial import cKDTree

SRC, OUT = sys.argv[1], sys.argv[2]
HERE = os.path.dirname(os.path.abspath(__file__))

LAT0 = 21.5; C = 40075016.686; SCALE = np.cos(np.radians(LAT0)); U0 = (56 + 180) / 360; W = C * SCALE
def lat_to_v(lat): return (1 - np.arcsinh(np.tan(np.radians(lat))) / np.pi) / 2
V0 = lat_to_v(LAT0)
def project(c): return np.column_stack([((c[:, 0] + 180) / 360 - U0) * W, (lat_to_v(c[:, 1]) - V0) * W])
def tile_index(x, z, zoom): n = 2 ** zoom; return int(np.floor((x / W + U0) * n)), int(np.floor((z / W + V0) * n))
def tile_origin(tx, ty, zoom): n = 2 ** zoom; return (tx / n - U0) * W, (ty / n - V0) * W, W / n

CLASSES = {'motorway': 0, 'trunk': 1, 'primary': 2, 'secondary': 3, 'tertiary': 4, 'residential': 5, 'unclassified': 6, 'living_street': 7, 'service': 8, 'track': 8}
HALF = [7.4, 6.2, 5.4, 4.4, 3.7, 3.1, 2.9, 2.5, 2.5]
ROUGH = {'unpaved', 'gravel', 'dirt', 'ground', 'sand', 'compacted', 'earth', 'fine_gravel'}
CLEAR, CLEAR_TRACK = 6.5, 4.6      # deck height over a road, and over a track
GRADE = 0.05                       # how steeply a ramp climbs
LEAD = 14.0                        # level deck either side of what is crossed
LOW = 0.6                          # a bridge that crosses nothing we draw
STEP = 8.0                         # metres between vertices
STEEPEST = float(os.environ.get('OVER_OMAN_STEEPEST', 0.16))   # a ramp steeper than this at any point is no ramp
GAP = 25.0                         # two bridge ends this close, facing each other with nothing between, are one bridge
PAD = 2048.0
ZOOM = 12

border = shapely.transform(shapely.geometry.shape(json.load(open(os.path.join(HERE, 'oman-border.geojson')))).buffer(0.04), project)
shapely.prepare(border)

# ---------------------------------------------------------------- where the towns are, for the lamps
B = np.load(os.path.join(SRC, 'buildings.npz'))['rec']
if os.path.exists(os.path.join(SRC, 'infill.npz')): B = np.concatenate([B, np.load(os.path.join(SRC, 'infill.npz'))['rec']])
bx, bz = B[:, 0], B[:, 1]
CELL = 400.0
gx0, gz0 = bx.min() - 4000, bz.min() - 4000
gw, gh = int((bx.max() - gx0) / CELL) + 12, int((bz.max() - gz0) / CELL) + 12
density = np.zeros((gh, gw), np.float32)
np.add.at(density, (((bz - gz0) / CELL).astype(int), ((bx - gx0) / CELL).astype(int)), 1)
def spread(a, r):
    out = np.zeros_like(a)
    for dy in range(-r, r + 1):
        for dx in range(-r, r + 1): out += np.roll(np.roll(a, dy, 0), dx, 1)
    return out
urban = spread(spread(density, 1) >= 14, 2) > 0
def lit_at(x, z): return bool(urban[min(max(int((z - gz0) / CELL), 0), gh - 1), min(max(int((x - gx0) / CELL), 0), gw - 1)])

# ---------------------------------------------------------------- roads
T = pq.read_table(os.path.join(SRC, 'roads.parquet'))
rc = np.array([CLASSES.get(c, -1) for c in T['class'].to_pylist()])
flg, lvl, surf, sub = T['road_flags'].to_pylist(), T['level_rules'].to_pylist(), T['road_surface'].to_pylist(), T['subclass'].to_pylist()
def whole(v, f):
    for e in v or []:
        if e.get('between') is None: return f(e)
    return None
gone = np.array([whole(f, lambda e: bool({'is_under_construction', 'is_tunnel', 'is_abandoned'} & set(e['values']))) or False for f in flg])
rough = np.array([whole(s, lambda e: e['value'] in ROUGH) or False for s in surf]) | (np.array(T['class'].to_pylist()) == 'track')
aisle = np.array([v == 'parking_aisle' for v in sub])
link = np.array([(v == 'link') or (whole(f, lambda e: 'is_link' in e['values']) or False) for v, f in zip(sub, flg)])
geom = shapely.from_wkb(T['geometry'].to_numpy(zero_copy_only=False))
keep = np.flatnonzero((rc >= 0) & ~gone & ~aisle & (shapely.get_type_id(geom) == 1))
geom = shapely.transform(geom[keep], project)
rc, rough, link = rc[keep], rough[keep], link[keep]
flg, lvl = [flg[k] for k in keep], [lvl[k] for k in keep]
mid = shapely.get_coordinates(shapely.line_interpolate_point(geom, 0.5, normalized=True))
keep = np.flatnonzero((rc <= 4) | shapely.contains_xy(border, mid[:, 0], mid[:, 1]))
geom, rc, rough, link = geom[keep], rc[keep], rough[keep], link[keep]
flg, lvl = [flg[k] for k in keep], [lvl[k] for k in keep]
length = shapely.length(geom)
print('road segments', len(geom), flush=True)

def spans(i):
    """The bridge stretches of a segment as (from, to, level), fractions of its length."""
    out = []
    for e in flg[i] or []:
        if 'is_bridge' in e['values']: out.append(list(e['between'] or [0.0, 1.0]))
    out.sort()
    merged = []
    for a, b in out:
        if merged and a <= merged[-1][1] + 1e-6: merged[-1][1] = max(merged[-1][1], b)
        else: merged.append([a, b])
    return [(a, b, level_at(i, (a + b) / 2, 1)) for a, b in merged if (b - a) * length[i] > 1.0]

def level_at(i, t, default=0):
    for r in lvl[i] or []:
        bt = r['between'] or [0.0, 1.0]
        if bt[0] - 1e-9 <= t <= bt[1] + 1e-9: return r['value']
    return default

bridge = {}                       # segment -> its bridge stretches
for i in range(len(geom)):
    if flg[i] and rc[i] <= 8:
        s = spans(i)
        if s: bridge[i] = s
pieces = []                       # (segment, from, to, level, line)
for i, ss in bridge.items():
    for a, b, lev in ss:
        ln = shapely.ops.substring(geom[i], a, b, normalized=True)
        if ln.geom_type == 'LineString' and ln.length > 1.0: pieces.append((i, a, b, lev, ln))
print('bridge stretches', len(pieces), 'km', round(sum(p[4].length for p in pieces) / 1000), flush=True)

tree = shapely.STRtree(geom)
def tangent(xy, at_end):
    a, b = (xy[-2], xy[-1]) if at_end else (xy[1], xy[0])
    d = b - a; n = np.hypot(*d)
    return d / n if n > 0 else np.array([1.0, 0.0])

# The map sometimes leaves a few metres out of the middle of a flyover: two bridge ends, each the end of its
# road with nothing joined to it, looking at each other. Close the gap, or each half stops in mid air.
free = []                         # (point, heading out of the bridge, piece)
for n, (i, a, b, lev, ln) in enumerate(pieces):
    xy = np.array(ln.coords)
    for at_end in (False, True):
        if (b < 1 - 1e-9) if at_end else (a > 1e-9): continue
        pt = xy[-1] if at_end else xy[0]
        if all(j == i for j in tree.query(shapely.Point(pt), predicate='dwithin', distance=0.6)): free.append((pt, tangent(xy, at_end), n))
closed = 0
if free:
    ft = cKDTree(np.array([f[0] for f in free]))
    used = set()
    for x, y in sorted(ft.query_pairs(GAP)):
        if x in used or y in used or free[x][2] == free[y][2]: continue
        d = free[y][0] - free[x][0]; n = float(np.hypot(*d))
        if n < 0.6 or free[x][1] @ d / n < 0.8 or free[y][1] @ -d / n < 0.8: continue
        i, a, b, lev, _ = pieces[free[x][2]]
        pieces.append((i, a, b, lev, shapely.LineString([free[x][0], free[y][0]])))
        used |= {x, y}; closed += 1
print('bridge ends with nothing joined', len(free), 'gaps closed', closed, flush=True)

# Stretches that run on from one another are one bridge.
chains = []                       # dict(line, cls, parts=[(station, piece index)], own=set of segments)
merged = shapely.get_parts(shapely.line_merge(shapely.multilinestrings([p[4] for p in pieces])))
parts = [[] for _ in merged]
mids = [p[4].interpolate(0.5, normalized=True) for p in pieces]
for n, (m, c) in enumerate(zip(mids, shapely.STRtree(merged).nearest(mids))): parts[c].append((float(merged[c].project(m)), n))
for ln, pp in zip(merged, parts):
    if pp: chains.append({'line': ln, 'cls': int(rc[pieces[max(pp, key=lambda q: pieces[q[1]][4].length)[1]][0]]), 'link': bool(link[pieces[max(pp, key=lambda q: pieces[q[1]][4].length)[1]][0]]), 'parts': sorted(pp), 'own': {pieces[n][0] for _, n in pp}})
piece_chain = {}
for ci, c in enumerate(chains):
    for _, n in c['parts']: piece_chain[n] = ci
seg_pieces = {}
for n, p in enumerate(pieces): seg_pieces.setdefault(p[0], []).append(n)
print('bridges', len(chains), flush=True)

def chain_level(c, s):
    return pieces[min(c['parts'], key=lambda p: abs(p[0] - s))[1]][3]

def smooth(u):
    u = np.clip(u, 0.0, 1.0)
    return u * u * (3 - 2 * u)

def ramp_reach(q): return float(np.clip(q / GRADE, 70.0, 160.0))

# ---------------------------------------------------------------- what each bridge crosses
coords_of = {}
def verts(i):
    if i not in coords_of: coords_of[i] = shapely.get_coordinates(geom[i])
    return coords_of[i]

def height_of(ci, pt):
    """Deck height of a finished bridge at a point on it."""
    c = chains[ci]
    if c.get('flat'): return 0.0
    if 'st' not in c: return CLEAR * max(chain_level(c, c['line'].project(pt)), 1)
    s = c['path'].project(pt)
    return float(np.interp(s, c['st'], c['h']))

order = sorted(range(len(chains)), key=lambda ci: (max(pieces[n][3] for _, n in chains[ci]['parts']), ci))
ends = np.concatenate([shapely.get_coordinates(shapely.get_point(geom, 0)), shapely.get_coordinates(shapely.get_point(geom, -1))])
end_tree = cKDTree(ends)
NSEG = len(geom)

def run_on(end, piece_n, need):
    """Points of the road leading away from a bridge end, for `need` metres."""
    i, a, b, lev, ln = pieces[piece_n]
    pa, pb = np.array(ln.coords[0]), np.array(ln.coords[-1])
    at_a = np.hypot(*(end - pa)) <= np.hypot(*(end - pb))
    out, got = [end], 0.0
    # First the rest of the bridge's own road.
    if at_a:
        rest = shapely.ops.substring(geom[i], 0.0, a, normalized=True) if a > 1e-9 else None
        xy = np.array(rest.coords)[::-1] if rest is not None and rest.geom_type == 'LineString' else None
    else:
        rest = shapely.ops.substring(geom[i], b, 1.0, normalized=True) if 1.0 - b > 1e-9 else None
        xy = np.array(rest.coords) if rest is not None and rest.geom_type == 'LineString' else None
    cur = i
    direction = tangent(np.array(ln.coords), not at_a)
    for hop in range(6):
        if xy is not None and len(xy) > 1:
            for k in range(1, len(xy)):
                d = float(np.hypot(*(xy[k] - xy[k - 1])))
                if got + d >= need:
                    out.append(xy[k - 1] + (xy[k] - xy[k - 1]) * ((need - got) / d)); return np.array(out)
                out.append(xy[k]); got += d
            direction = tangent(xy, True)
        # The road went on under another name: take the one that carries straight on.
        tip = out[-1]
        best, turn = None, 0.5
        for e in end_tree.query_ball_point(tip, 0.6):
            j, last = e % NSEG, e >= NSEG
            if j == cur or rc[j] > 8: continue
            v = verts(j)
            d = tangent(v, False) * -1 if not last else tangent(v, True) * -1      # heading away from the shared end
            dot = float(direction @ d)
            if dot > turn: best, turn = (j, last), dot
        if best is None: break
        j, last = best
        v = verts(j)
        xy = v[::-1] if last else v
        cur = j
    return np.array(out)

paths, under = [], []
stats = {'raised': 0, 'low': 0, 'short': 0, 'flat': 0}
grades = []
for ci in order:
    c = chains[ci]
    line, L, cls = c['line'], c['line'].length, c['cls']
    cv = shapely.get_coordinates(line)
    cross = []
    for j in tree.query(line, predicate='intersects'):
        if j in c['own']: continue
        inter = line.intersection(geom[j])
        pts = [g for g in shapely.get_parts(inter) if g.geom_type == 'Point']
        for p in pts:
            s = float(line.project(p))
            if s < 2.0 or s > L - 2.0: continue
            xy = np.array([p.x, p.y])
            if np.hypot(*(cv - xy).T).min() < 0.3 and np.hypot(*(verts(j) - xy).T).min() < 0.3: continue     # a junction, not a crossing
            t = float(geom[j].project(p, normalized=True))
            mine = chain_level(c, s)
            over = next(((x, y, lev) for x, y, lev in bridge.get(j, []) if x - 1e-9 <= t <= y + 1e-9), None)
            if over is not None:
                if over[2] >= mine: continue
                other = next((piece_chain[n] for n in seg_pieces[j] if pieces[n][1] - 1e-9 <= t <= pieces[n][2] + 1e-9 and n in piece_chain), None)
                q = (height_of(other, p) if other is not None else CLEAR * max(over[2], 1)) + CLEAR
            else:
                if level_at(j, t) >= mine: continue
                q = CLEAR_TRACK if rough[j] else CLEAR
                reach = (HALF[cls] + 16.0) / max(length[j], 1.0)
                piece = shapely.ops.substring(geom[j], max(t - reach, 0.0), min(t + reach, 1.0), normalized=True)
                if piece.geom_type == 'LineString' and piece.length > 1: c.setdefault('under', []).append((piece, int(rc[j]), int(rough[j]) << 1))
            cross.append((s, q))
    if not cross:
        if L < 40.0: stats['short'] += 1; continue
        st = np.arange(0.0, L + STEP * 0.5, STEP); st[-1] = L
        if len(st) < 2: continue
        c['path'], c['st'], c['h'], c['open'] = line, st, np.full(len(st), LOW), np.zeros(len(st))
        c['low'] = True
        stats['low'] += 1
    else:
        cross.sort()
        merged = []
        for s, q in cross:
            if merged and s - merged[-1][0] < 1.0: merged[-1] = (merged[-1][0], max(merged[-1][1], q))
            else: merged.append((s, q))
        # Every crossing wants its own ramp either side; the road has to run on far enough for the longest.
        need0 = max(0.0, max(ramp_reach(q) - (s - LEAD) for s, q in merged)) + 4.0
        need1 = max(0.0, max(ramp_reach(q) - (L - s - LEAD) for s, q in merged)) + 4.0
        def end_piece(pt):
            for _, n in c['parts']:
                e = np.array(pieces[n][4].coords)
                if min(np.hypot(*(e[0] - pt)), np.hypot(*(e[-1] - pt))) < 0.05: return n
            return None
        first, last = end_piece(cv[0]), end_piece(cv[-1])
        lead = run_on(cv[0], first, need0)[::-1] if first is not None and need0 > 4.5 else cv[:1]
        tail = run_on(cv[-1], last, need1) if last is not None and need1 > 4.5 else cv[-1:]
        full = np.concatenate([lead[:-1], cv, tail[1:]])
        path = shapely.LineString(full)
        off = float(shapely.LineString(lead).length) if len(lead) > 1 else 0.0
        P = path.length
        st = np.arange(0.0, P + STEP * 0.5, STEP); st[-1] = P
        ks = np.array([off + s for s, _ in merged]); kq = np.array([q for _, q in merged])
        # Level over each crossing, a ramp down either side of it in what room the road gives, and the deck
        # is the highest of these. Between two crossings it stays up at the lower of the two, so a flyover that
        # goes over a road and then over another bridge climbs once, at a ramp's pace, and does not jump.
        h = np.zeros(len(st))
        for sk, qk in zip(ks, kq):
            before = min(ramp_reach(qk), max(sk - LEAD, 1.0)); after = min(ramp_reach(qk), max(P - sk - LEAD, 1.0))
            d = st - sk
            h = np.maximum(h, qk * (1 - smooth(np.where(d < 0, (-d - LEAD) / before, (d - LEAD) / after))))
        for k in range(len(ks) - 1):
            between = (st >= ks[k]) & (st <= ks[k + 1])
            h[between] = np.maximum(h[between], min(kq[k], kq[k + 1]))
        on = np.flatnonzero(h >= 0.1)
        if len(on) < 2: continue
        # A ramp has to start and finish on the ground, and be a ramp. Where the road gives it no room, the
        # bridge stays painted: a level crossing reads as a junction, a deck that ends in a wall as a fault.
        steepest = float(np.max(np.abs(np.diff(h)) / np.diff(st)))
        grades.append(steepest)
        if h[0] >= 0.1 or h[-1] >= 0.1 or steepest > STEEPEST:
            c['flat'] = True; c.pop('under', None); stats['flat'] += 1
            m = cv[len(cv) // 2]
            print('  left on the ground: %.4f N %.4f E  class %d  %d m  steepest %.0f%%  ends %.1f / %.1f m up' % (np.degrees(np.arctan(np.sinh(np.pi * (1 - 2 * (m[1] / W + V0))))), (m[0] / W + U0) * 360 - 180, cls, L, steepest * 100, h[0], h[-1]), flush=True)
            continue
        a, b = on[0] - 1, on[-1] + 1                                # from the last vertex still on the ground
        path = shapely.ops.substring(path, st[a], st[b])
        along = st[a:b + 1] - off                                   # station along the bridge itself
        st, h = st[a:b + 1] - st[a], h[a:b + 1]
        opened = (along >= -0.5) & (along <= L + 0.5) & (h >= 3.2)    # on piers where it is a bridge and high enough to see under
        # Piers about every 32 m, clear of whatever passes underneath.
        clear = np.min(np.abs(along[:, None] - np.array([s for s, _ in merged])[None, :]), axis=1) > 12.0
        pier = opened & clear & (np.arange(len(st)) % 4 == 2)
        c['path'], c['st'], c['h'], c['open'] = path, st, h, opened.astype(float) + pier
        stats['raised'] += 1
    xy = shapely.get_coordinates(shapely.line_interpolate_point(c['path'], c['st']))
    m = xy[len(xy) // 2]
    paths.append({'xy': xy, 'h': c['h'], 'open': c['open'], 'cls': cls, 'lit': lit_at(m[0], m[1]), 'link': c['link'], 'low': c.get('low', False), 'tile': tile_index(m[0], m[1], ZOOM), 'under': c.get('under', [])})
print(stats, 'km', round(sum(float(np.hypot(*np.diff(p['xy'], axis=0).T).sum()) for p in paths) / 1000), flush=True)
print('steepest point of each ramp, percentiles 50 90 95 98 99 100:', np.percentile(grades, [50, 90, 95, 98, 99, 100]).round(3), 'over 10%', int((np.array(grades) > 0.10).sum()), '12%', int((np.array(grades) > 0.12).sum()), '16%', int((np.array(grades) > 0.16).sum()), '20%', int((np.array(grades) > 0.2).sum()), flush=True)

# ---------------------------------------------------------------- tiles
shutil.rmtree(OUT, ignore_errors=True)
os.makedirs(OUT)
tiles = {}
for p in paths: tiles.setdefault(p['tile'], []).append(p)
names, nv = [], 0
for (tx, ty), items in tiles.items():
    ox, oz, size = tile_origin(tx, ty, ZOOM)
    head = b''.join(struct.pack('<BBH', p['cls'], (1 if p['lit'] else 0) | (4 if p['link'] else 0) | (8 if p['low'] else 0), len(p['xy'])) for p in items)
    body = b''.join(np.column_stack([p['xy'][:, 0] - ox, p['xy'][:, 1] - oz, p['h'], p['open']]).astype('<f4').tobytes() for p in items)
    lines = [u for p in items for u in p['under']]
    below = b''
    if lines:
        lines.sort(key=lambda it: it[1])
        xy, idx = shapely.get_coordinates(np.array([u[0] for u in lines]), return_index=True)
        counts = np.bincount(idx, minlength=len(lines))
        q = np.clip(np.round((xy - [ox - PAD, oz - PAD]) / (size + 2 * PAD) * 65535), 0, 65535).astype('<u2')
        rh = struct.pack('<4sII', b'OOR1', len(lines), len(q))
        rb = np.array([u[1] for u in lines], np.uint8).tobytes() + np.array([u[2] | int(lit_at(*u[0].coords[0])) for u in lines], np.uint8).tobytes()
        rb += b'\0' * (-(len(rh) + len(rb)) % 2)
        below = rh + rb + counts.astype('<u2').tobytes() + q.tobytes()
    n = sum(len(p['xy']) for p in items)
    with open(os.path.join(OUT, f'{tx}_{ty}.bin'), 'wb') as f:
        f.write(struct.pack('<4sIII', b'OOG1', len(items), n, len(below))); f.write(head); f.write(body); f.write(below)
    names.append(tx * 8192 + ty); nv += n
json.dump({'v': 1, 'pad': PAD, 'tiles': sorted(names)}, open(os.path.join(OUT, 'index.json'), 'w'), separators=(',', ':'))
print('tiles', len(names), 'bridges', len(paths), 'vertices', nv, 'bytes', sum(os.path.getsize(os.path.join(OUT, f)) for f in os.listdir(OUT)))
