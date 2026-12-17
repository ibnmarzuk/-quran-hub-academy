import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { Course } from '../types';
import { CATEGORY_META } from '../data/categories';
import { Badge, IconTile, WhatsAppButton } from './ui';

interface CourseCardProps {
  course: Course;
  onSelectCourse: (course: Course) => void;
}

export const CourseCard: React.FC<CourseCardProps> = ({ course, onSelectCourse }) => {
  const meta = CATEGORY_META[course.category];

  return (
    <article className="card card-hover flex h-full flex-col p-6 sm:p-7">
      <div className="flex items-start justify-between gap-3">
        <IconTile icon={meta.icon} />
        {course.badge && <Badge tone="gold">{course.badge}</Badge>}
      </div>

      <p className="mt-6 text-[13px] font-semibold uppercase tracking-[0.12em] text-gold-600">
        {meta.label} · {course.format}
      </p>
      <h3 className="mt-2 text-2xl font-medium leading-snug">{course.title}</h3>
      {course.subtitle && <p className="mt-1 text-[15px] text-fg-muted">{course.subtitle}</p>}

      <p className="mt-4 text-[15px] leading-relaxed text-fg-muted">{course.description}</p>
      {course.price && <p className="mt-4 font-semibold text-gold-600">{course.price}</p>}

      <ul className="mt-5 space-y-2.5 border-t border-ink-900/10 pt-5">
        {course.features.slice(0, 4).map((feature) => (
          <li key={feature} className="flex items-start gap-3 text-[15px] text-fg">
            <Check className="mt-1 h-4 w-4 shrink-0 text-ink-600" aria-hidden="true" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-3 pt-7">
        <WhatsAppButton message={`I WANT TO JOIN - ${course.title}`} size="md">
          Enrol
        </WhatsAppButton>
        <button
          type="button"
          onClick={() => onSelectCourse(course)}
          className="group inline-flex items-center gap-1.5 rounded-md py-2 text-[15px] font-semibold text-ink-800 hover:text-ink-600"
          aria-label={`View details: ${course.title}`}
        >
          View details
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
        </button>
      </div>
    </article>
  );
};
