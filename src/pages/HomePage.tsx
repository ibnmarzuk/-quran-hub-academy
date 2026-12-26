import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  GraduationCap,
  HeartHandshake,
  Mic,
  Play,
  Trophy,
  Check,
  HelpCircle,
  MessageCircle,
  UserCheck,
  Video,
} from 'lucide-react';
import { Course, MusabaqahPhoto, PageRoute } from '../types';
import { COURSES } from '../data/courses';
import { MUSABAQAH_PHOTOS } from '../data/musabaqah';
import { SITE, YOUTUBE_VIDEOS, CAROUSEL_ITEMS } from '../data/site';
import { CourseCard } from '../components/CourseCard';
import { AcademyFeature } from '../components/AcademyFeature';
import { FeaturedHifzBanner } from '../components/FeaturedHifzBanner';
import { Carousel } from '../components/Carousel';
import { MusabaqahMarquee } from '../components/MusabaqahMarquee';
import { PhotoLightbox } from '../components/PhotoLightbox';
import { Link } from '../components/Link';
import { Arabic, Badge, Container, IconTile, Section, SectionHeader, WhatsAppButton } from '../components/ui';

interface HomePageProps {
  onSelectCourse: (course: Course) => void;
}

const PILLARS: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  text: string;
  to: PageRoute;
  cta: string;
}[] = [
  {
    icon: GraduationCap,
    title: 'Al Quran Hub Academy',
    text: 'Structured programmes to learn, memorise, revise and improve your recitation of the Qur’an.',
    to: 'academy',
    cta: 'Explore Academy',
  },
  {
    icon: Trophy,
    title: 'Annual Qur’an Musabaqah',
    text: 'Our yearly in-person Qur’an competition. Explore photos from the maiden 2026 edition in Ilorin.',
    to: 'musabaqah',
    cta: 'View gallery',
  },
  {
    icon: Video,
    title: 'AL QURAN HUB TV',
    text: 'Our media division: recitations, reciter interviews and coverage of Qur’anic events.',
    to: 'programs',
    cta: 'Watch videos',
  },
  {
    icon: Mic,
    title: 'Webinars & outreach',
    text: 'Online webinars, interviews, conferences and community initiatives across Nigeria.',
    to: 'programs',
    cta: 'Our Programs',
  },
];

const STEPS = [
  { title: 'Choose your program', text: 'Explore the programs and pick the path that fits your goals.' },
  { title: 'Get in touch', text: 'Message us on WhatsApp or use the registration link.' },
  { title: 'Receive class details', text: 'We share schedules, meeting links and learning materials.' },
  { title: 'Begin learning', text: 'Join live sessions, recite with your tutor and grow with consistency.' },
];

const MADRASAH_POINTS = ['Qur’an recitation & Hifz', 'Adhkār & supplications', 'Tarbiyyah & character', 'Arabbiyyah & Nuru’l Bayan'];

