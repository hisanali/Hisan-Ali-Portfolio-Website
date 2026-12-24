# Penalty — credits

- **Players** (`players.bin`, `skin.webp`, `cloth.webp`, `hair.webp`): reduced from this site's own Football squad files, which are built on MakeHuman's CC0 base mesh and assets. Packed by `scripts/penalty/pack.mjs` and `scripts/penalty/textures.py`. The boots are re-weighted here.
- **Run-up and kick motion**: Carnegie Mellon University Graphics Lab motion capture database (mocap.cs.cmu.edu), created with funding from NSF EIA-0196217; BVH conversion by Bruce Hahne. Free to use. Dives, planting and hand reach are computed in the game.
- **Lettering** (`terrace.woff2`): Sofia Sans Extra Condensed, SIL Open Font License 1.1, see `terrace-OFL.txt`.
- **Three.js** r180: MIT, bundled in `penalty.bundle.js`.
- The stadium, turf, net, ball and crowd are drawn by the game's own code. Sound is synthesised in the browser. Clubs, players and boards are fictional.
