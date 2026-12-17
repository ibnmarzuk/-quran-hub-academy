import React from 'react';
import { SITE } from '../data/site';
import { Container, PageHero, Section } from '../components/ui';

export const TermsPage: React.FC = () => (
  <>
    <PageHero eyebrow="Legal" title="Terms & Conditions" description={`Last updated: August 2026 · ${SITE.name} · ${SITE.officialName} (RC ${SITE.rc})`} />
    <Section>
      <Container className="prose-legal mx-auto max-w-3xl">
        <h2 className="!mt-0">1. Acceptance of terms</h2>
        <p>
          By registering for any online course offered by AL QURAN HUB ACADEMY, you agree to comply with these terms, class guidelines, and
          respectful online Islamic etiquette.
        </p>

        <h2>2. Attendance &amp; class etiquette</h2>
        <p>
          Students are expected to join live video sessions (Google Meet, Zoom, Telegram) punctually. Students and parents must maintain adab
          (Islamic etiquette), active listening, and a quiet learning environment during live recitation turns.
        </p>

        <h2>3. Tuition fees &amp; payments</h2>
        <p>
          Course tuition (Group Qur’an Memorisation ₦5,000/month, Individual Qur’an Memorisation ₦20,000/month, Murāja’ah ₦10,000/month, Qur’an Spelling &amp; Recitation Masterclass ₦25,000/month) must be paid prior to
          or upon class commencement. Tuition fees cover administrative and teaching services for the agreed period.
        </p>

        <h2>4. Intellectual property</h2>
        <p>
          Learning materials, audio practice recordings, and custom academy curriculum shared during sessions remain the intellectual property
          of AL QURAN HUB ACADEMY and may not be redistributed commercially.
        </p>

        <h2>5. Contact information</h2>
        <p>
          For any queries or administrative support, reach us at:
          <br />
          <strong className="text-ink-900">Email:</strong> {SITE.email}
          <br />
          <strong className="text-ink-900">WhatsApp:</strong> {SITE.phoneDisplay}
          <br />
          <strong className="text-ink-900">Registration URL:</strong> {SITE.registrationUrl}
        </p>
      </Container>
    </Section>
  </>
);
