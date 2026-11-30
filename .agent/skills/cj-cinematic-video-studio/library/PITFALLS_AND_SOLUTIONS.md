# Studio Pitfalls & Verified Solutions Encyclopedia (All 24 Traps)

Read this list before starting every episode. Every single mistake below has ruined real animated episodes — here is how to spot each trap in 2 seconds and fix it permanently!

---

## Group A: Character Drawing & Acting Traps

1. **Stick-Figure / White-Oval-Head Drift (CRITICAL)**
   - *What goes wrong:* While copying rich 3D sets from reference videos, characters accidentally turn into blank white circles with wire legs.
   - *Fix:* Borrow sets, textures, camera angles, and lighting ONLY. Every character MUST obey `references/01_CJ_CHARACTER_SYSTEM.md` (structured jaw, ears, neck, layered outfits, 3-tier ink).

2. **Hats & Caps Eating Eyebrows**
   - *What goes wrong:* Low cap visors or bandanas cover the eyebrows, making angry and sad faces look totally blank.
   - *Fix:* Lift hat brims slightly above the brow arc or render lower brow creases cleanly below the visor shadow.

3. **Giant Pointy Triangle Nose on Side Profiles**
   - *What goes wrong:* Side-walking characters look goofy because of an oversized triangle nose sticking out.
   - *Fix:* Keep side-profile noses small, softly sculpted (`~15%` of head width), with a clean natural chin recess.

4. **Uniform Coloring-Book Line Weights**
   - *What goes wrong:* Drawing outer silhouettes, eyes, and wrinkles all at `2 px` makes art look cheap and flat.
   - *Fix:* Strictly enforce the **3 Pen Sizes Rule**: `3.0 px` outer silhouette (`#14100E`), `1.6 px` interior contours (`#1A1412`), `0.9 px` fine wrinkles/folds (`#4A2E1E`).

5. **Ice-Skating Linear Walks**
   - *What goes wrong:* Sliding a character sideways at constant speed while looping a random leg swing makes boots glide backward on the dirt.
   - *Fix:* Use nested 2-joint rigs (`sin(t)` thigh + `sin(t - 0.8)` delayed knee + `-|cos(t)|` hip bob) and lock horizontal speed strictly to stride length.

6. **Torsos Clipping Inside Counters & Furniture**
   - *What goes wrong:* A cashier's chest pokes awkwardly through a store counter or desk.
   - *Fix:* Place character body layers cleanly BEHIND the counter foreground occlusion plane; only forearms and hands reach over the top!

7. **Double Outline Around 2D Character Cards in 3D Sets**
   - *What goes wrong:* Blender Freestyle or a 3D Sobel edge pass draws an ugly box border around a 2D CJ character card.
   - *Fix:* Exclude character layers completely from 3D world ink passes; CJ cards carry their own vector ink natively.

8. **Background Extras Wearing Hero Silhouettes**
   - *What goes wrong:* A background crowd extra wears a famous hat or jacket color and viewers mistake them for the hero.
   - *Fix:* Audit extra costumes against the story's cast rules — keep background silhouettes calmer and distinct.

---

## Group B: Lighting & Luminous Rim-Sheen Traps

9. **Rim-Sheen on the Wrong Side (CRITICAL)**
   - *What goes wrong:* Bright cyan glow hugs the character's LEFT cheek even though the window or lamp is on the RIGHT.
   - *Fix:* Lock one `keyLightSide` variable per shot in `PICTURE_PLAN.md` and pass it to both the room light shafts and `<RimSheenShape />`.

10. **Foggy Muddy Glow Bleeding Over Black Ink**
    - *What goes wrong:* Putting a wide unclipped blur glow over a character turns black CJ outlines grey and foggy.
    - *Fix:* Always use the **4-Layer Rim-Sheen Sandwich**: clip the inner rim strictly INSIDE the body `clipPath` (`stdDeviation 1.6–2.2`) and draw the `#14100E` outline LAST on top!

11. **Muddy Brown Shadows During Golden Sunset**
    - *What goes wrong:* Sunset frames look dirty instead of cinematic because shadows are shaded dark brown.
    - *Fix:* Keep sunset shadow washes shifted cool **violet/plum (`#32203E`, `b* < 0`)** contrasting warm amber-gold highlights (`#FFD08A`).

