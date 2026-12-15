import React from 'react';
import { ArrowRight, BookOpen, Check, Heart, Mail, Phone, ShieldCheck } from 'lucide-react';
import { SITE } from '../data/site';
import { AcademyFeature } from '../components/AcademyFeature';
import { Link } from '../components/Link';
import { Container, IconTile, PageHero, Section, SectionHeader, WhatsAppButton } from '../components/ui';

const VALUES = [
  {
    icon: BookOpen,
    title: 'Nuru’l Bayan foundation',
    text: 'Beginner readers are guided step by step — from letter shapes and vowels to fluent reading of the Qur’anic text.',
  },
  {
    icon: ShieldCheck,
    title: 'Practical Tajweed',
    text: 'Recitation is practised live in every class so tutors can correct articulation (Makhārij) and elongation rules immediately.',
  },
  {
    icon: Heart,
    title: 'Faith-conscious warmth',
    text: 'A respectful, supportive environment where students are encouraged to learn without anxiety.',
  },
];

const FACTS = ['100% online classes', `Registered · RC ${SITE.rc}`, 'Group & private formats', 'Children & adult friendly'];

export const AboutPage: React.FC = () => (
  <>
    <PageHero
      eyebrow={`Registered · RC ${SITE.rc}`}
      title="About Al Quran Hub"
      description="An established online Qur’anic institution providing accessible, high-quality and authentic education to students of every age and level."
    />

    <Section>
      <Container className="grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="space-y-6 lg:col-span-7">
          <span className="eyebrow">Our purpose &amp; vision</span>
          <h2 className="text-display-md font-medium text-balance">“{SITE.tagline}”</h2>
          <div className="space-y-5 text-[17px] leading-8 text-fg-muted">
            <p>
              Learning the Qur’an is a lifelong journey of devotion and personal growth. Our purpose is to make Qur’anic education clear,
              practical, structured and reachable from the comfort of your home.
            </p>
            <p>
              We build strong foundations through <strong className="text-ink-900">Nuru’l Bayan</strong> for beginner readers, rigorous
              practical <strong className="text-ink-900">Tajweed</strong>, systematic <strong className="text-ink-900">Hifz</strong>, dedicated{' '}
              <strong className="text-ink-900">Murāja’ah</strong> for Huffāz, <strong className="text-ink-900">Arabbiyyah</strong> for
              understanding, and an all-in-one <strong className="text-ink-900">Full Madrasah Package</strong> for children.
            </p>
          </div>
          <ul className="grid gap-3 pt-2 sm:grid-cols-2">
            {FACTS.map((f) => (
              <li key={f} className="flex items-center gap-3 rounded-xl border border-ink-900/10 bg-white px-4 py-3 text-[15px] font-medium text-ink-900">
                <Check className="h-4 w-4 shrink-0 text-ink-600" aria-hidden="true" />
                {f}
              </li>
            ))}
          </ul>
        </div>

        <aside className="on-dark relative h-fit overflow-hidden rounded-3xl bg-ink-900 bg-geometric p-8 shadow-lift sm:p-10 lg:col-span-5">
          <p className="eyebrow">Official details</p>
          <p className="mt-4 font-display text-3xl font-medium text-white">AL QURAN HUB</p>
          <p className="mt-2 text-ink-100/80">Committed to Islamic values, Qur’anic literacy and community growth.</p>

          <dl className="mt-7 divide-y divide-white/10 border-y border-white/10 text-[15px]">
            <div className="flex items-center justify-between gap-4 py-4">
              <dt className="flex items-center gap-2 text-ink-200">
                <Mail className="h-4 w-4 text-gold-300" aria-hidden="true" /> Email
              </dt>
              <dd className="break-all text-right font-medium text-white">{SITE.email}</dd>
            </div>
            <div className="flex items-center justify-between gap-4 py-4">
              <dt className="flex items-center gap-2 text-ink-200">
                <Phone className="h-4 w-4 text-gold-300" aria-hidden="true" /> WhatsApp
              </dt>
              <dd className="font-medium text-white">{SITE.phoneDisplay}</dd>
            </div>
            <div className="flex items-center justify-between gap-4 py-4">
              <dt className="flex items-center gap-2 text-ink-200">
                <ShieldCheck className="h-4 w-4 text-gold-300" aria-hidden="true" /> RC Number
              </dt>
              <dd className="font-medium text-gold-300">{SITE.rc}</dd>
            </div>
          </dl>

          <WhatsAppButton variant="gold" size="lg" message="I WANT TO JOIN" className="mt-7 w-full">
            Chat on WhatsApp
          </WhatsAppButton>
        </aside>
      </Container>
    </Section>

    <AcademyFeature tone="tinted" />

    <Section>
      <Container className="space-y-14">
        <SectionHeader
          align="center"
          eyebrow="Our methodology"
          title="Proven teaching, delivered with care"
          description="Built on established Qur’anic teaching methods to foster accuracy and a genuine love for the Qur’an."
        />
        <div className="grid gap-6 md:grid-cols-3">
          {VALUES.map((v) => (
            <div key={v.title} className="card space-y-4 p-8">
              <IconTile icon={v.icon} />
              <h3 className="text-2xl font-medium">{v.title}</h3>
              <p className="text-[15px] leading-relaxed text-fg-muted">{v.text}</p>
            </div>
          ))}
        </div>
      </Container>
    </Section>

    <Section tone="dark">
      <Container className="relative mx-auto max-w-3xl space-y-7 text-center">
        <span className="eyebrow">Registration ongoing</span>
        <h2 className="text-display-md font-medium text-white text-balance">Start your Qur’an journey today</h2>
        <p className="lede">
          Whether you are beginning your Hifz journey or looking for personalised guidance, we are here to support you.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <WhatsAppButton variant="gold" size="lg" message="READY TO BEGIN">
            Send “READY TO BEGIN”
          </WhatsAppButton>
          <Link to="courses" className="btn btn-outline-light btn-lg">
            Explore programs <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </Link>
        </div>
      </Container>
    </Section>
  </>
);
