# Training-pitch footballer: build scripts

These made `football/training/assets/player.glb` and `motion.json`. They are kept for later edits and are not part of the site build.

1. `cloth.py` drapes the shirt and shorts on the body (Blender `bpy`).
2. `build.py` shapes the body and face, paints the kit, bakes the textures and writes the skinned model.
3. `feather.py 44` fades the hairline. It reads the untouched hair texture, saved beside it as `hairtex.png`.
4. `export.py` retargets the motion clips and writes `motion.json`.

Python needs numpy, scipy, Pillow and bpy. Source files are not stored here:

- `MH_ASSETS`, `MH_TARGETS`: folders holding the MakeHuman CC0 base mesh, community CC0 clothing patterns and morph targets.
- `../bvh/`: Carnegie Mellon motion capture, BVH conversion by Bruce Hahne.

Credits and licences are listed on the training pitch page.
