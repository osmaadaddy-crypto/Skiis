#!/usr/bin/env python3
"""
CJ Cinematic Video Studio — Automated Visual Density & Color Grade Gate Checker (G1–G7)
Usage:
  python tools/density_and_grade_check.py path/to/frame.png --mood day|golden|night|lamp|sepia
"""
import argparse
import json
import sys
import cv2
import numpy as np


def analyze_frame(image_path: str, mood: str) -> dict:
    bgr = cv2.imread(image_path)
    if bgr is None:
        raise FileNotFoundError(f"Could not read image: {image_path}")

    rgb = cv2.cvtColor(bgr, cv2.COLOR_BGR2RGB)
    h, w, _ = rgb.shape
    gray = cv2.cvtColor(bgr, cv2.COLOR_BGR2GRAY)
    lab = cv2.cvtColor(bgr, cv2.COLOR_BGR2LAB).astype(np.float32)

    # Luminance Y' in [0, 1]
    y_norm = (0.2126 * rgb[:, :, 0] + 0.7152 * rgb[:, :, 1] + 0.0722 * rgb[:, :, 2]) / 255.0

    # G1: Edge Detail share (Sobel gradient magnitude)
    gx = cv2.Sobel(gray, cv2.CV_32F, 1, 0, ksize=3)
    gy = cv2.Sobel(gray, cv2.CV_32F, 0, 1, ksize=3)
    grad_mag = np.sqrt(gx * gx + gy * gy)
    g1_edge_share = float((grad_mag > 38.0).mean())

    # G2: Visual Shapes (quantized connected regions)
    small = cv2.resize(rgb, (320, int(320 * h / w)))
    quant = (small // 24).astype(np.int32)
    packed = quant[:, :, 0] * 10000 + quant[:, :, 1] * 100 + quant[:, :, 2]
    g2_shapes = int(len(np.unique(packed)))

    # G3: Empty Cells on 6x10 grid (cells with very low edge variance)
    rows, cols = 6, 10
    empty_cells = 0
    cell_h, cell_w = h // rows, w // cols
    for r in range(rows):
        for c in range(cols):
            patch = grad_mag[r * cell_h:(r + 1) * cell_h, c * cell_w:(c + 1) * cell_w]
            if float((patch > 25.0).mean()) < 0.035:
                empty_cells += 1
    g3_empty_pct = round(100.0 * empty_cells / (rows * cols), 2)

    # G4: Lit Chroma C* p90 in Lab space
    a_ch = lab[:, :, 1] - 128.0
    b_ch = lab[:, :, 2] - 128.0
    chroma = np.sqrt(a_ch * a_ch + b_ch * b_ch)
    lit_mask = y_norm > 0.20
    g4_chroma_p90 = float(np.percentile(chroma[lit_mask], 90)) if lit_mask.any() else 0.0

    # G5: Depth thirds carrying edge detail
    thirds_active = 0
    for i in range(3):
        band = grad_mag[i * (h // 3):(i + 1) * (h // 3), :]
        if float((band > 30.0).mean()) >= 0.04:
            thirds_active += 1

    # G7: Atmospheric lift (top third p10 vs bottom third p10)
    far_p10 = float(np.percentile(y_norm[:h // 3, :], 10))
    near_p10 = float(np.percentile(y_norm[2 * h // 3:, :], 10))
    g7_haze_lift_pct = round((far_p10 - near_p10) * 100.0, 2)

    # Color / Grade checks
    non_ink = y_norm[y_norm > 0.06]
    p5_luma = float(np.percentile(non_ink, 5)) if non_ink.size else 0.0
    median_luma = float(np.median(y_norm))
    clipped_white_pct = round(float((y_norm > 0.98).mean()) * 100.0, 2)

    # Shadow b* tint (negative = cool blue/violet, positive = warm/brown)
    dark_mask = (y_norm > 0.06) & (y_norm < 0.30)
    shadow_b_star = float(np.median(b_ch[dark_mask])) if dark_mask.any() else 0.0

    # Vignette corner / center ratio
    cy0, cy1 = int(h * 0.30), int(h * 0.70)
    cx0, cx1 = int(w * 0.30), int(w * 0.70)
    center_y = float(y_norm[cy0:cy1, cx0:cx1].mean()) + 1e-6
    corners = np.concatenate([
        y_norm[:h // 6, :w // 6].ravel(),
        y_norm[:h // 6, -w // 6:].ravel(),
        y_norm[-h // 6:, :w // 6].ravel(),
        y_norm[-h // 6:, -w // 6:].ravel(),
    ])
    vignette_ratio = round(float(corners.mean()) / center_y, 3)

    is_night = mood == "night"
    checks = {
        "G1_edge_detail": ("PASS" if g1_edge_share >= (0.141 if is_night else 0.14) else "WARN", round(g1_edge_share, 4)),
        "G2_color_regions": ("PASS" if g2_shapes >= 400 else "WARN", g2_shapes),
        "G3_empty_cells_pct": ("PASS" if g3_empty_pct <= (18.8 if is_night else 14.6) else "FAIL", g3_empty_pct),
        "G4_lit_chroma_p90": ("PASS" if 22.0 <= g4_chroma_p90 <= 74.0 else "WARN", round(g4_chroma_p90, 2)),
        "G5_depth_thirds": ("PASS" if thirds_active == 3 else "FAIL", f"{thirds_active}/3"),
        "G7_far_haze_lift_pct": ("PASS" if g7_haze_lift_pct >= (6.0 if is_night else 10.0) else "WARN", g7_haze_lift_pct),
        "clipped_white_pct": ("PASS" if clipped_white_pct <= 2.5 else "WARN", clipped_white_pct),
        "vignette_ratio": ("PASS" if (0.25 if is_night else 0.50) <= vignette_ratio <= 0.92 else "WARN", vignette_ratio),
    }

    if mood == "day":
        checks["daylight_no_black_crush"] = ("PASS" if p5_luma >= 0.15 else "FAIL", round(p5_luma, 3))
    if mood == "golden":
        checks["golden_violet_shadows_not_brown"] = ("PASS" if shadow_b_star < 4.0 else "WARN", round(shadow_b_star, 2))

    fails = [k for k, (st, _) in checks.items() if st == "FAIL"]
    return {
        "file": image_path,
        "mood": mood,
        "resolution": f"{w}x{h}",
        "median_luma": round(median_luma, 3),
        "shadow_b_star": round(shadow_b_star, 2),
        "overall": "PASS" if not fails else f"FAIL ({len(fails)} critical)",
        "checks": checks,
    }


def main():
    parser = argparse.ArgumentParser(description="CJ Studio Density & Grade Gate Checker")
    parser.add_argument("image", help="Path to rendered PNG/JPG frame")
    parser.add_argument("--mood", default="day", choices=["day", "golden", "night", "lamp", "sepia"])
    args = parser.parse_args()
    result = analyze_frame(args.image, args.mood)
    print(json.dumps(result, indent=2))
    sys.exit(0 if result["overall"] == "PASS" else 1)


if __name__ == "__main__":
    main()
