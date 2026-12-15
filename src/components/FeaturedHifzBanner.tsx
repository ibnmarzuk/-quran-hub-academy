import React from 'react';
import { CalendarDays, Users, Wallet } from 'lucide-react';
import { FEATURED_HIFZ_PROGRAM } from '../data/courses';
import { Badge, WhatsAppButton } from './ui';

const P = FEATURED_HIFZ_PROGRAM;

export const FeaturedHifzBanner: React.FC = () => (
  <div className="on-dark relative overflow-hidden rounded-3xl bg-ink-900 bg-geometric p-8 shadow-lift sm:p-12">
    <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-gold-400/10 blur-3xl" />
    <div className="relative grid gap-10 lg:grid-cols-12 lg:items-center">
      <div className="space-y-6 lg:col-span-7">
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone="onDark">
            <span className="h-1.5 w-1.5 rounded-full bg-gold-400" aria-hidden="true" /> {P.status}
          </Badge>
          <Badge tone="onDark">{P.batchName}</Badge>
        </div>

        <div className="space-y-3">
          <h3 className="text-display-md font-medium text-white text-balance">{P.title}</h3>
          <p className="font-display text-xl italic text-gold-300 sm:text-2xl">“{P.headline}”</p>
        </div>

        <p className="max-w-xl text-lg leading-relaxed text-ink-100/85">
          A structured group Hifz programme designed for consistency, correct Tajweed and steady progress under qualified guidance.
        </p>

        <dl className="grid gap-3 sm:grid-cols-3">
          {[
            { icon: Wallet, label: 'Tuition', value: P.pricing },
            { icon: CalendarDays, label: 'Schedule', value: P.schedule },
            { icon: Users, label: 'Group size', value: P.slots },
          ].map(({ icon: Icon, label, value }) => (
            <div key={label} className="rounded-2xl bg-white/[0.06] p-4 ring-1 ring-inset ring-white/10">
              <Icon className="h-5 w-5 text-gold-300" aria-hidden="true" />
              <dt className="mt-3 text-xs font-semibold uppercase tracking-[0.12em] text-ink-200">{label}</dt>
              <dd className="mt-1 text-[17px] font-semibold text-white">{value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="space-y-5 rounded-2xl bg-white p-7 text-fg shadow-lift lg:col-span-5">
        <div>
          <p className="eyebrow !text-gold-600">How to register</p>
          <p className="mt-3 text-[17px] leading-relaxed text-fg-muted">
            Send a WhatsApp message saying <strong className="text-ink-900">“I WANT TO JOIN”</strong> and our team will guide you through onboarding.
          </p>
        </div>
        <WhatsAppButton message={P.whatsappText} size="lg" className="w-full">
          Join the {P.batchName}
        </WhatsAppButton>
        <p className="text-center text-sm text-fg-muted">Replies within the academy’s working hours.</p>
      </div>
    </div>
  </div>
);
