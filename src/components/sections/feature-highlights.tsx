import { Compass, MessageCircle, Bot, Users } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { ScrollReveal } from '@/components/ui/scroll-reveal';
import { Section, SectionHeader } from '@/components/layout/section';
import Link from 'next/link';

const features = [
  {
    icon: Compass,
    title: 'Activities',
    description:
      'Five ways to connect — tours, drinks, bites, rides, and meetups happening right now.',
    href: '/features/activities',
    color: 'text-primary bg-primary/10',
  },
  {
    icon: MessageCircle,
    title: 'Real-time Chat',
    description:
      'Group chats, DMs, and seamless coordination with your crew — all in-app.',
    href: '/features/chat',
    color: 'text-accent bg-accent/10',
  },
  {
    icon: Bot,
    title: 'AI Travel Buddy',
    description:
      'Itinerary ideas, local tips, budget help, and language assistance — instantly.',
    href: '/features/ai-buddy',
    color: 'text-secondary bg-secondary/10',
  },
  {
    icon: Users,
    title: 'Find Your Pack',
    description:
      'Discover travel companions by itinerary overlap, travel style, and shared interests.',
    href: '/features/ride-sharing',
    color: 'text-accent-secondary bg-accent-secondary/10',
  },
];

export function FeatureHighlights() {
  return (
    <Section>
      <SectionHeader
        title="Everything you need on the road"
        subtitle="Built by backpackers who know what travelers actually need."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {features.map((feature, i) => (
          <ScrollReveal key={feature.title} delay={i * 0.08}>
            <Link href={feature.href} className="block h-full group">
              <Card className="h-full" padding="lg">
                <div className={`inline-flex items-center justify-center w-11 h-11 rounded-lg ${feature.color} mb-5`}>
                  <feature.icon className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold font-heading mb-2 group-hover:text-primary transition-colors">
                  {feature.title}
                </h3>
                <p className="text-sm text-text-secondary leading-relaxed">
                  {feature.description}
                </p>
              </Card>
            </Link>
          </ScrollReveal>
        ))}
      </div>
    </Section>
  );
}
