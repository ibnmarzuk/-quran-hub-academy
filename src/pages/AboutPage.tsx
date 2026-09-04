import React from 'react';
import { PageRoute } from '../types';
import { ShieldCheck, BookOpen, Heart, CheckCircle, MessageCircle, ArrowRight } from 'lucide-react';
import { WhatsAppIcon } from '../components/SocialIcons';

interface AboutPageProps {
  onNavigate: (page: PageRoute) => void;
  onOpenWhatsApp: (customText?: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate, onOpenWhatsApp }) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-16">
      
      {/* Header Banner */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="inline-flex items-center gap-1.5 bg-brand-cream-200 text-brand-brown-900 text-xs font-bold px-3 py-1 rounded-full border border-brand-cream-300">
          <ShieldCheck className="w-4 h-4 text-brand-gold-600" />
          Official RC Number: 8936505
        </span>

        <h1 className="text-3xl sm:text-5xl font-extrabold text-brand-brown-900">
          About AL QURAN HUB ACADEMY
        </h1>

        <p className="text-lg font-bold text-brand-gold-600 italic">
          “Raising a generation guided by the Qur’an”
        </p>

        <p className="text-sm sm:text-base text-brand-brown-700 leading-relaxed">
          AL QURAN HUB ACADEMY is an established online Quran educational institution operating under RC Number 8936505. We are dedicated to providing accessible, high-quality, and authentic Quranic education for students across all age groups and proficiency levels.
        </p>
      </div>

      {/* Brand Identity & Mission Card */}
      <div className="bg-white rounded-3xl border border-brand-cream-300 p-8 sm:p-12 shadow-warm-md grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 space-y-4">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-brown-900">
            Our Purpose & Vision
          </h2>

          <p className="text-sm text-brand-brown-700 leading-relaxed">
            Learning the Qur’an is a lifelong journey of devotion and personal growth. Our purpose is to make Quranic education clear, practical, structured, and reachable from the comfort of your home.
          </p>

          <p className="text-sm text-brand-brown-700 leading-relaxed">
            We focus on establishing strong foundations through <strong>Nuru’l Bayan</strong> for beginner readers, rigorous practical <strong>Tajweed</strong> application, systematic <strong>Qur’an Memorization (Hifz)</strong>, dedicated <strong>Murāja’ah (revision)</strong> for Huffāz, <strong>Arabbiyyah</strong> for Arabic understanding, and an all-in-one <strong>Full Madrasah Package</strong> for children.
          </p>

          <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="p-3.5 rounded-2xl bg-brand-cream-50 border border-brand-cream-200 flex items-center gap-2.5">
              <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0" />
              <span className="text-xs font-bold text-brand-brown-900">100% Online Classes</span>
            </div>

            <div className="p-3.5 rounded-2xl bg-brand-cream-50 border border-brand-cream-200 flex items-center gap-2.5">
              <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0" />
              <span className="text-xs font-bold text-brand-brown-900">Registered RC 8936505</span>
            </div>

            <div className="p-3.5 rounded-2xl bg-brand-cream-50 border border-brand-cream-200 flex items-center gap-2.5">
              <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0" />
              <span className="text-xs font-bold text-brand-brown-900">Group & Private Formats</span>
            </div>

            <div className="p-3.5 rounded-2xl bg-brand-cream-50 border border-brand-cream-200 flex items-center gap-2.5">
              <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0" />
              <span className="text-xs font-bold text-brand-brown-900">Children & Adult Friendly</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 bg-brand-brown-900 text-white p-8 rounded-2xl border border-brand-gold-500/30 space-y-6">
          <div className="space-y-2">
            <span className="text-xs font-bold text-brand-gold-400 uppercase tracking-wider block">
              Associated Brand
            </span>
            <h3 className="text-2xl font-black text-white">
              AL QURAN HUB
            </h3>
            <p className="text-xs text-brand-cream-300">
              Parent organization committed to Islamic values, Quranic literacy, and community growth.
            </p>
          </div>

          <div className="border-t border-brand-brown-700 pt-4 space-y-2 text-xs text-brand-cream-200">
            <div className="flex justify-between py-1 border-b border-brand-brown-800">
              <span className="text-brand-cream-400">Official Email:</span>
              <span className="font-semibold text-white">alquranhubacademy@gmail.com</span>
            </div>

            <div className="flex justify-between py-1 border-b border-brand-brown-800">
              <span className="text-brand-cream-400">WhatsApp / Phone:</span>
              <span className="font-semibold text-emerald-400">07068222628</span>
            </div>

            <div className="flex justify-between py-1">
              <span className="text-brand-cream-400">RC Number:</span>
              <span className="font-semibold text-brand-gold-400">8936505</span>
            </div>
          </div>

          <button
            onClick={() => onOpenWhatsApp("I WANT TO JOIN")}
            className="w-full inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold py-3.5 px-6 rounded-xl text-sm transition-all shadow-md active:scale-95"
          >
            <MessageCircle className="w-5 h-5" />
            <span>Chat on WhatsApp</span>
          </button>
        </div>
      </div>

      {/* Core Educational Values */}
      <div className="space-y-8">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl font-extrabold text-brand-brown-900">
            Our Core Methodology
          </h2>
          <p className="text-sm text-brand-brown-700 mt-2">
            Built on proven Quranic teaching methods to foster accuracy and love for the Qur’an.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-brand-cream-200 shadow-warm-sm space-y-3">
            <div className="p-3 w-12 h-12 rounded-xl bg-brand-brown-900 text-brand-gold-400 flex items-center justify-center font-bold">
              <BookOpen className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-brand-brown-900">Nuru’l Bayan Foundation</h3>
            <p className="text-xs text-brand-brown-700 leading-relaxed">
              We utilize Nuru’l Bayan to guide beginner readers step-by-step from raw letter shapes and vowels to fluid reading of Quranic text.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-brand-cream-200 shadow-warm-sm space-y-3">
            <div className="p-3 w-12 h-12 rounded-xl bg-brand-brown-900 text-brand-gold-400 flex items-center justify-center font-bold">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-brand-brown-900">Practical Tajweed</h3>
            <p className="text-xs text-brand-brown-700 leading-relaxed">
              Recitation is practiced live during every class so tutors can immediately correct letter articulation (Makhārij) and elongation rules.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-brand-cream-200 shadow-warm-sm space-y-3">
            <div className="p-3 w-12 h-12 rounded-xl bg-brand-brown-900 text-brand-gold-400 flex items-center justify-center font-bold">
              <Heart className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-brand-brown-900">Faith-Conscious Warmth</h3>
            <p className="text-xs text-brand-brown-700 leading-relaxed">
              We maintain a warm, respectful, and supportive environment where students feel encouraged to learn without anxiety.
            </p>
          </div>
        </div>
      </div>

      {/* CTA Footer */}
      <div className="bg-brand-brown-900 text-white p-8 sm:p-12 rounded-3xl border border-brand-gold-500/30 text-center space-y-5 shadow-warm-lg">
        <div className="max-w-2xl mx-auto space-y-3">
          <span className="text-xs font-black uppercase tracking-widest text-brand-gold-400 bg-brand-brown-800 px-3.5 py-1 rounded-full border border-brand-gold-500/30">
            Registration Ongoing
          </span>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Start Your Qur’an Journey Today
          </h3>
          <p className="text-sm sm:text-base text-brand-cream-100 leading-relaxed font-medium">
            Whether you're beginning your Hifz journey or looking for personalized guidance, <strong className="text-brand-gold-400 font-extrabold">AL QURAN HUB ACADEMY</strong> is here to support you.
          </p>
          <p className="text-xs sm:text-sm text-brand-cream-200">
            Ready to begin? Send us a WhatsApp message saying <span className="text-emerald-400 font-extrabold">“READY TO BEGIN”</span> and we will guide you through the next steps.
          </p>
        </div>

        <div className="pt-2 flex flex-wrap justify-center gap-3">
          <button
            onClick={() => onOpenWhatsApp("READY TO BEGIN")}
            className="inline-flex items-center gap-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold px-6 py-3.5 rounded-xl text-sm transition-all shadow-sm active:scale-95 cursor-pointer"
          >
            <WhatsAppIcon className="w-4 h-4 text-white" />
            <span>Send “READY TO BEGIN” on WhatsApp</span>
          </button>
          <button
            onClick={() => onNavigate('courses')}
            className="inline-flex items-center gap-2 bg-brand-brown-800 hover:bg-brand-brown-700 text-white font-bold px-6 py-3.5 rounded-xl border border-brand-gold-500/40 text-sm transition-all cursor-pointer"
          >
            <span>Explore All Courses</span>
            <ArrowRight className="w-4 h-4 text-brand-gold-400" />
          </button>
        </div>
      </div>

    </div>
  );
};
