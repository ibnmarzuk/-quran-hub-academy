import { MusabaqahEdition, MusabaqahPhoto, MusabaqahPhotoCategory } from '../types';

/**
 * ──────────────────────────────────────────────────────────────────────────────
 * Annual Qur’an Musabaqah Archive
 * To add new photos for any future edition:
 *   1. Drop the image file into `public/assets/musabaqah/`
 *   2. Append a new entry to `MUSABAQAH_PHOTOS` below
 *   3. Add/update edition details in `MUSABAQAH_EDITIONS`
 * The moving marquee gallery, filterable archive grid, and lightbox update automatically.
 * ──────────────────────────────────────────────────────────────────────────────
 */

export const MUSABAQAH_CATEGORY_LABELS: Record<'all' | MusabaqahPhotoCategory, string> = {
  all: 'All Photos',
  recitations: 'Recitations',
  judges: 'Judges & Opening',
  venue: 'Venue & Setup',
  flyer: 'Official Flyer',
};

export const MUSABAQAH_PHOTOS: MusabaqahPhoto[] = [
  {
    id: 'm2026-opening',
    src: '/assets/musabaqah/musabaqah-2026-opening-recitation.jpg',
    alt: 'Qari Ammar Kushimo delivering the opening Qur’an recitation at the 2026 Annual Physical Musabaqah',
    title: 'Opening Qur’an Recitation',
    caption: 'Qari Ammar Kushimo opens the 2026 Annual Physical Qur’an Musabaqah with a heartfelt recitation.',
    category: 'judges',
    edition: '2026',
  },
  {
    id: 'm2026-judges',
    src: '/assets/musabaqah/musabaqah-2026-judges-panel.jpg',
    alt: 'Panel of Judges at the 2026 Annual Physical Qur’an Musabaqah: Sheikh Miftahuddeen Akewushola, Chief Judge Sheikh Murtadoh Katibi, Sheikh Muslim Zubair, and Sheikh Al-Hassan Ali Miqdaad',
    title: 'Distinguished Panel of Judges',
    caption: 'Sheikh Miftahuddeen Akewushola, Chief Judge Sheikh Murtadoh Katibi, Sheikh Muslim Zubair, and Sheikh Al-Hassan Ali Miqdaad.',
    category: 'judges',
    edition: '2026',
  },
  {
    id: 'm2026-30juz-male',
    src: '/assets/musabaqah/musabaqah-2026-30juz-male.jpg',
    alt: 'Male contestant reciting on stage in the 30 Juz full Qur’an category',
    title: '30 Juz Category — Full Qur’an',
    caption: 'Participant reciting from the complete Noble Qur’an during the flagship 30 Juz session.',
    category: 'recitations',
    edition: '2026',
  },
  {
    id: 'm2026-15juz-male',
    src: '/assets/musabaqah/musabaqah-2026-15juz-male.jpg',
    alt: 'Male contestant reciting in the 15 Juz category at the 2026 Musabaqah',
    title: '15 Juz Category (Male)',
    caption: 'Poised recitation in the 15 consecutive Juz category before the panel of judges.',
    category: 'recitations',
    edition: '2026',
  },
  {
    id: 'm2026-15juz-female',
    src: '/assets/musabaqah/musabaqah-2026-15juz-female.jpg',
    alt: 'Female contestant reciting in the 15 Juz category at the 2026 Musabaqah',
    title: '15 Juz Category (Female)',
    caption: 'Female participant showcasing strong memorisation and Tajweed in the 15 Juz category.',
    category: 'recitations',
    edition: '2026',
  },
  {
    id: 'm2026-5juz-male',
    src: '/assets/musabaqah/musabaqah-2026-5juz-male.jpg',
    alt: 'Male contestant reciting in the 5 Juz category at the 2026 Musabaqah',
    title: '5 Juz Category (Male)',
    caption: 'Young reciter competing in the 5 consecutive Juz category in Ilorin.',
    category: 'recitations',
    edition: '2026',
  },
  {
    id: 'm2026-5juz-female',
    src: '/assets/musabaqah/musabaqah-2026-5juz-female.jpg',
    alt: 'Female contestant reciting in the 5 Juz category at the 2026 Musabaqah',
    title: '5 Juz Category (Female)',
    caption: 'Measured recitation during the female 5 consecutive Juz round.',
    category: 'recitations',
    edition: '2026',
  },
  {
    id: 'm2026-stage',
    src: '/assets/musabaqah/musabaqah-2026-stage-setup.jpg',
    alt: 'The recitation stage with the Annual Physical Qur’an Musabaqah banner, 5 Juz marker, and timing indicator lights',
    title: 'Competition Stage & Timing Lights',
    caption: 'The main podium prepared with red and green judge indicator lights and category plaques.',
    category: 'venue',
    edition: '2026',
  },
  {
    id: 'm2026-hall',
    src: '/assets/musabaqah/musabaqah-2026-male-section-hall.jpg',
    alt: 'Seating prepared in the male section of the Islamic Welfare Foundation Mini Hall before guests arrived',
    title: 'Male Section Before Arrival',
    caption: 'IWF Mini Hall, Taiwo Oke, Ilorin — arranged and ready to welcome contestants and guests.',
    category: 'venue',
    edition: '2026',
  },
  {
    id: 'm2026-flyer',
    src: '/assets/musabaqah/musabaqah-2026-flyer.jpg',
    alt: 'Official poster for the Al Quran Hub Annual Physical Qur’an Musabaqah 2026 held on Sunday, 25th October 2026 in Ilorin',
    title: 'Official 2026 Event Flyer',
    caption: 'Theme: “Reviving the Qur’an in the Hearts of the Ummah” — Sunday, 25th October 2026.',
    category: 'flyer',
    edition: '2026',
    portrait: true,
  },
];

