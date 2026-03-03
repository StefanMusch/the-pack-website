import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/metadata';
import { Section } from '@/components/layout/section';

export const metadata: Metadata = createPageMetadata(
  'Terms of Service',
  'Terms and conditions for using The Pack social travel app.',
  '/terms',
);

export default function TermsPage() {
  return (
    <Section className="pt-32" narrow>
      <h1 className="text-3xl md:text-4xl font-bold font-heading mb-2">Terms of Service</h1>
      <p className="text-sm text-muted mb-8">Last updated: March 1, 2026</p>

      <div className="prose">
        <h2>1. Acceptance of Terms</h2>
        <p>
          By accessing or using The Pack mobile application and website (&quot;Service&quot;), you agree to be bound by these Terms of Service. If you do not agree, do not use the Service.
        </p>

        <h2>2. Eligibility</h2>
        <p>
          You must be at least 18 years old to use The Pack. By creating an account, you confirm that you are 18 or older and have the legal capacity to enter into these terms.
        </p>

        <h2>3. Account Responsibilities</h2>
        <ul>
          <li>You are responsible for maintaining the security of your account credentials</li>
          <li>You must provide accurate profile information</li>
          <li>You may not create multiple accounts or impersonate others</li>
          <li>You are responsible for all activity under your account</li>
        </ul>

        <h2>4. Community Guidelines</h2>
        <p>By using The Pack, you agree to:</p>
        <ul>
          <li>Treat all users with respect and dignity</li>
          <li>Not engage in harassment, discrimination, or hate speech</li>
          <li>Not use the platform for solicitation, spam, or inappropriate content</li>
          <li>Not post misleading activity listings or fraudulent content</li>
          <li>Not engage in commercial solicitation without authorization</li>
          <li>Report violations of these guidelines</li>
        </ul>

        <h2>5. Activities and Meetups</h2>
        <p>
          The Pack facilitates connections between travelers but does not organize, supervise, or guarantee the safety of activities. Users participate in activities at their own risk. Activity hosts are responsible for the accuracy of their listings.
        </p>

        <h2>6. Subscription and Payments</h2>
        <ul>
          <li>Free features are available without payment</li>
          <li>Paid subscriptions (Pro, Premium) are billed through the App Store or Google Play</li>
          <li>Subscriptions auto-renew unless cancelled before the renewal date</li>
          <li>Refunds are subject to the policies of Apple or Google</li>
        </ul>

        <h2>7. Intellectual Property</h2>
        <p>
          The Pack and its original content, features, and functionality are owned by The Pack and are protected by international copyright, trademark, and other intellectual property laws.
        </p>

        <h2>8. User Content</h2>
        <p>
          You retain ownership of content you post. By posting content, you grant The Pack a non-exclusive, worldwide license to use, display, and distribute that content within the Service. You may delete your content at any time.
        </p>

        <h2>9. Limitation of Liability</h2>
        <p>
          The Pack is provided &quot;as is&quot; without warranties of any kind. We are not liable for any indirect, incidental, special, consequential, or punitive damages arising from your use of the Service, including but not limited to interactions with other users or participation in activities.
        </p>

        <h2>10. Termination</h2>
        <p>
          We may suspend or terminate your account for violations of these terms or community guidelines. You may delete your account at any time through the app settings.
        </p>

        <h2>11. Governing Law</h2>
        <p>
          These terms shall be governed by and construed in accordance with the laws of the Netherlands, without regard to conflict of law provisions.
        </p>

        <h2>12. Changes to Terms</h2>
        <p>
          We reserve the right to modify these terms at any time. We will provide notice of significant changes. Continued use after changes constitutes acceptance.
        </p>

        <h2>13. Contact</h2>
        <p>
          Questions about these terms? Contact us at{' '}
          <a href="mailto:legal@thepackapp.com">legal@thepackapp.com</a>.
        </p>
      </div>
    </Section>
  );
}
