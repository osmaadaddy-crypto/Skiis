#!/usr/bin/env python3
"""
CJ Cinematic Video Studio — QA Contact Sheet Maker
Builds a compact <= 1600px-wide contact sheet from a folder of PNG renders or an MP4 video
so the Studio Director / QA Judge can inspect pacing, lighting mood shifts & density at a glance.
Usage:
  python tools/contact_sheet_maker.py input.mp4 out_sheet.png --count 12
"""
import argparse
import os
import cv2
from PIL import Image, ImageDraw


def make_sheet_from_video(video_path: str, out_path: str, count: int = 12, cols: int = 4):
    cap = cv2.VideoCapture(video_path)
    total = int(cap.get(cv2.CAP_PROP_FRAME_COUNT))
    fps = cap.get(cv2.CAP_PROP_FPS) or 30.0
    if total <= 0:
        raise RuntimeError(f"Could not read video frames from {video_path}")

    indices = [int(i * (total - 1) / max(count - 1, 1)) for i in range(count)]
    frames = []
    for idx in indices:
        cap.set(cv2.CAP_PROP_POS_FRAMES, idx)
        ok, bgr = cap.read()
        if ok:
            rgb = cv2.cvtColor(bgr, cv2.COLOR_BGR2RGB)
            frames.append((idx, idx / fps, Image.fromarray(rgb)))
    cap.release()

    if not frames:
        raise RuntimeError("No frames extracted.")

    cell_w = 380
    aspect = frames[0][2].height / max(frames[0][2].width, 1)
    cell_h = int(cell_w * aspect)
    pad = 12
    lbl_h = 26
    rows = (len(frames) + cols - 1) // cols

    sheet = Image.new("RGB", (cols * cell_w + (cols + 1) * pad, rows * (cell_h + lbl_h + pad) + pad), (18, 16, 14))
    draw = ImageDraw.Draw(sheet)

    for i, (fnum, sec, im) in enumerate(frames):
        r, c = divmod(i, cols)
        x = pad + c * (cell_w + pad)
        y = pad + r * (cell_h + lbl_h + pad)
        thumb = im.resize((cell_w, cell_h), Image.Resampling.LANCZOS)
        sheet.paste(thumb, (x, y))
        draw.rectangle([x, y + cell_h, x + cell_w, y + cell_h + lbl_h], fill=(30, 26, 22))
        draw.text((x + 8, y + cell_h + 6), f"f{fnum:04d} | {sec:05.2f}s", fill=(246, 224, 170))

    sheet.save(out_path, "PNG", optimize=True)
    print(f"Saved QA contact sheet: {out_path} ({sheet.width}x{sheet.height}, {len(frames)} frames)")


if __name__ == "__main__":
    p = argparse.ArgumentParser(description="Build a compact QA contact sheet from MP4")
    p.add_argument("video", help="Path to MP4 file")
    p.add_argument("output", help="Output PNG path")
    p.add_argument("--count", type=int, default=12)
    p.add_argument("--cols", type=int, default=4)
    args = p.parse_args()
    make_sheet_from_video(args.video, args.output, args.count, args.cols)
