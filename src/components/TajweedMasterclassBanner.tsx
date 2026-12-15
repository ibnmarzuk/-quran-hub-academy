import React from 'react';
import { BookOpen, Check } from 'lucide-react';
import { TAJWEED_MASTERCLASS as T } from '../data/courses';
import { Badge, WhatsAppButton } from './ui';

export const TajweedMasterclassBanner: React.FC = () => (
  <div className="card overflow-hidden">
    <div className="grid lg:grid-cols-12">
      <div className="space-y-6 p-8 sm:p-12 lg:col-span-7">
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone="green">{T.edition}</Badge>
          <Badge>{T.duration}</Badge>
          <Badge>{T.platform}</Badge>
          <Badge tone="gold">{T.slotsLimit}</Badge>
        </div>

        <div className="space-y-3">
          <h3 className="text-display-md font-medium text-balance">{T.title}</h3>
          <p className="text-lg text-fg-muted">{T.subtitle}</p>
        </div>

        <div className="flex items-start gap-4 rounded-2xl bg-paper-100 p-5">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-ink-800 text-gold-300">
            <BookOpen className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-fg-muted">Core text · {T.level}</p>
            <p className="mt-1 text-[17px] font-semibold text-ink-900">{T.textbook}</p>
          </div>
        </div>

        <ul className="grid gap-x-6 gap-y-3 sm:grid-cols-2">
          {T.benefits.map((b) => (
            <li key={b} className="flex items-start gap-3 text-[15px]">
              <Check className="mt-1 h-4 w-4 shrink-0 text-ink-600" aria-hidden="true" />
              <span>{b}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="on-dark flex flex-col justify-center gap-6 bg-ink-900 bg-geometric p-8 sm:p-12 lg:col-span-5">
        <div>
          <p className="eyebrow">Campaign pricing</p>
          <p className="mt-3 text-ink-100/85">Limited introductory slots available.</p>
        </div>

        <dl className="space-y-3">
          <div className="flex items-center justify-between gap-4 rounded-2xl bg-gold-400 px-5 py-4 text-ink-950">
            <div>
              <dt className="font-semibold">Early bird</dt>
              <dd className="text-sm opacity-80">First 20 students</dd>
            </div>
            <p className="font-display text-3xl font-semibold">₦10,000</p>
          </div>
          <div className="flex items-center justify-between gap-4 rounded-2xl bg-white/[0.06] px-5 py-4 ring-1 ring-inset ring-white/10">
            <div>
              <dt className="font-semibold text-white">Late registration</dt>
              <dd className="text-sm text-ink-200">Last 10 students</dd>
            </div>
            <p className="font-display text-3xl font-semibold text-white">₦15,000</p>
          </div>
        </dl>

        <WhatsAppButton message={T.whatsappText} variant="gold" size="lg" className="w-full">
          Register for the Masterclass
        </WhatsAppButton>
      </div>
    </div>
  </div>
);
