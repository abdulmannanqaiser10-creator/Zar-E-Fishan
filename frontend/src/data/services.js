/**
 * Single source of truth for Zar-e-Fishan service offerings.
 * Used by Services page, Contact form, Navbar dropdown and Home sections.
 */
export const services = [
  {
    id: 'custom-residential-interiors',
    slug: 'custom-residential-interiors',
    title: 'Custom Residential Interiors',
    shortDescription:
      'Thoughtfully designed homes with refined finishes, balanced layouts and lasting comfort for everyday living in Karachi.',
    image: '/images/services/residential-interiors.jpg',
    alt: 'Elegant residential living room with premium interior finishes',
  },
  {
    id: 'office-retail-interior-design',
    slug: 'office-retail-interior-design',
    title: 'Office & Retail Interior Design',
    shortDescription:
      'Professional workplaces and retail spaces that express brand clarity, improve flow and create a polished first impression.',
    image: '/images/services/office-retail.jpg',
    alt: 'Modern commercial office interior with wood paneling and clean furniture',
  },
  {
    id: 'premium-materials-sourcing',
    slug: 'premium-materials-sourcing',
    title: 'Premium Materials Sourcing',
    shortDescription:
      'Careful selection of wall panels, flooring, blinds, ceilings and décor materials chosen for quality, durability and visual harmony.',
    image: '/images/services/materials-sourcing.jpg',
    alt: 'Premium interior materials and finishes samples for a renovation project',
  },
  {
    id: 'efficient-space-planning',
    slug: 'efficient-space-planning',
    title: 'Efficient Space Planning',
    shortDescription:
      'Practical spatial planning that improves circulation, light and usability so every room works as well as it looks.',
    image: '/images/services/space-planning.jpg',
    alt: 'Open-plan interior showing clear circulation and balanced furniture layout',
  },
  {
    id: 'streamlined-project-management',
    slug: 'streamlined-project-management',
    title: 'Streamlined Project Management',
    shortDescription:
      'Coordinated timelines, clear communication and on-site supervision to keep your interior project organised from start to finish.',
    image: '/images/services/project-management.jpg',
    alt: 'Interior renovation project in progress with professional workmanship',
  },
  {
    id: 'post-completion-support',
    slug: 'post-completion-support',
    title: 'Post-Completion Support',
    shortDescription:
      'After handover we remain available for guidance, finishing touches and practical support so your space continues to feel complete.',
    image: '/images/services/post-support.jpg',
    alt: 'Finished stylish interior ready for client handover and aftercare',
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

export const howWeWorkSteps = [
  {
    id: 1,
    number: '01',
    title: 'Initial Consultation',
    text: "Understand the client's requirements, preferences, budget, and vision.",
    icon: 'consult',
  },
  {
    id: 2,
    number: '02',
    title: 'Design & Planning',
    text: 'Develop interior concepts, design ideas, and space-planning solutions.',
    icon: 'design',
  },
  {
    id: 3,
    number: '03',
    title: 'Material Selection',
    text: 'Select premium-quality materials, finishes, and products.',
    icon: 'materials',
  },
  {
    id: 4,
    number: '04',
    title: 'Project Execution',
    text: 'Manage the project professionally and ensure quality workmanship.',
    icon: 'execute',
  },
  {
    id: 5,
    number: '05',
    title: 'Final Inspection & Handover',
    text: 'Review the completed project and deliver the final result.',
    icon: 'handover',
  },
  {
    id: 6,
    number: '06',
    title: 'After-Sales Support',
    text: 'Provide post-completion assistance and customer support.',
    icon: 'support',
  },
];
