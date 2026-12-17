import React from 'react';
import { ArrowRight, Heart, Users, Zap, Globe, Award, Mail, Phone } from 'lucide-react';
import { SITE } from '../data/site';
import { Link } from '../components/Link';
import { Container, IconTile, PageHero, Section, SectionHeader, WhatsAppButton } from '../components/ui';

const DONATION_TIERS = [
  {
    name: 'Monthly Supporter',
    icon: Heart,
    amount: 'From ₦1,000',
    description: 'Make a consistent monthly contribution to sustain our programs.',
    benefits: [
      'Direct impact on student scholarships',
      'Monthly impact report',
      'Community recognition',
    ],
  },
  {
    name: 'Program Sponsor',
    icon: Users,
    amount: 'From ₦5,000',
    description: 'Help sponsor an entire course for a student or small group.',
    benefits: [
      'Sponsor\'s name in program materials',
      'Direct contact with beneficiary',
      'Detailed impact tracking',
    ],
  },
  {
    name: 'Major Donor',
    icon: Award,
    amount: 'From ₦25,000',
    description: 'Make a significant one-time contribution toward our mission.',
    benefits: [
      'Named acknowledgment on website',
      'Annual impact summary',
      'Consultation on program development',
    ],
  },
];

const USES = [
  {
    icon: Globe,
    title: 'Instructor Compensation',
    text: 'Supporting our qualified tutors ensures quality education and sustainable operations.',
  },
  {
    icon: Zap,
    title: 'Platform & Technology',
    text: 'Maintaining secure, reliable video conferencing and learning tools for all classes.',
  },
  {
    icon: Users,
    title: 'Student Scholarships',
    text: 'Helping sincere students who cannot afford full tuition access Quranic education.',
  },
  {
    icon: Award,
    title: 'Curriculum Development',
    text: 'Creating new programs and improving existing materials for better learning outcomes.',
  },
];

