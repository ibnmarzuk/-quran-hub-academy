import React, { useState } from 'react';
import { ArrowRight, BookOpen, Trophy, Video, Library, Building2, HeartHandshake, Landmark, Mail, Copy, Check } from 'lucide-react';
import { SITE } from '../data/site';
import { Link } from '../components/Link';
import { Container, IconTile, PageHero, Section, SectionHeader, WhatsAppButton } from '../components/ui';

// Content follows section 7 (Donations and Support) of the official Al Quran Hub brief.
const AREAS = [
  { icon: BookOpen, title: 'Qur’anic Education', text: 'Accessible memorisation, revision, Tajweed and recitation programmes through the Academy.' },
  { icon: Trophy, title: 'Annual Qur’an Musabaqah', text: 'Venue, awards and prizes, judges, participants’ welfare, publicity and media coverage.' },
  { icon: Video, title: 'Media & Outreach', text: 'Equipment and production resources for AL QURAN HUB TV content.' },
  { icon: Library, title: 'Educational Resources', text: 'Learning materials and teaching resources that strengthen our programmes.' },
  { icon: Building2, title: 'Organisational Development', text: 'Administrative, technical and operational capacity for sustainable growth.' },
  { icon: HeartHandshake, title: 'Community Initiatives', text: 'Outreach and community programmes that align with our mission.' },
];

const WAYS = [
  'Financial donations',
  'Annual Musabaqah sponsorship',
  'Programme sponsorship',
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

/** Copies text to the clipboard, falling back to a hidden textarea where the Clipboard API is unavailable. */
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

/** Selects the text of an element so the visitor can copy it by hand. */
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
      // Clipboard blocked: highlight the number so it can be copied manually.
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
      className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-full border border-ink-900/15 bg-white px-4 text-sm font-semibold text-ink-800 transition hover:border-ink-900/40"
    >
      {copied ? <Check className="h-4 w-4 text-green-700" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
      <span aria-live="polite">{copied ? 'Copied' : status === 'selected' ? 'Selected' : 'Copy'}</span>
    </button>
  );
};

export const DonationsPage: React.FC = () => (
  <>
    <PageHero
      eyebrow="Support our mission"
      title="Support Al Quran Hub"
      description="Our education, competitions and media work are sustained by individuals, organisations and well-wishers who share our vision."
    />

    <Section>
      <Container className="space-y-14">
        <SectionHeader
          align="center"
          eyebrow="Where your support goes"
          title="What your contribution makes possible"
        />
        <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {AREAS.map((area) => (
            <div key={area.title} className="space-y-3">
              <IconTile icon={area.icon} />
              <h3 className="font-semibold text-ink-900">{area.title}</h3>
              <p className="text-[15px] leading-relaxed text-fg-muted">{area.text}</p>
            </div>
          ))}
        </div>
      </Container>
    </Section>

    <Section tone="tinted">
      <Container className="grid gap-10 lg:grid-cols-2">
        <div className="space-y-6">
          <span className="eyebrow">Ways to support</span>
          <h2 className="text-display-md font-medium text-balance">Give, sponsor or partner with us</h2>
          <ul className="flex flex-wrap gap-2">
            {WAYS.map((way) => (
              <li key={way} className="rounded-full border border-ink-900/10 bg-white px-4 py-2 text-sm font-medium text-ink-900">
                {way}
              </li>
            ))}
          </ul>
        </div>

        <div className="card space-y-6 p-8">
          <div className="flex items-center gap-3">
            <IconTile icon={Landmark} />
            <h3 className="text-xl font-medium text-ink-900">Bank transfer</h3>
          </div>
          <dl className="space-y-4">
            {BANK.map((row) => (
              <div key={row.label} className="flex items-center justify-between gap-3 border-b border-ink-900/10 pb-3 last:border-0 last:pb-0">
                <div className="min-w-0">
                  <dt className="text-sm text-fg-muted">{row.label}</dt>
                  <dd
                    id={row.copyable ? 'account-number' : undefined}
                    className={`font-semibold text-ink-900 ${row.copyable ? 'select-all text-xl tracking-wider tabular-nums' : ''}`}
                  >
                    {row.value}
                  </dd>
                </div>
                {row.copyable && <CopyButton value={row.value} label={row.label} targetId="account-number" />}
              </div>
            ))}
          </dl>
          <div className="flex flex-wrap gap-3">
            <WhatsAppButton variant="primary" message="ASSALAMU ALAIKUM, I WOULD LIKE TO SUPPORT AL QURAN HUB.">
              Donate via WhatsApp
            </WhatsAppButton>
            <a href={`mailto:${SITE.email}`} className="btn btn-outline">
              <Mail className="h-4 w-4" aria-hidden="true" /> Email us
            </a>
          </div>
        </div>
      </Container>
    </Section>

    <Section tone="dark">
      <Container className="relative mx-auto max-w-3xl space-y-7 text-center">
        <span className="eyebrow">Transparency & accountability</span>
        <h2 className="text-display-md font-medium text-white text-balance">
          How we handle donations
        </h2>
        <p className="lede">
          Donations are used for the purposes listed above, and we report on how funds are spent.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <WhatsAppButton variant="gold" size="lg" message="I WANT TO PARTNER WITH AL QURAN HUB">
            Partner with us
          </WhatsAppButton>
          <Link to="about" className="btn btn-outline-light btn-lg">
            Learn our story <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </Link>
        </div>
      </Container>
    </Section>
  </>
);
