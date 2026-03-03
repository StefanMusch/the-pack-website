import type { Metadata } from 'next';
import { Bot, MapPin, DollarSign, Languages, Lightbulb, Clock } from 'lucide-react';
import { createPageMetadata } from '@/lib/metadata';
import { Section, SectionHeader } from '@/components/layout/section';
import { ScrollReveal } from '@/components/ui/scroll-reveal';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CtaBanner } from '@/components/sections/cta-banner';

export const metadata: Metadata = createPageMetadata(
  'AI Travel Buddy',
  'Meet Backpack Buddy — your AI-powered travel assistant for itineraries, local tips, budgets, and more.',
  '/features/ai-buddy',
);

const useCases = [
  { icon: MapPin, title: 'Local Tips', description: 'Get recommendations for hidden gems, the best street food, and off-the-beaten-path experiences.' },
  { icon: DollarSign, title: 'Budget Planning', description: 'Ask about daily budgets, cost comparisons between destinations, and money-saving tips.' },
  { icon: Languages, title: 'Language Help', description: 'Quick translations, useful phrases, and cultural etiquette tips for your destination.' },
  { icon: Lightbulb, title: 'Itinerary Ideas', description: 'Get customized travel suggestions based on your interests, pace, and budget.' },
  { icon: Clock, title: 'Real-time Info', description: 'Visa requirements, weather forecasts, safety updates, and transport options.' },
  { icon: Bot, title: 'Always Available', description: 'Unlike hostel staff, Backpack Buddy never sleeps. Ask anything, anytime, anywhere.' },
];

const conversation = [
  { role: 'user' as const, text: "I'm in Chiang Mai for 3 days. What should I not miss?" },
  { role: 'ai' as const, text: "Great choice! Here's my top picks for 3 days in Chiang Mai:\n\n🏔️ Day 1: Doi Suthep temple at sunrise, then wander the Old City\n🐘 Day 2: Ethical elephant sanctuary (book Elephant Nature Park early!)\n🌙 Day 3: Sunday Night Market on Ratchadamnoen Rd — best street food & crafts\n\nPro tip: Rent a scooter for 200 THB/day to get around. The Old City is walkable but you'll want wheels for Doi Suthep." },
  { role: 'user' as const, text: "What's a realistic daily budget?" },
  { role: 'ai' as const, text: "For Chiang Mai on a backpacker budget:\n\n🛏️ Hostel: 200-400 THB ($6-12)\n🍜 Food: 300-500 THB ($9-15) — street food is amazing\n🚲 Transport: 100-200 THB ($3-6)\n🎒 Activities: 200-500 THB ($6-15)\n\nTotal: ~$25-45/day comfortably. Chiang Mai is one of SE Asia's best budget destinations!" },
];

export default function AiBuddyPage() {
  return (
    <>
      {/* Hero */}
      <Section className="pt-32">
        <div className="text-center max-w-3xl mx-auto">
          <Badge variant="secondary" className="mb-4">AI-Powered</Badge>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-heading mb-6">
            Meet <span className="gradient-text">Backpack Buddy</span>
          </h1>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Your AI travel brain that never sleeps. Get itinerary ideas, local tips, budget breakdowns, and language help — instantly.
          </p>
        </div>
      </Section>

      {/* Conversation demo */}
      <Section>
        <div className="max-w-2xl mx-auto">
          <div className="bg-card border border-border rounded-lg overflow-hidden">
            <div className="bg-surface px-4 py-3 border-b border-border flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center">
                <Bot className="w-4 h-4 text-white" />
              </div>
              <div>
                <p className="text-sm font-semibold">Backpack Buddy</p>
                <p className="text-xs text-accent">AI Travel Assistant</p>
              </div>
            </div>
            <div className="p-4 space-y-4">
              {conversation.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] px-4 py-3 rounded-lg text-sm whitespace-pre-line ${
                    msg.role === 'user'
                      ? 'bg-primary text-white rounded-br-sm'
                      : 'bg-surface text-text rounded-bl-sm'
                  }`}>
                    {msg.text}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* Use cases */}
      <Section bg="surface">
        <SectionHeader title="What can you ask?" subtitle="Backpack Buddy knows travel. Here's what it can help with." />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {useCases.map((uc, i) => (
            <ScrollReveal key={uc.title} delay={i * 0.08}>
              <Card className="h-full" padding="lg">
                <uc.icon className="w-8 h-8 text-secondary mb-3" />
                <h3 className="text-base font-bold font-heading mb-2">{uc.title}</h3>
                <p className="text-sm text-text-secondary leading-relaxed">{uc.description}</p>
              </Card>
            </ScrollReveal>
          ))}
        </div>
      </Section>

      {/* Tier limits */}
      <Section>
        <SectionHeader title="Available on every plan" />
        <div className="grid sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
          {[
            { tier: 'Free', limit: '3 questions/day', desc: 'Try it out' },
            { tier: 'Pro', limit: '50 questions/day', desc: 'For active travelers' },
            { tier: 'Premium', limit: 'Unlimited', desc: 'No limits on your adventure' },
          ].map((plan) => (
            <div key={plan.tier} className="text-center bg-card border border-border rounded-lg p-6">
              <p className="text-sm font-semibold text-muted font-label">{plan.tier}</p>
              <p className="text-2xl font-bold gradient-text font-heading mt-2">{plan.limit}</p>
              <p className="text-xs text-muted mt-1">{plan.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      <CtaBanner title="Ask Backpack Buddy anything" subtitle="Download The Pack and get AI-powered travel advice on the go." />
    </>
  );
}
