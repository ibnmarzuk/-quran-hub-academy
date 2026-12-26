import React from 'react';
import { WhatsAppIcon } from './SocialIcons';
import { openWhatsApp } from '../lib/whatsapp';

export const WhatsAppFloatingButton: React.FC = () => (
  <button
    type="button"
    onClick={() =>
      openWhatsApp(
        'As salaamu aleikum wa rahmatullahi wa barakatuh AL QURAN HUB.\n\nI want to connect with you, my name is...'
      )
    }
    className="group fixed bottom-5 right-5 z-30 flex h-14 items-center gap-0 rounded-full bg-whatsapp pl-[15px] pr-[15px] text-white shadow-lift transition-all duration-300 hover:bg-whatsapp-dark sm:bottom-6 sm:right-6 sm:hover:gap-2.5 sm:hover:pr-5"
    aria-label="Chat with us on WhatsApp"
  >
    <WhatsAppIcon className="h-[26px] w-[26px] shrink-0" />
    <span className="max-w-0 overflow-hidden whitespace-nowrap text-[15px] font-semibold opacity-0 transition-all duration-300 group-hover:max-w-[160px] group-hover:opacity-100 group-focus-visible:max-w-[160px] group-focus-visible:opacity-100">
      Chat on WhatsApp
    </span>
  </button>
);
