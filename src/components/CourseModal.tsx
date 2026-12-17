import React, { useEffect, useRef } from 'react';
import { BookOpen, Check, Clock, X } from 'lucide-react';
import { Course } from '../types';
import { CATEGORY_META } from '../data/categories';
import { Badge, WhatsAppButton } from './ui';

interface CourseModalProps {
  course: Course | null;
  onClose: () => void;
}

export const CourseModal: React.FC<CourseModalProps> = ({ course, onClose }) => {
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!course) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      // Keep Tab focus inside the dialog
      if (e.key === 'Tab' && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>('button, a[href], [tabindex]:not([tabindex="-1"])');
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKey);

    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus?.();
    };
  }, [course, onClose]);

  if (!course) return null;
  const meta = CATEGORY_META[course.category];

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-6" role="presentation">
      <div className="absolute inset-0 animate-fade-in bg-ink-950/70 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />

      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="course-modal-title"
        className="relative flex max-h-[92vh] w-full max-w-3xl animate-pop-in flex-col overflow-hidden rounded-t-3xl bg-paper-50 shadow-lift sm:rounded-3xl"
      >
        <div className="on-dark relative bg-ink-900 bg-geometric px-6 pb-7 pt-8 sm:px-10">
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full text-white/80 hover:bg-white/10 hover:text-white"
            aria-label="Close dialog"
          >
            <X className="h-6 w-6" />
          </button>
          <div className="flex flex-wrap items-center gap-2 pr-12">
            <Badge tone="onDark">{meta.label}</Badge>
            <Badge tone="onDark">{course.format}</Badge>
          </div>
          <h2 id="course-modal-title" className="mt-4 text-3xl font-medium text-white sm:text-4xl">
            {course.title}
          </h2>
          {course.subtitle && <p className="mt-2 text-lg text-gold-300">{course.subtitle}</p>}
          {course.price && <p className="mt-3 text-lg font-semibold text-white">{course.price}</p>}
        </div>

        <div className="overflow-y-auto px-6 py-8 sm:px-10">
          <p className="text-[17px] leading-8 text-fg-muted">{course.longDescription}</p>

          <dl className="mt-7 grid gap-4 sm:grid-cols-2">
            <div className="flex items-start gap-3 rounded-2xl bg-paper-100 p-4">
              <Clock className="mt-0.5 h-5 w-5 shrink-0 text-gold-600" aria-hidden="true" />
              <div>
                <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-fg-muted">Schedule</dt>
                <dd className="mt-1 text-[15px] font-medium text-ink-900">{course.scheduleDetails}</dd>
              </div>
            </div>
            {course.materialsUsed && (
              <div className="flex items-start gap-3 rounded-2xl bg-paper-100 p-4">
                <BookOpen className="mt-0.5 h-5 w-5 shrink-0 text-gold-600" aria-hidden="true" />
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-fg-muted">Materials</dt>
                  <dd className="mt-1 text-[15px] font-medium text-ink-900">{course.materialsUsed}</dd>
                </div>
              </div>
            )}
          </dl>

          <div className="mt-8 grid gap-8 sm:grid-cols-2">
            <div>
              <h3 className="font-sans text-sm font-semibold uppercase tracking-[0.12em] text-ink-900">Who it’s for</h3>
              <ul className="mt-4 space-y-3">
                {course.targetAudience.map((a) => (
                  <li key={a} className="flex items-start gap-3 text-[15px] text-fg">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-ink-600" aria-hidden="true" />
                    <span>{a}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-sans text-sm font-semibold uppercase tracking-[0.12em] text-ink-900">What’s included</h3>
              <ul className="mt-4 space-y-3">
                {course.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-[15px] text-fg">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-gold-600" aria-hidden="true" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col-reverse gap-3 border-t border-ink-900/10 bg-white px-6 py-5 sm:flex-row sm:justify-end sm:px-10">
          <button type="button" onClick={onClose} className="btn btn-outline">
            Close
          </button>
          <WhatsAppButton message={`I WANT TO JOIN - ${course.title}`}>Enrol via WhatsApp</WhatsAppButton>
        </div>
      </div>
    </div>
  );
};
