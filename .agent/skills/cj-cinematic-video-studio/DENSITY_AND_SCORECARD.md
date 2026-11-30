# Visual Density Rules & 10/10 Quality Scorecard (Explained Simply + Exact Numbers)

Why do some animated videos look like a $50,000 Netflix documentary while others look like a cheap school slideshow? **Visual Density and Lighting Calibration.** This guide explains the exact rules in plain language AND gives the exact numbers checked by `tools/density_and_grade_check.py`.

---

## Part 1: The 7 Density Gates (G1 to G7) Explained Like a Game

Imagine cutting your video frame into a **6 x 10 chessboard (60 little squares)**. Our Python checker `tools/density_and_grade_check.py` measures these 7 simple scores:

| Gate | Kid-Friendly Explanation | Night / Dark Room Target | Day / Sunset / Lit Room Target | What Happens If You Fail |
| :--- | :--- | :--- | :--- | :--- |
| **G1 Edge Detail** | How many crisp drawn edges & architectural shapes fill the picture | `>= 14.1%` of pixels | `>= 14.0%` of pixels | Picture looks empty and bare like an unfinished coloring page |
| **G2 Visual Shapes** | How many separate colored pieces/details exist (planks, bricks, leaves, props) | `>= 780` regions | `>= 700` regions | Scene looks like 5 giant flat rectangles pasted together |
| **G3 Empty Squares** | On the 6x10 chessboard, how many squares are totally blank nothingness? | `<= 18.8%` empty | `<= 14.6%` empty | Corners feel dead and boring; add shelves, posters, plants, or light pools |
| **G4 Color Richness** | How vibrant the lit colors are (Chroma C* p90) | `26 to 62` | `25 to 72` | Too low = dull grey mud; too high = ugly eye-burning neon plastic |
| **G5 3 Depth Zones** | Do the Bottom (near), Middle (hero), and Top (far) thirds ALL have real detail? | `3 of 3` thirds | `3 of 3` thirds | Frame feels flat like a paper wall instead of a deep 3D room |
| **G6 Real Textures** | Do wood, dirt, rock, and plaster show painted grain WITHOUT ugly TV static noise? | Clean painted variation | Clean painted variation | Walls look like smooth plastic toys OR noisy fuzzy static |
| **G7 Far Air Haze** | Are dark objects far away slightly lighter/mistier than dark objects up close? | `>= +6%` lift | `>= +12%` lift | Far mountains look glued onto the hero's nose instead of miles away |

---

## Part 2: The "Rule of Three" Prop Dressing Secret (Cluster-of-3)

- **WRONG (Robot Grid):** Putting 5 crates in a perfectly straight line 2 meters apart. Nature and real humans NEVER arrange messy rooms in math grids!
- **RIGHT (Cluster of 3):** Always group props in cozy little triangles of **1 BIG + 1 MEDIUM + 1 SMALL**:
  - *Mine Cavern:* Big stenciled `CANDLES` wooden crate + medium blue tin coffee kettle + tiny salt & pepper shakers.
  - *Street Corner:* Big weathered house porch + medium fire hydrant + small crumpled trash bag & weed tuft.
  - *Convenience Store:* Big wood-paneled counter + medium glowing lottery scanner + small stack of scratch-off tickets.
- **Story Signatures:** Every single location MUST include:
  - **3 Era Clues** that prove the exact year and place (e.g., `1992` wall calendar, `SURE THING MINE EST. 1899` sign, `GROVE4L` license plate, `BIJOU` theater marquee).
  - **2 Living Micro-Motions** moving gently in the background during every shot (floating dust motes, flickering lantern/candle, swaying palm leaves, rising smoke, blinking neon sign, rain streaks, passing distant car).

---

## Part 3: The 5 Locked Lighting Moods (Never Guess Colors!)

