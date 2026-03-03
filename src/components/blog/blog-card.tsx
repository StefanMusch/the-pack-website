import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import type { BlogPost } from '@/types';

interface BlogCardProps {
  post: BlogPost;
}

export function BlogCard({ post }: BlogCardProps) {
  return (
    <Link href={`/blog/${post.slug}`} className="block group">
      <article className="bg-card border border-border rounded-lg overflow-hidden hover:shadow-theme-md transition-shadow">
        {/* Placeholder image area */}
        <div className="h-48 gradient-bg opacity-80 group-hover:opacity-100 transition-opacity" />
        <div className="p-6">
          <div className="flex items-center gap-3 mb-3">
            <Badge variant="primary">{post.category}</Badge>
            <span className="text-xs text-muted font-label">{post.readTime}</span>
          </div>
          <h3 className="text-lg font-bold font-heading mb-2 group-hover:text-primary transition-colors">
            {post.title}
          </h3>
          <p className="text-sm text-text-secondary leading-relaxed line-clamp-3">
            {post.excerpt}
          </p>
          <div className="mt-4 flex items-center justify-between">
            <span className="text-xs text-muted font-label">{post.author}</span>
            <time className="text-xs text-muted font-label" dateTime={post.date}>
              {new Date(post.date).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric',
              })}
            </time>
          </div>
        </div>
      </article>
    </Link>
  );
}
