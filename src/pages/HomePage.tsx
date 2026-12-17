import React from 'react';
import {
  ArrowRight,
  GraduationCap,
  Mic,
  Trophy,
  Check,
  HelpCircle,
  MessageCircle,
  ShieldCheck,
  UserCheck,
  Users,
  Video,
} from 'lucide-react';
import { Course } from '../types';
import { COURSES } from '../data/courses';
import { SITE, YOUTUBE_VIDEOS, CAROUSEL_ITEMS } from '../data/site';
import { CourseCard } from '../components/CourseCard';
import { AcademyFeature } from '../components/AcademyFeature';
import { FeaturedHifzBanner } from '../components/FeaturedHifzBanner';
import { Carousel } from '../components/Carousel';
import { Link } from '../components/Link';
import { Arabic, Badge, Container, IconTile, Section, SectionHeader, WhatsAppButton } from '../components/ui';

interface HomePageProps {
  onSelectCourse: (course: Course) => void;
}

// What Al Quran Hub does, per the official brief.
const PILLARS = [
  {
    icon: GraduationCap,
    title: 'Al Quran Hub Academy',
    text: 'Structured programmes to learn, memorise, revise and improve your recitation of the Qur’an.',
  },
  {
    icon: Trophy,
    title: 'Annual Qur’an Musabaqah',
    text: 'Our flagship physical competition — the maiden edition was held in Ilorin on 25th October 2026.',
  },
  {
    icon: Video,
    title: 'AL QURAN HUB TV',
    text: 'Our media division — recitations, reciter interviews and coverage of Qur’anic events.',
  },
  {
    icon: Mic,
    title: 'Webinars & outreach',
    text: 'Online webinars, interviews, conferences and community initiatives.',
  },
];

const STEPS = [
  { title: 'Choose your program', text: 'Explore the programs and pick the path that fits your goals.' },
  { title: 'Get in touch', text: 'Message us on WhatsApp or use the registration link.' },
  { title: 'Receive class details', text: 'We share schedules, meeting links and learning materials.' },
  { title: 'Begin learning', text: 'Join live sessions, recite with your tutor and grow with consistency.' },
];

const MADRASAH_POINTS = ['Qur’an recitation & Hifz', 'Adhkār & supplications', 'Tarbiyyah & character', 'Arabbiyyah & Nuru’l Bayan'];

