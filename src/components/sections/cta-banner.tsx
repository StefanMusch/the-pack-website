import { ScrollReveal } from '@/components/ui/scroll-reveal';
import { AppStoreButtons } from '@/components/ui/app-store-buttons';

interface CtaBannerProps {
  title?: string;
  subtitle?: string;
}

export function CtaBanner({
  title = 'Ready to find your pack?',
  subtitle = 'Download The Pack and start your next adventure with a crew that has your back.',
}: CtaBannerProps) {
  return (
    <section className="gradient-bg relative overflow-hidden">
      {/* Decorative circles */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-white/5 rounded-full -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-white/5 rounded-full translate-x-1/3 translate-y-1/3" />

      <div className="relative z-10 mx-auto max-w-3xl px-6 lg:px-8 py-20 lg:py-28 text-center">
        <ScrollReveal>
          <h2 className="text-3xl md:text-4xl font-bold font-heading text-white mb-4 leading-tight">
            {title}
          </h2>
          <p className="text-base text-white/80 max-w-xl mx-auto mb-10 leading-relaxed">
            {subtitle}
          </p>
          <div className="flex justify-center">
            <AppStoreButtons size="lg" />
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
