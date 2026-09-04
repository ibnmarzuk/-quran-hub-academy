import React, { useState } from 'react';
import { Logo } from './Logo';
import { PageRoute } from '../types';
import { Menu, X, BookOpen } from 'lucide-react';

interface HeaderProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
  onOpenWhatsApp: (customText?: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ currentPage, onNavigate, onOpenWhatsApp }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Navigation links
  const navLinks: { label: string; page: PageRoute }[] = [
    { label: 'Home', page: 'home' },
    { label: 'About Us', page: 'about' },
    { label: 'Courses', page: 'courses' },
    { label: 'How It Works', page: 'how-it-works' },
    { label: 'FAQ', page: 'faq' },
    { label: 'Contact', page: 'contact' },
  ];

  const handleNavClick = (page: PageRoute) => {
    onNavigate(page);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-brand-cream-200">
      
      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
        
        {/* Brand Logo */}
        <button 
          onClick={() => handleNavClick('home')}
          className="text-left focus:outline-none rounded-lg transition-transform active:scale-95"
          aria-label="AL QURAN HUB ACADEMY Home"
        >
          <Logo showTagline={false} />
        </button>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-2">
          {navLinks.map((link) => {
            const isActive = currentPage === link.page;
            return (
              <button
                key={link.page}
                onClick={() => handleNavClick(link.page)}
                className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-all ${
                  isActive
                    ? 'bg-brand-cream-200 text-brand-brown-900 font-bold'
                    : 'text-brand-brown-700 hover:text-brand-brown-900 hover:bg-brand-cream-100'
                }`}
              >
                {link.label}
              </button>
            );
          })}
        </nav>

        {/* Header Action Button */}
        <div className="hidden md:flex items-center">
          <button
            onClick={() => handleNavClick('registration')}
            className="inline-flex items-center gap-1.5 bg-brand-brown-900 hover:bg-brand-brown-800 text-white font-bold px-5 py-2.5 rounded-xl text-xs transition-all active:scale-95 border border-brand-brown-700 shadow-sm"
          >
            <BookOpen className="w-4 h-4 text-brand-gold-400" />
            <span>Register Now</span>
          </button>
        </div>

        {/* Mobile Menu Toggle Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 rounded-lg text-brand-brown-800 hover:bg-brand-cream-200"
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>

      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-brand-cream-200 px-4 pt-2 pb-5 space-y-3">
          <div className="grid grid-cols-1 gap-1">
            {navLinks.map((link) => {
              const isActive = currentPage === link.page;
              return (
                <button
                  key={link.page}
                  onClick={() => handleNavClick(link.page)}
                  className={`w-full text-left px-3.5 py-2.5 rounded-lg text-sm font-bold transition-all ${
                    isActive
                      ? 'bg-brand-brown-900 text-white'
                      : 'text-brand-brown-800 hover:bg-brand-cream-100'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </div>

          <div className="pt-2 border-t border-brand-cream-200">
            <button
              onClick={() => handleNavClick('registration')}
              className="w-full flex items-center justify-center gap-2 bg-brand-brown-900 text-white font-bold py-2.5 px-4 rounded-xl text-xs"
            >
              <BookOpen className="w-4 h-4 text-brand-gold-400" />
              <span>Register Now</span>
            </button>
          </div>
        </div>
      )}

    </header>
  );
};
