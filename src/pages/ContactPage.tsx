import React, { useState } from 'react';
import { Check, Copy, Mail, Phone, Send, ShieldCheck } from 'lucide-react';
import { useForm, ValidationError } from '@formspree/react';
import { COURSES } from '../data/courses';
import { SITE, SOCIALS } from '../data/site';
import { openWhatsApp } from '../lib/whatsapp';
import { WhatsAppIcon } from '../components/SocialIcons';
import { Container, IconTile, PageHero, Section } from '../components/ui';

type Intent = 'enrol' | 'child' | 'hifz' | 'masterclass' | 'private' | 'question';

interface IntentConfig {
  label: string;
  hint: string;
  /** First line of the WhatsApp message — keeps the keywords the academy team already relies on. */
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
    submit: 'Continue on WhatsApp',
  },
  child: {
    label: 'Register my child (Madrasah)',
    hint: 'The Full Madrasah Package for children aged 4–15: Qur’an, Adhkār, Tarbiyyah, Arabbiyyah and Nuru’l Bayan.',
    opening: 'I WANT TO REGISTER MY CHILD FOR THE FULL MADRASAH PACKAGE.',
    childAge: true,
    submit: 'Register my child on WhatsApp',
  },
  hifz: {
    label: 'Join the 3rd Batch Group Hifz class',
    hint: '₦5,000 per month · 3 times weekly · 20 students per group · registration ongoing.',
    opening: 'I WANT TO JOIN - 3rd Batch Online Group Qur’an Memorization Class',
    submit: 'Join the 3rd Batch on WhatsApp',
  },
  masterclass: {
    label: 'Join the 2-Month Tajweed Masterclass',
    hint: 'Early bird ₦10,000 (first 20 students) · late registration ₦15,000 (last 10) · 30 slots in total.',
    opening: 'I WANT TO REGISTER FOR THE 2-MONTH TAJWEED MASTERCLASS',
    submit: 'Register on WhatsApp',
  },
  private: {
    label: 'Request a private 1-on-1 class',
    hint: 'Personalised pacing on a schedule that fits your availability.',
    opening: 'I WANT A PRIVATE 1-ON-1 CLASS.',
    program: true,
    studentType: true,
    submit: 'Request a private class',
  },
  question: {
    label: 'Ask a question',
    hint: 'Schedules, fees, class setup or course selection — ask us anything.',
    opening: 'Assalamu Alaikum, I have a question about Al Quran Hub Academy.',
    messageRequired: true,
    submit: 'Send via WhatsApp',
  },
};

const INTENT_ORDER: Intent[] = ['enrol', 'child', 'hifz', 'masterclass', 'private', 'question'];

export const ContactPage: React.FC<{ initialIntent?: Intent }> = ({ initialIntent = ‘question’ }) => {
  const [state, handleSubmit] = useForm(‘xpprrgbb’);
  const [intent, setIntent] = useState<Intent>(initialIntent);
  const [form, setForm] = useState({
    name: ‘’,
    email: ‘’,
    phone: ‘’,
    program: COURSES[0].title,
    format: ‘Group Class’,
    studentType: ‘Adult’,
    childAge: ‘’,
    message: ‘’,
  });
  const [copied, setCopied] = useState(false);

  const cfg = INTENTS[intent];
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm({ ...form, [k]: e.target.value });

  const buildMessage = () =>
    [
      cfg.opening,
      `Name: ${form.name || ‘—‘}`,
      `Email: ${form.email || ‘—‘}`,
      `Phone: ${form.phone || ‘—‘}`,
      cfg.program && `Program: ${form.program}`,
      cfg.format && `Format: ${form.format}`,
      cfg.studentType && `Student type: ${form.studentType}`,
      cfg.childAge && form.childAge && `Child’s age: ${form.childAge}`,
      form.message && `Message: ${form.message}`,
    ]
      .filter(Boolean)
      .join(‘\n’);

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    await handleSubmit(e);
    if (!state.submitting) {
      openWhatsApp(buildMessage());
    }
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(buildMessage());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable — ignore */
    }
  };

  const programOptions = COURSES.map((c) => (
    <option key={c.id} value={c.title}>
      {c.title}
    </option>
  ));

  return (
    <>
      <PageHero
        eyebrow="Enrol & contact"
        title="How can we help you today?"
        description="Tell us what you’d like to do and we’ll prepare your message. It opens straight into WhatsApp with our team."
      />

      <Section>
        <Container className="grid items-start gap-8 lg:grid-cols-12">
          {state.succeeded && (
            <div className="lg:col-span-7 rounded-xl bg-green-50 p-7 sm:p-10 border border-green-200">
              <p className="text-lg font-semibold text-green-900">✓ Message received! We'll contact you shortly.</p>
              <p className="mt-2 text-green-800">We also opened WhatsApp with your message so you can reach us immediately if needed.</p>
            </div>
          )}
          <form onSubmit={submit} className="card space-y-7 p-7 sm:p-10 lg:col-span-7">
            <input type="hidden" name="intent" value={intent} />
            <input type="hidden" name="program" value={form.program} />
            <input type="hidden" name="format" value={form.format} />
            <input type="hidden" name="studentType" value={form.studentType} />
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
                      <input id="c-age" type="number" min={4} max={15} inputMode="numeric" placeholder="4 – 15" value={form.childAge} onChange={set('childAge')} className="field" />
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

              <details className="group rounded-xl bg-paper-100 text-sm">
                <summary className="cursor-pointer list-none px-4 py-3 font-medium text-ink-800">
                  <span className="underline decoration-gold-500/60 underline-offset-4">Preview the message</span>
                </summary>
                <div className="space-y-3 px-4 pb-4">
                  <pre className="whitespace-pre-wrap font-sans text-[15px] leading-7 text-fg">{buildMessage()}</pre>
                  <button type="button" onClick={copy} className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink-800 hover:text-ink-600">
                    {copied ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
                    <span aria-live="polite">{copied ? 'Copied' : 'Copy message'}</span>
                  </button>
                </div>
              </details>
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
                    <a href={`https://wa.me/${SITE.phoneDigits}`} target="_blank" rel="noopener noreferrer" className="text-[17px] font-semibold text-ink-900 hover:text-ink-600">
                      {SITE.phoneDisplay}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <IconTile icon={Mail} />
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-fg-muted">Official email</p>
                    <a href={`mailto:${SITE.email}`} className="break-all text-[17px] font-semibold text-ink-900 hover:text-ink-600">
                      {SITE.email}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <IconTile icon={WhatsAppIcon} />
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-[0.12em] text-fg-muted">Registration link</p>
                    <a href={SITE.registrationUrl} target="_blank" rel="noopener noreferrer" className="break-all text-[17px] font-semibold text-ink-900 hover:text-ink-600">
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
        </Container>
      </Section>
    </>
  );
};
