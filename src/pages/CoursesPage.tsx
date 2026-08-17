import React, { useState } from 'react';
import { PageRoute, Course } from '../types';
import { COURSES } from '../data/courses';
import { CourseCard } from '../components/CourseCard';
import { FeaturedHifzBanner } from '../components/FeaturedHifzBanner';
import { TajweedMasterclassBanner } from '../components/TajweedMasterclassBanner';
import { Search, Sparkles, Filter } from 'lucide-react';

interface CoursesPageProps {
  onNavigate: (page: PageRoute) => void;
  onSelectCourse: (course: Course) => void;
  onOpenWhatsApp: (customText?: string) => void;
}

export const CoursesPage: React.FC<CoursesPageProps> = ({ onNavigate, onSelectCourse, onOpenWhatsApp }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = [
    { id: 'all', label: 'All Programs' },
    { id: 'memorization', label: 'Memorization & Murāja’ah' },
    { id: 'recitation', label: 'Recitation (Nuru’l Bayan)' },
    { id: 'tajweed', label: 'Tajweed Rules' },
    { id: 'arabic', label: 'Arabic Language' },
    { id: 'children', label: 'Children’s Madrasah' },
  ];

  const filteredCourses = COURSES.filter((course) => {
    const matchesCategory = selectedCategory === 'all' || course.category === selectedCategory || 
      (selectedCategory === 'memorization' && (course.category === 'memorization'));
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-12">
      
      {/* Page Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-xs font-black uppercase tracking-widest text-brand-gold-600 bg-brand-cream-200 px-3 py-1 rounded-full">
          Comprehensive Curriculum
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-brand-brown-900">
          Our Available Quran Programs
        </h1>
        <p className="text-sm sm:text-base text-brand-brown-700 leading-relaxed">
          Structured online classes designed for adults, kids, beginners, and Huffāz. Choose your desired course to start learning.
        </p>
      </div>

      {/* Campaign Banners Section */}
      <div className="space-y-8">
        <FeaturedHifzBanner onOpenWhatsApp={onOpenWhatsApp} />
        <TajweedMasterclassBanner onOpenWhatsApp={onOpenWhatsApp} />
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-white p-4 sm:p-6 rounded-2xl border border-brand-cream-300 shadow-warm-sm space-y-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Search Input */}
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-brand-brown-500 absolute left-3.5 top-3.5" />
            <input
              type="text"
              placeholder="Search courses..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-brand-cream-50 rounded-xl border border-brand-cream-300 text-xs font-medium text-brand-brown-900 focus:outline-none focus:ring-2 focus:ring-brand-gold-500"
            />
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-1.5 w-full md:w-auto">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                  selectedCategory === cat.id
                    ? 'bg-brand-brown-900 text-white shadow-sm'
                    : 'bg-brand-cream-100 text-brand-brown-800 hover:bg-brand-cream-200'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

        </div>
      </div>

      {/* Courses Cards Grid */}
      {filteredCourses.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredCourses.map((course) => (
            <CourseCard
              key={course.id}
              course={course}
              onSelectCourse={onSelectCourse}
              onOpenWhatsApp={onOpenWhatsApp}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-12 bg-white rounded-2xl border border-brand-cream-300 p-8 space-y-3">
          <p className="text-brand-brown-700 text-sm">No courses matching your filter query.</p>
          <button
            onClick={() => {
              setSelectedCategory('all');
              setSearchQuery('');
            }}
            className="text-xs font-bold text-brand-gold-600 underline"
          >
            Reset Filters
          </button>
        </div>
      )}

    </div>
  );
};
