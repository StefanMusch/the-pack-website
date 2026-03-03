import type { Metadata } from 'next';

const siteUrl = 'https://thepackapp.com';

export const siteMetadata: Metadata = {
  title: {
    default: "The Pack — Don't be a lone wolf. Join the Pack!",
    template: '%s | The Pack',
  },
  description:
    'The social travel app for backpackers. Find your tribe, join adventures, and explore the world together.',
  keywords: [
    'backpacking',
    'travel app',
    'travel buddies',
    'backpacker community',
    'social travel',
    'travel tribe',
    'adventure travel',
    'hostel',
    'gap year',
    'solo travel',
  ],
  authors: [{ name: 'The Pack' }],
  creator: 'The Pack',
  metadataBase: new URL(siteUrl),
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteUrl,
    siteName: 'The Pack',
    title: "The Pack — Don't be a lone wolf. Join the Pack!",
    description:
      'The social travel app for backpackers. Find your tribe, join adventures, and explore the world together.',
    images: [
      {
        url: '/images/og-image.png',
        width: 1200,
        height: 630,
        alt: 'The Pack — Social Travel App for Backpackers',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: "The Pack — Don't be a lone wolf. Join the Pack!",
    description:
      'The social travel app for backpackers. Find your tribe, join adventures, and explore the world together.',
    images: ['/images/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export function createPageMetadata(
  title: string,
  description: string,
  path: string = '',
): Metadata {
  return {
    title,
    description,
    openGraph: {
      title: `${title} | The Pack`,
      description,
      url: `${siteUrl}${path}`,
    },
  };
}
