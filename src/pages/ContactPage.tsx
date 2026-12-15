import React, { useState } from 'react';
import { Mail, Phone, Send, ShieldCheck } from 'lucide-react';
import { COURSES } from '../data/courses';
import { SITE, SOCIALS } from '../data/site';
import { openWhatsApp } from '../lib/whatsapp';
import { Container, IconTile, PageHero, Section, WhatsAppButton } from '../components/ui';

export const ContactPage: React.FC = () => {
  const [form, setForm] = useState({ name: '', email: '', phone: '', course: COURSES[0].title, message: '' });
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm({ ...form, [k]: e.target.value });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    openWhatsApp(`Assalamu Alaikum, my name is ${form.name}.
Email: ${form.email}
Phone: ${form.phone}
Interested Course: ${form.course}
Message: ${form.message}`);
  };

  const details = [
    { icon: Phone, label: 'WhatsApp & phone', value: SITE.phoneDisplay, note: 'Registration & student enquiries' },
    { icon: Mail, label: 'Official email', value: SITE.email, href: `mailto:${SITE.email}` },
    { icon: ShieldCheck, label: 'RC registration number', value: SITE.rc },
  ];

  return (
    <>
      <PageHero
        eyebrow={`Registered · RC ${SITE.rc}`}
        title="Get in touch"
        description="We’re ready to answer your questions, help with course selection and assist with enrolment."
      />

      <Section>
        <Container className="grid gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <div className="card space-y-6 p-7 sm:p-9">
              <h2 className="text-2xl font-medium">Academy details</h2>
              <ul className="space-y-5">
                {details.map((d) => (
                  <li key={d.label} className="flex items-start gap-4">
                    <IconTile icon={d.icon} />
                    <div className="min-w-0">
                      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-fg-muted">{d.label}</p>
                      {d.href ? (
                        <a href={d.href} className="break-all text-[17px] font-semibold text-ink-900 underline decoration-gold-500/60 underline-offset-4 hover:decoration-gold-500">
                          {d.value}
                        </a>
                      ) : (
                        <p className="text-[17px] font-semibold text-ink-900">{d.value}</p>
                      )}
                      {d.note && <p className="text-sm text-fg-muted">{d.note}</p>}
                    </div>
                  </li>
                ))}
              </ul>
              <WhatsAppButton message="I WANT TO JOIN" variant="whatsapp" size="lg" className="w-full">
                Chat on WhatsApp
              </WhatsAppButton>
            </div>

            <div className="on-dark relative overflow-hidden rounded-3xl bg-ink-900 bg-geometric p-7 shadow-lift sm:p-9">
              <h2 className="text-2xl font-medium text-white">Official channels</h2>
              <p className="mt-1 text-ink-100/80">Follow our verified accounts for updates and reminders.</p>
              <ul className="mt-6 grid gap-2 sm:grid-cols-2">
                {SOCIALS.map(({ name, handle, url, icon: Icon }) => (
                  <li key={name}>
                    <a
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 rounded-xl bg-white/[0.06] p-3 ring-1 ring-inset ring-white/10 transition hover:bg-white/10"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gold-400 text-ink-950">
                        <Icon className="h-[18px] w-[18px]" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-[15px] font-semibold text-white">{name}</span>
                        <span className="block truncate text-xs text-ink-200">{handle}</span>
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="card space-y-7 self-start p-7 sm:p-10 lg:col-span-7">
            <div className="space-y-2">
              <p className="eyebrow">Enquiry form</p>
              <h2 className="text-3xl font-medium">Send us a message</h2>
              <p className="text-fg-muted">Fill in the form and we’ll prepare your message for instant delivery on WhatsApp.</p>
            </div>

            <form onSubmit={submit} className="space-y-5">
              <div>
                <label htmlFor="c-name" className="field-label">
                  Full name
                </label>
                <input id="c-name" required autoComplete="name" placeholder="Your full name" value={form.name} onChange={set('name')} className="field" />
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="c-email" className="field-label">
                    Email address
                  </label>
                  <input id="c-email" type="email" required autoComplete="email" placeholder="you@example.com" value={form.email} onChange={set('email')} className="field" />
                </div>
                <div>
                  <label htmlFor="c-phone" className="field-label">
                    Phone / WhatsApp
                  </label>
                  <input id="c-phone" type="tel" required autoComplete="tel" placeholder="+234 …" value={form.phone} onChange={set('phone')} className="field" />
                </div>
              </div>
              <div>
                <label htmlFor="c-course" className="field-label">
                  Program of interest
                </label>
                <select id="c-course" value={form.course} onChange={set('course')} className="field">
                  {COURSES.map((c) => (
                    <option key={c.id} value={c.title}>
                      {c.title}
                    </option>
                  ))}
                  <option>3rd Batch Group Hifz Class</option>
                  <option>2-Month Tajweed Masterclass</option>
                </select>
              </div>
              <div>
                <label htmlFor="c-msg" className="field-label">
                  Your message
                </label>
                <textarea id="c-msg" required rows={5} placeholder="Ask about schedules, fees or class setup…" value={form.message} onChange={set('message')} className="field" />
              </div>
              <button type="submit" className="btn btn-primary btn-lg w-full">
                <Send className="h-5 w-5" aria-hidden="true" /> Send via WhatsApp
              </button>
            </form>
          </div>
        </Container>
      </Section>
    </>
  );
};
