"""Procedural street furniture and vegetation built from scratch in Blender:
palms (3 variants), street lamp, traffic signal, bench, hydrant, bin, parking meter, beach umbrella,
Ferris wheel (hub/wheel separate so it can turn) and a small sailboat."""
import bpy, bmesh, math, os, random, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import *

MATS = {}


def mat(name, rgb, rough=0.8, metal=0.0, emit=None):
    if name not in MATS:
        MATS[name] = flat_material(name, rgb, rough, metal, emit)
    return MATS[name]


def frond_material():
    if 'frond' in MATS:
        return MATS['frond']
    m = bpy.data.materials.new('frond'); m.use_nodes = True
    nt = m.node_tree; b = nt.nodes['Principled BSDF']
    tex = nt.nodes.new('ShaderNodeTexImage')
    tex.image = bpy.data.images.load(os.path.join(TEX, 'frond.png'))
    nt.links.new(tex.outputs['Color'], b.inputs['Base Color'])
    nt.links.new(tex.outputs['Alpha'], b.inputs['Alpha'])
    b.inputs['Roughness'].default_value = 0.65
    try:
        m.blend_method = 'CLIP'; m.alpha_threshold = 0.5
    except Exception:
        pass
    m.use_backface_culling = False
    MATS['frond'] = m
    return m


def obj_from(name, verts, faces, material, uvs=None, colors=None):
    me = bpy.data.meshes.new(name); me.from_pydata(verts, [], faces); me.update()
    if uvs:
        layer = me.uv_layers.new(name='UVMap')
        for poly in me.polygons:
            for li, vi in zip(poly.loop_indices, poly.vertices):
                layer.data[li].uv = uvs[vi]
    if colors:
        ca = me.color_attributes.new(name='Col', type='BYTE_COLOR', domain='CORNER')
        for poly in me.polygons:
            for li, vi in zip(poly.loop_indices, poly.vertices):
                ca.data[li].color = (*colors[vi], 1)
    for p in me.polygons:
        p.use_smooth = True
    me.materials.append(material)
    o = bpy.data.objects.new(name, me); bpy.context.scene.collection.objects.link(o)
    return o


def tube(name, path, radii, material, seg=8, colors=None, cap=True):
    """Sweep a circle along `path` (list of Vector); radii per ring."""
    verts, faces, cols = [], [], []
    for i, p in enumerate(path):
        t = (path[min(i + 1, len(path) - 1)] - path[max(i - 1, 0)]).normalized()
        a = t.cross(Vector((0, 1, 0)));  a = a if a.length > 1e-3 else t.cross(Vector((1, 0, 0)))
        a.normalize(); b = t.cross(a)
        for k in range(seg):
            ang = 2 * math.pi * k / seg
            verts.append(p + (a * math.cos(ang) + b * math.sin(ang)) * radii[i])
            if colors:
                cols.append(colors[i])
    for i in range(len(path) - 1):
        for k in range(seg):
            a0 = i * seg + k; a1 = i * seg + (k + 1) % seg
            faces.append((a0, a1, a1 + seg, a0 + seg))
    if cap:
        faces.append(tuple(range(seg - 1, -1, -1)))
        faces.append(tuple((len(path) - 1) * seg + k for k in range(seg)))
    return obj_from(name, verts, faces, material, colors=cols or None)


def box(name, size, loc, material, rot=(0, 0, 0)):
    bpy.ops.mesh.primitive_cube_add(size=1, location=loc, rotation=rot)
    o = bpy.context.active_object; o.name = name; o.scale = size
    select([o]); bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
    o.data.materials.append(material)
    return o


def cyl(name, r, h, loc, material, seg=12, rot=(0, 0, 0), r2=None):
    bpy.ops.mesh.primitive_cone_add(vertices=seg, radius1=r, radius2=r if r2 is None else r2, depth=h, location=loc, rotation=rot)
    o = bpy.context.active_object; o.name = name
    select([o]); bpy.ops.object.shade_smooth(); bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
    o.data.materials.append(material)
    return o


def sphere(name, r, loc, material, scale=(1, 1, 1)):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=12, ring_count=8, radius=r, location=loc)
    o = bpy.context.active_object; o.name = name; o.scale = scale
    select([o]); bpy.ops.object.shade_smooth(); bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
    o.data.materials.append(material)
    return o


