# Pillar 03: High-Density 3D/2.5D Atmospheric World-Building System

> **Visual Reference:** Open `references/visual_boards/board_04_world_density_3d_25d_sets.png` and Panel 2 of `board_05_eli5_studio_diagrams.png`.
> **Textures Ready to Use:** All 10 seamless `1024x1024` painted textures live in `assets/textures/`.

Think of every location in your film as a **real movie miniature set built on a 4-layer theater stage**. Flat solid-color rooms kill viewer retention; rich, textured, sunlit/lantern-lit worlds make viewers want to pause and stare!

---

## 1. The Mandatory 4-Layer Theater Stage (Every Single World Shot!)

| Layer | Parallax Speed | Optical Focus | What Lives Here | Why It Works |
| :--- | :--- | :--- | :--- | :--- |
| **Plane 1: Foreground Lens Frame** | `1.15x – 1.35x` | Gently blurred (`2.5 – 6 px`) | Dark tall grass blades, tree trunks, palm fronds, doorway jamb, store counter lip, car hood, steel truss | Passes IN FRONT of CJ's legs/edges — tricks the brain into instant 3D depth! |
| **Plane 2: Hero Action Stage** | `1.0x` | Razor sharp | Textured dirt road with wheel ruts, wood floorboards, cracked asphalt, pebbles, puddles + CJ character + Dual Contact Shadows | Grounds characters physically so they never look like floating stickers. |
| **Plane 3: Midground Sets & Clutter** | `0.55x – 0.85x` | Sharp (wide) / Soft blur (CU) | Real recessed doors/windows, striped awnings, wood wainscoting, hanging ceiling lamps, authentic period signage, **Cluster-of-3** props | Makes every street, mine, or store feel genuinely lived-in and authentic. |
| **Plane 4: Distant Vista & Sky** | `0.05x – 0.35x` | Soft atmospheric haze | **100% LINELESS (`0 px` outline)** rolling hills, far tree canopies, distant city skyline, multi-stop sky gradient, 3-tone painted cumulus clouds | Keeps distant backgrounds calm so foreground CJ outlines read in 0.1 seconds. |

---

## 2. How To Texture Every Surface (Zero Flat Plastic Walls!)

Use the 10 seamless textures in `assets/textures/` (or replicate them procedurally in SVG/Three.js/Blender):

- **Wood Planks & Wainscoting (`tex_wood_planks_warm.png`):** Visible horizontal plank seams, alternating plank brightness (`+/- 6%`), staggered vertical butt joints, subtle edge wear near floor baseboards.
- **Dirt Roads & Trails (`tex_dirt_road_tracks.png`):** Parallel darker wagon/tire wheel ruts, lighter sunlit center path, scattered pebbles with tiny ground contact shadows, upper/lower grass verges.
- **Mine Caverns & Cliffs (`tex_cavern_rock_ochre.png`):** Sculpted directional rock facets catching warm amber lantern light, timber support beams, steel rails with wooden ties, occasional tiny gold/ore specular glints.
- **Urban Brick & Alleyways (`tex_brick_wall_urban.png`):** Staggered warm brick rows with light mortar joints, slight tonal variation per brick, posters, graffiti, dumpsters, power lines.
- **Interior Rooms & Stores (`tex_plaster_interior_wall.png`):** Acoustic ceiling tile grids, hanging green/amber metal shade lamps, lower wood wainscoting, stocked wall racks/ticket boards, calendars, baseboards hiding wall-floor seams.
- **Meadows & Exteriors (`tex_grass_meadow_painted.png`):** Soft painted turf patches, clustered grass tufts along path edges, tiny wildflowers, dappled tree shadows.
- **City Streets (`tex_asphalt_street_worn.png`):** Textured grey-slate asphalt, concrete curbs, storm drains, subtle painted lane stripes, puddles reflecting streetlamp color.

---

## 3. Era Signage & Cluster-of-3 Dressing Checklist

Every location feels 10x more real when dressed with:
1. **Period-Specific Hand-Painted Signage:** `SURE THING MINE EST. 1899`, `BIJOU`, `MILK RUN DAIRY`, `LOTTERY`, `LIVE BAIT`, `GROVE ST`, `DOHERTY GARAGE`, `CANDLES - 40 LBS` stenciled on crates.
2. **Cluster-of-3 Organic Grouping:** Group props in asymmetrical triangles (**1 Big + 1 Medium + 1 Small**). Never line props up like marching soldiers!
3. **2+ Continuous Background Micro-Motions:** Gently animate swaying leaves/grass, drifting dust/embers, flickering lanterns/neon, chimney smoke, rain streaks, or distant passing headlights on every shot.

---

## 4. Gluing 2D CJ Characters Into 3D/2.5D Sets (Zero "Pasted Sticker" Look!)

Follow these 5 integration rules whether rendering in Remotion, Three.js, or Blender:

1. **Dual-Layer Contact Shadow Under Boots:**
   - Tight dark core ellipse right under the shoe soles (`#100C0A`, opacity `0.64`, blur `1.8 px`).
   - Wider soft ambient ellipse (`#181310`, opacity `0.32`, blur `6 px`).
   - Plus a directional floor cast shadow stretching away from `keyLightSide`.
2. **Shared Light & Air Tint:** Match character rim-sheen and directional shadow wash to the exact room/sky light; add `5%–10%` horizon haze tint if the character stands further back in the midground.
3. **Zero Double Outlines (Blender/Three.js):** Exclude 2D CJ character cards completely from any 3D world edge-ink pass. Characters already carry their own crisp CJ vector ink!
4. **Foreground Occlusion:** Let a blurred grass tuft, counter edge, railing post, or car door cross in front of the character's lower legs or waist.
5. **Shallow DOF On Close-Ups (`25%–40%` of Runtime):** Softly blur midground/background sets (`6–14 px` at 1080p) during tight emotional close-ups and macro prop inserts while keeping CJ razor sharp.
