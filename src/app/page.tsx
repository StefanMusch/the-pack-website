import { Hero } from '@/components/sections/hero';
import { StatsBar } from '@/components/sections/stats-bar';
import { FeatureHighlights } from '@/components/sections/feature-highlights';
import { ActivityTypes } from '@/components/sections/activity-types';
import { SocialProof } from '@/components/sections/social-proof';
import { CtaBanner } from '@/components/sections/cta-banner';

export default function HomePage() {
  return (
    <>
      <Hero />
      <StatsBar />
      <FeatureHighlights />
      <ActivityTypes />
      <SocialProof />
      <CtaBanner />
    </>
  );
}
