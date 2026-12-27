'use client';

import { ChevronDown } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';

export interface AccordionPost {
  id: number;
  href: string;
  title: string;
  excerpt: string;
  image: string | null;
  category: string;
  meta: string[];
}

/** Moving across several titles should not open every one of them. */
const HOVER_DELAY = 90;
const CLOSED = -1;

/**
 * One article is open at a time. Hovering, tapping or tabbing to a title opens
 * it and closes the other; choosing the open title goes to the article. The
 * chevron only opens and closes. Every
 * panel has the same height, so the list never jumps under the mouse.
 */
export function BlogAccordion({ posts }: { posts: AccordionPost[] }) {
  const [open, setOpen] = useState(0);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const wasOpen = useRef(true);

  useEffect(() => () => clearTimeout(timer.current), []);

  return (
    <ul className="list-none border-t border-[rgba(1,156,255,0.18)]">
      {posts.map((post, i) => {
        const isOpen = open === i;
        return (
          <li
            key={post.id}
            className="border-b border-[rgba(1,156,255,0.18)]"
            onPointerEnter={(e) => {
              if (e.pointerType !== 'mouse') return;
              clearTimeout(timer.current);
              timer.current = setTimeout(() => setOpen(i), HOVER_DELAY);
            }}
            onPointerLeave={() => clearTimeout(timer.current)}
          >
            <div className="flex items-center gap-4 md:gap-6">
              <h3 className="flex-1 min-w-0">
                <Link
                  href={post.href}
                  onPointerDown={() => { wasOpen.current = isOpen; }}
                  onFocus={(e) => { if (e.target.matches(':focus-visible')) setOpen(i); }}
                  onClick={(e) => {
                    // First tap opens the card, the next one follows the link.
                    if (e.detail > 0 && !wasOpen.current) {
                      e.preventDefault();
                      setOpen(i);
                    }
                  }}
                  className="grid md:grid-cols-[220px_1fr] gap-x-6 gap-y-2 items-baseline py-6"
                >
                  <span className="font-mono font-normal text-[0.72rem] tracking-[0.04em] text-orange">{post.category}</span>
                  <span className={`font-display font-bold text-[1.15rem] lg:text-[1.4rem] leading-[1.3] tracking-tight transition-colors duration-200 ${isOpen ? 'text-blue' : 'text-text'}`}>
                    {post.title}
                  </span>
                </Link>
              </h3>
              {/* Down opens the card below, up folds it away. */}
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`post-${post.id}`}
                aria-label={`${isOpen ? 'Collapse' : 'Expand'}: ${post.title}`}
                onPointerDown={() => clearTimeout(timer.current)}
                onClick={() => setOpen(isOpen ? CLOSED : i)}
                className={`w-11 h-11 shrink-0 grid place-items-center border transition-colors duration-200 ${isOpen ? 'border-blue text-blue' : 'border-[rgba(1,156,255,0.22)] text-muted hover:border-blue hover:text-blue'}`}
              >
                <ChevronDown size={20} aria-hidden="true" className={`transition-transform duration-300 ease-out ${isOpen ? 'rotate-180' : ''}`} />
              </button>
            </div>

            <div
              id={`post-${post.id}`}
              inert={!isOpen}
              className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
            >
              <div className="overflow-hidden">
                <div className="grid md:grid-cols-[minmax(0,320px)_1fr] lg:grid-cols-[420px_1fr] gap-5 md:gap-8 lg:gap-10 pb-8 lg:pl-[244px]">
                  <Link href={post.href} tabIndex={-1} aria-hidden="true" className="group relative block w-full aspect-video overflow-hidden">
                    {post.image ? (
                      <Image
                        src={post.image}
                        alt=""
                        fill
                        sizes="(max-width: 768px) 100vw, 420px"
                        className={`object-cover transition-transform duration-500 ease-out ${isOpen ? 'scale-100' : 'scale-110'}`}
                      />
                    ) : (
                      <span className="image-fallback-gradient absolute inset-0" />
                    )}
                  </Link>
                  <div className="flex flex-col items-start">
                    <p className="font-mono text-[0.72rem] tracking-[0.04em] text-muted mb-3">{post.meta.join('  /  ')}</p>
                    <p className="text-[0.95rem] text-muted leading-[1.7] line-clamp-3 lg:line-clamp-4">{post.excerpt}</p>
                    <Link href={post.href} aria-label={`Read article: ${post.title}`} className="group inline-flex items-center gap-2 min-h-11 mt-auto font-mono text-[0.75rem] tracking-[0.08em] uppercase text-blue">
                      <span className="underline-grow">Read article</span> <span className="arrow" aria-hidden="true">→</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
