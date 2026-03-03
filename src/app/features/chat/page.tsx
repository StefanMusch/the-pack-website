import type { Metadata } from 'next';
import { MessageCircle, Users, Bot, Zap, Shield, Bell } from 'lucide-react';
import { createPageMetadata } from '@/lib/metadata';
import { Section, SectionHeader } from '@/components/layout/section';
import { ScrollReveal } from '@/components/ui/scroll-reveal';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CtaBanner } from '@/components/sections/cta-banner';

export const metadata: Metadata = createPageMetadata(
  'Chat',
  'Real-time messaging for backpackers — group chats, DMs, and activity coordination all in one place.',
  '/features/chat',
);

const chatFeatures = [
  {
    icon: Users,
    title: 'Activity Group Chats',
    description: 'Every activity gets its own group chat. Join an activity, and you\'re instantly connected with everyone going.',
  },
  {
    icon: MessageCircle,
    title: 'Direct Messages',
    description: 'Send private messages to coordinate meetups, share tips, or plan your next adventure together.',
  },
  {
    icon: Bot,
    title: 'AI Buddy in Chat',
    description: 'Ask Backpack Buddy anything right in your chat — restaurant recommendations, translation help, or travel tips.',
  },
  {
    icon: Zap,
    title: 'Real-time Messaging',
    description: 'Messages delivered instantly with Supabase Realtime. No refresh needed — your conversations stay live.',
  },
  {
    icon: Shield,
    title: 'Safe & Moderated',
    description: 'Report and block features keep conversations friendly. A safe space for travelers to connect.',
  },
  {
    icon: Bell,
    title: 'Smart Notifications',
    description: 'Get notified when your pack is making plans. Mute channels when you need a break from the buzz.',
  },
];

export default function ChatPage() {
  return (
    <>
      {/* Hero */}
      <Section className="pt-32">
        <div className="text-center max-w-3xl mx-auto">
          <Badge variant="accent" className="mb-4">Real-time Messaging</Badge>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-heading mb-6">
            Chat with your <span className="gradient-text">pack</span>
          </h1>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Coordinate adventures, share travel tips, and stay connected with your crew — all in real-time, all in-app.
          </p>
        </div>
      </Section>

      {/* Chat mockup section */}
      <Section>
        <div className="max-w-2xl mx-auto">
          <div className="bg-card border border-border rounded-lg overflow-hidden">
            {/* Chat header */}
            <div className="bg-surface px-4 py-3 border-b border-border flex items-center gap-3">
              <div className="w-8 h-8 rounded-full gradient-bg flex items-center justify-center">
                <Map className="w-4 h-4 text-white" />
              </div>
              <div>
                <p className="text-sm font-semibold">Angkor Wat Sunrise Hike</p>
                <p className="text-xs text-muted">6 members</p>
              </div>
            </div>
            {/* Messages */}
            <div className="p-4 space-y-4">
              <ChatBubble name="Emma" time="8:32 AM" align="left">
                Hey everyone! So excited for tomorrow morning 🌅 What time are we meeting?
              </ChatBubble>
              <ChatBubble name="Lucas" time="8:34 AM" align="left">
                The tuk-tuk driver said he can pick us all up at 4:30 AM from the hostel
              </ChatBubble>
              <ChatBubble name="You" time="8:35 AM" align="right">
                4:30 works! Should we grab coffee beforehand or just head straight there?
              </ChatBubble>
              <ChatBubble name="Aisha" time="8:37 AM" align="left">
                Let&apos;s bring water and snacks — there&apos;s a great bakery near the entrance that opens at 5
              </ChatBubble>
            </div>
          </div>
        </div>
      </Section>

      {/* Features grid */}
      <Section bg="surface">
        <SectionHeader title="Everything you need to stay connected" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {chatFeatures.map((feature, i) => (
            <ScrollReveal key={feature.title} delay={i * 0.08}>
              <Card className="h-full" padding="lg">
                <feature.icon className="w-8 h-8 text-accent mb-3" />
                <h3 className="text-base font-bold font-heading mb-2">{feature.title}</h3>
                <p className="text-sm text-text-secondary leading-relaxed">{feature.description}</p>
              </Card>
            </ScrollReveal>
          ))}
        </div>
      </Section>

      <CtaBanner title="Start chatting with your pack" subtitle="Download The Pack and connect with backpackers near you." />
    </>
  );
}

function ChatBubble({
  name,
  time,
  align,
  children,
}: {
  name: string;
  time: string;
  align: 'left' | 'right';
  children: React.ReactNode;
}) {
  const isRight = align === 'right';
  return (
    <div className={`flex ${isRight ? 'justify-end' : 'justify-start'}`}>
      <div className={`max-w-[75%] ${isRight ? 'items-end' : 'items-start'}`}>
        {!isRight && <p className="text-xs font-semibold text-primary mb-1">{name}</p>}
        <div className={`px-4 py-2.5 rounded-lg text-sm ${isRight ? 'bg-primary text-white rounded-br-sm' : 'bg-surface text-text rounded-bl-sm'}`}>
          {children}
        </div>
        <p className="text-[10px] text-muted mt-1">{time}</p>
      </div>
    </div>
  );
}

function Map({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21" />
      <line x1="9" y1="3" x2="9" y2="18" />
      <line x1="15" y1="6" x2="15" y2="21" />
    </svg>
  );
}
