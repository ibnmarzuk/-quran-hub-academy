import React from 'react';
import {
  ArrowRight,
  BookOpen,
  Check,
  MessageSquare,
  RotateCcw,
  ScrollText,
  ShieldCheck,
  User,
  Users,
} from 'lucide-react';
import { Course } from '../types';
import { COURSES } from '../data/courses';
import { SITE } from '../data/site';
import { Link } from '../components/Link';
import { CourseCard } from '../components/CourseCard';
import { FeaturedHifzBanner } from '../components/FeaturedHifzBanner';
import { Badge, Container, IconTile, Section, SectionHeader, WhatsAppButton } from '../components/ui';

// Fees and durations come from the official Al Quran Hub brief.
const PROGRAMS = [
  {
    id: 'group-hifz',
    icon: Users,
    title: 'Group Qur’an Memorisation',
    price: '₦5,000',
    period: '/ month',
    description:
      'Memorise the Qur’an in a structured, supportive group with regular classes, guided memorisation and continuous revision.',
  },
  {
    id: 'individual-hifz',
    icon: User,
    title: 'Individual Qur’an Memorisation',
    price: '₦20,000',
    period: '/ month',
    description:
      'One-on-one memorisation with individual attention, direct corrections and guided progress.',
  },
  {
    id: 'murajaah',
    icon: RotateCcw,
    title: 'Murāja’ah (Revision Classes)',
    price: '₦10,000',
    period: '/ month',
    description:
      'For those who have memorised part or all of the Qur’an. Focused on retention, accuracy, correction and consistency.',
  },
  {
    id: 'spelling-recitation',
    icon: BookOpen,
    title: 'Qur’an Spelling & Recitation Masterclass',
    price: '₦25,000',
    period: '/ month',
    description:
      'For learners who cannot yet read fluently: Arabic letters, pronunciation and reading, building up to proper recitation.',
  },
  {
    id: 'tajweed',
    icon: MessageSquare,
    title: 'Tajweed Programme',
    price: '3 months',
    period: '',
    note: 'New batches announced periodically',
    description:
      'Understand and apply the rules of Tajweed: Makharij al-Huruf, Sifat al-Huruf and other essential rules.',
  },
  {
    id: 'mutun',
    icon: ScrollText,
    title: 'Mutun Memorisation',
    price: '3 months',
    period: '',
    note: 'Registration opening soon',
    comingSoon: true,
    description:
      'Structured memorisation and guided revision of selected classical Islamic texts and poems (Mutun).',
  },
];

const APPROACH = [
  'Structured and organised classes',
  'Qualified and knowledgeable instructors',
  'Regular memorisation and revision',
  'Guided learning and corrections',
  'Practical recitation exercises',
  'Regular assessments',
  'Student progress monitoring',
  'Progress reports for students and parents',
];

// Classes offered by the academy that sit outside the six core programmes above.
const MORE_CLASSES = COURSES.filter((c) => c.id === 'arabbiyyah' || c.id === 'children-madrasah');

