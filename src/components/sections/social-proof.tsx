import { TestimonialCard } from '@/components/ui/testimonial';
import { ScrollReveal } from '@/components/ui/scroll-reveal';
import { Section, SectionHeader } from '@/components/layout/section';
import type { Testimonial } from '@/types';

const testimonials: Testimonial[] = [
  {
    name: 'Emma',
    location: 'Bangkok, Thailand',
    avatar: '',
    quote:
      "I was solo traveling for the first time and terrified. Within a day on The Pack, I joined a street food tour and made 4 friends I traveled with for the next three weeks.",
    travelStyle: 'Social Butterfly',
  },
  {
    name: 'Lucas',
    location: 'Medellín, Colombia',
    avatar: '',
    quote:
      "The ride-sharing feature saved me so much money. Split a car from Cartagena with three other backpackers — ended up spending two weeks exploring together.",
    travelStyle: 'Budget Savvy',
  },
  {
    name: 'Aisha',
    location: 'Bali, Indonesia',
    avatar: '',
    quote:
      "I love how easy it is to just join an activity and instantly have a crew. No awkwardness, just genuine travel connections with people who get it.",
    travelStyle: 'Solo Explorer',
  },
];

export function SocialProof() {
  return (
    <Section>
      <SectionHeader
        title="Stories from the road"
        subtitle="Real backpackers, real adventures, real connections."
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {testimonials.map((testimonial, i) => (
          <ScrollReveal key={testimonial.name} delay={i * 0.08}>
            <TestimonialCard testimonial={testimonial} />
          </ScrollReveal>
        ))}
      </div>
    </Section>
  );
}
