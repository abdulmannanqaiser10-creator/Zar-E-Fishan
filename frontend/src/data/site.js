import { services } from './services';

export const site = {
  brand: 'ZAR-E-FISHAN',
  brandSuffix: 'INTERIORS',
  tagline: 'Elegance. Built. Forever.',
  phone: '0334-4047997',
  phoneHref: 'tel:03344047997',
  whatsapp: '923344047997',
  facebook: 'https://facebook.com/zarefishan97',
  facebookHandle: 'zarefishan97',
  instagram: 'https://instagram.com/zarefishan97',
  instagramHandle: 'zarefishan97',
  email: 'hello@zarefishan.com',
  addressLines: [
    'Shop # 2, Plot no.46-C,',
    '25th Commercial Street,',
    'Tauheed Commercial Area,',
    'Phase V, DHA, Karachi.',
  ],
  addressOneLine:
    'Shop # 2, Plot no.46-C, 25th Commercial Street, Tauheed Commercial Area, Phase V, DHA, Karachi.',
  mapEmbed:
    'https://www.google.com/maps?q=Shop+%23+2,+Plot+no.46-C,+25th+Commercial+Street,+Tauheed+Commercial+Area,+Phase+V,+DHA,+Karachi&output=embed',
};

/** Navbar Services dropdown — derived from shared services catalogue */
export const navServiceLinks = services.map((service) => ({
  label: service.title,
  to: `/services#${service.slug}`,
}));

export const homeFeatures = [
  { id: 1, label: 'Premium Quality', icon: 'quality' },
  { id: 2, label: 'Innovative Design', icon: 'design' },
  { id: 3, label: 'On-Time Delivery', icon: 'delivery' },
  { id: 4, label: 'Dedicated Support', icon: 'support' },
];

export const aboutPhilosophy = [
  {
    id: 1,
    title: 'Elegance',
    text: 'Refined aesthetics with calm materials, balanced proportions and timeless detailing.',
    icon: 'elegance',
  },
  {
    id: 2,
    title: 'Functionality',
    text: 'Beautiful spaces that work beautifully — planned for comfort, flow and daily living.',
    icon: 'function',
  },
  {
    id: 3,
    title: 'Innovation',
    text: 'Thoughtful ideas and modern finishes that elevate every residential and commercial project.',
    icon: 'innovation',
  },
];

export const designServices = [
  {
    id: 'residential',
    title: 'Residential Design',
    description:
      'Warm, livable homes with refined finishes, thoughtful layouts and lasting comfort.',
    icon: 'home',
  },
  {
    id: 'commercial',
    title: 'Commercial Design',
    description:
      'Polished workplaces and retail interiors that express brand clarity and presence.',
    icon: 'building',
  },
  {
    id: 'space-planning',
    title: 'Space Planning',
    description:
      'Efficient spatial planning that improves flow, light and everyday usability.',
    icon: 'grid',
  },
  {
    id: 'furniture-decor',
    title: 'Furniture & Decor',
    description:
      'Curated furniture, styling and finishing touches that complete every room.',
    icon: 'sofa',
  },
  {
    id: 'renovation',
    title: 'Renovation Services',
    description:
      'Careful renovations that refresh existing spaces with quality materials and craft.',
    icon: 'tools',
  },
  {
    id: 'consultation',
    title: 'Consultation',
    description:
      'Expert guidance on materials, layouts and budgets before your project begins.',
    icon: 'chat',
  },
];

/** Homepage icon bar — highlights from shared services catalogue */
export const iconBarServices = [
  { id: 'pvc-wpc-wall-panels', label: 'Wall Panels', icon: 'panels', hash: 'pvc-wpc-wall-panels' },
  { id: 'vinyl-flooring', label: 'Vinyl Flooring', icon: 'vinyl', hash: 'vinyl-flooring' },
  { id: 'window-blinds', label: 'Window Blinds', icon: 'blinds', hash: 'window-blinds' },
  { id: 'customised-wood-works', label: 'Wood Works', icon: 'wood', hash: 'customised-wood-works' },
  { id: 'pop-gypsum-false-ceiling', label: 'False Ceiling', icon: 'ceiling', hash: 'pop-gypsum-false-ceiling' },
  { id: 'wallpapers', label: 'Wallpapers', icon: 'wallpaper', hash: 'wallpapers' },
  { id: 'home-decor', label: 'Home Decor', icon: 'decor', hash: 'home-decor' },
];

/** Homepage / services featured cards — first 6 from shared catalogue */
export const homeServiceCards = services.slice(0, 6).map((service) => ({
  id: service.slug,
  title: service.title,
  image: service.image,
  alt: service.alt,
}));
