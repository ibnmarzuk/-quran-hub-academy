import React from 'react';
import { ArrowRight, BookOpen, Award, Users, Zap, Heart, Mail, Phone, ShieldCheck, GraduationCap, Trophy, Video, Mic } from 'lucide-react';
import { SITE } from '../data/site';
import { Link } from '../components/Link';
import { Container, IconTile, PageHero, Section, SectionHeader, WhatsAppButton } from '../components/ui';

// All copy on this page follows the official Al Quran Hub brief.
const WHAT_WE_DO = [
  { icon: GraduationCap, title: SITE.academyName, text: 'Structured programmes to learn, memorise, revise and improve your recitation of the Qur’an.' },
  { icon: Trophy, title: 'Annual Qur’an Musabaqah', text: 'Our flagship physical competition celebrating excellence in memorisation and recitation.' },
  { icon: Video, title: SITE.mediaName, text: 'Our media division: recitations, reciter interviews and coverage of Qur’anic events.' },
  { icon: Mic, title: 'Webinars & Outreach', text: 'Online webinars, interviews, conferences and community initiatives.' },
];

const CORE_VALUES = [
  { icon: Heart, title: 'Sincerity', text: 'Seeking the pleasure of Allah in our activities and initiatives.' },
  { icon: Award, title: 'Excellence', text: 'Striving for quality and continuous improvement in everything we do.' },
  { icon: BookOpen, title: 'Knowledge', text: 'Promoting authentic learning, understanding and appreciation of the Qur’an.' },
  { icon: ShieldCheck, title: 'Integrity', text: 'Upholding honesty, accountability and transparency.' },
  { icon: Zap, title: 'Commitment', text: 'Remaining dedicated to the continuous promotion of the Noble Qur’an.' },
  { icon: Users, title: 'Community', text: 'Creating opportunities for meaningful participation, collaboration and collective growth.' },
];

const MILESTONES = [
  { when: '19 Dec 2024', title: 'Al Quran Hub established', text: 'Founded to promote the recitation, memorisation, understanding and appreciation of the Qur’an.' },
  { when: 'Ramadan 1446 AH', title: 'Ramadan Qur’an Competition', text: '40 participants across male and female categories, with prizes for outstanding performers.' },
  { when: '2026', title: 'International Qur’an Conferences', text: `${SITE.mediaName} served as media partner at the International Qur’an Conferences in Ibadan and Abuja.` },
  { when: '25 Oct 2026', title: 'Maiden physical Musabaqah', text: 'Held in Ilorin, Kwara State, with 5 Juz, 15 Juz and 30 Juz categories.' },
];

