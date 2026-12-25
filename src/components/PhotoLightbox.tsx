import React, { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { MusabaqahPhoto } from '../types';
import { MUSABAQAH_CATEGORY_LABELS } from '../data/musabaqah';

interface PhotoLightboxProps {
  photos: MusabaqahPhoto[];
  index: number | null;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
}

export const PhotoLightbox: React.FC<PhotoLightboxProps> = ({ photos, index, onClose, onChangeIndex }) => {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (index === null) return;
    const prevOverflow = document.body.style.overflow;
    const prevFocused = document.activeElement as HTMLElement | null;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onChangeIndex((index + 1) % photos.length);
      if (e.key === 'ArrowLeft') onChangeIndex((index - 1 + photos.length) % photos.length);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
      prevFocused?.focus?.();
    };
  }, [index, photos.length, onClose, onChangeIndex]);

  if (index === null || !photos[index]) return null;
  const photo = photos[index];

  const prev = () => onChangeIndex((index - 1 + photos.length) % photos.length);
  const next = () => onChangeIndex((index + 1) % photos.length);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={photo.title}
    >
      <div
        className="absolute inset-0 animate-fade-in bg-ink-950/90 backdrop-blur-md"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 flex w-full max-w-5xl flex-col overflow-hidden rounded-3xl bg-ink-900 shadow-lift ring-1 ring-white/10 animate-pop-in">
        {/* Top bar */}
        <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-3.5 sm:px-7">
          <div className="flex items-center gap-3">
            <span className="rounded-full bg-gold-400/15 px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-gold-300">
              {MUSABAQAH_CATEGORY_LABELS[photo.category]}
            </span>
            <span className="text-sm font-medium text-ink-200 tabular-nums">
              {index + 1} / {photos.length}
            </span>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close photo viewer"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Image stage */}
        <div className="relative flex max-h-[70vh] min-h-[260px] items-center justify-center bg-ink-950 p-3 sm:p-6">
          <img
            src={photo.src}
            alt={photo.alt}
            className="max-h-[64vh] w-auto max-w-full rounded-xl object-contain"
          />

          {photos.length > 1 && (
            <>
              <button
                type="button"
                onClick={prev}
                aria-label="Previous photo"
                className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-ink-950/75 text-white ring-1 ring-white/20 backdrop-blur transition hover:bg-gold-400 hover:text-ink-950 sm:left-5"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next photo"
                className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-ink-950/75 text-white ring-1 ring-white/20 backdrop-blur transition hover:bg-gold-400 hover:text-ink-950 sm:right-5"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </>
          )}
        </div>

        {/* Caption bar */}
        <div className="border-t border-white/10 bg-ink-900 px-5 py-4 sm:px-7 sm:py-5">
          <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-center">
            <h3 className="font-display text-xl font-medium text-white">{photo.title}</h3>
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-300">
              {photo.edition} Edition
            </span>
          </div>
          <p className="mt-1 text-[15px] leading-relaxed text-ink-200">{photo.caption}</p>
        </div>
      </div>
    </div>
  );
};
