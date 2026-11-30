# Studio Production Workflow: All 10 Stages Explained Simply & Precisely

Making a great animated video is like building a house: you draw the blueprint first, pour the concrete floor second, build the walls third, turn on the lights fourth, and put the furniture and actors in last. If you paint the roof before pouring the floor, everything collapses!

Follow these 10 stages in exact order. Every stage explains **What it is (Simple Analogy) -> Why it matters -> Exact Studio Steps -> How to Check You Did It Right**.

## Default Production Mode: Mandatory Hybrid Pipeline (Strict Engine Routing)

Every production using this workflow MUST run on the **Hybrid Pipeline by default**:
1. **NEVER use pure 2D Remotion for narrative environments, rooms, streets, or landscapes.**
2. **Route ALL narrative/world shots (`[WORLD]`, in-world `[PROP-CLOSE]`)** to **Engine C (Blender 3D World + 2D CJ Cards)** (`templates/blender_world/`) or **Engine B (Three.js 3D World + GLSL rim-sheen shader)** (`templates/threejs_world/`).
3. **Route ONLY documentary motion graphics (`[MOGFX]`: maps, Polaroids, red-thread boards, stamps, chapter cards, open-book spreads)** — plus final hybrid edit assembly of pre-rendered 3D plates and graphic inserts — to **Engine A (Remotion)** (`templates/remotion_studio/`).

---

## Stage 1: Story Selection & Fact Lock (`FACTS.md`)
- **Simple Analogy:** Before cooking dinner, put all your real groceries on the kitchen counter so you don't run out halfway through.
- **What You Do:**
  1. Pick a true story, biography, crime mystery, or game lore arc with high stakes and at least one great twist.
  2. List **5 to 8 distinct physical locations** (or at least 3 for a 60-second Short) so the camera never gets stuck staring at the same boring room.
  3. Plan **2 to 3 different lighting moods** that change as the story's clock moves (for example: bright morning -> golden sunset -> dark rainy neon night).
  4. Write down real names, dates, street signs (`SURE THING MINE EST. 1899`, `GROVE ST`, `BIJOU`), vehicles, uniforms, and 3 to 5 hero objects (compass, newspaper, boarding pass, gold pan, motel key) in `FACTS.md`.
- **Check:** Can you name at least 3 places, 2 light changes, and 3 physical hero objects? If yes, move to Stage 2.

---

## Stage 2: Narrative Script & Beat Tags (`SCRIPT.md`)
- **Simple Analogy:** A script is the rollercoaster track. Every 10 seconds it needs a climb, a surprise turn, or a funny drop so nobody gets bored.
- **Two Exact Formulas:**
  - **16:9 Long-Form Documentary (3 to 15+ minutes):**
    1. *Cold Open (0:00–0:15):* Start right inside an exciting heist/betrayal using a vintage map + slammed red stamp (`ROBBED`).
    2. *Open Vintage Book Prologue (0:15–1:15):* Open the leather lore book beside a flickering candle -> portal zoom into childhood origin (`you, age 0`, optional Chibi Mode).
    3. *Chapter I through Chapter N:* Separate acts with pitch-black Chapter Title Cards (`CHAPTER I`). Alternate every 12 to 25 seconds between live 3D world character scenes `[WORLD]` (Engine C Blender or Engine B Three.js) and kinetic graphic inserts `[MOGFX]` (Engine A Remotion).
    4. *Book Outro:* Return to the open archive book with a final question for viewers (`Would you have gone back?`).
  - **9:16 Vertical Short (45 to 75 seconds, 190 to 270 words at 3.6–4.0 words/sec):**
    1. *Frame-1 Paradox Hook (10–16 words, NO logo intro!):* Start with an impossible-sounding fact or bold `"If you X, you'd Y"` on frame 1.
    2. *Concrete Setting (1–2 lines):* Present tense, named person, real place and year.
    3. *Escalation & Mocker (3–4 beats):* Someone laughs or doubts the hero (short white speech bubble); stakes climb with one visual exaggeration gag.
    4. *The `"You see,"` Pivot (~67% of the script):* Change the lighting mood (e.g., daylight -> moody blue or sepia diagram) and explain the hidden trick!
    5. *Ironic Twist & Loop (last 1–2 lines):* Land the punchline and phrase the last words so they flow smoothly back into sentence 1.
