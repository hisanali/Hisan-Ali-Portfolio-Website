"""Look at a car: python show.py grandee out.png [cam ...]"""
import warnings; warnings.filterwarnings("ignore")
import bpy, sys, importlib, math; from mathutils import Vector; import numpy as np
from metal import *
M = {PAINT: ((0.012, 0.013, 0.016), 0.0, 0.28, 1), GLOSS: ((0.006, 0.006, 0.007), 0, 0.12, 0), GLASS: ((0.01, 0.012, 0.014), 0, 0.03, 0), CHROME: ((0.75, 0.76, 0.78), 1, 0.10, 0), SATIN: ((0.55, 0.56, 0.58), 1, 0.32, 0), RUBBER: ((0.014, 0.014, 0.015), 0, 0.75, 0), RIM: ((0.10, 0.105, 0.115), 1, 0.25, 0), CLEAR: ((0.8, 0.85, 0.9), 0.2, 0.05, 0), RED: ((0.30, 0.004, 0.006), 0, 0.08, 0), HOT: ((0.30, 0.004, 0.006), 0, 0.08, 0), AMBER: ((0.8, 0.25, 0.02), 0, 0.2, 0), GLOW: ((0.9, 0.92, 0.95), 0, 0.3, 0), VOID: ((0.003, 0.003, 0.003), 0, 0.9, 0), PLATE: ((0.8, 0.8, 0.78), 0, 0.4, 0), STEEL: ((0.3, 0.3, 0.31), 1, 0.35, 0), TRIM: ((0.02, 0.02, 0.021), 0, 0.55, 0)}
CAMS = {'q': ((4.6, 1.45, 5.2), 38), 'side': ((9.2, 1.3, -0.03), 55), 'front': ((0.0, 1.2, 8.4), 60), 'back': ((-3.9, 1.7, -5.7), 40), 'rear': ((0.0, 1.2, -8.4), 60), 'high': ((3.6, 3.4, 5.4), 40), 'nose': ((1.7, 1.15, 4.4), 45), 'lamp': ((1.8, 1.2, 3.7), 70), 'wheel': ((2.6, 0.7, 2.5), 60), 'tail': ((1.9, 1.3, -4.4), 45)}
def scene(P, color, cams, out, size=(960, 560), samples=10):
    bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene; mats = []
    for i in range(15):
        c, m, r, coat = M[i]; c = color if i == PAINT else c; t = bpy.data.materials.new(str(i)); t.use_nodes = True; b = t.node_tree.nodes['Principled BSDF']; b.inputs['Base Color'].default_value = (*c, 1); b.inputs['Metallic'].default_value = m; b.inputs['Roughness'].default_value = r
        if coat: b.inputs['Coat Weight'].default_value = 1; b.inputs['Coat Roughness'].default_value = 0.02; b.inputs['Metallic'].default_value = 0.35
        if i == GLOW: b.inputs['Emission Color'].default_value = (1, 1, 1, 1); b.inputs['Emission Strength'].default_value = 1.5
        mats.append(t)
    def put(mesh, at=(0, 0, 0), flip=1, turn_=0):
        p, n, m, f = mesh.done(); p = p * [flip, 1, 1]; n = n * [flip, 1, 1]; f = f if flip > 0 else f[:, ::-1]; p = p + np.array(at); sw = lambda a: np.stack([a[:, 0], -a[:, 2], a[:, 1]], 1)
        me = bpy.data.meshes.new('x'); me.from_pydata(sw(p).tolist(), [], f.tolist()); [me.materials.append(t) for t in mats]; me.polygons.foreach_set('material_index', m[f[:, 0]].astype(np.int32)); me.polygons.foreach_set('use_smooth', np.ones(len(f), bool)); me.normals_split_custom_set_from_vertices(sw(n).tolist()); o = bpy.data.objects.new('x', me); sc.collection.objects.link(o)
    from grandee import FA, RA, WY
    for k, v in P.items():
        if k == 'wheel': [put(v, (s * 0.965, WY, z), s) for s in (1, -1) for z in (FA, RA)]
        else: put(v)
    bpy.ops.mesh.primitive_plane_add(size=80); g = bpy.data.materials.new('g'); g.use_nodes = True; g.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value = (0.16, 0.16, 0.165, 1); g.node_tree.nodes['Principled BSDF'].inputs['Roughness'].default_value = 0.7; bpy.context.object.data.materials.append(g)
    w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; nt = w.node_tree; sky = nt.nodes.new('ShaderNodeValToRGB'); tc = nt.nodes.new('ShaderNodeTexCoord'); sp = nt.nodes.new('ShaderNodeSeparateXYZ'); nt.links.new(tc.outputs['Generated'], sp.inputs[0]); nt.links.new(sp.outputs['Z'], sky.inputs[0]); r = sky.color_ramp; r.elements[0].position = 0.0; r.elements[0].color = (0.10, 0.10, 0.10, 1); r.elements[1].position = 0.9; r.elements[1].color = (0.35, 0.50, 0.85, 1)
    for p, c in ((0.02, (0.16, 0.15, 0.14, 1)), (0.06, (1.1, 1.05, 1.0, 1)), (0.35, (0.7, 0.8, 1.0, 1))): e = r.elements.new(p); e.color = c
    nt.links.new(sky.outputs[0], nt.nodes['Background'].inputs[0]); l = bpy.data.lights.new('s', 'SUN'); l.energy = 3; l.angle = 0.03; o = bpy.data.objects.new('s', l); o.rotation_euler = (0.75, 0.25, 0.6); sc.collection.objects.link(o)
    sc.render.engine = 'CYCLES'; sc.cycles.samples = samples; sc.cycles.use_denoising = True; sc.render.resolution_x, sc.render.resolution_y = size; sc.view_settings.view_transform = 'AgX'; files = []
    for c in cams:
        p, f = CAMS[c]; cam = bpy.data.cameras.new('c'); cam.lens = f; o = bpy.data.objects.new('c', cam); at = {'nose': (0.3, 0.8, 2.2), 'lamp': (0.7, 0.8, 2.2), 'wheel': (0.95, 0.5, 1.5), 'tail': (0.4, 0.95, -2.2)}.get(c, (0, 0.88, 0)); e = Vector((p[0], -p[2], p[1])); t = Vector((at[0], -at[2], at[1])); o.location = e; o.rotation_euler = (t - e).to_track_quat('-Z', 'Y').to_euler(); sc.collection.objects.link(o); sc.camera = o; sc.render.filepath = out.replace('.png', f'-{c}.png'); bpy.ops.render.render(write_still=True); files.append(sc.render.filepath)
    return files
if __name__ == '__main__':
    [COARSE.__setitem__(0, float(a[3:])) for a in sys.argv if a[:3] == '-q=']; P = importlib.import_module(sys.argv[1]).build(); print({k: sum(len(f) for f in v.f) for k, v in P.items()}); scene(P, (0.018, 0.045, 0.10) if '--white' not in sys.argv else (0.7, 0.71, 0.73), [a for a in sys.argv[3:] if a[0] != '-'], sys.argv[2])
