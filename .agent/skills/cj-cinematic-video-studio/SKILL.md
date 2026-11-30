---
name: cj-cinematic-video-studio
description: Complete studio-grade 2D/2.5D/3D video production skill combining CJ (@borninlore) vector character illustration and documentary motion graphics, Yasseruto-style luminous inner rim-sheen and volumetric glow lighting, and RicksClips-level high-density 3D/2.5D spatial world-building, cinematography, sound design, visual reference boards, seamless painted textures, runnable Remotion/Three.js/Blender starter kits, and automated Python QA scripts. Every rule is explained with crystal-clear simplicity and exact engineering specs. Use when planning, scripting, art-directing, coding, or auditing storytelling videos in 16:9 long-form or 9:16 vertical shorts.
---

# CJ Cinematic Video Studio (Pro Edition)

Think of making an animated movie like building a giant LEGO theater stage. This skill gives you **every single instruction, picture board, seamless painted texture, runnable code block, and automated checking tool** to build studio-quality narrative, biography, and lore videos that combine FOUR exact ingredients into one unmistakable look.

## The Four Secret Ingredients (Never Mix Them Up!)

Imagine baking a 4-layer cake. Every layer has ONE strict job, and no layer is allowed to ruin another:

1. **The People = CJ (@borninlore) 2D Vector Drawing Style (STRICT LOCK):**
   - Draw characters like clean graphic-novel heroes: crisp black outer outlines (`#14100E`), real angular jawlines, natural ears, sturdy necks, layered outfits, expressive eyebrows, and articulated hands (`Adult Mode` = 6.0 to 6.5 heads tall; optional `Childhood Flashback Chibi Mode` = 2.5 to 3.5 heads tall).
   - **GOLDEN FORBIDDEN RULE:** Even though we study 3D worlds from other channels to upgrade our environments, **NEVER** copy stick-figure noodle legs or blank white circle heads. Borrow world depth, textures, props, and lighting ONLY — keep 100% CJ characters at all times.
   - Always inspect `references/visual_boards/board_01_cj_adult_and_chibi_characters.png` before drawing a single face.

2. **The Magic Shine = Luminous Inner Rim-Sheen & Volumetric Glow:**
   - Imagine holding a flashlight behind a toy in a dark room: a bright glowing ribbon hugs the edge facing the light.
   - Paint that silky luminous ribbon **INSIDE** the character's black outline using the 4-Layer Rim-Sheen Sandwich (cool ice-cyan `#DCF3FF` at night, warm cream-gold `#FFF3CC` at sunset or warm interiors), add diagonal feathered volumetric light shafts from windows/lamps, soft radial backlight halos, and sleek glassmorphic glowing HUD accents.
   - Inspect `references/visual_boards/board_03_luminous_rim_sheen_specimens.png` and `references/visual_boards/board_05_eli5_studio_diagrams.png`.

3. **The World = High-Density 3D/2.5D Lived-In Movie Sets:**
   - Never draw boring flat single-color rooms or empty streets. Build every location like a **4-Layer Theater Stage**:
     - **Plane 1 (Near Lens, `1.25x` parallax):** Dark blurred foreground grass blades, tree trunks, doorway edges, or store counter lips IN FRONT of the character (instant 3D depth).
     - **Plane 2 (Hero Floor, `1.0x` parallax):** Textured dirt road with parallel wheel ruts, wood floorboards, pebbles, and dual-layer contact shadows glued firmly under the character's shoes.
     - **Plane 3 (Midground Architecture, `0.65x` parallax):** Recessed doors/windows, era-accurate painted signage, and organic **Clusters of 3** props (1 big + 1 medium + 1 small, never boring straight grid rows).
     - **Plane 4 (Far Vista & Sky, `0.15x` parallax):** **100% lineless (0px outline)** painted sky gradient, 3-tone cumulus clouds, and misty hills lifted by aerial haze.
   - Use the 10 seamless `1024x1024` painted textures in `assets/textures/` and inspect `references/visual_boards/board_04_world_density_3d_25d_sets.png`.

4. **The Storytelling Magic = CJ Documentary Motion Graphics (All 16 Templates):**
   - Between live world scenes, cut smoothly into tactile, addictive graphic inserts: open leather archive book with flickering candle and 3D `rotateY` page flip, vintage road maps with live red marker arrows (`strokeDashoffset`) and 3D poker chips, pinned Polaroid evidence boards with red yarn and slammed distressed red stamps (`ROBBED`, `SOLD OUT`) paired with 4-frame damped camera shake, pitch-black chapter title cards (`CHAPTER I`), crisp white speech bubbles, flipping year calendars, drive-thru receipt gags, viewfinder HUDs, live TV news frames, and glowing audio/sonar panels.
   - Inspect `references/visual_boards/board_02_cj_motion_graphics_arsenal.png`.

