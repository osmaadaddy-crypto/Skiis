# Department 08: Character Animator

**Simple Analogy:** You pull the puppet strings smoothly so characters walk with real weight, blink naturally, breathe softly, and never skate across the floor like ghosts!

## Checklist (`references/01_CJ_CHARACTER_SYSTEM.md`)
1. Use nested 2-joint rigs (`Pelvis -> Thigh -> Calf -> Foot`, `Torso -> UpperArm -> Forearm -> Hand`) with phase-shifted lag (`sin(t)` + `sin(t - 0.8)`) and 2x-frequency hip bobbing (`-|cos(t)| * 6.5px`).
2. Match horizontal movement speed strictly to foot stride distance (foot-locked walking — ZERO linear ice-skating!).
3. Add continuous gentle breathing, asymmetric 4–6 frame blinks every 2.0–3.8s, 5 lip-sync mouth shapes, and eyebrow shifts landing 2–4 frames ahead of emotional spoken words.
4. Keep torsos behind store counters/desks so only forearms and hands cross over furniture (zero clipping!).
