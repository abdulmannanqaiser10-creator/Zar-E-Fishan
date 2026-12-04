"""Remove solid cream/beige background from logo.png → transparent PNG."""
from PIL import Image
from collections import Counter
from pathlib import Path

SRC = Path(r"D:\Zar-e-fishan\web\frontend\public\logo.png")
DST = Path(r"D:\Zar-e-fishan\web\frontend\public\logo.png")
BACKUP = Path(r"D:\Zar-e-fishan\web\frontend\public\logo-original.png")

img = Image.open(SRC).convert("RGBA")
w, h = img.size
px = img.load()

# Sample border pixels to find dominant background
border = []
for x in range(w):
    border.append(px[x, 0][:3])
    border.append(px[x, h - 1][:3])
for y in range(h):
    border.append(px[0, y][:3])
    border.append(px[w - 1, y][:3])

bg_r, bg_g, bg_b = Counter(border).most_common(1)[0][0]
print(f"Detected background RGB: {(bg_r, bg_g, bg_b)}")

# Distance threshold — cream bg is uniform; keep logo ink
THRESHOLD = 28


def near_bg(r, g, b):
    return (
        abs(r - bg_r) <= THRESHOLD
        and abs(g - bg_g) <= THRESHOLD
        and abs(b - bg_b) <= THRESHOLD
    )


out = Image.new("RGBA", (w, h))
out_px = out.load()
transparent = 0
for y in range(h):
    for x in range(w):
        r, g, b, a = px[x, y]
        if near_bg(r, g, b):
            out_px[x, y] = (r, g, b, 0)
            transparent += 1
        else:
            out_px[x, y] = (r, g, b, a)

if not BACKUP.exists():
    Image.open(SRC).save(BACKUP)
out.save(DST, optimize=True)
print(f"Saved transparent logo → {DST}")
print(f"Transparent pixels: {transparent}/{w * h} ({100 * transparent / (w * h):.1f}%)")
