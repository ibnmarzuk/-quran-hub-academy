import { useEffect, useRef, useSyncExternalStore } from 'react';
import { PageRoute } from '../types';

/**
 * Tiny hash router. Hash URLs need zero server configuration, give every page a
 * shareable link and make the browser back/forward buttons work.
 */
const ROUTES: PageRoute[] = [
  'home',
  'about',
  'academy',
  'how-it-works',
  'registration',
  'contact',
  'faq',
  'donate',
  'privacy',
  'terms',
];

export const PAGE_TITLES: Record<PageRoute, string> = {
  home: 'Raising a Generation Guided by the Qur\'an',
  about: 'About Us',
  academy: 'Academy Programs',
  'how-it-works': 'How Registration Works',
  registration: 'Enrol',
  contact: 'Contact',
  faq: 'Frequently Asked Questions',
  donate: 'Support Us',
  privacy: 'Privacy Policy',
  terms: 'Terms & Conditions',
};

export const hrefFor = (page: PageRoute): string => (page === 'home' ? '#/' : `#/${page}`);

function parse(): PageRoute {
  let slug = window.location.hash.replace(/^#\/?/, '').split('?')[0];
  // The old Programs page was merged into Academy; keep shared links working.
  if (slug === 'courses') slug = 'academy';
  return (ROUTES as string[]).includes(slug) ? (slug as PageRoute) : 'home';
}

function subscribe(onChange: () => void): () => void {
  window.addEventListener('hashchange', onChange);
  return () => window.removeEventListener('hashchange', onChange);
}

export function useRoute(): PageRoute {
  return useSyncExternalStore(subscribe, parse, () => 'home');
}

export function navigate(page: PageRoute): void {
  window.location.hash = hrefFor(page);
}

/** Resets scroll, updates the tab title and returns focus to <main> on every route change. */
export function useRouteEffects(page: PageRoute, mainId: string): void {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    document.title =
      page === 'home'
        ? `AL QURAN HUB ACADEMY | ${PAGE_TITLES.home}`
        : `${PAGE_TITLES[page]} | AL QURAN HUB ACADEMY`;
  }, [page]);

  const isFirstRender = useRef(true);
  useEffect(() => {
    // Skip the initial render so we don't steal focus on page load.
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    document.getElementById(mainId)?.focus({ preventScroll: true });
  }, [page, mainId]);
}
