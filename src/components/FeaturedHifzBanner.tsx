import React from 'react';
import { FEATURED_HIFZ_PROGRAM } from '../data/courses';
import { Sparkles, Calendar, Users, CheckCircle, ShieldCheck, ArrowRight } from 'lucide-react';
import { WhatsAppIcon } from './SocialIcons';

interface FeaturedHifzBannerProps {
  onOpenWhatsApp: (customText?: string) => void;
}

export const FeaturedHifzBanner: React.FC<FeaturedHifzBannerProps> = ({ onOpenWhatsApp }) => {
  return (
    <div className="relative rounded-3xl bg-gradient-to-br from-brand-brown-900 via-brand-brown-800 to-brand-brown-900 text-white p-8 sm:p-12 shadow-warm-lg overflow-hidden border border-brand-gold-500/30">
      
      {/* Background Decorative Lighting */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-gold-500/10 rounded-full filter blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-brand-orange-500/10 rounded-full filter blur-3xl pointer-events-none" />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        
        {/* Main Content Info */}
        <div className="lg:col-span-8 space-y-4">
          
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 bg-brand-orange-500 text-white text-xs font-black px-3 py-1 rounded-full uppercase tracking-wider shadow-sm">
              <Sparkles className="w-3.5 h-3.5" />
              Featured Batch
            </span>
            <span className="bg-brand-gold-500/20 text-brand-gold-300 border border-brand-gold-500/40 text-xs font-bold px-3 py-1 rounded-full">
              {FEATURED_HIFZ_PROGRAM.batchName}
            </span>
            <span className="bg-emerald-900/60 text-emerald-300 border border-emerald-500/30 text-xs font-bold px-3 py-1 rounded-full">
              {FEATURED_HIFZ_PROGRAM.status}
            </span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-extrabold text-white leading-tight">
            {FEATURED_HIFZ_PROGRAM.title}
          </h2>

          <p className="text-xl sm:text-2xl font-black text-brand-gold-400 font-serif tracking-wide">
            “{FEATURED_HIFZ_PROGRAM.headline}”
          </p>

          <p className="text-sm text-brand-cream-200 max-w-2xl leading-relaxed">
            Join our structured group Hifz program designed to maintain consistency, correct Tajweed, and help you memorize the Qur’an under qualified guidance at your own pace.
          </p>

          {/* Quick Specifications */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
            <div className="bg-brand-brown-800/80 backdrop-blur-md p-4 rounded-2xl border border-brand-gold-500/20 flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-brand-gold-500/20 text-brand-gold-400">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-brand-cream-300 block">Tuition</span>
                <span className="text-base font-extrabold text-white">{FEATURED_HIFZ_PROGRAM.pricing}</span>
              </div>
            </div>

            <div className="bg-brand-brown-800/80 backdrop-blur-md p-4 rounded-2xl border border-brand-gold-500/20 flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-brand-gold-500/20 text-brand-gold-400">
                <Calendar className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-brand-cream-300 block">Frequency</span>
                <span className="text-base font-extrabold text-white">{FEATURED_HIFZ_PROGRAM.schedule}</span>
              </div>
            </div>

            <div className="bg-brand-brown-800/80 backdrop-blur-md p-4 rounded-2xl border border-brand-gold-500/20 flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-brand-gold-500/20 text-brand-gold-400">
                <Users className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-brand-cream-300 block">Group Size</span>
                <span className="text-base font-extrabold text-white">{FEATURED_HIFZ_PROGRAM.slots}</span>
              </div>
            </div>
          </div>

        </div>

        {/* CTA Box */}
        <div className="lg:col-span-4 bg-brand-cream-50/10 backdrop-blur-md p-6 rounded-2xl border border-brand-gold-500/30 flex flex-col justify-between space-y-4">
          <div>
            <span className="text-xs font-bold text-brand-gold-300 uppercase tracking-wider block mb-1">
              How To Register
            </span>
            <p className="text-xs text-brand-cream-200 leading-relaxed font-medium">
              Ready to begin? Send us a WhatsApp message saying <strong className="text-emerald-400">“READY TO BEGIN”</strong> and our academy team will guide you through class onboarding.
            </p>
          </div>

          <div className="p-3.5 bg-brand-brown-950/80 rounded-xl border border-brand-gold-500/20">
            <span className="text-[11px] text-brand-cream-300 block font-medium">
              Send WhatsApp message:
            </span>
            <span className="text-sm font-extrabold text-emerald-400 block mt-1">
              “READY TO BEGIN”
            </span>
          </div>

          <button
            onClick={() => onOpenWhatsApp("READY TO BEGIN - 3rd Batch Online Group Qur’an Memorization Class")}
            className="w-full inline-flex items-center justify-center gap-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold py-3.5 px-6 rounded-xl text-sm transition-all shadow-md active:scale-95 cursor-pointer"
          >
            <WhatsAppIcon className="w-4 h-4 text-white" />
            <span>Send “READY TO BEGIN” on WhatsApp</span>
          </button>
        </div>

      </div>
    </div>
  );
};
