# Streets, paving and ordinary buildings: before and after

Pictures made for the review of branch `claude/youthful-mayer-so3axz`. Nothing in this folder is
published: the production build leaves `scripts/` out.

- **Before**: commit `fb01244` (the state of `main` when the work started).
- **After**: commit `04456cb` on the branch.
- Each pair is the same pinned position, heading, height and time of day (14:00), before on the
  left. Driving views are snapped to the nearest mapped road from the stated point; low-flight
  views have the aircraft's height set explicitly once the terrain has loaded.

## Places

| Files | Place | Start point |
| --- | --- | --- |
| `ruwi-*` | Ruwi, Way 4203 by the Shell station | 23.595193, 58.5522884 |
| `mabela-*` | Mabela, Oman Oil station in the industrial area | 23.6572489, 58.0937131 |
| `nizwa-*` | Nizwa, the souq car park and mosque road | 22.9328966, 57.5329055 |
| `salalah-*` | Salalah, north side of Sultan Qaboos Mosque | 17.0190, 54.0950 |
| `khuwair-*` | Al Khuwair, a back street | 23.5925, 58.4330 |
| `rural-*` | A graded track meeting a paved road, 5 km NE of Ibri | 23.24161, 56.55712 |
| `driveway-slope-a-*` | Ruwi hillside: a street falling 19% with a side road | 23.59383, 58.541811 |
| `driveway-slope-b-*` | Darsait hillside: a mapped driveway falling 18% | 23.618226, 58.541309 |

`-driver` is the driver's eye, `-side` the same seat looking right, `-chase` behind the car,
`-low` a pass 22 m above the ground. `ruwi-markings-crop` and `mabela-shadow-edge-crop` are
crops of the driver views at full size. The two slope places were chosen by measurement: of 193
mapped driveway mouths within 2.5 km of Ruwi, these stand on the steepest ground.

## What each frame costs to draw

Draw calls and triangles for the frame shown (desktop size 1280 × 720).

| View | Before | After |
| --- | --- | --- |
| Ruwi driver | 182 / 918,508 | 184 / 947,764 |
| Ruwi low | 311 / 1,246,572 | 313 / 1,273,756 |
| Mabela driver | 213 / 1,053,432 | 215 / 1,060,585 |
| Mabela low | 201 / 829,611 | 204 / 846,395 |
| Nizwa driver | 236 / 636,162 | 238 / 659,526 |
| Nizwa low | 250 / 668,108 | 252 / 691,232 |
| Salalah driver | 184 / 614,000 | 185 / 646,702 |
| Salalah low | 285 / 1,003,568 | 287 / 1,041,368 |
| Khuwair driver | 238 / 1,067,021 | 241 / 1,161,163 |
| Khuwair low | 239 / 1,219,625 | 242 / 1,295,033 |
| Rural driver | 203 / 556,664 | 207 / 560,372 |
| Rural low | 247 / 650,800 | 251 / 654,400 |
| Slope A driver | 275 / 1,120,378 | 276 / 1,151,288 |
| Slope B driver | 269 / 1,208,028 | 272 / 1,233,328 |

iPad sizes with touch settings (painted levels and trace 512 across, fittings to 220 m):

| View | Before | After |
| --- | --- | --- |
| Landscape 1180 × 820, Ruwi driver | 153 / 857,932 | 153 / 873,066 |
| Landscape 1180 × 820, Nizwa low | 194 / 539,084 | 196 / 559,916 |
| Portrait 820 × 1180, Ruwi driver | 114 / 758,466 | 116 / 783,162 |

Repainting the ground pictures (iPad settings, Ruwi): one repaint of the closest level was 30
draw calls and 546,495 triangles before. After, there are two close levels (96 m and 256 m)
and one repaint of either is 63 draw calls and 512,355 triangles. At most one level is
repainted in a frame, as before.

## Touch check (`touch-*.jpg`)

Run with synthetic touch events at 1180 × 820, then 820 × 1180:

- Menu > Car by tap starts the drive; the five pedals are on screen and overlap nothing (map,
  speed, menu) in either orientation.
- One finger held on Drive: 0 to 21 km/h. A second finger added on Steer left: both pedals
  held, heading turns 69°, 43 km/h. Lifting both releases both. Brake slows the car to 12 km/h.
- After a jump of 700 m the near-road lists are sorted again at the car (88 m away before, 9 m
  after) and the road is painted under it (`touch-after-jump.jpg`).
- Menu > Return to nearest road is shown and works. Search for "Shell Ruwi" finds
  "Shell · Hayy Matar Bait al Falaj" and offers "Drive here". Menu > Car again returns to
  flying: pedals hidden, stick back.
- No console errors and no failed requests in any run.

## Merge with newer `main`

After those pictures were made, `main` gained commit `0e3059d` (Mabelah showroom and forecourt
rebuilt, start on Muscat time, throttle kept in the guided tour). It was merged into the branch
with one conflict, in version numbers only. Checked on the merged code:

- `merge-check-showroom-*.jpg`: the rebuilt Bella Bathwares showroom in Mabellah (23.649679,
  58.0934382), current `main` on the left and the merged branch on the right. The showroom,
  its signs, parked cars and bay lines are the same; the roads round it gain the lines, kerbs
  and footway. Driver view 283 / 1,327,954 on `main`, 288 / 1,365,901 merged; low view
  239 / 1,165,248 and 245 / 1,214,436.
- Ruwi driver, Mabela driver and Mabela low were rendered again and match the pictures above
  apart from moving traffic (184 / 948,756, 218 / 1,069,343, 205 / 848,765).
- The touch check was run again with the same results and no errors.
- The production build (not deployed) completes with 16,492 files.

`main` no longer reads a time of day from the address, so the capture sets 14:00 itself.

One thing seen in both columns of `merge-check-showroom-driver.jpg` and not changed here: the
right-hand edge of the asphalt beside the showroom's parking is stepped. It is there on
`main` as well.

## What these pictures cannot show

- They were rendered in software (no graphics card), so they say nothing about frame rate.
  The counts above are the evidence for cost; an iPad itself has not been tried.
- Touch was synthetic, in a desktop browser engine, not Safari on an iPad.
- No reference photograph was open beside these: see `../../street-references.md` for what the
  street details rest on and what is assumed.
