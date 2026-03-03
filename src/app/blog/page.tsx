import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/metadata';
import { Section } from '@/components/layout/section';
import { BlogCard } from '@/components/blog/blog-card';
import { blogPosts } from '@/lib/blog-data';

export const metadata: Metadata = createPageMetadata(
  'Blog',
  'Travel tips, product updates, and stories from the backpacker community.',
  '/blog',
);

export default function BlogPage() {
  return (
    <Section className="pt-32">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold font-heading mb-4">
          The Pack <span className="gradient-text">Blog</span>
        </h1>
        <p className="text-lg text-text-secondary">
          Travel tips, product updates, and stories from the road.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {blogPosts.map((post) => (
          <BlogCard key={post.slug} post={post} />
        ))}
      </div>
    </Section>
  );
}
