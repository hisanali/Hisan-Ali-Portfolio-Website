"""Normalise the building meshes: front faces glTF +Z, origin at base centre, real-world height, plus a low LOD."""
import bpy, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from common import *

# name: (yaw degrees so the street front faces Blender -Y / glTF +Z, real height in metres)
BUILDINGS = {
    'b_apartment': (-90, 17), 'b_arcade': (-90, 10.5), 'b_bank': (-90, 30), 'b_bungalow': (-90, 5.2),
    'b_cannery': (-90, 11), 'b_diner': (-90, 6.2), 'b_gas': (-90, 6), 'b_hotel': (-90, 28),
    'b_lighthouse': (-90, 30), 'b_motel': (-90, 14), 'b_radio': (0, 16), 'b_records': (180, 9),
    'b_shops': (-90, 9.5), 'b_surf': (-90, 5.6), 'b_tower': (-90, 46),
}


def build(name):
    yaw, height = BUILDINGS[name]
    reset()
    objs = import_glb(name)
    apply_all(objs)
    o = join(objs, name)
    normalize([o], yaw, height, 2)
    lod = decimated_copy(o, 0.14, name + '_lod')
    save_blend(name)
    export(name, [o])
    export(name + '_lod', [lod])
    lo, hi = bounds([o])
    print('BUILT', name, [round(hi[i] - lo[i], 2) for i in range(3)])


if __name__ == '__main__':
    only = [a for a in sys.argv[sys.argv.index('--') + 1:]] if '--' in sys.argv else []
    for n in (only or BUILDINGS):
        build(n)
