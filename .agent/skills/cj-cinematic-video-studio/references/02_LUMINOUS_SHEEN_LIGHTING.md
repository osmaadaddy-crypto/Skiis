# Pillar 02: Luminous Rim-Sheen & Volumetric Glow Lighting System

> **Visual Reference:** Open `references/visual_boards/board_03_luminous_rim_sheen_specimens.png` and Panel 1 of `board_05_eli5_studio_diagrams.png`.

This lighting layer is what transforms great 2D CJ vector art into sleek, glossy, modern cinema that gleams off the screen.

---

## 1. The "Rim-Sheen Sandwich" (Explained Like Making a Sandwich!)

To get that silky inner glow WITHOUT making CJ's crisp black ink outlines look muddy or blurry, stack **4 exact layers from bottom to top** inside every character shape (head, neck, hair, jacket, sleeves):

1. **Bottom Slice — Directional Base Gradient:** Never paint skin or clothes with one dead flat color! Use a `<linearGradient>` aligned with `keyLightSide`:
   - *Lit side:* Local base color `+10%` brighter, lightly tinted toward the scene's light color.
   - *Middle:* True local color.
   - *Shadow side:* Local base color `-22%` darker, shifted toward the scene's shadow hue (indigo at night, violet at sunset, warm umber indoors).
2. **Cheese Layer — Crisp Cel Shadow Planes:** Paint soft polygonal shadow planes on the away-from-light cheek, temple, eye sockets, under the nose tip, under the lower lip, and the crisp horizontal chin-shadow across the neck.
3. **Magic Sauce — Clipped Inner Specular Rim-Sheen:**
   - Duplicate the shape's silhouette path and put it INSIDE `<g clipPath="url(#shapeClip)">`.
   - Stroke that duplicate path with a bright directional rim gradient (`opacity: 0.75 -> 0.92` on the lit side, fading to `0%` across the center) using `strokeWidth={7}` (clipping slices off the outside half, leaving a razor-clean `3.5 px` luminous ribbon **strictly inside** the body!).
   - Add a tiny silky bloom (`feGaussianBlur stdDeviation="1.6 to 2.2"` merged with `SourceGraphic`) so the sheen feels liquid and glossy.
4. **Top Slice — Crisp Black CJ Ink Outline LAST:** Draw the `#14100E` Tier 1 outline on the very TOP. It traps the luminous sheen cleanly inside the character silhouette so it never spills messily into the background!

---

## 2. Exact Rim-Sheen Presets for All 5 Studio Moods

| Mood | Lit Side Rim Hex | Rim Opacity | Shadow Side Wash | Where To Use |
| :--- | :--- | :--- | :--- | :--- |
| **1. Night / Moonlight** | `#DCF3FF` -> `#7AC5FF` | `85%` | Deep Indigo `#131C36` | Night streets, dark bedrooms, rainy alleys, stealth ops |
| **2. Golden Sunset** | `#FFF5D6` -> `#FFBA52` | `90%` | **Cool Violet `#32203E`** | Sunsets, Western plains, dramatic silhouettes, drive-by beats |
| **3. Warm Interior Lamp** | `#FFECC2` -> `#E8A854` | `78%` | Charcoal Umber `#261A14` | Diners, convenience stores, motel rooms, mine lanterns |
| **4. 1944 Vintage Sepia** | `#FFF6DC` -> `#D8BA82` | `82%` | Warm Umber `#2C2318` | Historical flashbacks, old archive memories |
| **5. Dual Police / Neon** | Left `#FF5C77` + Right `#5CB8FF` | `88%` | Dark Slate `#12121E` | Police cruiser confrontations, casinos, crime reveals |

---

## 3. Volumetric Light Shafts (God Rays & Window Slats)

- **Simple Idea:** Sunlight pouring through a dusty window or hanging lamp makes glowing diagonal curtains of light in the air.
- **How To Build Them:**
  - Draw a tapered polygon widening from the light source (window, lamp shade, open door, searchlight) down toward the floor.
  - Fill with a `<linearGradient>` fading from `28%–40%` opacity at the source down to `0%` near the bottom.
  - Apply `feGaussianBlur stdDeviation="12 to 18"` and `mix-blend-mode: screen`.
  - **Pro Secret (Venetian Blind / Mullion Slats):** Split a window beam into **3 parallel diagonal stripes** falling across walls, corkboards, and characters (see Board 04 Ref 4 & Board 03 Panel 04).
  - Spawn slow-drifting tiny dust motes (`<AtmosphericParticles type="dust" />`) that sparkle brightly inside the shaft.

---

## 4. Radial Backlight Halos & Luminous Explainer HUDs

- **Backlight Separation Disc:** Place a soft radial glow (`opacity 35%–60%`) directly behind a hero character in dark rooms so their dark CJ outline and crisp rim-sheen pop cleanly off the wall.
- **2-Stage Practical Light Blooms:** Every visible lamp, candle, headlight, or glowing wall gets (1) a tight hot core + (2) a wide soft colored halo (`screen` blend) tinting nearby wood and walls — never clip colored neon lamps purely to blown-out white!
- **Luminous Explainer Overlays (For Clues, Sound & Mechanisms):**
  - *Sonar / Wireframe Scan:* Deep navy `#070B14` backdrop + glowing cyan `#8CF0FF` wireframe outlines and concentric expanding sound rings (`CLICK`).
  - *Glassmorphic Audio Spectrum (`HISS`):* Translucent dark rounded card (`rgba(20,24,34,0.88)`) with glowing gold/cyan border and live animated equalizer bars.
  - *Glowing Callout Pills & Caliper Brackets:* Sleek dark badges (`STEP`, `ECHO`, `5 CM`) with soft outer glow.

---

## 5. Lighting Continuity Rules (Never Break These!)

1. **One `keyLightSide` Per Shot:** If the window is on the LEFT, the volumetric shaft comes from the LEFT, the character's inner rim-sheen sits on the LEFT, and the floor cast shadow stretches to the RIGHT. Never contradict yourself!
2. **Smooth Ramps Only:** Ease practical light switches (headlights, lamp flickers, neon pulses) smoothly over **8 to 15 frames**. Never pop a light ON/OFF in 1 single frame unless animating a lightning bolt or muzzle flash.
