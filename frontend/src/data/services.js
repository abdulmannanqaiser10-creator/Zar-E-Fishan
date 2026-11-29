/**
 * Single source of truth for all Zar-e-Fishan services.
 * Used by Services page, Contact form dropdown, Navbar, Footer and Home sections.
 */
export const services = [
  {
    id: 'pvc-wpc-wall-panels',
    slug: 'pvc-wpc-wall-panels',
    title: 'PVC / WPC Wall Panels',
    shortDescription:
      'Durable PVC and WPC wall panels that deliver a polished feature-wall look with moisture resistance and easy upkeep. Ideal for living rooms, bedrooms, offices and commercial interiors across Karachi.',
    image: '/images/services/pvc-wpc-wall-panels.jpg',
    alt: 'Modern living room with textured PVC and WPC wall panel feature wall',
  },
  {
    id: 'vinyl-flooring',
    slug: 'vinyl-flooring',
    title: 'Vinyl Flooring',
    shortDescription:
      'Comfortable, water-resistant vinyl flooring with realistic wood and stone looks. A practical choice for busy homes and offices that need durability, quiet underfoot feel and simple maintenance.',
    image: '/images/services/vinyl-flooring.jpg',
    alt: 'Elegant room with premium vinyl plank flooring',
  },
  {
    id: 'wood-flooring',
    slug: 'wood-flooring',
    title: 'Wood Flooring',
    shortDescription:
      'Warm, natural wood flooring that brings lasting character to living spaces. Selected for grain, finish and longevity so your floors feel refined under daily use.',
    image: '/images/services/wood-flooring.jpg',
    alt: 'Natural hardwood flooring in a bright residential interior',
  },
  {
    id: 'spc-flooring',
    slug: 'spc-flooring',
    title: 'SPC Flooring',
    shortDescription:
      'Stone-plastic composite flooring built for high-traffic areas. Stable, waterproof and scratch-resistant — suited to kitchens, corridors, shops and family homes.',
    image: '/images/services/spc-flooring.jpg',
    alt: 'SPC vinyl plank flooring installed in a contemporary home',
  },
  {
    id: 'wallpapers',
    slug: 'wallpapers',
    title: 'Wallpapers',
    shortDescription:
      'Premium wallpapers in textures, patterns and calm neutrals that transform plain walls into finished interiors. We help match scale, colour and finish to each room’s light and furniture.',
    image: '/images/services/wallpapers.jpg',
    alt: 'Stylish bedroom wall finished with designer wallpaper',
  },
  {
    id: 'customised-picture-wallpapers',
    slug: 'customised-picture-wallpapers',
    title: 'Customised Picture Wallpapers',
    shortDescription:
      'Bespoke mural and picture wallpapers printed to your space and design brief. Create statement walls for lounges, kids’ rooms, receptions and retail with crisp detailing and professional installation.',
    image: '/images/services/customised-picture-wallpapers.jpg',
    alt: 'Custom mural wallpaper feature wall in a modern interior',
  },
  {
    id: 'window-blinds',
    slug: 'window-blinds',
    title: 'Window Blinds',
    shortDescription:
      'Roller, zebra, vertical and blackout blinds tailored for light control, privacy and a clean window line. Fabrics and mechanisms chosen for Pakistani climate and everyday use.',
    image: '/images/services/window-blinds.jpg',
    alt: 'Living room windows dressed with modern roller blinds',
  },
  {
    id: 'pop-gypsum-false-ceiling',
    slug: 'pop-gypsum-false-ceiling',
    title: 'POP / Gypsum False Ceiling',
    shortDescription:
      'POP and gypsum false ceilings with cove lighting, recessed profiles and clean geometry. Improve acoustics, hide services and give rooms a finished architectural ceiling.',
    image: '/images/services/pop-gypsum-false-ceiling.jpg',
    alt: 'Gypsum false ceiling with cove lighting in a luxury lounge',
  },
  {
    id: 'uv-marble-sheets',
    slug: 'uv-marble-sheets',
    title: 'UV Marble Sheets',
    shortDescription:
      'UV marble sheets that deliver a luxurious marble look with lighter weight and easier installation than natural stone. Suitable for accent walls, bathrooms, kitchens and reception areas.',
    image: '/images/services/uv-marble-sheets.jpg',
    alt: 'Interior accent wall clad in UV marble sheet panels',
  },
  {
    id: 'artificial-grass',
    slug: 'artificial-grass',
    title: 'Artificial Grass',
    shortDescription:
      'Realistic artificial grass for balconies, terraces, kids’ play areas and outdoor lounges. Soft underfoot, low maintenance and green year-round without constant watering.',
    image: '/images/services/artificial-grass.jpg',
    alt: 'Balcony terrace finished with lush artificial grass',
  },
  {
    id: 'customised-wood-works',
    slug: 'customised-wood-works',
    title: 'Customised Wood Works',
    shortDescription:
      'Made-to-measure wood works including wall cladding, shelving, TV units, partitions and joinery details. Designed to fit your layout and finish palette with precise craftsmanship.',
    image: '/images/services/customised-wood-works.jpg',
    alt: 'Custom wooden TV wall unit and shelving in a living room',
  },
  {
    id: 'home-decor',
    slug: 'home-decor',
    title: 'Home Decor',
    shortDescription:
      'Curated finishing touches — mirrors, décor accents, soft furnishings and styling — that complete your interior after construction. Balanced selections that feel personal, not cluttered.',
    image: '/images/services/home-decor.jpg',
    alt: 'Styled living room with premium home décor accessories',
  },
];

export const budgetOptions = [
  'Under PKR 100,000',
  'PKR 100,000 – 300,000',
  'PKR 300,000 – 600,000',
  'PKR 600,000 – 1,000,000',
  'PKR 1,000,000 – 2,500,000',
  'Above PKR 2,500,000',
  'Not sure yet',
];

export const GENERAL_ENQUIRY = 'Not sure yet / General enquiry';

export const getServiceBySlug = (slug) =>
  services.find((s) => s.slug === slug) || null;
