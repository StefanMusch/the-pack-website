import type { Metadata } from 'next';
import { Map, Wine, UtensilsCrossed, Car, Users, Plus, MessageCircle, CalendarCheck } from 'lucide-react';
import { createPageMetadata } from '@/lib/metadata';
import { Section, SectionHeader } from '@/components/layout/section';
import { ScrollReveal } from '@/components/ui/scroll-reveal';
import { Badge } from '@/components/ui/badge';
import { CtaBanner } from '@/components/sections/cta-banner';

export const metadata: Metadata = createPageMetadata(
  'Activities',
  'Five ways to connect with fellow backpackers — tours, drinks, bites, rides, and meetups.',
  '/features/activities',
);

const types = [
  {
    icon: Map,
    name: 'Tours',
    tagline: 'Explore together',
    description: 'Guided city walks, day trips to hidden gems, multi-day treks, and spontaneous explorations. Led by locals or fellow travelers who know the best spots.',
    examples: ['Sunrise hike to Angkor Wat', 'Street art tour in Buenos Aires', '3-day Sahara desert camp'],
    color: 'bg-primary/10 text-primary',
  },
  {
    icon: Wine,
    name: 'Drinks',
    tagline: 'Break the ice',
    description: 'Pub crawls, rooftop sundowners, hostel pregames, craft beer tastings, and chill bar sessions. The easiest way to meet your next travel buddy.',
    examples: ['Craft beer tour in Chiang Mai', 'Rooftop sunset drinks in Lisbon', 'Hostel pub crawl in Budapest'],
    color: 'bg-secondary/10 text-secondary',
  },
  {
    icon: UtensilsCrossed,
    name: 'Bites',
    tagline: 'Taste the world',
    description: 'Street food hunts, cooking classes, food market explorations, and dinner meetups. Because the best travel stories start over a meal.',
    examples: ['Night market crawl in Bangkok', 'Taco tour in Mexico City', 'Cooking class in Marrakech'],
    color: 'bg-accent/10 text-accent',
  },
  {
    icon: Car,
    name: 'Rides',
    tagline: 'Split the journey',
    description: 'Share road trips, airport transfers, and scenic drives. Travel further for less money and make friends along the way.',
    examples: ['Lisbon to Lagos road trip', 'Airport shuttle from Bali', 'Road trip through the Scottish Highlands'],
    color: 'bg-accent-secondary/10 text-accent-secondary',
  },
  {
    icon: Users,
    name: 'Meetups',
    tagline: 'Just hang out',
    description: 'Casual hangouts, skill shares, beach days, travel planning sessions, and spontaneous adventures. No agenda needed — just good vibes.',
    examples: ['Chill at the hostel pool', 'Beach volleyball anyone?', 'Travel planning meetup for Laos'],
    color: 'bg-primary/10 text-primary',
  },
];

const steps = [
  { icon: Plus, title: 'Create or browse', description: 'Post an activity or discover what others have planned near you.' },
  { icon: CalendarCheck, title: 'Join up', description: 'Tap to join. You\'ll be added to the activity and its group chat automatically.' },
  { icon: MessageCircle, title: 'Chat & coordinate', description: 'Plan the details with your crew in the activity\'s group chat.' },
  { icon: Users, title: 'Meet up', description: 'Show up, have an adventure, and make memories with your pack.' },
];

export default function ActivitiesPage() {
  return (
    <>
      {/* Hero */}
      <Section className="pt-32">
        <div className="text-center max-w-3xl mx-auto">
          <Badge variant="primary" className="mb-4">5 Activity Types</Badge>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-heading mb-6">
            Five ways to <span className="gradient-text">connect</span>
          </h1>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Whether you want to explore ancient temples, grab street food, or just find someone to split a ride with — there&apos;s always something happening on The Pack.
          </p>
        </div>
      </Section>

      {/* Activity types */}
      <Section>
        <div className="space-y-12">
          {types.map((type, i) => (
            <ScrollReveal key={type.name} delay={i * 0.05}>
              <div className="grid md:grid-cols-3 gap-6 items-start bg-card border border-border rounded-lg p-6 md:p-8">
                <div className="md:col-span-2">
                  <div className="flex items-center gap-3 mb-3">
                    <div className={`inline-flex items-center justify-center w-10 h-10 rounded-lg ${type.color}`}>
                      <type.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold font-heading">{type.name}</h3>
                      <p className="text-sm text-muted font-label">{type.tagline}</p>
                    </div>
                  </div>
                  <p className="text-sm text-text-secondary leading-relaxed">
                    {type.description}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-muted uppercase tracking-wider mb-3 font-label">
                    Example activities
                  </p>
                  <ul className="space-y-2">
                    {type.examples.map((ex) => (
                      <li key={ex} className="text-sm text-text-secondary flex items-start gap-2">
                        <span className="text-primary mt-1">&#8226;</span>
                        {ex}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </Section>

      {/* How it works */}
      <Section bg="surface">
        <SectionHeader title="How it works" subtitle="From idea to adventure in four simple steps." />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, i) => (
            <ScrollReveal key={step.title} delay={i * 0.1}>
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary/10 mb-4">
                  <step.icon className="w-6 h-6 text-primary" />
                </div>
                <div className="text-xs font-bold text-muted mb-2 font-label">Step {i + 1}</div>
                <h3 className="text-base font-bold font-heading mb-2">{step.title}</h3>
                <p className="text-sm text-text-secondary">{step.description}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </Section>

      <CtaBanner title="Start exploring activities" subtitle="Download The Pack and see what's happening near you right now." />
    </>
  );
}
