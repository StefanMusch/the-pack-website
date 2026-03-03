import { Quote } from 'lucide-react';
import type { Testimonial as TestimonialType } from '@/types';

interface TestimonialProps {
  testimonial: TestimonialType;
}

export function TestimonialCard({ testimonial }: TestimonialProps) {
  return (
    <div className="bg-card rounded-xl border border-border shadow-card p-6 flex flex-col h-full">
      <Quote className="w-7 h-7 text-primary/25 mb-4 shrink-0" />
      <p className="text-sm text-text-secondary leading-relaxed flex-1">
        &ldquo;{testimonial.quote}&rdquo;
      </p>
      <div className="mt-5 pt-5 border-t border-border flex items-center gap-3">
        <div className="w-9 h-9 rounded-full gradient-bg flex items-center justify-center text-xs font-bold text-white shrink-0">
          {testimonial.name.charAt(0)}
        </div>
        <div>
          <p className="text-sm font-semibold text-text">{testimonial.name}</p>
          <p className="text-xs text-muted">
            {testimonial.location} &middot; {testimonial.travelStyle}
          </p>
        </div>
      </div>
    </div>
  );
}
