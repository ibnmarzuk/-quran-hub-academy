import React from 'react';

export const TermsPage: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-8 text-brand-brown-900">
      
      <div className="border-b border-brand-cream-300 pb-6 space-y-2">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-brand-brown-900">
          Terms & Conditions
        </h1>
        <p className="text-xs text-brand-brown-600">
          Last updated: August 2026 • AL QURAN HUB ACADEMY (RC Number: 8936505)
        </p>
      </div>

      <div className="space-y-6 text-sm text-brand-brown-700 leading-relaxed">
        <section className="space-y-2">
          <h2 className="text-lg font-bold text-brand-brown-900">1. Acceptance of Terms</h2>
          <p>
            By registering for any online course offered by AL QURAN HUB ACADEMY, you agree to comply with these terms, class guidelines, and respectful online Islamic etiquette.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-brand-brown-900">2. Attendance & Class Etiquette</h2>
          <p>
            Students are expected to join live video sessions (Google Meet, Zoom, Telegram) punctually. Students and parents must maintain adab (Islamic etiquette), active listening, and a quiet learning environment during live recitation turns.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-brand-brown-900">3. Tuition Fees & Payments</h2>
          <p>
            Course tuition (such as ₦5,000/month for 3rd Batch Group Hifz or campaign pricing for the Tajweed Masterclass) must be paid prior to or upon class commencement. Tuition fees cover administrative and teaching services for the agreed period.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-brand-brown-900">4. Intellectual Property</h2>
          <p>
            Learning materials, audio practice recordings, and custom academy curriculum shared during sessions remain the intellectual property of AL QURAN HUB ACADEMY and may not be redistributed commercially.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-brand-brown-900">5. Contact Information</h2>
          <p>
            For any queries or administrative support, reach us at:
            <br />
            <strong>Email:</strong> alquranhubacademy@gmail.com
            <br />
            <strong>WhatsApp:</strong> 07068222628
            <br />
            <strong>Registration URL:</strong> https://wa.link/h4wpj7
          </p>
        </section>
      </div>

    </div>
  );
};