- **Mandatory Inline Tags (Hybrid Engine Router):** Tag every beat `[WORLD]` (-> Engine C Blender or Engine B Three.js), `[PROP-CLOSE: object]` (in-world -> Engine C/B), `[MOGFX: map | polaroid | red_thread_board | stamp | chapter_card | open_book | sonar_hud]` (-> Engine A Remotion ONLY), or `[QUOTE: "exact line"]`.
- **Check:** Read the script aloud with a stopwatch. Does every single sentence create a clear picture in your head and map cleanly to a 3D `[WORLD]` shot or a Remotion `[MOGFX]` insert?

---

## Stage 3: Voiceover & Exact Word Timestamps (`words.json`)
- **Simple Analogy:** Think of the voice as the drummer in a band. Every camera zoom, red stamp slam, and blinking eye dances to the exact beat of the narrator's words.
- **What You Do:**
  1. Record or generate steady, crisp narration (3.5–4.1 words/sec for Shorts; 2.6–3.2 words/sec with dramatic pauses for Long-Form).
  2. Trim awkward long silences (> 0.35s in Shorts) while keeping natural breaths; never robotically speed-warp the voice.
  3. Generate word-level timestamps (`words.json`, e.g., via Whisper) mapping every spoken word to its exact start frame (`frame = round(seconds * 30)`).
- **Check:** Do you know the exact frame number for every key noun, joke, and stamp word?

---

## Stage 4: Look Bible & Cast Lock (`LOOK_BIBLE.md` + `CAST_SHEET.md`)
- **Simple Analogy:** Before 5 painters paint different rooms of a house, you hand everyone the exact same paint buckets so the walls don't clash!
- **What You Do:**
  1. Fill out `LOOK_BIBLE.md` (from `templates/docs/LOOK_BIBLE_template.md`): lock the exact hex colors for Sky, Key Light, Shadow Wash (remember: **VIOLET shadows in sunset, NEVER muddy brown!**), and Character Inner Rim-Sheen for every chapter.
  2. Fill out `CAST_SHEET.md`: lock every character's CJ proportions (Adult 6.2 heads vs. Childhood 3 heads), skin hex triplet (lit/mid/shadow), hair fade, clothes, and 4 views (Front, 3/4, Side Profile with small natural nose, Back OTS).
- **Check:** Are hats/caps drawn high enough above the eyebrows so anger and sadness always read clearly? Zero stick figures anywhere?

---

## Stage 5: Word-by-Word Picture Plan (`PICTURE_PLAN.md`)
- **Simple Analogy:** This is a comic book written in a table. Fixing a mistake here takes 10 seconds; fixing it after rendering takes 3 hours!
- **What You Do:**
  1. Walk line by line through `SCRIPT.md` + `words.json`.
  2. Every time the narrator names a concrete object or clue (e.g., `"brass compass"`, `"1992 calendar"`, `"green car"`), create a row deciding whether it is `CLOSE` (camera pushes in arriving 0–3 frames BEFORE the word!), `IN SCENE`, or `MOGFX INSERT`.
  3. Lock one `keyLightSide` (`left`, `right`, `top-back`, or `dual-neon`) for every shot so the 3D room shadows and the character's rim-sheen ALWAYS agree!
  4. **Lock Mandatory Hybrid Engine Routing on Every Shot Row:**
     - All narrative environments, rooms, streets, and landscapes (`[WORLD]`, in-world `[PROP-CLOSE]`) -> `Engine C (Blender)` or `Engine B (Three.js)`.
     - Documentary motion graphics ONLY (`[MOGFX]`: maps, Polaroids, red-thread boards, stamps, chapter cards, open-book spreads) -> `Engine A (Remotion)`.
     - **ZERO** narrative/world rows may be assigned to pure 2D Remotion.
  5. List at least **5 concrete props** per world shot so no room ever looks bare.
