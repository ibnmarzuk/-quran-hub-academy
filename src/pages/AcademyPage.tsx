import React from 'react';
import { ArrowRight, BookOpen, Users, Zap, Eye, MessageSquare } from 'lucide-react';
import { SITE } from '../data/site';
import { Link } from '../components/Link';
import { Container, IconTile, PageHero, Section, SectionHeader, WhatsAppButton } from '../components/ui';

const PROGRAMS = [
  {
    id: 'group-hifz',
    icon: Users,
    title: 'Group Hifz',
    description: 'Memorize the Qur\'an in a structured group setting with experienced tutors and peer support.',
    details: ['Group classes', '3x weekly', 'Max 20 students'],
  },
  {
    id: 'individual-hifz',
    icon: Eye,
    title: 'Individual Hifz',
    description: 'One-on-one memorization sessions tailored to your pace and schedule.',
    details: ['Personal guidance', 'Flexible timing', 'Custom targets'],
  },
  {
    id: 'murajaah',
    icon: Zap,
    title: 'Muraja\'ah (Revision)',
    description: 'Strengthen your memorization and fix subtle errors through dedicated revision sessions.',
    details: ['For Huffaz', 'Flexible schedule', 'Expert feedback'],
  },
  {
    id: 'quraan-spelling',
    icon: BookOpen,
    title: 'Qur\'an Spelling & Recitation',
    description: 'Learn proper Quranic recitation using the Nuru\'l Bayan method from beginner to fluent.',
    details: ['Nuru\'l Bayan', 'All ages', 'Practical focus'],
  },
  {
    id: 'tajweed',
    icon: MessageSquare,
    title: 'Tajweed',
    description: 'Master the rules of proper Quranic recitation through interactive group learning.',
    details: ['Group classes', 'Live practice', 'Real-time feedback'],
  },
  {
    id: 'mutun',
    icon: Users,
    title: 'Mutun (Coming Soon)',
    description: 'Comprehensive Islamic texts and jurisprudence — launching soon.',
    details: ['Under development', 'Islamic sciences', 'Advanced level'],
  },
];

export const AcademyPage: React.FC = () => (
  <>
    <PageHero
      eyebrow="Our curriculum"
      title="Academy Programs"
      description="Six core programs designed to serve every level of Quranic learning — from absolute beginners to advanced Huffaz."
    >
      <img
        src="/assets/logo-academy.png"
        alt="Al Quran Hub Academy"
        width={387}
        height={312}
        className="h-24 w-auto rounded-xl shadow-sm ring-1 ring-gold-200/40 sm:h-28"
      />
    </PageHero>

    <Section>
      <Container className="space-y-16">
        {/* Programs Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PROGRAMS.map((program) => {
            const Icon = program.icon;
            const isComingSoon = program.id === 'mutun';

            return (
              <div
                key={program.id}
                className={`card flex flex-col space-y-5 p-8 transition ${
                  isComingSoon ? 'opacity-75 bg-paper-100' : 'hover:shadow-lift'
                }`}
              >
                <IconTile icon={Icon} />
                <div className="flex-1 space-y-3">
                  <h3 className="text-xl font-medium text-ink-900">{program.title}</h3>
                  <p className="text-[15px] leading-relaxed text-fg-muted">{program.description}</p>
                </div>

                <div className="space-y-3 border-t border-ink-900/10 pt-5">
                  <ul className="space-y-2">
                    {program.details.map((detail) => (
                      <li key={detail} className="flex items-center gap-2 text-sm text-fg-muted">
                        <span className="h-1 w-1 rounded-full bg-gold-500" aria-hidden="true" />
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>

                {!isComingSoon && (
                  <WhatsAppButton
                    variant="primary"
                    message={`I want to learn more about ${program.title}`}
                    className="w-full"
                  >
                    Learn More
                  </WhatsAppButton>
                )}
              </div>
            );
          })}
        </div>

        {/* Key Features */}
        <div className="border-t border-ink-900/10 pt-16">
          <SectionHeader
            align="center"
            eyebrow="Why choose Al Quran Hub"
            title="What makes our programs special"
            description="Every course is designed with care, structure, and your success in mind."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: '100% Live Instruction',
                text: 'Real-time classes on Google Meet, Zoom and Telegram with direct teacher feedback.',
              },
              {
                title: 'Registered Institution',
                text: `Official registration with RC Number ${SITE.rc} — transparent and accountable.`,
              },
              {
                title: 'Flexible Formats',
                text: 'Choose group classes for community or private sessions for personalized attention.',
              },
              {
                title: 'Beginner to Advanced',
                text: 'From your first Arabic letter to complete Quranic memorization and beyond.',
              },
              {
                title: 'All Ages Welcome',
                text: 'Children, teens and adults learn together in age-appropriate group settings.',
              },
              {
                title: 'Affordable & Accessible',
                text: 'Premium Islamic education that won\'t strain your budget.',
              },
            ].map((feature) => (
              <div key={feature.title} className="space-y-3">
                <h3 className="font-semibold text-ink-900">{feature.title}</h3>
                <p className="text-[15px] leading-relaxed text-fg-muted">{feature.text}</p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </Section>

    {/* CTA Section */}
    <Section tone="dark">
      <Container className="relative mx-auto max-w-3xl space-y-7 text-center">
        <span className="eyebrow">Ready to begin?</span>
        <h2 className="text-display-md font-medium text-white text-balance">
          Find your perfect program
        </h2>
        <p className="lede">
          Not sure which program is right for you? Send us a message and our team will help you choose.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <WhatsAppButton variant="gold" size="lg" message="WHICH PROGRAM IS RIGHT FOR ME?">
            Ask on WhatsApp
          </WhatsAppButton>
          <Link to="courses" className="btn btn-outline-light btn-lg">
            See all programs <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </Link>
        </div>
      </Container>
    </Section>
  </>
);
