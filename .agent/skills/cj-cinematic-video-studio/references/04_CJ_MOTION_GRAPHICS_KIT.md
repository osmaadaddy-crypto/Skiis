# Pillar 04: The Complete CJ Documentary Motion Graphics Kit (All 16 Templates)

> **Visual Reference:** Open `references/visual_boards/board_02_cj_motion_graphics_arsenal.png` and `board_03_luminous_rim_sheen_specimens.png` (Panels 07–08).
> **Ready-to-Use Code:** See `templates/remotion_studio/src/components/CJMotionGraphics.tsx`.

Documentary motion graphics are what keep viewers glued to the screen! They turn dry dates, travel routes, and conspiracies into tactile, punchy visual moments.

---

## All 16 Official Templates (What It Looks Like + Exact Animation Recipe)

### 1. Open Vintage Leather Archive Book (Prologue & Outro Portal)
- **Visual:** Dark brown leather hardcover book open on a warm wooden desk beside a flickering ivory candle (warm radial glow). Red cloth bookmark ribbon hangs below the spine.
- **Left Page:** Italic title (`A Life in Lore`), centered glossy crimson wax seal, bold attribution (`from the archives of @channel`), faint ruled ledger lines.
- **Right Page:** Protagonist header, `Prologue`, bold location name, framed live illustration window of Scene 1, handwritten red-underlined caption (`you, age 0`).
- **Animation:** Flickering candle (`0.85 + 0.12*sin(f*0.9)`) -> smooth 3D CSS `rotateY(0deg -> -175deg)` page turn -> exponential **Portal Zoom-In (`scale 1.0 -> 4.6`)** straight through the right-page frame into live Scene 1.
- **Outro Variant:** Left page asks a reflective question (`Would you have gone back?`); right page shows a dashed next-episode frame next to the wax seal.

### 2. Annotated Vintage Parchment Map + Live Red Marker + Physical Tokens
- **Visual:** Aged map (`assets/textures/tex_parchment_map_aged.png`) tilted in 2.5D (`rotateX(6deg)`), highway/railroad/restricted-area legend on the right, compass rose, and a red permanent marker resting along the frame border.
- **Animation:** Camera glides across map -> live red marker draws looping circles and dashed travel arrows via `strokeDashoffset` -> physical 3D tokens (stacked casino poker chips, mini cars, pins) drop onto target with spring bounce -> distressed red stamp (`ROBBED`, `$60,000,000`) slams down with 4-frame damped camera shake.

### 3. Pinned Polaroid Evidence Board + Red Yarn + Live Vandalism
- **Visual:** Textured corkboard (`assets/textures/tex_corkboard_evidence.png`) or dark vignette desk with 1 to 4 angled Polaroid snapshots pinned by glossy 3D red thumbtacks. Handwritten bottom-margin captions (`SMOKE + RYDER`, `THE GREEN CAR`, `MOM'S HOUSE`).
- **Animation:** Polaroids land sequentially with spring settle (`damping: 14, stiffness: 150`) -> crimson investigation yarn connects pin to pin via `strokeDashoffset` -> red marker circles a face or slashes an `X` -> distressed red stamp (`SOLD OUT`, `WANTED`) slams with 4-frame micro-shake -> optional fast 3D CSS wall zoom-out (`scale 1.06 -> 0.36`, `rotateY(-14deg)`) revealing a wall of 15 dossiers!

### 4. Pitch-Black Cinematic Chapter Title Cards
- **Visual:** Solid `#050404` background, small centered crest/star badge, spaced gold small-caps `CHAPTER I` (`#D8AE5E`, `letter-spacing: 6px`), large stylized white serif/gothic chapter title underneath.
- **Animation:** 8-frame smooth fade-in + slow subtle `1.00 -> 1.04` drift over 2.5 seconds + audio music swell.

### 5. Top-Corner Location / Era Banner + Tilted Year Pill
- **Location Banner:** Dark charcoal box (`rgba(20,16,13,0.90)`) with thin `#C9A45C` gold border or `#C83E2B` left bar, uppercase serif location + date (`GROVE STREET · 1992`), sliding cleanly in with spring physics.
- **Year Pill:** Slightly tilted crisp white card (`rotate(-3deg)`), dark border, bold black serif digits (`1987`), popping in over establishing wide shots.

