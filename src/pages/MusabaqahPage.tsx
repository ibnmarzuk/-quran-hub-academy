import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  Bell,
  CalendarDays,
  Camera,
  Check,
  Clock,
  Expand,
  HeartHandshake,
  Mail,
  MapPin,
  Sparkles,
  Trophy,
  Upload,
} from 'lucide-react';
import {
  MUSABAQAH_CATEGORY_LABELS,
  MUSABAQAH_EDITIONS,
  MUSABAQAH_PHOTOS,
  RAMADAN_COMPETITION,
} from '../data/musabaqah';
import { SITE } from '../data/site';
import { MusabaqahPhoto, MusabaqahPhotoCategory } from '../types';
import { MusabaqahMarquee } from '../components/MusabaqahMarquee';
import { PhotoLightbox } from '../components/PhotoLightbox';
import { Link } from '../components/Link';
import { Arabic, Badge, Container, IconTile, PageHero, Section, SectionHeader, WhatsAppButton } from '../components/ui';

type FilterKey = 'all' | MusabaqahPhotoCategory;
const FILTERS: FilterKey[] = ['all', 'recitations', 'judges', 'venue', 'flyer'];

const edition2026 = MUSABAQAH_EDITIONS[0];
const edition2027 = MUSABAQAH_EDITIONS[1];

