import React, { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { Course } from '../types';
import { COURSES } from '../data/courses';
import { CATEGORY_META } from '../data/categories';
import { CourseCard } from '../components/CourseCard';
import { FeaturedHifzBanner } from '../components/FeaturedHifzBanner';
import { TajweedMasterclassBanner } from '../components/TajweedMasterclassBanner';
import { Container, PageHero, Section, SectionHeader, WhatsAppButton } from '../components/ui';

interface CoursesPageProps {
  onSelectCourse: (course: Course) => void;
}

const FILTERS: { id: 'all' | Course['category']; label: string }[] = [
  { id: 'all', label: 'All programs' },
  ...(Object.keys(CATEGORY_META) as Course['category'][]).map((id) => ({ id, label: CATEGORY_META[id].filterLabel })),
];

export const CoursesPage: React.FC<CoursesPageProps> = ({ onSelectCourse }) => {
  const [category, setCategory] = useState<'all' | Course['category']>('all');
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return COURSES.filter(
      (c) =>
        (category === 'all' || c.category === category) &&
        (!q || c.title.toLowerCase().includes(q) || c.description.toLowerCase().includes(q)),
    );
  }, [category, query]);

  const reset = () => {
    setCategory('all');
    setQuery('');
  };

  return (
    <>
      <PageHero
        eyebrow="Comprehensive curriculum"
        title="Qur’an programs for every learner"
        description="Structured online classes for adults, children, beginners and Huffāz. Choose a program and start learning."
      >
        <div className="inline-flex items-center gap-4 rounded-2xl bg-plaque p-2 pr-6 shadow-soft">
          <img src="/assets/logo-academy.png" alt="" width={387} height={312} className="h-16 w-auto rounded-xl" />
          <span className="font-display text-lg font-semibold text-ink-900">Al Quran Hub Academy</span>
        </div>
      </PageHero>

      <Section className="!pb-0">
        <Container className="space-y-8">
          <FeaturedHifzBanner />
          <TajweedMasterclassBanner />
        </Container>
      </Section>

      <Section>
        <Container className="space-y-10">
          <SectionHeader eyebrow="All programs" title="Find the right class" description="Filter by subject or search by name." />

          <div className="space-y-5">
            <div className="relative max-w-md">
              <label htmlFor="course-search" className="sr-only">
                Search programs
              </label>
              <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-fg-muted" aria-hidden="true" />
              <input
                id="course-search"
                type="search"
                placeholder="Search programs…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="field pl-12"
              />
            </div>

            <div role="group" aria-label="Filter programs by category" className="flex flex-wrap gap-2">
              {FILTERS.map((f) => {
                const active = category === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setCategory(f.id)}
                    aria-pressed={active}
                    className={`min-h-[40px] rounded-full px-4 text-[15px] font-medium transition ${
                      active ? 'bg-ink-800 text-white shadow-soft' : 'bg-white text-ink-800 ring-1 ring-inset ring-ink-900/15 hover:ring-ink-900/40'
                    }`}
                  >
                    {f.label}
                  </button>
                );
              })}
            </div>
          </div>

          <p className="sr-only" role="status" aria-live="polite">
            {results.length} {results.length === 1 ? 'program' : 'programs'} shown
          </p>

          {results.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
              {results.map((course) => (
                <CourseCard key={course.id} course={course} onSelectCourse={onSelectCourse} />
              ))}
            </div>
          ) : (
            <div className="card flex flex-col items-center gap-4 px-6 py-14 text-center">
              <p className="text-lg text-fg-muted">No programs match your search.</p>
              <button type="button" onClick={reset} className="btn btn-outline btn-sm">
                <X className="h-4 w-4" aria-hidden="true" /> Reset filters
              </button>
            </div>
          )}
        </Container>
      </Section>

      <Section tone="dark">
        <Container className="relative mx-auto max-w-3xl space-y-7 text-center">
          <span className="eyebrow">Registration ongoing</span>
          <h2 className="text-display-md font-medium text-white text-balance">Not sure where to begin?</h2>
          <p className="lede">
            Message us on WhatsApp and our team will help you choose the right program, format and schedule — group or private one-on-one.
          </p>
          <WhatsAppButton variant="gold" size="lg" message="READY TO BEGIN">
            Send “READY TO BEGIN”
          </WhatsAppButton>
        </Container>
      </Section>
    </>
  );
};
