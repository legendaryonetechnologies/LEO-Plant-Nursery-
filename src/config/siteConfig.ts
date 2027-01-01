export const siteConfig = {
  businessName: 'LEO Plant Nursery',
  tagline: 'Commercial plant nursery and garden supplies',
  tamilSubtitle: 'பசுமை வளாகம்',
  demoNotice: 'Fictional business website demo by Legendary One.',
  creator: {
    name: 'Legendary One',
    creditLine: 'Designed by Legendary One — Where Innovation Meets Excellence.',
    url: 'https://www.legendaryone.in',
    logoSrc: './legendary-one-logo.png',
    logoAlt: 'Legendary One logo',
  },
  navLinks: [
    { label: 'Collections', href: '#collections' },
    { label: 'Nursery Tour', href: '#tour' },
    { label: 'Sizes & Pots', href: '#sizing' },
    { label: 'Bulk Enquiry', href: '#bulk' },
    { label: 'Visit Info', href: '#visit' },
    { label: 'FAQ', href: '#faq' },
  ],
  offerings: [
    {
      title: 'Indoor & Outdoor Plants',
      description:
        'Illustrative selection of foliage plants, palms, and structural greens grouped by indoor or outdoor display label.',
    },
    {
      title: 'Flowering Plants',
      description:
        'Seasonal flowering bushes and terrace blooms shown with demo availability labels for garden planning.',
    },
    {
      title: 'Pots & Planters',
      description:
        'Terracotta clay vessels, ribbed stoneware, and practical nursery grow bags sized to pair with listed plants.',
    },
    {
      title: 'Landscaping Supply Enquiries',
      description:
        'Local enquiry flow for landscapers, residential communities, and bulk buyers seeking batch availability.',
    },
  ],
  visitPlaceholders: {
    locationLabel: 'Nursery Address (Placeholder)',
    locationValue: '[Plot / Survey No., Nursery Road, City, Tamil Nadu — PIN Code]',
    hoursLabel: 'Opening Hours (Placeholder)',
    hoursValue: '[e.g., Mon–Sun, 7:30 AM – 6:30 PM — replace with verified hours]',
    phoneLabel: 'Phone / WhatsApp (Placeholder)',
    phoneValue: '[+91 XXXXX XXXXX — configure before enabling click-to-call]',
    emailLabel: 'Email Address (Placeholder)',
    emailValue: '[hello@your-nursery-domain.example — configure for production]',
    directionsNote:
      'Replace these placeholder fields in src/config/siteConfig.ts with verified business details before publishing.',
  },
  serviceInterests: [
    'Indoor & Outdoor Plants',
    'Flowering Plants',
    'Pots & Planters',
    'Bulk / Landscaping Supply',
    'General Nursery Visit',
  ],
  sizeOptions: ['No preference', 'Compact (15–35 cm)', 'Medium (40–75 cm)', 'Tall (85–150 cm+)', 'Mixed batch'],
  heroImage: {
    src: './images/hero-greenhouse.svg',
    alt: 'Sunlit botanical greenhouse walkway illustration with potted tropical foliage plants and terracotta clay planters',
  },
};
