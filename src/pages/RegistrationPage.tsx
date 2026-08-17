import React, { useState } from 'react';
import { COURSES } from '../data/courses';
import { PageRoute } from '../types';
import { MessageCircle, ExternalLink, Send, ShieldCheck, CheckCircle2, Copy, Check } from 'lucide-react';

interface RegistrationPageProps {
  onNavigate: (page: PageRoute) => void;
  onOpenWhatsApp: (customText?: string) => void;
}

export const RegistrationPage: React.FC<RegistrationPageProps> = ({ onNavigate, onOpenWhatsApp }) => {
  const [selectedCourse, setSelectedCourse] = useState<string>(COURSES[0].title);
  const [format, setFormat] = useState<string>('Group Class');
  const [studentType, setStudentType] = useState<string>('Adult');
  const [copied, setCopied] = useState(false);

  // Form states for fallback form
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    course: COURSES[0].title,
    message: ''
  });

  const generatedWhatsAppText = `I WANT TO JOIN AL QURAN HUB ACADEMY.
Course: ${selectedCourse}
Format: ${format}
Student Type: ${studentType}`;

  const handleLaunchWhatsApp = () => {
    onOpenWhatsApp(generatedWhatsAppText);
  };

  const handleCopyText = () => {
    navigator.clipboard.writeText("I WANT TO JOIN");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Assalamu Alaikum, my name is ${formData.name}. 
Email: ${formData.email}
Phone: ${formData.phone}
Course: ${formData.course}
Message: ${formData.message || 'I would like to enroll.'}`;
    
    onOpenWhatsApp(text);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-16">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="inline-flex items-center gap-1.5 bg-brand-cream-200 text-brand-brown-900 text-xs font-bold px-3 py-1 rounded-full border border-brand-cream-300">
          <ShieldCheck className="w-4 h-4 text-brand-gold-600" />
          AL QURAN HUB ACADEMY • RC 8936505
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-brand-brown-900">
          Academy Registration Portal
        </h1>
        <p className="text-sm sm:text-base text-brand-brown-700 leading-relaxed">
          Enrollment is processed directly through WhatsApp for fast, personalized schedule coordination.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Interactive WhatsApp Enrollment Customizer (7 cols) */}
        <div className="lg:col-span-7 bg-white p-6 sm:p-10 rounded-3xl border border-brand-cream-300 shadow-warm-md space-y-6">
          <div className="border-b border-brand-cream-200 pb-4 space-y-1">
            <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-600 block">
              Primary Registration Method
            </span>
            <h2 className="text-2xl font-extrabold text-brand-brown-900">
              1-Click WhatsApp Enrollment
            </h2>
            <p className="text-xs text-brand-brown-700">
              Customize your course preferences below to launch a pre-formatted message directly to our official academy line <strong>07068222628</strong>.
            </p>
          </div>

          <div className="space-y-4">
            
            {/* Select Course */}
            <div>
              <label className="block text-xs font-extrabold text-brand-brown-900 uppercase tracking-wider mb-2">
                Select Preferred Course
              </label>
              <select
                value={selectedCourse}
                onChange={(e) => setSelectedCourse(e.target.value)}
                className="w-full p-3 bg-brand-cream-50 rounded-xl border border-brand-cream-300 text-xs font-bold text-brand-brown-900 focus:outline-none focus:ring-2 focus:ring-brand-gold-500"
              >
                {COURSES.map((c) => (
                  <option key={c.id} value={c.title}>
                    {c.title} ({c.format})
                  </option>
                ))}
                <option value="3rd Batch Group Hifz Class">3rd Batch Group Hifz Class (₦5,000/mo)</option>
                <option value="2-Month Tajweed Masterclass">2-Month Tajweed Masterclass</option>
              </select>
            </div>

            {/* Select Format */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-extrabold text-brand-brown-900 uppercase tracking-wider mb-2">
                  Class Format
                </label>
                <select
                  value={format}
                  onChange={(e) => setFormat(e.target.value)}
                  className="w-full p-3 bg-brand-cream-50 rounded-xl border border-brand-cream-300 text-xs font-bold text-brand-brown-900 focus:outline-none focus:ring-2 focus:ring-brand-gold-500"
                >
                  <option value="Group Class">Group Class</option>
                  <option value="1-on-1 Private Session">1-on-1 Private Session</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-extrabold text-brand-brown-900 uppercase tracking-wider mb-2">
                  Student Type
                </label>
                <select
                  value={studentType}
                  onChange={(e) => setStudentType(e.target.value)}
                  className="w-full p-3 bg-brand-cream-50 rounded-xl border border-brand-cream-300 text-xs font-bold text-brand-brown-900 focus:outline-none focus:ring-2 focus:ring-brand-gold-500"
                >
                  <option value="Adult">Adult Learner</option>
                  <option value="Child / Teen">Child / Teen Student</option>
                </select>
              </div>
            </div>

            {/* Formatted Message Preview */}
            <div className="p-4 bg-brand-brown-900 rounded-2xl text-white space-y-2 border border-brand-gold-500/30">
              <div className="flex items-center justify-between text-[11px] text-brand-gold-400 font-mono">
                <span>WhatsApp Preview Message</span>
                <button 
                  onClick={handleCopyText}
                  className="hover:text-white flex items-center gap-1"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Copied!' : 'Copy Code'}</span>
                </button>
              </div>
              <p className="text-xs font-semibold text-brand-cream-100 font-mono leading-relaxed whitespace-pre-line">
                {generatedWhatsAppText}
              </p>
            </div>

            {/* Launch Button */}
            <button
              onClick={handleLaunchWhatsApp}
              className="w-full inline-flex items-center justify-center gap-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-black py-4 px-6 rounded-2xl text-sm transition-all shadow-warm-md active:scale-95"
            >
              <MessageCircle className="w-5 h-5" />
              <span>Send Message on WhatsApp (07068222628)</span>
            </button>

            <div className="text-center pt-2">
              <a
                href="https://wa.link/h4wpj7"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-gold-600 hover:underline"
              >
                <span>Or use direct link: https://wa.link/h4wpj7</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

          </div>
        </div>

        {/* Secondary Inquiry Form & Official Info (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Quick Direct Contacts Card */}
          <div className="bg-brand-brown-900 text-white p-6 sm:p-8 rounded-3xl border border-brand-gold-500/30 space-y-4">
            <h3 className="text-xl font-extrabold text-white">
              Academy Enrollment Contact
            </h3>
            
            <div className="space-y-3 text-xs text-brand-cream-200">
              <div className="p-3 rounded-xl bg-brand-brown-800 border border-brand-gold-500/20 space-y-1">
                <span className="font-bold text-brand-gold-400 block">WhatsApp Line</span>
                <span className="text-sm font-bold text-white block">07068222628</span>
                <span className="text-[11px] text-brand-cream-300">Message “I WANT TO JOIN”</span>
              </div>

              <div className="p-3 rounded-xl bg-brand-brown-800 border border-brand-gold-500/20 space-y-1">
                <span className="font-bold text-brand-gold-400 block">Official Email</span>
                <span className="text-sm font-bold text-white block break-all">alquranhubacademy@gmail.com</span>
              </div>

              <div className="p-3 rounded-xl bg-brand-brown-800 border border-brand-gold-500/20 space-y-1">
                <span className="font-bold text-brand-gold-400 block">Registration URL</span>
                <a href="https://wa.link/h4wpj7" target="_blank" rel="noreferrer" className="text-xs font-bold text-emerald-400 underline block">
                  https://wa.link/h4wpj7
                </a>
              </div>
            </div>
          </div>

          {/* Secondary Fallback Form */}
          <div className="bg-white p-6 rounded-3xl border border-brand-cream-300 shadow-warm-sm space-y-4">
            <h3 className="text-base font-extrabold text-brand-brown-900">
              Standard Inquiry Form
            </h3>
            <p className="text-xs text-brand-brown-600 leading-relaxed">
              If you prefer filling in a form, complete your details below to open your message pre-formatted for WhatsApp.
            </p>

            <form onSubmit={handleFormSubmit} className="space-y-3">
              <div>
                <label className="block text-[11px] font-bold text-brand-brown-800 uppercase tracking-wider mb-1">
                  Your Full Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Fatima Abubakar"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full p-2.5 bg-brand-cream-50 rounded-xl border border-brand-cream-300 text-xs font-medium text-brand-brown-900 focus:outline-none focus:ring-2 focus:ring-brand-gold-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-brand-brown-800 uppercase tracking-wider mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="name@email.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full p-2.5 bg-brand-cream-50 rounded-xl border border-brand-cream-300 text-xs font-medium text-brand-brown-900 focus:outline-none focus:ring-2 focus:ring-brand-gold-500"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-brand-brown-800 uppercase tracking-wider mb-1">
                    Phone / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="07068222628"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full p-2.5 bg-brand-cream-50 rounded-xl border border-brand-cream-300 text-xs font-medium text-brand-brown-900 focus:outline-none focus:ring-2 focus:ring-brand-gold-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-brand-brown-800 uppercase tracking-wider mb-1">
                  Additional Note (Optional)
                </label>
                <textarea
                  rows={2}
                  placeholder="Any specific schedule preferences or questions..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full p-2.5 bg-brand-cream-50 rounded-xl border border-brand-cream-300 text-xs font-medium text-brand-brown-900 focus:outline-none focus:ring-2 focus:ring-brand-gold-500"
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 bg-brand-brown-900 hover:bg-brand-brown-800 text-white font-bold py-3 px-4 rounded-xl text-xs transition-all shadow-sm"
              >
                <Send className="w-3.5 h-3.5 text-brand-gold-400" />
                <span>Submit Form via WhatsApp</span>
              </button>
            </form>
          </div>

        </div>

      </div>

    </div>
  );
};