- **Check:** Does every named story object appear clearly right when the narrator says it, and is every narrative/world shot routed strictly to Engine C (Blender) or Engine B (Three.js)?

---

## Stage 6: Hero Props & High-Density 3D 4-Plane World Assembly (Engine C or Engine B ONLY)
- **Simple Analogy:** Build the coolest toy in the room FIRST (like the hero car, golden mirror, or vintage compass), then build the 4-layer 3D theater stage around it!
- **What You Do:**
  1. Build Hero Props first at close-up macro detail (rivets, brass bezels, glass glints, printed headlines, wood grain).
  2. Build every location across **4 mandatory depth planes** inside a true 3D scene (see `references/03_WORLD_BUILDING_3D_25D.md`):
     - Plane 1: Blurred near-lens foreground frame (`1.2x–1.35x` parallax).
     - Plane 2: Textured hero floor/road (`1.0x` parallax) using `assets/textures/`.
     - Plane 3: Midground architecture, signage, and **Cluster-of-3** props (`0.6x–0.85x`).
     - Plane 4: **100% lineless** sky, 3-tone clouds, and hazy distant hills (`0.05x–0.35x`) lifted by 3D mist/distance fog.
  3. **Enforce Hybrid Pipeline 3D World Routing (DEFAULT — NEVER PURE 2D REMOTION):**
     - **STRICTLY FORBIDDEN:** **NEVER** use pure 2D Remotion (`Engine A` / `<World4PlaneScene />`) to build or render narrative environments, rooms, streets, or landscapes.
     - **Engine C (Primary Default — Blender 3D World + 2D CJ Cards):** Maximum cinema look via `templates/blender_world/` (`build_cj_3d_stage.py`) with painted seamless textures, volumetric cones, mist haze, real 3D camera perspective, and shadow-catching 2D CJ character cards (strictly `use_freestyle = False` — NO world ink on 2D character cards!).
     - **Engine B (Real-Time 3D Alternative — Three.js 3D World + GLSL Rim-Sheen Shader):** True 3D perspective sets via `templates/threejs_world/` paired with alpha-transparent 2D CJ character cards driven by `cj_card_rim_shader.glsl.js`.
     - *(Engine A / Remotion is NOT permitted in Stage 6 for narrative sets; keep Remotion exclusively for Stage 8 documentary motion graphics and final hybrid timeline assembly.)*
- **Check:** Confirm every location test still comes from **Engine C (Blender)** or **Engine B (Three.js)** (zero pure-2D Remotion worlds), then run `python tools/density_and_grade_check.py still.png --mood <mood>` on one test still per location before animating!

---

## Stage 7: CJ Character Rigging, Acting & Clipped Rim-Sheen (2D CJ Cards in 3D Sets)
- **Simple Analogy:** Place your 2D CJ puppets firmly on the 3D stage floor with glue (contact shadows), shine the rim flashlight on the matching side, and pull their joint strings smoothly so they walk without sliding!
- **What You Do:**
  1. Place Dual Contact Shadows (tight dark core + wide soft ambient) + directional cast shadow under every boot on the 3D floor plane (`Z = 0` in Blender / `Y = 0` in Three.js).
  2. Apply the **4-Layer Rim-Sheen Sandwich** matching `keyLightSide`:
     - **In Engine C (Blender):** Render/export transparent 2D CJ character cards with pre-clipped inner rim-sheen (e.g., via `<RimSheenShape />` artwork assets) and mount them on `Z = 0` with shadow-catching feet and `use_freestyle = False` (no double world-ink outlines).
     - **In Engine B (Three.js):** Mount alpha-transparent 2D CJ character cards in the 3D world using `templates/threejs_world/cj_card_rim_shader.glsl.js` with `uLightDir` matched to `keyLightSide`.
  3. Animate walking with nested 2-joint rigs (`sin(t)` thigh + delayed `sin(t - 0.8)` knee + `-|cos(t)|` hip bob) locked to ground speed.
  4. Add breathing (`Math.sin(frame * 0.08)`), asymmetric 4–6 frame blinks, and eyebrow acting.