export const DonationsPage: React.FC = () => (
  <>
    <PageHero
      eyebrow="Support our mission"
      title="Donations & Sponsorships"
      description="Help us raise a generation guided by the Qur\'an. Every contribution directly supports quality Islamic education."
    />

    {/* Why Support Us */}
    <Section>
      <Container className="max-w-3xl space-y-10 text-center">
        <div className="space-y-6">
          <span className="eyebrow">Your impact matters</span>
          <h2 className="text-display-md font-medium text-balance">
            Support authentic Qur\'anic education
          </h2>
          <p className="lede">
            Al Quran Hub operates on a mission to make Quranic literacy accessible to all. Your donation helps us expand reach, support teachers, and provide scholarships to deserving students.
          </p>
        </div>

        <ul className="grid gap-4 sm:grid-cols-2">
          {[
            'Registered institution (RC 8936505)',
            '100% of donations go to our mission',
            'Complete transparency in fund usage',
            'Detailed impact reports for donors',
          ].map((point) => (
            <li key={point} className="flex items-center gap-3 rounded-xl border border-ink-900/10 bg-paper-100 px-4 py-3 text-sm font-medium text-ink-900">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gold-300/40">
                <span className="h-2 w-2 rounded-full bg-gold-600" />
              </span>
              {point}
            </li>
          ))}
        </ul>
      </Container>
    </Section>

    {/* Donation Tiers */}
    <Section tone="tinted">
      <Container className="space-y-14">
        <SectionHeader
          align="center"
          eyebrow="Ways to give"
          title="Choose your level of support"
          description="Whether monthly or one-time, every amount makes a real difference."
        />
        <div className="grid gap-6 md:grid-cols-3">
          {DONATION_TIERS.map((tier) => {
            const Icon = tier.icon;
            return (
              <div key={tier.name} className="card flex flex-col space-y-6 p-8">
                <div className="space-y-3">
                  <IconTile icon={Icon} />
                  <h3 className="text-xl font-medium text-ink-900">{tier.name}</h3>
                  <p className="text-2xl font-semibold text-gold-600">{tier.amount}</p>
                </div>

                <p className="text-[15px] leading-relaxed text-fg-muted">{tier.description}</p>

                <ul className="flex-1 space-y-3 border-t border-ink-900/10 pt-6">
                  {tier.benefits.map((benefit) => (
                    <li key={benefit} className="flex items-start gap-2 text-sm text-fg-muted">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-gold-500" aria-hidden="true" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>

                <WhatsAppButton
                  variant="primary"
                  message={`I want to support as a ${tier.name}`}
                  className="w-full"
                >
                  Donate Now
                </WhatsAppButton>
              </div>
            );
          })}
        </div>
      </Container>
    </Section>

    {/* How Your Money Is Used */}
    <Section>
      <Container className="space-y-14">
        <SectionHeader
          align="center"
          eyebrow="Transparent giving"
          title="Where your donation goes"
          description="We believe in complete transparency. Here\'s how donations support our mission."
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {USES.map((use) => {
            const Icon = use.icon;
            return (
              <div key={use.title} className="space-y-4">
                <IconTile icon={Icon} />
                <h3 className="font-semibold text-ink-900">{use.title}</h3>
                <p className="text-[15px] leading-relaxed text-fg-muted">{use.text}</p>
              </div>
            );
          })}
        </div>
      </Container>
    </Section>

    {/* Other Ways to Help */}
    <Section tone="tinted">
      <Container className="max-w-3xl space-y-10">
        <div className="space-y-4 text-center">
          <span className="eyebrow">Beyond donations</span>
          <h2 className="text-display-md font-medium text-balance">Other ways to support us</h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          {[
            {
              title: 'Volunteer as a Tutor',
              text: 'Share your Quranic knowledge with students who need it.',
            },
            {
              title: 'Refer a Student',
              text: 'Know someone who wants to learn? Send them our way.',
            },
            {
              title: 'Sponsor a Scholarship',
              text: 'Pay it forward by helping a deserving student access education.',
            },
            {
              title: 'Share Our Mission',
              text: 'Spread the word on your social media and networks.',
            },
          ].map((way) => (
            <div key={way.title} className="rounded-2xl border border-ink-900/10 bg-white p-6 space-y-3">
              <h3 className="font-semibold text-ink-900">{way.title}</h3>
              <p className="text-[15px] leading-relaxed text-fg-muted">{way.text}</p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <WhatsAppButton
            variant="primary"
            size="lg"
            message="I WANT TO HELP - WHAT ARE MY OPTIONS?"
            className="inline-flex"
          >
            Reach Out to Us
          </WhatsAppButton>
        </div>
      </Container>
    </Section>

    {/* Contact Info */}
    <Section>
      <Container className="max-w-2xl space-y-10 text-center">
        <div className="space-y-4">
          <span className="eyebrow">Questions about giving?</span>
          <h2 className="text-display-md font-medium text-balance">Get in touch</h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <div className="rounded-2xl bg-paper-100 p-6 space-y-2">
            <div className="flex items-center justify-center gap-2 text-gold-600 font-semibold">
              <Mail className="h-5 w-5" />
              Email
            </div>
            <p className="text-ink-900">{SITE.email}</p>
          </div>
          <div className="rounded-2xl bg-paper-100 p-6 space-y-2">
            <div className="flex items-center justify-center gap-2 text-gold-600 font-semibold">
              <Phone className="h-5 w-5" />
              WhatsApp
            </div>
            <p className="text-ink-900">{SITE.phoneDisplay}</p>
          </div>
        </div>
      </Container>
    </Section>

    {/* Final CTA */}
    <Section tone="dark">
      <Container className="relative mx-auto max-w-3xl space-y-7 text-center">
        <h2 className="text-display-md font-medium text-white text-balance">
          Ready to make an impact?
        </h2>
        <p className="lede">
          Every donation — no matter the size — helps us continue our mission of raising a generation guided by the Qur\'an.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <WhatsAppButton variant="gold" size="lg" message="I WANT TO DONATE">
            Donate Now
          </WhatsAppButton>
          <Link to="about" className="btn btn-outline-light btn-lg">
            Learn our story <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </Link>
        </div>
      </Container>
    </Section>
  </>
);
