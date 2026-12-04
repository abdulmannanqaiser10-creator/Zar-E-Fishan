"""Download relevant commercial-use stock photos for mismatched assets."""
import urllib.request
from pathlib import Path

ROOT = Path(r"D:\Zar-e-fishan\web\frontend\public")

# Unsplash / Pexels direct image URLs (w=1200)
DOWNLOADS = {
    # Blog
    "images/blog/flooring-guide.jpg": "https://images.unsplash.com/photo-1615874959474-d609969a20ed?auto=format&fit=crop&w=1400&q=80",  # wood flooring room
    "images/blog/wall-panels.jpg": "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1400&q=80",  # wood wall panels interior
    "images/blog/wallpaper-trends.jpg": "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1400&q=80",  # bedroom wallpaper
    "images/blog/false-ceilings.jpg": "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=80",  # modern ceiling living
    "images/blog/window-blinds.jpg": "https://images.pexels.com/photos/851238/pexels-photo-851238.jpeg?auto=compress&cs=tinysrgb&w=1400",
    "images/blog/renovation-checklist.jpg": "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1400&q=80",  # renovation plans
    # Services (6 current)
    "images/services/residential-interiors.jpg": "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1400&q=80",
    "images/services/office-retail.jpg": "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1400&q=80",
    "images/services/materials-sourcing.jpg": "https://images.unsplash.com/photo-1615876235084-4b5f6c0d1b2f?auto=format&fit=crop&w=1400&q=80",
    "images/services/space-planning.jpg": "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1400&q=80",
    "images/services/project-management.jpg": "https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1400&q=80",
    "images/services/post-support.jpg": "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80",
    # Product duplicates / mismatches
    "images/products/pvc-wall-panels.jpg": "https://images.pexels.com/photos/7745942/pexels-photo-7745942.jpeg?auto=compress&cs=tinysrgb&w=1200",
    "images/products/wpc-wall-panels.jpg": "https://images.unsplash.com/photo-1615874959474-d609969a20ed?auto=format&fit=crop&w=1200&q=80",
    "images/products/3d-pu-wall-panels.jpg": "https://images.unsplash.com/photo-1615529182904-14819c35d7a4?auto=format&fit=crop&w=1200&q=80",
    "images/products/dining-tables.jpg": "https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=1200&q=80",
    "images/products/counters.jpg": "https://images.unsplash.com/photo-1556912173-46c336c7fd55?auto=format&fit=crop&w=1200&q=80",
    "images/products/wpc-deck.jpg": "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80",
    "images/products/foamic-stickers.jpg": "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=1200&q=80",
    "images/products/picture-blinds.jpg": "https://images.pexels.com/photos/851238/pexels-photo-851238.jpeg?auto=compress&cs=tinysrgb&w=1200",
    "images/products/homogeneous-vinyl.jpg": "https://images.unsplash.com/photo-1581858726788-75bc0f14220a?auto=format&fit=crop&w=1200&q=80",
    "images/products/kitchen-cabinets.jpg": "https://images.unsplash.com/photo-1556911220-bff31c875db0?auto=format&fit=crop&w=1200&q=80",
    "images/products/roller-blinds.jpg": "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80",
    "images/products/roman-blinds.jpg": "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80",
    "images/products/wallpapers.jpg": "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=80",
    "images/products/spc-flooring.jpg": "https://images.pexels.com/photos/6835181/pexels-photo-6835181.jpeg?auto=compress&cs=tinysrgb&w=1200",
    "images/products/laminate-wood.jpg": "https://images.pexels.com/photos/7587883/pexels-photo-7587883.jpeg?auto=compress&cs=tinysrgb&w=1200",
    "images/products/hero.jpg": "https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=1600&q=80",
}

UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"

ok = 0
fail = []
for rel, url in DOWNLOADS.items():
    dest = ROOT / rel
    dest.parent.mkdir(parents=True, exist_ok=True)
    try:
        req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept": "image/*"})
        with urllib.request.urlopen(req, timeout=45) as resp:
            data = resp.read()
        if len(data) < 5000:
            raise RuntimeError(f"file too small ({len(data)} bytes)")
        dest.write_bytes(data)
        print(f"OK  {rel} ({len(data)} bytes)")
        ok += 1
    except Exception as e:
        print(f"FAIL {rel}: {e}")
        fail.append(rel)

print(f"\nDownloaded {ok}/{len(DOWNLOADS)}; failed {len(fail)}")
if fail:
    raise SystemExit(1)
