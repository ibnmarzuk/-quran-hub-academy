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
  name: 'AL QURAN HUB ACADEMY',
  shortName: 'Al Quran Hub',
  rc: '8936505',
  tagline: 'Raising a generation guided by the Qur’an',
  // International format for display; E.164 digits (no "+") for wa.me links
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
