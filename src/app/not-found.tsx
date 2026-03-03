import Link from 'next/link';
import { Compass } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4">
      <div className="text-center">
        <Compass className="w-16 h-16 text-primary mx-auto mb-6 opacity-50" />
        <h1 className="text-5xl md:text-6xl font-bold font-heading gradient-text mb-4">
          404
        </h1>
        <h2 className="text-xl font-bold font-heading mb-2">
          Looks like you wandered off trail
        </h2>
        <p className="text-muted mb-8 max-w-md mx-auto">
          This page doesn&apos;t exist — but there are plenty of adventures waiting for you back on the main path.
        </p>
        <Button href="/" size="lg">
          Back to base camp
        </Button>
      </div>
    </div>
  );
}
