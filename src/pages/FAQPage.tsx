import React, { useState } from 'react';
import { PageRoute } from '../types';
import { FAQ_ITEMS } from '../data/faq';
import { ChevronDown, ChevronUp, Search, MessageCircle, HelpCircle } from 'lucide-react';

interface FAQPageProps {
  onNavigate: (page: PageRoute) => void;
  onOpenWhatsApp: (customText?: string) => void;
}

export const FAQPage: React.FC<FAQPageProps> = ({ onNavigate, onOpenWhatsApp }) => {
  const [openId, setOpenId] = useState<string | null>('1');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'General', 'Classes', 'Registration', 'Children'];

  const filteredFaqs = FAQ_ITEMS.filter((item) => {
    const matchesCat = selectedCategory === 'All' || item.category === selectedCategory;
    const matchesSearch = item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const toggleItem = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-12">
      
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-4">
        <span className="text-xs font-black uppercase tracking-widest text-brand-gold-600 bg-brand-cream-200 px-3 py-1 rounded-full">
          Frequently Asked Questions
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-brand-brown-900">
          Got Questions? We Have Answers.
        </h1>
        <p className="text-sm text-brand-brown-700 leading-relaxed">
          Find instant answers to common questions about our online Quran classes, registration, fee structures, and learning tools.
        </p>
      </div>

      {/* Search & Category Filter */}
      <div className="bg-white p-4 sm:p-6 rounded-2xl border border-brand-cream-300 shadow-warm-sm space-y-4">
        <div className="relative">
          <Search className="w-4 h-4 text-brand-brown-500 absolute left-3.5 top-3.5" />
          <input
            type="text"
            placeholder="Search questions or keywords..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-brand-cream-50 rounded-xl border border-brand-cream-300 text-xs font-medium text-brand-brown-900 focus:outline-none focus:ring-2 focus:ring-brand-gold-500"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-1">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                selectedCategory === cat
                  ? 'bg-brand-brown-900 text-white shadow-sm'
                  : 'bg-brand-cream-100 text-brand-brown-800 hover:bg-brand-cream-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* FAQ Accordion List */}
      <div className="space-y-3">
        {filteredFaqs.length > 0 ? (
          filteredFaqs.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className="bg-white rounded-2xl border border-brand-cream-300 overflow-hidden shadow-warm-sm transition-all"
              >
                <button
                  onClick={() => toggleItem(faq.id)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 font-bold text-brand-brown-900 text-sm sm:text-base hover:text-brand-gold-600 transition-colors"
                >
                  <span className="flex items-center gap-3">
                    <HelpCircle className="w-5 h-5 text-brand-gold-600 shrink-0" />
                    <span>{faq.question}</span>
                  </span>
                  {isOpen ? (
                    <ChevronUp className="w-5 h-5 text-brand-brown-500 shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-brand-brown-500 shrink-0" />
                  )}
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-0 border-t border-brand-cream-100 text-xs sm:text-sm text-brand-brown-700 leading-relaxed bg-brand-cream-50/50">
                    <p className="pt-3">{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })
        ) : (
          <div className="text-center py-8 bg-white rounded-2xl border border-brand-cream-300 p-6 text-sm text-brand-brown-600">
            No questions found matching your search.
          </div>
        )}
      </div>

      {/* Still Have Questions CTA */}
      <div className="bg-brand-brown-900 text-white p-8 rounded-3xl border border-brand-gold-500/30 text-center space-y-4">
        <h3 className="text-2xl font-extrabold text-white">
          Still Have Questions?
        </h3>
        <p className="text-xs sm:text-sm text-brand-cream-200 max-w-md mx-auto">
          Message us directly on WhatsApp and our friendly administrative team will guide you through all class options.
        </p>
        <div className="pt-2">
          <button
            onClick={() => onOpenWhatsApp("Assalamu Alaikum, I have a question about Al Quran Hub Academy.")}
            className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold px-6 py-3.5 rounded-2xl text-sm transition-all shadow-md active:scale-95"
          >
            <MessageCircle className="w-5 h-5" />
            <span>Ask Us on WhatsApp (07068222628)</span>
          </button>
        </div>
      </div>

    </div>
  );
};