export const HomePage: React.FC<HomePageProps> = ({ onSelectCourse }) => (
  <>
    {/* ───────────── Hero ───────────── */}
    <div className="relative overflow-hidden bg-paper-50">
      <div aria-hidden="true" className="absolute inset-0 bg-geometric-light [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
      <Container className="relative grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-12 lg:gap-8 lg:py-24">
        <div className="animate-fade-up space-y-8 lg:col-span-7">
          <div className="space-y-5">
            <Arabic className="text-left text-2xl text-gold-600 sm:text-3xl">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</Arabic>
            <h1 className="text-display-xl font-medium text-balance">
              Learn the Qur’an.
              <span className="block italic text-ink-600">Strengthen your recitation.</span>
              Grow with guidance.
            </h1>
          </div>

          <p className="lede max-w-xl">
            Al Quran Hub is a Qur’an-focused educational, media and outreach organisation — home of Al Quran Hub Academy, the Annual
            Qur’an Musabaqah and AL QURAN HUB TV.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <Link to="registration" className="btn btn-primary btn-lg">
              Start your Qur’an journey
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </Link>
            <Link to="academy" className="btn btn-outline btn-lg">
              Explore programs
            </Link>
          </div>

          <figure className="max-w-md border-l-2 border-gold-500 pl-5">
            <Arabic className="text-left text-2xl text-ink-900">وَرَتِّلِ الْقُرْآنَ تَرْتِيلًا</Arabic>
            <figcaption className="mt-1 text-sm text-fg-muted">
              “…and recite the Qur’an with measured recitation.” — Surah Al-Muzzammil 73:4
            </figcaption>
          </figure>
        </div>

        <div className="relative mx-auto w-full max-w-md animate-fade-up [animation-delay:120ms] lg:col-span-5 lg:max-w-none">
          <div aria-hidden="true" className="absolute -inset-3 arch border border-gold-500/40" />
          <img
            src="/assets/quran_rehal_hero.png"
            alt="An open Qur’an resting on a carved wooden rehal beside amber prayer beads"
            width={1024}
            height={1024}
            className="arch relative aspect-[4/5] w-full object-cover shadow-lift"
          />
          <div className="absolute -bottom-5 left-4 right-4 rounded-2xl bg-white p-4 shadow-lift sm:left-8 sm:right-8">
            <div className="flex items-center gap-3">
              <IconTile icon={UserCheck} />
              <div>
                <p className="text-[15px] font-semibold text-ink-900">Real-time tutor correction</p>
                <p className="text-sm text-fg-muted">Group classes capped at 20 students</p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </div>

    {/* ───────────── Featured Carousel ───────────── */}
    <Section>
      <Container>
        <Carousel items={CAROUSEL_ITEMS as any} autoPlay={true} interval={6000} />
      </Container>
    </Section>

    {/* ───────────── Trust strip ───────────── */}
    <div className="border-y border-ink-900/10 bg-paper-100">
      <Container>
        <dl className="grid grid-cols-2 divide-ink-900/10 py-8 lg:grid-cols-4 lg:divide-x">
          {[
            { k: '2024', v: 'Established' },
            { k: '6', v: 'Academy programmes' },
            { k: '40', v: 'Ramadan competition participants' },
            { k: SITE.rc, v: 'Registered · RC Number' },
          ].map((s) => (
            <div key={s.v} className="px-4 py-3 text-center sm:px-8">
              <dt className="sr-only">{s.v}</dt>
              <dd className="font-display text-4xl font-medium text-ink-800">{s.k}</dd>
              <dd className="mt-1 text-sm text-fg-muted" aria-hidden="true">
                {s.v}
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </div>

    {/* ───────────── Why us ───────────── */}
    <Section>
      <Container className="space-y-14">
        <SectionHeader
          eyebrow="What we do"
          title="Raising a generation guided by the Qur’an"
          description="Making the Qur’an accessible, engaging and an integral part of everyday life — through education, competitions and media."
          action={
            <Link to="about" className="group inline-flex items-center gap-2 font-semibold text-ink-800 hover:text-ink-600">
              About Al Quran Hub <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
          }
        />
        <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((p) => (
            <div key={p.title} className="space-y-4">
              <IconTile icon={p.icon} />
              <h3 className="text-xl font-medium">{p.title}</h3>
              <p className="text-[15px] leading-relaxed text-fg-muted">{p.text}</p>
            </div>
          ))}
        </div>
      </Container>
    </Section>

    {/* ───────────── Academy ───────────── */}
    <AcademyFeature tone="tinted" />

    {/* ───────────── Programs ───────────── */}
    <Section>
      <Container className="space-y-12">
        <SectionHeader
          eyebrow="Academy curriculum"
          title="Our core online programs"
          description="From Arabic phonetics to complete memorization and Tajweed mastery — structured courses for every age and level."
          action={
            <Link to="academy" className="btn btn-primary">
              View all programs <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          }
        />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {COURSES.slice(0, 3).map((course) => (
            <CourseCard key={course.id} course={course} onSelectCourse={onSelectCourse} />
          ))}
        </div>
      </Container>
    </Section>

    {/* ───────────── Featured batch ───────────── */}
    <Section tone="tinted">
      <Container>
        <FeaturedHifzBanner />
      </Container>
    </Section>

    {/* ───────────── How it works ───────────── */}
    <Section>
      <Container className="space-y-14">
        <SectionHeader
          eyebrow="Simple 4-step process"
          title="How registration works"
          description="Registration is handled directly on WhatsApp, so onboarding stays personal and quick."
          action={
            <Link to="how-it-works" className="group inline-flex items-center gap-2 font-semibold text-ink-800 hover:text-ink-600">
              Read the full guide <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
          }
        />
        <ol className="relative grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          <div aria-hidden="true" className="absolute left-0 right-0 top-6 hidden h-px bg-gradient-to-r from-transparent via-gold-500/50 to-transparent lg:block" />
          {STEPS.map((s, i) => (
            <li key={s.title} className="relative space-y-4">
              <span className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border border-gold-500/50 bg-paper-100 font-display text-xl font-semibold text-ink-800">
                {i + 1}
              </span>
              <h3 className="text-xl font-medium">{s.title}</h3>
              <p className="text-[15px] leading-relaxed text-fg-muted">{s.text}</p>
            </li>
          ))}
        </ol>
      </Container>
    </Section>

    {/* ───────────── Featured YouTube videos ───────────── */}
    <Section>
      <Container>
        <SectionHeader
          eyebrow="AL QURAN HUB TV"
          title="Recitations from our media division"
          description="Showcasing talented reciters and Qur’an competitions from across Nigeria."
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {YOUTUBE_VIDEOS.slice(0, 5).map((video) => (
            <a
              key={video.id}
              href={`https://www.youtube.com/watch?v=${video.id}`}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative overflow-hidden rounded-2xl bg-ink-900 transition hover:shadow-lift"
            >
              <img
                src={`https://img.youtube.com/vi/${video.id}/hqdefault.jpg`}
                alt={video.title}
                loading="lazy"
                className="aspect-video w-full object-cover transition group-hover:scale-105"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 transition group-hover:opacity-100">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white">
                  <svg className="h-7 w-7 text-red-600" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
              </div>
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 to-transparent p-4">
                <h3 className="font-semibold text-white">{video.title}</h3>
                <p className="text-sm text-ink-100/80">{video.description}</p>
              </div>
            </a>
          ))}
        </div>
        <div className="mt-8 text-center">
          <a
            href="https://youtube.com/@alquranhubtv"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-semibold text-ink-800 hover:text-ink-600"
          >
            <Video className="h-5 w-5" aria-hidden="true" />
            Visit our YouTube channel
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </Container>
    </Section>

    {/* ───────────── Children's madrasah ───────────── */}
    <Section tone="tinted">
      <Container className="grid items-center gap-12 lg:grid-cols-12">
        <div className="relative lg:col-span-5">
          <img
            src="/assets/children_madrasah.png"
            alt="Children studying the Qur’an and Islamic values"
            width={1024}
            height={1024}
            loading="lazy"
            className="aspect-square w-full rounded-3xl object-cover shadow-lift"
          />
        </div>
        <div className="space-y-6 lg:col-span-7">
          <Badge tone="gold">Ages 4–15</Badge>
          <h2 className="text-display-md font-medium text-balance">A complete Madrasah package for your children</h2>
          <p className="lede">
            Nurture your child’s faith, character and recitation in a warm, encouraging online classroom with patient, kid-friendly tutors.
          </p>
          <ul className="grid gap-3 sm:grid-cols-2">
            {MADRASAH_POINTS.map((p) => (
              <li key={p} className="flex items-center gap-3 rounded-xl border border-ink-900/10 bg-white px-4 py-3 text-[15px] font-medium text-ink-900">
                <Check className="h-4 w-4 shrink-0 text-ink-600" aria-hidden="true" />
                {p}
              </li>
            ))}
          </ul>
          <WhatsAppButton message="I WANT TO REGISTER MY CHILD FOR THE FULL MADRASAH PACKAGE" size="lg">
            Register your child
          </WhatsAppButton>
        </div>
      </Container>
    </Section>

    {/* ───────────── FAQ teaser ───────────── */}
    <Container className="pb-4">
      <div className="flex flex-col items-start justify-between gap-6 card rounded-3xl p-8 sm:flex-row sm:items-center sm:p-10">
        <div className="flex items-start gap-5">
          <IconTile icon={HelpCircle} />
          <div>
            <h2 className="text-2xl font-medium">Questions about tuition, timing or 1-on-1 classes?</h2>
            <p className="mt-1 text-fg-muted">Our FAQ covers enrolment, requirements and class administration.</p>
          </div>
        </div>
        <Link to="faq" className="btn btn-outline shrink-0">
          Browse the FAQ
        </Link>
      </div>
    </Container>

    {/* ───────────── Final CTA ───────────── */}
    <Section tone="dark" className="mt-16 sm:mt-24">
      <Container className="relative mx-auto max-w-3xl space-y-8 text-center">
        <span className="eyebrow">Registration ongoing</span>
        <h2 className="text-display-lg font-medium text-white text-balance">Start your Qur’an journey today</h2>
        <p className="lede">
          Join the ongoing <strong className="text-white">3rd Batch Online Group Qur’an Memorization Class</strong> for{' '}
          <strong className="text-gold-300">₦5,000 per month</strong>, three times weekly — or choose private one-on-one sessions tailored to
          your availability.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <WhatsAppButton variant="gold" size="lg" message="READY TO BEGIN">
            Send “READY TO BEGIN”
          </WhatsAppButton>
          <Link to="contact" className="btn btn-outline-light btn-lg">
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
            Ask a question
          </Link>
        </div>
      </Container>
    </Section>
  </>
);
