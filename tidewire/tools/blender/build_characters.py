"""Rig the A-pose character meshes with a fitted humanoid armature (automatic weights) and author the
animation clips procedurally: idle, walk, run, sit (driving), enter (stand -> seated), handsup, cower."""
import bpy, math, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import *

# name: height in metres
CHARACTERS = {'ch_juno': 1.70, 'ch_tourist': 1.78, 'ch_sundress': 1.68, 'ch_suit': 1.82, 'ch_tracksuit': 1.72,
              'ch_fisher': 1.74, 'ch_skater': 1.66, 'ch_officer': 1.84}
FWD = Vector((0, -1, 0))   # characters face Blender -Y (glTF +Z)
FPS = 30


def slice_pts(mesh, z0, z1, xmin=None, xmax=None):
    out = []
    for v in mesh.data.vertices:
        c = v.co
        if z0 <= c.z <= z1 and (xmin is None or c.x >= xmin) and (xmax is None or c.x <= xmax):
            out.append(c)
    return out


def mean(pts, i, default=0.0):
    return sum(p[i] for p in pts) / len(pts) if pts else default


def fit_joints(mesh, H):
    """Joint positions from body proportions, refined with the mesh silhouette."""
    J = {}
    def cy(z, xr=0.12):
        return mean(slice_pts(mesh, (z - 0.02) * H, (z + 0.02) * H, -xr * H, xr * H), 1)
    J['hips'] = Vector((0, cy(0.53), 0.53 * H))
    J['spine'] = Vector((0, cy(0.62), 0.61 * H))
    J['chest'] = Vector((0, cy(0.72), 0.72 * H))
    J['neck'] = Vector((0, cy(0.85, 0.05), 0.855 * H))
    J['head'] = Vector((0, cy(0.90, 0.06), 0.895 * H))
    J['head_end'] = Vector((0, J['head'].y, 1.0 * H))
    for s, sx in (('L', 1), ('R', -1)):
        side = [v.co for v in mesh.data.vertices if sx * v.co.x > 0]
        tip = max(side, key=lambda c: sx * c.x + (0.9 * H - c.z) * 0.3 if c.z > 0.3 * H else -1e9)
        hand_pts = [c for c in side if (c - tip).length < 0.09 * H]
        hand = Vector((mean(hand_pts, 0), mean(hand_pts, 1), mean(hand_pts, 2)))
        sh = Vector((sx * 0.105 * H, J['chest'].y + 0.01 * H, 0.815 * H))
        tipv = Vector(tip)
        J['clav' + s] = Vector((sx * 0.02 * H, sh.y, 0.80 * H))
        J['arm' + s] = sh
        J['fore' + s] = sh.lerp(hand, 0.50)
        J['hand' + s] = sh.lerp(hand, 0.93)
        J['hand_end' + s] = sh.lerp(hand, 1.12)
        foot = slice_pts(mesh, 0, 0.07 * H, 0.0 if sx > 0 else None, None if sx > 0 else 0.0)
        fx = mean(foot, 0, sx * 0.08 * H)
        heel_y = max((c.y for c in foot), default=0.05 * H)
        toe_y = min((c.y for c in foot), default=-0.12 * H)
        ank_y = heel_y - 0.30 * (heel_y - toe_y)
        hip = Vector((sx * 0.052 * H, J['hips'].y, 0.505 * H))
        ank = Vector((fx, ank_y, 0.055 * H))
        knee = hip.lerp(ank, 0.50); knee.y -= 0.012 * H
        J['thigh' + s] = hip; J['shin' + s] = knee; J['foot' + s] = ank
        J['toe' + s] = Vector((fx, toe_y + 0.3 * (ank_y - toe_y), 0.012 * H))
        J['toe_end' + s] = Vector((fx, toe_y, 0.012 * H))
    return J


