import type { CatalogueItem, FaqItem, SizingGuideRow, TourPhoto } from '../types';

export const catalogueItems: CatalogueItem[] = [
  {
    id: 'monstera-deliciosa',
    name: 'Monstera Deliciosa',
    botanicalNote: 'Illustrative foliage specimen',
    displayLabel: 'Indoor',
    size: 'Medium',
    heightRange: '55–75 cm',
    potSuggestion: '10" terracotta clay pot',
    availability: 'In Nursery',
    illustrativeRate: '₹650 (demo)',
    description:
      'Broad, fenestrated deep-green foliage suited to bright indoor display corners and shaded verandahs.',
    image: './images/plant-monstera.svg',
    imageAlt: 'Potted Monstera deliciosa plant in a warm matte terracotta clay pot against a cream wall',
  },
  {
    id: 'areca-palm',
    name: 'Areca Palm Cluster',
    botanicalNote: 'Illustrative multi-stem palm',
    displayLabel: 'Indoor',
    size: 'Tall',
    heightRange: '110–145 cm',
    potSuggestion: '12–14" clay or stoneware planter',
    availability: 'In Nursery',
    illustrativeRate: '₹950 (demo)',
    description:
      'Arching feathery fronds forming an airy vertical screen for living rooms, foyers, and covered balconies.',
    image: './images/plant-areca-palm.svg',
    imageAlt: 'Full potted Areca palm with arching green fronds in a tall warm clay planter',
  },
  {
    id: 'ficus-lyrata',
    name: 'Fiddle Leaf Fig',
    botanicalNote: 'Ficus lyrata — illustrative specimen',
    displayLabel: 'Indoor',
    size: 'Tall',
    heightRange: '95–130 cm',
    potSuggestion: '12" ribbed cream stoneware',
    availability: 'Seasonal Batch',
    illustrativeRate: '₹1,450 (demo)',
    description:
      'Sculptural upright form with broad violin-shaped leaves often requested for studio and lobby interiors.',
    image: './images/plant-ficus-lyrata.svg',
    imageAlt: 'Sculptural potted Fiddle Leaf Fig in a ribbed cream stoneware planter',
  },
  {
    id: 'snake-plant',
    name: 'Snake Plant Upright',
    botanicalNote: 'Sansevieria — illustrative entry',
    displayLabel: 'Indoor',
    size: 'Compact',
    heightRange: '28–40 cm',
    potSuggestion: '6" cylindrical terracotta pot',
    availability: 'In Nursery',
    illustrativeRate: '₹280 (demo)',
    description:
      'Structured vertical foliage in a compact footprint, easy to group on desks, shelves, or entry consoles.',
    image: './images/plant-snake-plant.svg',
    imageAlt: 'Architectural potted Snake Plant in a compact cylindrical terracotta pot',
  },
  {
    id: 'peace-lily',
    name: 'Peace Lily',
    botanicalNote: 'Spathiphyllum — illustrative entry',
    displayLabel: 'Flowering',
    size: 'Compact',
    heightRange: '30–45 cm',
    potSuggestion: '7" matte cream ceramic pot',
    availability: 'In Nursery',
    illustrativeRate: '₹390 (demo)',
    description:
      'Glossy dark leaves paired with white spathe blooms, suited to calm tabletop and shaded indoor corners.',
    image: './images/plant-peace-lily.svg',
    imageAlt: 'Potted Peace Lily with glossy dark green leaves and white flowers in a cream ceramic pot',
  },
  {
    id: 'bougainvillea-coral',
    name: 'Bougainvillea Bush',
    botanicalNote: 'Illustrative outdoor climber/shrub',
    displayLabel: 'Outdoor',
    size: 'Tall',
    heightRange: '90–125 cm',
    potSuggestion: '12–14" weathered terracotta pot',
    availability: 'In Nursery',
    illustrativeRate: '₹480 (demo)',
    description:
      'Sun-loving flowering shrub with warm coral-magenta bracts for terraces, boundary walls, and courtyards.',
    image: './images/plant-bougainvillea.svg',
    imageAlt: 'Potted Bougainvillea bush with coral-magenta bracts in a classic terracotta pot',
  },
  {
    id: 'hibiscus-coral',
    name: 'Tropical Hibiscus',
    botanicalNote: 'Illustrative flowering shrub',
    displayLabel: 'Flowering',
    size: 'Medium',
    heightRange: '50–70 cm',
    potSuggestion: '10" rounded clay planter',
    availability: 'Seasonal Batch',
    illustrativeRate: '₹320 (demo)',
    description:
      'Full leafy garden shrub displayed with coral-red blossoms for home courtyards and terrace rows.',
    image: './images/plant-hibiscus.svg',
    imageAlt: 'Potted tropical hibiscus shrub with coral-red blossoms in a rounded terracotta planter',
  },
  {
    id: 'jasmine-malli',
    name: 'Madurai Jasmine (Malli)',
    botanicalNote: 'Jasminum sambac — illustrative entry',
    displayLabel: 'Flowering',
    size: 'Compact',
    heightRange: '25–40 cm',
    potSuggestion: '8" traditional clay pot',
    availability: 'On Request',
    illustrativeRate: '₹220 (demo)',
    description:
      'Compact flowering bush with classic white star-shaped blooms, familiar across South Indian home gardens.',
    image: './images/plant-jasmine.svg',
    imageAlt: 'Compact potted Jasmine flowering bush with delicate white blossoms in a terracotta pot',
  },
  {
    id: 'terracotta-planter-set',
    name: 'Handcrafted Clay Planter',
    botanicalNote: 'Illustrative terracotta series',
    displayLabel: 'Pots & Planters',
    size: 'Medium',
    heightRange: '24–32 cm vessel height',
    potSuggestion: '10" & 12" rim diameters',
    availability: 'In Nursery',
    illustrativeRate: '₹450 (demo)',
    description:
      'Breathable unglazed terracotta pots and ribbed planters finished in warm natural earth tones.',
    image: './images/tour-terracotta-yard.svg',
    imageAlt: 'Display of handcrafted terracotta clay planters and cream stoneware vessels beside a lime-plaster wall',
  },
];

