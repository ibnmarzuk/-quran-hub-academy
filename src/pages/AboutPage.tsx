import React from 'react';
import { ArrowRight, BookOpen, Award, Users, Zap, Heart, Mail, Phone, ShieldCheck } from 'lucide-react';
import { SITE } from '../data/site';
import { Link } from '../components/Link';
import { Container, IconTile, PageHero, Section, SectionHeader, WhatsAppButton } from '../components/ui';

const CORE_VALUES = [
  {
    icon: Heart,
    title: 'Sincerity',
    text: 'We teach with pure intention, focused on serving the Deen.',
  },
  {
    icon: Award,
    title: 'Excellence',
    text: 'We maintain the highest standards in our instruction and administration.',
  },
  {
    icon: BookOpen,
    title: 'Knowledge',
    text: 'We stay current and grounded in authentic Islamic scholarship.',
  },
  {
    icon: ShieldCheck,
    title: 'Integrity',
    text: 'We act honestly and transparently in all our dealings.',
  },
  {
    icon: Zap,
    title: 'Commitment',
    text: 'We are dedicated to your success on this learning journey.',
  },
  {
    icon: Users,
    title: 'Community',
    text: 'We build a supportive, collaborative learning environment.',
  },
];

const FACTS = ['100% online classes', `Registered · RC ${SITE.rc}`, 'Group & private formats', 'Children & adult friendly'];

export const AboutPage: React.FC = () => (
  <>
    <PageHero
      eyebrow={`Registered · RC ${SITE.rc}`}
      title="About Al Quran Hub"
      description="A registered online Quranic institution dedicated to making Islamic education accessible, high-quality, and authentic for students of every age and level."
    />

    <Section>
      <Container className="space-y-16">
        {/* Mission & Vision */}
        <div className="grid gap-12 lg:grid-cols-2">
          <div className="space-y-4">
            <span className="eyebrow">Our Mission</span>
            <h2 className="text-display-md font-medium text-balance">To promote recitation, memorisation and understanding of the Qur\'an</h2>
            <p className="text-lg leading-relaxed text-fg-muted">
              We provide structured, authentic Qur\'anic education through live online classes — making it accessible, practical and rewarding for learners around the world.
            </p>
          </div>

          <div className="space-y-4">
            <span className="eyebrow">Our Vision</span>
            <h2 className="text-display-md font-medium text-balance text-gold-600">{SITE.tagline}</h2>
            <p className="text-lg leading-relaxed text-fg-muted">
              We envision an ummah deeply connected to the Qur\'an — through its words, its meanings, and its spiritual guidance in every aspect of life.
            </p>
          </div>
        </div>

        {/* Key Facts */}
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {FACTS.map((f) => (
            <li key={f} className="flex items-center gap-3 rounded-xl border border-ink-900/10 bg-paper-100 px-4 py-3 text-[15px] font-medium text-ink-900">
              <ShieldCheck className="h-4 w-4 shrink-0 text-gold-600" aria-hidden="true" />
              {f}
            </li>
          ))}
        </ul>
      </Container>
    </Section>

    {/* Core Values */}
    <Section tone="tinted">
      <Container className="space-y-14">
        <div className="space-y-4 text-center">
          <span className="eyebrow">What We Stand For</span>
          <h2 className="text-display-md font-medium text-balance">Our Core Values</h2>
          <p className="lede max-w-2xl mx-auto">
            These six principles guide everything we do — from curriculum design to student care.
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {CORE_VALUES.map((v) => (
            <div key={v.title} className="card space-y-4 p-8">
              <IconTile icon={v.icon} />
              <h3 className="text-xl font-medium">{v.title}</h3>
              <p className="text-[15px] leading-relaxed text-fg-muted">{v.text}</p>
            </div>
          ))}
        </div>
      </Container>
    </Section>

    {/* Contact Info Card */}
    <Section>
      <Container className="grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7"></div>

        <aside className="on-dark relative h-fit overflow-hidden rounded-3xl bg-ink-900 bg-geometric p-8 shadow-lift sm:p-10 lg:col-span-5">
          <p className="eyebrow">Get In Touch</p>
          <p className="mt-4 font-display text-3xl font-medium text-white">AL QURAN HUB</p>
          <p className="mt-2 text-ink-100/80">Registered Institution</p>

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

          <WhatsAppButton variant="gold" size="lg" message="I WANT TO LEARN MORE" className="mt-7 w-full">
            Chat on WhatsApp
          </WhatsAppButton>
        </aside>
      </Container>
    </Section>

    <Section tone="dark">
      <Container className="relative mx-auto max-w-3xl space-y-7 text-center">
        <span className="eyebrow">Ready to start?</span>
        <h2 className="text-display-md font-medium text-white text-balance">Join us on this Qur\'anic journey</h2>
        <p className="lede">
          Explore our programs or reach out directly — we\'re here to help you find the perfect fit.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <WhatsAppButton variant="gold" size="lg" message="I WANT TO ENROL">
            Start on WhatsApp
          </WhatsAppButton>
          <Link to="courses" className="btn btn-outline-light btn-lg">
            View programs <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </Link>
        </div>
      </Container>
    </Section>
  </>
);
