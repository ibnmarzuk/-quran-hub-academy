import React, { useEffect } from 'react';
import { Course } from '../types';
import { X, CheckCircle, Clock, BookOpen, MessageCircle, ShieldCheck } from 'lucide-react';

interface CourseModalProps {
  course: Course | null;
  onClose: () => void;
  onOpenWhatsApp: (customText?: string) => void;
}

export const CourseModal: React.FC<CourseModalProps> = ({ course, onClose, onOpenWhatsApp }) => {
  // ESC key listener to close modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!course) return null;

  return (
    <div 
      className="fixed inset-0 z-50 overflow-y-auto bg-brand-brown-900/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 animate-fadeIn"
      onClick={onClose}
    >
      <div 
        className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-warm-lg border border-brand-cream-300 relative overflow-hidden text-brand-brown-900 my-8"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Top Accent Strip */}
        <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-brand-gold-500 via-brand-orange-500 to-brand-green-500" />

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full text-brand-brown-600 hover:bg-brand-cream-200 transition-colors"
          aria-label="Close dialog"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Header Badges */}
        <div className="flex flex-wrap items-center gap-2 mb-3 pr-8">
          <span className="text-xs font-bold px-3 py-1 rounded-full bg-brand-cream-200 text-brand-brown-800 border border-brand-cream-300">
            {course.format}
          </span>
          <span className="text-xs font-bold px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300">
            Online Academy Program
          </span>
        </div>

        {/* Title */}
        <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-brown-900">
          {course.title}
        </h2>
        {course.subtitle && (
          <p className="text-sm font-semibold text-brand-gold-600 mt-1">
            {course.subtitle}
          </p>
        )}

        {/* Long Description */}
        <div className="mt-4 text-sm text-brand-brown-700 leading-relaxed space-y-2 border-t border-brand-cream-200 pt-4">
          <p>{course.longDescription}</p>
        </div>

        {/* Quick Meta Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-6">
          <div className="p-3.5 rounded-2xl bg-brand-cream-50 border border-brand-cream-200 flex items-start gap-3">
            <Clock className="w-5 h-5 text-brand-gold-600 shrink-0 mt-0.5" />
            <div>
              <span className="text-xs font-bold text-brand-brown-600 block uppercase tracking-wider">Schedule</span>
              <span className="text-xs font-semibold text-brand-brown-900">{course.scheduleDetails}</span>
            </div>
          </div>

          {course.materialsUsed && (
            <div className="p-3.5 rounded-2xl bg-brand-cream-50 border border-brand-cream-200 flex items-start gap-3">
              <BookOpen className="w-5 h-5 text-brand-orange-500 shrink-0 mt-0.5" />
              <div>
                <span className="text-xs font-bold text-brand-brown-600 block uppercase tracking-wider">Learning Materials</span>
                <span className="text-xs font-semibold text-brand-brown-900">{course.materialsUsed}</span>
              </div>
            </div>
          )}
        </div>

        {/* Target Audience */}
        <div className="mt-6">
          <h4 className="text-xs font-extrabold uppercase tracking-wider text-brand-brown-600 mb-2">
            Who This Course Is For
          </h4>
          <ul className="space-y-1.5">
            {course.targetAudience.map((audience, idx) => (
              <li key={idx} className="flex items-start gap-2 text-xs text-brand-brown-800">
                <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>{audience}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Features Checklist */}
        <div className="mt-6">
          <h4 className="text-xs font-extrabold uppercase tracking-wider text-brand-brown-600 mb-2">
            Key Program Highlights
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {course.features.map((feature, idx) => (
              <div key={idx} className="flex items-start gap-2 text-xs text-brand-brown-800 bg-brand-cream-50/70 p-2 rounded-xl border border-brand-cream-200">
                <ShieldCheck className="w-4 h-4 text-brand-gold-600 shrink-0 mt-0.5" />
                <span>{feature}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Modal Action CTA */}
        <div className="mt-8 pt-4 border-t border-brand-cream-200 flex flex-col sm:flex-row items-center gap-3">
          <button
            onClick={() => {
              onClose();
              onOpenWhatsApp(`I WANT TO JOIN - ${course.title}`);
            }}
            className="w-full sm:flex-1 inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3.5 px-6 rounded-2xl text-sm transition-all shadow-warm-sm active:scale-95"
          >
            <MessageCircle className="w-5 h-5" />
            <span>Register for Course via WhatsApp</span>
          </button>

          <button
            onClick={onClose}
            className="w-full sm:w-auto px-6 py-3.5 rounded-2xl bg-brand-cream-200 hover:bg-brand-cream-300 text-brand-brown-900 font-bold text-sm transition-all"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
};
