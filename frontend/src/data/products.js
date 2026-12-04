/**
 * Products catalogue for the Products page.
 * Inquiry flow uses WhatsApp via site.whatsapp.
 */
export const productCategories = [
  { id: 'all', label: 'All Products' },
  { id: 'wall-decor', label: 'Wall Decor' },
  { id: 'flooring', label: 'Flooring' },
  { id: 'window-blinds', label: 'Window Blinds' },
  { id: 'wood-work-furniture', label: 'Wood Work & Furniture' },
  { id: 'false-ceiling', label: 'False Ceiling' },
  { id: 'doors', label: 'Doors' },
  { id: 'home-decor', label: 'Home Decor' },
];

export const products = [
  // Wall Decor
  { id: 'pvc-wall-panels', name: 'PVC Wall Panels', category: 'wall-decor', image: '/images/products/pvc-wall-panels.jpg', alt: 'PVC wall panel feature wall in a modern interior' , description: 'Durable PVC panels for feature walls with easy maintenance and modern finishes.'},
  { id: 'wpc-wall-panels', name: 'WPC Wall Panels', category: 'wall-decor', image: '/images/products/wpc-wall-panels.jpg', alt: 'WPC wall panels installed in a living space' , description: 'Wood-plastic composite panels that add warmth and texture to interior walls.'},
  { id: 'uv-marble-sheets', name: 'UV Marble Sheets', category: 'wall-decor', image: '/images/products/uv-marble-sheets.jpg', alt: 'UV marble sheet wall cladding with polished look' , description: 'Polished UV marble sheet cladding for elegant walls and feature surfaces.'},
  { id: 'ps-wall-panels', name: 'PS Wall Panels', category: 'wall-decor', image: '/images/products/ps-wall-panels.jpg', alt: 'Decorative PS wall panels on an interior wall' , description: 'Decorative polystyrene panels for lightweight feature-wall upgrades.'},
  { id: 'wallpapers', name: 'Wallpapers', category: 'wall-decor', image: '/images/products/wallpapers.jpg', alt: 'Stylish wallpaper covering a bedroom wall' , description: 'Stylish wallpaper options to refresh bedrooms, lounges and accent walls.'},
  { id: 'self-adhesive-foamic-stickers', name: 'Self-Adhesive Foamic Stickers', category: 'wall-decor', image: '/images/products/foamic-stickers.jpg', alt: 'Decorative self-adhesive wall stickers and accents' , description: 'Self-adhesive foamic accents for quick decorative wall detailing.'},
  { id: 'french-wall-mouldings', name: 'French Wall Mouldings', category: 'wall-decor', image: '/images/products/french-mouldings.jpg', alt: 'Elegant French-style wall mouldings' , description: 'Classic French-style mouldings for refined wall framing and interiors.'},
  { id: 'pu-flowers', name: 'PU Flowers', category: 'wall-decor', image: '/images/products/pu-flowers.jpg', alt: 'Decorative PU flower accents for interior walls' , description: 'Decorative PU flower accents for feature walls and interior styling.'},
  { id: 'pu-cornice-borders', name: 'PU Cornice / Borders', category: 'wall-decor', image: '/images/products/pu-cornice.jpg', alt: 'PU cornice and border detailing on a ceiling line' , description: 'PU cornice and border profiles for clean ceiling and wall transitions.'},
  { id: '3d-wall-panels', name: '3D Wall Panels', category: 'wall-decor', image: '/images/products/3d-wall-panels.jpg', alt: 'Textured 3D wall panels on a feature wall' , description: 'Dimensional 3D wall panels that create depth on feature walls.'},
  { id: '3d-pu-wall-panels', name: '3D PU Wall Panels', category: 'wall-decor', image: '/images/products/3d-pu-wall-panels.jpg', alt: '3D PU wall panels with dimensional surface detail' , description: 'Premium 3D PU panels with sculpted surface detail for statement walls.'},

  // Flooring
  { id: 'pvc-vinyl-tile-flooring', name: 'PVC Vinyl Tile Flooring', category: 'flooring', image: '/images/products/pvc-vinyl-tile.jpg', alt: 'PVC vinyl tile flooring in a residential room' , description: 'Practical PVC vinyl tile flooring for comfortable everyday living spaces.'},
  { id: 'laminate-wooden-flooring', name: 'Laminate Wooden Flooring', category: 'flooring', image: '/images/products/laminate-wood.jpg', alt: 'Laminate wooden flooring with natural wood grain' , description: 'Laminate wood-look flooring with natural grain character.'},
  { id: 'spc-flooring', name: 'SPC Flooring', category: 'flooring', image: '/images/products/spc-flooring.jpg', alt: 'SPC flooring installed in a contemporary home' , description: 'Rigid SPC flooring suited to busy homes and commercial traffic.'},
  { id: 'wpc-outdoor-deck-flooring', name: 'WPC Outdoor Deck Flooring', category: 'flooring', image: '/images/products/wpc-deck.jpg', alt: 'WPC outdoor deck flooring on a terrace' , description: 'WPC outdoor deck boards for terraces and outdoor lounges.'},
  { id: 'anti-skid-flooring', name: 'Anti-Skid Flooring', category: 'flooring', image: '/images/products/anti-skid.jpg', alt: 'Anti-skid flooring suitable for wet areas' , description: 'Anti-skid flooring surfaces designed for safer wet-area circulation.'},
  { id: 'hygienic-homogeneous-vinyl', name: 'Hygienic Homogeneous Vinyl Flooring', category: 'flooring', image: '/images/products/homogeneous-vinyl.jpg', alt: 'Hygienic homogeneous vinyl flooring surface' , description: 'Homogeneous vinyl flooring for hygienic, easy-clean interiors.'},
  { id: 'gym-flooring', name: 'Gym Flooring', category: 'flooring', image: '/images/products/gym-flooring.jpg', alt: 'Gym flooring in a fitness training area' , description: 'Supportive gym flooring for home fitness and training zones.'},
  { id: 'sports-flooring', name: 'Sports Flooring', category: 'flooring', image: '/images/products/sports-flooring.jpg', alt: 'Sports flooring for active indoor spaces' , description: 'Sports flooring built for active indoor recreation spaces.'},
  { id: 'carpet-tiles', name: 'Carpet Tiles', category: 'flooring', image: '/images/products/carpet-tiles.jpg', alt: 'Carpet tile flooring in a commercial interior' , description: 'Modular carpet tiles for offices and commercial interiors.'},
  { id: 'ceramic-tile-flooring', name: 'Ceramic Tile Flooring', category: 'flooring', image: '/images/products/ceramic-tiles.jpg', alt: 'Ceramic tile flooring with clean grout lines' , description: 'Ceramic tile flooring for durable kitchens, baths and passages.'},
  { id: 'marble-flooring', name: 'Marble Flooring', category: 'flooring', image: '/images/products/marble-flooring.jpg', alt: 'Polished marble flooring in a premium interior' , description: 'Marble flooring for premium residential and commercial finishes.'},

  // Window Blinds
  { id: 'roller-blinds', name: 'Roller Blinds', category: 'window-blinds', image: '/images/products/roller-blinds.jpg', alt: 'Roller blinds fitted on a living room window' , description: 'Clean roller blinds for light control with a minimalist look.'},
  { id: 'roller-blinds-pelmet', name: 'Roller Blinds with Pelmet Cover', category: 'window-blinds', image: '/images/products/roller-pelmet.jpg', alt: 'Roller blinds with pelmet cover for a finished window line' , description: 'Roller blinds with pelmet cover for a finished window line.'},
  { id: 'roman-shangri-la-blinds', name: 'Roman / Shangri-La Blinds', category: 'window-blinds', image: '/images/products/roman-blinds.jpg', alt: 'Roman style blinds controlling soft daylight' , description: 'Soft Roman / Shangri-La blinds for elegant daylight filtering.'},
  { id: 'zebra-blinds', name: 'Zebra Blinds', category: 'window-blinds', image: '/images/products/zebra-blinds.jpg', alt: 'Zebra blinds with alternating sheer and solid bands' , description: 'Zebra blinds with alternating sheer and solid bands for flexible privacy.'},
  { id: 'bamboo-chic-blinds', name: 'Bamboo Chic Blinds', category: 'window-blinds', image: '/images/products/bamboo-blinds.jpg', alt: 'Bamboo chic blinds with a natural textured look' , description: 'Natural bamboo chic blinds with a warm textured appearance.'},
  { id: 'wooden-blinds', name: 'Wooden Blinds', category: 'window-blinds', image: '/images/products/wooden-blinds.jpg', alt: 'Wooden blinds on a residential window' , description: 'Classic wooden blinds for refined residential window treatments.'},
  { id: 'customised-picture-blinds', name: 'Customised Picture Blinds', category: 'window-blinds', image: '/images/products/picture-blinds.jpg', alt: 'Customised picture blinds with printed design' , description: 'Custom picture blinds with printed designs for unique windows.'},

  // Wood Work & Furniture
  { id: 'office-chairs', name: 'Office Chairs', category: 'wood-work-furniture', image: '/images/products/office-chairs.jpg', alt: 'Modern ergonomic office chair' , description: 'Comfortable office chairs for productive workspaces.'},
  { id: 'office-tables', name: 'Office Tables', category: 'wood-work-furniture', image: '/images/products/office-tables.jpg', alt: 'Office table in a professional workspace' , description: 'Practical office tables for desks and collaborative work areas.'},
  { id: 'coffee-tables', name: 'Coffee Tables', category: 'wood-work-furniture', image: '/images/products/coffee-tables.jpg', alt: 'Coffee table in a styled living room' , description: 'Styled coffee tables for living rooms and lounges.'},
  { id: 'dining-tables-chairs', name: 'Dining Tables with Chairs', category: 'wood-work-furniture', image: '/images/products/dining-tables.jpg', alt: 'Dining table with chairs in an elegant dining room' , description: 'Dining tables with chairs for everyday and formal dining.'},
  { id: 'side-tables', name: 'Side Tables', category: 'wood-work-furniture', image: '/images/products/side-tables.jpg', alt: 'Side table next to a sofa in a living room' , description: 'Compact side tables for sofas, bedsides and accent corners.'},
  { id: 'beds', name: 'Beds', category: 'wood-work-furniture', image: '/images/products/beds.jpg', alt: 'Modern bed with clean bedroom styling' , description: 'Beds with clean lines for calm, comfortable bedrooms.'},
  { id: 'wardrobes', name: 'Wardrobes', category: 'wood-work-furniture', image: '/images/products/wardrobes.jpg', alt: 'Built-in wardrobe storage in a bedroom' , description: 'Wardrobe solutions for organised bedroom storage.'},
  { id: 'dressing-tables', name: 'Dressing Tables', category: 'wood-work-furniture', image: '/images/products/dressing-tables.jpg', alt: 'Dressing table with mirror in a bedroom' , description: 'Dressing tables with mirrors for bedroom vanity spaces.'},
  { id: 'kitchen-cabinets', name: 'Kitchen Cabinets', category: 'wood-work-furniture', image: '/images/products/kitchen-cabinets.jpg', alt: 'Kitchen cabinets in a modern kitchen' , description: 'Kitchen cabinets designed for storage, workflow and finish quality.'},
  { id: 'shelves', name: 'Shelves', category: 'wood-work-furniture', image: '/images/products/shelves.jpg', alt: 'Custom shelving unit for display and storage' , description: 'Custom shelves for display, storage and wall organisation.'},
  { id: 'counters', name: 'Counters', category: 'wood-work-furniture', image: '/images/products/counters.jpg', alt: 'Custom counter unit for residential or commercial use' , description: 'Counters for kitchens, retail and service areas.'},

  // False Ceiling
  { id: '2x2-tile-ceiling', name: "2'x2' Tile Ceiling", category: 'false-ceiling', image: '/images/products/tile-ceiling.jpg', alt: '2 by 2 tile ceiling grid in a commercial space' , description: '2x2 tile ceiling systems for offices and commercial rooms.'},
  { id: 'pop-ceiling', name: 'POP Ceiling', category: 'false-ceiling', image: '/images/products/pop-ceiling.jpg', alt: 'POP false ceiling with cove lighting' , description: 'POP false ceilings with soft lighting-ready profiles.'},
  { id: 'pvc-ceiling', name: 'PVC Ceiling', category: 'false-ceiling', image: '/images/products/pvc-ceiling.jpg', alt: 'PVC ceiling panels in a finished room' , description: 'PVC ceiling panels for practical, moisture-friendly rooms.'},
  { id: 'gypsum-board-ceiling', name: 'Gypsum Board Ceiling', category: 'false-ceiling', image: '/images/products/gypsum-ceiling.jpg', alt: 'Gypsum board false ceiling with recessed lighting' , description: 'Gypsum board ceilings for crisp architectural volume.'},

  // Doors
  { id: 'pvc-folding-doors', name: 'PVC Folding Doors', category: 'doors', image: '/images/products/pvc-folding-doors.jpg', alt: 'PVC folding door installed for flexible room division' , description: 'PVC folding doors for flexible room division and space saving.'},

  // Home Decor
  { id: 'artificial-flower-pots', name: 'Artificial Flower Pots', category: 'home-decor', image: '/images/products/flower-pots.jpg', alt: 'Artificial flower pots for interior styling' , description: 'Artificial flower pots for low-maintenance interior styling.'},
  { id: 'artificial-planters', name: 'Artificial Planters', category: 'home-decor', image: '/images/products/planters.jpg', alt: 'Artificial planters used as indoor décor accents' , description: 'Artificial planters that add greenery without daily care.'},
  { id: 'artificial-grass', name: 'Artificial Grass', category: 'home-decor', image: '/images/products/artificial-grass.jpg', alt: 'Artificial grass installed on a terrace or outdoor lounge' , description: 'Artificial grass for terraces, balconies and outdoor lounges.'},
  { id: 'hangings', name: 'Hangings', category: 'home-decor', image: '/images/products/hangings.jpg', alt: 'Decorative wall hangings for home interiors' , description: 'Decorative hangings for wall styling and finishing accents.'},
];

export const getProductById = (id) => products.find((p) => p.id === id) || null;

export const getProductsByCategory = (categoryId) => {
  if (!categoryId || categoryId === 'all') return products;
  return products.filter((p) => p.category === categoryId);
};
