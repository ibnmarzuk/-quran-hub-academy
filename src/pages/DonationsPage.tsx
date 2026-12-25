import React, { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Building2,
  Check,
  Copy,
  HeartHandshake,
  Landmark,
  Library,
  Mail,
  ShieldCheck,
  Trophy,
  Video,
} from 'lucide-react';
import { SITE } from '../data/site';
import { Link } from '../components/Link';
import { Arabic, Badge, Container, IconTile, PageHero, Section, SectionHeader, WhatsAppButton } from '../components/ui';

const AREAS = [
  {
    icon: BookOpen,
    title: 'Qur’anic Education',
    text: 'Accessible memorisation, revision, Tajweed and recitation programmes through Al Quran Hub Academy.',
  },
  {
    icon: Trophy,
    title: 'Annual Qur’an Musabaqah',
    text: 'Venue, awards and prizes, judges, participants’ welfare, publicity and full media coverage.',
  },
  {
    icon: Video,
    title: 'Media & Outreach',
    text: 'Cameras, audio gear and production resources for AL QURAN HUB TV recitations and interviews.',
  },
  {
    icon: Library,
    title: 'Educational Resources',
    text: 'Mushafs, learning materials, Tajweed manuals and teaching tools that strengthen our programmes.',
  },
  {
    icon: Building2,
    title: 'Organisational Development',
    text: 'Administrative, technical and operational capacity for steady, sustainable growth.',
  },
  {
    icon: HeartHandshake,
    title: 'Community Initiatives',
    text: 'Webinars, youth programs and community outreach that connect more hearts to the Book of Allah.',
  },
];

const SPONSORSHIP_TIERS = [
  {
    icon: Trophy,
    badge: 'Flagship Event',
    title: 'Annual Musabaqah Sponsorship',
    text: 'Support awards, certificates, judges’ honoraria, venue logistics and participant welfare for the upcoming 2027 edition.',
    whatsapp: 'ASSALAMU ALAIKUM, I WOULD LIKE TO SPONSOR THE ANNUAL QUR’AN MUSABAQAH.',
    cta: 'Sponsor the Musabaqah',
  },
  {
    icon: BookOpen,
    badge: 'Ongoing Impact',
    title: 'Sponsor a Student’s Hifz',
    text: 'Cover monthly tuition for deserving students in our Group Hifz (₦5,000/month), Murāja’ah, or Children’s Madrasah classes.',
    whatsapp: 'ASSALAMU ALAIKUM, I WOULD LIKE TO SPONSOR A STUDENT AT AL QURAN HUB ACADEMY.',
    cta: 'Sponsor a Student',
  },
  {
    icon: Video,
    badge: 'Sadaqah Jariyah',
    title: 'Media Equipment & AL QURAN HUB TV',
    text: 'Help equip our media team with microphones, lighting, cameras and streaming tools to spread Qur’anic recitations worldwide.',
    whatsapp: 'ASSALAMU ALAIKUM, I WOULD LIKE TO SUPPORT AL QURAN HUB TV MEDIA EQUIPMENT.',
    cta: 'Support Media Work',
  },
];

const WAYS = [
  'Financial donations (Sadaqah Jariyah)',
  'Annual Musabaqah sponsorship',
  'Student tuition scholarships',
  'Media equipment & resources',
  'Strategic partnerships',
  'Professional services',
  'Volunteering',
];

const BANK = [
  { label: 'Account name', value: 'A.Q Hub Educational Services' },
  { label: 'Bank', value: 'TAJ Bank' },
  { label: 'Account number', value: '0014158846', copyable: true },
];

async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const el = document.createElement('textarea');
    el.value = text;
    el.setAttribute('readonly', '');
    el.style.position = 'fixed';
    el.style.opacity = '0';
    document.body.appendChild(el);
    el.select();
    const ok = document.execCommand('copy');
    el.remove();
    return ok;
  }
}