export const MusabaqahPage: React.FC = () => {
  const [filter, setFilter] = useState<FilterKey>('all');
  const [lightboxState, setLightboxState] = useState<{ list: MusabaqahPhoto[]; index: number } | null>(null);

  const filteredPhotos = useMemo(
    () => (filter === 'all' ? MUSABAQAH_PHOTOS : MUSABAQAH_PHOTOS.filter((p) => p.category === filter)),
    [filter]
  );

  // Use landscape action/event photos in the moving marquee; flyer gets its own hero spotlight too.
  const marqueePhotos = useMemo(
    () => MUSABAQAH_PHOTOS.filter((p) => p.category !== 'flyer'),
    []
  );

  const openFromList = (list: MusabaqahPhoto[], photo: MusabaqahPhoto) => {
    const idx = list.findIndex((p) => p.id === photo.id);
    setLightboxState({ list, index: idx >= 0 ? idx : 0 });
  };

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      {/* ───────────── Hero ───────────── */}
      <PageHero
        eyebrow="Our Programs · Flagship Event"
        title="Annual Qur’an Musabaqah"
        description="A permanent gallery and update hub for our annual physical Qur’an competition — revisit moments from the maiden 2026 edition in Ilorin and stay informed about the next edition."
      >
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => scrollToSection('photo-archive')}
            className="btn btn-gold"
          >
            <Camera className="h-4 w-4" aria-hidden="true" />
            Browse 2026 Gallery
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('next-edition')}
            className="btn btn-outline-light"
          >
            <Bell className="h-4 w-4" aria-hidden="true" />
            2027 Edition Updates
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('submit-photos')}
            className="inline-flex min-h-[44px] items-center gap-1.5 px-3 text-sm font-semibold text-gold-300 transition hover:text-white"
          >
            <Upload className="h-4 w-4" aria-hidden="true" />
            Share Photos
          </button>
        </div>

        <dl className="mt-6 grid grid-cols-2 gap-3 pt-4 sm:grid-cols-4 sm:gap-4">
          {[
            { k: '25 Oct 2026', v: 'Maiden Edition' },
            { k: '3 Categories', v: '5, 15 & 30 Juz' },
            { k: '4 Scholars', v: 'Panel of Judges' },
            { k: `${MUSABAQAH_PHOTOS.length} Photos`, v: 'Archive Ready' },
          ].map((stat) => (
            <div
              key={stat.v}
              className="rounded-2xl bg-white/[0.06] px-4 py-3.5 ring-1 ring-inset ring-white/10"
            >
              <dt className="text-xs font-medium uppercase tracking-[0.12em] text-ink-200">{stat.v}</dt>
              <dd className="mt-1 font-display text-lg font-medium text-gold-300 sm:text-xl">{stat.k}</dd>
            </div>
          ))}
        </dl>
      </PageHero>

      {/* ───────────── Dual-Row Moving Marquee Gallery ───────────── */}
      <section className="overflow-hidden border-b border-ink-900/10 bg-paper-100 py-14 sm:py-20">
        <Container className="mb-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="space-y-3">
              <span className="eyebrow">Moving Highlights · 2026 Edition</span>
              <h2 className="text-display-md font-medium text-balance">
                Moments from our maiden Musabaqah
              </h2>
              <p className="text-[15px] text-fg-muted sm:text-base">
                Hover over any row to pause, or click any photograph to view it full screen with details.
              </p>
            </div>
            <button
              type="button"
              onClick={() => scrollToSection('photo-archive')}
              className="group inline-flex min-h-[44px] shrink-0 items-center gap-2 font-semibold text-ink-800 hover:text-ink-600"
            >
              View all {MUSABAQAH_PHOTOS.length} photos
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </button>
          </div>
        </Container>

        <MusabaqahMarquee
          photos={marqueePhotos}
          dualRow
          onSelectPhoto={(photo) => openFromList(marqueePhotos, photo)}
        />
      </section>

      {/* ───────────── 2026 Edition Recap + Official Flyer ───────────── */}
      <Section id="edition-2026">
        <Container className="grid items-start gap-12 lg:grid-cols-12">
          {/* Flyer Card */}
          <div className="lg:col-span-5">
            <div className="sticky top-28 space-y-6">
              <div className="space-y-3">
                <button
                  type="button"
                  onClick={() => {
                    const flyerPhoto = MUSABAQAH_PHOTOS.find((p) => p.id === 'm2026-flyer');
                    if (flyerPhoto) openFromList(MUSABAQAH_PHOTOS, flyerPhoto);
                  }}
                  className="group relative block w-full overflow-hidden rounded-[2rem] border border-ink-900/10 bg-white p-2 shadow-lift transition hover:border-gold-500/50"
                  aria-label="Open official 2026 Musabaqah flyer full screen"
                >
                  <img
                    src={edition2026.flyer}
                    alt="Official flyer for the Annual Physical Qur’an Musabaqah 2026"
                    className="aspect-[854/1024] w-full rounded-[1.5rem] object-cover transition duration-500 group-hover:scale-[1.015]"
                  />
                  <span className="absolute bottom-5 right-5 inline-flex items-center gap-1.5 rounded-full bg-ink-950/80 px-4 py-2 text-xs font-semibold text-white ring-1 ring-white/20 backdrop-blur transition group-hover:bg-gold-400 group-hover:text-ink-950">
                    <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                    Zoom flyer
                  </span>
                </button>
                <p className="text-center text-sm text-fg-muted">
                  Official 2026 flyer kept for community reference. Click to enlarge.
                </p>
              </div>

              <div className="space-y-3">
                <button
                  type="button"
                  onClick={() => {
                    const judgesFlyer = MUSABAQAH_PHOTOS.find((p) => p.id === 'm2026-judges-flyer');
                    if (judgesFlyer) openFromList(MUSABAQAH_PHOTOS, judgesFlyer);
                  }}
                  className="group relative block w-full overflow-hidden rounded-[2rem] border border-ink-900/10 bg-white p-2 shadow-lift transition hover:border-gold-500/50"
                  aria-label="Open official 2026 Meet Our Judges flyer full screen"
                >
                  <img
                    src="/assets/musabaqah/musabaqah-2026-judges-flyer.jpg"
                    alt="Meet Our Judges flyer for the 2026 Annual Physical Qur’an Musabaqah"
                    loading="lazy"
                    className="w-full rounded-[1.5rem] object-cover transition duration-500 group-hover:scale-[1.015]"
                  />
                  <span className="absolute bottom-5 right-5 inline-flex items-center gap-1.5 rounded-full bg-ink-950/80 px-4 py-2 text-xs font-semibold text-white ring-1 ring-white/20 backdrop-blur transition group-hover:bg-gold-400 group-hover:text-ink-950">
                    <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                    Zoom flyer
                  </span>
                </button>
                <p className="text-center text-sm text-fg-muted">
                  Meet Our Judges flyer for the 2026 edition. Click to enlarge.
                </p>
              </div>
            </div>
          </div>

          {/* Edition Details */}
          <div className="space-y-9 lg:col-span-7">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <Badge tone="green">
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  {edition2026.status}
                </Badge>
                <Badge tone="gold">{edition2026.label}</Badge>
              </div>
              <h2 className="text-display-md font-medium text-balance">
                {edition2026.year} Annual Physical Qur’an Musabaqah
              </h2>
              <p className="rounded-2xl border-l-4 border-gold-500 bg-paper-100 px-5 py-4 font-display text-xl italic text-ink-900">
                Theme: “{edition2026.theme}”
              </p>
              <p className="text-[17px] leading-relaxed text-fg-muted">{edition2026.summary}</p>
            </div>

            {/* Event facts */}
            <dl className="grid gap-4 sm:grid-cols-2">
              <div className="card flex items-start gap-3.5 p-5">
                <IconTile icon={CalendarDays} />
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-fg-muted">Date</dt>
                  <dd className="mt-1 font-semibold text-ink-900">{edition2026.date}</dd>
                </div>
              </div>
              <div className="card flex items-start gap-3.5 p-5">
                <IconTile icon={Clock} />
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-fg-muted">Time</dt>
                  <dd className="mt-1 font-semibold text-ink-900">{edition2026.time}</dd>
                </div>
              </div>
              <div className="card flex items-start gap-3.5 p-5 sm:col-span-2">
                <IconTile icon={MapPin} />
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-fg-muted">Venue</dt>
                  <dd className="mt-1 font-semibold text-ink-900">{edition2026.venue}</dd>
                </div>
              </div>
            </dl>

            {/* Categories */}
            <div className="space-y-4">
              <h3 className="font-sans text-xs font-bold uppercase tracking-[0.16em] text-gold-600">
                Competition Categories
              </h3>
              <div className="grid gap-3 sm:grid-cols-3">
                {edition2026.categories.map((cat) => (
                  <div
                    key={cat.name}
                    className="rounded-2xl border border-gold-500/30 bg-paper-100 p-5 text-center"
                  >
                    <p className="font-display text-2xl font-semibold text-ink-900">{cat.name}</p>
                    <p className="mt-1 text-sm text-fg-muted">{cat.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Judges */}
            {edition2026.judges && (
              <div className="space-y-4">
                <h3 className="font-sans text-xs font-bold uppercase tracking-[0.16em] text-gold-600">
                  Distinguished Panel of Judges
                </h3>
                <ul className="grid gap-3 sm:grid-cols-2">
                  {edition2026.judges.map((judge) => (
                    <li
                      key={judge.name}
                      className="flex items-center gap-3.5 rounded-2xl border border-ink-900/10 bg-white p-4 shadow-soft"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ink-900 text-gold-300">
                        <Award className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-[15px] font-semibold text-ink-900">{judge.name}</p>
                        <p className="text-xs font-medium uppercase tracking-[0.1em] text-gold-600">
                          {judge.role}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Highlights */}
            <div className="space-y-4">
              <h3 className="font-sans text-xs font-bold uppercase tracking-[0.16em] text-gold-600">
                Key Highlights
              </h3>
              <ul className="grid gap-3 sm:grid-cols-2">
                {edition2026.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2.5 text-[15px] text-fg">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-ink-600" aria-hidden="true" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Earlier Online Ramadan Competition Note */}
            <div className="rounded-2xl border border-ink-900/10 bg-paper-100 p-6">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-gold-600">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                Where It Started
              </div>
              <h4 className="mt-2 font-display text-xl font-medium text-ink-900">
                {RAMADAN_COMPETITION.title} · {RAMADAN_COMPETITION.participants}
              </h4>
              <p className="mt-1.5 text-[15px] leading-relaxed text-fg-muted">
                {RAMADAN_COMPETITION.description}
              </p>
            </div>
          </div>
        </Container>
      </Section>

      {/* ───────────── Filterable Full Photo Archive ───────────── */}
      <Section tone="tinted" id="photo-archive">
        <Container className="space-y-10">
          <SectionHeader
            align="center"
            eyebrow="Reference Photo Archive"
            title="Every moment, preserved for reference"
            description="Browse and revisit photographs from the 2026 Annual Physical Qur’an Musabaqah anytime. Select a category below to filter."
          />

          {/* Filter Pills */}
          <div className="flex flex-wrap justify-center gap-2" role="tablist" aria-label="Filter Musabaqah photos">
            {FILTERS.map((key) => {
              const active = filter === key;
              const count =
                key === 'all'
                  ? MUSABAQAH_PHOTOS.length
                  : MUSABAQAH_PHOTOS.filter((p) => p.category === key).length;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(key)}
                  className={`inline-flex min-h-[42px] items-center gap-2 rounded-full px-5 text-sm font-semibold transition ${
                    active
                      ? 'bg-ink-800 text-white shadow-soft'
                      : 'border border-ink-900/15 bg-white text-ink-900 hover:border-ink-800/40'
                  }`}
                >
                  {MUSABAQAH_CATEGORY_LABELS[key]}
                  <span
                    className={`rounded-full px-2 py-0.5 text-xs tabular-nums ${
                      active ? 'bg-gold-400 text-ink-950' : 'bg-paper-100 text-fg-muted'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Grid */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredPhotos.map((photo) => (
              <figure key={photo.id} className="card card-hover group flex flex-col overflow-hidden">
                <button
                  type="button"
                  onClick={() => openFromList(filteredPhotos, photo)}
                  className="relative aspect-[16/10] w-full overflow-hidden bg-ink-950 text-left"
                  aria-label={`View full photo: ${photo.title}`}
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    className={`h-full w-full transition duration-500 group-hover:scale-105 ${
                      photo.portrait ? 'object-contain p-2' : 'object-cover object-top'
                    }`}
                  />
                  <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-ink-950/70 text-white opacity-0 ring-1 ring-white/20 backdrop-blur transition group-hover:opacity-100">
                    <Expand className="h-4 w-4" aria-hidden="true" />
                  </span>
                </button>
                <figcaption className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-gold-600">
                      {MUSABAQAH_CATEGORY_LABELS[photo.category]}
                    </span>
                    <span className="text-xs font-medium text-fg-muted">{photo.edition}</span>
                  </div>
                  <h3 className="mt-2 font-display text-xl font-medium text-ink-900">{photo.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-fg-muted">{photo.caption}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </Container>
      </Section>

      {/* ───────────── Submit Photos for Reference Archive ───────────── */}
      <Section id="submit-photos">
        <Container>
          <div className="card grid overflow-hidden lg:grid-cols-12">
            <div className="flex flex-col justify-center space-y-5 p-8 sm:p-12 lg:col-span-7">
              <span className="eyebrow">Community Archive</span>
              <h2 className="text-display-md font-medium text-balance">
                Have photos from the Musabaqah to add?
              </h2>
              <p className="lede">
                Attended or covered the competition? Send your best pictures and captions to the Al Quran Hub media team so we
                can publish them here permanently for everyone to revisit.
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <WhatsAppButton
                  variant="primary"
                  size="lg"
                  message="ASSALAMU ALAIKUM, I HAVE PHOTOS TO SUBMIT FOR THE ANNUAL MUSABAQAH GALLERY."
                >
                  Send Photos on WhatsApp
                </WhatsAppButton>
                <a
                  href={`mailto:${SITE.email}?subject=Annual%20Musabaqah%20Gallery%20Photos`}
                  className="btn btn-outline btn-lg"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  Email Photos
                </a>
              </div>
            </div>
            <div className="flex flex-col justify-center space-y-5 border-t border-ink-900/10 bg-paper-100 p-8 sm:p-10 lg:col-span-5 lg:border-l lg:border-t-0">
              <div className="flex items-center gap-3">
                <IconTile icon={Upload} />
                <h3 className="text-xl font-medium text-ink-900">What to include</h3>
              </div>
              <ul className="space-y-3 text-[15px] text-fg-muted">
                {[
                  'High-resolution photos (JPG or PNG)',
                  'Edition year (e.g. 2026 or 2027)',
                  'Category (5 Juz, 15 Juz, 30 Juz, Judges, or Awards)',
                  'Names or short caption for proper credit',
                ].map((tip) => (
                  <li key={tip} className="flex items-start gap-2.5">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-gold-600" aria-hidden="true" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </Section>

      {/* ───────────── Next Edition Announcement (2027) ───────────── */}
      <Section tone="dark" id="next-edition">
        <Container className="relative space-y-12">
          <div className="mx-auto max-w-3xl space-y-5 text-center">
            <Arabic className="text-2xl text-gold-300/90 sm:text-3xl">
              خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ
            </Arabic>
            <Badge tone="onDark">
              <Trophy className="h-3.5 w-3.5 text-gold-300" aria-hidden="true" />
              {edition2027.label} · {edition2027.status}
            </Badge>
            <h2 className="text-display-lg font-medium text-white text-balance">
              Preparing for the 2nd Annual Musabaqah
            </h2>
            <p className="lede">{edition2027.summary}</p>
          </div>

          <div className="mx-auto grid max-w-4xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div className="rounded-2xl bg-white/[0.06] p-5 ring-1 ring-inset ring-white/10">
              <CalendarDays className="h-5 w-5 text-gold-300" aria-hidden="true" />
              <p className="mt-3 text-xs font-semibold uppercase tracking-[0.12em] text-ink-200">Expected Date</p>
              <p className="mt-1 font-semibold text-white">{edition2027.date}</p>
            </div>
            <div className="rounded-2xl bg-white/[0.06] p-5 ring-1 ring-inset ring-white/10">
              <MapPin className="h-5 w-5 text-gold-300" aria-hidden="true" />
              <p className="mt-3 text-xs font-semibold uppercase tracking-[0.12em] text-ink-200">Location</p>
              <p className="mt-1 font-semibold text-white">{edition2027.venue}</p>
            </div>
            <div className="rounded-2xl bg-white/[0.06] p-5 ring-1 ring-inset ring-white/10 sm:col-span-2 lg:col-span-1">
              <Award className="h-5 w-5 text-gold-300" aria-hidden="true" />
              <p className="mt-3 text-xs font-semibold uppercase tracking-[0.12em] text-ink-200">Expected Categories</p>
              <p className="mt-1 font-semibold text-white">5 Juz · 15 Juz · 30 Juz</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <WhatsAppButton
              variant="gold"
              size="lg"
              message="ASSALAMU ALAIKUM, PLEASE NOTIFY ME ABOUT THE NEXT ANNUAL QUR’AN MUSABAQAH (2027)."
            >
              Get 2027 Updates on WhatsApp
            </WhatsAppButton>
            <Link to="donate" className="btn btn-outline-light btn-lg">
              <HeartHandshake className="h-5 w-5" aria-hidden="true" />
              Sponsor the Musabaqah
            </Link>
          </div>
        </Container>
      </Section>

      <PhotoLightbox
        photos={lightboxState?.list ?? []}
        index={lightboxState?.index ?? null}
        onClose={() => setLightboxState(null)}
        onChangeIndex={(nextIdx) =>
          setLightboxState((prev) => (prev ? { ...prev, index: nextIdx } : null))
        }
      />
    </>
  );
};
