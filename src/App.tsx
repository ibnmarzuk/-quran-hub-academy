import React, { Suspense, lazy, useCallback, useState } from 'react';
import { Course } from './types';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { CourseModal } from './components/CourseModal';
import { WhatsAppFloatingButton } from './components/WhatsAppFloatingButton';
import { useRoute, useRouteEffects } from './lib/router';
import { HomePage } from './pages/HomePage';

// Secondary pages are code-split; the home page ships in the main bundle for the fastest first paint.
const AboutPage = lazy(() => import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })));
const AcademyPage = lazy(() => import('./pages/AcademyPage').then((m) => ({ default: m.AcademyPage })));
const ProgramsPage = lazy(() => import('./pages/ProgramsPage').then((m) => ({ default: m.ProgramsPage })));
const MusabaqahPage = lazy(() => import('./pages/MusabaqahPage').then((m) => ({ default: m.MusabaqahPage })));
const HowItWorksPage = lazy(() => import('./pages/HowItWorksPage').then((m) => ({ default: m.HowItWorksPage })));
const ContactPage = lazy(() => import('./pages/ContactPage').then((m) => ({ default: m.ContactPage })));
const FAQPage = lazy(() => import('./pages/FAQPage').then((m) => ({ default: m.FAQPage })));
const DonationsPage = lazy(() => import('./pages/DonationsPage').then((m) => ({ default: m.DonationsPage })));
const PrivacyPolicyPage = lazy(() => import('./pages/PrivacyPolicyPage').then((m) => ({ default: m.PrivacyPolicyPage })));
const TermsPage = lazy(() => import('./pages/TermsPage').then((m) => ({ default: m.TermsPage })));

const MAIN_ID = 'main-content';

export const App: React.FC = () => {
  const page = useRoute();
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const closeCourse = useCallback(() => setSelectedCourse(null), []);

  useRouteEffects(page, MAIN_ID);

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href={`#${MAIN_ID}`}
        onClick={(e) => {
          e.preventDefault();
          document.getElementById(MAIN_ID)?.focus();
        }}
        className="sr-only z-[60] rounded-full bg-ink-900 px-5 py-3 font-semibold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>

      <Header currentPage={page} />

      <main id={MAIN_ID} tabIndex={-1} className="flex-1 focus:outline-none">
        {/* key restarts the entrance animation on each route change */}
        <div key={page} className="animate-fade-in">
          <Suspense fallback={null}>
            {page === 'home' && <HomePage onSelectCourse={setSelectedCourse} />}
            {page === 'about' && <AboutPage />}
            {page === 'academy' && <AcademyPage onSelectCourse={setSelectedCourse} />}
            {page === 'programs' && <ProgramsPage />}
            {page === 'musabaqah' && <MusabaqahPage />}
            {page === 'how-it-works' && <HowItWorksPage />}
            {/* Registration and Contact are one page; the entry point only changes the default choice in its dropdown */}
            {page === 'registration' && <ContactPage initialIntent="enrol" />}
            {page === 'contact' && <ContactPage initialIntent="question" />}
            {page === 'faq' && <FAQPage />}
            {page === 'donate' && <DonationsPage />}
            {page === 'privacy' && <PrivacyPolicyPage />}
            {page === 'terms' && <TermsPage />}
          </Suspense>
        </div>
      </main>

      <Footer />
      <WhatsAppFloatingButton />
      <CourseModal course={selectedCourse} onClose={closeCourse} />
    </div>
  );
};

export default App;