function selectText(id: string): void {
  const el = document.getElementById(id);
  const sel = window.getSelection();
  if (!el || !sel) return;
  const range = document.createRange();
  range.selectNodeContents(el);
  sel.removeAllRanges();
  sel.addRange(range);
}

const CopyButton: React.FC<{ value: string; label: string; targetId: string }> = ({ value, label, targetId }) => {
  const [status, setStatus] = useState<'idle' | 'copied' | 'selected'>('idle');
  const copied = status === 'copied';
  const onClick = async () => {
    if (await copyText(value)) {
      setStatus('copied');
    } else {
      selectText(targetId);
      setStatus('selected');
    }
    setTimeout(() => setStatus('idle'), 2500);
  };
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={copied ? `${label} copied` : `Copy ${label.toLowerCase()}`}
      className={`inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-full px-4 text-sm font-semibold transition ${
        copied
          ? 'bg-ink-800 text-white'
          : 'border border-ink-900/15 bg-white text-ink-800 hover:border-gold-500 hover:bg-paper-100'
      }`}
    >
      {copied ? <Check className="h-4 w-4 text-gold-300" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
      <span aria-live="polite">{copied ? 'Copied' : status === 'selected' ? 'Selected' : 'Copy'}</span>
    </button>
  );
};

export const DonationsPage: React.FC = () => (
  <>
    <PageHero
      eyebrow="Support Our Mission"
      title="Be part of raising a generation guided by the Qur’an"
      description="Our education, Annual Musabaqah and media outreach are sustained by generous individuals, families, and partners who believe in keeping the Book of Allah alive in our communities."
    >
      <figure className="mt-4 max-w-2xl border-l-2 border-gold-400 pl-5">
        <Arabic className="text-left text-xl text-gold-300 sm:text-2xl">
          مَثَلُ الَّذِينَ يُنفِقُونَ أَمْوَالَهُمْ فِي سَبِيلِ اللَّهِ كَمَثَلِ حَبَّةٍ أَنبَتَتْ سَبْعَ سَنَابِلَ
        </Arabic>
        <figcaption className="mt-1 text-sm text-ink-100/80">
          “The example of those who spend their wealth in the way of Allah is like a seed which grows seven spikes…” (Surah Al-Baqarah 2:261)
        </figcaption>
      </figure>
    </PageHero>

    {/* Bank Transfer + Ways to Support spotlight */}
    <Section tone="tinted">
      <Container className="grid items-start gap-10 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-6">
          <span className="eyebrow">Give, Sponsor or Partner</span>
          <h2 className="text-display-md font-medium text-balance">
            Every contribution leaves a lasting reward
          </h2>
          <p className="lede">
            Whether you contribute once, sponsor a student’s monthly Hifz tuition, or support our next Annual Physical
            Musabaqah, your gift directly serves learners and Huffāz.
          </p>
          <ul className="flex flex-wrap gap-2 pt-1">
            {WAYS.map((way) => (
              <li
                key={way}
                className="rounded-full border border-ink-900/10 bg-white px-4 py-2 text-sm font-medium text-ink-900 shadow-soft"
              >
                {way}
              </li>
            ))}
          </ul>
          <p className="inline-flex items-center gap-2 pt-2 text-sm font-medium text-ink-800">
            <ShieldCheck className="h-4 w-4 text-gold-600" aria-hidden="true" />
            Verified CAC registered entity: <strong>{SITE.officialName}</strong> · RC {SITE.rc}
          </p>
        </div>

        <div className="card relative overflow-hidden p-7 shadow-lift sm:p-9 lg:col-span-6">
          <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-ink-800 via-gold-400 to-ink-800" aria-hidden="true" />
          <div className="flex items-center gap-3.5">
            <IconTile icon={Landmark} />
            <div>
              <h3 className="text-2xl font-medium text-ink-900">Direct Bank Transfer</h3>
              <p className="text-sm text-fg-muted">Official corporate donation account</p>
            </div>
          </div>

          <dl className="mt-7 space-y-4">
            {BANK.map((row) => (
              <div
                key={row.label}
                className="flex items-center justify-between gap-3 rounded-2xl border border-ink-900/10 bg-paper-50 px-5 py-4"
              >
                <div className="min-w-0">
                  <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-fg-muted">{row.label}</dt>
                  <dd
                    id={row.copyable ? 'account-number' : undefined}
                    className={`mt-1 font-semibold text-ink-900 ${
                      row.copyable ? 'select-all text-2xl tracking-wider tabular-nums text-ink-800' : 'text-[17px]'
                    }`}
                  >
                    {row.value}
                  </dd>
                </div>
                {row.copyable && <CopyButton value={row.value} label={row.label} targetId="account-number" />}
              </div>
            ))}
          </dl>

          <p className="mt-5 text-sm leading-relaxed text-fg-muted">
            After transferring, please send a quick confirmation message on WhatsApp so we can acknowledge your support
            and issue a receipt if requested.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <WhatsAppButton
              variant="primary"
              className="flex-1 sm:flex-initial"
              message="ASSALAMU ALAIKUM, I HAVE MADE A CONTRIBUTION TO SUPPORT AL QURAN HUB’S MISSION."
            >
              Confirm via WhatsApp
            </WhatsAppButton>
            <a href={`mailto:${SITE.email}?subject=Supporting%20Al%20Quran%20Hub`} className="btn btn-outline">
              <Mail className="h-4 w-4" aria-hidden="true" /> Email us
            </a>
          </div>
        </div>
      </Container>
    </Section>

    {/* Sponsorship Options */}
    <Section>
      <Container className="space-y-12">
        <SectionHeader
          align="center"
          eyebrow="Targeted Impact"
          title="Sponsorship opportunities"
          description="Choose a specific initiative to support directly."
        />
        <div className="grid gap-6 lg:grid-cols-3">
          {SPONSORSHIP_TIERS.map((tier) => (
            <article key={tier.title} className="card card-hover flex h-full flex-col space-y-5 p-7 sm:p-8">
              <div className="flex items-start justify-between gap-3">
                <IconTile icon={tier.icon} />
                <Badge tone="gold">{tier.badge}</Badge>
              </div>
              <div className="flex-1 space-y-2.5">
                <h3 className="text-2xl font-medium text-ink-900">{tier.title}</h3>
                <p className="text-[15px] leading-relaxed text-fg-muted">{tier.text}</p>
              </div>
              <WhatsAppButton variant="primary" message={tier.whatsapp} className="w-full">
                {tier.cta}
              </WhatsAppButton>
            </article>
          ))}
        </div>
      </Container>
    </Section>

    {/* Where your support goes */}
    <Section tone="tinted">
      <Container className="space-y-14">
        <SectionHeader
          align="center"
          eyebrow="Where your support goes"
          title="What your contribution makes possible"
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {AREAS.map((area) => (
            <div key={area.title} className="card space-y-3 p-7">
              <IconTile icon={area.icon} />
              <h3 className="pt-1 text-xl font-medium text-ink-900">{area.title}</h3>
              <p className="text-[15px] leading-relaxed text-fg-muted">{area.text}</p>
            </div>
          ))}
        </div>
      </Container>
    </Section>

    {/* Transparency CTA */}
    <Section tone="dark">
      <Container className="relative mx-auto max-w-3xl space-y-7 text-center">
        <span className="eyebrow">Transparency &amp; Accountability</span>
        <h2 className="text-display-md font-medium text-white text-balance">
          Committed to honesty in every naira entrusted to us
        </h2>
        <p className="lede">
          All funds received are dedicated exclusively to Qur’anic education, our Annual Musabaqah, media work, and
          community outreach, with clear reporting on how donations are used.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <WhatsAppButton variant="gold" size="lg" message="I WANT TO PARTNER WITH AL QURAN HUB">
            Partner with us
          </WhatsAppButton>
          <Link to="musabaqah" className="btn btn-outline-light btn-lg">
            See Our Musabaqah Impact <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </Link>
        </div>
      </Container>
    </Section>
  </>
);
