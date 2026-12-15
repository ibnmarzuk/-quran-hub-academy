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
    id: '7RZZZqS_0FQ',
    title: 'Introduction to Tajweed Rules',
    description: 'Learn the fundamentals of Tajweed with our experienced tutors',
  },
  {
    id: 'g-DXYLIYvxE',
    title: 'Qur\'an Memorization Tips & Techniques',
    description: 'Effective methods for memorizing and retaining Qur\'anic verses',
  },
  {
    id: 'U7qZ_B-xNeE',
    title: 'Understanding Arabic Grammar',
    description: 'Foundational Arabic lessons for Qur\'an learners',
  },
  {
    id: 'NqfINryT7qA',
    title: 'Children\'s Islamic Education Program',
    description: 'Overview of our comprehensive Madrasah package for children',
  },
  {
    id: 'cW_7T0R2oNk',
    title: 'Student Testimonials & Success Stories',
    description: 'Hear from our students about their learning journey',
  },
] as const;
