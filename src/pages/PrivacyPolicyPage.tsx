import React from 'react';

export const PrivacyPolicyPage: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-8 text-brand-brown-900">
      
      <div className="border-b border-brand-cream-300 pb-6 space-y-2">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-brand-brown-900">
          Privacy Policy
        </h1>
        <p className="text-xs text-brand-brown-600">
          Last updated: August 2026 • AL QURAN HUB ACADEMY (RC Number: 8936505)
        </p>
      </div>

      <div className="space-y-6 text-sm text-brand-brown-700 leading-relaxed">
        <section className="space-y-2">
          <h2 className="text-lg font-bold text-brand-brown-900">1. Information Collection</h2>
          <p>
            At AL QURAN HUB ACADEMY, we collect personal information solely for student enrollment, class scheduling, and administrative communication. Information collected includes your name, email address, phone number, WhatsApp contact details, and student learning preferences.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-brand-brown-900">2. Use of Information</h2>
          <p>
            We use your contact details exclusively to coordinate class times, share virtual learning links (Google Meet, Zoom, Telegram), process registration inquiries, send attendance updates, and deliver academy announcements.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-brand-brown-900">3. Data Security & Third Parties</h2>
          <p>
            We do not sell, rent, or trade student personal data to any third-party advertisers. All virtual classroom interactions and messaging take place through secure communication channels.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-brand-brown-900">4. Contact Us Regarding Your Data</h2>
          <p>
            If you have any questions regarding your personal information, please contact us at:
            <br />
            <strong>Email:</strong> alquranhubacademy@gmail.com
            <br />
            <strong>WhatsApp:</strong> 07068222628
          </p>
        </section>
      </div>

    </div>
  );
};
