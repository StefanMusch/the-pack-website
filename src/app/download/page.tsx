import type { Metadata } from 'next';
import { Compass, MessageCircle, Bot } from 'lucide-react';
import { createPageMetadata } from '@/lib/metadata';
import { Section } from '@/components/layout/section';
import { AppStoreButtons } from '@/components/ui/app-store-buttons';
import { PhoneMockup } from '@/components/ui/phone-mockup';
import { ScrollReveal } from '@/components/ui/scroll-reveal';

export const metadata: Metadata = createPageMetadata(
  'Download',
  'Download The Pack on iOS and Android. Find your travel tribe today.',
  '/download',
);

const highlights = [
  { icon: Compass, text: 'Join 5 types of activities near you' },
  { icon: MessageCircle, text: 'Chat with your pack in real-time' },
  { icon: Bot, text: 'Get AI-powered travel advice' },
];

export default function DownloadPage() {
  return (
    <Section className="pt-32">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <ScrollReveal>
          <div>
            <h1 className="text-4xl md:text-5xl font-bold font-heading mb-6">
              Download <span className="gradient-text">The Pack</span>
            </h1>
            <p className="text-lg text-text-secondary mb-8 leading-relaxed">
              Join thousands of backpackers already using The Pack to find their crew, join adventures, and explore the world together.
            </p>

            <ul className="space-y-4 mb-8">
              {highlights.map((h) => (
                <li key={h.text} className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <h.icon className="w-5 h-5 text-primary" />
                  </div>
                  <span className="text-sm text-text-secondary">{h.text}</span>
                </li>
              ))}
            </ul>

            <AppStoreButtons size="lg" />

            <p className="mt-6 text-sm text-muted">
              Free on iOS and Android. No credit card required.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.15}>
          <div className="flex justify-center">
            <PhoneMockup />
          </div>
        </ScrollReveal>
      </div>
    </Section>
  );
}