## Complete Studio Directory Map

- **Core Manuals (Root):**
  - `START_HERE.md`: Plain-English studio roadmap explaining every concept like a storybook with exact studio specs.
  - `WORKFLOW.md`: Complete 10-stage production pipeline from story pitch to final muted QA watch and export.
  - `DENSITY_AND_SCORECARD.md`: Quantitative visual density gates (`G1`–`G7`), Cluster-of-3 prop rules, 5 locked lighting moods, and the 8-axis 10/10 Episode Scorecard.
  - `CINEMATOGRAPHY.md`: 6 golden camera laws, 10 camera rigs, smooth motion math, word-sync timing (`T(word) - 2f`), and 16:9 vs. 9:16 staging.

- **Visual Pillar Bibles & Annotated Reference Plates (`references/`):**
  - `references/01_CJ_CHARACTER_SYSTEM.md`
  - `references/02_LUMINOUS_SHEEN_LIGHTING.md`
  - `references/03_WORLD_BUILDING_3D_25D.md`
  - `references/04_CJ_MOTION_GRAPHICS_KIT.md`
  - `references/visual_boards/board_01_cj_adult_and_chibi_characters.png`
  - `references/visual_boards/board_02_cj_motion_graphics_arsenal.png`
  - `references/visual_boards/board_03_luminous_rim_sheen_specimens.png`
  - `references/visual_boards/board_04_world_density_3d_25d_sets.png`
  - `references/visual_boards/board_05_eli5_studio_diagrams.png`

- **Seamless Painted Studio Textures (`assets/textures/`):**
  - 10 seamless `1024x1024` painted PNG textures (warm wood planks, dirt road tracks, ochre cavern rock, urban brick wall, aged parchment map, evidence corkboard, painted meadow grass, interior plaster, worn asphalt, monochrome film grain).

- **10 Studio Crew Department Manuals (`agents/`):**
  - `agents/AGENTS_INDEX.md` plus individual role playbooks `agents/01_studio_director.md` through `agents/10_qa_storyboard_judge.md`.

- **Runnable Starter Code & Blank Planning Templates (`templates/`):**
  - `templates/remotion_studio/`: Complete, runnable Remotion (React + TypeScript + SVG + CSS 3D) video project with `<CameraRig />`, `<RimSheenShape />`, `<VolumetricShaft />`, `<GroundedShadow />`, `<CJHeroPortrait />`, `<CJWalkingRig />`, `<World4PlaneScene />`, and `<CJMotionGraphics />`.
  - `templates/threejs_world/`: Three.js 3D architectural set builder + custom GLSL directional rim-sheen shader for 2D CJ character cards.
  - `templates/blender_world/`: Blender Python painted 3D set builder + shadow-catching NO-INK 2D CJ card integrator.
  - `templates/docs/`: Ready-to-fill blank templates (`LOOK_BIBLE`, `CAST_SHEET`, `PICTURE_PLAN`, `EDIT_LIST`, `CUE_SHEET`, `STATE`).

- **Worked Complete Pilot Episode (`examples/grove_street_pilot/`):**
  - A 100% completed mini-episode on paper (`FACTS`, `SCRIPT`, `LOOK_BIBLE`, `CAST_SHEET`, `PICTURE_PLAN`, `EDIT_LIST.json`, `CUE_SHEET`, `STATE`) demonstrating exact studio formatting.

- **Automated Python QA Tools (`tools/`) & Mistake Encyclopedia (`library/`):**
  - `tools/density_and_grade_check.py`: Measures `G1`–`G7`, daylight black crush, golden-hour violet vs. brown shadow tint, and vignette ratio on PNG stills.
  - `tools/timeline_validator.py`: Audits `EDIT_LIST.json` for frozen holds, missing `keyLightSide`, invalid overlaps, and missing SFX anchors.
  - `tools/contact_sheet_maker.py`: Builds labeled QA inspection contact sheets from PNG folders or MP4 videos.
  - `library/PITFALLS_AND_SOLUTIONS.md`: 24 real production mistakes explained simply with verified fixes.

## Fast-Start Execution Order (Never Skip Steps)

1. Confirm format (`16:9` 1920x1080 or `9:16` 1080x1920 at 30fps) and render engine (`Remotion`, `Three.js + Remotion`, or `Blender + 2D CJ Cards`).
2. Plan on paper first: create `LOOK_BIBLE.md`, `CAST_SHEET.md`, `PICTURE_PLAN.md`, and `EDIT_LIST.json`.
3. Build in strict order: **Hero Props -> 4-Plane World -> CJ Characters with Clipped Rim-Sheen -> Documentary Motion Graphics -> 4-Bus Sound Mix**.
4. Run `tools/timeline_validator.py` and `tools/density_and_grade_check.py`, watch the entire preview once **with sound muted**, and fix every failing gate before final export.