def frond(name, length, width, droop, yaw, pitch, origin, rnd):
    """A folded, drooping leaf card with the frond texture (stem at v=0)."""
    n = 7; verts, faces, uvs = [], [], []
    fold = 0.22 * width
    for i in range(n + 1):
        t = i / n
        ang = math.radians(pitch) - droop * t * t * 1.9
        # integrate along the arc
        if i == 0:
            p = Vector((0, 0, 0))
        else:
            p = prev + Vector((math.cos(ang), 0, math.sin(ang))) * (length / n)
        prev = p
        w = width * (0.25 + 0.75 * math.sin(math.pi * min(1.0, t * 1.15 + 0.08)) ** 0.7) * 0.5
        verts += [p + Vector((0, -w, -fold * (1 - 0.3 * t))), p + Vector((0, 0, 0)), p + Vector((0, w, -fold * (1 - 0.3 * t)))]
        uvs += [(0.0, t), (0.5, t), (1.0, t)]
    for i in range(n):
        a = i * 3
        faces += [(a, a + 1, a + 4, a + 3), (a + 1, a + 2, a + 5, a + 4)]
    R = Matrix.Rotation(yaw, 4, 'Z')
    verts = [origin + (R @ v) for v in verts]
    return obj_from(name, verts, faces, frond_material(), uvs=uvs)


def palm(name, height, lean, seed):
    rnd = random.Random(seed)
    n = 12; path, radii, cols = [], [], []
    for i in range(n + 1):
        t = i / n
        path.append(Vector((lean * height * t * t, 0.15 * lean * height * math.sin(t * 3), height * t)))
        radii.append(0.26 * (1 - t) ** 2 + 0.15 + (0.035 if i % 2 else 0.0))
        g = 0.82 + 0.18 * (i % 2)
        cols.append((0.36 * g, 0.29 * g, 0.21 * g))
    trunk = tube('trunk', path, radii, mat('bark', (1, 1, 1), 0.95), seg=9, colors=cols)
    top = path[-1]
    parts = [trunk, sphere('crown', 0.42, top + Vector((0, 0, -0.1)), mat('husk', (0.30, 0.24, 0.13), 0.95), (1, 1, 0.8))]
    k = 0
    for ring, (count, pitch, droop, ln) in enumerate(((7, 58, 0.55, 3.1), (9, 28, 0.62, 3.8), (9, -4, 0.50, 3.6), (6, -34, 0.30, 3.0))):
        for j in range(count):
            yaw = 2 * math.pi * (j + 0.5 * ring + rnd.uniform(-0.2, 0.2)) / count
            parts.append(frond('f%d' % k, ln * rnd.uniform(0.85, 1.1), 1.25, droop * rnd.uniform(0.85, 1.2), yaw,
                               pitch + rnd.uniform(-8, 8), top, rnd)); k += 1
    for j in range(5):
        a = 2 * math.pi * j / 5
        parts.append(sphere('nut%d' % j, 0.13, top + Vector((0.3 * math.cos(a), 0.3 * math.sin(a), -0.42)), mat('coconut', (0.22, 0.30, 0.10), 0.7)))
    return join(parts, name)


def lamp():
    steel = mat('lamp_steel', (0.16, 0.20, 0.21), 0.5, 0.7)
    parts = [cyl('base', 0.16, 0.5, (0, 0, 0.25), steel, 10), cyl('pole', 0.075, 7.6, (0, 0, 3.8), steel, 8, r2=0.055)]
    arm = [Vector((0, 0, 7.5)), Vector((0, -0.25, 8.0)), Vector((0, -0.9, 8.25)), Vector((0, -1.9, 8.2))]
    parts.append(tube('arm', arm, [0.05] * 4, steel, 6))
    parts.append(box('head', (0.36, 0.85, 0.14), (0, -2.15, 8.16), steel))
    parts.append(box('lens', (0.26, 0.62, 0.05), (0, -2.15, 8.07), mat('lamp_glow', (1, 0.86, 0.6), 0.3, emit=(1.0, 0.78, 0.45))))
    return join(parts, 'lamp')