| Mood Name | Overall Brightness (Y') | Shadow Color Rule | Inner Rim-Sheen Hex | Signature Lighting Cue |
| :--- | :--- | :--- | :--- | :--- |
| **1. Crisp Daylight** | `0.50 – 0.62` | Cool slate-blue `#2B3447` (**NEVER pure black crush!** `p5 >= 0.18`) | `#FFF8E6` (warm white) | Bright sun, crisp floor shadow, pale hazy horizon, 3-tone cumulus clouds |
| **2. Golden Sunset** | `0.44 – 0.57` | **COOL VIOLET `#32203E` (`b* < 0`) — NEVER MUDDY BROWN!** | `#FFF3CC` -> `#FFD27A` | Low glowing sun near horizon `#FFD08A`, long dramatic shadows, intense rim glow |
| **3. Neon / Moody Night** | `0.16 – 0.24` | Deep blue-indigo `#0B1124` (`b* < -18`) | `#D6EEFF` (ice-cyan) or dual neon | Strong light-pool vignette (`0.30–0.64`), diagonal moon/lamp shafts, glowing neon blooms |
| **4. Warm Interior Lamp** | `0.34 – 0.48` | Warm charcoal-umber `#1B1512` | `#FFE6A8` (cream-gold) | Overhead green/amber lamp cone illuminating table & characters; dark cozy corners |
| **5. Vintage Sepia Flashback** | `0.38 – 0.52` | Deep warm umber `#261D14` | `#FFF2D4` (parchment cream) | Bright backlit multi-pane windows casting diagonal beams across sepia room |

---

## Part 4: The 8-Category Studio Scorecard (Pass = Every Score >= 8.5 / 10)

Before exporting any episode, grade it honestly across these 8 categories:

1. **CJ Character Fidelity (`/10`):** Authentic CJ adult or flashback proportions, 3-tier ink line hierarchy, clear eyebrow acting, ZERO stick-figure or white-circle drift.
2. **Luminous Rim-Sheen & Glow (`/10`):** Crisp clipped inner specular rim matching `keyLightSide`, directional gradients, feathered volumetric beams, clean blooms without grey mud.
3. **World Density & Textures (`/10`):** Passes G1–G7, all 4 depth planes populated, real painted textures (`assets/textures/`), organic Cluster-of-3 props, 2+ background micro-motions.
4. **Lighting & Mood Progression (`/10`):** Visible mood changes across the story clock, cool violet golden shadows, glowing practical lamps, unified color grade.
5. **Grounding & Locomotion (`/10`):** Dual-layer contact shadows under every boot/prop, foot-locked 2-joint stride with hip bobbing, zero ice-skating, zero torso clipping into counters.
6. **Camera & Rhythm (`/10`):** Alive in >= 70% of frames, zero dead frozen holds >= 12 frames, smooth symmetric glides, word-synced arrivals (`T(word) - 2f`), strong wide-to-close scale contrast.
7. **CJ Documentary Motion Graphics (`/10`):** Tactile vintage maps, pinned Polaroids, live `strokeDashoffset` arrows/yarn, slammed stamps with 3–5f shake, crisp chapter cards & speech bubbles.
8. **Sound & Muted Visual Clarity (`/10`):** Story makes 100% sense muted; with sound on, SFX peaks land on exact impact frames, narration is crystal clear, master hits `-14 / -16 LUFS`.

### Instant-Fail Red Flags (Stop & Fix Immediately!)
- Any stick-figure noodle limb or blank white oval head on a character.
- Character inner rim-sheen placed on the WRONG side opposite the room's light source.
- Double black outline drawn by a 3D world ink pass around a 2D CJ character card.
- Pure-black crushed shadows (`p5 < 0.15`) in bright daylight exteriors.
- Muddy brown shadows during golden sunset instead of cool violet/purple shadows.
- Linear sliding walk where feet glide over the ground.
- Unblurred fast camera whip (`> 45 px/frame`) strobing harshly at 30fps.
- Dead frozen static frame lasting 12+ frames with zero camera creep, breathing, or dust motion.
