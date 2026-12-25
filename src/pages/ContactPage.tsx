import React, { useState } from 'react';
import { Mail, Phone, Send, ShieldCheck } from 'lucide-react';
import { useForm } from '@formspree/react';
import { COURSES } from '../data/courses';
import { SITE, SOCIALS } from '../data/site';
import { WhatsAppIcon } from '../components/SocialIcons';
import { Container, IconTile, PageHero, Section } from '../components/ui';

type Intent = 'enrol' | 'child' | 'hifz' | 'tajweed' | 'private' | 'musabaqah' | 'sponsor' | 'question';

interface IntentConfig {
  label: string;
  hint: string;
  /** Request line included in the email — keeps the keywords the academy team already relies on. */
  opening: string;
  program?: boolean;
  format?: boolean;
  studentType?: boolean;
  childAge?: boolean;
  messageRequired?: boolean;
  submit: string;
}

const INTENTS: Record<Intent, IntentConfig> = {
  enrol: {
    label: 'Register for a program',
    hint: 'Choose a program, class format and student type and we’ll arrange your schedule.',
    opening: 'I WANT TO JOIN AL QURAN HUB ACADEMY.',
    program: true,
    format: true,
    studentType: true,
    submit: 'Send message',
  },
  child: {
    label: 'Register my child (Madrasah)',
    hint: 'The Full Madrasah Package for children aged 4–15: Qur’an, Adhkār, Tarbiyyah, Arabbiyyah and Nuru’l Bayan.',
    opening: 'I WANT TO REGISTER MY CHILD FOR THE FULL MADRASAH PACKAGE.',
    childAge: true,
    submit: 'Send message',
  },
  hifz: {
    label: 'Join the 3rd Batch Group Hifz class',
    hint: '₦5,000 per month · 3 times weekly · 20 students per group · registration ongoing.',
    opening: 'I WANT TO JOIN - 3rd Batch Online Group Qur’an Memorization Class',
    submit: 'Send message',
  },
  tajweed: {
    label: 'Register for the Tajweed Programme',
    hint: '3-month programme · new batches are announced periodically. Register your interest and we’ll contact you when the next batch opens.',
    opening: 'I WANT TO REGISTER FOR THE TAJWEED PROGRAMME',
    submit: 'Send message',
  },
  private: {
    label: 'Request a private 1-on-1 class',
    hint: 'Individual Qur’an Memorisation is ₦20,000 per month, at a time that suits you.',
    opening: 'I WANT A PRIVATE 1-ON-1 CLASS.',
    program: true,
    studentType: true,
    submit: 'Send message',
  },
  musabaqah: {
    label: 'Annual Qur’an Musabaqah (updates / photos)',
    hint: 'Ask about the next edition (2027), submit photos for the gallery, or inquire about participating.',
    opening: 'ANNUAL QUR’AN MUSABAQAH INQUIRY.',
    messageRequired: true,
    submit: 'Send message',
  },
  sponsor: {
    label: 'Support our mission / Sponsorship',
    hint: 'Partner with us, sponsor a student, or support the Annual Musabaqah and AL QURAN HUB TV.',
    opening: 'I WOULD LIKE TO SUPPORT OR SPONSOR AL QURAN HUB.',
    messageRequired: true,
    submit: 'Send message',
  },
  question: {
    label: 'Ask a general question',
    hint: 'Schedules, fees, class setup, the Musabaqah or partnerships.',
    opening: 'Assalamu Alaikum, I have a question about Al Quran Hub.',
    messageRequired: true,
    submit: 'Send message',
  },
};

const INTENT_ORDER: Intent[] = ['enrol', 'child', 'hifz', 'tajweed', 'private', 'musabaqah', 'sponsor', 'question'];