def signal():
    steel = mat('signal_steel', (0.10, 0.11, 0.12), 0.5, 0.6)
    parts = [cyl('pole', 0.09, 6.2, (0, 0, 3.1), steel, 8)]
    parts.append(tube('mast', [Vector((0, 0, 5.9)), Vector((0, -0.6, 6.2)), Vector((0, -4.6, 6.25))], [0.06] * 3, steel, 6))
    parts.append(box('housing', (0.36, 0.3, 1.05), (0, -4.3, 5.65), mat('signal_yellow', (0.75, 0.55, 0.05), 0.6)))
    for i, (nm, c) in enumerate((('red', (1, 0.08, 0.05)), ('amber', (1, 0.6, 0.05)), ('green', (0.1, 1, 0.35)))):
        parts.append(cyl('l_' + nm, 0.11, 0.06, (0, -4.3 - 0.16, 5.98 - i * 0.33), mat('sig_' + nm, tuple(x * 0.35 for x in c), 0.4, emit=tuple(x * 0.6 for x in c)), 10, rot=(math.pi / 2, 0, 0)))
    return join(parts, 'signal')


def bench():
    wood = mat('bench_wood', (0.42, 0.26, 0.14), 0.8); iron = mat('bench_iron', (0.08, 0.09, 0.09), 0.5, 0.6)
    parts = []
    for i in range(4):
        parts.append(box('s%d' % i, (1.8, 0.1, 0.035), (0, -0.2 + i * 0.125, 0.46), wood))
    for i in range(3):
        parts.append(box('b%d' % i, (1.8, 0.035, 0.1), (0, 0.27 + i * 0.03, 0.62 + i * 0.13), wood, rot=(math.radians(-12), 0, 0)))
    for x in (-0.8, 0.8):
        parts.append(box('leg', (0.06, 0.5, 0.45), (x, 0, 0.225), iron))
        parts.append(box('arm', (0.06, 0.5, 0.05), (x, 0, 0.66), iron))
        parts.append(box('back', (0.06, 0.06, 0.55), (x, 0.3, 0.7), iron, rot=(math.radians(-12), 0, 0)))
    return join(parts, 'bench')


def hydrant():
    red = mat('hydrant', (0.72, 0.10, 0.06), 0.45, 0.2)
    parts = [cyl('base', 0.17, 0.08, (0, 0, 0.04), red), cyl('body', 0.12, 0.55, (0, 0, 0.33), red), sphere('cap', 0.125, (0, 0, 0.62), red, (1, 1, 0.8)),
             cyl('nut', 0.04, 0.08, (0, 0, 0.75), red, 6)]
    for a in (0, math.pi):
        parts.append(cyl('out', 0.06, 0.14, (0.15 * math.cos(a), 0, 0.42), red, 8, rot=(0, math.pi / 2, 0)))
    parts.append(cyl('front', 0.075, 0.12, (0, -0.15, 0.4), red, 8, rot=(math.pi / 2, 0, 0)))
    return join(parts, 'hydrant')


def bin_():
    g = mat('bin_green', (0.10, 0.30, 0.24), 0.6, 0.3)
    parts = [cyl('body', 0.27, 0.85, (0, 0, 0.43), g, 12, r2=0.32), cyl('rim', 0.34, 0.06, (0, 0, 0.87), mat('bin_rim', (0.07, 0.08, 0.08), 0.5, 0.6), 12),
             cyl('hole', 0.26, 0.02, (0, 0, 0.905), mat('bin_dark', (0.01, 0.01, 0.01), 1.0), 12)]
    return join(parts, 'bin')


def meter():
    steel = mat('meter_steel', (0.42, 0.44, 0.46), 0.4, 0.8)
    parts = [cyl('pole', 0.03, 1.1, (0, 0, 0.55), steel, 6), sphere('head', 0.11, (0, 0, 1.2), steel, (0.8, 0.55, 1.25)),
             box('face', (0.11, 0.02, 0.09), (0, -0.065, 1.24), mat('meter_face', (0.9, 0.9, 0.8), 0.3))]
    return join(parts, 'meter')