### 6. Flipping Year Calendar (`YEARS PASS`)
- **Visual:** Hanging vintage wall calendar with crimson top header (`1992`) and day grid.
- **Animation:** Bold white header (`YEARS PASS`) fades above while front calendar sheets tear/flip upward and fall away in 3D (`rotateX`) cycling rapidly through years (`1987 -> 1992`).

### 7. Character Name Tags & Curved Callout Arrows
- **Tilted Name Tag:** White rounded/rectangular badge (`TENPENNY / C.R.A.S.H. · LSPD`, `BIG SMOKE`, `KENDL / your sister`) with `2.5px` `#14100E` outline popping smoothly beside a character.
- **Curved Callout Arrow:** Smooth vector arc drawn via `strokeDashoffset` ending in a red-bordered anchor dot pointing straight at a story prop (`PATCHED 1944 FIELD PACK`) + dark/gold label box.
- **Mystery Suspect Callout:** Hand-drawn red circle around a shadowed figure + curved red arrow + giant bold red `?`.

### 8. Crisp Comic Speech Bubbles
- **Visual:** Pure `#FFFFFF` rounded-pill bubble with sharp `2.5px` `#14100E` outline and clean triangular pointer aimed straight at the speaker's mouth; bold condensed uppercase text.
- **Animation:** Snappy 6-frame pop (`scale 0.72 -> 1.03 -> 1.0`) landing 2 frames before the quoted line.

### 9. Floating Story Documents (Boarding Pass, Newspaper, Dossier)
- **Visual:** High-craft isolated artifact (airline boarding pass `FROM LIBERTY CITY -> TO LOS SANTOS`, front-page vintage newspaper, or leather federal folder) floating over dark bokeh with subtle `rotateZ(-3deg)` drift and moving diagonal specular glass/paper glint.

### 10. Radial Comic Starburst Shout
- **Visual:** Background dims slightly while `24–36` bold white/cream radial starburst speed-rays erupt behind a tight zoomed-in shouting CJ face + giant bold outlined kinetic words popping word-by-word.

### 11. Shattered Glass / Spotlight Frame Wipe
- **Visual:** Pitch-black glass spiderweb cracks rapidly across frame and explodes outward into shards, revealing a gold-framed portrait or character silhouette bathed in a narrow overhead volumetric spotlight cone.

### 12. Comedy Drive-Thru Menu & Endless Scrolling Receipt
- **Visual:** Illuminated fast-food menu board pops into lower right with animated yellow selector bar, followed by an exaggerated continuous paper receipt curling out of the drive-thru speaker scrolling across the bottom edge (`#9 · #9 LARGE · #6 · EXTRA DIP...`).

### 13. Live TV News Broadcast + Red Stamp Override
- **Visual:** Back-of-head characters watching a retro CRT TV displaying a `LIVE` red badge, `BREAKING` yellow/red ticker bar, and anchor graphic — interrupted by a slammed tilted red stamp (`NOT ENOUGH EVIDENCE`) right on top of the screen.

### 14. Live Graffiti Spray-Paint Mask Reveal
- **Visual:** Articulated CJ hand holding spray can sweeps across `tex_brick_wall_urban.png`, dynamically masking/revealing green graffiti crossing out rival purple lettering with mist particles and animated drips.

### 15. Camera Viewfinder HUD (`1/60 F2.8`)
- **Visual:** White corner viewfinder brackets, tiny blinking red `REC` dot, shutter/aperture readout (`1/60  F2.8  ISO 400`), and center focus crosshair framing a covert surveillance or spotlight reveal.

### 16. Luminous Glassmorphic Explainer HUDs (Yasseruto Fusion)
- **Visual:** Dark translucent rounded panels (`rgba(20,24,34,0.88)`) with glowing gold/cyan borders: live vertical **Audio Equalizer (`HISS`)**, glowing numbered step circles (`1`, `2`, `3`), animated **Checkmark Progress Grid (`10 WEEKS`)**, and glowing caliper measurement brackets (`5 CM`).
