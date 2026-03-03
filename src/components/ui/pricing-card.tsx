import { Check } from 'lucide-react';
import { Button } from './button';
import { Badge } from './badge';
import type { PricingTier } from '@/types';

interface PricingCardProps {
  tier: PricingTier;
}

export function PricingCard({ tier }: PricingCardProps) {
  return (
    <div
      className={`
        relative bg-card rounded-lg border p-8 flex flex-col
        ${tier.highlighted ? 'border-primary shadow-theme-lg scale-105' : 'border-border'}
      `}
    >
      {tier.highlighted && (
        <Badge variant="primary" className="absolute -top-3 left-1/2 -translate-x-1/2">
          Most Popular
        </Badge>
      )}

      <div className="mb-6">
        <h3 className="text-xl font-bold font-heading">{tier.name}</h3>
        <p className="text-sm text-muted mt-1">{tier.description}</p>
      </div>

      <div className="mb-6">
        <span className="text-4xl font-bold gradient-text">{tier.price}</span>
        {tier.period && (
          <span className="text-sm text-muted ml-1">/{tier.period}</span>
        )}
      </div>

      <ul className="space-y-3 mb-8 flex-1">
        {tier.features.map((feature) => (
          <li key={feature} className="flex items-start gap-3">
            <Check className="w-5 h-5 text-accent shrink-0 mt-0.5" />
            <span className="text-sm text-text-secondary">{feature}</span>
          </li>
        ))}
      </ul>

      <Button
        href="/download"
        variant={tier.highlighted ? 'primary' : 'outline'}
        size="lg"
        className="w-full"
      >
        {tier.cta}
      </Button>
    </div>
  );
}
