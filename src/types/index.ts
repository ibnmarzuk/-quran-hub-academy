export interface Course {
  id: string;
  title: string;
  subtitle?: string;
  category: 'memorization' | 'recitation' | 'tajweed' | 'arabic' | 'children';
  format: 'Group' | 'Individual' | 'Group & Individual';
  description: string;
  longDescription: string;
  targetAudience: string[];
  features: string[];
  scheduleDetails: string;
  materialsUsed?: string;
  price?: string;
  badge?: string;
  isFeatured?: boolean;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'General' | 'Classes' | 'Registration' | 'Children';
}

export interface Testimonial {
  id: string;
  quote: string;
  studentType: string;
  course: string;
}

export type MusabaqahPhotoCategory = 'recitations' | 'judges' | 'venue' | 'flyer';

export interface MusabaqahPhoto {
  id: string;
  src: string;
  alt: string;
  title: string;
  caption: string;
  category: MusabaqahPhotoCategory;
  edition: string;
  /** Portrait flyers use object-contain or top-aligned framing inside cards */
  portrait?: boolean;
}

export interface MusabaqahJudge {
  name: string;
  role: string;
}

export interface MusabaqahEdition {
  year: string;
  slug: string;
  label: string;
  status: 'Completed' | 'Upcoming';
  theme: string;
  date: string;
  time?: string;
  venue: string;
  summary: string;
  categories: { name: string; detail: string }[];
  highlights: string[];
  judges?: MusabaqahJudge[];
  flyer?: string;
}

export interface WebinarItem {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  date: string;
  time: string;
  platform: string;
  guestsLabel: string;
  guests: string[];
  description: string;
  flyer: string;
  alt: string;
  year: string;
}

export type PageRoute =
  | 'home'
  | 'about'
  | 'academy'
  | 'programs'
  | 'musabaqah'
  | 'how-it-works'
  | 'registration'
  | 'contact'
  | 'faq'
  | 'donate'
  | 'privacy'
  | 'terms';