- **Check:** Do boots stay planted on the 3D floor without ice-skating? Does the inner rim-sheen sit cleanly INSIDE the black outline on the lit side with zero double outlines?

---

## Stage 8: Documentary Motion Graphics & HUD Inserts (Engine A Remotion ONLY)
- **Simple Analogy:** Now add the detective board, glowing stickers, red marker lines, and dramatic stamps that make the video feel like an addictive Netflix documentary!
- **What You Do:**
  1. **Route ONLY `[MOGFX]` shots to Engine A (Remotion):** Build vintage road maps, pinned Polaroids, red-thread evidence boards, slammed distressed stamps, pitch-black chapter title cards (`CHAPTER I`), open-book spreads with 3D `rotateY` page flips, flipping calendars, and HUD inserts using `references/04_CJ_MOTION_GRAPHICS_KIT.md` and `templates/remotion_studio/src/components/CJMotionGraphics.tsx`.
  2. **Do NOT build narrative worlds in Remotion:** Import your rendered **Engine C (Blender)** or **Engine B (Three.js)** `[WORLD]` clips/image sequences into the master Remotion/NLE timeline to cut seamlessly between 3D narrative scenes and Engine A `[MOGFX]` inserts.
  3. Animate red map routes, circles, and red-thread yarn lines live via `strokeDashoffset`.
  4. Pair every slammed distressed red stamp (`ROBBED`, `SOLD OUT`) with spring bounce (`damping: 11, stiffness: 280`) + `<CameraRig />` 3-to-5-frame damped micro-shake.
- **Check:** Run `python tools/timeline_validator.py EDIT_LIST.json` to ensure zero gaps, zero frozen holds, exact sync, and confirm Remotion rendered ONLY documentary motion graphics (zero pure-2D rooms, streets, or landscapes).

---

## Stage 9: 4-Bus Sound Design & Mix (`CUE_SHEET.md`)
- **Simple Analogy:** Sound is like seasoning on food. Put the loudest "THUD" on the exact split-second the stamp hits the paper — not half a second late!
- **What You Do:**
  1. **Bus 1 (Narration):** Crisp center hero voice, clean EQ, never buried.
  2. **Bus 2 (Foley & Graphic SFX):** Align the **waveform peak** directly to impact frames (stamp thud, marker scribble, paper slide, page turn, gravel footsteps, camera whoosh, glass shatter, sonar click).
  3. **Bus 3 (Ambience):** Location room tone/wind/rain/city hum, crossfaded 6–10 frames across cuts.
  4. **Bus 4 (Music Score):** Changes mood per chapter and at the `"You see,"` pivot; ducks `-6 to -12 dB` under voice.
  5. Master to `-14 LUFS` (Shorts) or `-16 LUFS` (Long-Form), True Peak `<= -1.0 dBTP`.
- **Check:** Close your eyes and listen — can you hear every stamp, page turn, and location change?

---

## Stage 10: Look Finishing, Muted QA Watch & Final Export
- **Simple Analogy:** Before serving the cake, wipe the plate rim, check every slice, and taste-test!
- **What You Do:**
  1. Unify the Hybrid Pipeline cut (Engine C/B 3D world shots + Engine A Remotion `[MOGFX]` inserts) with final depth-of-field blur (foreground frames + close-up backgrounds), calibrated edge vignette (`0.68` day / `0.45` night), subtle film grain (`tex_film_grain_overlay.png` at 4% overlay), and unified color grade.
  2. Run `tools/density_and_grade_check.py` and `tools/contact_sheet_maker.py` to generate a visual QA contact sheet, verifying that 100% of narrative environments came from Engine C (Blender) or Engine B (Three.js) and ZERO came from pure 2D Remotion.
  3. **The Muted Watch Test:** Watch the entire MP4 once with the **sound completely OFF**. If every beat, emotion, and prop reads effortlessly without audio, you passed!
  4. Export 1920x1080 (or 1080x1920) 30fps High-Profile H.264 MP4 + clean textless thumbnail frame.
