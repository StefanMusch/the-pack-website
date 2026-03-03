import type { MetadataRoute } from 'next';
import { blogPosts } from '@/lib/blog-data';

const baseUrl = 'https://thepackapp.com';

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = [
    '',
    '/about',
    '/pricing',
    '/careers',
    '/contact',
    '/download',
    '/faq',
    '/safety',
    '/privacy',
    '/terms',
    '/blog',
    '/features/activities',
    '/features/chat',
    '/features/ai-buddy',
    '/features/ride-sharing',
  ].map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: path === '/blog' ? ('weekly' as const) : ('monthly' as const),
    priority: path === '' ? 1 : path.startsWith('/features') ? 0.8 : 0.6,
  }));

  const blogPages = blogPosts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: 'yearly' as const,
    priority: 0.5,
  }));

  return [...staticPages, ...blogPages];
}
