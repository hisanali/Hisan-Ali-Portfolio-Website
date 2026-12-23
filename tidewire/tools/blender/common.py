"""Shared helpers for the Tidewire Blender asset pipeline (Blender 4.2+ / 5.x).

Run the build_*.py scripts with:  Blender --background --python tidewire/tools/blender/build_all.py
Outputs: editable .blend files in tidewire/assets/blend/, GLB exports in tidewire/assets/stage/
(tidewire/tools/compress.mjs then writes the optimized runtime GLBs to tidewire/assets/models/).
"""
import bpy, bmesh, math, os, sys
from mathutils import Vector, Matrix, Quaternion

ROOT = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..'))
SRC = os.path.join(ROOT, 'assets', 'src')
STAGE = os.path.join(ROOT, 'assets', 'stage')
BLEND = os.path.join(ROOT, 'assets', 'blend')
TEX = os.path.join(ROOT, 'assets', 'textures')
for d in (STAGE, BLEND):
    os.makedirs(d, exist_ok=True)


def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)


def import_glb(name):
    bpy.ops.import_scene.gltf(filepath=os.path.join(SRC, name + '.glb'))
    return [o for o in bpy.context.scene.objects if o.type == 'MESH']


def select(objs, active=None):
    bpy.ops.object.select_all(action='DESELECT')
    for o in objs:
        o.select_set(True)
    bpy.context.view_layer.objects.active = active or objs[0]


def apply_all(objs):
    """Unparent (keep transform) and bake transforms into mesh data."""
    select(objs)
    bpy.ops.object.parent_clear(type='CLEAR_KEEP_TRANSFORM')
    bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
    for o in list(bpy.context.scene.objects):
        if o.type == 'EMPTY':
            bpy.data.objects.remove(o)


def join(objs, name):
    select(objs)
    if len(objs) > 1:
        bpy.ops.object.join()
    o = bpy.context.view_layer.objects.active
    o.name = name
    o.data.name = name
    return o


def bounds(objs):
    lo = Vector((1e9, 1e9, 1e9)); hi = Vector((-1e9, -1e9, -1e9))
    for o in objs:
        for v in o.data.vertices:
            p = o.matrix_world @ v.co
            for i in range(3):
                lo[i] = min(lo[i], p[i]); hi[i] = max(hi[i], p[i])
    return lo, hi


def normalize(objs, yaw_deg, size, axis):
    """Rotate about up by yaw, scale so bbox extent on `axis` equals `size`, centre on XY, sit on Z=0."""
    for o in objs:
        o.matrix_world = Matrix.Rotation(math.radians(yaw_deg), 4, 'Z') @ o.matrix_world
    bpy.context.view_layer.update()
    lo, hi = bounds(objs)
    s = size / (hi[axis] - lo[axis])
    c = (lo + hi) / 2
    T = Matrix.Scale(s, 4) @ Matrix.Translation(Vector((-c.x, -c.y, -lo.z)))
    for o in objs:
        o.matrix_world = T @ o.matrix_world
    bpy.context.view_layer.update()
    select(objs)
    bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)


def decimated_copy(obj, ratio, name):
    c = obj.copy(); c.data = obj.data.copy(); c.name = name
    bpy.context.scene.collection.objects.link(c)
    m = c.modifiers.new('dec', 'DECIMATE'); m.ratio = ratio
    select([c]); bpy.ops.object.modifier_apply(modifier='dec')
    return c


def flat_material(name, rgb, rough=0.8, metal=0.0, emit=None):
    m = bpy.data.materials.new(name); m.use_nodes = True
    b = m.node_tree.nodes['Principled BSDF']
    rgb = tuple(c ** 2.2 for c in rgb)   # colours are authored in sRGB
    b.inputs['Base Color'].default_value = (*rgb, 1)
    b.inputs['Roughness'].default_value = rough
    b.inputs['Metallic'].default_value = metal
    if emit:
        b.inputs['Emission Color'].default_value = (*emit, 1)
        b.inputs['Emission Strength'].default_value = 1.0
    return m


def export(name, objs=None):
    if objs is not None:
        select(objs)
    kw = dict(filepath=os.path.join(STAGE, name + '.glb'), export_format='GLB',
              use_selection=objs is not None, export_image_format='WEBP', export_image_quality=85,
              export_apply=True, export_yup=True, export_animations=True,
              export_animation_mode='NLA_TRACKS', export_skins=True,
              export_extras=True, export_cameras=False, export_lights=False)
    try:
        bpy.ops.export_scene.gltf(export_vertex_color='ACTIVE', export_all_vertex_colors=False, **kw)
    except TypeError:
        bpy.ops.export_scene.gltf(**kw)


def save_blend(name):
    try:
        bpy.ops.file.pack_all()
    except Exception:
        pass
    bpy.ops.wm.save_as_mainfile(filepath=os.path.join(BLEND, name + '.blend'))
