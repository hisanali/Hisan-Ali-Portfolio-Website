# Asset log

Every file in `assets/` that was not made in this repository, with its source and licence.
No Magnific asset, service or tool was used for anything here.

| Files | Source | Author | Licence | Changes |
| --- | --- | --- | --- | --- |
| `textures/concrete-*.webp` | Poly Haven, "Concrete Floor Worn 001" (`concrete_floor_worn_001`), 1k | Dimitrios Savva, Rico Cilliers | CC0 1.0 | Repacked by `tools/textures.py`: WebP, normal X/Y and roughness in one file |
| `textures/asphalt-*.webp` | Poly Haven, "Asphalt 02" (`asphalt_02`), 1k | Rob Tuytel | CC0 1.0 | Same |
| `textures/wall-*.webp` | Poly Haven, "Beige Wall 001" (`beige_wall_001`), 1k | Dimitrios Savva, Rico Cilliers | CC0 1.0 | Same |
| `people/emil.glb`, `finn.glb`, `bram.glb`, `otto.glb`, `clips-m.glb` | Microsoft Rocketbox avatar library (https://github.com/microsoft/Microsoft-Rocketbox), as adapted for Lantern Quarter in this repository (`lantern-quarter/assets/`) | Microsoft | MIT, copyright 2020 Microsoft (`people/LICENSE-rocketbox.txt`) | Bodies copied unchanged from Lantern Quarter (reduced meshes and textures, trimmed skeletons). Motion file cut to five clips by `tools/people.py`. The ramp uniform is painted in the shader, not in the files |
| `sky/day-*` | Poly Haven, "Kloofendal 48d Partly Cloudy (Pure Sky)" (`kloofendal_48d_partly_cloudy_puresky`), 4k HDR | Greg Zaal, Jarod Guest | CC0 1.0 | Repacked by `tools/skies.py`: turned to the game's sun bearing, a WebP picture for the visible sky and a 256 px HDR for lighting |
| `sky/gold-*` | Poly Haven, "Qwantani Sunset (Pure Sky)" (`qwantani_sunset_puresky`), 4k HDR | Greg Zaal, Jarod Guest | CC0 1.0 | Same |
| `sky/dawn-*` | Poly Haven, "Qwantani Sunrise (Pure Sky)" (`qwantani_sunrise_puresky`), 4k HDR | Greg Zaal, Jarod Guest | CC0 1.0 | Same |
| `sky/night-*` | Poly Haven, "Qwantani Night (Pure Sky)" (`qwantani_night_puresky`), 4k HDR | Greg Zaal, Jarod Guest | CC0 1.0 | Same, darkened to night levels |

Poly Haven assets are at https://polyhaven.com/a/<id> and the licence is at https://polyhaven.com/license.
Downloaded on 24 December 2026. Each scan covers 3 m by 3 m and is laid out at that size.
