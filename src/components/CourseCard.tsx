import React from 'react';
import { Course } from '../types';
import { CheckCircle, ArrowRight, Sparkles } from 'lucide-react';
import { WhatsAppIcon } from './SocialIcons';

interface CourseCardProps {
  course: Course;
  onSelectCourse: (course: Course) => void;
  onOpenWhatsApp: (customText?: string) => void;
}

export const CourseCard: React.FC<CourseCardProps> = ({ course, onSelectCourse, onOpenWhatsApp }) => {
  const getCategoryColor = (category: Course['category']) => {
    switch (category) {
      case 'memorization':
        return 'bg-amber-100 text-amber-900 border-amber-300';
      case 'recitation':
        return 'bg-emerald-100 text-emerald-900 border-emerald-300';
      case 'tajweed':
        return 'bg-sky-100 text-sky-900 border-sky-300';
      case 'arabic':
        return 'bg-indigo-100 text-indigo-900 border-indigo-300';
      case 'children':
        return 'bg-orange-100 text-orange-900 border-orange-300';
      default:
        return 'bg-brand-cream-200 text-brand-brown-900 border-brand-cream-300';
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-brand-cream-300 p-6 shadow-warm-sm hover:shadow-warm-md transition-all duration-200 flex flex-col justify-between group relative overflow-hidden">
      
      <div>
        {/* Badges & Category Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5">
          <span className={`text-xs font-bold px-3 py-1 rounded-full border ${getCategoryColor(course.category)}`}>
            {course.format}
          </span>
          {course.badge && (
            <span className="inline-flex items-center gap-1 bg-brand-gold-500 text-brand-brown-950 font-extrabold text-[11px] px-2.5 py-0.5 rounded-full uppercase tracking-wider shadow-sm">
              <Sparkles className="w-3 h-3" />
              {course.badge}
            </span>
          )}
        </div>

        {/* Course Title & Subtitle */}
        <h3 className="text-xl font-extrabold text-brand-brown-900 group-hover:text-brand-gold-700 transition-colors">
          {course.title}
        </h3>
        {course.subtitle && (
          <p className="text-xs font-semibold text-brand-brown-600 mt-1 italic">
            {course.subtitle}
          </p>
        )}

        {/* Short Description */}
        <p className="text-xs sm:text-sm text-brand-brown-700 leading-relaxed mt-2.5">
          {course.description}
        </p>

        {/* Features Checklist */}
        <div className="mt-4 space-y-2 border-t border-brand-cream-200 pt-3.5">
          {course.features.slice(0, 4).map((feature, idx) => (
            <div key={idx} className="flex items-start gap-2 text-xs text-brand-brown-800">
              <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>{feature}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Action Buttons Footer */}
      <div className="mt-6 pt-4 border-t border-brand-cream-200 flex flex-col sm:flex-row items-center gap-2.5">
        <button
          onClick={() => onOpenWhatsApp(`I WANT TO JOIN - ${course.title}`)}
          className="w-full sm:flex-1 inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2.5 px-4 rounded-xl text-xs transition-all shadow-sm active:scale-95"
        >
          <WhatsAppIcon className="w-4 h-4 text-white" />
          <span>Register Now</span>
        </button>

        <button
          onClick={() => onSelectCourse(course)}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 bg-brand-cream-100 hover:bg-brand-cream-200 text-brand-brown-900 font-bold py-2.5 px-4 rounded-xl text-xs transition-all border border-brand-cream-300"
        >
          <span>Details</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

    </div>
  );
};

