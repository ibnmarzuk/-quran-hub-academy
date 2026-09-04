import React, { useState } from 'react';

interface LogoProps {
  variant?: 'light' | 'dark' | 'header';
  className?: string;
  showTagline?: boolean;
}

const BRAND_LOGO_SRC = '/assets/al_quran_hub_logo.png';

export const Logo: React.FC<LogoProps> = ({ variant = 'header', className = '', showTagline = true }) => {
  const [imageFailed, setImageFailed] = useState(false);
  const isDarkBg = variant === 'dark';

  if (imageFailed) {
    return (
      <div className={`flex items-center gap-2.5 ${className}`}>
        <div className="w-10 h-10 rounded-xl bg-brand-brown-900 text-brand-gold-400 font-extrabold flex items-center justify-center border border-brand-gold-500/40 text-sm shadow-sm">
          QH
        </div>
        <div className="flex flex-col text-left">
          <span className={`text-base font-extrabold tracking-tight ${isDarkBg ? 'text-white' : 'text-brand-brown-900'}`}>
            AL QURAN HUB
          </span>
          {showTagline && (
            <span className={`text-[10px] font-semibold ${isDarkBg ? 'text-brand-gold-400' : 'text-brand-brown-600'}`}>
              ACADEMY • RC 8936505
            </span>
          )}
        </div>
      </div>
    );
  }

  return (
    <div
      className={`inline-flex items-center transition-opacity hover:opacity-95 ${
        isDarkBg ? 'bg-white rounded-2xl p-2 shadow-sm ring-1 ring-white/20' : ''
      } ${className}`}
    >
      <img
        src={BRAND_LOGO_SRC}
        alt="AL QURAN HUB ACADEMY — Raising a generation guided by the Qur’an"
        onError={() => setImageFailed(true)}
        className={`w-auto object-contain ${
          isDarkBg 
            ? showTagline ? 'h-12 sm:h-14' : 'h-10 sm:h-11'
            : showTagline ? 'h-12 sm:h-14' : 'h-9 sm:h-10'
        }`}
      />
    </div>
  );
};

