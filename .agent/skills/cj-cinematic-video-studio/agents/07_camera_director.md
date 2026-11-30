# Department 07: Camera Director (`PICTURE_PLAN.md` + `EDIT_LIST.json`)

**Simple Analogy:** You are the invisible cameraman flying smoothly through the world — leaning in on secrets, zooming in 2 frames BEFORE the narrator says the magic word, and never freezing like a statue!

## Checklist (`CINEMATOGRAPHY.md`)
1. Invent **one memorable camera signature** for the episode (e.g., open-book portal dive, crane reveal down into a canyon street, OTS betrayal orbit).
2. Keep the camera alive in **70%–90% of frames** (push-in creep `0.15%–0.35%/f` on calm dialogue; ZERO frozen holds `>= 12 frames`).
3. Use symmetric ease-in-out glides (`10f in / 11f out`), hold dense worlds `3.5–6s`, use 8-frame moving cross-dissolves for time jumps, and land every `CLOSE` push-in **0 to 3 frames BEFORE** the spoken trigger word (`T(word) - 2f`).
4. Stage `9:16` Shorts in **Z-depth and vertical height** rather than wide sideways walks; stage `16:9` freely across horizontal parallax.
5. Export machine-readable `EDIT_LIST.json` and prove it with `python tools/timeline_validator.py`.