export const tourPhotos: TourPhoto[] = [
  {
    id: 'shade-house',
    title: 'Shade-House Walkway',
    tag: 'Growing Zone 01',
    caption:
      'Illustrative view of raised gravel aisles holding foliage plants, indoor palms, and young ornamental shrubs.',
    image: './images/tour-shade-house.svg',
    imageAlt: 'Serene commercial nursery shade-house aisle with neat rows of young ornamental shrubs and foliage plants',
  },
  {
    id: 'terracotta-yard',
    title: 'Terracotta & Planter Courtyard',
    tag: 'Garden Supplies',
    caption:
      'Handcrafted clay pots, ribbed planters, and matte stoneware vessels grouped by rim diameter for easy pairing.',
    image: './images/tour-terracotta-yard.svg',
    imageAlt: 'Curated outdoor courtyard display of handcrafted terracotta pots and matte cream stoneware vessels',
  },
  {
    id: 'flowering-beds',
    title: 'Sunlit Flowering Beds',
    tag: 'Seasonal Rows',
    caption:
      'Open-air nursery rows showcasing potted bougainvillea, hibiscus, and jasmine prepared for home and terrace enquiries.',
    image: './images/tour-flowering-beds.svg',
    imageAlt: 'Sunlit nursery flowering section with rows of blooming potted bougainvillea, hibiscus, and jasmine',
  },
];

export const sizingGuideRows: SizingGuideRow[] = [
  {
    id: 'compact',
    sizeLabel: 'Compact',
    plantHeight: '15–40 cm',
    potDiameter: '6" – 8" (15–20 cm)',
    typicalUse: 'Tables, window sills, kitchen ledges, and small balcony rails',
    planterPairings: ['Cylindrical terracotta', 'Matte cream ceramic', 'Nursery starter bag'],
  },
  {
    id: 'medium',
    sizeLabel: 'Medium',
    plantHeight: '45–75 cm',
    potDiameter: '10" – 12" (25–30 cm)',
    typicalUse: 'Living room corners, verandah clusters, and terrace borders',
    planterPairings: ['Wide-rim clay pot', 'Ribbed stoneware', 'Grow bag for transplanting'],
  },
  {
    id: 'tall',
    sizeLabel: 'Tall',
    plantHeight: '90–150 cm+',
    potDiameter: '12" – 16" (30–40 cm)',
    typicalUse: 'Entryways, boundary screens, lobby accents, and landscape projects',
    planterPairings: ['Tall tapered planter', 'Heavy outdoor terracotta', 'Bulk landscape polybag'],
  },
];

export const faqItems: FaqItem[] = [
  {
    id: 'demo-nature',
    question: 'Is LEO Plant Nursery a real store where I can place an order?',
    answer:
      'No. This is a fictional business website demo created by Legendary One. All plant entries, display labels, illustrative demo rates, and availability notes are sample content to show how a commercial nursery website can work. Submitting the form only creates a local preview on your device.',
  },
  {
    id: 'shortlist-vs-cart',
    question: 'How is the plant shortlist different from a shopping cart?',
    answer:
      'The shortlist helps a visitor note the plants or planters they want to ask about before filling out an enquiry. There is no checkout, payment gateway, live inventory reservation, or order fulfilment in this demo.',
  },
  {
    id: 'availability-labels',
    question: 'What do the "In Nursery", "Seasonal Batch", and "On Request" labels mean?',
    answer:
      'They are illustrative display labels showing how a nursery can communicate batch readiness. A real business owner would update these labels directly in src/data/catalogue.ts or connect them to verified stock records.',
  },
  {
    id: 'enquiry-details',
    question: 'What information is useful to include in a bulk or landscaping enquiry?',
    answer:
      'Share a name or alias, a preferred contact method, the type of supply you are interested in (for example, indoor plants, flowering shrubs, or terracotta planters), approximate size preferences, and any shortlisted items.',
  },
  {
    id: 'privacy-notice',
    question: 'Is any information I type into the enquiry form sent to a server?',
    answer:
      'No. The form validates your input in the browser and displays a local-only preview summary that you can copy or reset. Nothing is stored externally, transmitted over the network, or sent by email, SMS, or WhatsApp.',
  },
];
