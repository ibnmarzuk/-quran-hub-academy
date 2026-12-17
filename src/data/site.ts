import {
  EmailIcon,
  FacebookIcon,
  InstagramIcon,
  TikTokIcon,
  WhatsAppIcon,
  XTwitterIcon,
  YouTubeIcon,
} from '../components/SocialIcons';

export const SITE = {
  name: 'AL QURAN HUB',
  academyName: 'Al Quran Hub Academy',
  mediaName: 'AL QURAN HUB TV',
  shortName: 'Al Quran Hub',
  officialName: 'A.Q Hub Educational Services Limited',
  rc: '8936505',
  tagline: 'Raising a Generation Guided by the Qur’an',
  established: '19th December 2024',
  founder: 'Abubakr Abdul Raheem',
  phoneDisplay: '+234 706 822 2628',
  phoneLocal: '07068222628',
  phoneDigits: '2347068222628',
  email: 'alquranhubacademy@gmail.com',
  registrationUrl: 'https://wa.link/h4wpj7',
} as const;

export const SOCIALS = [
  { name: 'WhatsApp Channel', handle: 'Official Channel', url: 'https://whatsapp.com/channel/0029Vb0iSVu2kNFktDl5Ty2w', icon: WhatsAppIcon },
  { name: 'YouTube', handle: '@alquranhubtv', url: 'https://youtube.com/@alquranhubtv', icon: YouTubeIcon },
  { name: 'TikTok', handle: '@a_l__q_u_r_a_n__h_u_b', url: 'https://www.tiktok.com/@a_l__q_u_r_a_n__h_u_b', icon: TikTokIcon },
  { name: 'Instagram', handle: '@al_quran_hub_01', url: 'https://www.instagram.com/al_quran_hub_01', icon: InstagramIcon },
  { name: 'Facebook', handle: 'AL QURAN HUB', url: 'https://www.facebook.com/profile.php?id=61585742612824', icon: FacebookIcon },
  { name: 'X', handle: '@al_quranhub', url: 'https://x.com/al_quranhub', icon: XTwitterIcon },
] as const;

export const EMAIL_LINK = { name: 'Email', handle: SITE.email, url: `mailto:${SITE.email}`, icon: EmailIcon } as const;

export const CAROUSEL_ITEMS = [
  {
    id: '1',
    image: '/assets/children_madrasah.png',
    title: 'Full Children Madrasah Package',
    description: 'Complete Islamic education for ages 4-15: Quran, Tajweed, Arabic, and character development',
  },
  {
    id: '2',
    image: '/assets/quran_rehal_hero.png',
    title: 'Quran Memorization (Hifz)',
    description: 'Structured memorization programs with experienced tutors and peer support',
  },
  {
    id: '3',
    image: '/assets/children_madrasah.png',
    title: 'Tajweed Programme',
    description: '3-month programme on the rules of Tajweed — new batches announced periodically',
  },
] as const;

export const YOUTUBE_VIDEOS = [
  {
    id: '7reB-h26WhU',
    title: 'Beautiful Quran Recitation - Muhammad Jibril',
    description: 'Soul-stirring Quranic recitation at the National Musabaqah',
  },
  {
    id: 's_87E9S261M',
    title: 'Ameer Ahmad Al Hawusawi - 60 Hizb Recitation',
    description: 'Complete Quran recitation with Tafsir and various Qirat',
  },
  {
    id: 'cUvi7wJhTgk',
    title: '41st National Quran Musabaqah - Mahmood Bashir',
    description: 'Jigawa State Category 4th - 30 Hizb Competition',
  },
  {
    id: 'uk8DZsALfY8',
    title: '41st National Quran Musabaqah - Habibullah',
    description: 'Osun State Category 3rd - 60 Hizb Competition',
  },
  {
    id: 'jJOAJhA_D8I',
    title: '41st National Quran Musabaqah - Rukayya Aminu',
    description: 'Jigawa State Category 4th - 30 Hizb Excellence',
  },
] as const;
