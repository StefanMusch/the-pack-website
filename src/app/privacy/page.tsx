import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/metadata';
import { Section } from '@/components/layout/section';

export const metadata: Metadata = createPageMetadata(
  'Privacy Policy',
  'How The Pack collects, uses, and protects your personal data.',
  '/privacy',
);

export default function PrivacyPage() {
  return (
    <Section className="pt-32" narrow>
      <h1 className="text-3xl md:text-4xl font-bold font-heading mb-2">Privacy Policy</h1>
      <p className="text-sm text-muted mb-8">Last updated: March 1, 2026</p>

      <div className="prose">
        <h2>1. Introduction</h2>
        <p>
          The Pack (&quot;we,&quot; &quot;us,&quot; or &quot;our&quot;) is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our mobile application and website.
        </p>

        <h2>2. Information We Collect</h2>
        <h3>Information you provide</h3>
        <ul>
          <li>Account information: name, email address, phone number</li>
          <li>Profile information: display name, bio, avatar, location, nationality, age, travel styles, and interests</li>
          <li>Activity data: activities you create, join, or interact with</li>
          <li>Messages: content of messages sent through in-app chat</li>
          <li>AI interactions: questions asked to Backpack Buddy</li>
        </ul>

        <h3>Information collected automatically</h3>
        <ul>
          <li>Device information: device type, operating system, unique device identifiers</li>
          <li>Usage data: features used, pages viewed, time spent in-app</li>
          <li>Location data: approximate location (only when you grant permission)</li>
        </ul>

        <h2>3. How We Use Your Information</h2>
        <p>We use collected information to:</p>
        <ul>
          <li>Provide and maintain the app&apos;s functionality</li>
          <li>Connect you with relevant activities and travelers near you</li>
          <li>Power the Backpack Buddy AI assistant</li>
          <li>Send notifications about activities, messages, and updates</li>
          <li>Improve the app experience through analytics</li>
          <li>Ensure safety and enforce community guidelines</li>
        </ul>

        <h2>4. Data Sharing</h2>
        <p>We do not sell your personal data. We may share information with:</p>
        <ul>
          <li>Other users: your public profile, activity participation, and messages within conversations</li>
          <li>Service providers: hosting (Supabase), AI processing (OpenAI), payment processing (Stripe/RevenueCat)</li>
          <li>Legal requirements: when required by law or to protect safety</li>
        </ul>

        <h2>5. Data Retention</h2>
        <p>
          We retain your data for as long as your account is active. If you delete your account, we will remove your personal data within 30 days, except where retention is required by law.
        </p>

        <h2>6. Data Security</h2>
        <p>
          We implement industry-standard security measures including encryption in transit (TLS) and at rest, secure authentication, and access controls. However, no method of transmission over the internet is 100% secure.
        </p>

        <h2>7. Your Rights</h2>
        <p>Depending on your location, you may have the right to:</p>
        <ul>
          <li>Access your personal data</li>
          <li>Correct inaccurate data</li>
          <li>Delete your account and associated data</li>
          <li>Export your data</li>
          <li>Opt out of marketing communications</li>
          <li>Withdraw consent for location tracking</li>
        </ul>

        <h2>8. Cookies and Tracking</h2>
        <p>
          Our website uses essential cookies for functionality. We use privacy-respecting analytics to understand usage patterns. We do not use third-party advertising trackers.
        </p>

        <h2>9. Children&apos;s Privacy</h2>
        <p>
          The Pack is intended for users aged 18 and older. We do not knowingly collect data from individuals under 18. If we become aware of such data, we will delete it promptly.
        </p>

        <h2>10. Changes to This Policy</h2>
        <p>
          We may update this policy periodically. We will notify you of significant changes through the app or email. Continued use of the app after changes constitutes acceptance.
        </p>

        <h2>11. Contact Us</h2>
        <p>
          Questions about this privacy policy? Contact us at{' '}
          <a href="mailto:privacy@thepackapp.com">privacy@thepackapp.com</a>.
        </p>
      </div>
    </Section>
  );
}
