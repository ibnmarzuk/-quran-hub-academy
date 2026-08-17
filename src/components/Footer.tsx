import React from 'react';
import { Logo } from './Logo';
import { PageRoute } from '../types';
import { Mail, Phone, ExternalLink, ShieldCheck } from 'lucide-react';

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
    { name: 'WhatsApp Channel', url: 'https://whatsapp.com/channel/0029Vb0iSVu2kNFktDl5Ty2w' },
    { name: 'YouTube', url: 'https://youtube.com/@alquranhubtv' },
    { name: 'TikTok', url: 'https://www.tiktok.com/@a_l__q_u_r_a_n__h_u_b' },
    { name: 'Instagram', url: 'https://www.instagram.com/al_quran_hub_01' },
    { name: 'Facebook', url: 'https://www.facebook.com/profile.php?id=61585742612824' },
    { name: 'X', url: 'https://x.com/al_quranhub' },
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
              An online Quran learning academy committed to structured recitation, memorization, Tajweed, Nuru’l Bayan foundation, and Arabic language education.
            </p>
            <div className="inline-flex items-center gap-1.5 bg-brand-gold-500/20 text-brand-gold-400 font-bold px-3 py-1 rounded text-xs border border-brand-gold-500/30">
              <ShieldCheck className="w-4 h-4 text-brand-gold-400" />
              RC Number: 8936505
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

          {/* Column 3: Direct Contact & Social Links */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-brand-gold-400">
              Direct Contact
            </h4>

            <div className="space-y-2.5 text-xs text-brand-cream-200">
              <a 
                href="mailto:alquranhubacademy@gmail.com"
                className="flex items-center gap-2 hover:text-brand-gold-400 transition-colors"
              >
                <Mail className="w-4 h-4 text-brand-gold-400 shrink-0" />
                <span className="break-all">alquranhubacademy@gmail.com</span>
              </a>

              <button
                onClick={() => onOpenWhatsApp("I WANT TO JOIN")}
                className="flex items-center gap-2 text-emerald-400 hover:text-emerald-300 transition-colors"
              >
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                <span className="font-bold">07068222628 (WhatsApp)</span>
              </button>
            </div>

            {/* Social Media Links */}
            <div className="pt-2">
              <span className="text-[11px] font-bold text-brand-gold-400 uppercase tracking-wider block mb-2">
                Official Platforms
              </span>
              <div className="flex flex-wrap gap-2 text-[11px]">
                {socialLinks.map((s) => (
                  <a
                    key={s.name}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-2.5 py-1 rounded bg-brand-brown-800 hover:bg-brand-gold-500 hover:text-brand-brown-900 transition-colors text-brand-cream-200 border border-brand-brown-700"
                  >
                    {s.name}
                  </a>
                ))}
              </div>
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
