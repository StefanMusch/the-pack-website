import type { Metadata } from 'next';
import { Car, Shield, MessageCircle, DollarSign, Star, Route } from 'lucide-react';
import { createPageMetadata } from '@/lib/metadata';
import { Section, SectionHeader } from '@/components/layout/section';
import { ScrollReveal } from '@/components/ui/scroll-reveal';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CtaBanner } from '@/components/sections/cta-banner';

export const metadata: Metadata = createPageMetadata(
  'Ride-sharing',
  'Split road trips and transfers with verified backpackers. Travel further for less with The Pack ride-sharing.',
  '/features/ride-sharing',
);

const features = [
  { icon: DollarSign, title: 'Split Costs', description: 'Divide fuel, tolls, and rental costs fairly. Our built-in calculator makes splitting easy.' },
  { icon: Shield, title: 'Verified Profiles', description: 'Every rider and driver has a verified profile. Reviews and ratings build trust in the community.' },
  { icon: MessageCircle, title: 'In-app Coordination', description: 'Chat with your ride group to coordinate pickup times, stops, and luggage space.' },
  { icon: Star, title: 'Ratings & Reviews', description: 'Rate your ride experience. Build a reputation as a reliable travel companion.' },
  { icon: Route, title: 'Flexible Routes', description: 'Set your route and stops. Others can join for all or part of the journey.' },
  { icon: Car, title: 'Any Vehicle', description: 'Cars, vans, motorbikes — any ride works. Post what you have or search for what you need.' },
];

const steps = [
  { step: '1', title: 'Post a ride', description: 'Share your route, date, available seats, and cost split.' },
  { step: '2', title: 'Travelers request to join', description: 'Review profiles and approve riders for your journey.' },
  { step: '3', title: 'Coordinate in chat', description: 'Finalize pickup points and timing in your ride group chat.' },
  { step: '4', title: 'Hit the road', description: 'Travel together, split costs, and enjoy the journey.' },
];

export default function RideSharingPage() {
  return (
    <>
      {/* Hero */}
      <Section className="pt-32">
        <div className="text-center max-w-3xl mx-auto">
          <Badge variant="secondary" className="mb-4">Premium Feature</Badge>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-heading mb-6">
            Share the <span className="gradient-text">ride</span>
          </h1>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Split road trips, airport transfers, and scenic drives with verified backpackers. Travel further for less — and make friends along the way.
          </p>
        </div>
      </Section>

      {/* How it works */}
      <Section>
        <SectionHeader title="How ride-sharing works" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-4xl mx-auto">
          {steps.map((s, i) => (
            <ScrollReveal key={s.title} delay={i * 0.1}>
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full gradient-bg text-white font-bold text-lg mb-4">
                  {s.step}
                </div>
                <h3 className="text-base font-bold font-heading mb-2">{s.title}</h3>
                <p className="text-sm text-text-secondary">{s.description}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </Section>

      {/* Features */}
      <Section bg="surface">
        <SectionHeader title="Built for safety and convenience" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <ScrollReveal key={f.title} delay={i * 0.08}>
              <Card className="h-full" padding="lg">
                <f.icon className="w-8 h-8 text-accent-secondary mb-3" />
                <h3 className="text-base font-bold font-heading mb-2">{f.title}</h3>
                <p className="text-sm text-text-secondary leading-relaxed">{f.description}</p>
              </Card>
            </ScrollReveal>
          ))}
        </div>
      </Section>

      <CtaBanner title="Ready to share the ride?" subtitle="Upgrade to Premium and start splitting trips with your pack." />
    </>
  );
}