export const HomePage: React.FC<HomePageProps> = ({ onSelectCourse }) => {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const marqueePhotos = useMemo(
    () => MUSABAQAH_PHOTOS.filter((p) => p.category !== 'flyer'),
    []
  );

  const openPhoto = (photo: MusabaqahPhoto) => {
    const idx = marqueePhotos.findIndex((p) => p.id === photo.id);
    setLightboxIdx(idx >= 0 ? idx : 0);
  };

  return (
    <>
      {/* ───────────── Hero ───────────── */}
      <div className="relative overflow-hidden bg-paper-50 bg-warm-glow">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-geometric-light [mask-image:linear-gradient(to_bottom,black,transparent_85%)]"
        />
        <Container className="relative grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-12 lg:gap-10 lg:py-24">
          <div className="animate-fade-up space-y-8 lg:col-span-7">
            <div className="space-y-5">
              <Arabic className="text-left text-2xl text-gold-600 sm:text-3xl">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</Arabic>
              <h1 className="text-display-xl font-medium text-balance">
                Raising a generation
                <span className="block italic text-ink-600">guided by the Qur’an.</span>
              </h1>
            </div>

            <p className="lede max-w-xl">
              Al Quran Hub is a Qur’an-focused educational, media and outreach organisation. Home of Al Quran Hub Academy, the
              Annual Qur’an Musabaqah and AL QURAN HUB TV.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <Link to="registration" className="btn btn-primary btn-lg">
                Enrol now
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </Link>
              <Link to="programs" className="btn btn-outline btn-lg">
                Explore Our Programs
              </Link>
            </div>

            <figure className="max-w-md border-l-2 border-gold-500 pl-5">
              <Arabic className="text-left text-2xl text-ink-900">وَرَتِّلِ الْقُرْآنَ تَرْتِيلًا</Arabic>
              <figcaption className="mt-1 text-sm text-fg-muted">
                “…and recite the Qur’an with measured recitation.” (Surah Al-Muzzammil 73:4)
              </figcaption>
            </figure>
          </div>

          <div className="relative mx-auto w-full max-w-md animate-fade-up [animation-delay:120ms] lg:col-span-5 lg:max-w-none">
            <div aria-hidden="true" className="absolute -inset-3 arch border border-gold-500/45" />
            <div aria-hidden="true" className="absolute -inset-6 hidden arch border border-ink-900/[0.06] sm:block" />
            <img
              src="/assets/quran_rehal_hero.png"
              alt="An open Qur’an resting on a carved wooden rehal beside amber prayer beads"
              width={1024}
              height={1024}
              className="arch relative aspect-[4/5] w-full object-cover shadow-lift"
            />
            <div className="absolute -bottom-5 left-4 right-4 rounded-2xl border border-ink-900/10 bg-white/95 p-4 shadow-lift backdrop-blur sm:left-8 sm:right-8">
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
      <Section className="!pb-14 !pt-16 sm:!pt-20">
        <Container>
          <Carousel items={CAROUSEL_ITEMS} autoPlay={true} interval={6000} />
        </Container>
      </Section>

      {/* ───────────── Trust strip ───────────── */}
      <div className="border-y border-ink-900/10 bg-paper-100">
        <Container>
          <dl className="grid grid-cols-2 divide-ink-900/10 py-8 lg:grid-cols-5 lg:divide-x">
            {[
              { k: '124K+', v: 'Followers across our social media platforms', span: true },
              { k: '2024', v: 'Year Established' },
              { k: '6+', v: 'Academy Programmes' },
              { k: '2026', v: 'Maiden Physical Musabaqah' },
              { k: SITE.rc, v: 'CAC Registered · RC No.' },
            ].map((s) => (
              <div
                key={s.v}
                className={`px-2 py-3 text-center sm:px-6 ${s.span ? 'col-span-2 lg:col-span-1' : ''}`}
              >
                <dt className="sr-only">{s.v}</dt>
                <dd className="font-display text-3xl font-medium text-ink-800 sm:text-4xl tabular-nums">{s.k}</dd>
                <dd className="mt-1 text-sm text-fg-muted" aria-hidden="true">
                  {s.v}
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </div>

      {/* ───────────── What we do (interactive pillar cards) ───────────── */}
      <Section>
        <Container className="space-y-14">
          <SectionHeader
            eyebrow="What we do"
            title="Learning, competitions, media & outreach"
            description="Structured education, flagship competitions, authentic media and community outreach."
            action={
              <Link to="about" className="group inline-flex min-h-[44px] items-center gap-2 font-semibold text-ink-800 hover:text-ink-600">
                About Us <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
            }
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PILLARS.map((p) => (
              <Link
                key={p.title}
                to={p.to}
                className="card card-hover group flex h-full flex-col space-y-4 p-6"
              >
                <IconTile icon={p.icon} />
                <h3 className="text-xl font-medium text-ink-900">{p.title}</h3>
                <p className="flex-1 text-[15px] leading-relaxed text-fg-muted">{p.text}</p>
                <span className="inline-flex items-center gap-1.5 pt-2 text-sm font-semibold text-gold-700 group-hover:text-ink-900">
                  {p.cta}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </Section>

      {/* ───────────── Annual Musabaqah Marquee Showcase ───────────── */}
      <section className="on-dark relative overflow-hidden bg-ink-900 bg-geometric py-16 text-ink-50 sm:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 top-0 h-80 w-80 rounded-full bg-gold-400/10 blur-3xl"
        />
        <Container className="relative mb-10">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl space-y-4">
              <span className="eyebrow">Annual Physical Qur’an Musabaqah</span>
              <h2 className="text-display-md font-medium text-white text-balance">
                Relive our maiden 2026 Musabaqah in Ilorin
              </h2>
              <p className="lede">
                Browse moments from the 5, 15 and 30 Juz sessions, our panel of judges, and stay tuned for 2027 updates.
              </p>
            </div>
            <Link to="musabaqah" className="btn btn-gold btn-lg shrink-0">
              <Trophy className="h-5 w-5" aria-hidden="true" />
              Visit Musabaqah Page
            </Link>
          </div>
        </Container>

        <div className="relative">
          <MusabaqahMarquee photos={marqueePhotos} compact onSelectPhoto={openPhoto} />
        </div>
      </section>

      {/* ───────────── Academy ───────────── */}
      <AcademyFeature tone="tinted" />

      {/* ───────────── Programs ───────────── */}
      <Section>
        <Container className="space-y-12">
          <SectionHeader
            eyebrow="Academy curriculum"
            title="Our core online programs"
            description="Classes for beginners through to Huffāz, for children and adults."
            action={
              <Link to="academy" className="btn btn-primary">
                View all academy classes <ArrowRight className="h-4 w-4" aria-hidden="true" />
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
              <Link to="how-it-works" className="group inline-flex min-h-[44px] items-center gap-2 font-semibold text-ink-800 hover:text-ink-600">
                Read the full guide <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
            }
          />
          <ol className="relative grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div aria-hidden="true" className="absolute left-0 right-0 top-12 hidden h-px bg-gradient-to-r from-transparent via-gold-500/50 to-transparent lg:block" />
            {STEPS.map((s, i) => (
              <li key={s.title} className="card relative space-y-4 p-6">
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
      <Section tone="tinted">
        <Container className="space-y-12">
          <SectionHeader
            eyebrow="AL QURAN HUB TV"
            title="Recitations from our media division"
            description="Showcasing talented reciters and Qur’an competitions from across Nigeria."
            action={
              <a
                href="https://youtube.com/@alquranhubtv"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline"
              >
                <Video className="h-4 w-4" aria-hidden="true" />
                Visit YouTube channel
              </a>
            }
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {YOUTUBE_VIDEOS.slice(0, 5).map((video) => (
              <a
                key={video.id}
                href={`https://www.youtube.com/watch?v=${video.id}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative overflow-hidden rounded-2xl bg-ink-950 shadow-soft transition duration-300 hover:-translate-y-0.5 hover:shadow-lift"
              >
                <div className="relative aspect-video overflow-hidden">
                  <img
                    src={`https://img.youtube.com/vi/${video.id}/hqdefault.jpg`}
                    alt={video.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-950/90 via-ink-950/20 to-transparent" />
                  <span className="absolute inset-0 flex items-center justify-center">
                    <span className="flex h-14 w-14 items-center justify-center rounded-full bg-white/95 text-ink-950 shadow-lift transition duration-300 group-hover:scale-110 group-hover:bg-gold-400">
                      <Play className="ml-0.5 h-6 w-6 fill-current" aria-hidden="true" />
                    </span>
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="font-display text-lg font-medium leading-snug text-white transition-colors group-hover:text-gold-300">
                    {video.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-ink-200">{video.description}</p>
                </div>
              </a>
            ))}
          </div>
        </Container>
      </Section>

      {/* ───────────── Children's madrasah ───────────── */}
      <Section>
        <Container className="grid items-center gap-12 lg:grid-cols-12">
          <div className="relative lg:col-span-5">
            <div aria-hidden="true" className="absolute -inset-3 rounded-[2rem] border border-gold-500/35" />
            <img
              src="/assets/children_madrasah.png"
              alt="Children studying the Qur’an and Islamic values"
              width={1024}
              height={1024}
              loading="lazy"
              className="relative aspect-square w-full rounded-3xl object-cover shadow-lift"
            />
          </div>
          <div className="space-y-6 lg:col-span-7">
            <Badge tone="gold">Ages 4–15</Badge>
            <h2 className="text-display-md font-medium text-balance">A complete Madrasah package for your children</h2>
            <p className="lede">
              Qur’an, character and recitation classes for children, taught online by patient tutors.
            </p>
            <ul className="grid gap-3 sm:grid-cols-2">
              {MADRASAH_POINTS.map((p) => (
                <li
                  key={p}
                  className="flex items-center gap-3 rounded-xl border border-ink-900/10 bg-white px-4 py-3.5 text-[15px] font-medium text-ink-900 shadow-soft"
                >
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

      {/* ───────────── Support Our Mission Banner ───────────── */}
      <Container className="pb-6">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-gold-500/30 bg-paper-100 p-8 shadow-soft sm:flex-row sm:items-center sm:p-10">
          <div className="flex items-start gap-5">
            <IconTile icon={HeartHandshake} />
            <div className="max-w-xl">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-gold-700">Sadaqah Jariyah</p>
              <h2 className="mt-1 text-2xl font-medium text-ink-900">Support Our Mission</h2>
              <p className="mt-1 text-[15px] leading-relaxed text-fg-muted">
                Help sustain Qur’anic education, our Annual Musabaqah, scholarships, and AL QURAN HUB TV outreach.
              </p>
            </div>
          </div>
          <Link to="donate" className="btn btn-primary shrink-0">
            Support Our Mission
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </Container>

      {/* ───────────── FAQ teaser ───────────── */}
      <Container className="pb-4 pt-4">
        <div className="card flex flex-col items-start justify-between gap-6 rounded-3xl p-8 sm:flex-row sm:items-center sm:p-10">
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
          <h2 className="text-display-lg font-medium text-white text-balance">Begin your Qur’an journey today</h2>
          <p className="lede">
            Join the ongoing <strong className="text-white">3rd Batch Online Group Qur’an Memorization Class</strong> for{' '}
            <strong className="text-gold-300">₦5,000 per month</strong>, three times weekly, or book private one-on-one classes
            at a time that suits you.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <WhatsAppButton variant="gold" size="lg" message="READY TO BEGIN">
              Send “READY TO BEGIN”
            </WhatsAppButton>
            <Link to="contact" className="btn btn-outline-light btn-lg">
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              Contact Us
            </Link>
          </div>
        </Container>
      </Section>

      <PhotoLightbox
        photos={marqueePhotos}
        index={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChangeIndex={setLightboxIdx}
      />
    </>
  );
};
