# Lantern Quarter

A third-person courier errand through a lamplit market at dusk. Static files only: no build step, and nothing is fetched from outside this folder.

## Preview

ES modules need a web server. From the repository root:

```bash
python3 -m http.server 8917
```

Then open http://localhost:8917/lantern-quarter/. To try it on a phone on the same Wi-Fi, use the computer's address in place of `localhost`.

## Controls

| | Keyboard and mouse | Touch |
|---|---|---|
| Walk | W A S D or arrows | Left thumb |
| Run | Hold Shift | Run button |
| Look | Mouse (wheel for distance) | Right thumb |
| Speak, use or open a door | E, Space, or click through | The button that appears, then tap |
| Map, keepsakes, quality, sound | Esc or P | Pause button |

`?q=low|medium|high` forces a picture quality. Automatic lowers resolution first, then quality, if frames run slow.

## The errand

Marrow (Tallow Row), Warden Quill (Slackwater Quay), Ilya Venn (Needle Lane), Oona (top of the Bellstair). The clock stops during conversation; best time is kept in the browser. Afterwards, run it again or stay and wander.

## Beyond the errand

![Map of the quarter with the two tested loops](docs/map-routes.png)

Two loops leave Tallow Row and return to it. Each takes about half a minute at a run.

- **West:** Dyer's Arch, Halfmoon Garden, Heron Bridge, Slackwater towpath, then the quay and Lamp Court.
- **East:** Cooper's Cut, Weighhouse Market, the Ropewalk, then Needle Lane.

Each place has something to do, and a keepsake that appears on the pause map:

| Place | Do | Keepsake |
|---|---|---|
| Heron Bridge landing | Float a wish lantern so that it passes under the arch | Paper wish |
| Halfmoon Garden | Light the six garden lamps; the fireflies and barrel organ follow | Garden flame |
| Weighhouse Market | Steady the Great Balance while it is level, three times running | True weight |

## Shops you can walk into

Forty-one shops are open, in every street of the quarter; each has a yellow doorway on the pause map. At the door, press E or Space, or tap the button; the door swings shut behind you, and waits for anyone in the way.

## How it is made

The city, its shops and goods, textures and lettering are generated at load. The sounds are recordings, except the chapel bell and the small night sounds (bats, wind, claws, owl, crickets, frogs), which are worked out in `src/eerie.js`; the people are skinned models, credited below.

| File | Does |
|---|---|
| `src/layout.js` | District plan, collision, camera ray, building frontages. Change the plan here |
| `src/city.js`, `src/places.js`, `src/geo.js` | The first district; the canal, garden and market; the geometry kit they share |
| `src/shops.js`, `src/stock.js`, `src/produce.js`, `src/windows.js` | Furnished shop rooms and their goods, stall produce, rooms behind upper windows |
| `src/lanerooms.js`, `src/lanefolk.js`, `src/marionette.js` | The two rooms one can climb to on Needle Lane: the puppet-maker’s over Oil & Wicks, with a jointed figure that really hangs on its threads, and the lodgers’ over Rooms by the Week, with a concertina and a game of patience |
| `src/upstairs.js`, `src/upfolk.js`, `src/lofts.js` | The stairs and rooms over five Tallow Row shops, the people at home there, and what they are at: painting, draughts, ironing |
| `src/tenement.js`, `src/housefolk.js` | Number nine, Lamp Court: the passage, the shared stairs and landings, three homes with doors that open, and the people who live in them |
| `src/lanternhouse.js`, `src/lanternfolk.js` | The lantern-maker's house, Lamp Court: kitchen, lantern room, bedroom, the door out on to the roof, and the family |
| `src/gfx.js`, `src/fx.js`, `src/textures.js` | Baked light, wet paving, sky, bloom and grade; steam and particles; surfaces and signs |
| `src/doors.js` | Shop doors: the courier's reach and grip, the latch, the swing on its hinge, closing |
| `src/boats.js`, `src/gear.js` | Planked boats, their motion on the swell and their mooring lines; the courier's lantern, case and straps |
| `src/person.js`, `src/motion.js`, `src/cloth.js`, `src/crowd.js` | Skinned people; gait, foot planting and idles; coat simulation; routes and routines |
| `src/looks.js`, `src/wardrobe.js`, `src/loft.js` | His outfits and hats; how he changes, by the pegs in his room; the room itself |
| `src/pastimes.js`, `src/map.js` | The three pastimes; the pause map |
| `src/rig.js`, `src/basket.js` | Overhead lines made fast to real walls; woven baskets with their goods |
| `src/lining.js`, `src/fit.js` | Shirt collar inside a coat, layers kept in order at the neck, sleeve seams, hat crown |
| `src/audio.js`, `src/samples.js` | Where and when each sound plays; the recordings themselves, kept in the page |
| `src/main.js`, `src/input.js` | Player, camera, errand, quality and loop; controls |

More than 450 lamps light the quarter at a fixed cost: their light and direction are baked into small 3D textures that every surface, person and wisp of steam samples.

## Credits

- **People and body motion:** adapted from the [Microsoft Rocketbox avatar library](https://github.com/microsoft/Microsoft-Rocketbox), copyright 2020 Microsoft, MIT licence (`assets/LICENSE-rocketbox.txt`). Changes: reduced meshes and textures, trimmed skeletons, new coats, hats, aprons and scarves, retimed clips.
- **Sounds**, all CC0 1.0, shortened and levelled. From Freesound: floorboard steps (conleec, 148466), paving steps (cris, 167685), door (amholma, 344360), hinge (JarredGibb, 219499), clock (olver, 130388), fire (ahriik, 508110), stream (Nox_Sound, 548373), wind (keweldog, 181801), crickets (sengjinn, 175020), drip (beskhu, 273870), bowl used for the bells and barrel organ (dersinnsspace, 421829). From [SFX Kit by Wyzowl](https://github.com/wyzowl/sfx-kit): shop bell, coins, wood, paper, glass and splash.
- **three.js 0.188:** MIT licence, in `vendor/`.

The models were prepared in Blender 5.3 through its Python module. To rebuild them, clone Rocketbox, copy `tools/` into an empty working folder's subfolder, set `ROCKETBOX` to the clone, and run from that subfolder:

```bash
mkdir -p ../out
python3 coat.py Male_Adult_07 ../coat 44 body && python3 coat.py Male_Adult_07 ../coat 36 sl
python3 coat.py Female_Adult_09 ../coatf 40 body && python3 coat.py Female_Adult_09 ../coatf 32 sl
python3 tailor.py Male_Adult_07 ../coat ../out/courier
python3 wardrobe.py Male_Adult_03 ../coat ../out m && python3 wardrobe.py Female_Adult_09 ../coatf ../out f
python3 clips.py ../out && python3 cast.py ../out
python3 outfits.py ../out /path/to/lantern-quarter/assets   # the other clothes on his pegs
```

It needs `bpy`, `numpy`, `scipy` and `pillow`. The finished `.glb` files are already in `assets/`, so this is only for changing them.

## Tests

With the server above running and Playwright available, from the repository root:

```bash
node lantern-quarter/tests/playtest.cjs
```

Add one or more names to run part of it: `errand`, `fuzz`, `fuzz2`, `west`, `east`, `pastimes`, `crowd`, `touch`, `doors`, `blocked`, `boats`. Together they play the errand twice with real key presses, walk both loops, earn all three keepsakes, random-walk every area checking that neither player nor camera enters a wall, watch the crowd for a minute, exercise touch, go in and out of nine shops (`LQ_SHOPS=books,kettle` picks others), stand in doorways, and check that every boat moves without straining her moorings.