export const ContactPage: React.FC<{ initialIntent?: Intent }> = ({ initialIntent = 'question' }) => {
  const [state, handleSubmit] = useForm('xpprrgbb');
  const [intent, setIntent] = useState<Intent>(initialIntent);
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    program: COURSES[0].title,
    format: 'Group Class',
    studentType: 'Adult',
    childAge: '',
    message: '',
  });

  const cfg = INTENTS[intent];
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm({ ...form, [k]: e.target.value });

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    await handleSubmit(e);
  };

  const programOptions = COURSES.map((c) => (
    <option key={c.id} value={c.title}>
      {c.title}
    </option>
  ));

  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title="How can we help you today?"
        description="Tell us what you’d like to do and send the form. Our team will get back to you by email or WhatsApp."
      />

      <Section>
        <Container className="grid items-start gap-8 lg:grid-cols-12">
          {state.succeeded && (
            <div className="lg:col-span-7 rounded-xl bg-green-50 p-7 sm:p-10 border border-green-200">
              <p className="text-lg font-semibold text-green-900">Message received! We will contact you shortly.</p>
              <p className="mt-2 text-green-800">Thank you for your submission. We have received your information and will get back to you as soon as possible.</p>
            </div>
          )}
          <form onSubmit={submit} className={`card space-y-7 p-7 sm:p-10 lg:col-span-7 ${state.succeeded ? 'hidden' : ''}`}>
            <input type="hidden" name="_subject" value={`Website: ${cfg.label}`} />
            <input type="hidden" name="request" value={cfg.opening} />
            {cfg.program && <input type="hidden" name="program" value={form.program} />}
            {cfg.format && <input type="hidden" name="format" value={form.format} />}
            {cfg.studentType && <input type="hidden" name="studentType" value={form.studentType} />}
            {/* The one decision the visitor makes */}
            <div className="space-y-3 border-b border-ink-900/10 pb-7">
              <label htmlFor="intent" className="field-label !mb-0 text-lg">
                What would you like to do?
              </label>
              <select
                id="intent"
                value={intent}
                onChange={(e) => setIntent(e.target.value as Intent)}
                className="field !py-4 !text-lg font-medium"
              >
                {INTENT_ORDER.map((id) => (
                  <option key={id} value={id}>
                    {INTENTS[id].label}
                  </option>
                ))}
              </select>
              <p className="text-[15px] text-fg-muted" aria-live="polite">
                {cfg.hint}
              </p>
            </div>

            <div className="space-y-5">
              <div>
                <label htmlFor="c-name" className="field-label">
                  {intent === 'child' ? 'Parent / guardian name' : 'Full name'}
                </label>
                <input id="c-name" name="name" required autoComplete="name" placeholder="Your full name" value={form.name} onChange={set('name')} className="field" />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="c-email" className="field-label">
                    Email address
                  </label>
                  <input id="c-email" name="email" type="email" required autoComplete="email" placeholder="you@example.com" value={form.email} onChange={set('email')} className="field" />
                </div>
                <div>
                  <label htmlFor="c-phone" className="field-label">
                    Phone / WhatsApp
                  </label>
                  <input id="c-phone" name="phone" type="tel" required autoComplete="tel" placeholder="+234 …" value={form.phone} onChange={set('phone')} className="field" />
                </div>
              </div>

              {cfg.program && (
                <div>
                  <label htmlFor="c-program" className="field-label">
                    Program
                  </label>
                  <select id="c-program" value={form.program} onChange={set('program')} className="field">
                    {programOptions}
                  </select>
                </div>
              )}

              {(cfg.format || cfg.studentType || cfg.childAge) && (
                <div className="grid gap-5 sm:grid-cols-2">
                  {cfg.format && (
                    <div>
                      <label htmlFor="c-format" className="field-label">
                        Class format
                      </label>
                      <select id="c-format" value={form.format} onChange={set('format')} className="field">
                        <option>Group Class</option>
                        <option>1-on-1 Private Session</option>
                      </select>
                    </div>
                  )}
                  {cfg.studentType && (
                    <div>
                      <label htmlFor="c-type" className="field-label">
                        Student type
                      </label>
                      <select id="c-type" value={form.studentType} onChange={set('studentType')} className="field">
                        <option value="Adult">Adult learner</option>
                        <option value="Child / Teen">Child / teen student</option>
                      </select>
                    </div>
                  )}
                  {cfg.childAge && (
                    <div>
                      <label htmlFor="c-age" className="field-label">
                        Child’s age
                      </label>
                      <input id="c-age" name="childAge" type="number" min={4} max={15} inputMode="numeric" placeholder="4 to 15" value={form.childAge} onChange={set('childAge')} className="field" />
                    </div>
                  )}
                </div>
              )}

              <div>
                <label htmlFor="c-msg" className="field-label">
                  {cfg.messageRequired ? 'Your question' : 'Note'}
                  {!cfg.messageRequired && <span className="font-normal text-fg-muted"> (optional)</span>}
                </label>
                <textarea
                  id="c-msg"
                  name="message"
                  required={cfg.messageRequired}
                  rows={4}
                  placeholder={cfg.messageRequired ? 'Ask about schedules, fees or class setup…' : 'Schedule preferences or anything we should know…'}
                  value={form.message}
                  onChange={set('message')}
                  className="field"
                />
              </div>
            </div>

            <div className="space-y-4">
              <button type="submit" disabled={state.submitting} className="btn btn-primary btn-lg w-full disabled:opacity-60">
                <Send className="h-5 w-5" aria-hidden="true" /> {state.submitting ? 'Sending...' : cfg.submit}
              </button>
            </div>
          </form>

          <div className="space-y-6 lg:col-span-5">
            <div className="card space-y-6 p-7 sm:p-9">
              <h2 className="text-2xl font-medium">Prefer to reach us directly?</h2>
              <ul className="space-y-5">
                <li className="flex items-start gap-4">
                  <IconTile icon={Phone} />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-fg-muted">WhatsApp &amp; phone</p>
                    <a href={`https://wa.me/${SITE.phoneDigits}`} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center text-[17px] font-semibold text-ink-900 hover:text-ink-600">
                      {SITE.phoneDisplay}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <IconTile icon={Mail} />
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-fg-muted">Official email</p>
                    <a href={`mailto:${SITE.email}`} className="inline-flex min-h-[44px] items-center break-all text-[17px] font-semibold text-ink-900 hover:text-ink-600">
                      {SITE.email}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <IconTile icon={WhatsAppIcon} />
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-fg-muted">Registration link</p>
                    <a href={SITE.registrationUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center break-all text-[17px] font-semibold text-ink-900 hover:text-ink-600">
                      {SITE.registrationUrl.replace('https://', '')}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <IconTile icon={ShieldCheck} />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-fg-muted">RC registration number</p>
                    <p className="text-[17px] font-semibold text-ink-900">{SITE.rc}</p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="mt-8">
              <ul className="flex flex-wrap gap-3 justify-center">
                {SOCIALS.map(({ name, url, icon: Icon }) => (
                  <li key={name}>
                    <a
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={name}
                      title={name}
                      className="flex h-12 w-12 items-center justify-center rounded-full bg-gold-400 text-ink-950 shadow-soft ring-1 ring-gold-500/50 transition hover:bg-gold-300 hover:scale-110"
                    >
                      <Icon className="h-6 w-6" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
};
