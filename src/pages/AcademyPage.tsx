import React from 'react';
import { ArrowRight, BookOpen, Users, User, RotateCcw, MessageSquare, ScrollText, Check } from 'lucide-react';
import { Course } from '../types';
import { COURSES } from '../data/courses';
import { Link } from '../components/Link';
import { CourseCard } from '../components/CourseCard';
import { FeaturedHifzBanner } from '../components/FeaturedHifzBanner';
import { TajweedMasterclassBanner } from '../components/TajweedMasterclassBanner';
import { Container, IconTile, PageHero, Section, SectionHeader, WhatsAppButton } from '../components/ui';

// Fees and durations come from the official Al Quran Hub brief.
const PROGRAMS = [
  {
    id: 'group-hifz',
    icon: Users,
    title: 'Group Qur’an Memorisation',
    price: '₦5,000 / month',
    description: 'Memorise the Qur’an in a structured, supportive group with regular classes, guided memorisation and continuous revision.',
  },
  {
    id: 'individual-hifz',
    icon: User,
    title: 'Individual Qur’an Memorisation',
    price: '₦20,000 / month',
    description: 'One-on-one memorisation with individual attention, direct corrections and guided progress.',
  },
  {
    id: 'murajaah',
    icon: RotateCcw,
    title: 'Murāja’ah (Revision Classes)',
    price: '₦10,000 / month',
    description: 'For those who have memorised part or all of the Qur’an — focused on retention, accuracy, correction and consistency.',
  },
  {
    id: 'spelling-recitation',
    icon: BookOpen,
    title: 'Qur’an Spelling & Recitation Masterclass',
    price: '₦25,000 / month',
    description: 'For learners who cannot yet read fluently — Arabic letters, pronunciation and reading, building up to proper recitation.',
  },
  {
    id: 'tajweed',
    icon: MessageSquare,
    title: 'Tajweed Programme',
    price: '3 months',
    note: 'New batches announced periodically',
    description: 'Understand and apply the rules of Tajweed — Makharij al-Huruf, Sifat al-Huruf and other essential rules.',
  },
  {
    id: 'mutun',
    icon: ScrollText,
    title: 'Mutun Memorisation',
    price: '3 months',
    note: 'Coming soon',
    comingSoon: true,
    description: 'Structured memorisation and guided revision of selected classical Islamic texts and poems (Mutun).',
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
    <PageHero
      eyebrow="Learn. Memorise. Revise. Grow."
      title="Al Quran Hub Academy"
      description="The educational arm of Al Quran Hub — structured, guided Qur’anic learning to improve your recitation, memorise the Qur’an and strengthen your memorisation."
    >
      <img
        src="/assets/logo-academy.png"
        alt="Al Quran Hub Academy"
        width={387}
        height={312}
        className="h-24 w-auto rounded-xl shadow-sm ring-1 ring-gold-200/40 sm:h-28"
      />
    </PageHero>

    <Section className="!pb-0">
      <Container className="space-y-8">
        <FeaturedHifzBanner />
        <TajweedMasterclassBanner />
      </Container>
    </Section>

    <Section>
      <Container className="space-y-16">
        <SectionHeader align="center" eyebrow="Programmes & fees" title="Choose your programme" />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PROGRAMS.map((program) => (
            <div
              key={program.id}
              className={`card flex flex-col space-y-5 p-8 transition ${
                program.comingSoon ? 'bg-paper-100 opacity-75' : 'hover:shadow-lift'
              }`}
            >
              <IconTile icon={program.icon} />
              <div className="flex-1 space-y-3">
                <h3 className="text-xl font-medium text-ink-900">{program.title}</h3>
                <p className="text-[15px] leading-relaxed text-fg-muted">{program.description}</p>
              </div>

              <div className="border-t border-ink-900/10 pt-5">
                <p className="text-lg font-semibold text-gold-600">{program.price}</p>
                {program.note && <p className="mt-1 text-sm text-fg-muted">{program.note}</p>}
              </div>

              {!program.comingSoon && (
                <Link to="registration" className="btn btn-primary w-full">
                  Enrol now
                </Link>
              )}
            </div>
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
          <ul className="mx-auto mt-12 grid max-w-3xl gap-4 sm:grid-cols-2">
            {APPROACH.map((item) => (
              <li key={item} className="flex items-center gap-3 text-[15px] text-ink-900">
                <Check className="h-5 w-5 shrink-0 text-gold-600" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </Section>

    <Section tone="dark">
      <Container className="relative mx-auto max-w-3xl space-y-7 text-center">
        <span className="eyebrow">Ready to begin?</span>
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
