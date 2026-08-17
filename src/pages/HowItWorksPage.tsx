import React from 'react';
import { PageRoute } from '../types';
import { MessageCircle, Video, Calendar, Laptop, Smartphone, FileText, CheckCircle2 } from 'lucide-react';

interface HowItWorksPageProps {
  onNavigate: (page: PageRoute) => void;
  onOpenWhatsApp: (customText?: string) => void;
}

export const HowItWorksPage: React.FC<HowItWorksPageProps> = ({ onNavigate, onOpenWhatsApp }) => {
  const steps = [
    {
      number: '01',
      title: 'Select Your Program',
      description: 'Choose from our range of structured courses: Qur’an Memorization (Hifz), Murāja’ah, Tajweed, Nuru’l Bayan Recitation, Arabbiyyah, or Children’s Madrasah.',
      icon: FileText
    },
    {
      number: '02',
      title: 'Send a Message',
      description: 'Click any registration button or message us on WhatsApp with “I WANT TO JOIN”. Our team will respond to guide your enrollment.',
      icon: MessageCircle
    },
    {
      number: '03',
      title: 'Receive Your Schedule',
      description: 'We will confirm your preferred timing, group placement or private tutor assignment, and provide your virtual classroom link.',
      icon: Calendar
    },
    {
      number: '04',
      title: 'Join Live Classes',
      description: 'Connect to your live sessions via Google Meet, Zoom, or Telegram and begin reciting with real-time teacher guidance.',
      icon: Video
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-16">
      
      {/* Page Title Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-xs font-extrabold uppercase tracking-wider text-brand-gold-600 bg-brand-cream-200 px-3.5 py-1 rounded-full border border-brand-cream-300">
          Simple 4-Step Process
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-brand-brown-900">
          How Online Classes Work
        </h1>
        <p className="text-sm sm:text-base text-brand-brown-700 leading-relaxed max-w-2xl mx-auto">
          Studying at AL QURAN HUB ACADEMY is straightforward. Here is how you transition from enrollment to your first live class.
        </p>
      </div>

      {/* Balanced 4-Step Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
        {steps.map((step) => {
          const IconComp = step.icon;
          return (
            <div 
              key={step.number} 
              className="bg-white p-6 rounded-2xl border border-brand-cream-300 shadow-warm-sm flex flex-col justify-between space-y-4 hover:border-brand-gold-500 transition-all duration-200"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-black text-brand-cream-400">
                    {step.number}
                  </span>
                  <div className="p-2.5 rounded-xl bg-brand-brown-900 text-brand-gold-400">
                    <IconComp className="w-5 h-5" />
                  </div>
                </div>

                <h3 className="text-base font-extrabold text-brand-brown-900">
                  {step.title}
                </h3>

                <p className="text-xs text-brand-brown-700 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Balanced Technical & Class Setup Card */}
      <div className="bg-white rounded-3xl border border-brand-cream-300 p-6 sm:p-10 shadow-warm-md grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        
        {/* Technical Requirements Column */}
        <div className="lg:col-span-7 space-y-4">
          <span className="text-xs font-bold text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full border border-emerald-300">
            Class Setup
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-brown-900">
            What You Need To Get Started
          </h2>
          <p className="text-xs sm:text-sm text-brand-brown-700 leading-relaxed">
            Joining our virtual classroom requires only basic everyday devices:
          </p>

          <div className="space-y-2.5 pt-1">
            <div className="flex items-center gap-3 p-3 rounded-xl bg-brand-cream-50 border border-brand-cream-200">
              <Smartphone className="w-4 h-4 text-brand-gold-600 shrink-0" />
              <span className="text-xs font-bold text-brand-brown-900">Smartphone, Tablet, or Laptop</span>
            </div>

            <div className="flex items-center gap-3 p-3 rounded-xl bg-brand-cream-50 border border-brand-cream-200">
              <Laptop className="w-4 h-4 text-brand-orange-500 shrink-0" />
              <span className="text-xs font-bold text-brand-brown-900">Google Meet, Zoom, or Telegram App</span>
            </div>

            <div className="flex items-center gap-3 p-3 rounded-xl bg-brand-cream-50 border border-brand-cream-200">
              <MessageCircle className="w-4 h-4 text-emerald-600 shrink-0" />
              <span className="text-xs font-bold text-brand-brown-900">WhatsApp for Scheduling & Class Updates</span>
            </div>
          </div>
        </div>

        {/* Scheduling Overview & Single Primary CTA Column */}
        <div className="lg:col-span-5 bg-brand-brown-900 text-white p-6 sm:p-8 rounded-2xl border border-brand-gold-500/30 space-y-5">
          <div>
            <span className="text-xs font-bold text-brand-gold-400 uppercase tracking-wider block mb-1">
              Class Options
            </span>
            <h3 className="text-lg font-extrabold text-white">
              Flexible Scheduling Available
            </h3>
          </div>

          <div className="space-y-3 text-xs text-brand-cream-200">
            <div className="flex items-start gap-2.5 p-3 rounded-xl bg-brand-brown-800 border border-brand-gold-500/20">
              <CheckCircle2 className="w-4 h-4 text-brand-gold-400 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-white block">Group Classes</span>
                <span className="text-[11px] text-brand-cream-300">3 sessions weekly with small group sizes (up to 20 students).</span>
              </div>
            </div>

            <div className="flex items-start gap-2.5 p-3 rounded-xl bg-brand-brown-800 border border-brand-gold-500/20">
              <CheckCircle2 className="w-4 h-4 text-brand-gold-400 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-white block">Private 1-on-1 Classes</span>
                <span className="text-[11px] text-brand-cream-300">Customized schedule fitted around your personal availability.</span>
              </div>
            </div>
          </div>

          {/* Single Best-Fitting Action Button */}
          <button
            onClick={() => onOpenWhatsApp("I WANT TO JOIN")}
            className="w-full inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold py-3.5 px-6 rounded-xl text-xs sm:text-sm transition-all shadow-md active:scale-95"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Register via WhatsApp</span>
          </button>
        </div>

      </div>

    </div>
  );
};
