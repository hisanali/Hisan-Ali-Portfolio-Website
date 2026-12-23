"""Evermile: eight extra citizens from the Tidewire character set.

Each source GLB (scripts/evermile/source/tidewire-characters/ch_*.glb) is a textured, skinned character with a
22-bone skeleton. This script throws away the hand-keyed clips they came with and retargets the motion-captured
Idle / Walk / Run of the Mixamo Vanguard already shipped with Evermile (evermile/assets/models/citizen-soldier.glb)
onto that skeleton, then writes evermile/assets/models/citizen-tw-<name>.glb.

Retarget: both skeletons are compared in a common reference pose (the source's T-pose). For every mapped bone the
target's rest orientation is first aligned so the bone points the way the source bone does in that pose; each
frame then applies the source bone's world-space rotation away from the reference. Hip travel is scaled by leg
length. The characters' own splayed rest stance therefore does not leak into the walk.

  Blender --background --python scripts/evermile/build-tidewire-citizens.py [-- name ...]
  node scripts/evermile/pack-tidewire-citizens.mjs
"""
import bpy, os, sys
from mathutils import Matrix, Vector

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
SRC = os.path.join(HERE, 'source', 'tidewire-characters')
OUT = os.environ.get('TW_CITIZEN_STAGE', os.path.join(HERE, 'source', 'tidewire-characters', 'retargeted'))
DONOR = os.path.join(ROOT, 'evermile', 'assets', 'models', 'citizen-soldier.glb')
NAMES = ['juno', 'tourist', 'sundress', 'suit', 'tracksuit', 'fisher', 'skater', 'officer']
CLIPS = ['Idle', 'Walk', 'Run']
M = 'mixamorig:'
# target bone -> (source bone, source bone it points at, target bone it points at)
MAP = {
    'hips': ('Hips', 'Spine', 'spine'), 'spine': ('Spine', 'Spine1', 'chest'), 'chest': ('Spine2', 'Neck', 'neck'),
    'neck': ('Neck', 'Head', 'head'), 'head': ('Head', None, None),
}
for s, S in (('L', 'Left'), ('R', 'Right')):
    MAP.update({
        'clav' + s: (S + 'Shoulder', S + 'Arm', 'arm' + s), 'arm' + s: (S + 'Arm', S + 'ForeArm', 'fore' + s),
        'fore' + s: (S + 'ForeArm', S + 'Hand', 'hand' + s), 'hand' + s: (S + 'Hand', None, None),
        'thigh' + s: (S + 'UpLeg', S + 'Leg', 'shin' + s), 'shin' + s: (S + 'Leg', S + 'Foot', 'foot' + s),
        'foot' + s: (S + 'Foot', S + 'ToeBase', 'toe' + s), 'toe' + s: (S + 'ToeBase', None, None),
    })
# names Evermile's pose.js recognises (thigh / shin / hips already match)
RENAME = {'armL': 'upperarmL', 'armR': 'upperarmR', 'foreL': 'forearmL', 'foreR': 'forearmR'}


def load(path):
    before = set(bpy.data.objects)
    bpy.ops.import_scene.gltf(filepath=path)
    new = [o for o in bpy.data.objects if o not in before]
    return next(o for o in new if o.type == 'ARMATURE'), [o for o in new if o.type == 'MESH'], new


def use(arm, action):
    ad = arm.animation_data or arm.animation_data_create()
    for t in list(ad.nla_tracks): ad.nla_tracks.remove(t)
    ad.action = action
    if action is not None and hasattr(ad, 'action_slot') and getattr(action, 'slots', None):
        try: ad.action_slot = action.slots[0]
        except Exception: pass


def rot(m): return m.to_3x3().normalized()


def sample(arm, bones):
    bpy.context.view_layer.update()
    w = arm.matrix_world
    return {b: w @ arm.pose.bones[b].matrix for b in bones}


