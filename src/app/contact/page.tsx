import type { Metadata } from 'next';
import { Mail, MessageCircle, Clock } from 'lucide-react';
import { createPageMetadata } from '@/lib/metadata';
import { Section } from '@/components/layout/section';
import { ContactForm } from '@/components/ui/contact-form';
import { Card } from '@/components/ui/card';

export const metadata: Metadata = createPageMetadata(
  'Contact',
  'Get in touch with The Pack team. We\'d love to hear from you.',
  '/contact',
);

export default function ContactPage() {
  return (
    <Section className="pt-32" narrow>
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold font-heading mb-4">
          Get in <span className="gradient-text">touch</span>
        </h1>
        <p className="text-lg text-text-secondary">
          Questions, feedback, partnership ideas, or just want to say hi? We&apos;re all ears.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mb-12">
        <Card className="text-center" padding="lg">
          <Mail className="w-8 h-8 text-primary mx-auto mb-3" />
          <h3 className="text-sm font-bold font-heading mb-1">Email us</h3>
          <a href="mailto:hello@thepackapp.com" className="text-sm text-primary hover:underline">
            hello@thepackapp.com
          </a>
        </Card>
        <Card className="text-center" padding="lg">
          <MessageCircle className="w-8 h-8 text-accent mx-auto mb-3" />
          <h3 className="text-sm font-bold font-heading mb-1">Social</h3>
          <p className="text-sm text-muted">@thepackapp on Instagram & X</p>
        </Card>
        <Card className="text-center" padding="lg">
          <Clock className="w-8 h-8 text-secondary mx-auto mb-3" />
          <h3 className="text-sm font-bold font-heading mb-1">Response time</h3>
          <p className="text-sm text-muted">Usually within 24 hours</p>
        </Card>
      </div>

      <div className="bg-card border border-border rounded-lg p-6 md:p-8">
        <h2 className="text-xl font-bold font-heading mb-6">Send us a message</h2>
        <ContactForm />
      </div>
    </Section>
  );
}
