import React from 'react';
import { CalendarCheck, Check, FileText, Laptop, MessageCircle, Smartphone, Video } from 'lucide-react';
import { SITE } from '../data/site';
import { Container, IconTile, PageHero, Section, SectionHeader, WhatsAppButton } from '../components/ui';

const STEPS = [
  {
    icon: FileText,
    title: 'Choose your program',
    text: 'Explore the programs and choose the path that suits your goals — Qur’an Memorization, Murāja’ah, Tajweed, Spelling & Recitation, Arabbiyyah or the Children’s Madrasah.',
  },
  {
    icon: MessageCircle,
    title: 'Get in touch',
    text: `Reach out on WhatsApp (${SITE.phoneDisplay}) or use the registration link to tell us which program you are interested in.`,
  },
  {
    icon: CalendarCheck,
    title: 'Receive your class information',
    text: 'Our team guides you through registration and shares the details of your class, schedule and onboarding.',
  },
  {
    icon: Video,
    title: 'Begin your learning journey',
    text: 'Once everything is confirmed, join your classes and begin growing with the Qur’an.',
  },
];

const REQUIREMENTS = [
  { icon: Smartphone, text: 'A smartphone, tablet or laptop' },
  { icon: Laptop, text: 'Google Meet, Zoom or the Telegram app' },
  { icon: MessageCircle, text: 'WhatsApp for scheduling and class updates' },
];

export const HowItWorksPage: React.FC = () => (
  <>
    <PageHero
      eyebrow="Simple 4-step process"
      title="How registration works"
      description="Getting started is simple. Registration is handled directly through WhatsApp so your onboarding stays smooth, personal and straightforward."
    />

    <Section>
      <Container className="space-y-12">
        <ol className="grid gap-6 md:grid-cols-2">
          {STEPS.map((s, i) => (
            <li key={s.title} className="card flex gap-6 p-7 sm:p-9">
              <span className="font-display text-5xl font-medium leading-none text-gold-500/70" aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div className="space-y-3">
                <h2 className="text-2xl font-medium">
                  <span className="sr-only">Step {i + 1}: </span>
                  {s.title}
                </h2>
                <p className="text-[15px] leading-relaxed text-fg-muted">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="text-center font-display text-xl italic text-ink-700 sm:text-2xl">
          Simple, guided and designed to help you get started with confidence.
        </p>
      </Container>
    </Section>

    <Section tone="tinted">
      <Container className="grid gap-12 lg:grid-cols-12 lg:items-center">
        <div className="space-y-8 lg:col-span-6">
          <SectionHeader eyebrow="Class setup" title="What you need to get started" description="Joining our virtual classroom takes only everyday devices." />
          <ul className="space-y-3">
            {REQUIREMENTS.map((r) => (
              <li key={r.text} className="flex items-center gap-4 rounded-2xl border border-ink-900/10 bg-white p-4">
                <IconTile icon={r.icon} />
                <span className="text-[17px] font-medium text-ink-900">{r.text}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="on-dark relative space-y-6 overflow-hidden rounded-3xl bg-ink-900 bg-geometric p-8 shadow-lift sm:p-10 lg:col-span-6">
          <div>
            <p className="eyebrow">Class options</p>
            <h2 className="mt-3 text-3xl font-medium text-white">Flexible scheduling</h2>
          </div>
          <ul className="space-y-3">
            {[
              { t: 'Group classes', d: '3 sessions weekly in small groups of up to 20 students.' },
              { t: 'Private 1-on-1 classes', d: 'A customised schedule fitted around your availability.' },
            ].map((o) => (
              <li key={o.t} className="flex items-start gap-4 rounded-2xl bg-white/[0.06] p-5 ring-1 ring-inset ring-white/10">
                <Check className="mt-1 h-5 w-5 shrink-0 text-gold-300" aria-hidden="true" />
                <div>
                  <p className="text-lg font-semibold text-white">{o.t}</p>
                  <p className="mt-1 text-[15px] text-ink-100/80">{o.d}</p>
                </div>
              </li>
            ))}
          </ul>
          <WhatsAppButton variant="gold" size="lg" message="READY TO BEGIN" className="w-full">
            Send “READY TO BEGIN”
          </WhatsAppButton>
        </div>
      </Container>
    </Section>
  </>
);
