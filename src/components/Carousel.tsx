import React, { useState, useEffect } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { PageRoute } from '../types';
import { Link } from './Link';

export interface CarouselItem {
  id: string;
  image: string;
  eyebrow?: string;
  title: string;
  description: string;
  ctaLabel?: string;
  to?: PageRoute;
}

interface CarouselProps {
  items: readonly CarouselItem[];
  autoPlay?: boolean;
  interval?: number;
}

export const Carousel: React.FC<CarouselProps> = ({ items, autoPlay = true, interval = 6000 }) => {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (!autoPlay || paused || items.length === 0) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % items.length);
    }, interval);
    return () => clearInterval(timer);
  }, [autoPlay, paused, interval, items.length]);

  const next = () => setCurrent((prev) => (prev + 1) % items.length);
  const prev = () => setCurrent((prev) => (prev - 1 + items.length) % items.length);

  if (items.length === 0) return null;

  return (
    <div
      className="relative w-full overflow-hidden rounded-[2rem] bg-ink-950 shadow-lift ring-1 ring-ink-900/10"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="relative aspect-[4/5] overflow-hidden sm:aspect-[16/9] lg:aspect-[21/10]">
        {items.map((item, idx) => {
          const active = idx === current;
          return (
            <div
              key={item.id}
              aria-hidden={!active}
              className={`absolute inset-0 transition-opacity duration-700 ease-out ${
                active ? 'z-10 opacity-100' : 'pointer-events-none z-0 opacity-0'
              }`}
            >
              <img
                src={item.image}
                alt={item.title}
                className={`h-full w-full object-cover object-top transition-transform duration-[6000ms] ease-out ${
                  active ? 'scale-[1.03]' : 'scale-100'
                }`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink-950/95 via-ink-950/45 to-ink-950/15" />
              <div className="absolute inset-x-0 bottom-0 p-6 pb-14 text-white sm:p-10 sm:pb-16 lg:p-14">
                <div className="max-w-2xl space-y-3">
                  {item.eyebrow && (
                    <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-gold-300">
                      <span className="h-px w-6 bg-gold-300/70" aria-hidden="true" />
                      {item.eyebrow}
                    </span>
                  )}
                  <h3 className="font-display text-2xl font-medium leading-tight text-white sm:text-4xl lg:text-[2.65rem]">
                    {item.title}
                  </h3>
                  <p className="max-w-xl text-sm leading-relaxed text-ink-100/90 sm:text-base lg:text-lg">
                    {item.description}
                  </p>
                  {item.to && item.ctaLabel && (
                    <div className="pt-2">
                      <Link to={item.to} className="btn btn-gold btn-sm sm:min-h-[44px] sm:px-6">
                        {item.ctaLabel}
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Navigation Buttons */}
      <button
        type="button"
        onClick={prev}
        aria-label="Previous slide"
        className="absolute left-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-ink-950/50 text-white ring-1 ring-white/25 backdrop-blur-md transition hover:bg-gold-400 hover:text-ink-950 sm:left-5"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button
        type="button"
        onClick={next}
        aria-label="Next slide"
        className="absolute right-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-ink-950/50 text-white ring-1 ring-white/25 backdrop-blur-md transition hover:bg-gold-400 hover:text-ink-950 sm:right-5"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-2 left-1/2 z-20 flex -translate-x-1/2 items-center">
        {items.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setCurrent(idx)}
            aria-label={`Go to slide ${idx + 1}: ${item.title}`}
            aria-current={idx === current ? 'true' : undefined}
            className="flex h-11 min-w-[36px] items-center justify-center"
          >
            <span
              className={`block h-2 rounded-full transition-all duration-300 ${
                idx === current ? 'w-7 bg-gold-400' : 'w-2 bg-white/45 hover:bg-white/75'
              }`}
            />
          </button>
        ))}
      </div>
    </div>
  );
};
