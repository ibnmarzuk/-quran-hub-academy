import React, { useState } from 'react';
import { PageRoute } from '../types';
import { Mail, Phone, ExternalLink, ShieldCheck, Send } from 'lucide-react';
import { COURSES } from '../data/courses';
import { 
  WhatsAppIcon, 
  YouTubeIcon, 
  TikTokIcon, 
  InstagramIcon, 
  FacebookIcon, 
  XTwitterIcon,
  EmailIcon
} from '../components/SocialIcons';

interface ContactPageProps {
  onNavigate: (page: PageRoute) => void;
  onOpenWhatsApp: (customText?: string) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ onNavigate, onOpenWhatsApp }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [course, setCourse] = useState(COURSES[0].title);
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Assalamu Alaikum, my name is ${name}.
Email: ${email}
Phone: ${phone}
Interested Course: ${course}
Message: ${message}`;

    onOpenWhatsApp(text);
  };

  const socialPlatforms = [
    { name: 'Email: alquranhubacademy@gmail.com', url: 'mailto:alquranhubacademy@gmail.com', icon: EmailIcon, handle: 'alquranhubacademy@gmail.com' },
    { name: 'WhatsApp Channel', url: 'https://whatsapp.com/channel/0029Vb0iSVu2kNFktDl5Ty2w', icon: WhatsAppIcon, handle: 'Official Channel' },
    { name: 'YouTube', url: 'https://youtube.com/@alquranhubtv', icon: YouTubeIcon, handle: '@alquranhubtv' },
    { name: 'TikTok', url: 'https://www.tiktok.com/@a_l__q_u_r_a_n__h_u_b', icon: TikTokIcon, handle: '@a_l__q_u_r_a_n__h_u_b' },
    { name: 'Instagram', url: 'https://www.instagram.com/al_quran_hub_01', icon: InstagramIcon, handle: '@al_quran_hub_01' },
    { name: 'Facebook', url: 'https://www.facebook.com/profile.php?id=61585742612824', icon: FacebookIcon, handle: 'AL QURAN HUB' },
    { name: 'X', url: 'https://x.com/al_quranhub', icon: XTwitterIcon, handle: '@al_quranhub' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-16">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="inline-flex items-center gap-1.5 bg-brand-cream-200 text-brand-brown-900 text-xs font-bold px-3 py-1 rounded-full border border-brand-cream-300">
          <ShieldCheck className="w-4 h-4 text-brand-gold-600" />
          Official Contact Portal • RC 8936505
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-brand-brown-900">
          Get in Touch With Us
        </h1>
        <p className="text-sm sm:text-base text-brand-brown-700 leading-relaxed">
          We are ready to answer your questions, help with course selection, and assist with enrollment.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Contact Info Cards (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-brand-cream-300 shadow-warm-md space-y-6">
            <h2 className="text-xl font-extrabold text-brand-brown-900 border-b border-brand-cream-200 pb-3">
              Official Academy Details
            </h2>

            <div className="space-y-4 text-sm">
              
              <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-brand-cream-50 border border-brand-cream-200">
                <div className="p-2.5 rounded-xl bg-emerald-100 text-emerald-800 shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-extrabold text-brand-brown-600 block uppercase tracking-wider">WhatsApp & Phone</span>
                  <span className="text-base font-extrabold text-brand-brown-900">07068222628</span>
                  <p className="text-[11px] text-brand-brown-600 mt-0.5">Registration & student inquiries</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-brand-cream-50 border border-brand-cream-200">
                <div className="p-2.5 rounded-xl bg-brand-brown-900 text-brand-gold-400 shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-extrabold text-brand-brown-600 block uppercase tracking-wider">Official Email</span>
                  <a href="mailto:alquranhubacademy@gmail.com" className="text-sm font-extrabold text-brand-brown-900 hover:text-brand-gold-600 underline block break-all">
                    alquranhubacademy@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-brand-cream-50 border border-brand-cream-200">
                <div className="p-2.5 rounded-xl bg-brand-gold-500 text-white shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-extrabold text-brand-brown-600 block uppercase tracking-wider">RC Registration Number</span>
                  <span className="text-sm font-extrabold text-brand-brown-900">8936505</span>
                </div>
              </div>

            </div>

            <button
              onClick={() => onOpenWhatsApp("I WANT TO JOIN")}
              className="w-full inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold py-3.5 px-6 rounded-2xl text-sm transition-all shadow-sm active:scale-95"
            >
              <WhatsAppIcon className="w-5 h-5 text-white" />
              <span>Chat Immediately on WhatsApp</span>
            </button>
          </div>

          {/* Official Social Media: Only Logos with Embedded Links */}
          <div className="bg-brand-brown-900 text-white p-6 sm:p-8 rounded-3xl border border-brand-gold-500/30 space-y-3">
            <h3 className="text-lg font-extrabold text-white">
              Official Social Channels
            </h3>
            <p className="text-xs text-brand-cream-300">
              Connect directly via our 6 verified social media channels:
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              {socialPlatforms.map((plat) => {
                const Icon = plat.icon;
                return (
                  <a
                    key={plat.name}
                    href={plat.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-brand-brown-800 hover:bg-brand-gold-500 hover:text-brand-brown-900 text-brand-cream-100 transition-all border border-brand-brown-700 flex items-center justify-center hover:scale-110 active:scale-95 shadow-sm group"
                    title={plat.name}
                    aria-label={plat.name}
                  >
                    <Icon className="w-5 h-5 shrink-0 transition-transform group-hover:scale-110" />
                  </a>
                );
              })}
            </div>
          </div>

        </div>

        {/* Contact Form (7 cols) */}
        <div className="lg:col-span-7 bg-white p-6 sm:p-10 rounded-3xl border border-brand-cream-300 shadow-warm-md space-y-6">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-brand-gold-600 block">
              Inquiry Form
            </span>
            <h2 className="text-2xl font-extrabold text-brand-brown-900">
              Send an Academy Message
            </h2>
            <p className="text-xs text-brand-brown-700 mt-1">
              Fill out this form to prepare your message for instant WhatsApp dispatch.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-extrabold text-brand-brown-900 uppercase tracking-wider mb-1.5">
                Full Name *
              </label>
              <input
                type="text"
                required
                placeholder="Your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full p-3 bg-brand-cream-50 rounded-xl border border-brand-cream-300 text-xs font-medium text-brand-brown-900 focus:outline-none focus:ring-2 focus:ring-brand-gold-500"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-extrabold text-brand-brown-900 uppercase tracking-wider mb-1.5">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  placeholder="your.email@domain.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full p-3 bg-brand-cream-50 rounded-xl border border-brand-cream-300 text-xs font-medium text-brand-brown-900 focus:outline-none focus:ring-2 focus:ring-brand-gold-500"
                />
              </div>

              <div>
                <label className="block text-xs font-extrabold text-brand-brown-900 uppercase tracking-wider mb-1.5">
                  Phone / WhatsApp *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="07068222628"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full p-3 bg-brand-cream-50 rounded-xl border border-brand-cream-300 text-xs font-medium text-brand-brown-900 focus:outline-none focus:ring-2 focus:ring-brand-gold-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-extrabold text-brand-brown-900 uppercase tracking-wider mb-1.5">
                Program of Interest
              </label>
              <select
                value={course}
                onChange={(e) => setCourse(e.target.value)}
                className="w-full p-3 bg-brand-cream-50 rounded-xl border border-brand-cream-300 text-xs font-bold text-brand-brown-900 focus:outline-none focus:ring-2 focus:ring-brand-gold-500"
              >
                {COURSES.map((c) => (
                  <option key={c.id} value={c.title}>
                    {c.title}
                  </option>
                ))}
                <option value="3rd Batch Group Hifz Class">3rd Batch Group Hifz Class</option>
                <option value="2-Month Tajweed Masterclass">2-Month Tajweed Masterclass</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-extrabold text-brand-brown-900 uppercase tracking-wider mb-1.5">
                Your Message / Inquiry *
              </label>
              <textarea
                required
                rows={4}
                placeholder="Ask any question regarding schedules, fees, or class setup..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full p-3 bg-brand-cream-50 rounded-xl border border-brand-cream-300 text-xs font-medium text-brand-brown-900 focus:outline-none focus:ring-2 focus:ring-brand-gold-500"
              />
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 bg-brand-brown-900 hover:bg-brand-brown-800 text-white font-extrabold py-4 px-6 rounded-2xl text-sm transition-all shadow-warm-md active:scale-95 border border-brand-brown-700"
            >
              <Send className="w-4 h-4 text-brand-gold-400" />
              <span>Send Message via WhatsApp</span>
            </button>
          </form>
        </div>

      </div>

    </div>
  );
};
