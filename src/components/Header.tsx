import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Logo } from './Logo';
import { Link } from './Link';
import { Container } from './ui';
import { PageRoute } from '../types';

const NAV_LINKS: { label: string; page: PageRoute }[] = [
  { label: 'Home', page: 'home' },
  { label: 'About', page: 'about' },
  { label: 'Academy', page: 'academy' },
  { label: 'Programs', page: 'courses' },
  { label: 'Support', page: 'donate' },
  { label: 'Contact', page: 'contact' },
];

export const Header: React.FC<{ currentPage: PageRoute }> = ({ currentPage }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the mobile menu on navigation and on Escape
  useEffect(() => setMenuOpen(false), [currentPage]);
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-40">
      {/* Primary navigation */}
      <div
        className={`border-b bg-paper-50/90 backdrop-blur-xl transition-shadow duration-300 ${
          scrolled ? 'border-ink-900/10 shadow-soft' : 'border-transparent'
        }`}
      >
        <Container className="flex h-20 items-center sm:h-[88px] justify-between gap-6">
          <Link to="home" aria-label="AL QURAN HUB ACADEMY — home" className="rounded-lg">
            <Logo />
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((link) => {
              const active = currentPage === link.page;
              return (
                <Link
                  key={link.page}
                  to={link.page}
                  aria-current={active ? 'page' : undefined}
                  className={`relative rounded-full px-4 py-2 text-[15px] font-medium transition-colors ${
                    active ? 'text-ink-900' : 'text-fg-muted hover:text-ink-900'
                  }`}
                >
                  {link.label}
                  {active && <span className="absolute inset-x-4 -bottom-0.5 h-0.5 rounded-full bg-gold-500" aria-hidden="true" />}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <Link to="registration" className="btn btn-primary btn-sm hidden sm:inline-flex">
              Enrol Now
            </Link>
            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              className="flex h-11 w-11 items-center justify-center rounded-full text-ink-900 hover:bg-ink-900/5 lg:hidden"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
            >
              {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </Container>

        {/* Mobile menu */}
        {menuOpen && (
          <div id="mobile-menu" className="animate-fade-in border-t border-ink-900/10 bg-paper-50 lg:hidden">
            <Container className="space-y-1 py-4">
              {NAV_LINKS.map((link) => {
                const active = currentPage === link.page;
                return (
                  <Link
                    key={link.page}
                    to={link.page}
                    aria-current={active ? 'page' : undefined}
                    className={`flex min-h-[48px] items-center rounded-xl px-4 text-lg font-medium ${
                      active ? 'bg-ink-800 text-white' : 'text-ink-900 hover:bg-ink-900/5'
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <div className="pt-3">
                <Link to="registration" className="btn btn-primary btn-lg w-full">
                  Enrol Now
                </Link>
              </div>
            </Container>
          </div>
        )}
      </div>
    </header>
  );
};
