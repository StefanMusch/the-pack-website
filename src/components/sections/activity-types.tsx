import { Map, Wine, UtensilsCrossed, Car, Users } from 'lucide-react';
import { ScrollReveal } from '@/components/ui/scroll-reveal';
import { Section, SectionHeader } from '@/components/layout/section';
import { Card } from '@/components/ui/card';

const activityTypes = [
  {
    icon: Map,
    name: 'Tours',
    description: 'Guided adventures, city walks, day trips, and multi-day explorations led by locals or fellow travelers.',
    example: 'Sunrise hike to Angkor Wat with 6 backpackers',
    color: 'text-primary bg-primary/10',
  },
  {
    icon: Wine,
    name: 'Drinks',
    description: 'Pub crawls, rooftop sundowners, hostel pregames, and chill bar sessions to meet your crew.',
    example: 'Craft beer tour in Chiang Mai Old City',
    color: 'text-secondary bg-secondary/10',
  },
  {
    icon: UtensilsCrossed,
    name: 'Bites',
    description: 'Street food hunts, cooking classes, market tours, and dinner meetups for hungry travelers.',
    example: 'Night market food crawl in Bangkok',
    color: 'text-accent bg-accent/10',
  },
  {
    icon: Car,
    name: 'Rides',
    description: 'Split costs on road trips, airport transfers, and scenic drives. Travel further for less.',
    example: 'Road trip from Lisbon to Lagos, 3 seats available',
    color: 'text-accent-secondary bg-accent-secondary/10',
  },
  {
    icon: Users,
    name: 'Meetups',
    description: 'Casual hangouts, skill shares, travel planning sessions, and spontaneous adventures.',
    example: 'Chill afternoon at the hostel pool — all welcome',
    color: 'text-primary bg-primary/10',
  },
];

export function ActivityTypes() {
  return (
    <Section bg="surface">
      <SectionHeader
        title="Five ways to connect"
        subtitle="Whether you're up for adventure or just want someone to grab a drink with, there's always something happening."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {activityTypes.map((type, i) => (
          <ScrollReveal key={type.name} delay={i * 0.06}>
            <Card className="h-full" padding="lg">
              <div className={`inline-flex items-center justify-center w-11 h-11 rounded-lg mb-4 ${type.color}`}>
                <type.icon className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold font-heading mb-2">{type.name}</h3>
              <p className="text-sm text-text-secondary leading-relaxed mb-4">
                {type.description}
              </p>
              <p className="text-xs text-muted italic font-label">
                &ldquo;{type.example}&rdquo;
              </p>
            </Card>
          </ScrollReveal>
        ))}
      </div>
    </Section>
  );
}
