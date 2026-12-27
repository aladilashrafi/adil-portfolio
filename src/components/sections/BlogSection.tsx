import type { BlogPost } from '@/lib/wp-posts';
import { formatDate, readingTime, stripHtml } from '@/lib/text';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { RevealWrapper } from '@/components/ui/RevealWrapper';
import { BlogAccordion } from '@/components/ui/BlogAccordion';
import Link from 'next/link';

/** Latest articles in a list where one card is open at a time. */
export function BlogSection({ posts }: { posts: BlogPost[] }) {
  if (posts.length === 0) return null;

  return (
    <section id="blog" className="px-6 lg:px-16 py-16 lg:py-20 bg-dark border-t border-[rgba(1,156,255,0.08)]">
      <div className="max-w-[1200px] mx-auto">
        <SectionHeader label="Blog" title="Notes from" titleAccent="the lab" />

        <RevealWrapper delay={100}>
          <BlogAccordion
            posts={posts.map((post) => ({
              id: post.id,
              href: `/blog/${post.slug}`,
              title: stripHtml(post.title),
              excerpt: stripHtml(post.excerpt),
              image: post.featuredImageUrl || null,
              category: post.categories[0] ? stripHtml(post.categories[0].name) : '',
              meta: [formatDate(post.date), readingTime(post.content)],
            }))}
          />
        </RevealWrapper>

        <Link
          href="/blog"
          className="group inline-flex items-center gap-2 min-h-11 mt-6 font-mono text-[0.75rem] tracking-[0.1em] uppercase text-blue"
        >
          <span className="underline-grow">Read all articles</span> <span className="arrow" aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  );
}

export function PostMeta({ post }: { post: BlogPost }) {
  const items = [post.categories[0] && stripHtml(post.categories[0].name), formatDate(post.date), readingTime(post.content)];
  return (
    <p className="font-mono text-[0.7rem] tracking-[0.04em] text-muted mb-3 flex flex-wrap gap-x-3 gap-y-1">
      {items.filter(Boolean).map((item, i) => (
        <span key={i} className={i === 0 && post.categories[0] ? 'text-orange' : ''}>
          {item}
        </span>
      ))}
    </p>
  );
}