12. **Pure-Black Crushed Daylight Shadows**
    - *What goes wrong:* Bright outdoor scenes crush shadows to `RGB(0,0,0)`, swallowing CJ's `#14100E` outlines.
    - *Fix:* Keep non-ink daylight shadows lifted (`p5 >= 0.18` luma, cool slate `#2B3447`).

13. **Accidental 1-Frame Light Pops**
    - *What goes wrong:* Headlights, room lamps, or spotlight cones snap ON in 1 single frame like a broken glitch.
    - *Fix:* Ramp light intensity smoothly over `8 to 15 frames` (save 1-frame spikes strictly for lightning or gunshots).

14. **Colored Neon Lights Blowing Out to Pure White**
    - *What goes wrong:* Red motel signs or green banker lamps turn completely white and lose their mood color.
    - *Fix:* Keep a small bright core surrounded by a richly saturated colored screen-blend halo (`clipped highlights <= 2.5%`).

---

## Group C: World-Building & 3D Depth Traps

15. **Bare Flat Walls & Empty Plastic Rooms (G3 Fail)**
    - *What goes wrong:* More than 20% of the frame is blank solid color, screaming "cheap amateur vector."
    - *Fix:* Populate all 4 depth planes, apply painted textures from `assets/textures/`, and scatter props in organic **Clusters of 3 (Big + Medium + Small)**.

16. **Thick Black Outlines on Distant Hills & Skylines**
    - *What goes wrong:* Heavy dark lines on far mountains flatten depth and fight with the hero's face.
    - *Fix:* Keep Plane 4 (far hills, distant tree canopies, clouds) **100% lineless (`0 px`)** softened by horizon air haze (`G7 >= +12%` day / `+6%` night).

17. **Coplanar Floor / Poster Z-Fighting Flicker**
    - *What goes wrong:* Rugs, railway ties, or posters placed at the exact same Z coordinate as floors/walls strobe violently during 3D camera moves.
    - *Fix:* Offset stacked surfaces cleanly by `2–3 cm` in 3D (or distinct `translateZ` / layer order in CSS 3D).

18. **Floating Characters & Props (Missing Contact Shadows)**
    - *What goes wrong:* Characters and crates look like pasted paper stickers floating above the ground.
    - *Fix:* Glue every boot, wheel, crate, and table leg down with `<GroundedShadow />` (tight dark core + wide soft ambient ellipse + directional cast shadow).

19. **Noisy Grass Clutter Right Against the Lens**
    - *What goes wrong:* Tiny super-fine grass blades touching the virtual camera turn into ugly pixel static noise (failing G6).
    - *Fix:* Keep foreground framing grass/ferns at clean medium silhouette scale (`>= 1.2 m` virtual distance) with gentle `3–5 px` blur.

---

## Group D: Camera, Motion Graphics & Audio Traps

20. **Dead Frozen Static Holds (>= 12 Frames)**
    - *What goes wrong:* Everything stops moving for 2 seconds and the video feels like a broken PowerPoint slide.
    - *Fix:* Maintain a `0.15%–0.35%/f` camera push-in creep + gentle breathing + 2 background micro-motions on every shot.

21. **Choppy 1-Second Over-Cutting & Unblurred Fast Whips**
    - *What goes wrong:* Cutting every second hides your dense worlds; fast whips (`> 45 px/f`) strobe painfully at 30fps.
    - *Fix:* Hold rich worlds `3.5–6 seconds` with smooth connected glides; apply directional motion blur (`shutter 0.5`) to whips and fly-bys.

22. **Narrow 9:16 Vertical Framing Clips Sideways Action**
    - *What goes wrong:* A character walking left-to-right exits a tall vertical `9:16` frame in 0.5 seconds.
    - *Fix:* Stage `9:16` motion in **Z-depth** (toward/away from camera) or **vertically** (overhead lamp/sky -> hero -> textured floor) and keep captions safely inside `60%–74%` vertical height.

23. **Late Camera Arrivals & Sluggish Stamp Slams**
    - *What goes wrong:* The close-up zoom or red stamp finishes arriving *after* the narrator already moved to the next word.
    - *Fix:* Keyframe every close-up arrival, dissolve midpoint, and stamp slam at **`T(word) - 2 frames`** (`0–3 frames` BEFORE the spoken word!).

24. **Misaligned Impact SFX**
    - *What goes wrong:* Rubber stamp thuds or footsteps sound slightly late even though the audio clip starts on the impact frame.
    - *Fix:* Align the **loudest waveform peak** (not the quiet file beginning) directly to the exact visual contact frame.