export const MUSABAQAH_EDITIONS: MusabaqahEdition[] = [
  {
    year: '2026',
    slug: '2026',
    label: 'Maiden Edition · 2026',
    status: 'Completed',
    theme: 'Reviving the Qur’an in the Hearts of the Ummah',
    date: 'Sunday, 25th October 2026',
    time: '9:00 AM',
    venue: 'Islamic Welfare Foundation (IWF) Mini Hall, Taiwo Oke, Owoniboys Area, Ilorin, Kwara State',
    summary:
      'Our maiden physical Qur’an competition brought together dedicated male and female Huffāz, respected scholars, parents, and community members in Ilorin for a blessed day of memorisation, Tajweed excellence, and fellowship.',
    categories: [
      { name: '5 Juz', detail: 'Any 5 consecutive Juz' },
      { name: '15 Juz', detail: 'Any 15 consecutive Juz' },
      { name: '30 Juz', detail: 'Complete Noble Qur’an' },
    ],
    highlights: [
      'Qur’an memorisation & recitation across male and female sessions',
      'Evaluated by a distinguished four-scholar panel of judges',
      'Recognition, awards, and certificates for outstanding participants',
      'Opening recitation by Qari Ammar Kushimo',
    ],
    judges: [
      { name: 'Sheikh Murtadoh Katibi', role: 'Chief Judge' },
      { name: 'Sheikh Miftahuddeen Akewushola', role: 'Judge' },
      { name: 'Sheikh Muslim Zubair', role: 'Judge' },
      { name: 'Sheikh Al-Hassan Ali Miqdaad', role: 'Judge' },
    ],
    flyer: '/assets/musabaqah/musabaqah-2026-flyer.jpg',
  },
  {
    year: '2027',
    slug: '2027',
    label: 'Next Edition · 2027',
    status: 'Upcoming',
    theme: 'Announcement Coming Soon',
    date: 'October 2027 (Exact date to be announced)',
    time: '9:00 AM',
    venue: 'Ilorin, Kwara State (Venue confirmation pending)',
    summary:
      'Building on the success of our maiden 2026 edition, planning is underway for the 2nd Annual Physical Qur’an Musabaqah. Register your interest to receive registration dates, eligibility rules, sponsorship opportunities, and official updates first.',
    categories: [
      { name: '5 Juz', detail: 'Any 5 consecutive Juz' },
      { name: '15 Juz', detail: 'Any 15 consecutive Juz' },
      { name: '30 Juz', detail: 'Complete Noble Qur’an' },
    ],
    highlights: [
      'Expanded prizes, awards, and participant recognition',
      'Early announcements on our WhatsApp Channel and social media',
      'Sponsorship packages open for venue, awards, and welfare',
      'Full media coverage by AL QURAN HUB TV',
    ],
  },
];

/** Earlier online milestone that paved the way for the physical Musabaqah. */
export const RAMADAN_COMPETITION = {
  title: 'Ramadan Qur’an Competition (1446 AH)',
  participants: '40 Participants',
  description:
    'Before our maiden physical gathering in Ilorin, Al Quran Hub hosted an impactful online Ramadan Qur’an Competition with 40 participants across male and female categories, rewarding outstanding reciters.',
};