def umbrella(name, c1, c2):
    parts = [cyl('pole', 0.025, 2.3, (0.25, 0, 1.12), mat('umb_pole', (0.85, 0.85, 0.82), 0.4, 0.5), 6, rot=(0, math.radians(12), 0))]
    top = Vector((0.49, 0, 2.2)); n = 10
    verts = [top + Vector((0, 0, 0.28))]; cols = [c1]
    for k in range(n):
        a = 2 * math.pi * k / n
        verts.append(top + Vector((1.45 * math.cos(a), 1.45 * math.sin(a), -0.12 - 0.3 * math.cos(a) * 0.3)))
    faces = [(0, 1 + k, 1 + (k + 1) % n) for k in range(n)]
    for k in range(n):
        m = mat('umb_' + name + str(k % 2), c1 if k % 2 else c2, 0.8)
        f = obj_from('p%d' % k, [verts[0], verts[1 + k], verts[1 + (k + 1) % n]], [(0, 1, 2)], m)
        m.use_backface_culling = False
        parts.append(f)
    # lounger
    parts.append(box('lounger', (0.62, 1.5, 0.06), (-0.5, 0.2, 0.3), mat('lounger', (0.93, 0.93, 0.9), 0.7)))
    parts.append(box('lback', (0.62, 0.7, 0.06), (-0.5, 1.15, 0.5), MATS['lounger'], rot=(math.radians(38), 0, 0)))
    for x in (-0.76, -0.24):
        for y in (-0.4, 0.8):
            parts.append(box('ll', (0.04, 0.04, 0.3), (x, y, 0.15), MATS['lounger']))
    return join(parts, name)


def ferris():
    steel = mat('ferris_white', (0.9, 0.9, 0.88), 0.5, 0.4); R = 17.0; H = 20.0
    stand = []
    for x in (-1.6, 1.6):
        for y in (-7.5, 7.5):
            stand.append(tube('leg', [Vector((x, y, 0)), Vector((x, 0, H))], [0.28, 0.22], steel, 6))
        stand.append(box('foot', (0.8, 16.5, 0.5), (x, 0, 0.25), mat('ferris_base', (0.5, 0.5, 0.5), 0.9)))
    stand.append(cyl('axle', 0.5, 4.2, (0, 0, H), steel, 10, rot=(0, math.pi / 2, 0)))
    stand_o = join(stand, 'ferris_stand')
    wheel = []; n = 16
    cols = [(0.95, 0.25, 0.45), (0.15, 0.75, 0.8), (0.98, 0.78, 0.2), (0.55, 0.35, 0.85)]
    for x in (-1.1, 1.1):
        ring = [Vector((x, R * math.cos(2 * math.pi * k / 32), R * math.sin(2 * math.pi * k / 32))) for k in range(33)]
        wheel.append(tube('rim', ring, [0.13] * 33, steel, 5, cap=False))
        ring2 = [Vector((x, R * 0.55 * math.cos(2 * math.pi * k / 24), R * 0.55 * math.sin(2 * math.pi * k / 24))) for k in range(25)]
        wheel.append(tube('rim2', ring2, [0.08] * 25, steel, 4, cap=False))
        for k in range(n):
            a = 2 * math.pi * k / n
            wheel.append(tube('spoke', [Vector((x, 0, 0)), Vector((x, R * math.cos(a), R * math.sin(a)))], [0.07, 0.07], steel, 4, cap=False))
    for k in range(n):
        a = 2 * math.pi * k / n; c = Vector((0, R * math.cos(a), R * math.sin(a)))
        wheel.append(cyl('bar', 0.06, 2.2, c, steel, 5, rot=(0, math.pi / 2, 0)))
        wheel.append(sphere('bulb', 0.2, c + Vector((1.25, 0, 0)), mat('bulb', (1, 0.9, 0.6), 0.3, emit=(1, 0.8, 0.45))))
    wheel_o = join(wheel, 'ferris_wheel')
    select([wheel_o]); bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
    wheel_o.location = (0, 0, H)
    for v in wheel_o.data.vertices:
        v.co.z -= 0  # geometry is authored around the hub
    gond = []
    for k in range(n):
        a = 2 * math.pi * k / n; c = Vector((0, R * math.cos(a), H + R * math.sin(a)))
        m = mat('gond%d' % (k % 4), cols[k % 4], 0.5, 0.2)
        g = [box('cab', (1.5, 1.5, 1.0), c + Vector((0, 0, -1.5)), m), box('roof', (1.7, 1.7, 0.1), c + Vector((0, 0, -0.45)), m)]
        for sx in (-0.7, 0.7):
            for sy in (-0.7, 0.7):
                g.append(box('post', (0.06, 0.06, 0.6), c + Vector((sx, sy, -0.75)), steel))
        go = join(g, 'gondola_%02d' % k)
        cur = bpy.context.scene.cursor; cur.location = c
        select([go]); bpy.ops.object.origin_set(type='ORIGIN_CURSOR')
        gond.append(go)
    return [stand_o, wheel_o] + gond


