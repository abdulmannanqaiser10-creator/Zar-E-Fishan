/**
 * Shared Zar-e-Fishan projects. Images are original files in /Projects/.
 * Optional fields (location, area, duration) stay hidden when empty.
 */
const IMG = '/Projects';

export const projects = [
  {
    id: 'executive-cabin-makeover',
    slug: 'executive-cabin-makeover',
    title: 'Executive Cabin Makeover',
    category: 'Wall Panels',
    locationType: 'Commercial Interior',
    description:
      'A compact office cabin transformed with vertical wood-look wall panels, a slatted timber ceiling, accent lighting and a cleaner workstation layout. The same footprint now reads as a finished executive space.',
    servicesUsed: ['PVC / WPC Wall Panels', 'Customised Wood Works', 'POP / Gypsum False Ceiling'],
    scope: 'Feature wall, ceiling slats, lighting and cabin fit-out',
    location: '',
    area: '',
    duration: '',
    image: `${IMG}/project1after.jpg`,
    alt: 'Finished executive office cabin with wood wall panels, slatted ceiling and desk',
    objectPosition: 'center top',
    orientation: 'portrait',
    gallery: [`${IMG}/project1after.jpg`],
    featured: true,
  },
  {
    id: 'open-plan-office-fitout',
    slug: 'open-plan-office-fitout',
    title: 'Open-Plan Office Fit-Out',
    category: 'Commercial Interior',
    locationType: 'Commercial Interior',
    description:
      'An unfinished floor plate completed as a working office: grid ceiling, workstation rows, branded column wraps, roller blinds and wood-look wall cladding along the circulation. The result is a practical, coordinated workspace.',
    servicesUsed: ['POP / Gypsum False Ceiling', 'Window Blinds', 'PVC / WPC Wall Panels'],
    scope: 'Ceiling, blinds, wall cladding and workspace layout',
    location: '',
    area: '',
    duration: '',
    image: `${IMG}/project2after.jpg`,
    alt: 'Completed open-plan office with workstations, blinds and ceiling grid',
    objectPosition: 'center top',
    orientation: 'portrait',
    gallery: [`${IMG}/project2after.jpg`],
    featured: true,
  },
  {
    id: 'showroom-slat-wall',
    slug: 'showroom-slat-wall',
    title: 'Showroom Slat Feature Wall',
    category: 'Wall Panels',
    locationType: 'Commercial Interior',
    description:
      'A full-height wood-look slat wall frames a display of posters, with planted accents and marble-look flooring. The elevation is clean, warm and suited to a branded commercial lobby.',
    servicesUsed: ['PVC / WPC Wall Panels', 'Home Decor'],
    scope: 'Feature wall cladding and display styling',
    location: '',
    area: '',
    duration: '',
    image: `${IMG}/image.jpg`,
    alt: 'Commercial showroom with vertical wood slat wall, posters and marble-look floor',
    objectPosition: 'center top',
    orientation: 'portrait',
    gallery: [`${IMG}/image.jpg`],
    featured: true,
  },
  {
    id: 'wood-slat-office-cabin',
    slug: 'wood-slat-office-cabin',
    title: 'Wood Slat Office Cabin',
    category: 'Custom Woodwork',
    locationType: 'Commercial Interior',
    description:
      'An executive cabin finished with continuous wood-look slat panelling, white lockable cabinetry and marble-look flooring. Two views of the same room show the wall, desk run and ceiling grid working together.',
    servicesUsed: ['PVC / WPC Wall Panels', 'Customised Wood Works'],
    scope: 'Wall cladding and cabinetry elevation',
    location: '',
    area: '',
    duration: '',
    image: `${IMG}/project0.jpg`,
    alt: 'Office cabin with wood slat wall, white desk storage and marble-look floor',
    objectPosition: 'center top',
    orientation: 'portrait',
    gallery: [`${IMG}/project0.jpg`, `${IMG}/projects.jpg`],
    featured: false,
  },
  {
    id: 'corporate-reception',
    slug: 'corporate-reception',
    title: 'Corporate Reception Lounge',
    category: 'Commercial Interior',
    locationType: 'Commercial Interior',
    description:
      'A reception desk with ribbed cladding sits in front of a timber backdrop, geometric 3D wall tiles, cove lighting and seating. The space is bright, ordered and designed for a first impression at the entrance.',
    servicesUsed: ['Customised Wood Works', 'PVC / WPC Wall Panels', 'Home Decor'],
    scope: 'Reception desk, feature walls and lounge seating',
    location: '',
    area: '',
    duration: '',
    image: `${IMG}/project6.jpg`,
    alt: 'Corporate reception with timber backdrop, ribbed desk and geometric wall tiles',
    objectPosition: 'center',
    orientation: 'landscape',
    gallery: [`${IMG}/project6.jpg`, `${IMG}/project10.jpg`],
    featured: true,
  },
  {
    id: 'glass-executive-cabin',
    slug: 'glass-executive-cabin',
    title: 'Glass Executive Cabin',
    category: 'Flooring',
    locationType: 'Commercial Interior',
    description:
      'A glazed executive cabin with wood-look plank flooring, linear ceiling lighting and a dark desk suite. The glass partition keeps the office open to the floor while giving a quiet, finished room inside.',
    servicesUsed: ['Wood Flooring', 'POP / Gypsum False Ceiling'],
    scope: 'Flooring, glass cabin and ceiling lighting',
    location: '',
    area: '',
    duration: '',
    image: `${IMG}/project7.jpg`,
    alt: 'Glass-walled executive cabin with wood-look flooring and linear ceiling light',
    objectPosition: 'center top',
    orientation: 'portrait',
    gallery: [`${IMG}/project7.jpg`],
    featured: true,
  },
  {
    id: 'boardroom-suite',
    slug: 'boardroom-suite',
    title: 'Boardroom with Cove Lighting',
    category: 'Ceilings',
    locationType: 'Commercial Interior',
    description:
      'A glazed conference suite and boardroom table sit under a layered gypsum ceiling with cove lighting. Planters in a curved timber planter soften the window line and frame the city view.',
    servicesUsed: ['POP / Gypsum False Ceiling', 'Customised Wood Works'],
    scope: 'False ceiling, glazing line and boardroom finish',
    location: '',
    area: '',
    duration: '',
    image: `${IMG}/project9.jpg`,
    alt: 'Boardroom with cove-lit ceiling, marble table and window planter',
    objectPosition: 'center',
    orientation: 'landscape',
    gallery: [`${IMG}/project9.jpg`, `${IMG}/project8.jpg`],
    featured: true,
  },
  {
    id: 'window-bay-slat-cladding',
    slug: 'window-bay-slat-cladding',
    title: 'Window Bay Slat Cladding',
    category: 'Wall Panels',
    locationType: 'Commercial Interior',
    description:
      'A curved timber-look slat apron wraps the window bay, giving the glazing line a finished base while work continues above. The cladding is a practical, warm detail for commercial interiors.',
    servicesUsed: ['PVC / WPC Wall Panels', 'Customised Wood Works'],
    scope: 'Window-bay cladding',
    location: '',
    area: '',
    duration: '',
    image: `${IMG}/project4.jpg`,
    alt: 'Curved wood-look slat cladding along a commercial window bay',
    objectPosition: 'center',
    orientation: 'landscape',
    gallery: [`${IMG}/project4.jpg`],
    featured: false,
  },
  {
    id: 'gypsum-ceiling-install',
    slug: 'gypsum-ceiling-install',
    title: 'Gypsum Ceiling Installation',
    category: 'Ceilings',
    locationType: 'Commercial Interior',
    description:
      'On-site gypsum ceiling work in a large commercial room: framing, boards and lighting channels going in above a timber-clad window seat. The photograph records the craft of the ceiling before the final paint and lighting.',
    servicesUsed: ['POP / Gypsum False Ceiling'],
    scope: 'False ceiling installation',
    location: '',
    area: '',
    duration: '',
    image: `${IMG}/project3.jpg`,
    alt: 'Team installing a gypsum false ceiling in a commercial interior',
    objectPosition: 'center',
    orientation: 'landscape',
    gallery: [`${IMG}/project3.jpg`, `${IMG}/project5.jpg`],
    featured: false,
  },
];

/** Flat gallery for the Projects page (unique images, finished work only). */
export const projectGallery = (() => {
  const seen = new Set();
  const items = [];
  projects.forEach((project) => {
    const sources = [project.image, ...(project.gallery || [])];
    sources.forEach((src) => {
      if (!src || seen.has(src)) return;
      seen.add(src);
      items.push({
        id: `${project.id}-${items.length}`,
        src,
        alt: project.alt || project.title,
        title: project.title,
      });
    });
  });
  return items;
})();

export const projectCategories = [
  'All',
  ...Array.from(new Set(projects.map((p) => p.category))),
];

export const featuredProjects = projects.filter((p) => p.featured);

export const getProjectBySlug = (slug) =>
  projects.find((p) => p.slug === slug) || null;
