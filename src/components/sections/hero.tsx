'use client';

import { motion } from 'framer-motion';
import { PhoneMockup } from '@/components/ui/phone-mockup';
import { AppStoreButtons } from '@/components/ui/app-store-buttons';

export function Hero() {
  return (
    <section
      className="relative overflow-hidden"
      style={{ background: 'var(--gradient-hero)', minHeight: '100dvh' }}
    >
      {/* Decorative blobs */}
      <div
        className="absolute rounded-full blur-3xl opacity-30"
        style={{ top: '10%', left: '-5%', width: 400, height: 400, background: 'var(--color-primary)' }}
      />
      <div
        className="absolute rounded-full blur-3xl opacity-20"
        style={{ bottom: '10%', right: '-5%', width: 500, height: 500, background: 'var(--color-secondary)' }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8 flex items-center" style={{ minHeight: '100dvh' }}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center w-full py-24 pt-32">
          {/* Left: copy */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <p className="inline-block text-xs font-semibold uppercase tracking-widest text-accent bg-accent/10 px-3 py-1.5 rounded-full mb-8 font-label">
              Find your travel tribe
            </p>

            <h1
              className="font-heading font-bold leading-tight mb-6"
              style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)' }}
            >
              Don&apos;t be a lone wolf.{' '}
              <span className="gradient-text">Join the Pack!</span>
            </h1>

            <p className="text-lg text-text-secondary max-w-md mb-3 leading-relaxed">
              The social travel app for backpackers. Join activities, find your
              crew, and explore the world together&nbsp;&mdash; as a pack.
            </p>

            <p className="text-sm text-muted mb-10 font-label">
              A travel community for adventurers aged 18&#8209;35.
            </p>

            <AppStoreButtons size="lg" />

            <p className="mt-6 text-xs text-muted">
              Free on iOS &amp; Android &middot; No credit card needed
            </p>
          </motion.div>

          {/* Right: phone */}
          <motion.div
            className="hidden md:flex justify-center lg:justify-end"
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
          >
            <PhoneMockup />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
