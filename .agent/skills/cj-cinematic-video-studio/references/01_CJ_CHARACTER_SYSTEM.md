# Pillar 01: The CJ (@borninlore) Character Drawing & Animation System

> **Visual Reference:** Open `references/visual_boards/board_01_cj_adult_and_chibi_characters.png` and Panel 3 & 4 of `board_05_eli5_studio_diagrams.png`.

Think of CJ characters like clean, high-budget comic-book heroes. Every character has real bones, real clothes, real hands, and eyebrows that act like little emotion billboards.

---

## 1. The Ironclad Anti-Stick-Figure Rule

Even when we build super-rich 3D worlds inspired by other channels, **NEVER copy stick figures!**
- **FORBIDDEN:** Blank white circle heads, thin black noodle arms/legs, floating black dots with zero eyebrows/eyelids, or featureless bean torsos.
- **REQUIRED:** Structured jawlines, natural ears, sturdy necks with chin shadows, layered outfits, articulated hands, and the 3-Pen-Size line hierarchy.

---

## 2. Three Official Character Modes

### Mode A: Main Adult / Teen Graphic-Novel Mode (90% of Your Film)
- **Height Recipe:** `6.0 to 6.5 heads tall`. Broad confident shoulders (`~2.2 head widths` for adult males), tapered waist, real forearm/calf muscles, distinct footwear (sneakers, combat boots, loafers).
- **The 4 Mandatory Head Angles (Turnaround):**
  1. **Front View (`0 deg` — Portraits, Polaroids, Comic Panels):** Broad trapezoidal/square jaw with clean chin taper, symmetrical ears sitting between brow height and nose bottom, thick strong neck, and a **crisp dark horizontal chin-shadow** directly under the jaw.
  2. **3/4 View (`35 deg` — Default Talking & Storytelling Angle):** Slight cheek indent below the far cheekbone, clean nose bridge + wing + tiny nostril shadow, subtle darker upper lip plane + thin lower-lip shadow crease.
  3. **Side Profile (`90 deg` — Walking, Biking, Driving):** Smooth forehead and brow ridge, **small natural proportionate nose** (~15% of head width — NEVER a giant pointy triangle!), crisp jawline and chin recess, neat ear behind the jaw hinge, crisp haircut fade.
  4. **Back / Over-the-Shoulder (`180 deg` — Confrontations):** Rounded head with smooth dark-to-skin hair-fade gradient at the nape, slight ear edges, collar contour.
- **Hands:** Real 5-finger articulated vector hands whenever holding a phone, gripping a steering wheel, spraying graffiti, pointing, or hugging. Use clean mitt+thumb silhouettes only when the character is tiny in a distant wide shot.
- **Clothing Layers:** Tank tops showing collarbone marks, open zip hoodies/jackets over tees, structured shirt collars, denim vertical fold creases, belt buckles, caps, glasses with faint diagonal specular streaks.

### Mode B: Childhood / Flashback Chibi Mode (Prologue & Memories)
- **Simple Idea:** When showing *"you, age 0"* or *"age 10 on Grove Street"*, shrink the body to cute cartoon proportions (`2.5 to 3.5 heads tall`) with a bigger rounded head, big expressive oval eyes with white catchlights, bold curved brows, and simple neat outfits — while keeping the **exact same skin tone, hair silhouette, and dark ink style** so viewers instantly recognize the same person!

### Mode C: Backlit Silhouette Mode (Funerals, Stealth, Firelight)
- Solid deep shadow fill (`#0E0A09` to `#161215`) preserving the exact Adult Mode body/hat/shoulder silhouette, outlined purely by a razor-bright rim-light edge from the moon, car headlights, or fire behind them.

---

## 3. The "3 Pen Sizes" Line Hierarchy (Scaled at 1080p Close-Up)

If every line on a character is the exact same thickness, the drawing looks like a flat coloring book. Always use **3 distinct pen weights**:

| Pen Tier | Simple Name | Color Hex | Close-Up Width | Medium Width | Where To Use It |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Tier 1** | Fat Marker | `#14100E` | `2.8 – 3.5 px` | `2.0 – 2.4 px` | Outer body silhouette ONLY (head, jaw, neck, shoulders, torso, limbs) |
| **Tier 2** | Medium Pen | `#1A1412` | `1.4 – 2.0 px` | `1.0 – 1.4 px` | Eyes, upper eyelids, nose tip/wings, mouth line, jacket lapels, collars, pockets |
| **Tier 3** | Tiny Pencil | `#4A2E1E` (75% opacity) | `0.8 – 1.1 px` | `0.6 – 0.8 px` | Forehead wrinkles, under-eye creases, nasolabial folds, stubble strokes, soft cloth wrinkles |

---

## 4. Eyebrow Acting, Blinking & Living Micro-Motion

- **Eyebrows Carry 70% of Emotion:** Never let caps, fedoras, or hair fringes cover the eyebrows! Raise hat brims slightly above the brow arc so every mood reads instantly even in a medium shot:
  - *Stoic / Guarded:* Heavy straight slightly lowered brows, narrow almond eyes, restrained flat horizontal mouth.
  - *Betrayal / Shock:* Inner brows lifted sharply upward, visible sliver of white sclera above iris, slightly parted mouth.
  - *Angry Shout:* Steep V-angled furrowed brows + two tiny vertical forehead crease lines between brows + wide open mouth showing upper teeth.
  - *Grief / Regret:* Upward-slanted inner brows, half-lidded downward gaze, slight shoulder slump.
- **Natural Asymmetric Blinking:** Blink every **2.0 to 3.8 seconds** (random uneven intervals so it never looks robotic). Blink curve = **4 to 6 frames total** (2f close -> 1f shut -> 2–3f open).
- **Subtle Breathing:** Gentle sinusoidal chest/shoulder lift (`1.5 to 2.4 px` at close-up, period ~3.5 seconds) so nobody looks like a frozen cardboard cutout.
- **5 Lip-Sync Mouth Shapes:** `Closed (M/B/P)`, `Slight Part (Rest/S)`, `Mid Open (E/A)`, `Wide Open (AA/Shout)`, `Rounded (O/U)`.

---

## 5. The "Puppet String" 2-Joint Walk Cycle (Zero Ice-Skating!)

- **Simple Analogy:** Think of a wooden puppet whose legs are connected with tiny brass hinges at the hip, knee, and ankle. When the thigh swings forward, the knee bends slightly *behind* the beat like a whip!
- **Exact Joint Hierarchy:**
  - `Pelvis -> Thigh (hip origin) -> Calf (knee origin) -> Foot (ankle origin)`
  - `Torso -> UpperArm (shoulder origin) -> Forearm (elbow origin) -> Hand (wrist origin)`
- **Exact Math Formulas (Walk vs. Run):**
  - `thighAngle = Math.sin(t) * (isRun ? 42 : 25)` (degrees)
  - `kneeBend = Math.max(2, (Math.sin(t - 0.8) * 0.5 + 0.5) * (isRun ? 54 : 26))` *(delayed by `-0.8 rad`!)*
  - `hipBobY = -Math.abs(Math.cos(t)) * (isRun ? 12 : 6.5)` *(2x stride frequency!)*
  - `torsoLean = isRun ? 15 : 4.5` (degrees forward)
  - Opposite leg is shifted by `+ Math.PI`; arms swing opposite to matching legs.
- **Foot-Lock Law:** Match horizontal character movement speed (`px/frame`) to `strideLength * strideFrequency` so the planted boot stays glued to the dirt/pavement until push-off.
