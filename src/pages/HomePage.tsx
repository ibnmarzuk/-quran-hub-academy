import React from 'react';
import { PageRoute, Course } from '../types';
import { COURSES } from '../data/courses';
import { FeaturedHifzBanner } from '../components/FeaturedHifzBanner';
import { TajweedMasterclassBanner } from '../components/TajweedMasterclassBanner';
import { CourseCard } from '../components/CourseCard';
import { 
  BookOpen, 
  MessageCircle, 
  ShieldCheck, 
  Sparkles, 
  CheckCircle, 
  ArrowRight, 
  Video, 
  Clock, 
  Award,
  Users
} from 'lucide-react';

interface HomePageProps {
  onNavigate: (page: PageRoute) => void;
  onSelectCourse: (course: Course) => void;
  onOpenWhatsApp: (customText?: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate, onSelectCourse, onOpenWhatsApp }) => {
  return (
    <div className="space-y-16 sm:space-y-24 pb-12">
      
      {/* HERO SECTION */}
      <section className="relative pt-6 sm:pt-12 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Copy Column */}
            <div className="lg:col-span-7 space-y-6 text-left">
              
              {/* 3rd Batch Group Hifz High-Visibility Announcement Badge */}
              <div className="inline-flex flex-wrap items-center gap-2 bg-gradient-to-r from-brand-brown-900 to-brand-brown-800 text-white px-4 py-2 rounded-full text-xs font-bold border border-brand-gold-500/40 shadow-md">
                <span className="bg-brand-orange-500 text-white text-[10px] uppercase font-black px-2 py-0.5 rounded-full">
                  Batch Spotlight
                </span>
                <span className="text-brand-gold-400 font-extrabold flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 text-brand-gold-400" />
                  3rd Batch Group Hifz Class Ongoing
                </span>
                <span className="text-brand-cream-300 hidden sm:inline">• ₦5,000/month (3x Weekly)</span>
              </div>

              {/* Main Headline */}
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-brand-brown-900 tracking-tight leading-[1.15]">
                Learn the Qur’an. <br className="hidden sm:inline" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-gold-600 via-brand-orange-500 to-brand-brown-700">
                  Strengthen Your Recitation.
                </span> <br className="hidden sm:inline" />
                Grow With Guidance.
              </h1>

              {/* Quran Verse Accent */}
              <div className="p-3 bg-brand-cream-100/80 border-l-4 border-brand-gold-500 rounded-r-xl">
                <p className="font-quran text-lg text-brand-brown-800 dir-rtl text-right">
                  وَرَتِّلِ الْقُرْآنَ تَرْتِيلًا
                </p>
                <p className="text-xs text-brand-brown-600 italic mt-0.5">
                  “...and recite the Qur'an with measured recitation.” (Surah Al-Muzzammil 73:4)
                </p>
              </div>

              {/* Supporting Message */}
              <p className="text-base sm:text-lg text-brand-brown-700 leading-relaxed max-w-2xl">
                Structured online Quran learning designed to help you recite correctly, memorize consistently, and build a deep, lasting connection with the Book of Allah.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  onClick={() => onNavigate('registration')}
                  className="inline-flex items-center gap-2.5 bg-brand-brown-900 hover:bg-brand-brown-800 text-white font-extrabold px-6 py-4 rounded-2xl shadow-warm-md hover:shadow-warm-lg transition-all duration-200 active:scale-95 text-sm sm:text-base border border-brand-brown-700"
                >
                  <BookOpen className="w-5 h-5 text-brand-gold-400" />
                  <span>Start Your Quran Journey</span>
                </button>

                <button
                  onClick={() => onNavigate('courses')}
                  className="inline-flex items-center gap-2 bg-brand-cream-200 hover:bg-brand-cream-300 text-brand-brown-900 font-bold px-6 py-4 rounded-2xl transition-all duration-200 text-sm sm:text-base border border-brand-cream-300"
                >
                  <span>Explore Courses</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>

            </div>

            {/* Right Hero Image Card */}
            <div className="lg:col-span-5 relative">
              
              <div className="relative rounded-3xl overflow-hidden shadow-warm-lg border-4 border-white bg-white p-2">
                <img 
                  src="/assets/quran_rehal_hero.png" 
                  alt="Holy Quran on wooden rehal stand - AL QURAN HUB ACADEMY" 
                  className="w-full h-auto max-h-[460px] object-cover rounded-2xl shadow-inner"
                />
                
                {/* Floating Tag Overlay */}
                <div className="absolute bottom-6 left-6 right-6 bg-brand-brown-900/95 backdrop-blur-md p-4 rounded-2xl border border-brand-gold-500/40 text-white space-y-1">
                  <div className="flex items-center justify-between text-xs text-brand-gold-400 font-bold">
                    <span>AL QURAN HUB ACADEMY</span>
                    <span className="flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      RC: 8936505
                    </span>
                  </div>
                  <p className="text-xs text-brand-cream-200 font-medium">
                    Raising a generation guided by the Qur’an
                  </p>
                </div>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* TRUST & INTRODUCTION BAR */}
      <section className="bg-brand-cream-100/60 py-10 border-y border-brand-cream-200 bg-islamic-pattern">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center md:text-left">
            
            <div className="flex flex-col md:flex-row items-center md:items-start gap-4 p-5 bg-white rounded-2xl border border-brand-cream-200 shadow-warm-sm">
              <div className="p-3 rounded-2xl bg-brand-brown-900 text-brand-gold-400 shrink-0">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-extrabold text-brand-brown-900 text-sm sm:text-base">Registered & Trustworthy</h3>
                <p className="text-xs text-brand-brown-700 mt-1 leading-relaxed">
                  Official RC Number 8936505. Transparent standards, sincere care, and authentic Islamic environment.
                </p>
              </div>
            </div>

            <div className="flex flex-col md:flex-row items-center md:items-start gap-4 p-5 bg-white rounded-2xl border border-brand-cream-200 shadow-warm-sm">
              <div className="p-3 rounded-2xl bg-brand-brown-900 text-brand-gold-400 shrink-0">
                <Video className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-extrabold text-brand-brown-900 text-sm sm:text-base">100% Live Online Classes</h3>
                <p className="text-xs text-brand-brown-700 mt-1 leading-relaxed">
                  Interactive video sessions via Google Meet, Zoom, and Telegram with real-time vocal feedback.
                </p>
              </div>
            </div>

            <div className="flex flex-col md:flex-row items-center md:items-start gap-4 p-5 bg-white rounded-2xl border border-brand-cream-200 shadow-warm-sm">
              <div className="p-3 rounded-2xl bg-brand-brown-900 text-brand-gold-400 shrink-0">
                <BookOpen className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-extrabold text-brand-brown-900 text-sm sm:text-base">Structured Methodology</h3>
                <p className="text-xs text-brand-brown-700 mt-1 leading-relaxed">
                  Nuru’l Bayan foundation for beginners, practical Tajweed, and systematic Hifz & Murāja’ah.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* FEATURED HIFZ PROGRAM BANNER (3rd Batch) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FeaturedHifzBanner onOpenWhatsApp={onOpenWhatsApp} />
      </section>

      {/* TAJWEED MASTERCLASS CAMPAIGN BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <TajweedMasterclassBanner onOpenWhatsApp={onOpenWhatsApp} />
      </section>

      {/* COURSES CATALOG OVERVIEW */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-black uppercase tracking-widest text-brand-gold-600 bg-brand-cream-200 px-3 py-1 rounded-full">
            Our Programs
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-brown-900">
            Available Courses at AL QURAN HUB ACADEMY
          </h2>
          <p className="text-sm text-brand-brown-700 leading-relaxed">
            Whether you are a beginner starting from scratch or a Hafiz seeking structured revision, we offer tailored programs for every age and level.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {COURSES.map((course) => (
            <CourseCard
              key={course.id}
              course={course}
              onSelectCourse={onSelectCourse}
              onOpenWhatsApp={onOpenWhatsApp}
            />
          ))}
        </div>

        <div className="text-center pt-4">
          <button
            onClick={() => onNavigate('courses')}
            className="inline-flex items-center gap-2 bg-brand-cream-200 hover:bg-brand-cream-300 text-brand-brown-900 font-extrabold px-6 py-3.5 rounded-2xl text-sm transition-all border border-brand-cream-300"
          >
            <span>View All Program Details</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </section>

      {/* ONLINE LEARNING EXPERIENCE SHOWCASE */}
      <section className="bg-brand-brown-900 text-white py-16 bg-dark-pattern relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-6 space-y-6">
              <span className="text-xs font-bold text-brand-gold-400 uppercase tracking-widest bg-brand-brown-800 px-3 py-1 rounded-full border border-brand-gold-500/30">
                Virtual Classroom
              </span>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight">
                How Online Learning Operates
              </h2>

              <p className="text-sm sm:text-base text-brand-cream-200 leading-relaxed">
                We combine modern virtual tools with traditional Islamic recitation pedagogy. Live interaction ensures immediate vocal correction of letter articulation (Makhārij) and Tajweed rules.
              </p>

              <div className="space-y-4">
                <div className="flex items-start gap-3 bg-brand-brown-800/80 p-4 rounded-2xl border border-brand-gold-500/20">
                  <Video className="w-5 h-5 text-brand-gold-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-bold text-white">Live Video Recitation</h4>
                    <p className="text-xs text-brand-cream-300 mt-0.5">Classes held on Google Meet, Zoom, or Telegram with instant teacher feedback.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 bg-brand-brown-800/80 p-4 rounded-2xl border border-brand-gold-500/20">
                  <Clock className="w-5 h-5 text-brand-gold-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-bold text-white">Flexible Pacing</h4>
                    <p className="text-xs text-brand-cream-300 mt-0.5">3 sessions weekly for group classes, or customized times for 1-on-1 private sessions.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 bg-brand-brown-800/80 p-4 rounded-2xl border border-brand-gold-500/20">
                  <Award className="w-5 h-5 text-brand-gold-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-bold text-white">Assessment & Certificates</h4>
                    <p className="text-xs text-brand-cream-300 mt-0.5">Periodic exams to measure retention and certificates upon successful completion.</p>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => onNavigate('how-it-works')}
                  className="inline-flex items-center gap-2 bg-brand-gold-500 hover:bg-brand-gold-600 text-brand-brown-950 font-black px-6 py-3.5 rounded-2xl text-sm transition-all shadow-md"
                >
                  <span>Read Full How It Works Guide</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-brand-gold-500/30 p-2 bg-brand-brown-950">
                <img 
                  src="/assets/online_class_learning.png" 
                  alt="Online Quran recitation session mockup - AL QURAN HUB ACADEMY" 
                  className="w-full h-auto object-cover rounded-2xl"
                />
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* CHILDREN'S MADRASAH SPOTLIGHT */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl border border-brand-cream-300 p-8 sm:p-12 shadow-warm-md overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden border-2 border-brand-cream-300 shadow-warm-sm">
                <img 
                  src="/assets/children_madrasah.png" 
                  alt="Children studying Quran together - AL QURAN HUB ACADEMY" 
                  className="w-full h-auto max-h-[380px] object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4 text-left">
              <span className="text-xs font-bold text-orange-700 bg-orange-100 px-3 py-1 rounded-full border border-orange-200">
                Specialized Children’s Package
              </span>

              <h2 className="text-2xl sm:text-4xl font-extrabold text-brand-brown-900">
                Full Madrasah Package for Children
              </h2>

              <p className="text-sm text-brand-brown-700 leading-relaxed">
                Nurture your children’s hearts with authentic Islamic knowledge. Our holistic Madrasah program combines five fundamental disciplines in a patient, child-friendly environment:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div className="flex items-center gap-2.5 p-3 rounded-xl bg-brand-cream-50 border border-brand-cream-200">
                  <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span className="text-xs font-bold text-brand-brown-900">Qur’an Recitation & Hifz</span>
                </div>

                <div className="flex items-center gap-2.5 p-3 rounded-xl bg-brand-cream-50 border border-brand-cream-200">
                  <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span className="text-xs font-bold text-brand-brown-900">Daily Adhkār & Supplications</span>
                </div>

                <div className="flex items-center gap-2.5 p-3 rounded-xl bg-brand-cream-50 border border-brand-cream-200">
                  <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span className="text-xs font-bold text-brand-brown-900">Tarbiyyah & Character</span>
                </div>

                <div className="flex items-center gap-2.5 p-3 rounded-xl bg-brand-cream-50 border border-brand-cream-200">
                  <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span className="text-xs font-bold text-brand-brown-900">Arabbiyyah (Arabic)</span>
                </div>

                <div className="flex items-center gap-2.5 p-3 rounded-xl sm:col-span-2 bg-brand-cream-50 border border-brand-cream-200">
                  <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span className="text-xs font-bold text-brand-brown-900">Nuru’l Bayan Phonics Reading Base</span>
                </div>
              </div>

              <div className="pt-4 flex flex-wrap items-center gap-3">
                <button
                  onClick={() => onOpenWhatsApp("I WANT TO REGISTER MY CHILD FOR THE FULL MADRASAH PACKAGE")}
                  className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold px-6 py-3.5 rounded-2xl text-sm transition-all shadow-sm"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Register Child via WhatsApp</span>
                </button>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* FINAL HOMEPAGE CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-r from-brand-brown-900 via-brand-brown-800 to-brand-brown-900 text-white p-8 sm:p-12 text-center space-y-6 shadow-warm-lg border border-brand-gold-500/30 relative overflow-hidden">
          
          <div className="max-w-3xl mx-auto space-y-4">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
              Start Your Qur’an Journey Today
            </h2>
            <p className="text-brand-cream-200 text-sm sm:text-base leading-relaxed">
              Join our ongoing 3rd Batch Group Hifz Class or explore private 1-on-1 tutoring designed for your schedule.
            </p>
          </div>

          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={() => onOpenWhatsApp("I WANT TO JOIN")}
              className="inline-flex items-center gap-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold px-8 py-4 rounded-2xl shadow-lg transition-all text-base active:scale-95"
            >
              <MessageCircle className="w-5 h-5" />
              <span>Register via WhatsApp</span>
            </button>

            <button
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-2 bg-brand-brown-800 hover:bg-brand-brown-700 text-white font-bold px-6 py-4 rounded-2xl border border-brand-gold-500/40 text-sm transition-all"
            >
              <span>Contact Academy Office</span>
            </button>
          </div>
        </div>
      </section>

    </div>
  );
};