def build(name):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene = bpy.context.scene
    donor, donor_meshes, _ = load(DONOR)
    src_actions = {}
    for a in list(bpy.data.actions):
        key = a.name.split('.')[0].split('_')[0]
        a.name = 'src_' + a.name
        for c in CLIPS + ['TPose']:
            if key.lower() == c.lower(): src_actions[c] = a
    missing = [c for c in CLIPS if c not in src_actions]
    if missing: raise RuntimeError('donor clips missing: %s (have %s)' % (missing, [a.name for a in bpy.data.actions]))
    donor_acts = set(bpy.data.actions)
    tgt, meshes, _ = load(os.path.join(SRC, 'ch_%s.glb' % name))
    for a in list(bpy.data.actions):
        if a not in donor_acts: bpy.data.actions.remove(a)
    if tgt.animation_data: tgt.animation_data_clear()
    for pb in tgt.pose.bones: pb.rotation_mode = 'QUATERNION'; pb.rotation_quaternion = (1, 0, 0, 0); pb.location = (0, 0, 0)

    sbones = sorted({M + v[0] for v in MAP.values()} | {M + v[1] for v in MAP.values() if v[1]})
    # reference pose of the donor
    use(donor, src_actions.get('TPose'))
    if 'TPose' not in src_actions:
        for pb in donor.pose.bones: pb.matrix_basis = Matrix.Identity(4)
    scene.frame_set(int(src_actions['TPose'].frame_range[0]) if 'TPose' in src_actions else 0)
    ref = sample(donor, sbones)
    # target rest, world space
    tw = tgt.matrix_world
    rest = {b.name: tw @ b.matrix_local for b in tgt.data.bones}
    order = [b.name for b in tgt.data.bones]  # parents first
    parent = {b.name: (b.parent.name if b.parent else None) for b in tgt.data.bones}
    align = {}
    for tb, (sb, sc, tc) in MAP.items():
        if tb not in rest: raise RuntimeError('target bone missing: ' + tb)
        if sc is None:  # leaf: inherit the alignment of the bone above it
            align[tb] = None; continue
        ds = (ref[M + sc].translation - ref[M + sb].translation).normalized()
        dt = (rest[tc].translation - rest[tb].translation).normalized()
        align[tb] = dt.rotation_difference(ds).to_matrix()
    for tb in order:
        if tb in align and align[tb] is None: align[tb] = align.get(parent[tb]) or Matrix.Identity(3)
    ref_rot = {tb: align[tb] @ rot(rest[tb]) for tb in MAP}
    leg = lambda pose, hip, knee, foot: (pose[hip].translation - pose[knee].translation).length + (pose[knee].translation - pose[foot].translation).length
    ratio = leg(rest, 'thighL', 'shinL', 'footL') / leg(ref, M + 'LeftUpLeg', M + 'LeftLeg', M + 'LeftFoot')
    hips_rest_inv = rot(rest['hips']).inverted()
    scale = tw.to_scale().x or 1.0
    # put the hips where the legs just reach the ground in the reference pose
    made = []
    for clip in CLIPS:
        src = src_actions[clip]
        f0, f1 = int(round(src.frame_range[0])), int(round(src.frame_range[1]))
        frames = []
        use(donor, src)
        for f in range(f0, f1 + 1):
            scene.frame_set(f); frames.append(sample(donor, sbones))
        act = bpy.data.actions.new(clip)
        use(tgt, act)
        for i, pose in enumerate(frames):
            W = {}
            for tb in order:
                p = parent[tb]
                if tb in MAP:
                    sb = M + MAP[tb][0]
                    W[tb] = rot(pose[sb]) @ rot(ref[sb]).inverted() @ ref_rot[tb]
                else:
                    W[tb] = (W[p] @ rot(rest[p]).inverted() @ rot(rest[tb])) if p else rot(rest[tb])
                pb = tgt.pose.bones[tb]
                if tb in MAP:
                    local_rest = (rot(rest[p]).inverted() @ rot(rest[tb])) if p else rot(rest[tb])
                    local_now = (W[p].inverted() @ W[tb]) if p else W[tb]
                    pb.rotation_quaternion = (local_rest.inverted() @ local_now).to_quaternion()
                    pb.keyframe_insert('rotation_quaternion', frame=i)
                if tb == 'hips':
                    d = (pose[M + 'Hips'].translation - ref[M + 'Hips'].translation) * ratio
                    d.x = d.x if clip != 'Idle' else d.x; d.y = 0.0 if clip != 'Idle' else d.y  # walk and run stay in place
                    pp = W[p] if p else Matrix.Identity(3)
                    pb.location = (rot(rest[p]).inverted() @ rot(rest['hips'])).inverted() @ (pp.inverted() @ d) / scale if p else hips_rest_inv @ d / scale
                    pb.keyframe_insert('location', frame=i)
        made.append((act, len(frames)))
    # stash as NLA tracks so the exporter writes one clip per track
    ad = tgt.animation_data; ad.action = None
    for act, n in made:
        t = ad.nla_tracks.new(); t.name = act.name
        s = t.strips.new(act.name, 0, act)
        if hasattr(s, 'action_slot') and getattr(act, 'slots', None):
            try: s.action_slot = act.slots[0]
            except Exception: pass
        t.mute = True
    for pb in tgt.pose.bones: pb.rotation_quaternion = (1, 0, 0, 0); pb.location = (0, 0, 0)
    for o in [donor] + donor_meshes: bpy.data.objects.remove(o, do_unlink=True)
    for a in donor_acts:
        try: bpy.data.actions.remove(a)
        except Exception: pass
    for old, new in RENAME.items():
        if old in tgt.data.bones: tgt.data.bones[old].name = new
    tgt.name = 'CitizenRig'
    os.makedirs(OUT, exist_ok=True)
    bpy.ops.object.select_all(action='DESELECT')
    for o in [tgt] + meshes: o.select_set(True)
    bpy.context.view_layer.objects.active = tgt
    kw = dict(filepath=os.path.join(OUT, 'citizen-tw-%s.glb' % name), export_format='GLB', use_selection=True, export_yup=True, export_apply=False,
              export_animations=True, export_animation_mode='NLA_TRACKS', export_skins=True, export_image_format='WEBP', export_force_sampling=True)
    try: bpy.ops.export_scene.gltf(**kw)
    except TypeError:
        kw.pop('export_image_format'); bpy.ops.export_scene.gltf(**kw)
    print('BUILT citizen-tw-%s  clips=%s  leg ratio=%.3f' % (name, [(a.name, n) for a, n in made], ratio))


if __name__ == '__main__':
    args = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
    for n in (args or NAMES): build(n)
