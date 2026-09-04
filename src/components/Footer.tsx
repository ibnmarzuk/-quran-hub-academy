import React from 'react';
import { Logo } from './Logo';
import { PageRoute } from '../types';
import { ShieldCheck } from 'lucide-react';
import { 
  WhatsAppIcon, 
  YouTubeIcon, 
  TikTokIcon, 
  InstagramIcon, 
  FacebookIcon, 
  XTwitterIcon, 
  EmailIcon
} from './SocialIcons';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
  onOpenWhatsApp: (customText?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenWhatsApp }) => {
  const handleNavClick = (page: PageRoute) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const socialLinks = [
    { name: 'Email alquranhubacademy@gmail.com', url: 'mailto:alquranhubacademy@gmail.com', icon: EmailIcon },
    { name: 'WhatsApp Direct (07068222628)', url: 'https://wa.link/h4wpj7', icon: WhatsAppIcon },
    { name: 'WhatsApp Channel', url: 'https://whatsapp.com/channel/0029Vb0iSVu2kNFktDl5Ty2w', icon: WhatsAppIcon },
    { name: 'YouTube', url: 'https://youtube.com/@alquranhubtv', icon: YouTubeIcon },
    { name: 'TikTok', url: 'https://www.tiktok.com/@a_l__q_u_r_a_n__h_u_b', icon: TikTokIcon },
    { name: 'Instagram', url: 'https://www.instagram.com/al_quran_hub_01', icon: InstagramIcon },
    { name: 'Facebook', url: 'https://www.facebook.com/profile.php?id=61585742612824', icon: FacebookIcon },
    { name: 'X', url: 'https://x.com/al_quranhub', icon: XTwitterIcon },
  ];

  return (
    <footer className="bg-brand-brown-900 text-brand-cream-100 border-t border-brand-brown-800 pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Human-designed 3-column layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-brand-brown-800">
          
          {/* Column 1: Brand & Identity */}
          <div className="md:col-span-5 space-y-4">
            <Logo variant="dark" />
            <p className="text-brand-cream-300 text-xs sm:text-sm leading-relaxed max-w-sm">
              AL QURAN HUB ACADEMY is an online Quran learning institution dedicated to raising a generation guided by the Qur’an through structured memorization, Tajweed, Murāja’ah, recitation, Arabic, and children’s Islamic education.
            </p>
            <div className="inline-flex items-center gap-1.5 bg-brand-gold-500/20 text-brand-gold-400 font-bold px-3 py-1 rounded-lg text-xs border border-brand-gold-500/30">
              <ShieldCheck className="w-4 h-4 text-brand-gold-400" />
              <span>Official RC Number: 8936505</span>
            </div>
          </div>

          {/* Column 2: Navigation Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-brand-gold-400">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs text-brand-cream-200">
              <li>
                <button onClick={() => handleNavClick('home')} className="hover:text-brand-gold-400 transition-colors">
                  Home
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('about')} className="hover:text-brand-gold-400 transition-colors">
                  About Us
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('courses')} className="hover:text-brand-gold-400 transition-colors">
                  Our Courses
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('how-it-works')} className="hover:text-brand-gold-400 transition-colors">
                  How It Works
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('registration')} className="hover:text-brand-gold-400 transition-colors">
                  Registration
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('contact')} className="hover:text-brand-gold-400 transition-colors">
                  Contact Us
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('faq')} className="hover:text-brand-gold-400 transition-colors">
                  FAQ
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Official Channels & Embedded Logos */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-brand-gold-400">
              Official Channels
            </h4>
            <p className="text-xs text-brand-cream-300">
              Reach out or connect directly across our verified channels:
            </p>

            {/* Social Media Links: Only Logos with Embedded Links */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              {socialLinks.map((s) => {
                const Icon = s.icon;
                return (
                  <a
                    key={s.name}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 rounded-xl bg-brand-brown-800 hover:bg-brand-gold-500 hover:text-brand-brown-950 text-brand-cream-200 border border-brand-brown-700 flex items-center justify-center transition-all hover:scale-110 active:scale-95 shadow-sm group"
                    title={s.name}
                    aria-label={s.name}
                  >
                    <Icon className="w-4 h-4 shrink-0 transition-transform group-hover:scale-110" />
                  </a>
                );
              })}
            </div>
          </div>

        </div>

        {/* Bottom copyright line */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-brand-cream-400">
          <p>© {new Date().getFullYear()} AL QURAN HUB ACADEMY (RC NO: 8936505). All rights reserved.</p>
          <div className="flex items-center gap-4">
            <button onClick={() => handleNavClick('privacy')} className="hover:text-brand-gold-400">
              Privacy Policy
            </button>
            <button onClick={() => handleNavClick('terms')} className="hover:text-brand-gold-400">
              Terms & Conditions
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
