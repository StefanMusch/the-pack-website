import type { Metadata } from 'next';
import { Shield, UserCheck, Flag, Eye, Lock, Phone } from 'lucide-react';
import { createPageMetadata } from '@/lib/metadata';
import { Section, SectionHeader } from '@/components/layout/section';
import { ScrollReveal } from '@/components/ui/scroll-reveal';
import { Card } from '@/components/ui/card';
import { CtaBanner } from '@/components/sections/cta-banner';

export const metadata: Metadata = createPageMetadata(
  'Safety & Trust',
  'How The Pack keeps travelers safe — verification, moderation, and community guidelines.',
  '/safety',
);

const safetyFeatures = [
  { icon: UserCheck, title: 'Profile Verification', description: 'Email and phone verification for all accounts. Verified badges build trust in the community.' },
  { icon: Flag, title: 'Report & Block', description: 'One-tap reporting on profiles and messages. Block users instantly to remove them from your experience.' },
  { icon: Eye, title: 'Content Moderation', description: 'Automated and manual review of reported content. We act on violations within 24 hours.' },
  { icon: Lock, title: 'Data Protection', description: 'Your data is encrypted in transit and at rest. We follow GDPR best practices and never sell your information.' },
  { icon: Phone, title: 'Emergency Contacts', description: 'Set emergency contacts in the app. Quick access to local emergency numbers wherever you travel.' },
  { icon: Shield, title: 'Community Guidelines', description: 'Clear rules of behavior that all members agree to. Respect, safety, and inclusivity are non-negotiable.' },
];

const guidelines = [
  'Be respectful and kind to all community members',
  'No harassment, discrimination, or hate speech',
  'No solicitation, scams, or misleading activity listings',
  'Respect other travelers\' boundaries and comfort levels',
  'Report suspicious behavior — help us keep the community safe',
  'Keep conversations travel-focused and respectful',
];

export default function SafetyPage() {
  return (
    <>
      <Section className="pt-32">
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-heading mb-6">
            Your safety is our <span className="gradient-text">priority</span>
          </h1>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            We built The Pack to help backpackers connect safely. Here&apos;s how we protect our community.
          </p>
        </div>
      </Section>

      {/* Safety features */}
      <Section>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {safetyFeatures.map((f, i) => (
            <ScrollReveal key={f.title} delay={i * 0.08}>
              <Card className="h-full" padding="lg">
                <f.icon className="w-8 h-8 text-accent mb-3" />
                <h3 className="text-base font-bold font-heading mb-2">{f.title}</h3>
                <p className="text-sm text-text-secondary leading-relaxed">{f.description}</p>
              </Card>
            </ScrollReveal>
          ))}
        </div>
      </Section>

      {/* Community guidelines */}
      <Section bg="surface">
        <SectionHeader title="Community guidelines" subtitle="Simple rules that keep everyone safe and having a good time." />
        <div className="max-w-2xl mx-auto">
          <ul className="space-y-4">
            {guidelines.map((g, i) => (
              <ScrollReveal key={i} delay={i * 0.05}>
                <li className="flex items-start gap-3 bg-card border border-border rounded-lg p-4">
                  <Shield className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                  <span className="text-sm text-text-secondary">{g}</span>
                </li>
              </ScrollReveal>
            ))}
          </ul>
        </div>
      </Section>

      <CtaBanner title="Travel safe with your pack" subtitle="Download The Pack and join a community that has your back." />
    </>
  );
}
