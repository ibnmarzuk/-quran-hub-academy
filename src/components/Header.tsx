import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, LayoutGrid, Menu, Trophy, X } from 'lucide-react';
import { Logo } from './Logo';
import { Link } from './Link';
import { Container } from './ui';
import { PageRoute } from '../types';

interface NavChild {
  label: string;
  description: string;
  page: PageRoute;
  icon: React.ComponentType<{ className?: string }>;
}

interface NavItem {
  label: string;
  page: PageRoute;
  children?: NavChild[];
}

const PROGRAM_CHILDREN: NavChild[] = [
  {
    label: 'All Our Programs',
    description: 'Academy, TV, competitions & outreach',
    page: 'programs',
    icon: LayoutGrid,
  },
  {
    label: 'Annual Musabaqah',
    description: '2026 photos, marquee & 2027 updates',
    page: 'musabaqah',
    icon: Trophy,
  },
];

const NAV_LINKS: NavItem[] = [
  { label: 'Home', page: 'home' },
  { label: 'About Us', page: 'about' },
  { label: 'Academy', page: 'academy' },
  { label: 'Our Programs', page: 'programs', children: PROGRAM_CHILDREN },
  { label: 'Support Our Mission', page: 'donate' },
  { label: 'Contact Us', page: 'contact' },
];

export const Header: React.FC<{ currentPage: PageRoute }> = ({ currentPage }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close menus on navigation and Escape
  useEffect(() => {
    setMenuOpen(false);
    setDropdownOpen(false);
  }, [currentPage]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        setDropdownOpen(false);
      }
    };
    const onClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onClickOutside);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onClickOutside);
    };
  }, []);

  const isNavActive = (item: NavItem) => {
    if (currentPage === item.page) return true;
    if (item.children?.some((c) => c.page === currentPage)) return true;
    return false;
  };

  return (
    <header className="sticky top-0 z-40">
      {/* Primary navigation */}
      <div
        className={`border-b backdrop-blur-xl transition-all duration-300 ${
          scrolled
            ? 'border-ink-900/10 bg-paper-50/95 shadow-soft'
            : 'border-ink-900/[0.04] bg-paper-50'
        }`}
      >
        <Container className="flex h-20 items-center justify-between gap-4 sm:h-[86px]">
          <Link to="home" aria-label="Al Quran Hub home" className="flex shrink-0 items-center gap-3 rounded-lg">
            <Logo />
            <span className="whitespace-nowrap font-display text-[17px] font-semibold uppercase tracking-[0.08em] text-ink-900 sm:text-xl lg:hidden">
              Al Quran Hub
            </span>
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-0.5 lg:flex xl:gap-1">
            {NAV_LINKS.map((item) => {
              const active = isNavActive(item);
              if (item.children) {
                return (
                  <div
                    key={item.page}
                    ref={dropdownRef}
                    className="relative"
                    onMouseEnter={() => setDropdownOpen(true)}
                    onMouseLeave={() => setDropdownOpen(false)}
                  >
                    <button
                      type="button"
                      onClick={() => setDropdownOpen((o) => !o)}
                      aria-expanded={dropdownOpen}
                      aria-haspopup="true"
                      className={`relative inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-2 text-sm font-medium transition-colors xl:px-3.5 xl:text-[15px] ${
                        active ? 'text-ink-950' : 'text-fg-muted hover:text-ink-900'
                      }`}
                    >
                      {item.label}
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-200 ${dropdownOpen ? 'rotate-180 text-gold-600' : ''}`}
                        aria-hidden="true"
                      />
                      {active && (
                        <span
                          className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-gold-500"
                          aria-hidden="true"
                        />
                      )}
                    </button>

                    {dropdownOpen && (
                      <div className="absolute left-0 top-full z-50 w-72 pt-2 animate-fade-in">
                        <div className="overflow-hidden rounded-2xl border border-ink-900/10 bg-white p-2 shadow-lift">
                          {item.children.map((child) => {
                            const Icon = child.icon;
                            const childActive = currentPage === child.page;
                            return (
                              <Link
                                key={child.page}
                                to={child.page}
                                aria-current={childActive ? 'page' : undefined}
                                className={`flex items-start gap-3 rounded-xl p-3 transition-colors ${
                                  childActive
                                    ? 'bg-ink-900/[0.06] text-ink-950'
                                    : 'text-ink-900 hover:bg-paper-100'
                                }`}
                              >
                                <span
                                  className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                                    childActive ? 'bg-ink-800 text-gold-300' : 'bg-paper-100 text-ink-800'
                                  }`}
                                >
                                  <Icon className="h-4 w-4" aria-hidden="true" />
                                </span>
                                <span>
                                  <span className="block text-sm font-semibold leading-tight">{child.label}</span>
                                  <span className="mt-0.5 block text-xs leading-snug text-fg-muted">
                                    {child.description}
                                  </span>
                                </span>
                              </Link>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={item.page}
                  to={item.page}
                  aria-current={active ? 'page' : undefined}
                  className={`relative whitespace-nowrap rounded-full px-2.5 py-2 text-sm font-medium transition-colors xl:px-3.5 xl:text-[15px] ${
                    active ? 'text-ink-950' : 'text-fg-muted hover:text-ink-900'
                  }`}
                >
                  {item.label}
                  {active && (
                    <span
                      className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-gold-500"
                      aria-hidden="true"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <Link to="registration" className="btn btn-primary btn-sm hidden whitespace-nowrap sm:inline-flex">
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
              {NAV_LINKS.map((item) => {
                const active = isNavActive(item);
                return (
                  <div key={item.page}>
                    <Link
                      to={item.page}
                      aria-current={currentPage === item.page ? 'page' : undefined}
                      className={`flex min-h-[48px] items-center rounded-xl px-4 text-lg font-medium ${
                        active && !item.children ? 'bg-ink-800 text-white' : 'text-ink-900 hover:bg-ink-900/5'
                      }`}
                    >
                      {item.label}
                    </Link>
                    {item.children && (
                      <div className="ml-4 mt-1 space-y-1 border-l-2 border-gold-400/50 pl-3">
                        {item.children.map((child) => {
                          const Icon = child.icon;
                          const childActive = currentPage === child.page;
                          return (
                            <Link
                              key={child.page}
                              to={child.page}
                              aria-current={childActive ? 'page' : undefined}
                              className={`flex min-h-[44px] items-center gap-3 rounded-xl px-3 text-[15px] font-medium ${
                                childActive
                                  ? 'bg-ink-800 text-white'
                                  : 'text-fg-muted hover:bg-ink-900/5 hover:text-ink-900'
                              }`}
                            >
                              <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                              {child.label}
                            </Link>
                          );
                        })}
                      </div>
                    )}
                  </div>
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
