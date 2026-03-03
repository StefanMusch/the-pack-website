import type { Metadata } from 'next';
import { Globe, Clock, CreditCard, Tent, Laptop, Heart } from 'lucide-react';
import { createPageMetadata } from '@/lib/metadata';
import { Section, SectionHeader } from '@/components/layout/section';
import { ScrollReveal } from '@/components/ui/scroll-reveal';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import type { JobPosting } from '@/types';

export const metadata: Metadata = createPageMetadata(
  'Careers',
  'Join The Pack team — remote-first, travel-friendly, and building the future of backpacker travel.',
  '/careers',
);

const perks = [
  { icon: Globe, title: 'Work from anywhere', description: 'Fully remote. Work from a café in Lisbon or a co-working space in Bali.' },
  { icon: CreditCard, title: 'Travel stipend', description: '$2,000/year to explore the world and test the app in real backpacker destinations.' },
  { icon: Clock, title: 'Flexible hours', description: 'We care about output, not online hours. Surf in the morning, code in the afternoon.' },
  { icon: Tent, title: 'Team retreats', description: 'Annual team trip to a backpacker hotspot. Last year: Medellín. Next: TBD.' },
  { icon: Laptop, title: 'Gear budget', description: '$1,500 for your setup. Laptop, monitor, ergonomic gear — whatever you need.' },
  { icon: Heart, title: 'Health & wellness', description: 'International health insurance and a monthly wellness allowance.' },
];

const jobs: JobPosting[] = [
  { title: 'Senior React Native Developer', department: 'Engineering', location: 'Remote', type: 'Full-time', description: 'Build and ship features for our React Native + Expo app. TypeScript, Supabase, real-time messaging.' },
  { title: 'Backend Engineer', department: 'Engineering', location: 'Remote', type: 'Full-time', description: 'Scale our Supabase infrastructure, build Edge Functions, optimize real-time performance.' },
  { title: 'Product Designer', department: 'Design', location: 'Remote', type: 'Full-time', description: 'Design intuitive travel experiences. Mobile-first, dual-theme system, user research with real backpackers.' },
  { title: 'Community Manager', department: 'Community', location: 'Remote', type: 'Full-time', description: 'Grow and nurture our backpacker community. Content creation, social media, event coordination.' },
  { title: 'Content Writer', department: 'Marketing', location: 'Remote', type: 'Part-time', description: 'Write travel guides, blog posts, and app copy. Must have real backpacking experience.' },
];

export default function CareersPage() {
  return (
    <>
      {/* Hero */}
      <Section className="pt-32">
        <div className="text-center max-w-3xl mx-auto">
          <Badge variant="accent" className="mb-4">We&apos;re Hiring</Badge>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-heading mb-6">
            Build the future of <span className="gradient-text">travel</span>
          </h1>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            We&apos;re a remote-first team of travelers building the app we wish existed. Join us and work from anywhere the Wi-Fi reaches.
          </p>
        </div>
      </Section>

      {/* Perks */}
      <Section bg="surface">
        <SectionHeader title="Why work at The Pack" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {perks.map((perk, i) => (
            <ScrollReveal key={perk.title} delay={i * 0.08}>
              <Card className="h-full" padding="lg">
                <perk.icon className="w-8 h-8 text-primary mb-3" />
                <h3 className="text-base font-bold font-heading mb-2">{perk.title}</h3>
                <p className="text-sm text-text-secondary leading-relaxed">{perk.description}</p>
              </Card>
            </ScrollReveal>
          ))}
        </div>
      </Section>

      {/* Open positions */}
      <Section>
        <SectionHeader title="Open positions" subtitle="Don't see your role? Email us anyway — we love hearing from passionate travelers." />
        <div className="space-y-4 max-w-3xl mx-auto">
          {jobs.map((job, i) => (
            <ScrollReveal key={job.title} delay={i * 0.05}>
              <div className="bg-card border border-border rounded-lg p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="text-base font-bold font-heading">{job.title}</h3>
                  <p className="text-sm text-text-secondary mt-1">{job.description}</p>
                  <div className="flex items-center gap-3 mt-2">
                    <Badge>{job.department}</Badge>
                    <span className="text-xs text-muted">{job.location}</span>
                    <span className="text-xs text-muted">{job.type}</span>
                  </div>
                </div>
                <Button href="/contact" variant="outline" size="sm" className="shrink-0">
                  Apply
                </Button>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </Section>
    </>
  );
}
