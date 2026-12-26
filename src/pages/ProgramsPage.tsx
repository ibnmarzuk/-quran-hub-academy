import React, { useState } from 'react';
import {
  ArrowRight,
  CalendarDays,
  Clock,
  GraduationCap,
  HeartHandshake,
  MapPin,
  Mic,
  Play,
  Trophy,
  Video,
} from 'lucide-react';
import { MUSABAQAH_EDITIONS, MUSABAQAH_PHOTOS, RAMADAN_COMPETITION } from '../data/musabaqah';
import { WEBINARS } from '../data/webinars';
import { SITE, YOUTUBE_VIDEOS } from '../data/site';
import { MusabaqahPhoto } from '../types';
import { MusabaqahMarquee } from '../components/MusabaqahMarquee';
import { PhotoLightbox } from '../components/PhotoLightbox';
import { Link } from '../components/Link';
import { Badge, Container, IconTile, PageHero, Section, SectionHeader, WhatsAppButton } from '../components/ui';

const latestEdition = MUSABAQAH_EDITIONS[0];

const WEBINAR_FLYER_PHOTOS: MusabaqahPhoto[] = WEBINARS.map((webinar) => ({
  id: webinar.id,
  src: webinar.flyer,
  alt: webinar.alt,
  title: webinar.title,
  caption: `${webinar.subtitle} — ${webinar.date} at ${webinar.time} · ${webinar.platform}.`,
  category: 'flyer',
  edition: webinar.year,
  portrait: true,
}));

const OUTREACH_ITEMS = [
  {
    icon: Trophy,
    badge: 'Ramadan 1446 AH',
    title: RAMADAN_COMPETITION.title,
    text: RAMADAN_COMPETITION.description,
  },
  {
    icon: Mic,
    badge: 'Media Partnership · 2026',
    title: 'International Qur’an Conferences',
    text: `${SITE.mediaName} served as official media partner at the International Qur’an Conferences in Ibadan and Abuja, bringing recitations and scholarly moments to wider audiences.`,
  },
  {
    icon: Video,
    badge: 'Ongoing',
    title: 'Webinars & Reciter Interviews',
    text: 'Online learning sessions, interviews with inspiring Huffāz and reciters, and community reminders shared across YouTube, Instagram, TikTok, and our WhatsApp Channel.',
  },
];

