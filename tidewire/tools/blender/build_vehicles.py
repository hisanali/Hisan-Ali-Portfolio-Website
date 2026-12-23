"""Normalise vehicles (front = glTF +Z, real length, wheels on the ground) and split the four wheels
into their own objects (wheel_fl/fr/rl/rr, origin on the axle) so the game can spin, steer and spring them."""
import bpy, bmesh, math, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import *

# name: (yaw so the nose points Blender -Y, length in metres, pre-split parts?)
VEHICLES = {
    'car_marlin': (-90, 4.45, True), 'car_sedan': (0, 4.7, False), 'car_patrol': (-90, 4.9, False),
    'car_wagon': (-90, 5.0, False), 'car_van': (-90, 4.8, False), 'car_pickup': (-90, 4.6, False),
    'car_convertible': (90, 4.6, False), 'car_hatch': (-90, 3.9, False),
}
TIRE_W = 0.30


def wheel_layout(objs):
    """Find axle positions and wheel radius from the tyre contact patches."""
    lo, hi = bounds(objs)
    hw = (hi.x - lo.x) / 2
    low = []
    for o in objs:
        for v in o.data.vertices:
            p = o.matrix_world @ v.co
            if p.z < 0.16 and abs(p.x) > hw - TIRE_W - 0.05:
                low.append(p.copy())
    ground = [p.y for p in low if p.z < 0.04]
    mid = (min(ground) + max(ground)) / 2
    out = {}
    for key, pick in (('f', lambda y: y < mid), ('r', lambda y: y >= mid)):
        ys = [y for y in ground if pick(y)]
        yc = (min(ys) + max(ys)) / 2
        pts = [p for p in low if pick(p.y) and abs(p.y - yc) < 0.6 and 0.10 < p.z < 0.16]
        c = max(abs(p.y - yc) for p in pts); z = 0.16
        r = min(0.40, max(0.27, (c * c + z * z) / (2 * z)))
        out[key] = (yc, r)
    return hw, out


def split_wheels(body, hw, layout):
    wheels = []
    for key, (yc, r) in layout.items():
        for side, sx in (('l', 1), ('r', -1)):   # +X is the car's left when it faces -Y
            bm = bmesh.new(); bm.from_mesh(body.data)
            sel = [f for f in bm.faces if all(
                (v.co.y - yc) ** 2 + (v.co.z - r) ** 2 < (r * 1.04) ** 2 and sx * v.co.x > hw - TIRE_W - 0.02
                for v in f.verts)]
            if len(sel) < 20:
                bm.free(); continue
            for f in bm.faces:
                f.select = False
            for f in sel:
                f.select = True
            bm.to_mesh(body.data); bm.free()
            select([body])
            bpy.ops.object.mode_set(mode='EDIT')
            bpy.ops.mesh.separate(type='SELECTED')
            bpy.ops.object.mode_set(mode='OBJECT')
            w = [o for o in bpy.context.selected_objects if o is not body][0]
            w.name = 'wheel_' + key + side
            wheels.append((w, sx, yc, r))
    return wheels


def set_origin(o, p):
    cur = bpy.context.scene.cursor
    cur.location = p
    select([o]); bpy.ops.object.origin_set(type='ORIGIN_CURSOR')


def build(name):
    yaw, length, parts = VEHICLES[name]
    reset()
    objs = import_glb(name)
    apply_all(objs)
    if not parts:
        objs = [join(objs, 'body')]
    normalize(objs, yaw, length, 1)
    lo, hi = bounds(objs)
    hw = (hi.x - lo.x) / 2
    wheels = []
    if parts:
        rest = []
        for o in objs:
            l, h = bounds([o]); sy, sz = h.y - l.y, h.z - l.z
            if l.z < 0.03 and 0.5 < sy < 0.85 and abs(sy - sz) < 0.12 and (h.x - l.x) < 0.5:
                c = (l + h) / 2
                o.name = 'wheel_' + ('f' if c.y < 0 else 'r') + ('l' if c.x > 0 else 'r')
                wheels.append((o, 1 if c.x > 0 else -1, c.y, sz / 2))
            else:
                rest.append(o)
        body = join(rest, 'body')
    else:
        body = objs[0]
        hw, layout = wheel_layout([body])
        wheels = split_wheels(body, hw, layout)
    for w, sx, yc, r in wheels:
        l, h = bounds([w])
        set_origin(w, Vector(((l.x + h.x) / 2, yc, r)))
        w['radius'] = r
    # dark underbody block so removed wheels do not open a view through the car
    bpy.ops.mesh.primitive_cube_add(size=1)
    under = bpy.context.active_object; under.name = 'under'
    under.scale = (2 * (hw - TIRE_W - 0.04), (hi.y - lo.y) * 0.8, 0.34); under.location = (0, 0, 0.36)
    select([under]); bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
    under.data.materials.append(flat_material('underbody', (0.015, 0.015, 0.018), 0.95))
    lod_src = [body] + [w[0] for w in wheels]
    copies = []
    for o in lod_src:
        c = o.copy(); c.data = o.data.copy(); bpy.context.scene.collection.objects.link(c); copies.append(c)
    select(copies); bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
    lod = join(copies, name + '_lod')
    m = lod.modifiers.new('dec', 'DECIMATE'); m.ratio = 0.16
    select([lod]); bpy.ops.object.modifier_apply(modifier='dec')
    lod.hide_set(True)
    save_blend(name)
    lod.hide_set(False)
    export(name, [body, under] + [w[0] for w in wheels])
    export(name + '_lod', [lod])
    print('BUILT', name, 'size', [round(hi[i] - lo[i], 2) for i in range(3)],
          'wheels', [(w.name, round(yc, 2), round(r, 2)) for w, sx, yc, r in wheels])


if __name__ == '__main__':
    only = [a for a in sys.argv[sys.argv.index('--') + 1:]] if '--' in sys.argv else []
    for n in (only or VEHICLES):
        build(n)
