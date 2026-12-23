"""Rebuild every Tidewire 3D asset. Usage (from the repository root):
    /Applications/Blender.app/Contents/MacOS/Blender --background --python tidewire/tools/blender/build_all.py
Then:  node tidewire/tools/compress.mjs   (writes tidewire/assets/models/*.glb)"""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import build_buildings, build_vehicles, build_characters, build_props
for n in build_buildings.BUILDINGS: build_buildings.build(n)
for n in build_vehicles.VEHICLES: build_vehicles.build(n)
for n in build_characters.CHARACTERS: build_characters.build(n)
for n in build_props.PROPS: build_props.build_one(n, build_props.PROPS[n])
print('ALL BUILT')
