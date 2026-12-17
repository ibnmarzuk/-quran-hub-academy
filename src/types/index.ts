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

export type PageRoute =
  | 'home'
  | 'about'
  | 'academy'
  | 'courses'
  | 'how-it-works'
  | 'registration'
  | 'contact'
  | 'faq'
  | 'donate'
  | 'privacy'
  | 'terms';
