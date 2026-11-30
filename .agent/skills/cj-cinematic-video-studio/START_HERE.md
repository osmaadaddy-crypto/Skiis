# Start Here: The Complete Plain-English Studio Guide

Welcome to **CJ Cinematic Video Studio**!
This entire skill is written using a special two-speed style:
1. **Kid-Simple Clarity:** Every single rule is explained with simple everyday pictures (a 4-layer cake, a flashlight sandwich, a 4-layer theater stage, 3 pen sizes, puppet strings) so nobody ever gets confused.
2. **Senior Engineer Precision:** Right underneath every simple explanation, you get exact hex colors, pixel line widths, math formulas, JSON schemas, runnable code, and Python QA scripts.

---

## The 4-Layer Cake Analogy (Remember This Forever!)

Every video you make combines **4 exact layers**:

1. **Layer 1 — The Actors (CJ `@borninlore` Style):**
   - Clean 2D comic-book humans with bold dark outlines (`#14100E`), real jawlines, ears, necks, layered outfits, expressive eyebrows, and 5-finger hands.
   - Two age modes: **Adult Mode** (6.2 heads tall) and **Childhood Flashback Chibi Mode** (3 heads tall).
   - **NEVER copy stick figures or white-circle heads** from 3D reference clips!

2. **Layer 2 — The Magic Glow (The "Rim-Sheen Sandwich"):**
   - Stack 4 layers inside every character shape from bottom to top:
     1. *Bottom:* Soft gradient fill (lit side brighter, shadow side darker — never dead flat).
     2. *Middle:* Crisp cel-shadow shapes (under chin, far cheek, eye sockets).
     3. *Magic Layer:* Bright specular rim stroke (`#DCF3FF` cool night or `#FFF3CC` warm/sunset) **clipped strictly INSIDE** the shape with a tiny soft blur (`2 px`).
     4. *Top:* The crisp black `#14100E` outline drawn **LAST** so the glow stays locked neatly inside!
   - Add diagonal feathered window/lamp light beams and soft backlight halos.

3. **Layer 3 — The Stage (The "4-Layer Theater World"):**
   - Build every location across 4 parallax layers:
     - **Plane 1 (Closest, `1.25x`):** Dark blurred foreground leaves, grass, counter edges, or doorframes IN FRONT of the character.
     - **Plane 2 (Stage Floor, `1.0x`):** Textured ground (dirt wheel ruts, wood planks, asphalt, pebbles) + **Dual Contact Shadows** gluing boots firmly to the floor.
     - **Plane 3 (Midground Sets, `0.65x`):** Buildings with real recessed doors/windows, era signage, and **Cluster-of-3** props (1 big + 1 medium + 1 small, never grid rows!).
     - **Plane 4 (Far Sky & Hills, `0.15x`):** **100% lineless (`0 px` outline)** sky gradient, 3-tone clouds, and hazy distant hills.

4. **Layer 4 — The Detective Graphics (16 CJ Documentary Inserts):**
   - Vintage leather open book with flickering candle & 3D page flip, parchment maps with live red marker routes (`strokeDashoffset`), pinned Polaroid boards with red yarn & slammed distressed red stamps (with 4-frame camera shake), pitch-black `CHAPTER I` title cards, crisp white speech bubbles, flipping calendars, drive-thru receipt gags, viewfinder HUDs, and luminous glassmorphic audio/sonar panels.

---

## The 3 Pen Sizes Rule (Why Pro Drawings Look Crisp)

- **Pen 1 — Fat Marker (`3.0 px`, `#14100E`):** Outer body silhouette ONLY (head, jaw, neck, shoulders, clothes outer edge).
- **Pen 2 — Medium Pen (`1.6 px`, `#1A1412`):** Eyes, nostrils, mouth, collar edges, pockets, jacket lapels.
- **Pen 3 — Tiny Pencil (`0.9 px`, `#5A3724`):** Forehead lines, under-eye creases, jaw stubble, delicate cloth folds.
- **No Pen (`0 px`, Lineless):** Far mountains, distant tree canopies, and clouds — let air haze soften them!

---

## Step-by-Step Quickstart

1. **Open the 5 Visual Boards first** (`references/visual_boards/board_01` through `board_05`) so your eyes lock onto the exact style.
2. **Study the Worked Example** in `examples/grove_street_pilot/` to see every completed planning file (`FACTS`, `SCRIPT`, `LOOK_BIBLE`, `CAST_SHEET`, `PICTURE_PLAN`, `EDIT_LIST.json`, `CUE_SHEET`).
3. **Run the Remotion Starter Project:**
   ```bash
   cd templates/remotion_studio
   npm install
   npm run dev
   ```
4. **Verify Quality Before Final Render:**
   ```bash
   python tools/timeline_validator.py examples/grove_street_pilot/EDIT_LIST.json
   python tools/density_and_grade_check.py path/to/your_render.png --mood golden
   ```
