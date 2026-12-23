# Tidewire — status

Branch `claude/ecstatic-curie-g9evdk`, everything inside `tidewire/`. Not merged, not deployed.
**Magnific rule (owner's instruction):** create nothing new on Magnific. Existing creations may be downloaded and used.

The realistic rebuild runs: `src/assets.js`, `src/world.js`, `src/game.js` are ported and `tidewire.bundle.js`
is built from them. `tests/play.cjs` passes 29/29 (desktop mission run plus two phone layouts).
See `README.md` for controls, layout, build, test and the Blender asset pipeline.

## Open work

- Performance has only been measured on software WebGL. A frame draws about 2.5 M triangles in ~280 calls
  (shadow pass included). Check a real phone; if slow, lower `PED_N`, the car LOD distance in `poseCar`
  and the building LOD distance in `placeBuilding` for the `low` tier.
- Car doors do not open; entry is a walk-up plus a climb-in clip through the closed model.
- The driver is only shown seated in the open-top car; closed cars hide her (the pose clips the roof).
- Skinning is automatic bone-heat weights; no fingers, face, cloth or hair.
- Pedestrians follow block perimeters; they do not cross roads or get knocked down.
- Mobile subtitles cover the upper part of the screen in portrait.
- Full-resolution Magnific downloads (~0.9 GB) are not in the repo; `assets/src` has decimated copies.
