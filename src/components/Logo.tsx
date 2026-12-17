import React from 'react';

interface LogoProps {
  /** `dark` renders the wordmark for use on deep-green backgrounds. */
  tone?: 'light' | 'dark';
  className?: string;
}

/** The official Al Quran Hub mark, presented on its native gold plaque. */
export const LogoMark: React.FC<{ className?: string }> = ({ className = 'h-11 w-11' }) => (
  <span className={`flex shrink-0 items-center justify-center overflow-hidden rounded-lg bg-gradient-to-br from-gold-100 to-gold-50 shadow-sm ring-1 ring-gold-200/50 ${className}`}>
    <img src="/assets/logo-hub-mark.png" alt="" width={261} height={222} className="h-full w-full object-cover" />
  </span>
);

/** Site-wide brand lockup: the Al Quran Hub logo + wordmark. */
export const Logo: React.FC<LogoProps> = ({ tone = 'light', className = '' }) => (
  <span className={`inline-flex items-center gap-3 ${className}`}>
    <LogoMark className="h-14 w-14 sm:h-16 sm:w-16" />
    <span className={`font-display text-xl font-bold sm:text-2xl leading-tight tracking-tight ${tone === 'dark' ? 'text-white' : 'text-ink-900'}`}>
      Al Quran<br />Hub
    </span>
  </span>
);
