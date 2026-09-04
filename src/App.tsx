import React, { useState, Suspense, lazy } from 'react';
import { PageRoute, Course } from './types';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { CourseModal } from './components/CourseModal';
import { WhatsAppFloatingButton } from './components/WhatsAppFloatingButton';

// Lazy-loaded page components for code-splitting and performance
const HomePage = lazy(() => import('./pages/HomePage').then((m) => ({ default: m.HomePage })));
const AboutPage = lazy(() => import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })));
const CoursesPage = lazy(() => import('./pages/CoursesPage').then((m) => ({ default: m.CoursesPage })));
const HowItWorksPage = lazy(() => import('./pages/HowItWorksPage').then((m) => ({ default: m.HowItWorksPage })));
const RegistrationPage = lazy(() => import('./pages/RegistrationPage').then((m) => ({ default: m.RegistrationPage })));
const ContactPage = lazy(() => import('./pages/ContactPage').then((m) => ({ default: m.ContactPage })));
const FAQPage = lazy(() => import('./pages/FAQPage').then((m) => ({ default: m.FAQPage })));
const PrivacyPolicyPage = lazy(() => import('./pages/PrivacyPolicyPage').then((m) => ({ default: m.PrivacyPolicyPage })));
const TermsPage = lazy(() => import('./pages/TermsPage').then((m) => ({ default: m.TermsPage })));

// Calm, on-brand loading fallback while dynamic chunks load
const PageLoadingFallback: React.FC = () => (
  <div className="min-h-[55vh] flex flex-col items-center justify-center p-8 space-y-4 text-center">
    <div className="relative flex items-center justify-center">
      <div className="w-12 h-12 rounded-full border-2 border-brand-cream-300 border-t-brand-gold-600 animate-spin" />
      <div className="absolute w-2.5 h-2.5 rounded-full bg-brand-brown-900" />
    </div>
    <div className="space-y-1">
      <p className="text-sm font-extrabold text-brand-brown-900 tracking-wide">
        Loading...
      </p>
      <p className="text-xs text-brand-gold-600 font-semibold">
        AL QURAN HUB ACADEMY
      </p>
    </div>
  </div>
);

export const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<PageRoute>('home');
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);

  // Sync window scroll on page change
  const handleNavigate = (page: PageRoute) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // WhatsApp Enrollment Trigger
  const handleOpenWhatsApp = (customText?: string) => {
    const message = customText || "READY TO BEGIN";
    const encodedText = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/2347068222628?text=${encodedText}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="min-h-screen flex flex-col bg-brand-cream-50 text-brand-brown-900 selection:bg-brand-gold-500 selection:text-white">
      
      {/* Header Navigation */}
      <Header
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onOpenWhatsApp={handleOpenWhatsApp}
      />

      {/* Main Dynamic View with Lazy Suspense */}
      <main className="flex-1">
        <Suspense fallback={<PageLoadingFallback />}>
          {currentPage === 'home' && (
            <HomePage
              onNavigate={handleNavigate}
              onSelectCourse={setSelectedCourse}
              onOpenWhatsApp={handleOpenWhatsApp}
            />
          )}

          {currentPage === 'about' && (
            <AboutPage
              onNavigate={handleNavigate}
              onOpenWhatsApp={handleOpenWhatsApp}
            />
          )}

          {currentPage === 'courses' && (
            <CoursesPage
              onNavigate={handleNavigate}
              onSelectCourse={setSelectedCourse}
              onOpenWhatsApp={handleOpenWhatsApp}
            />
          )}

          {currentPage === 'how-it-works' && (
            <HowItWorksPage
              onNavigate={handleNavigate}
              onOpenWhatsApp={handleOpenWhatsApp}
            />
          )}

          {currentPage === 'registration' && (
            <RegistrationPage
              onNavigate={handleNavigate}
              onOpenWhatsApp={handleOpenWhatsApp}
            />
          )}

          {currentPage === 'contact' && (
            <ContactPage
              onNavigate={handleNavigate}
              onOpenWhatsApp={handleOpenWhatsApp}
            />
          )}

          {currentPage === 'faq' && (
            <FAQPage
              onNavigate={handleNavigate}
              onOpenWhatsApp={handleOpenWhatsApp}
            />
          )}

          {currentPage === 'privacy' && <PrivacyPolicyPage />}

          {currentPage === 'terms' && <TermsPage />}
        </Suspense>
      </main>

      {/* Footer Navigation */}
      <Footer
        onNavigate={handleNavigate}
        onOpenWhatsApp={handleOpenWhatsApp}
      />

      {/* Floating WhatsApp Action Button */}
      <WhatsAppFloatingButton onOpenWhatsApp={handleOpenWhatsApp} />

      {/* Course Details Modal */}
      <CourseModal
        course={selectedCourse}
        onClose={() => setSelectedCourse(null)}
        onOpenWhatsApp={handleOpenWhatsApp}
      />

    </div>
  );
};

export default App;
