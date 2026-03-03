import { ReactNode } from 'react';

interface PhoneMockupProps {
  children?: ReactNode;
  className?: string;
  gradient?: boolean;
}

export function PhoneMockup({ children, className = '', gradient = true }: PhoneMockupProps) {
  return (
    <div className={`relative ${className}`}>
      {/* Glow effect behind phone */}
      {gradient && (
        <div className="absolute inset-0 gradient-bg opacity-20 blur-3xl rounded-full scale-110" />
      )}
      <div className="phone-frame relative">
        {/* Status bar */}
        <div className="absolute top-0 left-0 right-0 h-11 bg-background/80 backdrop-blur-sm z-20 flex items-end justify-between px-6 pb-1">
          <span className="text-xs font-medium text-text">9:41</span>
          <div className="flex items-center gap-1">
            <div className="w-4 h-2.5 border border-text/40 rounded-sm">
              <div className="w-2.5 h-full bg-accent rounded-sm" />
            </div>
          </div>
        </div>

        {/* Screen content */}
        <div className="absolute inset-0 pt-11 overflow-hidden bg-background">
          {children || <PhonePlaceholder />}
        </div>
      </div>
    </div>
  );
}

function PhonePlaceholder() {
  return (
    <div className="h-full p-4 flex flex-col gap-3">
      {/* Mock app header */}
      <div className="flex items-center justify-between pt-2">
        <div>
          <div className="text-xs text-muted font-label">Good morning!</div>
          <div className="text-sm font-bold font-heading gradient-text">The Pack</div>
        </div>
        <div className="w-8 h-8 rounded-full bg-surface" />
      </div>

      {/* Mock search bar */}
      <div className="h-9 bg-surface rounded-lg" />

      {/* Mock filter chips */}
      <div className="flex gap-2">
        <div className="px-3 py-1.5 bg-primary/10 rounded-full">
          <span className="text-[10px] font-semibold text-primary">All</span>
        </div>
        <div className="px-3 py-1.5 bg-surface rounded-full">
          <span className="text-[10px] text-muted">Tours</span>
        </div>
        <div className="px-3 py-1.5 bg-surface rounded-full">
          <span className="text-[10px] text-muted">Drinks</span>
        </div>
        <div className="px-3 py-1.5 bg-surface rounded-full">
          <span className="text-[10px] text-muted">Bites</span>
        </div>
      </div>

      {/* Mock activity cards */}
      {[1, 2, 3].map((i) => (
        <div key={i} className="bg-card border border-border rounded-lg p-3">
          <div className="flex items-start gap-3">
            <div className="w-12 h-12 bg-surface rounded-md shrink-0" />
            <div className="flex-1 min-w-0">
              <div className="h-3 bg-surface rounded w-3/4 mb-2" />
              <div className="h-2.5 bg-surface rounded w-1/2 mb-2" />
              <div className="flex items-center gap-2">
                <div className="h-2 bg-primary/20 rounded w-12" />
                <div className="h-2 bg-accent/20 rounded w-16" />
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Mock tab bar */}
      <div className="mt-auto flex items-center justify-around py-2 border-t border-border">
        {['Home', 'Explore', 'Create', 'Chat', 'Profile'].map((tab) => (
          <div key={tab} className="flex flex-col items-center gap-0.5">
            <div className={`w-5 h-5 rounded ${tab === 'Home' ? 'bg-primary/30' : 'bg-surface'}`} />
            <span className={`text-[8px] ${tab === 'Home' ? 'text-primary font-semibold' : 'text-muted'}`}>
              {tab}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
