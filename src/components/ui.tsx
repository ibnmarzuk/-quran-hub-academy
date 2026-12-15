import React from 'react';
import { WhatsAppIcon } from './SocialIcons';
import { openWhatsApp } from '../lib/whatsapp';

/* ------------------------------------------------------------------ */
/* Layout                                                              */
/* ------------------------------------------------------------------ */

export const Container: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({ className = '', ...rest }) => (
  <div className={`mx-auto w-full max-w-[1200px] px-5 sm:px-6 lg:px-8 ${className}`} {...rest} />
);

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  tone?: 'plain' | 'tinted' | 'dark';
}

/** Vertical rhythm + background tone for a page section. */
export const Section: React.FC<SectionProps> = ({ tone = 'plain', className = '', children, ...rest }) => {
  const tones = {
    plain: '',
    tinted: 'bg-paper-100',
    dark: 'on-dark relative overflow-hidden bg-ink-900 text-ink-50 bg-geometric',
  };
  return (
    <section className={`py-16 sm:py-24 ${tones[tone]} ${className}`} {...rest}>
      {children}
    </section>
  );
};

/* ------------------------------------------------------------------ */
/* Headings                                                            */
/* ------------------------------------------------------------------ */

interface SectionHeaderProps {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: 'left' | 'center';
  as?: 'h1' | 'h2';
  action?: React.ReactNode;
  className?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  eyebrow,
  title,
  description,
  align = 'left',
  as: Tag = 'h2',
  action,
  className = '',
}) => {
  const center = align === 'center';
  return (
    <div
      className={`flex flex-col gap-6 ${center ? 'items-center text-center' : 'md:flex-row md:items-end md:justify-between'} ${className}`}
    >
      <div className={`max-w-2xl space-y-4 ${center ? 'mx-auto' : ''}`}>
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <Tag className="text-display-md font-medium text-balance">{title}</Tag>
        {description && <p className="lede">{description}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
};

/** Dark banner that opens every inner page. */
export const PageHero: React.FC<{ eyebrow: string; title: React.ReactNode; description?: React.ReactNode; children?: React.ReactNode }> = ({
  eyebrow,
  title,
  description,
  children,
}) => (
  <div className="on-dark relative overflow-hidden bg-ink-900 bg-geometric">
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-b from-ink-950/40 via-transparent to-ink-950/50" />
    <Container className="relative py-16 sm:py-24">
      <div className="max-w-3xl space-y-5 animate-fade-up">
        <span className="eyebrow">{eyebrow}</span>
        <h1 className="text-display-lg font-medium text-white text-balance">{title}</h1>
        {description && <p className="lede max-w-2xl">{description}</p>}
        {children}
      </div>
    </Container>
  </div>
);

/* ------------------------------------------------------------------ */
/* Small elements                                                      */
/* ------------------------------------------------------------------ */

type BadgeTone = 'neutral' | 'gold' | 'green' | 'onDark';

export const Badge: React.FC<{ tone?: BadgeTone; children: React.ReactNode; className?: string }> = ({
  tone = 'neutral',
  children,
  className = '',
}) => {
  const tones: Record<BadgeTone, string> = {
    neutral: 'bg-ink-900/[0.06] text-ink-800',
    gold: 'bg-gold-300/40 text-gold-700',
    green: 'bg-ink-700 text-white',
    onDark: 'bg-white/10 text-ink-50 ring-1 ring-inset ring-white/15',
  };
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[13px] font-semibold ${tones[tone]} ${className}`}>
      {children}
    </span>
  );
};

/** Icon in a soft rounded square. */
export const IconTile: React.FC<{ icon: React.ComponentType<{ className?: string }>; tone?: 'light' | 'dark' }> = ({ icon: Icon, tone = 'light' }) => (
  <span
    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${
      tone === 'dark' ? 'bg-gold-400/15 text-gold-300 ring-1 ring-inset ring-gold-400/30' : 'bg-ink-800 text-gold-300'
    }`}
  >
    <Icon className="h-6 w-6" />
  </span>
);

// Literal class names so Tailwind can detect them (dynamic `btn-${x}` strings get purged).
const WHATSAPP_VARIANTS = { primary: 'btn-primary', gold: 'btn-gold', whatsapp: 'btn-whatsapp' } as const;

/** Primary enrol button — opens WhatsApp with a pre-filled message. */
export const WhatsAppButton: React.FC<{
  message?: string;
  children?: React.ReactNode;
  variant?: 'primary' | 'gold' | 'whatsapp';
  size?: 'md' | 'lg';
  className?: string;
}> = ({ message, children = 'Enrol on WhatsApp', variant = 'primary', size = 'md', className = '' }) => (
  <button
    type="button"
    onClick={() => openWhatsApp(message)}
    className={`btn ${WHATSAPP_VARIANTS[variant]} ${size === 'lg' ? 'btn-lg' : ''} ${className}`}
  >
    <WhatsAppIcon className="h-5 w-5" />
    <span>{children}</span>
  </button>
);

/** Arabic text block, right-to-left, in the Qur'anic typeface. */
export const Arabic: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => (
  <p lang="ar" dir="rtl" className={`font-arabic leading-[2] ${className}`}>
    {children}
  </p>
);
