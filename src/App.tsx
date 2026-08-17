import React, { useState, useEffect } from 'react';
import { PageRoute, Course } from './types';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { CourseModal } from './components/CourseModal';
import { WhatsAppFloatingButton } from './components/WhatsAppFloatingButton';

// Page components
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { CoursesPage } from './pages/CoursesPage';
import { HowItWorksPage } from './pages/HowItWorksPage';
import { RegistrationPage } from './pages/RegistrationPage';
import { ContactPage } from './pages/ContactPage';
import { FAQPage } from './pages/FAQPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { TermsPage } from './pages/TermsPage';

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
    const message = customText || "I WANT TO JOIN";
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

      {/* Main Dynamic View */}
      <main className="flex-1">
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
