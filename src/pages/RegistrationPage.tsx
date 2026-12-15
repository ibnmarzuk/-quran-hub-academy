import React, { useState } from 'react';
import { Check, Copy, Mail, Phone, Send } from 'lucide-react';
import { COURSES } from '../data/courses';
import { SITE } from '../data/site';
import { openWhatsApp } from '../lib/whatsapp';
import { WhatsAppIcon } from '../components/SocialIcons';
import { Container, PageHero, Section, WhatsAppButton } from '../components/ui';

const EXTRA_PROGRAMS = ['3rd Batch Group Hifz Class (₦5,000/mo)', '2-Month Tajweed Masterclass'];

export const RegistrationPage: React.FC = () => {
  const [course, setCourse] = useState<string>(COURSES[0].title);
  const [format, setFormat] = useState('Group Class');
  const [studentType, setStudentType] = useState('Adult');
  const [copied, setCopied] = useState(false);

  const [form, setForm] = useState({ name: '', email: '', phone: '', course: COURSES[0].title, message: '' });
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm({ ...form, [k]: e.target.value });

  const message = `I WANT TO JOIN AL QURAN HUB ACADEMY.
Course: ${course}
Format: ${format}
Student Type: ${studentType}`;

  const copyMessage = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable (insecure context) — silently ignore */
    }
  };

  const submitForm = (e: React.FormEvent) => {
    e.preventDefault();
    openWhatsApp(`Assalamu Alaikum, my name is ${form.name}.
Email: ${form.email}
Phone: ${form.phone}
Course: ${form.course}
Message: ${form.message || 'I would like to enrol.'}`);
  };

  const courseOptions = (
    <>
      {COURSES.map((c) => (
        <option key={c.id} value={c.title}>
          {c.title} ({c.format})
        </option>
      ))}
      {EXTRA_PROGRAMS.map((p) => (
        <option key={p} value={p}>
          {p}
        </option>
      ))}
    </>
  );

  return (
    <>
      <PageHero
        eyebrow={`Registered · RC ${SITE.rc}`}
        title="Register with the academy"
        description="Enrolment is processed directly through WhatsApp for fast, personal schedule coordination."
      />

      <Section>
        <Container className="grid items-start gap-8 lg:grid-cols-12">
          {/* Primary: WhatsApp enrolment */}
          <div className="card space-y-8 p-7 sm:p-10 lg:sticky lg:top-32 lg:col-span-7">
            <div className="space-y-2 border-b border-ink-900/10 pb-6">
              <p className="eyebrow">Fastest way to enrol</p>
              <h2 className="text-3xl font-medium">One-tap WhatsApp enrolment</h2>
              <p className="text-fg-muted">
                Choose your preferences and we’ll open a pre-written message to our official line, <strong className="text-ink-900">{SITE.phoneDisplay}</strong>.
              </p>
            </div>

            <div className="space-y-5">
              <div>
                <label htmlFor="reg-course" className="field-label">
                  Preferred program
                </label>
                <select id="reg-course" value={course} onChange={(e) => setCourse(e.target.value)} className="field">
                  {courseOptions}
                </select>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="reg-format" className="field-label">
                    Class format
                  </label>
                  <select id="reg-format" value={format} onChange={(e) => setFormat(e.target.value)} className="field">
                    <option>Group Class</option>
                    <option>1-on-1 Private Session</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="reg-type" className="field-label">
                    Student type
                  </label>
                  <select id="reg-type" value={studentType} onChange={(e) => setStudentType(e.target.value)} className="field">
                    <option value="Adult">Adult learner</option>
                    <option value="Child / Teen">Child / teen student</option>
                  </select>
                </div>
              </div>

              <div className="overflow-hidden rounded-2xl bg-ink-900 text-ink-50">
                <div className="flex items-center justify-between border-b border-white/10 px-5 py-3">
                  <span className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-300">Message preview</span>
                  <button
                    type="button"
                    onClick={copyMessage}
                    className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-sm font-medium text-ink-100 hover:bg-white/10"
                  >
                    {copied ? <Check className="h-4 w-4 text-gold-300" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
                    <span aria-live="polite">{copied ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
                <pre className="whitespace-pre-wrap px-5 py-4 font-sans text-[15px] leading-7">{message}</pre>
              </div>

              <WhatsAppButton message={message} variant="whatsapp" size="lg" className="w-full">
                Send on WhatsApp
              </WhatsAppButton>
            </div>
          </div>

          <div className="space-y-6 lg:col-span-5">
            {/* Direct contacts */}
            <div className="on-dark relative overflow-hidden rounded-3xl bg-ink-900 bg-geometric p-7 shadow-lift sm:p-8">
              <h2 className="text-2xl font-medium text-white">Enrolment contacts</h2>
              <ul className="mt-6 space-y-3">
                <li className="flex items-start gap-4 rounded-2xl bg-white/[0.06] p-4 ring-1 ring-inset ring-white/10">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-gold-300" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-200">WhatsApp</p>
                    <p className="text-lg font-semibold text-white">{SITE.phoneDisplay}</p>
                    <p className="text-sm text-ink-200">Message “READY TO BEGIN” or “I WANT TO JOIN”</p>
                  </div>
                </li>
                <li className="flex items-start gap-4 rounded-2xl bg-white/[0.06] p-4 ring-1 ring-inset ring-white/10">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-gold-300" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-200">Email</p>
                    <a href={`mailto:${SITE.email}`} className="break-all text-[17px] font-semibold text-white underline-offset-4 hover:underline">
                      {SITE.email}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-4 rounded-2xl bg-white/[0.06] p-4 ring-1 ring-inset ring-white/10">
                  <WhatsAppIcon className="mt-0.5 h-5 w-5 shrink-0 text-gold-300" />
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-ink-200">Registration link</p>
                    <a href={SITE.registrationUrl} target="_blank" rel="noopener noreferrer" className="break-all text-[17px] font-semibold text-gold-300 underline-offset-4 hover:underline">
                      {SITE.registrationUrl.replace('https://', '')}
                    </a>
                  </div>
                </li>
              </ul>
            </div>

            {/* Fallback form */}
            <div className="card space-y-5 p-7 sm:p-8">
              <div>
                <h2 className="text-2xl font-medium">Prefer a form?</h2>
                <p className="mt-1 text-[15px] text-fg-muted">Fill in your details and we’ll prepare a WhatsApp message for you.</p>
              </div>
              <form onSubmit={submitForm} className="space-y-4">
                <div>
                  <label htmlFor="f-name" className="field-label">
                    Full name
                  </label>
                  <input id="f-name" required autoComplete="name" placeholder="e.g. Fatima Abubakar" value={form.name} onChange={set('name')} className="field" />
                </div>
                <div>
                  <label htmlFor="f-email" className="field-label">
                    Email address
                  </label>
                  <input id="f-email" type="email" required autoComplete="email" placeholder="name@email.com" value={form.email} onChange={set('email')} className="field" />
                </div>
                <div>
                  <label htmlFor="f-phone" className="field-label">
                    Phone / WhatsApp
                  </label>
                  <input id="f-phone" type="tel" required autoComplete="tel" placeholder="+234 …" value={form.phone} onChange={set('phone')} className="field" />
                </div>
                <div>
                  <label htmlFor="f-course" className="field-label">
                    Program
                  </label>
                  <select id="f-course" value={form.course} onChange={set('course')} className="field">
                    {courseOptions}
                  </select>
                </div>
                <div>
                  <label htmlFor="f-msg" className="field-label">
                    Note <span className="font-normal text-fg-muted">(optional)</span>
                  </label>
                  <textarea id="f-msg" rows={3} placeholder="Schedule preferences or questions…" value={form.message} onChange={set('message')} className="field" />
                </div>
                <button type="submit" className="btn btn-primary w-full">
                  <Send className="h-4 w-4" aria-hidden="true" /> Continue on WhatsApp
                </button>
              </form>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
};
