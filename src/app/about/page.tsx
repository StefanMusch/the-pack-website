import type { Metadata } from 'next';
import { Heart, Shield, Compass, Users, Globe, Tent } from 'lucide-react';
import { createPageMetadata } from '@/lib/metadata';
import { Section, SectionHeader } from '@/components/layout/section';
import { ScrollReveal } from '@/components/ui/scroll-reveal';
import { Card } from '@/components/ui/card';
import { CtaBanner } from '@/components/sections/cta-banner';

export const metadata: Metadata = createPageMetadata(
  'About',
  'Built by backpackers, for backpackers. Learn about The Pack\'s mission to connect travelers worldwide.',
  '/about',
);

const values = [
  { icon: Users, title: 'Community First', description: 'Every feature we build serves the community. We\'re here to connect travelers, not monetize loneliness.' },
  { icon: Compass, title: 'Adventure Always', description: 'We believe the best stories start with "so I met these people at a hostel..." and we make those moments happen.' },
  { icon: Shield, title: 'Safety Matters', description: 'Verified profiles, moderation, and reporting tools. We take our community\'s safety as seriously as you do.' },
  { icon: Heart, title: 'Genuine Connections', description: 'Real friendships formed over shared adventures and travel stories. The kind of bonds that last beyond the trip.' },
];

const team = [
  { name: 'Stefan', role: 'Founder & CEO', fact: 'Has visited 40+ countries and once got lost in the Sahara for 6 hours', initial: 'S' },
  { name: 'Ana', role: 'Head of Product', fact: 'Quit her tech job to backpack South America — then built an app about it', initial: 'A' },
  { name: 'James', role: 'Lead Engineer', fact: 'Writes code from hostels. Current office: a hammock in Koh Phangan', initial: 'J' },
  { name: 'Priya', role: 'Community Lead', fact: 'Organized the largest backpacker meetup in Bali — 200 people showed up', initial: 'P' },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <Section className="pt-32">
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-heading mb-6">
            Built by <span className="gradient-text">backpackers</span>,<br />for backpackers
          </h1>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            We started The Pack because we were tired of traveling alone in a crowd. The hostel common room is great — but it closes at midnight. We wanted that energy, all day, everywhere.
          </p>
        </div>
      </Section>

      {/* Origin story */}
      <Section>
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <ScrollReveal>
            <div>
              <h2 className="text-3xl font-bold font-heading mb-4">The story</h2>
              <div className="space-y-4 text-text-secondary leading-relaxed">
                <p>
                  It started in a hostel common room in Bangkok. Four solo travelers, all heading to the same temple the next day, but none of them knew each other existed until they overheard each other&apos;s plans at 11 PM.
                </p>
                <p>
                  They had the best day of their trip together. And then they thought: why was this so hard to arrange? Why isn&apos;t there an app that connects backpackers who are literally in the same building?
                </p>
                <p>
                  So we built one. A travel community where you can find your crew, join activities, and never eat alone unless you want to.
                </p>
              </div>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-surface rounded-lg p-6 text-center">
                <Globe className="w-8 h-8 text-primary mx-auto mb-2" />
                <p className="text-2xl font-bold gradient-text font-heading">50+</p>
                <p className="text-xs text-muted font-label">Countries</p>
              </div>
              <div className="bg-surface rounded-lg p-6 text-center">
                <Users className="w-8 h-8 text-accent mx-auto mb-2" />
                <p className="text-2xl font-bold gradient-text font-heading">10K+</p>
                <p className="text-xs text-muted font-label">Backpackers</p>
              </div>
              <div className="bg-surface rounded-lg p-6 text-center">
                <Tent className="w-8 h-8 text-secondary mx-auto mb-2" />
                <p className="text-2xl font-bold gradient-text font-heading">25K+</p>
                <p className="text-xs text-muted font-label">Activities</p>
              </div>
              <div className="bg-surface rounded-lg p-6 text-center">
                <Heart className="w-8 h-8 text-primary mx-auto mb-2" />
                <p className="text-2xl font-bold gradient-text font-heading">5</p>
                <p className="text-xs text-muted font-label">Activity types</p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </Section>

      {/* Values */}
      <Section bg="surface">
        <SectionHeader title="What we believe" subtitle="These aren't corporate values on a wall. They're how we build every feature." />
        <div className="grid sm:grid-cols-2 gap-6">
          {values.map((v, i) => (
            <ScrollReveal key={v.title} delay={i * 0.1}>
              <Card className="h-full" padding="lg">
                <v.icon className="w-8 h-8 text-primary mb-3" />
                <h3 className="text-lg font-bold font-heading mb-2">{v.title}</h3>
                <p className="text-sm text-text-secondary leading-relaxed">{v.description}</p>
              </Card>
            </ScrollReveal>
          ))}
        </div>
      </Section>

      {/* Team */}
      <Section>
        <SectionHeader title="The team" subtitle="We work from wherever the Wi-Fi is decent." />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((member, i) => (
            <ScrollReveal key={member.name} delay={i * 0.1}>
              <div className="text-center">
                <div className="w-20 h-20 rounded-full gradient-bg flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-white font-heading">{member.initial}</span>
                </div>
                <h3 className="text-base font-bold font-heading">{member.name}</h3>
                <p className="text-sm text-primary font-label">{member.role}</p>
                <p className="text-xs text-muted mt-2 leading-relaxed">{member.fact}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </Section>

      <CtaBanner title="Join the pack" subtitle="Download the app and become part of the world's most adventurous community." />
    </>
  );
}
