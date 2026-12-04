import urllib.request
from pathlib import Path

ROOT = Path(r"D:\Zar-e-fishan\web\frontend\public")
DOWNLOADS = {
    "images/services/materials-sourcing.jpg": "https://images.unsplash.com/photo-1615874959474-d609969a20ed?auto=format&fit=crop&w=1400&q=80",
    "images/products/3d-pu-wall-panels.jpg": "https://images.unsplash.com/photo-1615876235084-4b5f6c0d1b2f?auto=format&fit=crop&w=1200&q=80",
    "images/products/homogeneous-vinyl.jpg": "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=1200",
    "images/products/kitchen-cabinets.jpg": "https://images.unsplash.com/photo-1556912173-46c336c7fd55?auto=format&fit=crop&w=1200&q=80",
}
# alternate fallbacks if first fails
FALLBACKS = {
    "images/products/3d-pu-wall-panels.jpg": "https://images.pexels.com/photos/1571463/pexels-photo-1571463.jpeg?auto=compress&cs=tinysrgb&w=1200",
    "images/services/materials-sourcing.jpg": "https://images.pexels.com/photos/1571453/pexels-photo-1571453.jpeg?auto=compress&cs=tinysrgb&w=1200",
}

UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"

def fetch(url):
    req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept": "image/*"})
    with urllib.request.urlopen(req, timeout=45) as resp:
        data = resp.read()
    if len(data) < 5000:
        raise RuntimeError(f"too small {len(data)}")
    return data

for rel, url in DOWNLOADS.items():
    dest = ROOT / rel
    try:
        data = fetch(url)
        dest.write_bytes(data)
        print(f"OK {rel} ({len(data)})")
    except Exception as e:
        fb = FALLBACKS.get(rel)
        if not fb:
            print(f"FAIL {rel}: {e}")
            continue
        try:
            data = fetch(fb)
            dest.write_bytes(data)
            print(f"OK-FALLBACK {rel} ({len(data)})")
        except Exception as e2:
            print(f"FAIL {rel}: {e2}")
