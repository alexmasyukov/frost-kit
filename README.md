# Frost Kit

Low-poly frozen steampunk asset kit for Three.js: riveted iron, brass pipes, gears,
soot and icicles in a snowbound valley. 40 game-ready `.glb` models, a demo scene
built from them and an object map with every asset labelled.

![Kit close-up](docs/closeup.png)

## Run

```bash
npm install
npm run dev
```

- `index.html` — demo valley: town, steam main, rail spur, cave, forest, day/night;
  the **Карта объектов** button flies to a map of every asset.
- `viewer.html` — all models in a grid, day/night, vertex colours on/off.

## Assets

All models live in `public/models/`, source in `blender/frost_kit.blend`.

| Group | Models |
|---|---|
| Buildings | `boiler_house`, `workshop`, `storage_shed`, `drill_rig`, `watchtower`, `cabin_small`, `cabin_long`, `cabin_tall` |
| Steam & heat | `heat_pylon`, `pressure_tank`, `steam_main_straight_4m`, `steam_main_corner`, `steam_main_junction`, `street_lamp`, `brazier` |
| Transport | `steam_locomotive`, `ore_cart`, `rail_straight_4m`, `rail_curve_r10_22deg`, `rail_buffer_stop`, `steam_walker`, `airship_small` |
| Props | `barrel`, `crate_stack`, `signpost`, `coal_pile`, `snow_drift`, `ice_rocks` |
| Trees | `pine_tall`, `pine_medium`, `pine_small`, `pine_laden`, `pine_slim`, `dead_tree` |
| Terrain & forest | `terrain_valley`, `hill_snow`, `hill_cave`, `forest_patch_small`, `forest_patch_medium`, `forest_patch_large` |

### Conventions

- 1 unit = 1 metre, Y up (glTF).
- Pivot at the bottom centre. Modular pieces (`rail_*`, `steam_main_*`, `street_lamp`,
  `rail_buffer_stop`, `signpost`) pivot at the start of the segment so they chain end to end.
  Rail gauge is 1.2 m; eight `rail_curve_r10_22deg` make a 180° turn.
- One shared flat palette, no textures. Windows, furnaces and lamps are emissive —
  use bloom at night and add your own point lights.
- `COLOR_0` vertex colours carry grime at the base, soot near stack tops and per-face variation;
  `GLTFLoader` enables `vertexColors` automatically.
- `terrain_valley` is 140 × 140 m with a flat plateau (radius ≈ 34 m) for the town.
  `airship_small` is exported resting on the ground — lift it in your scene.
- Placing `hill_cave` on a slope lets the terrain poke into the tunnel; lower the terrain
  under the hill footprint (see `carveTunnel` in `index.html`) or put it on flat ground.
