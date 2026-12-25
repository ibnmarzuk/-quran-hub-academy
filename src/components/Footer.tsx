import React from 'react';
import { ShieldCheck, Mail, Phone } from 'lucide-react';
import { Link } from './Link';
import { Container } from './ui';
import { PageRoute } from '../types';
import { SITE, SOCIALS } from '../data/site';
import { WhatsAppIcon } from './SocialIcons';

const EXPLORE: { label: string; page: PageRoute }[] = [
  { label: 'About Us', page: 'about' },
  { label: 'Academy', page: 'academy' },
  { label: 'Our Programs', page: 'programs' },
  { label: 'Annual Musabaqah', page: 'musabaqah' },
];
const SUPPORT: { label: string; page: PageRoute }[] = [
  { label: 'Support Our Mission', page: 'donate' },
  { label: 'How It Works', page: 'how-it-works' },
  { label: 'Contact Us', page: 'contact' },
  { label: 'FAQ', page: 'faq' },
  { label: 'Privacy Policy', page: 'privacy' },
  { label: 'Terms & Conditions', page: 'terms' },
];

const linkClass = 'inline-flex min-h-[44px] items-center text-[15px] text-ink-200 transition-colors hover:text-gold-300';

export const Footer: React.FC = () => (
  <footer className="on-dark bg-ink-950 text-ink-100">
    <Container className="pt-16 sm:pt-20">
      <div className="grid gap-12 pb-14 lg:grid-cols-12">
        {/* Brand */}
        <div className="space-y-6 lg:col-span-4">
          <Link to="home" aria-label="Al Quran Hub home" className="inline-block rounded-xl">
            {/* Header logo recoloured for the dark footer: gold kept, the dark book and text lightened, no background */}
            <img src="/assets/logo-hub-footer.png" alt="Al Quran Hub" width={332} height={236} className="h-24 w-auto" />
          </Link>
          <p className="max-w-md text-[15px] leading-relaxed text-ink-200">
            {SITE.tagline}. A Qur’an-focused educational, media and outreach organisation. Home of Al Quran Hub Academy,
            the Annual Qur’an Musabaqah and AL QURAN HUB TV.
          </p>
          <p className="inline-flex items-center gap-2 rounded-full bg-white/5 px-4 py-2 text-sm font-medium text-ink-50 ring-1 ring-inset ring-white/10">
            <ShieldCheck className="h-4 w-4 text-gold-300" aria-hidden="true" />
            Registered · RC Number {SITE.rc}
          </p>
        </div>

        {/* Links */}
        <nav aria-label="Footer" className="grid grid-cols-2 gap-8 lg:col-span-4 lg:pl-6">
          <div>
            <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-gold-300">Explore</h2>
            <ul className="mt-3">
              {EXPLORE.map((l) => (
                <li key={l.page}>
                  <Link to={l.page} className={linkClass}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-gold-300">Support</h2>
            <ul className="mt-3">
              {SUPPORT.map((l) => (
                <li key={l.page}>
                  <Link to={l.page} className={linkClass}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </nav>

        {/* Contact */}
        <div className="space-y-5 lg:col-span-4">
          <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-gold-300">Get in touch</h2>
          <ul className="text-[15px]">
            <li>
              <a href={`https://wa.me/${SITE.phoneDigits}`} target="_blank" rel="noopener noreferrer" className={`${linkClass} gap-2.5`}>
                <Phone className="h-4 w-4 text-gold-300" aria-hidden="true" />
                {SITE.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${SITE.email}`} className={`${linkClass} gap-2.5 break-all`}>
                <Mail className="h-4 w-4 shrink-0 text-gold-300" aria-hidden="true" />
                {SITE.email}
              </a>
            </li>
            <li>
              <a href={SITE.registrationUrl} target="_blank" rel="noopener noreferrer" className={`${linkClass} gap-2.5`}>
                <WhatsAppIcon className="h-4 w-4 text-gold-300" />
                Registration link
              </a>
            </li>
          </ul>
          <ul className="flex flex-wrap gap-2 pt-1">
            {SOCIALS.map(({ name, url, icon: Icon }) => (
              <li key={name}>
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={name}
                  title={name}
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-white/5 text-ink-100 ring-1 ring-inset ring-white/10 transition hover:bg-gold-400 hover:text-ink-950"
                >
                  <Icon className="h-[18px] w-[18px]" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="flex flex-col items-center justify-between gap-3 border-t border-white/10 py-6 pb-24 text-sm text-ink-300 sm:flex-row sm:pb-6 sm:pr-20">
        <div>
          <p>© {new Date().getFullYear()} {SITE.name} · RC {SITE.rc}. All rights reserved.</p>
          <p className="text-xs text-ink-400 mt-1">Registered legal entity: {SITE.officialName} (CAC)</p>
        </div>
        <p lang="ar" dir="rtl" className="font-arabic text-lg text-gold-300/90">
          وَرَتِّلِ الْقُرْآنَ تَرْتِيلًا
        </p>
      </div>
    </Container>
  </footer>
);
