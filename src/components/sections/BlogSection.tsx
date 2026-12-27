import type { BlogPost } from '@/lib/wp-posts';
import { formatDate, readingTime, stripHtml } from '@/lib/text';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { RevealWrapper } from '@/components/ui/RevealWrapper';
import Image from 'next/image';
import Link from 'next/link';

/** Latest articles: one lead story beside a ruled reading list. */
export function BlogSection({ posts }: { posts: BlogPost[] }) {
  if (posts.length === 0) return null;
  const [lead, ...rest] = posts;

  return (
    <section id="blog" className="px-6 lg:px-16 py-16 lg:py-20 bg-dark border-t border-[rgba(1,156,255,0.08)]">
      <div className="max-w-[1200px] mx-auto">
        <SectionHeader label="Blog" title="Notes from" titleAccent="the lab" />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          <RevealWrapper>
            <article className="group relative">
              <div className="relative w-full aspect-video overflow-hidden mb-6">
                {lead.featuredImageUrl ? (
                  <Image
                    src={lead.featuredImageUrl}
                    alt={lead.featuredImageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="image-fallback-gradient absolute inset-0" />
                )}
              </div>
              <PostMeta post={lead} />
              <h3 className="font-display font-bold text-[1.5rem] lg:text-[1.75rem] text-text leading-[1.2] tracking-tight mb-3">
                <Link href={`/blog/${lead.slug}`} className="underline-grow after:absolute after:inset-0">
                  {stripHtml(lead.title)}
                </Link>
              </h3>
              <p className="text-[0.95rem] text-muted leading-[1.7] line-clamp-3">{stripHtml(lead.excerpt)}</p>
            </article>
          </RevealWrapper>

          <div>
            <ul className="list-none border-t border-[rgba(1,156,255,0.18)]">
              {rest.map((post, i) => (
                <li key={post.id} className="border-b border-[rgba(1,156,255,0.18)]">
                  <RevealWrapper delay={i * 50}>
                    <article className="group relative py-6 flex items-start justify-between gap-6">
                      <div>
                        <PostMeta post={post} />
                        <h3 className="font-display font-bold text-[1.1rem] lg:text-[1.2rem] text-text leading-[1.3]">
                          <Link href={`/blog/${post.slug}`} className="underline-grow after:absolute after:inset-0">
                            {stripHtml(post.title)}
                          </Link>
                        </h3>
                      </div>
                      <span aria-hidden="true" className="arrow text-blue text-lg mt-6 shrink-0">→</span>
                    </article>
                  </RevealWrapper>
                </li>
              ))}
            </ul>
            <Link
              href="/blog"
              className="group inline-flex items-center gap-2 min-h-11 mt-6 font-mono text-[0.75rem] tracking-[0.1em] uppercase text-blue"
            >
              <span className="underline-grow">Read all articles</span> <span className="arrow" aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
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
