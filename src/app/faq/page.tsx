import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/metadata';
import { Section } from '@/components/layout/section';
import { Accordion } from '@/components/ui/accordion';
import { faqCategories } from '@/lib/faq-data';
import { Button } from '@/components/ui/button';

export const metadata: Metadata = createPageMetadata(
  'FAQ',
  'Frequently asked questions about The Pack — the social travel app for backpackers.',
  '/faq',
);

export default function FaqPage() {
  return (
    <Section className="pt-32" narrow>
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold font-heading mb-4">
          Frequently asked <span className="gradient-text">questions</span>
        </h1>
        <p className="text-lg text-text-secondary">
          Everything you need to know about The Pack. Can&apos;t find your answer? Get in touch.
        </p>
      </div>

      <div className="space-y-10">
        {faqCategories.map((category) => (
          <div key={category.name}>
            <h2 className="text-xl font-bold font-heading mb-4">{category.name}</h2>
            <Accordion items={category.items} />
          </div>
        ))}
      </div>

      <div className="text-center mt-12 pt-8 border-t border-border">
        <p className="text-muted mb-4">Still have questions?</p>
        <Button href="/contact" variant="outline">
          Contact us
        </Button>
      </div>
    </Section>
  );
}
