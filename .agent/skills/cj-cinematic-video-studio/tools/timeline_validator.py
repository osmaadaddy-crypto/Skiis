#!/usr/bin/env python3
"""
CJ Cinematic Video Studio — EDIT_LIST.json Timeline & Cinematography Validator
Checks for:
  - Missing keyLightSide / rimSheenHex (prevents wrong-side lighting!)
  - Frozen dead camera holds >= 12 frames with zero zoom/pan/scroll
  - Timeline gaps or out-of-bounds shot durations
  - Missing SFX cues on shots
Usage:
  python tools/timeline_validator.py examples/grove_street_pilot/EDIT_LIST.json
"""
import json
import sys


def validate_timeline(path: str) -> int:
    with open(path, "r", encoding="utf-8") as f:
        data = json.load(f)

    total = data.get("totalDurationInFrames", 0)
    shots = data.get("shots", [])
    fails = []
    warns = []

    if not shots:
        fails.append("No shots defined in EDIT_LIST.json")

    prev_end = 0
    for idx, s in enumerate(shots):
        sid = s.get("id", f"shot_{idx}")
        start = s.get("from", 0)
        dur = s.get("durationInFrames", 0)
        end = start + dur

        if dur <= 0:
            fails.append(f"[{sid}] durationInFrames must be > 0")
        if idx > 0 and start > prev_end:
            fails.append(f"[{sid}] Black gap of {start - prev_end} frames before frame {start}")
        if end > total:
            fails.append(f"[{sid}] Ends at frame {end}, exceeding totalDurationInFrames ({total})")

        # Lighting direction check
        if not s.get("keyLightSide"):
            fails.append(f"[{sid}] Missing keyLightSide (must declare left|right|top|dual-neon)")
        if not s.get("rimSheenHex"):
            warns.append(f"[{sid}] Missing rimSheenHex")

        # Frozen camera hold check (>= 12 frames with no zoom, pan, or scroll change)
        cam = s.get("camera", {})
        zoom = cam.get("zoom", [1.0, 1.0])
        pan_x = cam.get("panX", [0, 0])
        pan_y = cam.get("panY", [0, 0])
        scroll_x = cam.get("scrollX", [0, 0])
        is_moving = (
            abs(zoom[1] - zoom[0]) > 0.005
            or abs(pan_x[1] - pan_x[0]) > 1
            or abs(pan_y[1] - pan_y[0]) > 1
            or abs(scroll_x[1] - scroll_x[0]) > 1
        )
        if dur >= 12 and not is_moving:
            fails.append(f"[{sid}] Dead frozen camera hold ({dur}f) — add >= 0.15%/f push-in creep!")

        if not s.get("sfx"):
            warns.append(f"[{sid}] No SFX cues attached")

        prev_end = max(prev_end, end)

    if prev_end < total:
        warns.append(f"Last shot ends at {prev_end}, leaving {total - prev_end} trailing frames")

    print(f"Timeline Audit: {path}")
    print(f"  Project: {data.get('project')} | {data.get('width')}x{data.get('height')} @ {data.get('fps')}fps | {total}f ({len(shots)} shots)")
    print(f"  FAILS: {len(fails)} | WARNS: {len(warns)}")
    for msg in fails:
        print(f"  [FAIL] {msg}")
    for msg in warns:
        print(f"  [WARN] {msg}")

    if not fails:
        print("  STATUS: PASS — Timeline is studio-ready!")
        return 0
    return 1


if __name__ == "__main__":
    if len(sys.argv) < 2:
        print("Usage: python tools/timeline_validator.py <EDIT_LIST.json>")
        sys.exit(2)
    sys.exit(validate_timeline(sys.argv[1]))