export const AcademyPage: React.FC<{ onSelectCourse: (course: Course) => void }> = ({ onSelectCourse }) => (
  <>
    {/* ───────────── Refined Two-Column Academy Hero ───────────── */}
    <section className="on-dark relative overflow-hidden bg-ink-900 bg-geometric py-16 text-ink-50 sm:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-gold-400/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-ink-600/30 blur-3xl"
      />
      <Container className="relative grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="space-y-6 lg:col-span-7">
          <span className="eyebrow">Learn. Memorise. Revise. Grow.</span>
          <h1 className="text-display-lg font-medium text-white text-balance">
            Al Quran Hub Academy
          </h1>
          <p className="lede max-w-2xl">
            The educational arm of Al Quran Hub. Structured live online classes to help you improve your recitation,
            memorise the Qur’an, or revise what you have memorised with qualified tutors.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link to="registration" className="btn btn-gold btn-lg">
              Enrol now
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </Link>
            <WhatsAppButton variant="whatsapp" size="lg" message="WHICH PROGRAMME IS RIGHT FOR ME?">
              Ask on WhatsApp
            </WhatsAppButton>
          </div>
          <p className="inline-flex items-center gap-2 rounded-full bg-white/[0.08] px-4 py-2 text-sm font-medium text-ink-100 ring-1 ring-inset ring-white/15">
            <ShieldCheck className="h-4 w-4 text-gold-300" aria-hidden="true" />
            CAC Registered · RC {SITE.rc}
          </p>
        </div>

        <div className="flex justify-center lg:col-span-5 lg:justify-end">
          <div className="relative w-full max-w-sm rounded-[2rem] border border-gold-300/25 bg-white/[0.06] p-4 shadow-lift backdrop-blur-sm">
            <div className="flex aspect-[4/3] items-center justify-center rounded-[1.5rem] bg-gradient-to-br from-paper-50 via-paper-100 to-gold-200/35 p-8 shadow-inner">
              <img
                src="/assets/logo-academy.svg"
                alt="Al Quran Hub Academy emblem"
                width={400}
                height={300}
                className="h-auto w-full max-w-[260px]"
              />
            </div>
            <p className="mt-3 text-center text-xs font-semibold uppercase tracking-[0.16em] text-gold-300">
              Official Academy Division
            </p>
          </div>
        </div>
      </Container>
    </section>

    <Section className="!pb-0">
      <Container>
        <FeaturedHifzBanner />
      </Container>
    </Section>

    <Section>
      <Container className="space-y-16">
        <SectionHeader
          align="center"
          eyebrow="Programmes & fees"
          title="Choose your programme"
          description="Transparent monthly tuition and structured durations designed for beginners through to Huffāz."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PROGRAMS.map((program) => (
            <article
              key={program.id}
              className={`card flex h-full flex-col gap-6 p-7 sm:p-8 transition duration-300 ${
                program.comingSoon
                  ? 'border-dashed border-ink-900/20 bg-paper-100/80'
                  : 'card-hover hover:border-gold-500/40'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <IconTile icon={program.icon} />
                {program.comingSoon && <Badge tone="gold">Coming soon</Badge>}
              </div>

              <div className="flex-1 space-y-2.5">
                <h3 className="font-display text-xl font-medium text-ink-900">{program.title}</h3>
                <p className="text-[15px] leading-relaxed text-fg-muted">{program.description}</p>
              </div>

              <div className="space-y-4 border-t border-ink-900/10 pt-5">
                <div>
                  <p className="flex items-baseline gap-1.5">
                    <span className="font-display text-2xl font-semibold text-ink-900 tabular-nums">
                      {program.price}
                    </span>
                    {program.period && <span className="text-sm font-medium text-fg-muted">{program.period}</span>}
                  </p>
                  {program.note && <p className="mt-1 text-sm text-fg-muted">{program.note}</p>}
                </div>

                {!program.comingSoon ? (
                  <Link to="registration" className="btn btn-primary w-full">
                    Enrol now
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                ) : (
                  <WhatsAppButton
                    variant="gold"
                    className="w-full"
                    message="PLEASE NOTIFY ME WHEN MUTUN MEMORISATION OPENS."
                  >
                    Notify me when open
                  </WhatsAppButton>
                )}
              </div>
            </article>
          ))}
        </div>

        <div className="border-t border-ink-900/10 pt-16">
          <SectionHeader align="center" eyebrow="Also available" title="Arabic & children’s classes" />
          <div className="mx-auto mt-12 grid max-w-4xl gap-6 md:grid-cols-2">
            {MORE_CLASSES.map((course) => (
              <CourseCard key={course.id} course={course} onSelectCourse={onSelectCourse} />
            ))}
          </div>
        </div>

        <div className="border-t border-ink-900/10 pt-16">
          <SectionHeader
            align="center"
            eyebrow="Our learning approach"
            title="Consistency, guidance and continuous assessment"
          />
          <ul className="mx-auto mt-12 grid max-w-4xl gap-3.5 sm:grid-cols-2">
            {APPROACH.map((item) => (
              <li
                key={item}
                className="flex items-center gap-3 rounded-2xl border border-ink-900/10 bg-white px-5 py-4 text-[15px] font-medium text-ink-900 shadow-soft"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gold-200/45 text-gold-700">
                  <Check className="h-4 w-4" aria-hidden="true" />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </Section>

    <Section tone="dark">
      <Container className="relative mx-auto max-w-3xl space-y-7 text-center">
        <span className="eyebrow">Enrol</span>
        <h2 className="text-display-md font-medium text-white text-balance">Join Al Quran Hub Academy today</h2>
        <p className="lede">Not sure which programme is right for you? Send us a message and we’ll help you choose.</p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <WhatsAppButton variant="gold" size="lg" message="WHICH PROGRAMME IS RIGHT FOR ME?">
            Ask on WhatsApp
          </WhatsAppButton>
          <Link to="registration" className="btn btn-outline-light btn-lg">
            Enrol now <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </Link>
        </div>
      </Container>
    </Section>
  </>
);