BONES = [  # name, head joint, tail joint, parent, connected
    ('root', None, None, None), ('hips', 'hips', 'spine', 'root'), ('spine', 'spine', 'chest', 'hips'),
    ('chest', 'chest', 'neck', 'spine'), ('neck', 'neck', 'head', 'chest'), ('head', 'head', 'head_end', 'neck'),
]
for s in ('L', 'R'):
    BONES += [('clav' + s, 'clav' + s, 'arm' + s, 'chest'), ('arm' + s, 'arm' + s, 'fore' + s, 'clav' + s),
              ('fore' + s, 'fore' + s, 'hand' + s, 'arm' + s), ('hand' + s, 'hand' + s, 'hand_end' + s, 'fore' + s),
              ('thigh' + s, 'thigh' + s, 'shin' + s, 'hips'), ('shin' + s, 'shin' + s, 'foot' + s, 'thigh' + s),
              ('foot' + s, 'foot' + s, 'toe' + s, 'shin' + s), ('toe' + s, 'toe' + s, 'toe_end' + s, 'foot' + s)]


def make_armature(J, H, name):
    arm = bpy.data.armatures.new(name + '_rig')
    ob = bpy.data.objects.new(name + '_rig', arm)
    bpy.context.scene.collection.objects.link(ob)
    select([ob]); bpy.ops.object.mode_set(mode='EDIT')
    for bname, h, t, parent in BONES:
        b = arm.edit_bones.new(bname)
        if bname == 'root':
            b.head = (0, 0, 0); b.tail = (0, 0.12 * H, 0); b.use_deform = False
        else:
            b.head = J[h]; b.tail = J[t]
        if parent:
            b.parent = arm.edit_bones[parent]
    bpy.ops.object.mode_set(mode='OBJECT')
    return ob


def skin(mesh, rig):
    select([mesh, rig], rig)
    bpy.ops.object.parent_set(type='ARMATURE_AUTO')
    weighted = sum(1 for v in mesh.data.vertices if v.groups)
    if weighted < len(mesh.data.vertices) * 0.98:
        # bone-heat failed on a non-manifold shell: fall back to envelopes, then repair any strays
        for g in list(mesh.vertex_groups):
            mesh.vertex_groups.remove(g)
        select([mesh, rig], rig)
        bpy.ops.object.parent_set(type='ARMATURE_ENVELOPE')
    fix_unweighted(mesh, rig)
    select([mesh]); bpy.ops.object.vertex_group_limit_total(group_select_mode='ALL', limit=4)
    bpy.ops.object.vertex_group_normalize_all(group_select_mode='ALL', lock_active=False)
    return weighted


def fix_unweighted(mesh, rig):
    bones = [b for b in rig.data.bones if b.use_deform]
    for v in mesh.data.vertices:
        if any(g.weight > 1e-4 for g in v.groups):
            continue
        best = min(bones, key=lambda b: seg_dist(v.co, b.head_local, b.tail_local))
        (mesh.vertex_groups.get(best.name) or mesh.vertex_groups.new(name=best.name)).add([v.index], 1.0, 'REPLACE')


def seg_dist(p, a, b):
    ab = b - a; t = max(0.0, min(1.0, (p - a).dot(ab) / max(ab.length_squared, 1e-9)))
    return (p - (a + ab * t)).length


# ---------------------------------------------------------------- animation
def rot(axis, deg):
    return Quaternion(Vector(axis).normalized(), math.radians(deg))


class Poser:
    """Poses are written as rotations in armature-space axes (relative to the posed parent)."""
    def __init__(self, rig, H):
        self.rig, self.H = rig, H
        self.rest = {b.name: b.matrix_local.to_quaternion() for b in rig.data.bones}
        self.dir = {b.name: (b.tail_local - b.head_local).normalized() for b in rig.data.bones}
        for pb in rig.pose.bones:
            pb.rotation_mode = 'QUATERNION'

    def swing_axis(self, bone):      # axis that swings the limb forward for positive angles
        return self.dir[bone].cross(FWD).normalized()

    def set(self, frame, pose, hips=(0, 0, 0)):
        for pb in self.rig.pose.bones:
            q = pose.get(pb.name, Quaternion())
            B = self.rest[pb.name]
            pb.rotation_quaternion = B.inverted() @ q @ B
            pb.keyframe_insert('rotation_quaternion', frame=frame)
        hb = self.rig.pose.bones['hips']
        B = self.rest['hips']
        hb.location = B.inverted() @ Vector(hips)
        hb.keyframe_insert('location', frame=frame)

    def lower(self, s, target):
        """Degrees to rotate the upper arm so it hangs `target` degrees out from vertical."""
        d = self.dir['arm' + s]
        return math.degrees(math.atan2(abs(d.x), -d.z)) - target

    def base(self, arm_out=8, elbow=12, lean=0.0, twist=0.0):
        """Relaxed standing pose: arms brought from the A-pose to `arm_out` degrees from vertical."""
        p = {}
        for s, sx in (('L', 1), ('R', -1)):
            p['arm' + s] = rot((0, 1, 0), sx * self.lower(s, arm_out))
            p['fore' + s] = rot(self.swing_axis('fore' + s), elbow)
        p['spine'] = rot((1, 0, 0), lean * 0.5) @ rot((0, 0, 1), twist * 0.5)
        p['chest'] = rot((1, 0, 0), lean * 0.5) @ rot((0, 0, 1), twist * 0.5)
        return p


