import React from 'react';
import { PageRoute, Course } from '../types';
import { COURSES, FEATURED_HIFZ_PROGRAM } from '../data/courses';
import { CourseCard } from '../components/CourseCard';
import { 
  BookOpen, 
  ShieldCheck, 
  Sparkles, 
  CheckCircle, 
  ArrowRight, 
  Video, 
  Users,
  HelpCircle
} from 'lucide-react';
import { 
  WhatsAppIcon
} from '../components/SocialIcons';
import { TypewriterHeadline } from '../components/TypewriterHeadline';

interface HomePageProps {
  onNavigate: (page: PageRoute) => void;
  onSelectCourse: (course: Course) => void;
  onOpenWhatsApp: (customText?: string) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate, onSelectCourse, onOpenWhatsApp }) => {
  return (
    <div className="space-y-16 sm:space-y-24 pb-16">
      
      {/* 1. HERO SECTION */}
      <section id="hero" className="relative pt-6 sm:pt-10 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            
            {/* Left Copy Column */}
            <div className="lg:col-span-7 space-y-6 text-left">
              
              {/* Main Headline with Typewriter Animation */}
              <TypewriterHeadline />

              {/* Quran Ayah Bar */}
              <div className="p-3.5 bg-brand-cream-100 rounded-2xl border-l-4 border-brand-gold-500">
                <p className="font-quran text-lg text-brand-brown-900 text-right dir-rtl leading-relaxed">
                  وَرَتِّلِ الْقُرْآنَ تَرْتِيلًا
                </p>
                <p className="text-xs text-brand-brown-600 font-medium italic mt-1">
                  “...and recite the Qur'an with measured recitation.” (Surah Al-Muzzammil 73:4)
                </p>
              </div>

              {/* Precise Supporting Copy */}
              <p className="text-base sm:text-lg text-brand-brown-700 leading-relaxed max-w-2xl">
                AL QURAN HUB ACADEMY provides structured online Quran learning in memorization, Tajweed, Murāja’ah, recitation, Arabic and children's Islamic education.
              </p>

              {/* 2 Primary CTAs */}
              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                
                {/* 1. Start Your Quran Journey */}
                <button
                  id="hero-start-journey-btn"
                  onClick={() => onNavigate('registration')}
                  className="inline-flex items-center gap-2 bg-brand-brown-900 hover:bg-brand-brown-800 text-white font-extrabold px-6 py-3.5 rounded-xl shadow-warm-md hover:shadow-warm-lg transition-all duration-200 active:scale-95 text-sm sm:text-base border border-brand-brown-700 cursor-pointer"
                >
                  <BookOpen className="w-4 h-4 text-brand-gold-400" />
                  <span>Start Your Quran Journey</span>
                </button>

                {/* 2. Explore Courses */}
                <button
                  id="hero-explore-courses-btn"
                  onClick={() => onNavigate('courses')}
                  className="inline-flex items-center gap-1.5 bg-brand-cream-200 hover:bg-brand-cream-300 text-brand-brown-900 font-bold px-5 py-3.5 rounded-xl transition-all duration-200 text-sm sm:text-base border border-brand-cream-300 cursor-pointer"
                >
                  <span>Explore Courses</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

              </div>
            </div>

            {/* Right Hero Image Card: Single strong uploaded Quran artwork */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-3xl overflow-hidden shadow-warm-lg border border-brand-cream-300 bg-white p-3">
                <img 
                  src="/assets/quran_rehal_hero.png" 
                  alt="Holy Quran on wooden rehal stand - AL QURAN HUB ACADEMY" 
                  className="w-full h-auto max-h-[440px] object-cover rounded-2xl"
                />
                
                {/* Brand Overlay Badge */}
                <div className="absolute bottom-6 left-6 right-6 bg-brand-brown-900/95 backdrop-blur-md p-4 rounded-2xl border border-brand-gold-500/40 text-white space-y-1">
                  <div className="text-xs text-brand-gold-400 font-bold">
                    <span>AL QURAN HUB ACADEMY</span>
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

      {/* 2. BRIEF ACADEMY INTRODUCTION */}
      <section id="about-intro" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl border border-brand-cream-300 p-8 sm:p-12 shadow-warm-sm space-y-6">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-brand-cream-200 pb-6">
            <div className="max-w-2xl space-y-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-gold-600 uppercase tracking-wider bg-brand-cream-100 px-3 py-1 rounded-full border border-brand-cream-200">
                <ShieldCheck className="w-3.5 h-3.5" />
                About AL QURAN HUB ACADEMY (RC: 8936505)
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-brown-900 tracking-tight">
                Raising a Generation Guided by the Qur’an
              </h2>
              <p className="text-sm text-brand-brown-700 leading-relaxed">
                AL QURAN HUB ACADEMY is an accredited online Quran institution dedicated to providing accessible, structured, and authentic Islamic learning globally.
              </p>
            </div>
            
            <button
              onClick={() => onNavigate('about')}
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-extrabold text-brand-brown-900 hover:text-brand-gold-600 transition-colors shrink-0 cursor-pointer"
            >
              <span>Learn more about us</span>
              <ArrowRight className="w-4 h-4 text-brand-gold-500" />
            </button>
          </div>

          {/* 4 Core Pillars */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 pt-1">
            
            <div className="p-4 rounded-2xl bg-brand-cream-50 border border-brand-cream-200 space-y-1.5">
              <div className="w-9 h-9 rounded-xl bg-brand-brown-900 text-brand-gold-400 flex items-center justify-center font-bold">
                <BookOpen className="w-4 h-4" />
              </div>
              <h3 className="font-extrabold text-brand-brown-900 text-xs sm:text-sm">Structured Methodology</h3>
              <p className="text-xs text-brand-brown-700 leading-relaxed">
                Nuru’l Bayan foundation, systematic Tajweed rules, and manageable Hifz targets.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-brand-cream-50 border border-brand-cream-200 space-y-1.5">
              <div className="w-9 h-9 rounded-xl bg-brand-brown-900 text-brand-gold-400 flex items-center justify-center font-bold">
                <Video className="w-4 h-4" />
              </div>
              <h3 className="font-extrabold text-brand-brown-900 text-xs sm:text-sm">100% Live Instruction</h3>
              <p className="text-xs text-brand-brown-700 leading-relaxed">
                Interactive video sessions on Google Meet, Zoom, and Telegram with live teacher feedback.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-brand-cream-50 border border-brand-cream-200 space-y-1.5">
              <div className="w-9 h-9 rounded-xl bg-brand-brown-900 text-brand-gold-400 flex items-center justify-center font-bold">
                <Users className="w-4 h-4" />
              </div>
              <h3 className="font-extrabold text-brand-brown-900 text-xs sm:text-sm">Small Cohorts & 1-on-1</h3>
              <p className="text-xs text-brand-brown-700 leading-relaxed">
                Max 20 students per group cohort, or personalized 1-on-1 private tutoring.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-brand-cream-50 border border-brand-cream-200 space-y-1.5">
              <div className="w-9 h-9 rounded-xl bg-brand-brown-900 text-brand-gold-400 flex items-center justify-center font-bold">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <h3 className="font-extrabold text-brand-brown-900 text-xs sm:text-sm">Verified & Accountable</h3>
              <p className="text-xs text-brand-brown-700 leading-relaxed">
                Registered under RC Number 8936505 ensuring trustworthy educational administration.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* 3. COURSES PREVIEW SECTION */}
      <section id="courses-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <span className="text-xs font-extrabold uppercase tracking-widest text-brand-gold-600 bg-brand-cream-200 px-3.5 py-1 rounded-full border border-brand-cream-300">
              Academy Curriculum
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-brand-brown-900 tracking-tight">
              Our Core Online Programs
            </h2>
            <p className="text-sm text-brand-brown-700 leading-relaxed max-w-2xl">
              From Arabic phonetics to complete memorization and Tajweed mastery, we offer structured courses for all ages.
            </p>
          </div>

          <button
            onClick={() => onNavigate('courses')}
            className="inline-flex items-center gap-2 bg-brand-brown-900 hover:bg-brand-brown-800 text-white font-extrabold px-5 py-3 rounded-xl text-xs sm:text-sm transition-all shrink-0 cursor-pointer shadow-sm"
          >
            <span>View All Courses</span>
            <ArrowRight className="w-4 h-4 text-brand-gold-400" />
          </button>
        </div>

        {/* 3 Popular Courses Preview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {COURSES.slice(0, 3).map((course) => (
            <CourseCard
              key={course.id}
              course={course}
              onSelectCourse={onSelectCourse}
              onOpenWhatsApp={onOpenWhatsApp}
            />
          ))}
        </div>

      </section>

      {/* 4. FEATURED CURRENT HIFZ PROGRAM (3rd Batch) */}
      <section id="featured-hifz" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="relative rounded-3xl bg-brand-brown-900 text-white p-8 sm:p-12 shadow-warm-lg overflow-hidden border border-brand-gold-500/30">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-8 space-y-4">
              
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 bg-brand-orange-500 text-white text-xs font-black px-3 py-1 rounded-full uppercase tracking-wider shadow-sm">
                  <Sparkles className="w-3.5 h-3.5" />
                  Featured Batch
                </span>
                <span className="bg-brand-gold-500/20 text-brand-gold-300 border border-brand-gold-500/40 text-xs font-bold px-3 py-1 rounded-full">
                  {FEATURED_HIFZ_PROGRAM.batchName}
                </span>
                <span className="bg-emerald-900/70 text-emerald-300 border border-emerald-500/40 text-xs font-bold px-3 py-1 rounded-full">
                  {FEATURED_HIFZ_PROGRAM.status}
                </span>
              </div>

              <h3 className="text-2xl sm:text-4xl font-extrabold text-white leading-tight">
                {FEATURED_HIFZ_PROGRAM.title}
              </h3>

              <p className="text-xl sm:text-2xl font-black text-brand-gold-400 font-serif tracking-wide">
                “{FEATURED_HIFZ_PROGRAM.headline}”
              </p>

              <p className="text-sm text-brand-cream-200 max-w-2xl leading-relaxed">
                Join our structured group Hifz program designed to maintain consistency, correct Tajweed, and help you memorize the Qur’an under qualified guidance at your own pace.
              </p>

              {/* Specifics Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-2">
                <div className="bg-brand-brown-800 p-4 rounded-xl border border-brand-gold-500/20">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-brand-cream-300 block">Tuition</span>
                  <span className="text-base font-extrabold text-white">{FEATURED_HIFZ_PROGRAM.pricing}</span>
                </div>

                <div className="bg-brand-brown-800 p-4 rounded-xl border border-brand-gold-500/20">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-brand-cream-300 block">Schedule</span>
                  <span className="text-base font-extrabold text-white">{FEATURED_HIFZ_PROGRAM.schedule}</span>
                </div>

                <div className="bg-brand-brown-800 p-4 rounded-xl border border-brand-gold-500/20">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-brand-cream-300 block">Cohort Size</span>
                  <span className="text-base font-extrabold text-white">{FEATURED_HIFZ_PROGRAM.slots}</span>
                </div>
              </div>

            </div>

            {/* Registration Action Box */}
            <div className="lg:col-span-4 bg-brand-brown-800/90 p-6 sm:p-8 rounded-2xl border border-brand-gold-500/30 flex flex-col justify-between space-y-5">
              <div>
                <span className="text-xs font-bold text-brand-gold-300 uppercase tracking-wider block mb-1">
                  How To Register
                </span>
                <p className="text-xs text-brand-cream-200 leading-relaxed font-medium">
                  Ready to begin? Send us a WhatsApp message saying <strong className="text-emerald-400">“READY TO BEGIN”</strong> and our academy team will guide you through class onboarding.
                </p>
              </div>

              <div className="p-3.5 bg-brand-brown-950 rounded-xl border border-brand-gold-500/20">
                <span className="text-[11px] text-brand-cream-300 block font-medium">
                  Send WhatsApp message:
                </span>
                <span className="text-sm font-extrabold text-emerald-400 block mt-1">
                  “READY TO BEGIN”
                </span>
              </div>

              <div className="space-y-2">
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

        </div>

      </section>

      {/* 5. HOW REGISTRATION WORKS (Preview) */}
      <section id="how-it-works" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <span className="text-xs font-extrabold uppercase tracking-widest text-brand-gold-600 bg-brand-cream-200 px-3.5 py-1 rounded-full border border-brand-cream-300">
              Simple 4-Step Process
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-brand-brown-900 tracking-tight">
              How Registration Works
            </h2>
            <p className="text-sm text-brand-brown-700 leading-relaxed max-w-2xl">
              Registration is handled directly through WhatsApp to make your onboarding smooth and personal.
            </p>
          </div>

          <button
            onClick={() => onNavigate('how-it-works')}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-extrabold text-brand-brown-900 hover:text-brand-gold-600 transition-colors shrink-0 cursor-pointer"
          >
            <span>See detailed guide</span>
            <ArrowRight className="w-4 h-4 text-brand-gold-500" />
          </button>
        </div>

        {/* 4 Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 items-stretch">
          
          {/* Step 01 */}
          <div className="bg-white p-5 rounded-2xl border border-brand-cream-300 shadow-warm-sm space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-2xl font-black text-brand-gold-500">01</span>
              <div className="p-1.5 rounded-lg bg-brand-cream-100 text-brand-brown-900">
                <BookOpen className="w-4 h-4" />
              </div>
            </div>
            <h3 className="text-sm font-extrabold text-brand-brown-900">Choose Your Course</h3>
            <p className="text-xs text-brand-brown-700 leading-relaxed">
              Explore our available programs and choose the learning path that suits your goals.
            </p>
          </div>

          {/* Step 02 */}
          <div className="bg-white p-5 rounded-2xl border border-brand-cream-300 shadow-warm-sm space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-2xl font-black text-brand-gold-500">02</span>
              <div className="p-1.5 rounded-lg bg-brand-cream-100 text-brand-brown-900">
                <WhatsAppIcon className="w-4 h-4 text-emerald-600" />
              </div>
            </div>
            <h3 className="text-sm font-extrabold text-brand-brown-900">Get in Touch</h3>
            <p className="text-xs text-brand-brown-700 leading-relaxed">
              Reach out to us on WhatsApp saying “READY TO BEGIN” or click our registration link.
            </p>
          </div>

          {/* Step 03 */}
          <div className="bg-white p-5 rounded-2xl border border-brand-cream-300 shadow-warm-sm space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-2xl font-black text-brand-gold-500">03</span>
              <div className="p-1.5 rounded-lg bg-brand-cream-100 text-brand-brown-900">
                <ShieldCheck className="w-4 h-4 text-brand-gold-600" />
              </div>
            </div>
            <h3 className="text-sm font-extrabold text-brand-brown-900">Receive Class Info</h3>
            <p className="text-xs text-brand-brown-700 leading-relaxed">
              Our team shares schedules, meeting links, curriculum materials, and guidance.
            </p>
          </div>

          {/* Step 04 */}
          <div className="bg-white p-5 rounded-2xl border border-brand-cream-300 shadow-warm-sm space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-2xl font-black text-brand-gold-500">04</span>
              <div className="p-1.5 rounded-lg bg-brand-cream-100 text-brand-brown-900">
                <Sparkles className="w-4 h-4 text-emerald-600" />
              </div>
            </div>
            <h3 className="text-sm font-extrabold text-brand-brown-900">Begin Learning</h3>
            <p className="text-xs text-brand-brown-700 leading-relaxed">
              Attend your live virtual sessions, recite with your tutor, and grow consistently.
            </p>
          </div>

        </div>

      </section>

      {/* 6. CHILDREN’S MADRASAH DEDICATED SECTION */}
      <section id="madrasah" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl border border-brand-cream-300 p-8 sm:p-10 shadow-warm-sm overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden border border-brand-cream-300 shadow-sm">
                <img 
                  src="/assets/children_madrasah.png" 
                  alt="Children studying Quran and Islamic values - AL QURAN HUB ACADEMY" 
                  className="w-full h-auto max-h-[320px] object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4 text-left">
              <span className="text-xs font-bold text-orange-700 bg-orange-100 px-3 py-1 rounded-full border border-orange-200">
                Children's Holistic Education (Ages 4–15)
              </span>

              <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-brown-900">
                Full Madrasah Package for Children
              </h2>

              <p className="text-sm text-brand-brown-700 leading-relaxed">
                Nurture your children’s faith, character, and recitation in an engaging online classroom covering Qur’an, Adhkar, Tarbiyyah, Arabbiyyah, and Nurul Bayaan.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                <div className="flex items-center gap-2 p-2.5 rounded-xl bg-brand-cream-50 border border-brand-cream-200">
                  <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span className="text-xs font-bold text-brand-brown-900">Qur’an (Recitation & Hifz)</span>
                </div>

                <div className="flex items-center gap-2 p-2.5 rounded-xl bg-brand-cream-50 border border-brand-cream-200">
                  <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span className="text-xs font-bold text-brand-brown-900">Adhkar & Supplications</span>
                </div>

                <div className="flex items-center gap-2 p-2.5 rounded-xl bg-brand-cream-50 border border-brand-cream-200">
                  <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span className="text-xs font-bold text-brand-brown-900">Tarbiyyah & Character</span>
                </div>

                <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-brand-cream-50 border border-brand-cream-200">
                  <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span className="text-xs font-bold text-brand-brown-900">Arabbiyyah & Nurul Bayaan</span>
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={() => onOpenWhatsApp("I WANT TO REGISTER MY CHILD FOR THE FULL MADRASAH PACKAGE")}
                  className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold px-6 py-3 rounded-xl text-xs sm:text-sm transition-all shadow-sm active:scale-95 cursor-pointer"
                >
                  <WhatsAppIcon className="w-4 h-4 text-white" />
                  <span>Register Child via WhatsApp</span>
                </button>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* 7. FAQ QUICK ROUTING BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-brand-cream-100/90 rounded-3xl border border-brand-cream-300 p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-5">
          <div className="flex items-start gap-4">
            <div className="p-3 rounded-2xl bg-brand-brown-900 text-brand-gold-400 shrink-0">
              <HelpCircle className="w-6 h-6" />
            </div>
            <div className="space-y-1 text-left">
              <h3 className="text-base sm:text-lg font-extrabold text-brand-brown-900">
                Have Questions About Tuition, Class Timing, or 1-on-1 Sessions?
              </h3>
              <p className="text-xs sm:text-sm text-brand-brown-700 leading-relaxed">
                Visit our dedicated FAQ section covering enrollment, requirements, and class administration.
              </p>
            </div>
          </div>

          <button
            onClick={() => onNavigate('faq')}
            className="inline-flex items-center gap-2 bg-white hover:bg-brand-cream-200 text-brand-brown-900 font-extrabold px-6 py-3 rounded-xl border border-brand-cream-300 text-xs sm:text-sm transition-all shadow-sm shrink-0 cursor-pointer"
          >
            <span>Browse FAQ</span>
            <ArrowRight className="w-4 h-4 text-brand-gold-600" />
          </button>
        </div>
      </section>

      {/* 8. STRONG ENROLLMENT CTA */}
      <section id="enrollment-cta" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-brand-brown-900 text-white p-8 sm:p-12 text-center space-y-6 shadow-warm-lg border border-brand-gold-500/30 relative overflow-hidden">
          
          <div className="max-w-3xl mx-auto space-y-4">
            <span className="text-xs font-black uppercase tracking-widest text-brand-gold-400 bg-brand-brown-800 px-3.5 py-1 rounded-full border border-brand-gold-500/30">
              Registration Ongoing
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Start Your Qur’an Journey Today
            </h2>
            <p className="text-brand-cream-100 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto font-medium">
              Whether you're beginning your Hifz journey or looking for personalized guidance, <strong className="text-brand-gold-400 font-extrabold">AL QURAN HUB ACADEMY</strong> is here to support you.
            </p>
            <p className="text-brand-cream-200 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
              Join our ongoing <strong className="text-white font-bold">3rd Batch Online Group Qur’an Memorization Class</strong> for <strong className="text-brand-gold-400 font-bold">₦5,000 per month</strong>, with classes held <strong className="text-white font-bold">three times weekly</strong>, or choose <strong className="text-white font-bold">private one-on-one sessions</strong> tailored to your personal availability.
            </p>
          </div>

          <div className="pt-2 flex items-center justify-center">
            <button
              onClick={() => onOpenWhatsApp("READY TO BEGIN")}
              className="inline-flex items-center gap-3 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold px-8 py-4 rounded-xl shadow-lg transition-all text-base active:scale-95 cursor-pointer"
            >
              <WhatsAppIcon className="w-5 h-5 text-white" />
              <span>Send “READY TO BEGIN” on WhatsApp</span>
            </button>
          </div>

        </div>
      </section>

    </div>
  );
};
