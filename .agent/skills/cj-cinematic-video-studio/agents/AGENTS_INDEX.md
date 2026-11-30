# Studio Crew Index: The 10-Department Animation Team

Think of building an animated episode like running a mini Pixar/Netflix studio! Instead of trying to do 10 jobs in a messy pile all at once, put on ONE department hat at a time. Each hat has its own short playbook in `agents/`.

| # | Department Hat | Playbook File | Main Job (Plain English) | Owned File(s) |
| :--- | :--- | :--- | :--- | :--- |
| 1 | **Studio Director** | `agents/01_studio_director.md` | Boss of the 4-Layer Cake; rejects stick figures & flat rooms | `LOOK_BIBLE.md`, `STATE.md` |
| 2 | **Narrative Writer & Researcher** | `agents/02_writer_researcher.md` | Turns true stories/lore into addictive chapter/short scripts | `FACTS.md`, `SCRIPT.md` |
| 3 | **Character Artist** | `agents/03_character_artist.md` | Locks CJ adult/chibi anatomy, 4 head angles & expressions | `CAST_SHEET.md` |
| 4 | **Hero Props Builder** | `agents/04_hero_props_builder.md` | Crafts close-up star objects FIRST (compass, car, ledger, mirror) | Hero SVG/3D assets |
| 5 | **Set Builder & BG Painter** | `agents/05_set_builder_bg.md` | Builds 4-layer theater worlds with textures & Cluster-of-3 clutter | Environment components |
| 6 | **Lighting Director** | `agents/06_lighting_director.md` | Locks `keyLightSide`, inner rim-sheen sandwich & light beams | Mood & lighting rig |
| 7 | **Camera Director** | `agents/07_camera_director.md` | Plans smooth living camera moves landing 2f before trigger words | `PICTURE_PLAN.md`, `EDIT_LIST.json` |
| 8 | **Character Animator** | `agents/08_character_animator.md` | Drives foot-locked 2-joint walks, blinking, breathing & lip-sync | Animated character rigs |
| 9 | **Motion Graphics Designer** | `agents/09_motion_graphics_designer.md` | Builds all 16 CJ maps, Polaroids, books, stamps & glowing HUDs | Motion graphic scenes |
| 10 | **Look Finisher, Sound & QA Judge** | `agents/10_look_finisher_sound_qa.md` | Final DOF/vignette/grain, 4-bus audio mix & 10/10 QA audit | `CUE_SHEET.md`, QA report |

## Studio Discipline Rules (Save Time & Avoid Rework)
1. **Fix mistakes on paper first:** Changing a shot in `PICTURE_PLAN.md` takes 10 seconds; rebuilding a rendered set takes hours.
2. **Update `STATE.md` (max 60 lines) after every stage:** Write what is done, file paths, QA tool numbers, and what is next.
3. **Numbers first, eyes second:** Run `tools/timeline_validator.py` and `tools/density_and_grade_check.py` before opening full frames.
