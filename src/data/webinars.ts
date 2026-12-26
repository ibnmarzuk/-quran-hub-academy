import { WebinarItem } from '../types';

/**
 * ──────────────────────────────────────────────────────────────────────────────
 * Webinars & Live Sessions Archive
 * To add a new webinar:
 *   1. Drop the flyer image into `public/assets/webinars/`
 *   2. Prepend a new entry to `WEBINARS` below (newest first)
 * The Our Webinars section on the Programs page updates automatically.
 * ──────────────────────────────────────────────────────────────────────────────
 */

export const WEBINARS: WebinarItem[] = [
  {
    id: 'sisters-webinar-april-2026',
    title: 'One-Day Sisters Webinar',
    subtitle: 'Hidden Sins, Silent Struggles & The Path Back to Allah',
    badge: 'Sisters Webinar',
    date: 'Sunday, April 5, 2026',
    time: '9:00 PM (Nigerian Time)',
    platform: 'Online (WhatsApp Group)',
    guestsLabel: 'Speakers',
    guests: ['Al-Mutasodiqqoh', 'Ummu Nabeelah'],
    description:
      'A heartfelt reminder session for sisters seeking sincerity, renewal, and a path back to Allah.',
    flyer: '/assets/webinars/sisters-webinar-april-2026.jpg',
    alt: 'Flyer for the One-Day Sisters Webinar: Hidden Sins, Silent Struggles & The Path Back to Allah, hosted by Al Quran Hub Educational Services Limited with speakers Al-Mutasodiqqoh and Ummu Nabeelah on Sunday, April 5, 2026 at 9 PM.',
    year: '2026',
  },
  {
    id: 'recite-and-challenge-2025',
    title: 'Recite & Challenge',
    subtitle: 'An engaging Qur’an session on TikTok Live',
    badge: 'Live Session',
    date: 'Sunday, June 29, 2025',
    time: '9:00 PM (Nigerian Time)',
    platform: 'TikTok Live @Quran Hub',
    guestsLabel: 'Special Guest Reciters',
    guests: [
      'Al-Hafidh Sheikh Abdurrahman Hadiyyahtullah',
      'Al-Hafidh Qasim Ayoola (Optimistic Mind)',
      'Al-Hafidh Ahmad Jumare',
      'Al-Hafidha Hameedah bint Abdulkadir',
    ],
    description:
      'An interactive live Qur’an recitation and challenge gathering featuring guest Huffāz.',
    flyer: '/assets/webinars/recite-and-challenge-2025.jpg',
    alt: 'Flyer for Recite & Challenge — an engaging Qur’an session on TikTok Live hosted by Al Quran Hub on Sunday, June 29, 2025 at 9 PM Nigerian time, featuring Al-Hafidh Sheikh Abdurrahman Hadiyyahtullah, Al-Hafidh Qasim Ayoola, Al-Hafidh Ahmad Jumare, and Al-Hafidha Hameedah bint Abdulkadir.',
    year: '2025',
  },
  {
    id: 'voices-of-the-quran-2025',
    title: 'Voices of the Qur’an',
    subtitle: 'A Night of Divine Recitation',
    badge: 'Recitation Night',
    date: 'Sunday, June 8, 2025',
    time: '9:00 PM (Nigerian Time)',
    platform: 'TikTok Live @Quran Hub',
    guestsLabel: 'Special Guest Reciters',
    guests: [
      'Al Haafidh Ahmad Jumare',
      'Al Haafidh Alimi Tesleem Ayomide',
      'Qari Muhammadul Awwal Sulaiman',
      'Khadijah Luqman',
      'Agbaje Firdaws Atinuke',
    ],
    description:
      'An evening dedicated to uplifting Qur’anic recitation from talented Nigerian reciters.',
    flyer: '/assets/webinars/voices-of-the-quran-2025.jpg',
    alt: 'Flyer for Voices of the Qur’an — A Night of Divine Recitation hosted by Al Quran Hub on Sunday, June 8, 2025 at 9 PM Nigerian time on TikTok Live, featuring Al Haafidh Ahmad Jumare, Al Haafidh Alimi Tesleem Ayomide, Qari Muhammadul Awwal Sulaiman, Khadijah Luqman, and Agbaje Firdaws Atinuke.',
    year: '2025',
  },
];
