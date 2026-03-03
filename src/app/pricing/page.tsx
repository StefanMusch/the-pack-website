import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/metadata';
import { Section, SectionHeader } from '@/components/layout/section';
import { PricingCard } from '@/components/ui/pricing-card';
import { Accordion } from '@/components/ui/accordion';
import { ScrollReveal } from '@/components/ui/scroll-reveal';
import type { PricingTier } from '@/types';

export const metadata: Metadata = createPageMetadata(
  'Pricing',
  'Free to start, affordable to upgrade. Choose the plan that fits your travel style.',
  '/pricing',
);

const tiers: PricingTier[] = [
  {
    name: 'Free',
    price: '$0',
    period: '',
    description: 'Everything you need to get started.',
    features: [
      'Browse and join activities',
      'Limited chat access',
      '3 AI Buddy questions/day',
      'Basic profile',
      'Activity group chats',
    ],
    cta: 'Get Started Free',
  },
  {
    name: 'Pro',
    price: '$5.99',
    period: 'mo',
    description: 'For active travelers who want more.',
    features: [
      'Everything in Free',
      'Unlimited chat & DMs',
      '50 AI Buddy questions/day',
      '"Near me" discovery',
      'Priority activity listing',
      'Extended profile with travel log',
    ],
    highlighted: true,
    cta: 'Start Pro Trial',
  },
  {
    name: 'Premium',
    price: '$11.99',
    period: 'mo',
    description: 'The ultimate backpacker experience.',
    features: [
      'Everything in Pro',
      'Unlimited AI Buddy',
      'Ride-sharing access',
      'Priority buddy matching',
      'Itinerary export',
      'Ad-free experience',
      'Early access to new features',
    ],
    cta: 'Go Premium',
  },
];

const faqItems = [
  { question: 'Can I try Pro or Premium for free?', answer: 'Yes! Both paid plans come with a 7-day free trial. Cancel anytime during the trial and you won\'t be charged.' },
  { question: 'Can I change plans later?', answer: 'Absolutely. Upgrade or downgrade at any time. If you downgrade, you\'ll keep your current plan until the end of your billing cycle.' },
  { question: 'How do I cancel?', answer: 'Cancel through the App Store (iOS) or Google Play (Android) subscription settings. No hoops, no hidden processes.' },
  { question: 'Is there a yearly discount?', answer: 'Yes! Annual plans save you 20%. Pro is $4.79/mo billed yearly, Premium is $9.59/mo billed yearly.' },
];

export default function PricingPage() {
  return (
    <>
      <Section className="pt-32">
        <SectionHeader
          title="Simple, honest pricing"
          subtitle="Free to explore. Upgrade when you're ready for more."
        />

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 max-w-5xl mx-auto items-start">
          {tiers.map((tier, i) => (
            <ScrollReveal key={tier.name} delay={i * 0.1}>
              <PricingCard tier={tier} />
            </ScrollReveal>
          ))}
        </div>
      </Section>

      <Section bg="surface" narrow>
        <SectionHeader title="Billing questions" />
        <Accordion items={faqItems} />
      </Section>
    </>
  );
}