export const AboutPage: React.FC = () => (
  <>
    <PageHero
      eyebrow={`Established ${SITE.established}`}
      title="About Al Quran Hub"
      description="A Qur’an-focused educational, media and outreach organisation committed to promoting the recitation, memorisation, understanding and appreciation of the Noble Qur’an."
    />

    {/* Who we are */}
    <Section>
      <Container className="space-y-14">
        <div className="mx-auto max-w-3xl space-y-5 text-center">
          <span className="eyebrow">Who we are</span>
          <h2 className="text-display-md font-medium text-balance">A platform for learning, memorising, reciting and celebrating the Qur’an</h2>
          <p className="lede">
            Founded on the belief that the Qur’an deserves a central place in our lives and communities, Al Quran Hub creates
            opportunities, especially for children and young people, to build a lasting connection with the Book of Allah.
          </p>
        </div>
        <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {WHAT_WE_DO.map((item) => (
            <div key={item.title} className="space-y-3">
              <IconTile icon={item.icon} />
              <h3 className="text-xl font-medium">{item.title}</h3>
              <p className="text-[15px] leading-relaxed text-fg-muted">{item.text}</p>
            </div>
          ))}
        </div>
      </Container>
    </Section>

    {/* Mission & Vision */}
    <Section tone="tinted">
      <Container className="grid gap-12 lg:grid-cols-2">
        <div className="space-y-4">
          <span className="eyebrow">Our Mission</span>
          <p className="text-xl leading-relaxed text-ink-900">
            To promote the recitation, memorisation, understanding and appreciation of the Noble Qur’an by providing accessible educational
            opportunities, organising impactful programmes and creating platforms that inspire individuals and communities to develop a
            lasting connection with the Book of Allah.
          </p>
        </div>
        <div className="space-y-4">
          <span className="eyebrow">Our Vision</span>
          <p className="text-xl leading-relaxed text-ink-900">
            To raise a generation guided by the Qur’an, equipped with sound knowledge, excellent recitation, strong memorisation and the
            values of the Noble Qur’an, while building a wider community connected through its teachings.
          </p>
        </div>
      </Container>
    </Section>

    {/* Core Values */}
    <Section>
      <Container className="space-y-14">
        <SectionHeader align="center" eyebrow="What we stand for" title="Our core values" />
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

    {/* Milestones */}
    <Section tone="tinted">
      <Container className="space-y-14">
        <SectionHeader align="center" eyebrow="Milestones" title="What we have done so far" />
        <ol className="mx-auto max-w-3xl space-y-8 border-l-2 border-gold-500/40 pl-8">
          {MILESTONES.map((m) => (
            <li key={m.title} className="relative space-y-1.5">
              <span aria-hidden="true" className="absolute -left-[41px] top-1.5 h-4 w-4 rounded-full border-2 border-gold-500 bg-paper-50" />
              <p className="text-sm font-semibold uppercase tracking-[0.12em] text-gold-600">{m.when}</p>
              <h3 className="text-xl font-medium">{m.title}</h3>
              <p className="text-[15px] leading-relaxed text-fg-muted">{m.text}</p>
              {m.title === 'Maiden physical Musabaqah' && (
                <Link
                  to="musabaqah"
                  className="inline-flex items-center gap-1.5 pt-1 text-sm font-semibold text-ink-800 hover:text-gold-700"
                >
                  View Musabaqah photos &amp; gallery
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              )}
            </li>
          ))}
        </ol>
      </Container>
    </Section>

    {/* Founder & legal identity */}
    <Section>
      <Container className="grid gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="space-y-6 lg:col-span-7">
          <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
            <div className="relative shrink-0">
              <div aria-hidden="true" className="absolute -inset-1.5 rounded-full border border-gold-500/45" />
              <img
                src="/assets/founder-abubakr.jpg"
                alt={`${SITE.founder}, Founder of ${SITE.name}`}
                width={400}
                height={400}
                loading="lazy"
                className="relative h-28 w-28 rounded-full object-cover object-top shadow-lift ring-4 ring-white sm:h-32 sm:w-32"
              />
            </div>
            <div className="space-y-1.5">
              <span className="eyebrow">Our founder</span>
              <h2 className="text-display-md font-medium">{SITE.founder}</h2>
              <p className="text-sm font-semibold uppercase tracking-[0.12em] text-fg-muted">Founder, {SITE.name}</p>
            </div>
          </div>
          <p className="text-lg leading-relaxed text-fg-muted">
            {SITE.founder} established Al Quran Hub on {SITE.established} as a platform for Qur’anic education, competitions, media
            engagement and community development. His vision is centred on building a sustainable platform that inspires individuals and
            communities to develop a stronger connection with the Noble Qur’an.
          </p>
        </div>

        <aside className="on-dark relative h-fit overflow-hidden rounded-3xl bg-ink-900 bg-geometric p-8 shadow-lift sm:p-10 lg:col-span-5">
          <p className="eyebrow">Organisational identity</p>
          <p className="mt-4 font-display text-3xl font-medium text-white">{SITE.name}</p>
          <p className="mt-2 text-ink-100/80">Media division: {SITE.mediaName}</p>

          <dl className="mt-7 divide-y divide-white/10 border-y border-white/10 text-[15px]">
            <div className="py-4">
              <dt className="flex items-center gap-2 text-ink-200">
                <ShieldCheck className="h-4 w-4 text-gold-300" aria-hidden="true" /> Registered legal entity
              </dt>
              <dd className="mt-1 font-medium text-white">{SITE.officialName}</dd>
            </div>
            <div className="py-4">
              <dt className="text-ink-200">Registration</dt>
              <dd className="mt-1 font-medium text-white">
                Corporate Affairs Commission (CAC), Nigeria · RC <span className="text-gold-300">{SITE.rc}</span>
              </dd>
            </div>
            <div className="py-4">
              <dt className="flex items-center gap-2 text-ink-200">
                <Mail className="h-4 w-4 text-gold-300" aria-hidden="true" /> Email
              </dt>
              <dd className="mt-1 break-all font-medium text-white">{SITE.email}</dd>
            </div>
            <div className="flex items-center justify-between gap-4 py-4">
              <dt className="flex items-center gap-2 text-ink-200">
                <Phone className="h-4 w-4 text-gold-300" aria-hidden="true" /> WhatsApp
              </dt>
              <dd className="font-medium text-white">{SITE.phoneDisplay}</dd>
            </div>
          </dl>
        </aside>
      </Container>
    </Section>

    <Section tone="dark">
      <Container className="relative mx-auto max-w-3xl space-y-7 text-center">
        <span className="eyebrow">{SITE.tagline}</span>
        <h2 className="text-display-md font-medium text-white text-balance">Get involved</h2>
        <p className="lede">Learn with the Academy, support our work, or reach out to partner with us.</p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <WhatsAppButton variant="gold" size="lg" message="ASSALAMU ALAIKUM, I WOULD LIKE TO LEARN MORE ABOUT AL QURAN HUB.">
            Chat on WhatsApp
          </WhatsAppButton>
          <Link to="academy" className="btn btn-outline-light btn-lg">
            Explore the Academy <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </Link>
        </div>
      </Container>
    </Section>
  </>
);
