import React from 'react';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import { SITE } from '../data/site';
import { Link } from './Link';
import { Container, Section } from './ui';

/**
 * Dedicated home for the Academy brand. The rest of the site carries the
 * Al Quran Hub logo; this is where the Al Quran Hub Academy logo lives.
 */
export const AcademyFeature: React.FC<{ tone?: 'plain' | 'tinted' }> = ({ tone = 'plain' }) => (
  <Section tone={tone} id="academy">
    <Container>
      <div className="card grid overflow-hidden lg:grid-cols-12">
        <div className="flex items-center justify-center border-b border-ink-900/10 bg-gradient-to-br from-paper-100 via-gold-200/25 to-paper-100 p-10 sm:p-14 lg:col-span-4 lg:border-b-0 lg:border-r">
          <img
            src="/assets/logo-academy.svg"
            alt="Al Quran Hub Academy logo"
            width={400}
            height={300}
            loading="lazy"
            className="h-auto w-full max-w-[260px] drop-shadow-sm"
          />
        </div>
        <div className="space-y-6 p-8 sm:p-12 lg:col-span-8">
          <span className="eyebrow">The learning arm of Al Quran Hub</span>
          <h2 className="text-display-md font-medium text-balance">Al Quran Hub Academy</h2>
          <p className="lede">
            Live online classes in Qur’an memorisation, Murāja’ah, Tajweed, Nuru’l Bayan spelling &amp; recitation, Arabic for
            beginners, and a Madrasah package for children.
          </p>
          <p className="inline-flex items-center gap-2 rounded-full bg-ink-900/[0.06] px-4 py-2 text-sm font-semibold text-ink-800">
            <ShieldCheck className="h-4 w-4 text-gold-600" aria-hidden="true" />
            Registered · RC Number {SITE.rc}
          </p>
          <div className="flex flex-wrap gap-3 pt-1">
            <Link to="academy" className="btn btn-primary">
              Explore academy programs <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link to="registration" className="btn btn-outline">
              Enrol
            </Link>
          </div>
        </div>
      </div>
    </Container>
  </Section>
);