def action(rig, name):
    rig.animation_data_create()
    a = bpy.data.actions.new(name)
    rig.animation_data.action = a
    return a


def stash(rig, a):
    ad = rig.animation_data
    ad.action = None
    t = ad.nla_tracks.new(); t.name = a.name
    s = t.strips.new(a.name, 0, a)
    try:
        s.action_slot = a.slots[0]
    except Exception:
        pass
    t.mute = True
    for pb in rig.pose.bones:
        pb.rotation_quaternion = Quaternion(); pb.location = (0, 0, 0)


def gait(P, rig, name, frames, A, K, arm_A, elbow, lean, bob, lower=7):
    a = action(rig, name)
    for f in range(frames + 1):
        ph = 2 * math.pi * f / frames
        p = P.base(lower, elbow, lean, twist=-7 * math.sin(ph) * (A / 30))
        for s, sx, o in (('L', 1, 0.0), ('R', -1, math.pi)):
            th = A * math.sin(ph + o)
            knee = K * max(0.0, math.cos(ph + o)) ** 1.2 + 4
            p['thigh' + s] = rot((1, 0, 0), -(th + lean * 0.4))
            p['shin' + s] = rot((1, 0, 0), knee)
            p['foot' + s] = rot((1, 0, 0), -0.25 * th - 0.25 * knee * 0.3 + 4)
            sw = -arm_A * math.sin(ph + o)
            p['arm' + s] = rot((1, 0, 0), -sw) @ rot((0, 1, 0), sx * P.lower(s, lower))
            p['fore' + s] = rot(P.swing_axis('fore' + s), elbow + max(0.0, sw) * 0.5)
        p['hips'] = rot((0, 0, 1), 5 * math.sin(ph) * (A / 30)) @ rot((0, 1, 0), 2.5 * math.sin(ph))
        p['head'] = rot((1, 0, 0), -lean * 0.6)
        P.set(f + 1, p, hips=(0, 0, -bob * P.H * (0.5 + 0.5 * math.cos(2 * ph)) - (0.012 if lean > 5 else 0.004) * P.H))
    stash(rig, a)


def sit_pose(P, t=1.0, wheel=1.0):
    """t blends standing -> seated; arms reach for the steering wheel."""
    p = P.base(8 + 6 * t, 12 + 28 * t * wheel, 0)
    for s, sx in (('L', 1), ('R', -1)):
        p['thigh' + s] = rot((1, 0, 0), -82 * t) @ rot((0, 0, 1), sx * 6 * t)
        p['shin' + s] = rot((1, 0, 0), 68 * t)
        p['foot' + s] = rot((1, 0, 0), 8 * t)
        p['arm' + s] = rot((1, 0, 0), -52 * t * wheel) @ rot((0, 1, 0), sx * P.lower(s, 8 + 6 * t))
    p['spine'] = rot((1, 0, 0), -7 * t); p['chest'] = rot((1, 0, 0), -3 * t)
    return p


