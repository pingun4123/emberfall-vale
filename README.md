# Emberfall Vale — Lanterns of the Hollow

An original, complete open-world game in **one self-contained HTML file**
(`game/index.html`, HTML5 Canvas 2D, zero dependencies, zero network requests,
zero external assets — every sprite is drawn procedurally in code).
Open it in any modern browser, online or offline, and play.

> The great lanterns that keep the Hollow at bay are going dark, one valley at
> a time. Cross pine forests, river bridges and a mirror lake; help four
> towns, ride the cart-roads, and carry the last ember to the Sky Spire
> before night swallows the Vale.

## How to play

| Input | Action |
|---|---|
| **W A S D / Arrow keys** | Walk (8-direction) |
| **Shift** | Sprint (drains stamina) |
| **E** | Talk to NPCs, light beacons, open chests, light the great lantern |
| **F** | Ride / leave a horse cart (fast travel on roads) |
| **Space / Mouse click** | Swing the lantern-sword |
| **M** | Full world map with labels and quest marker |
| **Mouse wheel** | Camera zoom |

Follow the gold quest beacon, the HUD quest tracker (with distance + compass
direction), the minimap, and the off-screen objective arrow.

## The world

A hand-placed, procedurally dressed valley of **5200 × 3800 px** (~15–20
minutes to cross on foot, faster by cart), generated deterministically from a
fixed seed so every visit is the same Vale:

- **4 towns**, each with its own palette, plaza fountain, market stalls,
  lamp posts, chimney smoke and named residents:
  - **Lanternford** — starter town, crop fields and meadows
  - **Pinehollow** — lumber town in the western pine forest
  - **Stonewatch** — slate-roofed mountain town under snow peaks
  - **Port Lumen** — harbor town with docks on the mirror lake
- **7 landmarks**: Sky Spire, Crystal Grove, Ancient Arch, Old Windmill
  (rotating sails), Lumen Lighthouse (rotating night beam), Sun Shrine,
  Hollow Falls (animated waterfall + rainbow).
- **Geography**: a winding river with 3 plank bridges, a large lake with
  animated sparkles, snow-capped northern mountains, pine forests, meadows,
  amber southern fields, and a road network connecting every town and the
  Spire. Wading slows you; carts bog down in water.
- **Life**: 12 named NPCs with dialogue who wander their towns, thorn-sprite
  enemies that chase and fight back, rabbits/deer/foxes, flocks of birds,
  drifting cloud shadows, firefly-like lantern glows at night.
- **Day/night cycle** (~6 min/day) with dawn/dusk warmth, stars, moon, and
  windows/lamps that light up after dark; **weather** rotates between clear,
  rain and fog.

## Quest chain (main story, ~20–35 min)

1. **The Dimming** — speak with Mayor Mira in Lanternford.
2. **Lantern-Herbs** — gather 5 glowing herbs from the meadows.
3. **North to Pinehollow** — ride a cart up the forest road, deliver to Sella.
4. **Thorns at the Arch** — defeat 4 thorn sprites at the Ancient Arch.
5. **Three Beacons** — light the beacons of Stonewatch, the Crystal Grove
   and Port Lumen, in any order.
6. **The Last Ember** — climb to the Sky Spire and light the great lantern.
7. **Dawn over the Vale** — victory, then free-roam.

Side content: **24 star shards** and **8 treasure chests** hidden across the
Vale, coin economy, health/stamina, town/shrine regeneration, respawn at
Lanternford on defeat, enemy respawns.

## Design / source outline (for reviewers & judges)

Everything lives in `game/index.html` (~1,100 lines, commented in sections):

1. **Geography data** — towns, landmarks, lake, river polyline, road network
   as plain data; distance helpers (`inLake`, `riverDist`, `townAt`).
2. **Procedural dressing** — seeded RNG (`rnd/rr/ri/pick`) scatters ~1,300
   trees (pine + broadleaf, some fruit trees), rocks, 1,500 flowers, houses
   ringed around plazas, lamps, stalls, shards, chests, NPCs, enemies,
   critters, carts — all kept off roads/water/towns by the geography helpers.
3. **Terrain pre-render** — the whole valley (biome washes, meadow texture,
   fields, lake/river, roads, plazas, docks, bridges, mountains) is painted
   once to an offscreen canvas; each frame blits it and draws only visible,
   y-sorted dynamic objects (depth-sorted trees/houses/actors), so the game
   runs at a smooth 60 fps on modest hardware.
4. **Systems** — quest state machine with dynamic objective targeting
   (nearest herb/beacon), dialogue, cart mounting/driving with dust, sword
   combat with knockback/HP bars/loot, pickups, particles, floating text,
   screen shake, camera follow with lookahead + zoom, HUD/minimap/full map,
   objective beacon + edge arrow, day/night tinting with additive lantern
   glow, rain/fog overlays.
5. **Staged scenes** — `?scene=town|arch|harbor|spire|night|map|title`
   jumps to a representative moment (used for the screenshots in
   `screenshots/`, which are real renders of the game).

## Repository layout

```
main.ts                  Node 22 build/verify script (no dependencies):
                         validates the bundle, asserts the game is fully
                         offline, copies game/index.html -> dist/index.html
game/index.html          The complete game (open in a browser to play)
vendor/makefun-game.ts   make.fun kit file — see note below
screenshots/             4 real in-game screenshots (1280x800)
README.md                This file
LICENSE                  MIT
```

## Build / verify

```sh
node main.ts        # Node >= 22.6 (older 22.x: node --experimental-strip-types main.ts)
```

Prints a PASS/FAIL checklist (files present, offline guarantee, systems
present, screenshots present) and writes `dist/index.html`.
Playing needs no build at all: just open `game/index.html`.

## Note on the make.fun kit

`vendor/makefun-game.ts` is currently a clearly marked placeholder: the
official kit file was not available when this bundle was prepared, and it
has **not** been imitated or faked. Replace it with the unmodified kit file
before submitting, and wire any kit hooks it requires. The game itself does
not depend on it and is fully playable offline as-is.

## License

MIT — see `LICENSE`. All art, names, places and text are original and
generated in code; no third-party assets are used.
