import React from 'react';
import { SITE } from '../data/site';
import { Container, PageHero, Section } from '../components/ui';

export const PrivacyPolicyPage: React.FC = () => (
  <>
    <PageHero eyebrow="Legal" title="Privacy Policy" description={`Last updated: August 2026 · ${SITE.name} · ${SITE.officialName} (RC ${SITE.rc})`} />
    <Section>
      <Container className="prose-legal mx-auto max-w-3xl">
        <h2 className="!mt-0">1. Information collection</h2>
        <p>
          At AL QURAN HUB ACADEMY, we collect personal information solely for student enrollment, class scheduling, and administrative
          communication. Information collected includes your name, email address, phone number, WhatsApp contact details, and student learning
          preferences.
        </p>

        <h2>2. Use of information</h2>
        <p>
          We use your contact details exclusively to coordinate class times, share virtual learning links (Google Meet, Zoom, Telegram),
          process registration inquiries, send attendance updates, and deliver academy announcements.
        </p>

        <h2>3. Data security &amp; third parties</h2>
        <p>
          We do not sell, rent, or trade student personal data to any third-party advertisers. All virtual classroom interactions and
          messaging take place through secure communication channels.
        </p>

        <h2>4. Contact us regarding your data</h2>
        <p>
          If you have any questions regarding your personal information, please contact us at:
          <br />
          <strong className="text-ink-900">Email:</strong> {SITE.email}
          <br />
          <strong className="text-ink-900">WhatsApp:</strong> {SITE.phoneDisplay}
        </p>
      </Container>
    </Section>
  </>
);