export const ProgramsPage: React.FC = () => {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [webinarLightboxIdx, setWebinarLightboxIdx] = useState<number | null>(null);
  const openPhoto = (photo: MusabaqahPhoto) => {
    const idx = MUSABAQAH_PHOTOS.findIndex((p) => p.id === photo.id);
    setLightboxIdx(idx >= 0 ? idx : 0);
  };

  return (
    <>
      <PageHero
        eyebrow="Our Programs"
        title="Learning, Competitions, Media & Outreach"
        description="Everything Al Quran Hub builds serves one vision: raising a generation guided by the Noble Qur’an through structured classes, annual gatherings, and inspiring media."
      >
        <div className="flex flex-wrap gap-3 pt-2">
          <Link to="musabaqah" className="btn btn-gold">
            <Trophy className="h-4 w-4" aria-hidden="true" />
            Annual Musabaqah &amp; Gallery
          </Link>
          <Link to="academy" className="btn btn-outline-light">
            <GraduationCap className="h-4 w-4" aria-hidden="true" />
            Explore Academy
          </Link>
        </div>
      </PageHero>

      {/* Flagship Spotlight: Annual Qur'an Musabaqah */}
      <Section>
        <Container className="space-y-12">
          <div className="on-dark relative overflow-hidden rounded-[2rem] bg-ink-900 bg-geometric shadow-lift">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-gold-400/10 blur-3xl"
            />
            <div className="relative grid gap-8 p-7 sm:p-10 lg:grid-cols-12 lg:items-center lg:gap-12 lg:p-12">
              <div className="space-y-6 lg:col-span-7">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge tone="onDark">
                    <Trophy className="h-3.5 w-3.5 text-gold-300" aria-hidden="true" />
                    Flagship Annual Event
                  </Badge>
                  <Badge tone="onDark">2026 Completed · 2027 Upcoming</Badge>
                </div>

                <h2 className="text-display-md font-medium text-white text-balance">
                  Annual Physical Qur’an Musabaqah
                </h2>
                <p className="font-display text-xl italic text-gold-300">
                  “{latestEdition.theme}”
                </p>
                <p className="text-base leading-relaxed text-ink-100/85 sm:text-lg">
                  Explore our permanent archive of photos, highlights, and updates from the maiden 2026 edition in Ilorin —
                  plus announcements and registration info for the next edition.
                </p>

                <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink-100/90">
                  <span className="inline-flex items-center gap-2">
                    <CalendarDays className="h-4 w-4 text-gold-300" aria-hidden="true" />
                    {latestEdition.date}
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-gold-300" aria-hidden="true" />
                    Ilorin, Kwara State
                  </span>
                </div>

                <div className="flex flex-wrap gap-3 pt-1">
                  <Link to="musabaqah" className="btn btn-gold btn-lg">
                    Open Musabaqah Page
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link to="donate" className="btn btn-outline-light btn-lg">
                    Sponsor Next Edition
                  </Link>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 lg:col-span-5">
                {MUSABAQAH_PHOTOS.slice(0, 5).map((photo, idx) => (
                  <button
                    key={photo.id}
                    type="button"
                    onClick={() => openPhoto(photo)}
                    className={`group relative overflow-hidden rounded-2xl ring-1 ring-white/15 transition hover:ring-gold-300/60 ${
                      idx === 0 ? 'col-span-2 aspect-[16/9]' : 'aspect-[4/3]'
                    }`}
                  >
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink-950/75 via-transparent to-transparent" />
                    <span className="absolute bottom-2.5 left-3 right-3 text-left text-xs font-semibold text-white">
                      {photo.title}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Live marquee strip inside the flagship band */}
            <div className="border-t border-white/10 bg-ink-950/40 py-6">
              <MusabaqahMarquee photos={MUSABAQAH_PHOTOS} compact onSelectPhoto={openPhoto} />
            </div>
          </div>
        </Container>
      </Section>

      {/* Academy Feature Row */}
      <Section tone="tinted">
        <Container className="grid items-center gap-10 lg:grid-cols-12">
          <div className="relative overflow-hidden rounded-[2rem] shadow-lift lg:col-span-5">
            <img
              src="/assets/online_class_learning.png"
              alt="Online Qur’an learning class at Al Quran Hub Academy"
              loading="lazy"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
          <div className="space-y-5 lg:col-span-7">
            <span className="eyebrow">Educational Division</span>
            <h2 className="text-display-md font-medium text-balance">{SITE.academyName}</h2>
            <p className="lede">
              Year-round online classes for children and adults: Group &amp; Individual Hifz, Murāja’ah revision, Tajweed,
              Nuru’l Bayan spelling &amp; recitation, Arabbiyyah, and our Full Children’s Madrasah Package.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link to="academy" className="btn btn-primary btn-lg">
                View Academy Programmes
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link to="registration" className="btn btn-outline btn-lg">
                Enrol Now
              </Link>
            </div>
          </div>
        </Container>
      </Section>

      {/* Webinars & Outreach */}
      <Section>
        <Container className="space-y-12">
          <SectionHeader
            align="center"
            eyebrow="Community & Events"
            title="Competitions, conferences & outreach"
            description="Beyond our regular classes and annual Musabaqah, we collaborate with scholars and communities across Nigeria."
          />
          <div className="grid gap-6 md:grid-cols-3">
            {OUTREACH_ITEMS.map((item) => (
              <article key={item.title} className="card card-hover flex flex-col space-y-4 p-7">
                <div className="flex items-center justify-between gap-3">
                  <IconTile icon={item.icon} />
                  <Badge tone="gold">{item.badge}</Badge>
                </div>
                <h3 className="pt-1 text-xl font-medium text-ink-900">{item.title}</h3>
                <p className="text-[15px] leading-relaxed text-fg-muted">{item.text}</p>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      {/* Our Webinars */}
      <Section id="webinars" tone="tinted">
        <Container className="space-y-12">
          <SectionHeader
            align="center"
            eyebrow="Live Sessions & Reminders"
            title="Our webinars"
            description="Recorded highlights and flyers from our live TikTok sessions, recitation nights, and sisters’ webinars. Tap any flyer to view it in full."
          />
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {WEBINARS.map((webinar, idx) => (
              <article key={webinar.id} className="card card-hover flex h-full flex-col overflow-hidden">
                <button
                  type="button"
                  onClick={() => setWebinarLightboxIdx(idx)}
                  aria-label={`View full flyer for ${webinar.title}`}
                  className="group relative aspect-[4/5] w-full overflow-hidden bg-paper-100 p-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
                >
                  <img
                    src={webinar.flyer}
                    alt={webinar.alt}
                    loading="lazy"
                    className="h-full w-full rounded-xl object-contain transition duration-500 group-hover:scale-[1.03]"
                  />
                </button>
                <div className="flex flex-1 flex-col gap-4 p-6">
                  <div className="flex items-center justify-between gap-2">
                    <Badge tone="gold">{webinar.badge}</Badge>
                    <span className="text-xs font-semibold uppercase tracking-[0.12em] text-fg-muted">
                      {webinar.year}
                    </span>
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="font-display text-xl font-medium text-ink-900">{webinar.title}</h3>
                    <p className="text-sm font-medium text-ink-600">{webinar.subtitle}</p>
                  </div>
                  <p className="text-[15px] leading-relaxed text-fg-muted">{webinar.description}</p>
                  <dl className="mt-auto space-y-2 border-t border-ink-900/10 pt-4 text-sm text-fg-muted">
                    <div className="flex items-start gap-2">
                      <CalendarDays className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" aria-hidden="true" />
                      <span>{webinar.date}</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" aria-hidden="true" />
                      <span>{webinar.time}</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Mic className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" aria-hidden="true" />
                      <span>{webinar.platform}</span>
                    </div>
                  </dl>
                  <div className="border-t border-ink-900/10 pt-3">
                    <p className="text-xs font-bold uppercase tracking-[0.12em] text-ink-700">
                      {webinar.guestsLabel}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-fg-muted">
                      {webinar.guests.join(' · ')}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      {/* AL QURAN HUB TV */}
      <Section>
        <Container className="space-y-12">
          <SectionHeader
            eyebrow={SITE.mediaName}
            title="Featured recitations & event coverage"
            description="Watch inspiring recitations, national competition moments, and reciter spotlights from our media division."
            action={
              <a
                href="https://youtube.com/@alquranhubtv"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                <Video className="h-4 w-4" aria-hidden="true" />
                Visit YouTube Channel
              </a>
            }
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {YOUTUBE_VIDEOS.map((video) => (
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
                  <h3 className="font-display text-lg font-medium leading-snug text-white group-hover:text-gold-300 transition-colors">
                    {video.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-ink-200">{video.description}</p>
                </div>
              </a>
            ))}
          </div>
        </Container>
      </Section>

      {/* Support Our Mission CTA */}
      <Section tone="dark">
        <Container className="relative mx-auto max-w-3xl space-y-7 text-center">
          <span className="eyebrow">Support Our Mission</span>
          <h2 className="text-display-md font-medium text-white text-balance">
            Help sustain Qur’anic learning &amp; our next Musabaqah
          </h2>
          <p className="lede">
            Your generosity sponsors student scholarships, competition prizes, venue arrangements, and media equipment for
            AL QURAN HUB TV.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link to="donate" className="btn btn-gold btn-lg">
              <HeartHandshake className="h-5 w-5" aria-hidden="true" />
              Support Our Mission
            </Link>
            <WhatsAppButton variant="whatsapp" size="lg" message="ASSALAMU ALAIKUM, I WOULD LIKE TO PARTNER WITH AL QURAN HUB.">
              Partner on WhatsApp
            </WhatsAppButton>
          </div>
        </Container>
      </Section>

      <PhotoLightbox
        photos={MUSABAQAH_PHOTOS}
        index={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChangeIndex={setLightboxIdx}
      />
      <PhotoLightbox
        photos={WEBINAR_FLYER_PHOTOS}
        index={webinarLightboxIdx}
        onClose={() => setWebinarLightboxIdx(null)}
        onChangeIndex={setWebinarLightboxIdx}
      />
    </>
  );
};
