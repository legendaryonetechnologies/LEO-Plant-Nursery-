export type DisplayLabel = 'Indoor' | 'Outdoor' | 'Flowering' | 'Pots & Planters';

export type PlantSize = 'Compact' | 'Medium' | 'Tall';

export type AvailabilityLabel = 'In Nursery' | 'Seasonal Batch' | 'On Request';

export interface CatalogueItem {
  id: string;
  name: string;
  botanicalNote: string;
  displayLabel: DisplayLabel;
  size: PlantSize;
  heightRange: string;
  potSuggestion: string;
  availability: AvailabilityLabel;
  illustrativeRate: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface TourPhoto {
  id: string;
  title: string;
  caption: string;
  tag: string;
  image: string;
  imageAlt: string;
}

export interface SizingGuideRow {
  id: string;
  sizeLabel: PlantSize;
  plantHeight: string;
  potDiameter: string;
  typicalUse: string;
  planterPairings: string[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export type ContactMethod = 'Phone' | 'Email' | 'WhatsApp' | 'In-person visit';

export interface EnquiryFormState {
  name: string;
  contactMethod: ContactMethod;
  contactDetail: string;
  serviceInterest: string;
  preferredSize: string;
  notes: string;
}

export interface SubmittedEnquiryPreview extends EnquiryFormState {
  shortlistedNames: string[];
  createdAt: string;
}
