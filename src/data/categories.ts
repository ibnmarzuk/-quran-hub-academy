import { BookOpen, GraduationCap, Languages, Library, Mic2 } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { Course } from '../types';

export const CATEGORY_META: Record<Course['category'], { label: string; filterLabel: string; icon: LucideIcon }> = {
  memorization: { label: 'Memorization', filterLabel: 'Memorization & Murāja’ah', icon: Library },
  recitation: { label: 'Recitation', filterLabel: 'Recitation (Nuru’l Bayan)', icon: BookOpen },
  tajweed: { label: 'Tajweed', filterLabel: 'Tajweed', icon: Mic2 },
  arabic: { label: 'Arabic', filterLabel: 'Arabic Language', icon: Languages },
  children: { label: 'Children’s Madrasah', filterLabel: 'Children’s Madrasah', icon: GraduationCap },
};
