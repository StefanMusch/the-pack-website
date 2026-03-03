import Link from 'next/link';
import { MapPin, Instagram, Twitter } from 'lucide-react';
import { AppStoreButtons } from '@/components/ui/app-store-buttons';

const footerLinks = {
  product: {
    title: 'Product',
    links: [
      { label: 'Activities', href: '/features/activities' },
      { label: 'Chat', href: '/features/chat' },
      { label: 'AI Buddy', href: '/features/ai-buddy' },
      { label: 'Ride-sharing', href: '/features/ride-sharing' },
      { label: 'Pricing', href: '/pricing' },
      { label: 'Download', href: '/download' },
    ],
  },
  company: {
    title: 'Company',
    links: [
      { label: 'About', href: '/about' },
      { label: 'Careers', href: '/careers' },
      { label: 'Blog', href: '/blog' },
      { label: 'Contact', href: '/contact' },
    ],
  },
  support: {
    title: 'Support',
    links: [
      { label: 'FAQ', href: '/faq' },
      { label: 'Safety & Trust', href: '/safety' },
      { label: 'Privacy Policy', href: '/privacy' },
      { label: 'Terms of Service', href: '/terms' },
    ],
  },
};

export function Footer() {
  return (
    <footer className="bg-surface border-t border-border">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* Main footer */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 py-14">
          {/* Brand column */}
          <div className="col-span-2">
            <Link href="/" className="inline-block">
              <span className="text-xl font-bold font-heading gradient-text">
                The Pack
              </span>
            </Link>
            <p className="mt-3 text-sm text-muted max-w-xs leading-relaxed">
              The social travel app for backpackers. Find your tribe, join
              adventures, and explore the world together.
            </p>
            <div className="mt-5">
              <AppStoreButtons size="sm" />
            </div>
            <div className="flex items-center gap-4 mt-5">
              <a
                href="https://instagram.com/thepackapp"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted hover:text-primary transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://twitter.com/thepackapp"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted hover:text-primary transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Link columns */}
          {Object.values(footerLinks).map((section) => (
            <div key={section.title}>
              <h3 className="text-xs font-semibold text-text font-label uppercase tracking-wider">
                {section.title}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted hover:text-primary transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-border py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs text-muted">
            <MapPin className="w-3.5 h-3.5" />
            <span>Built for backpackers, by backpackers</span>
          </div>
          <p className="text-xs text-muted">
            &copy; {new Date().getFullYear()} The Pack. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
