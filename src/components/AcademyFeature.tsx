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
        <div className="flex items-center justify-center bg-plaque p-10 sm:p-14 lg:col-span-4">
          <img
            src="/assets/logo-academy.svg"
            alt="Al Quran Hub Academy logo"
            width={387}
            height={312}
            loading="lazy"
            className="h-auto w-full max-w-[260px]"
          />
        </div>
        <div className="space-y-6 p-8 sm:p-12 lg:col-span-8">
          <span className="eyebrow">The learning arm of Al Quran Hub</span>
          <h2 className="text-display-md font-medium text-balance">Al Quran Hub Academy</h2>
          <p className="lede">
            Our online academy delivers structured, live Qur’an education — Qur’an memorization, Murāja’ah, Tajweed, Nuru’l Bayan
            spelling &amp; recitation, Arabic for beginners and a Full Madrasah Package for children.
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
