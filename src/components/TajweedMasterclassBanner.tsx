import React from 'react';
import { TAJWEED_MASTERCLASS } from '../data/courses';
import { Award, BookOpen, CheckCircle, Clock, Video, FileCheck, MessageCircle, Sparkles } from 'lucide-react';

interface TajweedMasterclassBannerProps {
  onOpenWhatsApp: (customText?: string) => void;
}

export const TajweedMasterclassBanner: React.FC<TajweedMasterclassBannerProps> = ({ onOpenWhatsApp }) => {
  return (
    <div className="bg-white rounded-3xl border border-brand-cream-300 p-8 sm:p-10 shadow-warm-md relative overflow-hidden">
      
      {/* Top Banner Tag */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6 border-b border-brand-cream-200 pb-4">
        <div className="flex items-center gap-2">
          <span className="bg-brand-brown-900 text-brand-gold-400 font-extrabold text-xs px-3 py-1 rounded-full border border-brand-gold-500/30">
            {TAJWEED_MASTERCLASS.edition}
          </span>
          <span className="bg-sky-100 text-sky-800 text-xs font-bold px-3 py-1 rounded-full">
            Platform: {TAJWEED_MASTERCLASS.platform}
          </span>
        </div>
        
        <span className="text-xs font-bold text-brand-orange-600 bg-orange-50 px-3 py-1 rounded-full border border-orange-200">
          {TAJWEED_MASTERCLASS.slotsLimit}
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        
        {/* Course Core Info */}
        <div className="lg:col-span-7 space-y-4">
          <h3 className="text-2xl sm:text-3xl font-extrabold text-brand-brown-900">
            {TAJWEED_MASTERCLASS.title}
          </h3>

          <p className="text-sm font-semibold text-brand-brown-700">
            {TAJWEED_MASTERCLASS.subtitle}
          </p>

          {/* Book Highlight Card */}
          <div className="p-4 rounded-2xl bg-brand-cream-50 border border-brand-cream-300 flex items-start gap-3">
            <div className="p-2.5 rounded-xl bg-brand-gold-500/20 text-brand-gold-600 shrink-0">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-brand-brown-600 block">Core Text</span>
              <span className="text-sm font-black text-brand-brown-900">{TAJWEED_MASTERCLASS.textbook}</span>
            </div>
          </div>

          {/* Benefits Grid */}
          <div className="space-y-2 pt-2">
            <span className="text-xs font-extrabold uppercase tracking-wider text-brand-brown-600 block mb-1">
              Benefits of Enrollment
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {TAJWEED_MASTERCLASS.benefits.map((benefit, idx) => (
                <div key={idx} className="flex items-start gap-2 text-xs text-brand-brown-800">
                  <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{benefit}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Pricing & Offer Card */}
        <div className="lg:col-span-5 bg-brand-brown-900 text-white p-6 sm:p-8 rounded-2xl border border-brand-gold-500/30 space-y-5">
          <div className="text-center border-b border-brand-brown-700 pb-4">
            <span className="text-xs font-bold text-brand-gold-400 uppercase tracking-widest block">
              Special Campaign Pricing
            </span>
            <p className="text-[11px] text-brand-cream-300 mt-1">
              Limited introductory slots available
            </p>
          </div>

          <div className="space-y-3">
            {/* Early Bird */}
            <div className="p-3.5 rounded-xl bg-brand-brown-800 border border-brand-gold-500/30 flex items-center justify-between">
              <div>
                <span className="text-xs font-extrabold text-brand-gold-400 block">Early Bird Offer</span>
                <span className="text-[11px] text-brand-cream-300">(First 20 Students)</span>
              </div>
              <span className="text-lg font-black text-white">₦10,000</span>
            </div>

            {/* Late Reg */}
            <div className="p-3.5 rounded-xl bg-brand-brown-800/60 border border-brand-brown-700 flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-brand-cream-200 block">Late Registration</span>
                <span className="text-[11px] text-brand-cream-400">(Last 10 Students)</span>
              </div>
              <span className="text-lg font-bold text-brand-cream-300">₦15,000</span>
            </div>
          </div>

          <button
            onClick={() => onOpenWhatsApp(TAJWEED_MASTERCLASS.whatsappText)}
            className="w-full inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3.5 px-6 rounded-xl text-sm transition-all shadow-md active:scale-95"
          >
            <MessageCircle className="w-5 h-5" />
            <span>Register for Masterclass</span>
          </button>
        </div>

      </div>
    </div>
  );
};
