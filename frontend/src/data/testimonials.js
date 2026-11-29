/**
 * Home page testimonials.
 * Set isSample: false on all items (or remove sample items) when replacing
 * with verified client feedback — the demo note on Home disappears automatically
 * when no testimonial has isSample: true.
 */
export const testimonials = [
  {
    id: 1,
    name: 'Ayesha R.',
    role: 'Homeowner, DHA Karachi',
    quote:
      'Our living room feature wall with PVC panels looks far more polished than paint ever did. The team was clear on timelines and the finish feels premium without being hard to maintain.',
    rating: 5,
    avatar: null,
    initials: 'AR',
    isSample: true,
  },
  {
    id: 2,
    name: 'Bilal H.',
    role: 'Apartment Owner, Clifton',
    quote:
      'We chose SPC flooring for the kitchen and corridor. It handles daily traffic well, looks like wood, and cleaning is straightforward — exactly what we needed for a busy household.',
    rating: 5,
    avatar: null,
    initials: 'BH',
    isSample: true,
  },
  {
    id: 3,
    name: 'Sana M.',
    role: 'Residence Client, Bahria Town',
    quote:
      'The wallpaper selection for our bedroom was thoughtful. They helped us pick a pattern that suits the room size, and installation was neat around edges and switches.',
    rating: 5,
    avatar: null,
    initials: 'SM',
    isSample: true,
  },
  {
    id: 4,
    name: 'Omar K.',
    role: 'Office Manager, PECHS',
    quote:
      'Window blinds across our open-plan office reduced glare without darkening the space. Measurement and fitting were organised, and the fabrics look professional.',
    rating: 5,
    avatar: null,
    initials: 'OK',
    isSample: true,
  },
  {
    id: 5,
    name: 'Fatima N.',
    role: 'Homeowner, Gulshan',
    quote:
      'Our gypsum ceiling with cove lighting changed how the drawing room feels in the evening. Soft light, clean lines, and a finished look we are happy to show guests.',
    rating: 5,
    avatar: null,
    initials: 'FN',
    isSample: true,
  },
  {
    id: 6,
    name: 'Hassan A.',
    role: 'Villa Owner, Karachi',
    quote:
      'From flooring to custom wood work for the TV wall, Zar-e-Fishan kept communication simple. The spaces feel coordinated and practical for how we actually live.',
    rating: 5,
    avatar: null,
    initials: 'HA',
    isSample: true,
  },
];

export const hasSampleTestimonials = testimonials.some((t) => t.isSample);

export const stats = [
  { id: 1, value: 150, suffix: '+', label: 'Projects Completed' },
  { id: 2, value: 12, suffix: '+', label: 'Years of Excellence' },
  { id: 3, value: 98, suffix: '%', label: 'Client Satisfaction' },
  { id: 4, value: 40, suffix: '+', label: 'Design Awards' },
];