def sailboat(name, hull_c):
    hull = mat('hull_' + name, hull_c, 0.4, 0.1)
    n = 8; verts = []; faces = []
    for i in range(n + 1):
        t = i / n; y = -3.6 + 7.2 * t
        w = 1.25 * math.sin(math.pi * min(1, t * 0.9 + 0.1)) ** 0.6 * (1 - 0.75 * max(0, (0.25 - t) / 0.25) ** 2)
        verts += [Vector((-w, y, 0.75)), Vector((-w * 0.6, y, 0.0)), Vector((0, y, -0.35 + 0.3 * abs(t - 0.5))), Vector((w * 0.6, y, 0.0)), Vector((w, y, 0.75))]
    for i in range(n):
        for k in range(4):
            a = i * 5 + k
            faces.append((a, a + 1, a + 6, a + 5))
        faces.append((i * 5 + 4, i * 5, i * 5 + 5, i * 5 + 9))
    faces.append((0, 1, 2, 3, 4)); faces.append(tuple(n * 5 + k for k in (4, 3, 2, 1, 0)))
    parts = [obj_from('hull', verts, faces, hull)]
    parts.append(box('cabin', (1.3, 2.2, 0.5), (0, 0.6, 1.0), mat('boat_white', (0.92, 0.92, 0.9), 0.5)))
    parts.append(cyl('mast', 0.06, 8.5, (0, -0.4, 5.0), mat('boat_mast', (0.8, 0.8, 0.8), 0.4, 0.6), 6))
    parts.append(cyl('boom', 0.045, 3.4, (0, 1.3, 1.9), MATS['boat_mast'], 6, rot=(math.pi / 2, 0, 0)))
    sail = obj_from('sail', [Vector((0, -0.3, 9.0)), Vector((0, -0.3, 2.0)), Vector((0.25, 2.9, 2.0))], [(0, 1, 2)], mat('sail', (0.95, 0.94, 0.88), 0.9))
    MATS['sail'].use_backface_culling = False
    parts.append(sail)
    return join(parts, name)


def build_one(name, fn):
    reset(); MATS.clear()
    res = fn()
    objs = res if isinstance(res, list) else [res]
    save_blend(name)
    export(name, objs)
    print('BUILT', name, sum(len(o.data.polygons) for o in objs), 'faces')


PROPS = {
    'p_palm_a': lambda: palm('palm_a', 9.5, 0.10, 1), 'p_palm_b': lambda: palm('palm_b', 12.0, -0.16, 2),
    'p_palm_c': lambda: palm('palm_c', 7.2, 0.22, 3), 'p_lamp': lamp, 'p_signal': signal, 'p_bench': bench,
    'p_hydrant': hydrant, 'p_bin': bin_, 'p_meter': meter,
    'p_umbrella_a': lambda: umbrella('umbrella_a', (0.9, 0.2, 0.35), (0.96, 0.95, 0.9)),
    'p_umbrella_b': lambda: umbrella('umbrella_b', (0.1, 0.6, 0.7), (0.98, 0.85, 0.3)),
    'p_ferris': ferris, 'p_boat_a': lambda: sailboat('boat_a', (0.92, 0.92, 0.9)), 'p_boat_b': lambda: sailboat('boat_b', (0.1, 0.25, 0.45)),
}

if __name__ == '__main__':
    only = [a for a in sys.argv[sys.argv.index('--') + 1:]] if '--' in sys.argv else []
    for n in (only or PROPS):
        build_one(n, PROPS[n])
