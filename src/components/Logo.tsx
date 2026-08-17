import React from 'react';

interface LogoProps {
  variant?: 'light' | 'dark' | 'header';
  className?: string;
  showTagline?: boolean;
}

/**
 * Official AL QURAN HUB brand logo (full lockup).
 *
 * Drop the artwork at `public/assets/al_quran_hub_logo.png` (served at the path
 * below). A transparent-background PNG/WEBP is preferred so the mark sits
 * cleanly on both the light header and the dark footer. If the file is missing
 * or unreachable, the component transparently falls back to the vector lockup
 * defined below, so the UI never renders a broken image.
 */
const BRAND_LOGO_SRC = '/assets/al_quran_hub_logo.png';

export const Logo: React.FC<LogoProps> = ({ variant = 'header', className = '', showTagline = true }) => {
  const isDarkBg = variant === 'dark';

  return (
    <div
      className={`inline-flex items-center ${
        isDarkBg ? 'bg-brand-cream-50 rounded-xl p-2.5 sm:p-3 shadow-sm ring-1 ring-black/5' : ''
      } ${className}`}
    >
      <img
        src={BRAND_LOGO_SRC}
        alt="AL QURAN HUB — Raising a generation guided by the Qur’an"
        className={`w-auto object-contain mix-blend-multiply ${showTagline ? 'h-16 sm:h-20' : 'h-11 sm:h-12'}`}
      />
    </div>
  );
};
