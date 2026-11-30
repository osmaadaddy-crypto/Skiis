# Department 10: Look Finisher, Sound Designer & QA Storyboard Judge

**Simple Analogy:** You are the final polish team AND the strict referee! You blend everything together like a real movie, add punchy synced sound effects, and run every check before the movie ships.

## A. Look Finisher & Compositor
- Apply shallow DOF blur (`2.5–6 px` foreground frames; `6–14 px` backgrounds on tight close-ups `25%–40%` of runtime; keep wide shots sharp).
- Unify 2D CJ characters and 3D/2.5D worlds with calibrated vignette (`0.68` day / `0.45` night), subtle film grain (`tex_film_grain_overlay.png` at `4%` overlay), and final global color grade.

## B. Sound Designer (`CUE_SHEET.md`)
- Mix across **4 dedicated buses**: (1) Crisp Center Narration, (2) Peak-Aligned Foley & Graphic SFX (stamp thud, marker scribble, page turn, gravel footsteps, camera whoosh, glass shatter, sonar click), (3) Stereo Environmental Ambience (crossfaded 6–10f), (4) Chapter-Reactive Music Score (`-6 to -12 dB` ducked under speech).
- **Peak-Align Rule:** Line up the loudest waveform peak of every impact SFX directly with the exact visual contact frame — never the silent file start!
- Master to **`-14 LUFS`** (9:16 Shorts) or **`-16 LUFS`** (16:9 Long-Form), True Peak `<= -1.0 dBTP`.

## C. Independent QA Storyboard Judge
1. Run `python tools/timeline_validator.py EDIT_LIST.json` -> must return `0 FAIL`.
2. Run `python tools/density_and_grade_check.py <still.png> --mood <mood>` on one still per location -> must pass G1–G7 + shadow/black-point gates.
3. Generate QA inspection sheets with `python tools/contact_sheet_maker.py`.
4. Score all 8 axes of `DENSITY_AND_SCORECARD.md` (every category `>= 8.5/10`, ZERO Instant-Fail flags).
5. **The Muted Full-Watch Test:** Watch the complete MP4 with sound OFF. Every beat, prop, and emotion must read crystal clear on picture alone!
