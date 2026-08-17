import React, { useState } from 'react';
import { MessageCircle } from 'lucide-react';

interface WhatsAppFloatingButtonProps {
  onOpenWhatsApp: (customText?: string) => void;
}

export const WhatsAppFloatingButton: React.FC<WhatsAppFloatingButtonProps> = ({ onOpenWhatsApp }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-2">
      
      {/* Tooltip on Hover */}
      {isHovered && (
        <div className="bg-brand-brown-900 text-white px-4 py-2.5 rounded-2xl shadow-lg border border-brand-gold-500/40 text-xs max-w-xs transition-opacity duration-200 animate-fadeIn">
          <p className="font-semibold text-brand-cream-100 text-[11px] leading-snug">
            Send <span className="text-emerald-400 font-bold">“I WANT TO JOIN”</span> on WhatsApp for instant course enrollment support!
          </p>
        </div>
      )}

      {/* Main Floating Button */}
      <button
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onClick={() => onOpenWhatsApp("I WANT TO JOIN")}
        className="inline-flex items-center gap-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-4 py-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-200 active:scale-95 border-2 border-emerald-400/30 group"
        aria-label="Register on WhatsApp"
      >
        <MessageCircle className="w-5 h-5" />
        <span className="text-xs font-extrabold hidden sm:inline">Register on WhatsApp</span>
      </button>

    </div>
  );
};
