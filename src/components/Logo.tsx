import React from 'react';

interface LogoProps {
  /** `dark` renders for use on deep-green backgrounds. */
  tone?: 'light' | 'dark';
  className?: string;
}

/** Eight-point star (khātam) inside a rounded square — the academy mark. */
export const LogoMark: React.FC<{ className?: string; tone?: 'light' | 'dark' }> = ({ className = 'h-10 w-10', tone = 'light' }) => (
  <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
    <rect width="48" height="48" rx="12" className={tone === 'dark' ? 'fill-gold-400' : 'fill-ink-800'} />
    <path
      d="M24 8.5 28.2 17.6 37.4 13.4 33.2 22.6 42 24 33.2 25.4 37.4 34.6 28.2 30.4 24 39.5 19.8 30.4 10.6 34.6 14.8 25.4 6 24 14.8 22.6 10.6 13.4 19.8 17.6Z"
      className={tone === 'dark' ? 'fill-ink-900' : 'fill-gold-400'}
    />
    <circle cx="24" cy="24" r="4.2" className={tone === 'dark' ? 'fill-gold-400' : 'fill-ink-800'} />
  </svg>
);

export const Logo: React.FC<LogoProps> = ({ tone = 'light', className = '' }) => {
  const dark = tone === 'dark';
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <LogoMark tone={tone} className="h-10 w-10 shrink-0" />
      <span className="flex flex-col leading-none">
        <span className={`font-display text-[22px] font-semibold tracking-tight ${dark ? 'text-white' : 'text-ink-900'}`}>
          Al Quran Hub
        </span>
        <span className={`mt-1 text-[10.5px] font-semibold uppercase tracking-[0.32em] ${dark ? 'text-gold-300' : 'text-gold-600'}`}>
          Academy
        </span>
      </span>
    </span>
  );
};
