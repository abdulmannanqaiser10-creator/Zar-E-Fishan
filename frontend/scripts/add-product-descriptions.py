"""Add short description fields to products.js without inventing prices."""
from pathlib import Path
import re

p = Path(r"D:\Zar-e-fishan\web\frontend\src\data\products.js")
text = p.read_text(encoding="utf-8")

DESCRIPTIONS = {
    "pvc-wall-panels": "Durable PVC panels for feature walls with easy maintenance and modern finishes.",
    "wpc-wall-panels": "Wood-plastic composite panels that add warmth and texture to interior walls.",
    "uv-marble-sheets": "Polished UV marble sheet cladding for elegant walls and feature surfaces.",
    "ps-wall-panels": "Decorative polystyrene panels for lightweight feature-wall upgrades.",
    "wallpapers": "Stylish wallpaper options to refresh bedrooms, lounges and accent walls.",
    "self-adhesive-foamic-stickers": "Self-adhesive foamic accents for quick decorative wall detailing.",
    "french-wall-mouldings": "Classic French-style mouldings for refined wall framing and interiors.",
    "pu-flowers": "Decorative PU flower accents for feature walls and interior styling.",
    "pu-cornice-borders": "PU cornice and border profiles for clean ceiling and wall transitions.",
    "3d-wall-panels": "Dimensional 3D wall panels that create depth on feature walls.",
    "3d-pu-wall-panels": "Premium 3D PU panels with sculpted surface detail for statement walls.",
    "pvc-vinyl-tile-flooring": "Practical PVC vinyl tile flooring for comfortable everyday living spaces.",
    "laminate-wooden-flooring": "Laminate wood-look flooring with natural grain character.",
    "spc-flooring": "Rigid SPC flooring suited to busy homes and commercial traffic.",
    "wpc-outdoor-deck-flooring": "WPC outdoor deck boards for terraces and outdoor lounges.",
    "anti-skid-flooring": "Anti-skid flooring surfaces designed for safer wet-area circulation.",
    "hygienic-homogeneous-vinyl": "Homogeneous vinyl flooring for hygienic, easy-clean interiors.",
    "gym-flooring": "Supportive gym flooring for home fitness and training zones.",
    "sports-flooring": "Sports flooring built for active indoor recreation spaces.",
    "carpet-tiles": "Modular carpet tiles for offices and commercial interiors.",
    "ceramic-tile-flooring": "Ceramic tile flooring for durable kitchens, baths and passages.",
    "marble-flooring": "Marble flooring for premium residential and commercial finishes.",
    "roller-blinds": "Clean roller blinds for light control with a minimalist look.",
    "roller-blinds-pelmet": "Roller blinds with pelmet cover for a finished window line.",
    "roman-shangri-la-blinds": "Soft Roman / Shangri-La blinds for elegant daylight filtering.",
    "zebra-blinds": "Zebra blinds with alternating sheer and solid bands for flexible privacy.",
    "bamboo-chic-blinds": "Natural bamboo chic blinds with a warm textured appearance.",
    "wooden-blinds": "Classic wooden blinds for refined residential window treatments.",
    "customised-picture-blinds": "Custom picture blinds with printed designs for unique windows.",
    "office-chairs": "Comfortable office chairs for productive workspaces.",
    "office-tables": "Practical office tables for desks and collaborative work areas.",
    "coffee-tables": "Styled coffee tables for living rooms and lounges.",
    "dining-tables-chairs": "Dining tables with chairs for everyday and formal dining.",
    "side-tables": "Compact side tables for sofas, bedsides and accent corners.",
    "beds": "Beds with clean lines for calm, comfortable bedrooms.",
    "wardrobes": "Wardrobe solutions for organised bedroom storage.",
    "dressing-tables": "Dressing tables with mirrors for bedroom vanity spaces.",
    "kitchen-cabinets": "Kitchen cabinets designed for storage, workflow and finish quality.",
    "shelves": "Custom shelves for display, storage and wall organisation.",
    "counters": "Counters for kitchens, retail and service areas.",
    "2x2-tile-ceiling": "2x2 tile ceiling systems for offices and commercial rooms.",
    "pop-ceiling": "POP false ceilings with soft lighting-ready profiles.",
    "pvc-ceiling": "PVC ceiling panels for practical, moisture-friendly rooms.",
    "gypsum-board-ceiling": "Gypsum board ceilings for crisp architectural volume.",
    "pvc-folding-doors": "PVC folding doors for flexible room division and space saving.",
    "artificial-flower-pots": "Artificial flower pots for low-maintenance interior styling.",
    "artificial-planters": "Artificial planters that add greenery without daily care.",
    "artificial-grass": "Artificial grass for terraces, balconies and outdoor lounges.",
    "hangings": "Decorative hangings for wall styling and finishing accents.",
}

# Strip existing description lines if present
text = re.sub(r", description: '[^']*'", "", text)

def inject(match):
    full = match.group(0)
    pid = match.group(1)
    desc = DESCRIPTIONS.get(pid)
    if not desc:
        return full
    # insert before closing brace of object
    return full[:-1] + f", description: '{desc}'" + "}"

text2 = re.sub(
    r"\{\s*id:\s*'([^']+)'[^}]*\}",
    inject,
    text,
    flags=re.S,
)

p.write_text(text2, encoding="utf-8")
print("descriptions:", sum(1 for d in DESCRIPTIONS if f"description: '{DESCRIPTIONS[d]}'" in text2))
