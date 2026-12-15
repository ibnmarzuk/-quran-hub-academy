import React, { useMemo, useState } from 'react';
import { ChevronDown, Search } from 'lucide-react';
import { FAQ_ITEMS } from '../data/faq';
import { SITE } from '../data/site';
import { Container, PageHero, Section, WhatsAppButton } from '../components/ui';

const CATEGORIES = ['All', 'General', 'Classes', 'Registration', 'Children'] as const;

export const FAQPage: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>('All');

  const items = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FAQ_ITEMS.filter(
      (i) =>
        (category === 'All' || i.category === category) &&
        (!q || i.question.toLowerCase().includes(q) || i.answer.toLowerCase().includes(q)),
    );
  }, [category, query]);

  return (
    <>
      <PageHero
        eyebrow="Frequently asked questions"
        title="Questions? We have answers."
        description="Quick answers about our online Qur’an classes, registration, fees and learning tools."
      />

      <Section>
        <Container className="mx-auto max-w-3xl space-y-8">
          <div className="space-y-5">
            <div className="relative">
              <label htmlFor="faq-search" className="sr-only">
                Search questions
              </label>
              <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-fg-muted" aria-hidden="true" />
              <input
                id="faq-search"
                type="search"
                placeholder="Search questions or keywords…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="field pl-12"
              />
            </div>
            <div role="group" aria-label="Filter questions by topic" className="flex flex-wrap gap-2">
              {CATEGORIES.map((c) => (
                <button
                  key={c}
                  type="button"
                  aria-pressed={category === c}
                  onClick={() => setCategory(c)}
                  className={`min-h-[40px] rounded-full px-4 text-[15px] font-medium transition ${
                    category === c ? 'bg-ink-800 text-white shadow-soft' : 'bg-white text-ink-800 ring-1 ring-inset ring-ink-900/15 hover:ring-ink-900/40'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div className="card divide-y divide-ink-900/10 overflow-hidden">
            {items.length > 0 ? (
              items.map((faq) => {
                const open = openId === faq.id;
                return (
                  <div key={faq.id}>
                    <h2>
                      <button
                        type="button"
                        onClick={() => setOpenId(open ? null : faq.id)}
                        aria-expanded={open}
                        aria-controls={`faq-panel-${faq.id}`}
                        id={`faq-button-${faq.id}`}
                        className="flex w-full items-center justify-between gap-6 px-6 py-5 text-left transition-colors hover:bg-paper-100 sm:px-8"
                      >
                        <span className="font-display text-xl font-medium text-ink-900">{faq.question}</span>
                        <ChevronDown
                          className={`h-5 w-5 shrink-0 text-gold-600 transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
                          aria-hidden="true"
                        />
                      </button>
                    </h2>
                    <div
                      id={`faq-panel-${faq.id}`}
                      role="region"
                      aria-labelledby={`faq-button-${faq.id}`}
                      hidden={!open}
                      className="animate-fade-in px-6 pb-6 sm:px-8"
                    >
                      <p className="max-w-2xl text-[17px] leading-8 text-fg-muted">{faq.answer}</p>
                    </div>
                  </div>
                );
              })
            ) : (
              <p className="px-6 py-14 text-center text-fg-muted" role="status">
                No questions match your search.
              </p>
            )}
          </div>
        </Container>
      </Section>

      <Section tone="dark">
        <Container className="relative mx-auto max-w-2xl space-y-6 text-center">
          <h2 className="text-display-md font-medium text-white">Still have questions?</h2>
          <p className="lede">Message us directly and our friendly team will guide you through every class option.</p>
          <WhatsAppButton variant="gold" size="lg" message="Assalamu Alaikum, I have a question about Al Quran Hub Academy.">
            Ask us on WhatsApp · {SITE.phoneDisplay}
          </WhatsAppButton>
        </Container>
      </Section>
    </>
  );
};