def build_clips(rig, H):
    P = Poser(rig, H)
    # idle: breathing + weight shift, 4 s loop
    a = action(rig, 'idle')
    for i in range(0, 121, 10):
        ph = 2 * math.pi * i / 120
        p = P.base(8 + 1.2 * math.sin(ph), 12 + 2 * math.sin(ph + 1))
        p['chest'] = rot((1, 0, 0), 1.3 * math.sin(ph)) @ rot((0, 0, 1), 1.5 * math.sin(ph * 0.5))
        p['head'] = rot((0, 0, 1), 4 * math.sin(ph * 0.5 + 0.6)) @ rot((1, 0, 0), -1.0 * math.sin(ph))
        p['hips'] = rot((0, 1, 0), 1.6 * math.sin(ph * 0.5))
        p['thighL'] = rot((0, 1, 0), -1.6 * math.sin(ph * 0.5)); p['thighR'] = rot((0, 1, 0), -1.6 * math.sin(ph * 0.5))
        P.set(i + 1, p, hips=(0, 0, -0.003 * H * (1 + math.sin(ph))))
    stash(rig, a)
    gait(P, rig, 'walk', 32, A=27, K=52, arm_A=22, elbow=14, lean=3, bob=0.018)
    gait(P, rig, 'run', 20, A=44, K=98, arm_A=48, elbow=78, lean=13, bob=0.035, lower=10)
    a = action(rig, 'sit')
    for i in (0, 30, 60):
        p = sit_pose(P, 1.0)
        p['head'] = rot((0, 0, 1), 2.5 * math.sin(math.pi * i / 30))
        P.set(i + 1, p)
    stash(rig, a)
    a = action(rig, 'enter')      # 0.9 s: reach for the door, duck, drop into the seat
    for i in range(0, 28, 3):
        t = i / 27.0
        e = t * t * (3 - 2 * t)
        p = sit_pose(P, e, wheel=max(0.0, (t - 0.6) / 0.4))
        duck = math.sin(math.pi * t)
        p['spine'] = rot((1, 0, 0), 24 * duck - 7 * e); p['chest'] = rot((1, 0, 0), 16 * duck - 3 * e)
        p['head'] = rot((1, 0, 0), 14 * duck)
        reach = max(0.0, 1 - abs(t - 0.2) / 0.2)
        p['armL'] = rot((1, 0, 0), -60 * reach) @ p['armL']
        P.set(i + 1, p)
    stash(rig, a)
    a = action(rig, 'handsup')
    for i in (0, 20, 40):
        p = P.base(118, 0)
        w = 2.0 * math.sin(math.pi * i / 20)
        for s, sx in (('L', 1), ('R', -1)):
            p['fore' + s] = rot((0, 1, 0), -sx * 58)
        p['chest'] = rot((1, 0, 0), -3 + w)
        p['head'] = rot((1, 0, 0), 4)
        P.set(i + 1, p)
    stash(rig, a)
    a = action(rig, 'cower')      # startled: crouch, arms over the head
    for i in (0, 12, 24):
        w = 1.5 * math.sin(math.pi * i / 12)
        p = P.base(52, 118)
        for s in ('L', 'R'):
            p['thigh' + s] = rot((1, 0, 0), -48); p['shin' + s] = rot((1, 0, 0), 84); p['foot' + s] = rot((1, 0, 0), -30)
            p['arm' + s] = rot((1, 0, 0), -38) @ p['arm' + s]
        p['spine'] = rot((1, 0, 0), 26 + w); p['chest'] = rot((1, 0, 0), 20); p['head'] = rot((1, 0, 0), 18)
        P.set(i + 1, p, hips=(0, 0.03 * H, -0.105 * H))
    stash(rig, a)


def build(name):
    H = CHARACTERS[name]
    reset()
    bpy.context.scene.render.fps = FPS
    objs = import_glb(name)
    apply_all(objs)
    mesh = join(objs, name)
    normalize([mesh], 0, H, 2)
    select([mesh]); bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT')
    bpy.ops.mesh.remove_doubles(threshold=0.0006); bpy.ops.object.mode_set(mode='OBJECT')
    J = fit_joints(mesh, H)
    rig = make_armature(J, H, name)
    w = skin(mesh, rig)
    build_clips(rig, H)
    save_blend(name)
    export(name, [mesh, rig])
    print('BUILT', name, 'verts', len(mesh.data.vertices), 'auto-weighted', w,
          'hand', [round(x, 2) for x in J['handL']], 'foot', [round(x, 2) for x in J['footL']])


if __name__ == '__main__':
    only = [a for a in sys.argv[sys.argv.index('--') + 1:]] if '--' in sys.argv else []
    for n in (only or CHARACTERS):
        build(n)
