"""Resize/compress project images to ~1200px wide JPG under ~300KB."""
from pathlib import Path
from PIL import Image

ROOT = Path(r"D:\Zar-e-fishan\web\frontend\public\Projects")
OUT = ROOT  # overwrite into same folder with -opt.jpg names for large sources

SOURCES = [
    "image.png",
    "project0.png",
    "project1after.png",
    "project2after.png",
    "projects.png",
    "project3.jpg",
    "project4.jpg",
    "project5.jpg",
    "project6.jpg",
    "project7.jpg",
    "project8.jpg",
    "project9.jpg",
    "project10.jpg",
]


def optimize(src_name: str) -> str:
    src = ROOT / src_name
    stem = Path(src_name).stem.replace("after", "after")  # keep names clear
    # Use .jpg output for all
    out_name = f"{stem}.jpg" if not src_name.lower().endswith(".jpg") else src_name
    # Avoid colliding when converting png that shares stem with jpg
    if src_name.lower().endswith(".png"):
        out_name = f"{stem}.jpg"
    dest = OUT / out_name

    img = Image.open(src).convert("RGB")
    w, h = img.size
    max_w = 1200
    if w > max_w:
        nh = int(h * (max_w / w))
        img = img.resize((max_w, nh), Image.Resampling.LANCZOS)

    quality = 82
    img.save(dest, "JPEG", quality=quality, optimize=True)
    size = dest.stat().st_size
    while size > 300_000 and quality > 55:
        quality -= 5
        img.save(dest, "JPEG", quality=quality, optimize=True)
        size = dest.stat().st_size

    print(f"{src_name} -> {out_name} ({w}x{h} -> {img.size[0]}x{img.size[1]}, {size // 1024}KB, q={quality})")
    return f"/Projects/{out_name}"


paths = {}
for name in SOURCES:
    if (ROOT / name).exists():
        paths[name] = optimize(name)
    else:
        print("MISSING", name)

print("\nMAP:")
for k, v in paths.items():
    print(f"  {k}: {v}")
