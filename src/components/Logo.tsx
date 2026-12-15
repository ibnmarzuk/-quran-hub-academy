import React from 'react';

interface LogoProps {
  /** `dark` renders the wordmark for use on deep-green backgrounds. */
  tone?: 'light' | 'dark';
  className?: string;
}

/** The official Al Quran Hub mark, presented on its native gold plaque. */
export const LogoMark: React.FC<{ className?: string }> = ({ className = 'h-11 w-[52px]' }) => (
  <span className={`flex shrink-0 items-center justify-center overflow-hidden rounded-xl bg-plaque shadow-soft ring-1 ring-ink-900/10 ${className}`}>
    <img src="/assets/logo-hub-mark.png" alt="" width={261} height={222} className="h-full w-full object-cover" />
  </span>
);

/** Site-wide brand lockup: the Al Quran Hub logo + wordmark. */
export const Logo: React.FC<LogoProps> = ({ tone = 'light', className = '' }) => (
  <span className={`inline-flex items-center gap-3 ${className}`}>
    <LogoMark />
    <span className={`font-display text-[24px] font-semibold leading-none tracking-tight ${tone === 'dark' ? 'text-white' : 'text-ink-900'}`}>
      Al Quran Hub
    </span>
  </span>
);
