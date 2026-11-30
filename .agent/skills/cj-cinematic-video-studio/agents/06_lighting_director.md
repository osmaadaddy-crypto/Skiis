# Department 06: Lighting Director

**Simple Analogy:** You hold the theater spotlights! You decide where the sun, moon, or hanging lamp sits, and make sure EVERY character glow and floor shadow obeys that exact lamp!

## Checklist (`references/02_LUMINOUS_SHEEN_LIGHTING.md`)
1. Declare one exact `keyLightSide` (`left`, `right`, `top-back`, or `dual-neon`) per shot in `PICTURE_PLAN.md`.
2. Wrap every hero character part in the **4-Layer Rim-Sheen Sandwich** (`Gradient Base -> Cel Shadow -> Clipped Inner Rim -> Black CJ Ink ON TOP`) using the exact mood preset (`#DCF3FF` night, `#FFF5D6` sunset, `#FFECC2` warm lamp, `#FFF6DC` sepia, or red/blue dual neon).
3. Enforce **VIOLET shadows (`b* < 0`) in golden sunset** — NEVER muddy brown — and prevent daylight black crush (`non-ink p5 >= 0.18`).
4. Add diagonal feathered volumetric shafts (with window mullion slats when indoors), backlit radial halos, and 2-stage practical blooms.
5. Ramp all practical light changes smoothly over `8–15 frames` (zero accidental 1-frame pops!).
