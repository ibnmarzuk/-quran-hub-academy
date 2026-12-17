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

/** Site-wide brand: the official Al Quran Hub logo, exactly as supplied. */
export const Logo: React.FC<LogoProps> = ({ className = '' }) => (
  <img
    src="/assets/logo-hub-full.png"
    alt="Al Quran Hub"
    width={360}
    height={276}
    className={`h-16 w-auto rounded-lg shadow-sm ring-1 ring-gold-200/50 sm:h-[72px] ${className}`}
  />
);
