# Packs Poly Haven CC0 scans for the game.  python3 ground-control/tools/textures.py <folder of 1k jpgs>
# In: <id>_diff.jpg, <id>_nor.jpg (OpenGL normals), <id>_rough.jpg.  Out, per surface, in assets/textures/:
#   <name>-c.webp      colour, 1024 px      <name>-c-512.webp  colour for the low tier
#   <name>-nr.webp     normal X and Y in red and green, roughness in blue
# Prints the mean colour of each scan, which src/materials.js uses to keep the plan's own colours.
import sys, os
from PIL import Image, ImageStat
src = sys.argv[1]; out = os.path.join(os.path.dirname(__file__), '..', 'assets', 'textures')
for sid, name in [('concrete_floor_worn_001', 'concrete'), ('asphalt_02', 'asphalt'), ('beige_wall_001', 'wall')]:
    d = Image.open(f'{src}/{sid}_diff.jpg').convert('RGB'); n = Image.open(f'{src}/{sid}_nor.jpg').convert('RGB'); r = Image.open(f'{src}/{sid}_rough.jpg').convert('L')
    d.save(f'{out}/{name}-c.webp', quality=78, method=6); d.resize((512, 512), Image.LANCZOS).save(f'{out}/{name}-c-512.webp', quality=74, method=6)
    nr, ng, _ = n.split(); Image.merge('RGB', (nr, ng, r)).save(f'{out}/{name}-nr.webp', quality=86, method=6)
    lin = [((c / 255) ** 2.2) for c in ImageStat.Stat(d).mean]; print(name, 'mean linear colour', [round(c, 4) for c in lin], 'mean roughness', round(ImageStat.Stat(r).mean[0] / 255, 3))
