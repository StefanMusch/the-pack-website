import { ReactNode } from 'react';

interface SectionProps {
  children: ReactNode;
  className?: string;
  bg?: 'default' | 'surface' | 'accent';
  id?: string;
  narrow?: boolean;
}

export function Section({
  children,
  className = '',
  bg = 'default',
  id,
  narrow = false,
}: SectionProps) {
  const bgClass =
    bg === 'surface'
      ? 'bg-surface'
      : bg === 'accent'
        ? 'gradient-accent-bg text-white'
        : '';

  return (
    <section id={id} className={`py-20 lg:py-28 ${bgClass} ${className}`}>
      <div
        className={`mx-auto px-6 lg:px-8 ${narrow ? 'max-w-3xl' : 'max-w-6xl'}`}
      >
        {children}
      </div>
    </section>
  );
}

export function SectionHeader({
  title,
  subtitle,
  centered = true,
  className = '',
}: {
  title: string;
  subtitle?: string;
  centered?: boolean;
  className?: string;
}) {
  return (
    <div className={`${centered ? 'text-center' : ''} mb-14 ${className}`}>
      <h2 className="text-3xl md:text-4xl font-bold font-heading leading-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-base text-muted max-w-xl mx-auto leading-relaxed">{subtitle}</p>
      )}
    </div>
  );
}
